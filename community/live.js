/* Owl & Oracle: news and updates for the app. Phones only ask; nothing about a person is kept.
   Opens are counted once a day per phone as a plain number, with no id. */
const J = { 'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff' };
const out = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { ...J, 'content-type': 'application/json', 'cache-control': 'no-store', ...h } }), day = t => new Date(t).toISOString().slice(0, 10);
export const HASH = /^[0-9a-f]{64}$/, KEYS = ['banner', 'lesson', 'fx', 'off', 'pim', 'fix'];
export async function live(req, env, url, limited) {
  const p = url.pathname, m = req.method, now = Date.now(), get = async k => { const r = await env.DB.prepare('SELECT v FROM settings WHERE k=?').bind(k).first(); return r ? JSON.parse(r.v) : null; };
  /* a file never changes under its name, because its name is its own checksum */
  if (p.startsWith('/live/f/') && m === 'GET') { const h = p.slice(8); if (!HASH.test(h)) return out({ error: 'not found' }, 404); const b = await env.FILES.get(h, { type: 'stream', cacheTtl: 86400 }); return b ? new Response(b, { headers: { ...J, 'content-type': 'text/plain;charset=utf-8', 'cache-control': 'public, max-age=31536000, immutable' } }) : out({ error: 'not found' }, 404); }
  if (await limited()) return out({ error: 'slow down' }, 429);
  if (p === '/live/manifest' && m === 'GET') { const a = await get('live'), t = url.searchParams.get('ch') === 'test' ? await get('livetest') : null, r = t && (!a || t.v > a.v) ? t : a; return out(r && !r.stop ? { v: r.v, n: r.n, js: r.js, css: r.css, files: r.files } : { v: 0 }); }
  if (p === '/v1/news' && m === 'GET') { const n = await get('news') || {}, o = {}; KEYS.forEach(k => { if (n[k] != null) o[k] = n[k]; }); if (url.searchParams.get('d') === '1') { const v = Math.min(99999, Math.max(0, parseInt(url.searchParams.get('v')) || 0)); await env.DB.prepare('INSERT INTO hits(d,v,n) VALUES(?,?,1) ON CONFLICT(d,v) DO UPDATE SET n=n+1').bind(day(now), v).run(); } return out(o); }
  if (p === '/v1/letter' && m === 'POST') { const t = await req.text(); if (t.length > 4000) return out({ error: 'too long' }, 413); let b; try { b = JSON.parse(t); } catch { return out({ error: 'bad data' }, 400); } const x = typeof b.t === 'string' ? b.t.trim().slice(0, 800) : ''; if (x.length < 3 || !['idea', 'problem', 'love'].includes(b.k)) return out({ error: 'bad data' }, 400); const c = await env.DB.prepare('SELECT COUNT(*) c FROM letters').first(); if (c.c >= 3000) return out({ error: 'full' }, 503); await env.DB.prepare('INSERT INTO letters(id,at,k,t,v,l,s) VALUES(?,?,?,?,?,?,0)').bind(crypto.randomUUID(), now, b.k, x, Math.max(0, +b.v | 0), b.l === 'es' ? 'es' : 'en').run(); return out({ ok: true }); }
  return null;
}
