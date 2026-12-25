/* ORACLE · astronomical engine
   Primary source: astronomy-engine 2.1.19 (MIT), loaded from a CDN as window.Astronomy.
   Fallback + cross-check: JPL approximate Keplerian elements (Standish) and a truncated
   Meeus lunar series. The primary is only trusted if it agrees with the fallback at start-up.
   Everything here is calculation. Meaning lives in astro-text.js. */
(() => {
const D = Math.PI / 180, DAY = 864e5, J2000 = Date.UTC(2000, 0, 1, 12);
const mod = (x, m = 360) => ((x % m) + m) % m;
const diff = (a, b) => mod(a - b + 180) - 180;           // signed shortest arc a-b
const sin = x => Math.sin(x * D), cos = x => Math.cos(x * D), tan = x => Math.tan(x * D);
const atan2 = (y, x) => mod(Math.atan2(y, x) / D);
const BODIES = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const ELEMENTS = ['Fire','Earth','Air','Water'], MODES = ['Cardinal','Fixed','Mutable'];

/* ---------- fallback engine ---------- */
const EL = { // a, a', e, e', I, I', L, L', peri, peri', node, node'
 Mercury:[.38709927,.00000037,.20563593,.00001906,7.00497902,-.00594749,252.2503235,149472.67411175,77.45779628,.16047689,48.33076593,-.12534081],
 Venus:[.72333566,.0000039,.00677672,-.00004107,3.39467605,-.0007889,181.9790995,58517.81538729,131.60246718,.00268329,76.67984255,-.27769418],
 Earth:[1.00000261,.00000562,.01671123,-.00004392,-.00001531,-.01294668,100.46457166,35999.37244981,102.93768193,.32327364,0,0],
 Mars:[1.52371034,.00001847,.0933941,.00007882,1.84969142,-.00813131,-4.55343205,19140.30268499,-23.94362959,.44441088,49.55953891,-.29257343],
 Jupiter:[5.202887,-.00011607,.04838624,-.00013253,1.30439695,-.00183714,34.39644051,3034.74612775,14.72847983,.21252668,100.47390909,.20469106],
 Saturn:[9.53667594,-.0012506,.05386179,-.00050991,2.48599187,.00193609,49.95424423,1222.49362201,92.59887831,-.41897216,113.66242448,-.28867794],
 Uranus:[19.18916464,-.00196176,.04725744,-.00004397,.77263783,-.00242939,313.23810451,428.48202785,170.9542763,.40805281,74.01692503,.04240589],
 Neptune:[30.06992276,.00026291,.00859048,.00005105,1.77004347,.00035372,-55.12002969,218.45945325,44.96476227,-.32241464,131.78422574,-.00508664],
 Pluto:[39.48211675,-.00031596,.2488273,.0000517,17.14001206,.00004818,238.92903833,145.20780515,224.06891629,-.04062942,110.30393684,-.01183482]};
const cent = ms => (ms - J2000) / (DAY * 36525);
function helio(name, T) {
  const k = EL[name], v = i => k[i] + k[i + 1] * T;
  const a = v(0), e = v(2), I = v(4), L = v(6), w = v(8), O = v(10), M = mod(L - w + 180) - 180;
  let E = M + e / D * sin(M);
  for (let i = 0; i < 8; i++) E -= (E - e / D * sin(E) - M) / (1 - e * cos(E));
  const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), o = w - O;
  return [(cos(o)*cos(O)-sin(o)*sin(O)*cos(I))*x+(-sin(o)*cos(O)-cos(o)*sin(O)*cos(I))*y,
          (cos(o)*sin(O)+sin(o)*cos(O)*cos(I))*x+(-sin(o)*sin(O)+cos(o)*cos(O)*cos(I))*y,
          sin(o)*sin(I)*x+cos(o)*sin(I)*y];
}
const nut = T => -.00478 * sin(125.04 - 1934.136 * T) - .00037 * sin(2 * (280.47 + 36000.77 * T));
const MOON = [[6288774,0,0,1,0],[1274027,2,0,-1,0],[658314,2,0,0,0],[213618,0,0,2,0],[-185116,0,1,0,0],[-114332,0,0,0,2],[58793,2,0,-2,0],[57066,2,-1,-1,0],[53322,2,0,1,0],[45758,2,-1,0,0],[-40923,0,1,-1,0],[-34720,1,0,0,0],[-30383,0,1,1,0],[15327,2,0,0,-2],[-12528,0,0,1,2],[10980,0,0,1,-2],[10675,4,0,-1,0],[10034,0,0,3,0],[8548,4,0,-2,0],[-7888,2,1,-1,0],[-6766,2,1,0,0],[-5163,1,0,-1,0],[4987,1,1,0,0],[4036,2,-1,1,0],[3994,2,0,2,0],[3861,4,0,0,0],[3665,2,0,-3,0]];
const MLAT = [[5128122,0,0,0,1],[280602,0,0,1,1],[277693,0,0,1,-1],[173237,2,0,0,-1],[55413,2,0,-1,1],[46271,2,0,-1,-1],[32573,2,0,0,1],[17198,0,0,2,1]];
function moonFB(ms) {
  const T = cent(ms + 69200), D0 = 297.8501921 + 445267.1114034*T - .0018819*T*T, M = 357.5291092 + 35999.0502909*T,
    P = 134.9633964 + 477198.8675055*T + .0087414*T*T, F = 93.272095 + 483202.0175233*T - .0036539*T*T,
    L = 218.3164477 + 481267.88123421*T - .0015786*T*T, E = 1 - .002516*T;
  const S = tab => tab.reduce((s, [c,d,m,p,f]) => s + c * (m ? E : 1) * sin(d*D0 + m*M + p*P + f*F), 0) / 1e6;
  const venus = (3958 * sin(119.75 + 131.849*T) + 1962 * sin(L - F) + 318 * sin(53.09 + 479264.29*T)) / 1e6;
  return { lon: mod(L + S(MOON) + venus + nut(T)), lat: S(MLAT) };
}
const fallback = {
  name: 'Built-in engine (JPL approximate elements + Meeus Moon)',
  lon(b, ms) {
    if (b === 'Moon') return moonFB(ms).lon;
    const T = cent(ms), e = helio('Earth', T), shift = 1.39697 * T + .000308 * T * T + nut(T);
    if (b === 'Sun') return mod(atan2(-e[1], -e[0]) + shift - .00569);
    let p = helio(b, T), r = 0;
    for (let i = 0; i < 2; i++) { r = Math.hypot(p[0]-e[0], p[1]-e[1], p[2]-e[2]); p = helio(b, cent(ms - r * 499004.8)); }
    const l = atan2(p[1]-e[1], p[0]-e[0]), sun = atan2(-e[1], -e[0]);
    return mod(l + shift - .00569 * cos(sun - l));
  },
  moonLat: ms => moonFB(ms).lat,
  gast(ms) { const d = (ms - J2000) / DAY, T = d / 36525; return mod(280.46061837 + 360.98564736629*d + .000387933*T*T + nut(T)*.9175); },
  obl: ms => 23.4392911 - .0130042 * cent(ms) + .00256 * cos(125.04 - 1934.136 * cent(ms))
};
/* ---------- primary engine ---------- */
const A = () => window.Astronomy;
const primary = {
  name: 'astronomy-engine 2.1.19',
  lon(b, ms) {
    const t = new Date(ms), a = A();
    if (b === 'Moon') return mod(a.EclipticGeoMoon(t).lon);
    if (b === 'Sun') return mod(a.SunPosition(t).elon);
    return mod(a.Ecliptic(a.GeoVector(b, t, true)).elon);
  },
  moonLat: ms => A().EclipticGeoMoon(new Date(ms)).lat,
  gast: ms => mod(A().SiderealTime(new Date(ms)) * 15),
  obl: ms => fallback.obl(ms)          // IAU mean obliquity plus nutation; needs no library call
};
function agreement() {            // independent cross-check of the two engines
  const at = [J2000, Date.UTC(1985, 5, 9, 4), Date.UTC(2026, 11, 22, 18)];
  let worst = 0, body = '';
  for (const ms of at) {
    for (const b of BODIES) { const x = Math.abs(diff(primary.lon(b, ms), fallback.lon(b, ms))); if (!(x <= worst)) { worst = x; body = b; } }
    const g = Math.abs(diff(primary.gast(ms), fallback.gast(ms))); if (!(g <= worst)) { worst = g; body = 'Sidereal time'; }
  }
  return { worst, body };
}
let eng = fallback, check = null;
try { if (A()) { check = agreement(); if (check.worst < .4) eng = primary; } } catch (e) { check = { error: String(e) }; }

/* ---------- positions ---------- */
const memo = new Map();
function lon(b, ms) {
  const k = b + ms; let v = memo.get(k);
  if (v === undefined) { if (memo.size > 60000) memo.clear(); v = eng.lon(b, ms); memo.set(k, v); }
  return v;
}
const speed = (b, ms) => diff(lon(b, ms + 36e5 * 6), lon(b, ms - 36e5 * 6)) * 2;
const ayanamsa = ms => 23.853 + 1.39697 * cent(ms);     // Lahiri, linear model
const signOf = l => Math.floor(mod(l) / 30);
function fmt(l) { let m = Math.floor(mod(l) * 60 + 1e-6); const s = Math.floor(m / 1800); m -= s * 1800; return { sign: SIGNS[s], deg: Math.floor(m / 60), min: m % 60, text: `${Math.floor(m/60)}°${String(m%60).padStart(2,'0')}′ ${SIGNS[s]}` }; }
function sky(ms, zodiac = 'tropical') {
  const off = zodiac === 'sidereal' ? ayanamsa(ms) : 0, o = {};
  for (const b of BODIES) { const l = mod(lon(b, ms) - off), v = speed(b, ms); o[b] = { body: b, lon: l, speed: v, retro: v < 0, ...fmt(l), signIndex: signOf(l) }; }
  return o;
}
/* ---------- houses ---------- */
function angles(ms, lat, lng) {
  const ramc = mod(eng.gast(ms) + lng), e = eng.obl(ms);
  const mc = atan2(sin(ramc), cos(ramc) * cos(e));
  const asc = atan2(cos(ramc), -(sin(ramc) * cos(e) + tan(lat) * sin(e)));
  return { ramc, e, mc, asc };
}
function houses(ms, lat, lng, system, off = 0) {
  const g = angles(ms, lat, lng), { asc, mc, ramc, e } = g; let c = [], used = system;
  const spread = (a, b) => mod(b - a) / 3;
  if (system === 'placidus' && Math.abs(lat) > 66) used = 'porphyry';
  if (used === 'placidus') {
    const cusp = (base, f, sgn) => { let ra = ramc + base, l = 0;
      for (let i = 0; i < 60; i++) { l = atan2(sin(ra), cos(ra) * cos(e)); const dec = Math.asin(sin(e) * sin(l)) / D, ad = Math.asin(Math.max(-1, Math.min(1, tan(lat) * tan(dec)))) / D;
        const n = sgn > 0 ? ramc + f * (90 + ad) : ramc + 180 - f * (90 - ad); if (Math.abs(diff(n, ra)) < 1e-7) break; ra = n; } return l; };
    const c11 = cusp(30, 1/3, 1), c12 = cusp(60, 2/3, 1), c2 = cusp(120, 2/3, -1), c3 = cusp(150, 1/3, -1);
    c = [asc, c2, c3, mc + 180, c11 + 180, c12 + 180, asc + 180, c2 + 180, c3 + 180, mc, c11, c12];
  } else if (used === 'porphyry') {
    const ic = mod(mc + 180), q1 = spread(asc, ic), q2 = spread(ic, mod(asc + 180));
    c = [asc, asc+q1, asc+2*q1, ic, ic+q2, ic+2*q2]; c = c.concat(c.map(x => x + 180));
  } else if (used === 'equal') c = [...Array(12)].map((_, i) => asc + i * 30);
  c = c.map(x => mod(x - off));
  const a = mod(asc - off), m = mod(mc - off);
  if (used === 'whole') { const s = signOf(a) * 30; c = [...Array(12)].map((_, i) => mod(s + i * 30)); }
  return { cusps: c, asc: a, mc: m, system: used, fellBack: used !== system };
}
const houseOf = (l, cusps) => { for (let i = 0; i < 12; i++) if (mod(l - cusps[i]) < mod(cusps[(i + 1) % 12] - cusps[i])) return i + 1; return 12; };
/* ---------- aspects ---------- */
const ASPECTS = [
  { name: 'conjunction', angle: 0, orb: 8, tone: 'blend', glyph: '☌' }, { name: 'sextile', angle: 60, orb: 5, tone: 'ease', glyph: '⚹' },
  { name: 'square', angle: 90, orb: 7, tone: 'stretch', glyph: '□' }, { name: 'trine', angle: 120, orb: 7, tone: 'ease', glyph: '△' },
  { name: 'opposition', angle: 180, orb: 8, tone: 'stretch', glyph: '☍' }];
const LUM = { Sun: 1, Moon: 1 };
function aspectBetween(l1, l2, scale = 1) {
  const s = Math.abs(diff(l1, l2));
  for (const a of ASPECTS) { const o = Math.abs(s - a.angle); if (o <= a.orb * scale) return { ...a, exactness: o, strength: 1 - o / (a.orb * scale) }; }
  return null;
}
function natalAspects(pts) {
  const out = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    if (pts[i].body === 'Ascendant' && pts[j].body === 'Midheaven') continue;
    const a = aspectBetween(pts[i].lon, pts[j].lon, LUM[pts[i].body] || LUM[pts[j].body] ? 1 : .85);
    if (a) out.push({ a: pts[i].body, b: pts[j].body, ...a });
  }
  return out.sort((x, y) => y.strength - x.strength);
}
/* ---------- time zones ---------- */
function tzOffset(ms, tz) {
  const p = {}; for (const x of new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms))) p[x.type] = +x.value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}
function toUTC(date, time, tz) {
  const [y, m, d] = date.split('-').map(Number), [h, n] = (time || '12:00').split(':').map(Number);
  const local = Date.UTC(y, m - 1, d, h, n); let ms = local;
  for (let i = 0; i < 3; i++) ms = local - tzOffset(ms, tz);
  return ms;
}
/* ---------- natal chart ---------- */
function chart(p, opt = {}) {
  const zodiac = opt.zodiac || 'tropical', system = opt.houses || 'whole', known = p.timeKind !== 'unknown';
  const ms = toUTC(p.date, known ? p.time : '12:00', p.tz), off = zodiac === 'sidereal' ? ayanamsa(ms) : 0;
  const planets = sky(ms, zodiac), h = known ? houses(ms, p.lat, p.lng, system, off) : null;
  const list = BODIES.map(b => planets[b]);
  if (h) for (const x of list) x.house = houseOf(x.lon, h.cusps);
  const pts = list.slice(); let asc = null, mc = null;
  if (h) { asc = { body: 'Ascendant', lon: h.asc, ...fmt(h.asc), signIndex: signOf(h.asc) }; mc = { body: 'Midheaven', lon: h.mc, ...fmt(h.mc), signIndex: signOf(h.mc) }; pts.push(asc, mc); }
  let moonRange = null;
  if (!known) { const a = toUTC(p.date, '00:00', p.tz), z = a + DAY - 6e4, m1 = signOf(lon('Moon', a) - off), m2 = signOf(lon('Moon', z) - off); moonRange = m1 === m2 ? [SIGNS[m1]] : [SIGNS[m1], SIGNS[m2]]; }
  const el = { Fire: 0, Earth: 0, Air: 0, Water: 0 }, mo = { Cardinal: 0, Fixed: 0, Mutable: 0 };
  for (const x of list) { el[ELEMENTS[x.signIndex % 4]]++; mo[MODES[x.signIndex % 3]]++; }
  // with no birth time the Moon can be 6-7 degrees off, so it is left out of aspects
  return { ms, zodiac, system: h ? h.system : null, fellBack: h && h.fellBack, known, planets, list, houses: h, asc, mc, moonRange, elements: el, modes: mo, aspects: natalAspects(known ? pts : pts.filter(x => x.body !== 'Moon')) };
}
/* ---------- phases and events ---------- */
const PHASES = ['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
function moon(ms) {
  const e = mod(lon('Moon', ms) - lon('Sun', ms)), near = [0, 90, 180, 270].findIndex(q => Math.abs(diff(e, q)) < 6);
  return { angle: e, lit: (1 - cos(e)) / 2, name: near >= 0 ? PHASES[near * 2] : PHASES[Math.floor(e / 90) * 2 + 1], ...fmt(lon('Moon', ms)) };
}
function bisect(f, a, b) { let fa = f(a); for (let i = 0; i < 26 && b - a > 2e4; i++) { const m = (a + b) / 2, fm = f(m); if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return Math.round((a + b) / 2); }
function crossings(f, t0, t1, step) { const out = []; let a = t0, fa = f(a);
  for (let t = t0 + step; t < t1 + step; t += step) { const b = Math.min(t, t1), fb = f(b); if ((fa < 0) !== (fb < 0) && Math.abs(fa) < 90 && Math.abs(fb) < 90) out.push(bisect(f, a, b)); a = b; fa = fb; if (b === t1) break; } return out; }
const evMemo = new Map();
function events(t0, t1) {
  const key = t0 + '|' + t1; if (evMemo.has(key)) return evMemo.get(key);
  const ev = [];
  [0, 90, 180, 270].forEach((q, i) => crossings(t => diff(lon('Moon', t) - lon('Sun', t), q), t0, t1, DAY).forEach(t => {
    const lat = eng.moonLat(t), x = { t, kind: 'phase', phase: PHASES[i * 2], name: PHASES[i * 2], pos: fmt(lon('Moon', t)), body: 'Moon' };
    const near = Math.abs(lat);
    if (i === 0 && near < 1.5) { x.eclipse = near < 1.0 ? 'Solar eclipse' : 'Partial solar eclipse'; }
    if (i === 2 && near < 1.45) { x.eclipse = near < .4 ? 'Total lunar eclipse' : near < .95 ? 'Partial lunar eclipse' : 'Penumbral lunar eclipse'; }
    if (x.eclipse) x.name = `${x.eclipse}`;
    ev.push(x);
  }));
  for (const b of BODIES) {
    if (b !== 'Moon' && b !== 'Sun') { const f = t => speed(b, t); let a = t0, fa = f(a);
      for (let t = t0 + DAY; t <= t1; t += DAY) { const fb = f(t); if ((fa < 0) !== (fb < 0)) { const r = bisect(f, a, t); ev.push({ t: r, kind: 'station', body: b, retro: fb < 0, name: `${b} turns ${fb < 0 ? 'retrograde' : 'direct'}`, pos: fmt(lon(b, r)) }); } a = t; fa = fb; } }
    const step = b === 'Moon' ? DAY / 2 : DAY; let a = t0, sa = signOf(lon(b, a));
    for (let t = t0 + step; t < t1 + step; t += step) { const z = Math.min(t, t1), sb = signOf(lon(b, z));
      if (sb !== sa) { const edge = diff(lon(b, z), lon(b, a)) > 0 ? sb * 30 : sa * 30, r = bisect(x => diff(lon(b, x), edge), a, z); ev.push({ t: r, kind: 'ingress', body: b, sign: SIGNS[sb], name: `${b} enters ${SIGNS[sb]}` }); }
      a = z; sa = sb; if (z === t1) break; }
  }
  const slow = BODIES.filter(b => b !== 'Moon');
  for (let i = 0; i < slow.length; i++) for (let j = i + 1; j < slow.length; j++) for (const asp of ASPECTS)
    for (const q of asp.angle % 180 ? [asp.angle, -asp.angle] : [asp.angle])
      crossings(t => diff(lon(slow[i], t) - lon(slow[j], t), q), t0, t1, DAY).forEach(t => ev.push({ t, kind: 'aspect', a: slow[i], b: slow[j], aspect: asp.name, tone: asp.tone, glyph: asp.glyph, name: `${slow[i]} ${asp.name} ${slow[j]}` }));
  ev.sort((a, b) => a.t - b.t); evMemo.set(key, ev); return ev;
}
/* transits to natal points active at a moment */
const TORB = { Sun: 2, Moon: 4, Mercury: 1.5, Venus: 2, Mars: 2, Jupiter: 2.5, Saturn: 2.5, Uranus: 2, Neptune: 2, Pluto: 2 };
const TW = { Moon: .55, Sun: 1, Mercury: .8, Venus: .95, Mars: 1.1, Jupiter: 1.35, Saturn: 1.4, Uranus: 1.3, Neptune: 1.2, Pluto: 1.3 };
const NW = { Sun: 1.3, Moon: 1.3, Ascendant: 1.2, Midheaven: 1.1, Mercury: 1.1, Venus: 1.1, Mars: 1.1, Jupiter: .8, Saturn: .85, Uranus: .55, Neptune: .55, Pluto: .55 };
function transits(ch, ms, opt = {}) {
  const off = ch.zodiac === 'sidereal' ? ayanamsa(ms) : 0, out = [];
  const pts = ch.list.filter(p => ch.known || p.body !== 'Moon').concat(ch.known ? [ch.asc, ch.mc] : []);
  for (const b of BODIES) { if (opt.noMoon && b === 'Moon') continue;
    const l = mod(lon(b, ms) - off);
    for (const n of pts) for (const a of ASPECTS) { const o = Math.abs(Math.abs(diff(l, n.lon)) - a.angle);
      if (o <= TORB[b]) { const next = Math.abs(Math.abs(diff(lon(b, ms + 36e5) - off, n.lon)) - a.angle);
        out.push({ t: b, n: n.body, aspect: a.name, tone: a.tone, glyph: a.glyph, orb: o, applying: next < o, weight: TW[b] * NW[n.body] * (1.15 - o / TORB[b]) * (a.name === 'sextile' ? .75 : 1), house: ch.houses ? houseOf(l, ch.houses.cusps) : null, natalHouse: n.house || null, tSign: SIGNS[signOf(l)], nSign: n.sign, retro: speed(b, ms) < 0 }); } } }
  return out.sort((x, y) => y.weight - x.weight);
}
/* exact hits and in-orb windows for the slower planets */
function windows(ch, t0, days, bodies = ['Mars','Jupiter','Saturn','Uranus','Neptune','Pluto','Venus','Sun']) {
  const out = [], t1 = t0 + days * DAY;
  const pts = ch.list.filter(p => (ch.known || p.body !== 'Moon') && NW[p.body] > .7).concat(ch.known ? [ch.asc, ch.mc] : []);
  for (const b of bodies) for (const n of pts) for (const asp of ASPECTS) for (const q of asp.angle % 180 ? [asp.angle, -asp.angle] : [asp.angle]) {
    const off = ch.zodiac === 'sidereal' ? ayanamsa(t0) : 0, f = t => diff(lon(b, t) - off - n.lon, q);
    crossings(f, t0, t1, DAY).forEach(t => { let a = t, z = t; const lim = 200;
      for (let i = 0; i < lim && Math.abs(f(a)) < 1; i++) a -= DAY; for (let i = 0; i < lim && Math.abs(f(z)) < 1; i++) z += DAY;
      out.push({ t: b, n: n.body, aspect: asp.name, tone: asp.tone, glyph: asp.glyph, at: t, from: a, to: z, retro: speed(b, t) < 0, weight: TW[b] * NW[n.body] }); });
  }
  return out.sort((x, y) => x.at - y.at);
}
function solarReturn(ch, year) {      // Sun back at its natal tropical longitude
  const natal = lon('Sun', ch.ms), b = new Date(ch.ms), c = Date.UTC(year, b.getUTCMonth(), b.getUTCDate());
  return crossings(t => diff(lon('Sun', t), natal), c - 3 * DAY, c + 3 * DAY, DAY)[0] || null;
}
function synastry(A1, B1) {
  const out = [], pts = c => c.list.filter(p => c.known || p.body !== 'Moon').concat(c.known ? [c.asc] : []);
  for (const a of pts(A1)) for (const b of pts(B1)) { const x = aspectBetween(a.lon, b.lon, .8); if (x) out.push({ a: a.body, b: b.body, aSign: a.sign, bSign: b.sign, ...x }); }
  return out.sort((x, y) => y.strength - x.strength);
}
window.Eph = { DAY, BODIES, SIGNS, ELEMENTS, MODES, ASPECTS, PHASES, mod, diff, lon, speed, fmt, sky, signOf, houseOf, houses, chart, moon, events, transits, windows, synastry, solarReturn, toUTC, tzOffset, ayanamsa, aspectBetween,
  engine: () => eng.name, precise: () => eng === primary, check, _fb: fallback };
})();
