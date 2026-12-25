/* ORACLE · sound. Original sounds in one key (D major pentatonic), so any two played together harmonize.
   Rules: taps are quiet, celebrations are rare, nothing loops, and sound mixes with the person's own music
   and obeys the silent switch where the browser allows it. */
(() => {
const NAMES = ['tap','nav','open','toggle','shuffle','deal','flip','note','major','complete','correct','wrong','lesson','level','send','reply','save','hoot','wings','chart'];
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 24];      // semitones: ten cards climb a scale
let ctx = null, out = null, on = true; const buf = {}, want = {}, last = {};
function load(n) { return want[n] ??= fetch(`sfx/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new Promise((y, x) => ctx.decodeAudioData(b, y, x))).then(b => { buf[n] = b; }).catch(() => { delete want[n]; }); }
function wake() { if (!on) return; try { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; if (navigator.audioSession) navigator.audioSession.type = 'ambient'; ctx = new A({ latencyHint: 'interactive' }); out = ctx.createGain(); out.gain.value = 1.9; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 6; out.connect(lim); lim.connect(ctx.destination); NAMES.forEach(load); } if (ctx.state !== 'running') ctx.resume(); } catch {} }
const live = new Set(); /* so a skipped scene takes its sounds with it */
function play(n, o = {}) {
  if (!on || !ctx || document.hidden) return; const t0 = performance.now(); if (!o.delay && last[n] && t0 - last[n] < 45) return; last[n] = t0;
  const go = () => { if (!buf[n] || !on || ctx.state !== 'running') return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf[n]; s.playbackRate.value = o.rate || 1; g.gain.value = o.vol ?? 1; s.connect(g); g.connect(out); s.start(ctx.currentTime + (o.delay || 0)); live.add(s); s.onended = () => live.delete(s); };
  buf[n] ? go() : load(n).then(() => { if (performance.now() - t0 < 350) go(); });
}
const buzz = p => { try { on && navigator.vibrate && navigator.vibrate(p); } catch {} };
addEventListener('pointerdown', wake, { capture: true, passive: true }); addEventListener('keydown', wake, { capture: true });
window.SFX = { ctx: () => { wake(); return ctx; }, play, stop: () => { live.forEach(s => { try { s.stop(ctx.currentTime + .05); } catch {} }); live.clear(); }, buzz, step: i => play('note', { rate: 2 ** (PENTA[i % 10] / 12), vol: .9 - i * .035, delay: .16 }), set: v => { on = v; if (v) wake(); }, ready: () => Object.keys(buf).length };
})();
