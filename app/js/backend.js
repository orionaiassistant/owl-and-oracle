/* ORACLE · backend adapter. The only file that knows where accounts and storage live.
   Screens never call a server directly, so moving hosts means adding one adapter here.
   Contract (all async unless noted):
     connect()      -> {id, label} when someone is signed in, or null
     list()         -> {items:[...], fresh:boolean}   every saved item of this person
     save(item)     -> stores one item by item.id (newest item.u wins)
     remove(id)     -> deletes one item
     notify(list)   -> optional: replaces all reminders; true when allowed
     mirror(json) / recover() -> optional: a second, safer copy on the same device
     feed -> optional, App Store version only: news(version) and letter(kind, text). Nothing else is ever sent
     download(f, s) -> true when a file was saved, false when not possible
   The website version will add a `cloud` adapter (own accounts and database). */
(() => {
const use = n => window.claude && claude.use ? claude.use(n).catch(() => null) : Promise.resolve(null);
let db = null, uid = null; const col = () => db.collection('data/users/' + uid);
const hosted = {
  name: 'hosted', async connect() { const [d, u] = await Promise.all([use('db'), use('user')]); if (!d || !u) return null; uid = await u.id(); if (!uid) return null; db = d; return { id: uid, label: 'your account' }; },
  async list() { const s = await col().get(); return { items: s.docs.map(d => d.data()), fresh: !(s.metadata && s.metadata.fromCache) }; },
  save: it => col().doc(it.id).set(it), remove: id => col().doc(id).delete(),
  async download(filename, data) { const d = await use('downloads'); if (!d) return false; await d.save({ filename, data }); return true; } };
const blobOf = d => d instanceof Blob ? d : new Blob([d], { type: 'application/octet-stream' });
/* a second copy in IndexedDB, because phones may clear localStorage when space is short */
const idb = f => new Promise((ok, no) => { try { const r = indexedDB.open('oracle', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction('kv', 'readwrite'), q = f(t.objectStore('kv')); t.oncomplete = () => { ok(q && q.result); r.result.close(); }; t.onerror = () => no(t.error); }; } catch (e) { no(e); } });
const safe = { mirror: j => idb(s => s.put(j, 'data')).catch(() => {}), recover: () => idb(s => s.get('data')).catch(() => null) };
/* the App Store and Google Play version: everything stays on the phone */
const cap = () => window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() ? window.NATIVE || Capacitor.Plugins : null, b64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(b); });
const phone = { name: 'phone', connect: async () => null, list: async () => ({ items: [], fresh: false }), save: async () => {}, remove: async () => {},
  async mirror(j) { const P = cap(); try { await P.Preferences.set({ key: 'oracle.v1', value: j }); } catch { await safe.mirror(j); } },
  async recover() { const P = cap(); try { const r = await P.Preferences.get({ key: 'oracle.v1' }); if (r && r.value) return r.value; } catch {} return safe.recover(); },
  async shareFile(name, data) { const P = cap(), r = await P.Filesystem.writeFile({ path: name, data: await b64(blobOf(data)), directory: 'CACHE' }); await P.Share.share({ files: [r.uri] }); return true; },
  download(f, d) { return phone.shareFile(f, d); },
  async notify(list) { const N = cap().LocalNotifications, p = await N.requestPermissions(); if (p.display !== 'granted') return false; const old = await N.getPending(); if (old.notifications.length) await N.cancel({ notifications: old.notifications.map(n => ({ id: n.id })) }); if (list.length) await N.schedule({ notifications: list.map(x => ({ id: x.id, title: x.title, body: x.body, schedule: x.every ? { on: { hour: x.every[0], minute: x.every[1] }, repeats: true } : { at: x.at } })) }); return true; } };
const device = { ...safe,  name: 'device', connect: async () => null, list: async () => ({ items: [], fresh: false }), save: async () => {}, remove: async () => {},
  async download(filename, data) { const a = document.createElement('a'); a.href = URL.createObjectURL(blobOf(data)); a.download = filename; a.click(); return true; } };
/* news, updates and letters for the App Store version and the website: our own small server, no accounts */
const HOME = 'https://owl-oracle-community.appclaudebuilding.workers.dev';
const ask = async (m, p, b, k) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); try { const r = await fetch(HOME + p, { method: m, signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer', ...(b ? { body: JSON.stringify(b), headers: { 'content-type': 'application/json', 'x-key': k } } : {}) }), j = await r.json(); if (!r.ok) throw Error(j.error || 'failed'); return j; } finally { clearTimeout(t); } };
const feed = { far: 1,
  news: (v, first) => ask('GET', `/v1/news?v=${v | 0}${first ? '&d=1' : ''}`), letter: (k, t, v, l) => ask('POST', '/v1/letter', { k, t, v, l }, '-') };
phone.feed = device.feed = feed;
window.BACKEND = cap() ? phone : window.claude ? hosted : device;
})();
