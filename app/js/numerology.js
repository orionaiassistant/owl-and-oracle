/* ORACLE · numerology. Modern Pythagorean system. Master numbers 11, 22 and 33 are kept where tradition keeps them. */
(() => {
const MASTER = [11, 22, 33], dsum = n => String(n).split('').reduce((a, b) => a + +b, 0);
function reduce(n, keep = true) { const steps = [n]; while (n > 9 && !(keep && MASTER.includes(n))) { n = dsum(n); steps.push(n); } return { n, steps }; }
const val = c => (c.charCodeAt(0) - 65) % 9 + 1;
const clean = s => (s || '').normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();
function isVowel(w, i) { const c = w[i]; if ('AEIOU'.includes(c)) return true; return c === 'Y' && !'AEIOU'.includes(w[i - 1] || '_') && !'AEIOU'.includes(w[i + 1] || '_'); }
const show = s => s.join(' → ');
function nameNum(name, pick) {
  const parts = (name || '').split(/\s+/).map(clean).filter(Boolean), res = [];
  for (const w of parts) { const l = [...w].map((c, i) => ({ c, v: val(c), i })).filter(x => pick(w, x.i)); const t = l.reduce((a, x) => a + x.v, 0); if (t) res.push({ how: `${l.map(x => x.c + x.v).join(' ')} = ${t}`, r: reduce(t) }); }
  if (!res.length) return null; const tot = res.reduce((a, x) => a + x.r.n, 0), f = reduce(tot);
  return { n: f.n, how: res.map(x => `${x.how}${x.r.steps.length > 1 ? ' → ' + x.r.n : ''}`).join('; ') + (res.length > 1 ? `. Then ${res.map(x => x.r.n).join(' + ')} = ${show(f.steps)}` : '') };
}
function profile(date, name, now = new Date()) {
  const [y, m, d] = date.split('-').map(Number), o = {};
  const a = reduce(m), b = reduce(d), c = reduce(dsum(y)), L = reduce(a.n + b.n + c.n);
  o.lifePath = { n: L.n, how: `Month ${m}→${a.n}, day ${d}→${b.n}, year ${y}→${c.n}. ${a.n} + ${b.n} + ${c.n} = ${show(L.steps)}` };
  o.birthday = { n: reduce(d).n, how: `Born on the ${AT.ord(d)}: ${show(reduce(d).steps)}` };
  const e = nameNum(name, () => true); if (e) { o.expression = e; const s = nameNum(name, isVowel), p = nameNum(name, (w, i) => !isVowel(w, i)); if (s) o.soulUrge = s; if (p) o.personality = p;
    const t = reduce(L.n + e.n); o.maturity = { n: t.n, how: `Life Path ${L.n} + Expression ${e.n} = ${show(t.steps)}` }; }
  Object.assign(o, cycles(date, now)); return o;
}
function cycles(date, now) {
  const [, m, d] = date.split('-').map(Number), Y = now.getFullYear(), M = now.getMonth() + 1, D = now.getDate();
  const py = reduce(reduce(m, false).n + reduce(d, false).n + reduce(Y, false).n, false), pm = reduce(py.n + M, false), pd = reduce(pm.n + D, false);
  return { year: { n: py.n, how: `Birth month ${m} + birth day ${d} + ${Y}, each reduced: ${show(py.steps)}` }, month: { n: pm.n, how: `Personal Year ${py.n} + month ${M} = ${show(pm.steps)}` }, day: { n: pd.n, how: `Personal Month ${pm.n} + day ${D} = ${show(pd.steps)}` } };
}
const NUM = {1:['The Pioneer','independence, initiative','You learn by going first. Growth comes from trusting your own judgment and still letting people in.'],2:['The Diplomat','cooperation, sensitivity','You sense what others need. Growth comes from counting yourself among them.'],3:['The Storyteller','expression, joy','You lift a room with words or art. Growth comes from finishing what delights you.'],4:['The Builder','order, dedication','You make things that hold. Growth comes from flexibility.'],5:['The Explorer','freedom, change','You need variety. Growth comes from choosing a few things deeply.'],6:['The Caretaker','responsibility, harmony','You look after people and places. Growth comes from helping without taking over.'],7:['The Seeker','analysis, inner life','You want to know why. Growth comes from sharing what you find.'],8:['The Steward','ambition, power','You understand resources and results. Growth comes from using influence generously.'],9:['The Humanitarian','compassion, completion','You think beyond yourself. Growth comes from letting go gracefully.'],11:['The Intuitive (master 11)','inspiration, sensitivity','A heightened 2. You pick up a great deal, and need calm to use it.'],22:['The Master Builder (22)','vision made real','A heightened 4. You can turn large ideas into working things, one brick at a time.'],33:['The Master Teacher (33)','devoted service','A heightened 6. Your care teaches by example. Some schools do not use 33.']};
const YEAR = [,'Start. Plant the seed for a nine-year cycle.','Wait and partner. Details and patience.','Create and be seen. Say yes to people.','Lay foundations. Work, order, health habits.','Change. Travel, movement, surprises.','Home and heart. Family and commitments.','Go inward. Study, rest, question.','Harvest. Work, money, recognition.','Finish. Clear out and forgive before a new cycle.'];
const LABEL = { lifePath:['Life Path','The main road, from your full birth date'],birthday:['Birthday Number','A talent, from the day of the month'],expression:['Expression','Your abilities, from every letter of your birth name'],soulUrge:['Soul Urge','Inner desire, from the vowels'],personality:['Personality','Outer impression, from the consonants'],maturity:['Maturity','What ripens with age'],year:['Personal Year','The theme of this calendar year'],month:['Personal Month','This month within your year'],day:['Personal Day','Today within your month'] };
const ANGEL = {111:'Beginnings and focus. Notice what you were thinking about.',222:'Balance and partnership. Things may need time to line up.',333:'Expression and support. Say it, make it, ask for company.',444:'Stability. Keep building; the foundation matters.',555:'Change. Loosen your grip on how it has to look.',666:'Rebalance. Return attention to care and home. It is not an evil sign in numerology.',777:'Reflection. Study, rest and trust your inquiry.',888:'Flow of effort and reward. Look at how you handle resources.',999:'Completion. Something may be ready to end.',1111:'The best-known one. Popularly read as a prompt to notice your thoughts and set an intention.',1212:'Step forward from a steady base.',1234:'One step after another.'};
const PAIRS = [[1,5,7],[2,4,8],[3,6,9]], root = n => n > 9 ? dsum(n) : n;
function compat(a, b) { const x = root(a), y = root(b); if (x === y) return ['Same number','You recognize each other quickly, strengths and blind spots alike.']; if (PAIRS.some(p => p.includes(x) && p.includes(y))) return ['Natural group','Many numerologists place these in the same family of three, so your pace and motives tend to match.']; return ['Different families',`${NUM[x][0]} meets ${NUM[y][0]}. You will often approach things differently, which is useful once you name it.`]; }
window.NU = { profile, cycles, reduce, NUM, YEAR, LABEL, ANGEL, compat };
})();
