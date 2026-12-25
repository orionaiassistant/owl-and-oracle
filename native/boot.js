/* Starts the app. It runs the copy that came from the App Store, or a newer one that was fetched later.
   A newer copy is checked file by file (SHA-256) and stored whole before it is ever used. If it does not start properly twice, the App Store copy comes back by itself.
   Only the app's own pages, styles and scripts can change this way. Native code never does. */
(() => {
const B = window.BOOT, HOME = B.home, K = 'owl.live', st = () => { try { return JSON.parse(localStorage.getItem(K) || '{}'); } catch { return {}; } }, set = o => { try { localStorage.setItem(K, JSON.stringify({ ...st(), ...o })); } catch {} };
const db = (m, f) => new Promise((ok, no) => { const r = indexedDB.open('owl-live', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction('f', m), q = f(t.objectStore('f')); t.oncomplete = () => { ok(q && q.result); r.result.close(); }; t.onerror = t.onabort = () => { no(t.error); r.result.close(); }; }; });
const cap = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms, null))]), hash = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const PATH = /^(js|css)\/[\w-]{1,40}\.(js|css)$/; let text = null, cur = { v: B.v, h: B.h }, busy = 0, urls = {};
const get = async (p, json) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 30000); try { const r = await fetch(HOME + p, { signal: c.signal, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); if (!r.ok) throw Error(r.status); return json ? await r.json() : await r.text(); } finally { clearTimeout(t); } };
const L = window.LIVE = { bundled: B.v, native: B.n, next: 0, get v() { return cur.v; }, get test() { return !!st().test; }, setTest(on) { set({ test: on ? 1 : 0, bad: 0 }); },
  url: p => text && text[p] ? urls[p] ||= URL.createObjectURL(new Blob([text[p]], { type: p.endsWith('.css') ? 'text/css' : 'text/javascript' })) : p,
  apply() { location.reload(); },
  async check() { if (busy) return; busy = 1; try { const m = await get(`/live/manifest?ch=${L.test ? 'test' : 'all'}`, 1); if (!m || !(m.v > cur.v) || m.v === st().bad || !(m.n <= B.n) || m.v === L.next) return;
      if (!Array.isArray(m.files) || !Array.isArray(m.js) || !Array.isArray(m.css)) return; const files = {}, h = {};
      for (const [p, x] of m.files) { if (!PATH.test(p) || !/^[0-9a-f]{64}$/.test(x)) return; let t = null; if (cur.h[p] === x) t = text ? text[p] : await fetch(p).then(r => r.text()).catch(() => null); if (t == null || await hash(t) !== x) t = await get('/live/f/' + x); if (await hash(t) !== x) return; files[p] = t; h[p] = x; }
      if (![...m.js, ...m.css].every(p => p in files)) return; await db('readwrite', s => s.put({ v: m.v, js: m.js, css: m.css, h, files }, 'next')); L.next = m.v; dispatchEvent(new Event('owl-fresh')); } catch {} finally { busy = 0; } } };
const run = async () => { let R = null; try { const nx = await cap(db('readonly', s => s.get('next')), 2500); if (nx && nx.v > B.v && nx.v !== st().bad) { await db('readwrite', s => { s.delete('next'); return s.put(nx, 'now'); }); set({ tries: 0 }); R = nx; } else R = await cap(db('readonly', s => s.get('now')), 2500); } catch {}
  const s = st(); if (R && (!(R.v > B.v) || R.v === s.bad)) R = null; if (R && (s.tries | 0) >= 2) { set({ bad: R.v, tries: 0 }); R = null; }
  if (R) { set({ tries: (s.tries | 0) + 1 }); cur = R; text = R.files; }
  let errs = 0; const bump = () => errs++; addEventListener('error', bump); const D = document;
  for (const p of R ? R.css : B.css) { if (R) { const e = D.createElement('style'); e.textContent = text[p]; D.head.append(e); } else await new Promise(ok => { const e = D.createElement('link'); e.rel = 'stylesheet'; e.href = p; e.onload = e.onerror = ok; D.head.append(e); }); }
  for (const p of R ? R.js : B.js) { const e = D.createElement('script'); if (R) { e.textContent = text[p] + '\n//# sourceURL=' + p; D.head.append(e); } else { e.src = p; e.async = false; await new Promise(ok => { e.onload = e.onerror = ok; D.head.append(e); }); } }
  if (R) { let ok = 0; for (let i = 0; i < 40 && !ok; i++) { await new Promise(r => setTimeout(r, 200)); ok = !!D.querySelector('#view .wrap, .onb') && !!D.querySelector('#tabs a, .onb'); } removeEventListener('error', bump); if (ok && !errs) set({ tries: 0, ok: R.v }); else { set({ bad: R.v, tries: 0 }); location.reload(); return; } } else removeEventListener('error', bump);
  setTimeout(L.check, 2500); let away = 0; D.addEventListener('visibilitychange', () => { if (D.hidden) { away = Date.now(); return; } const m = (Date.now() - away) / 6e4; if (L.next && m > 2 && !D.querySelector('dialog[open]') && !D.body.classList.contains('bare')) return L.apply(); if (m > 5) L.check(); }); };
document.readyState === 'loading' ? D0() : run(); function D0() { document.addEventListener('DOMContentLoaded', run); }
})();
