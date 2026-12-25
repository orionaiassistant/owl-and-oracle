/* Owl & Oracle server. Hands out news and updates, takes letters, and carries the owner's admin page.
   No accounts, and nothing about the person using the app. */
import { admin } from './admin.js';
import { live } from './live.js';
const H = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type,x-key', 'access-control-max-age': '86400', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...H, 'content-type': 'application/json' } });
const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const clean = s => typeof s === 'string' ? s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20) : '';
export default { async fetch(req, env) {
  const url = new URL(req.url), p = url.pathname, m = req.method;
  if (p === '/admin' || p.startsWith('/admin/')) return admin(req, env, { hash, clean });
  if (m === 'OPTIONS') return new Response(null, { status: 204, headers: H });
  try {
    if (p === '/' && m === 'GET') return out({ ok: true, app: 'Owl & Oracle' });
    if (p.startsWith('/live/') || p === '/v1/news' || p === '/v1/letter') { const r = await live(req, env, url, async () => env.LIMIT && !(await env.LIMIT.limit({ key: await hash('lv' + (req.headers.get('cf-connecting-ip') || '')) + (p === '/v1/letter' ? 'l' : 'n') })).success); if (r) return r; }
    return out({ error: 'not found' }, 404);
  } catch (e) { console.error(e); return out({ error: 'try again' }, 500); }
} };
