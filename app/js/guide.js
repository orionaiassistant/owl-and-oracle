/* ORACLE · the guide. Every answer is written on this device by brain.js, from the person's own chart, cards, numbers and today's sky.
   No outside AI is used and no question leaves the device. The one exception is a short topic looked up on Wikipedia, only when asked. */
(() => {
const { me, chartOf, prefs, esc } = OR;
const wit = (cards, at) => { const p = me(), on = p && prefs().aiChart, now = at ? new Date(at) : new Date(); return TR.witnesses(cards, { chart: on ? chartOf(p) : null, sky: Eph.sky(+now, prefs().zodiac), moon: Eph.moon(+now), date: on ? p.date : null, nums: on ? NU.profile(p.date, '', now) : null, now }); };
/* Accuracy check: every card, orientation and birth placement in an answer is compared with the real draw and chart before it is kept. */
const wikiAnswer = w => ({ text: `**${w.title}.** ${w.text}`, wiki: { title: w.title, url: w.url }, used: ['Wikipedia'], look: '', next: ['How does this show up for me?', 'How is my day looking?'], go: [], about: { k: 'word', gist: w.text.split('. ')[0].replace(/\.?$/, '.'), extra: [], why: ['This summary comes from Wikipedia, which volunteers write and correct.'], step: '', q: '' } });
const slow = ms => new Promise(r => setTimeout(r, ms));
/* Order: safety first, then the Oracle's own reading */
async function ask(history, { onUse = () => {}, signal, spread, bond, reso } = {}) {
  const mine = BRAIN.answer(history, { spread, bond }), one = mine.about.k === 'card' && mine.about.cards, own = { look: mine.look, text: mine.text, used: mine.used, next: mine.next, go: mine.go, about: mine.about, care: mine.care, cards: one ? one.slice(0, 1).map(id => ({ id, rev: /, reversed\*\*/.test(mine.text) })) : [] };
  if (mine.care) return own;
  /* questions about the rune, the Moon, the elements or why the cards connect are answered from the reading itself */
  if (reso) { const a = RESO.reply(history.at(-1).text, reso.r, reso.env()); if (a) { onUse(a.used); await slow(650); return a; } }
  /* unsure about a general topic: with permission, look it up before answering */
  if (mine.look && prefs().web) { onUse(['Wikipedia']); const w = await SOURCES.look(mine.look); if (w.text) return { ...own, ...wikiAnswer(w) }; }
  onUse(mine.used.length ? mine.used : ['your question']); await slow(650); if (signal && signal.aborted) throw new DOMException('stopped', 'AbortError'); return own;
}
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)\*([^*\n]+)\*/g, '$1<em>$2</em>');
const md = t => String(t).trim().split(/\n{2,}/).map(b => { const l = b.split('\n'); if (l.every(x => /^\s*([-*•]|\d+\.)\s/.test(x))) return `<ul>${l.map(x => `<li>${inline(x.replace(/^\s*([-*•]|\d+\.)\s/, ''))}</li>`).join('')}</ul>`; return l.map(x => /^\s*[-*•]\s/.test(x) ? `<ul><li>${inline(x.replace(/^\s*[-*•]\s/, ''))}</li></ul>` : `<p>${inline(x.replace(/^#+\s*/, ''))}</p>`).join(''); }).join('');
window.GUIDE = { wikiAnswer, wit, ask, md };
})();
