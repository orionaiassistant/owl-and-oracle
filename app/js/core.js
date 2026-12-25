/* ORACLE · state, storage and readings (no drawing here).
   Every saved thing is one item {id, kind, u, ...}. Newest u wins when device and account copies meet. */
(() => {
const KEY = 'oracle.v1', now = () => Date.now();
const mem = { items: {} }; let who = null, queue = Promise.resolve(); const B = BACKEND;
try { mem.items = JSON.parse(localStorage.getItem(KEY) || '{}').items || {}; } catch {}
const subs = new Set(), local = () => { const j = JSON.stringify({ items: mem.items }); try { localStorage.setItem(KEY, j); } catch {} if (B.mirror) { clearTimeout(local.t); local.t = setTimeout(() => B.mirror(j), 400); } };
const push = it => { if (!who || !prefs().sync) return; const copy = JSON.parse(JSON.stringify(it)); queue = queue.then(() => B.save(copy)).catch(() => {}); };
const get = id => { const x = mem.items[id]; return x && !x.del ? x : null; };
const all = kind => Object.values(mem.items).filter(x => x.kind === kind && !x.del);
function put(it) { it.u = now(); mem.items[it.id] = it; local(); push(it); return it; }
const patch = (id, kind, o) => put({ ...(get(id) || { id, kind }), ...o });
const del = id => { const it = mem.items[id]; if (it) put({ id, kind: it.kind, del: 1 }); };
const DEF = { zodiac: 'tropical', houses: 'whole', motion: 'auto', sync: false, aiChart: true, aiMemory: true, sound: true, look: 'day', text: 'auto', lang: 'en', web: false };
const prefs = () => ({ ...DEF, ...(get('prefs') || {}) });
const setPref = o => { patch('prefs', 'prefs', o); applyPrefs(); if (o.sync) sync(); };
const applyPrefs = () => { const p = prefs(); document.documentElement.dataset.motion = p.motion; document.documentElement.dataset.look = p.look; SFX.set(p.sound); };
async function sync() {
  if (!who) return false;
  try { const { items, fresh } = await B.list(), have = {}; let ch = false;
    items.forEach(x => { if (!x || !x.id || !x.kind) return; have[x.id] = x.u; const mine = mem.items[x.id]; /* the first card of the day wins, so devices agree */ if (!mine || (x.kind === 'daycard' ? x.u < mine.u : mine.u < x.u)) { mem.items[x.id] = JSON.parse(JSON.stringify(x)); ch = true; } });
    if (prefs().sync && fresh) Object.values(mem.items).forEach(i => { if (!(have[i.id] >= i.u)) push(i); });
    if (ch) { local(); applyPrefs(); subs.forEach(f => f()); } return true; } catch { return false; }
}
/* if the phone cleared the quick copy, bring everything back from the safer one */
async function recover() { if (!B.recover) return; try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); const j = await B.recover(); if (!j) return; const x = JSON.parse(j).items || {}; let ch = false; Object.values(x).forEach(i => { if (i && i.id && (!mem.items[i.id] || mem.items[i.id].u < i.u)) { mem.items[i.id] = i; ch = true; } }); if (ch) { local(); applyPrefs(); subs.forEach(f => f()); } } catch {} }
const KINDS = new Set(['profile', 'prefs', 'person', 'journal', 'daycard', 'progress', 'chat', 'seen', 'mem', 'asked', 'eve', 'chakra', 'practice', 'chatlog', 'fb', 'stones', 'moonwish']);
/* a backup is outside data: only known kinds are read, and every value is escaped where it is shown */
function importAll(text) { let d; try { d = JSON.parse(text); } catch { return { error: 'That does not look like an Owl & Oracle backup.' }; } const L = d && d.app === 'Oracle' && Array.isArray(d.items) ? d.items : null; if (!L) return { error: 'That does not look like an Owl & Oracle backup.' }; let n = 0; const okId = s => typeof s === 'string' && /^[\w-]{1,60}$/.test(s), okDate = s => /^\d{4}-\d\d-\d\d$/.test(s);
  for (const i of L) { if (!i || !okId(i.id) || !KINDS.has(i.kind) || i.del) continue; if ((i.kind === 'profile' || i.kind === 'person') && (!okDate(i.date) || typeof i.name !== 'string' || !isFinite(i.lat) || !isFinite(i.lng) || !/^[\w+\-/]{1,60}$/.test(i.tz || '') || !/^\d\d:\d\d$/.test(i.time || ''))) continue; if (i.kind === 'journal' && i.cards && !(Array.isArray(i.cards) && i.cards.every(c => c && TR.card(c.id)))) continue; if (i.kind === 'daycard' && !TR.card(i.card)) continue; if (i.kind === 'chakra' && !(Array.isArray(i.got) && i.got.length === 7)) continue; if (i.kind === 'progress' && typeof i.done !== 'object') continue; const m = mem.items[i.id]; if (m && !m.del && m.u >= i.u) continue; const x = { ...i, u: m && m.del ? now() : +i.u || now() }; if (i.kind === 'prefs') delete x.sync; mem.items[i.id] = x; push(x); n++; } if (n) local(); return { n }; }
async function connect() { await recover(); try { who = await B.connect(); if (who) await sync(); } catch {} }
async function wipe() { let ok = true;
  if (who) { await queue; try { const { items } = await B.list(); for (const x of items) await B.remove(x.id); } catch { ok = false; } }
  mem.items = {}; try { localStorage.removeItem(KEY); localStorage.removeItem('oracle.draft'); } catch {} if (B.mirror) { clearTimeout(local.t); await B.mirror('{"items":{}}'); } applyPrefs(); return ok; }
async function exportAll() { const data = JSON.stringify({ app: 'Oracle', exported: new Date().toISOString(), items: Object.values(mem.items).filter(x => !x.del) }, null, 2);
  try { if (await B.download('oracle-data.json', data)) return 'Your data file is ready.'; } catch { return 'Download was cancelled.'; }
  try { await navigator.clipboard.writeText(data); return 'Copied your data to the clipboard.'; } catch { return 'Downloads are not available in this view.'; } }

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
const pad = n => String(n).padStart(2, '0'), dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const D = (t, o = { month: 'short', day: 'numeric' }) => new Intl.DateTimeFormat('en-US', o).format(new Date(t));
const DT = t => D(t, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const newId = p => p + '-' + now().toString(36) + Math.random().toString(36).slice(2, 6);
const me = () => get('profile'), memoC = new Map();
function chartOf(p, opt) { if (!p) return null; const o = opt || prefs(), k = [p.date, p.time, p.timeKind, p.tz, p.lat, p.lng, o.zodiac, o.houses].join(); if (!memoC.has(k)) memoC.set(k, Eph.chart(p, { zodiac: o.zodiac, houses: o.houses })); return memoC.get(k); }

/* ---------- daily reading: chosen from real transits by a fixed, explainable rule ---------- */
const FAST = ['Sun','Moon','Mercury','Venus','Mars'], AREAS = { Connection:['Venus','Moon'], Mind:['Mercury'], Drive:['Mars','Sun','Ascendant'], Growth:['Jupiter','Saturn','Midheaven'] };
function daily(ch, date = new Date()) {
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12).getTime(), moon = Eph.moon(noon);
  if (!ch) { const near = Eph.events(noon - 2 * Eph.DAY, noon + 2 * Eph.DAY).filter(e => e.kind === 'aspect').sort((a, b) => Math.abs(a.t - noon) - Math.abs(b.t - noon))[0], ph = AT.PHASE[moon.name], s = AT.SIGN[moon.sign];
    return { general: true, noon, moon, theme: ph[0], text: `The Moon is a ${moon.name.toLowerCase()} in ${moon.sign}. Moods tend to move ${s.how}. ${near ? `In the wider sky, ${near.name} is close, and those two planets ${AT.ASPECT[near.aspect][0]}.` : ''}`, focus: s.gift[0].toUpperCase() + s.gift.slice(1), watch: s.care[0].toUpperCase() + s.care.slice(1), opp: AT.PHASE[moon.name][0], act: AT.N.Moon.act, q: AT.N.Moon.q, basis: [], gauges: null }; }
  const tr = Eph.transits(ch, noon), fast = tr.filter(x => FAST.includes(x.t)), slow = tr.filter(x => !FAST.includes(x.t));
  const lead = fast[0] || slow[0], back = slow.find(x => x !== lead) || fast[1], tense = tr.find(x => x.tone === 'stretch') || lead, help = tr.find(x => x.tone === 'ease' && lead && x.n !== lead.n) || tr.find(x => x.tone !== 'stretch' && lead && x.n !== lead.n);
  const gauges = Object.fromEntries(Object.entries(AREAS).map(([k, l]) => { const r = tr.filter(x => l.includes(x.n) || l.includes(x.t)), e = r.filter(x => x.tone !== 'stretch').reduce((a, x) => a + x.weight, 0), s = r.filter(x => x.tone === 'stretch').reduce((a, x) => a + x.weight, 0); return [k, { v: e - s, word: e + s < .5 ? 'Quiet' : e > s * 1.6 ? 'Flowing' : s > e * 1.6 ? 'Stretching' : 'Mixed', e, s }]; }));
  if (!lead) return { noon, moon, theme: 'A quiet sky', text: 'No planet is making a close angle to your chart today. Traditionally, that is a day to follow your own rhythm.', focus: 'Rest', opp: 'Your own pace', watch: 'Looking for drama where there is none', act: AT.N.Moon.act, q: AT.N.Moon.q, basis: [], gauges };
  return { noon, moon, lead, back, theme: AT.THEME[lead.t][lead.tone], text: `${AT.transitText(lead)} ${back ? 'In the background, ' + AT.transitText(back).replace(/^The /, 'the ') : ''}`, focus: AT.N[lead.n].focus, opp: help ? AT.N[help.n].focus : 'Your own pace', watch: AT.WATCH[tense.t], act: AT.N[lead.n].act, q: AT.N[lead.n].q, basis: [lead, back, help, tense].filter((x, i, a) => x && a.indexOf(x) === i), gauges };
}
function forecast(ch, days, count) {
  const t0 = now(), bodies = days <= 8 ? undefined : days <= 32 ? ['Sun','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'] : ['Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
  const w = Eph.windows(ch, t0, days, bodies), seen = {}; w.forEach(x => { const k = x.t + x.n + x.aspect; (seen[k] ??= { ...x, hits: [] }).hits.push(x.at); seen[k].to = Math.max(seen[k].to, x.to); });
  return Object.values(seen).sort((a, b) => b.weight - a.weight).slice(0, count).sort((a, b) => a.at - b.at);
}
function bond(a, b, lens) {
  const L = AT.LENS[lens], all = Eph.synastry(a, b), w = x => (L.pl.includes(x.a) && L.pl.includes(x.b) ? 1 : 0) * x.strength * (['Uranus','Neptune','Pluto'].includes(x.a) || ['Uranus','Neptune','Pluto'].includes(x.b) ? .3 : 1);
  const rel = all.map(x => ({ ...x, w: w(x) })).filter(x => x.w > .08).sort((x, y) => y.w - x.w), sum = t => rel.filter(x => x.tone === t).reduce((s, x) => s + x.w, 0);
  const over = (from, to) => to.houses ? L.pl.filter(p => from.planets[p] && (from.known || p !== 'Moon')).slice(0, 3).map(p => ({ p, h: Eph.houseOf(from.planets[p].lon, to.houses.cusps) })) : null;
  return { rel, ease: sum('ease'), stretch: sum('stretch'), blend: sum('blend'), aInB: over(a, b), bInA: over(b, a) };
}
/* ---------- learning ---------- */
const prog = () => ({ xp: 0, done: {}, streak: 0, last: '', best: 0, chal: '', cards: 0, ...(get('progress') || {}) });
function earn(xp, o = {}) { const p = prog(), t = dayKey(), y = dayKey(new Date(now() - Eph.DAY)); const streak = p.last === t ? p.streak : p.last === y ? p.streak + 1 : 1; return patch('progress', 'progress', { ...p, xp: p.xp + xp, streak, last: t, best: Math.max(p.best, streak), ...o }); }
const whole = (id, p) => { const w = LEARN.paths.find(q => q.id === id); return !!w && w.lessons.every(l => p.done[l.id]); };
const BADGES = [['First light','Finish your first lesson','a1',p => Object.keys(p.done).length >= 1],['Know thyself','Complete the astrology path','a7',p => whole('astro', p)],['Honest mirror','Write three reflections','journal',() => all('journal').filter(j => !['tarot','insight'].includes(j.type)).length >= 3],['Open hand','Save three tarot readings','t1',() => all('journal').filter(j => j.type === 'tarot').length >= 3],['Kindred','Compare charts with someone','bond',() => all('person').length >= 1],['Steady flame','Return seven days in a row','a3',p => p.best >= 7],['Moon friend','Learn the lunar rhythm','s1',p => whole('moon', p)],['Card whisperer','Complete the tarot path','t4',p => whole('tarot', p)],['Growing spirit','Complete the inner practices','g6',p => whole('inner', p)],['Full toolkit','Complete tools and symbols','h1',p => whole('tools', p)],['Seven lights','Complete the chakra course','k8',p => whole('chakra', p)],['Halfway home','Light half the sky','s5',p => LEARN.all.filter(l => p.done[l.id]).length * 2 >= LEARN.all.length],['Rising light','Light fifteen stars','s4',p => LEARN.all.filter(l => p.done[l.id]).length >= 15],['Friend of Olympus','Finish the Greek gods','o4',p => whole('gods', p)],['Bearer of light','Finish Jesus and the angels','js5',p => whole('jesus', p)],['Storykeeper','Complete myth and traditions','m5',p => whole('trad', p)],['Whole sky','Light every star','a2',p => LEARN.all.every(l => p.done[l.id])]];
/* what is moving through the person's own Sun, Moon and rising signs right now */
function signNews(c, ms) { if (!c) return []; const k = Eph.sky(ms, c.zodiac), mine = [['Sun', c.planets.Sun], ['rising', c.asc], ['Moon', c.moonRange && c.moonRange.length > 1 ? null : c.planets.Moon]].filter(x => x[1]), out = [];
  const seen = {}; mine.forEach(([w, p]) => { (seen[p.sign] ??= []).push(w); }); Object.entries(seen).forEach(([sg, w]) => { const who = w.join(' and ') + (w.length > 1 ? ' signs' : ' sign'); Eph.BODIES.filter(b => k[b].sign === sg && !['Uranus','Neptune','Pluto'].includes(b)).forEach(b => out.push({ b, sign: sg, text: `${b === 'Moon' || b === 'Sun' ? 'The ' + b : b} is in ${sg}, your ${who}${k[b].retro ? ', and retrograde' : ''}.`, tip: { Moon: 'Feelings run close to home for a day or two.', Sun: 'This is your season to be seen.', Mercury: 'Your words carry further than usual.', Venus: 'A good stretch for connection and self-kindness.', Mars: 'You have extra drive. Aim it.', Jupiter: 'Room to grow, all year long.', Saturn: 'A long season of building something real.' }[b] })); }); return out; }
const linkLine = (card, c) => { const k = TR.link(card, c); if (!k || !k.hits.length) return ''; const h = k.hits[0]; return h.kind === 'sign' ? `${card.name} is linked to ${h.sign}, where your ${h.body === 'Ascendant' ? 'rising sign' : h.body} is. This one speaks to you directly.` : h.kind === 'planet' ? `${card.name} is linked to ${/Sun|Moon/.test(h.body) ? 'the ' : ''}${h.body}, which sits in ${h.sign} in your chart${h.house ? `, in the area of ${AT.HOUSE[h.house][1]}` : ''}.` : `${card.name} carries ${h.element.toLowerCase()} energy. ${h.count > 3 ? 'That is strong in you already.' : h.count < 2 ? 'That is quieter in your chart, so it may be asking to grow.' : 'You have a healthy share of it.'}`; };
/* titles follow finished lessons and nothing else. Each one is a share of the whole Academy, so they stay fair when lessons are added. */
const RANKS = [['Seeker', 0, 'You opened the door.'], ['Stargazer', .05, 'You have started to look up.'], ['Student of Signs', .12, 'You are learning the language.'], ['Pathfinder', .21, 'You are finding your own way.'], ['Symbol Reader', .33, 'Pictures and numbers speak to you now.'], ['Story Keeper', .46, 'You carry old stories with care.'], ['Wisdom Keeper', .6, 'You see how the paths connect.'], ['Trusted Guide', .75, 'You know enough to light the way for others.'], ['Sage', .88, 'You know a great deal, and stay curious.'], ['Master of Knowledge', 1, 'Every lesson complete. Every star is lit.']];
const title = p => { const all1 = LEARN.all.length, have = LEARN.all.filter(l => p.done[l.id]).length, R = RANKS.map(([name, f, say]) => ({ name, say, at: Math.ceil(f * all1) })), n = R.findLastIndex ? R.findLastIndex(r => have >= r.at) : R.filter(r => have >= r.at).length - 1, next = R[n + 1] || null; return { n, name: R[n].name, say: R[n].say, from: R[n].at, next, left: next ? next.at - have : 0, have, all: all1, list: R }; };
window.OR = { importAll, signNews, linkLine, title, get, all, put, patch, del, prefs, setPref, applyPrefs, connect, sync, wipe, exportAll, onChange: f => subs.add(f), account: () => who, esc, pad, dayKey, fromKey, D, DT, newId, me, chartOf, daily, forecast, bond, prog, earn, BADGES };
})();
