/* ORACLE · the cast. Every character in the Academy's stories, drawn from one shared body so they feel like one family with the wizard.
   A character is built once and then moved by its scene. Blinking, breathing and swaying are CSS, so they never stop for a redraw. */
(() => {
const O = (x, y, r, f, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`, P = (d, f, a = '') => `<path d="${d}" fill="${f}" ${a}/>`, L = (d, c, w = 3, a = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`, S4 = ART.star4, INK = '#2b1f5e';
const SKIN = { a: ['#ffd9bd', '#f3b996'], b: ['#eebb92', '#d99a6c'], c: ['#cf9565', '#b3784a'], d: ['#a86f48', '#8c5735'], g: ['#cfd4ff', '#a9aef0'] };
/* what they hold. Drawn around the hand at 0,0 */
const ITEM = {
  bolt: () => P('M4 -34L-14 2H-2L-8 32L16 -8H3L12 -34Z', '#ffd36e') + P('M4 -34L-14 2H-2L6 -34Z', '#fff0b8'),
  trident: () => L('M0 40V-34', '#e0a63a', 5) + L('M-13 -42V-28Q-13 -18 0 -18T13 -28V-42M0 -46V-20', '#ffd36e', 5),
  key: () => L('M0 40V-22', '#ffcf4a', 5) + `<circle cx="0" cy="-32" r="9" fill="none" stroke="#ffcf4a" stroke-width="5"/>` + L('M1 36H10M1 27H8', '#ffcf4a', 5),
  scepter: () => L('M0 38V-26', '#e0a63a', 5) + O(0, -32, 8, '#ffd36e') + S4(0, -32, 5, '#fff'),
  spear: () => L('M0 42V-30', '#a4703c', 5) + P('M0 -52L9 -30H-9Z', '#dfe4ff') + P('M0 -52L9 -30H0Z', '#b3b9e8'),
  lyre: () => L('M-13 -26Q-20 0 -8 14H8Q20 0 13 -26', '#ffcf6b', 6) + L('M-13 -18H13', '#e0a63a', 4) + L('M-5 -17V12M0 -17V13M5 -17V12', '#fff', 1.6),
  bow: () => L('M-6 -34Q24 0 -6 34', '#c98a4a', 5) + L('M-6 -34L-14 0L-6 34', '#fff', 1.6) + L('M-18 0H20', '#e6e0ff', 3) + P('M28 0L17 -6V6Z', '#e6e0ff'),
  rose: () => L('M0 20Q-4 0 0 -8', '#3f9e80', 4) + O(0, -16, 11, '#ff7f9f') + O(3, -17, 6, '#ffb0c4') + P('M0 6Q-14 4 -15 -6Q-3 -6 0 6Z', '#5cc79d'),
  sword: () => P('M-4 6V-40L0 -48L4 -40V6Z', '#e6e9ff') + P('M0 -48L4 -40V6H0Z', '#b3b9e8') + L('M-11 7H11', '#e0a63a', 5) + L('M0 8V18', '#8a5a34', 6),
  hammer: () => L('M0 26V-20', '#a4703c', 6) + `<rect x="-18" y="-36" width="36" height="19" rx="5" fill="#8d93c4"/><rect x="0" y="-36" width="18" height="19" rx="5" fill="#6b71a6"/>`,
  staff2: () => L('M0 40V-34', '#e0a63a', 4) + L('M0 26Q-14 18 0 8T0 -10T0 -24', '#5cc79d', 3.4) + L('M0 26Q14 18 0 8', '#3f9e80', 3.4) + P('M0 -34C-10 -46 -24 -44 -28 -38C-18 -38 -14 -30 0 -30ZM0 -34C10 -46 24 -44 28 -38C18 -38 14 -30 0 -30Z', '#fff'),
  wheat: () => L('M0 34V-12M-9 32Q-8 4 -14 -8M9 32Q8 4 14 -8', '#d99a2b', 3) + [[0, -26], [-16, -20], [16, -20]].map(([x, y]) => [0, 1, 2].map(i => `<ellipse cx="${x - 4}" cy="${y + i * 7}" rx="4" ry="6" fill="#ffd36e" transform="rotate(-24 ${x - 4} ${y + i * 7})"/><ellipse cx="${x + 4}" cy="${y + i * 7}" rx="4" ry="6" fill="#ffc04a" transform="rotate(24 ${x + 4} ${y + i * 7})"/>`).join('')).join(''),
  cup: () => P('M-14 -26H14Q13 -8 0 -6Q-13 -8 -14 -26Z', '#ffd36e') + P('M0 -26H14Q13 -8 0 -6Z', '#e0a63a') + L('M0 -6V6M-9 8H9', '#e0a63a', 4) + `<ellipse cx="0" cy="-26" rx="13" ry="3.600" fill="#9c2a58"/>`,
  flame: () => P('M-15 0H15Q12 13 0 13T-15 0Z', '#e0a63a') + `<g class="gd-fl">${P('M0 -36C12 -20 15 -12 11 -3Q6 3 0 3T-11 -3C-15 -12 -7 -18 0 -36Z', '#ff8a4c')}${P('M0 -20C6 -12 7 -7 5 -2Q3 2 0 2T-5 -2C-7 -7 -3 -10 0 -20Z', '#ffe08a')}</g>`,
  fruit: () => O(0, -8, 14, '#d63a5e') + P('M0 -22A14 14 0 0 1 0 6Z', '#b0284a') + P('M-6 -21L-4 -30L0 -24L4 -30L6 -21Z', '#e0a63a') + [[-5, -8], [0, -12], [-2, -3]].map(([x, y]) => O(x, y, 2.4, '#ffb0c4')).join(''),
  scythe: () => L('M0 40V-34', '#a4703c', 5) + P('M0 -36Q28 -40 36 -14Q20 -26 0 -26Z', '#dfe4ff'),
  crook: () => L('M0 44V-26Q0 -42 13 -40T20 -24', '#a4703c', 5),
  dove: () => `<g transform="translate(0 -18)">${P('M-18 2Q-6 -8 6 -4Q12 -12 18 -6Q16 0 11 2Q4 14 -10 8Q-16 8 -24 12Q-20 6 -18 2Z', '#fff')}${P('M-6 -2Q-10 -18 4 -20Q8 -10 4 0Z', '#e6e9ff')}${O(13, -5, 1.6, INK)}</g>`,
  laurel: () => L('M0 24Q-3 -6 6 -30', '#3f9e80', 3) + [[-6, 8], [7, 0], [-5, -8], [9, -14], [0, -22]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="9" fill="#5cc79d" transform="rotate(${i % 2 ? 40 : -40} ${x} ${y})"/>`).join(''),
  bread: () => `<ellipse cx="0" cy="-4" rx="19" ry="12" fill="#d99a5a"/>` + P('M0 -16Q19 -16 19 -4Q19 8 0 8Z', '#c07f3f') + L('M-9 -9L-5 -2M-1 -11L3 -3M8 -9L11 -3', '#fff0d0', 2.4),
  net: () => L('M-14 -18Q0 -8 14 -18M-14 -18Q-16 12 0 18Q16 12 14 -18M-8 -14L6 14M8 -14L-6 14', '#cdbfff', 2.2),
  fire: () => ITEM.flame()
};
/* on the head */
const HEAD = {
  crown: () => P('M-22 -58L-25 -80L-11 -68L0 -86L11 -68L25 -80L22 -58Z', '#ffd36e') + P('M0 -86L11 -68L25 -80L22 -58H0Z', '#e9ac3f') + O(0, -65, 3.4, '#ff7f9f'),
  laurel: () => L('M-29 -46Q-26 -68 0 -70T29 -46', '#3f9e80', 3) + [-27, -21, -12, 12, 21, 27].map(x => { const y = -46 - Math.sqrt(Math.max(0, 1 - (x / 30) ** 2)) * 24; return `<ellipse cx="${x}" cy="${y}" rx="4.400" ry="8.500" fill="#6fd3a8" transform="rotate(${x < 0 ? 40 : -40} ${x} ${y})"/>`; }).join(''),
  diadem: () => L('M-27 -52Q0 -66 27 -52', '#ffd36e', 6) + S4(0, -63, 9, '#fff3cf'),
  helmet: () => P('M-30 -38Q-34 -76 0 -76T30 -38Q22 -52 0 -53T-30 -38Z', '#ffcf6b') + P('M0 -76Q34 -76 30 -38Q22 -52 0 -53Z', '#e0a63a') + P('M-5 -74Q-8 -100 16 -96Q34 -90 36 -66Q24 -84 5 -74Z', '#e0544b'),
  dark: () => P('M-30 -38Q-34 -76 0 -76T30 -38Q22 -52 0 -53T-30 -38Z', '#4a3f86') + P('M0 -76Q34 -76 30 -38Q22 -52 0 -53Z', '#352c69') + P('M-14 -72L-10 -88L0 -76L10 -88L14 -72Z', '#b9a5ff'),
  wings: () => P('M-30 -44Q-32 -66 0 -68T30 -44Q18 -56 0 -56T-30 -44Z', '#ffd36e') + `<g class="gd-w1">${P('M-28 -52C-44 -62 -52 -78 -50 -88C-38 -84 -26 -72 -24 -58Z', '#fff')}</g><g class="gd-w2">${P('M28 -52C44 -62 52 -78 50 -88C38 -84 26 -72 24 -58Z', '#e6e9ff')}</g>`,
  rays: () => ART.rays(0, -42, 34, 50, 16, '#ffd36e', .95), moon: () => P('M-15 -82A16 16 0 0 0 15 -82A20 20 0 0 1 -15 -82Z', '#fff6de') + L('M-27 -52Q0 -64 27 -52', '#cfd4ff', 4),
  ivy: () => L('M-29 -48Q0 -72 29 -48', '#3f9e80', 3) + [[-26, -53], [-14, -63], [14, -63], [26, -53]].map(([x, y]) => P(`M${x} ${y - 8}L${x + 8} ${y}L${x + 4} ${y + 8}H${x - 4}L${x - 8} ${y}Z`, '#5cc79d')).join('') + [[-4, -66], [4, -66], [0, -60]].map(([x, y]) => O(x, y, 4.600, '#8a4bb0')).join(''),
  veil: s => '', flowers: () => [[-24, -54, '#ff9fc4'], [-13, -64, '#fff'], [0, -68, '#ffd36e'], [13, -64, '#fff'], [24, -54, '#ff9fc4']].map(([x, y, f]) => [0, 72, 144, 216, 288].map(a => O((x + 4.500 * Math.cos(a * Math.PI / 180)).toFixed(1), (y + 4.500 * Math.sin(a * Math.PI / 180)).toFixed(1), 3.400, f)).join('') + O(x, y, 2.600, '#e0a63a')).join(''), none: () => ''
};
const HAIRB = { long: c => P('M-31 -44Q-42 -4 -27 12H27Q42 -4 31 -44Z', c), mid: c => P('M-30 -42Q-36 -14 -24 -4H24Q36 -14 30 -42Z', c) }, FRONT = 'M-29 -34Q-33 -70 0 -70T29 -34Q24 -54 6 -58Q-20 -56 -29 -34Z';
const BEARD = { short: 'M-26 -34Q-25 -9 0 -8Q25 -9 26 -34Q20 -23 9 -25Q0 -28 -9 -25Q-20 -23 -26 -34Z', full: 'M-27 -36Q-29 0 0 4Q29 0 27 -36Q21 -24 10 -26Q0 -30 -10 -26Q-21 -24 -27 -36Z', long: 'M-27 -36Q-30 6 -10 16Q0 22 10 16Q30 6 27 -36Q21 -24 10 -26Q0 -30 -10 -26Q-21 -24 -27 -36Z' };
/* k = { s: skin, h: hair, hs: long|mid|short|bald, b: beard, r: [robe, shade], d: drape, top, item, left, glow, shut } */
const man = (k, o = {}) => { const [sk, sk2] = SKIN[k.s || 'b'], [r1, r2] = k.r, eye = k.shut || o.shut ? L('M-14 -37Q-10 -33 -6 -37M6 -37Q10 -33 14 -37', INK, 2.600) : `<g class="gd-e">${[-10, 10].map(x => `<ellipse cx="${x}" cy="-37" rx="3.300" ry="4.600" fill="${INK}"/>${O(x + 1.200, -39, 1.300, '#fff')}`).join('')}</g>`, vl = k.top === 'veil';
  return `<g class="gd-in">${k.glow ? `<circle class="gd-g" cx="0" cy="-38" r="48" fill="${k.glow}" opacity=".32"/>` : ''}${/rays/.test(k.top) ? HEAD.rays() : ''}${k.back ? k.back() : ''}${vl ? P('M-34 -40Q-36 -76 0 -77T34 -40Q42 0 32 20H-32Q-42 0 -34 -40Z', k.v || '#fff') : HAIRB[k.hs] ? HAIRB[k.hs](k.h) : ''}
  ${P('M-35 58Q-37 8 -14 -6H14Q37 8 35 58Z', r1)}${P('M4 -6H14Q37 8 35 58H12Q21 22 4 -6Z', r2)}${k.d ? P('M-24 0Q8 14 27 58H5Q-10 24 -32 18Z', k.d) : ''}${k.belt ? L('M-33 40Q0 48 33 40', k.belt, 6) : ''}
  ${L('M-28 12Q-42 28 -30 42', r1, 15)}${k.left ? '' : O(-29, 43, 7, sk)}${k.left ? `<g transform="translate(-34 30)"><g class="gd-l">${ITEM[k.left]()}</g></g>${O(-31, 36, 7.500, sk)}` : ''}
  ${k.item ? `<g transform="translate(47 -6)"><g class="gd-i">${ITEM[k.item]()}</g></g>` : ''}${L('M27 12Q46 16 47 0', r2, 15)}${O(47, -5, 7.800, sk)}
  <rect x="-8" y="-18" width="16" height="17" rx="7" fill="${sk2}"/>${vl ? '' : O(-27, -36, 5, sk) + O(27, -36, 5, sk2)}<ellipse cx="0" cy="-39" rx="27" ry="26.500" fill="${sk}"/>${P('M10 -63.500A27 26.500 0 0 1 10 -14.500Q22 -38 10 -63.500Z', sk2, 'opacity=".55"')}
  ${k.b ? P(BEARD[k.b], k.h) + P('M8 -26Q21 -24 27 -36Q28 -4 4 3Q18 -8 8 -26Z', '#000', 'opacity=".1"') : ''}${k.hs === 'bald' ? '' : P(FRONT, k.h) + (k.hs === 'curl' ? [[-26, -46], [-22, -58], [-10, -67], [4, -69], [17, -63], [26, -50]].map(([x, y]) => O(x, y, 8, k.h)).join('') : '') + (k.hs === 'bun' ? O(0, -76, 11, k.h) + L('M-9 -69H9', '#ffd36e', 4) : '')}${vl ? P('M-33 -36Q-36 -76 0 -77T33 -36Q28 -62 0 -62T-33 -36Z', k.v || '#fff') + P('M0 -77Q36 -76 33 -36Q28 -62 0 -62Z', k.v2 || '#e6dcff') : ''}
  ${eye}${L('M-15 -46Q-10 -49 -6 -46M6 -46Q10 -49 15 -46', k.b || /short|curl/.test(k.hs) ? k.h === '#fff' || k.h === '#f4f1ff' ? '#d8d0f5' : k.h : INK, 2.600, 'opacity=".8"')}<ellipse cx="-17" cy="-29" rx="4.600" ry="3" fill="#ff8fa6" opacity=".6"/><ellipse cx="17" cy="-29" rx="4.600" ry="3" fill="#ff8fa6" opacity=".6"/>${O(0, -31, 2.600, sk2)}${L('M-5 -21Q0 -16.500 5 -21', k.b ? '#7a2f45' : INK, 2.400)}
  ${k.top && !/rays|veil/.test(k.top) ? HEAD[k.top]() : ''}</g>`; };
const fan = () => [...Array(9)].map((_, i) => { const a = (-160 + i * 17.500) * Math.PI / 180, x = 66 * Math.cos(a), y = -20 + 70 * Math.sin(a); return L(`M0 0L${x.toFixed(1)} ${y.toFixed(1)}`, '#2f9a80', 4) + O(x.toFixed(1), y.toFixed(1), 11, '#3fb594') + O(x.toFixed(1), y.toFixed(1), 6.500, '#ffd36e') + O(x.toFixed(1), y.toFixed(1), 3.600, '#33238c'); }).join('');
const W = '#fdf6e6', W2 = '#e8d9ba';
const GODS = {
  zeus: { n: 'Zeus', of: 'Sky and thunder', w: ['Thunder', 'The eagle', 'Justice'], s: 'b', h: '#f4f1ff', hs: 'mid', b: 'long', r: [W, W2], d: '#6a48e6', top: 'crown', item: 'bolt' },
  hera: { n: 'Hera', of: 'Marriage and queens', w: ['The peacock', 'Marriage', 'Loyalty'], s: 'a', h: '#7a4632', hs: 'long', r: ['#c9a2ff', '#a478ec'], d: '#ffd36e', top: 'diadem', item: 'scepter', back: fan },
  poseidon: { n: 'Poseidon', of: 'The sea and earthquakes', w: ['The sea', 'Horses', 'Earthquakes'], s: 'b', h: '#5aa7c9', hs: 'mid', b: 'full', r: ['#5fd0c8', '#35a39f'], d: '#2f74c8', top: 'crown', item: 'trident' },
  hades: { n: 'Hades', of: 'The underworld', w: ['The unseen', 'Cerberus', 'Hidden riches'], s: 'g', h: '#2e2656', hs: 'mid', b: 'short', r: ['#5a4aa6', '#41347f'], d: '#8a4bb0', top: 'dark', item: 'key' },
  demeter: { n: 'Demeter', of: 'Harvest', w: ['Grain', 'Seasons', 'Care'], s: 'b', h: '#c98a3a', hs: 'long', r: ['#8fcf8a', '#5fa864'], d: '#ffd36e', top: 'flowers', item: 'wheat' },
  hestia: { n: 'Hestia', of: 'The hearth', w: ['Home', 'Fire', 'Welcome'], s: 'c', h: '#5b3626', hs: 'long', r: ['#ffb48a', '#e8895e'], top: 'veil', v: '#fff3e0', v2: '#ecd9bd', item: 'flame' },
  athena: { n: 'Athena', of: 'Wisdom and strategy', w: ['The owl', 'Olive trees', 'Weaving'], s: 'a', h: '#6b4433', hs: 'long', r: [W, W2], d: '#8d93c4', top: 'helmet', item: 'spear', left: 'laurel' },
  apollo: { n: 'Apollo', of: 'Music, light and prophecy', w: ['Music', 'Healing', 'Delphi'], s: 'a', h: '#f0b84a', hs: 'curl', r: ['#ffe2a0', '#f2c05a'], d: '#ff8a6b', top: 'laurel', item: 'lyre', glow: '#ffd36e' },
  artemis: { n: 'Artemis', of: 'The hunt and the wild', w: ['The Moon', 'Deer', 'Freedom'], s: 'c', h: '#3d2a4e', hs: 'bun', r: ['#9fd8c8', '#6bb3a2'], top: 'moon', item: 'bow', glow: '#cfd4ff' },
  aphrodite: { n: 'Aphrodite', of: 'Love and beauty', w: ['Doves', 'Roses', 'Desire'], s: 'a', h: '#e88a4c', hs: 'long', r: ['#ffb9cf', '#f58fb0'], d: '#fff', top: 'flowers', item: 'rose', left: 'dove' },
  ares: { n: 'Ares', of: 'War', w: ['Courage', 'Anger', 'Battle'], s: 'c', h: '#3a2320', hs: 'short', b: 'short', r: ['#d8554e', '#ab3a3a'], belt: '#ffd36e', top: 'helmet', item: 'sword' },
  hephaestus: { n: 'Hephaestus', of: 'Fire and craft', w: ['The forge', 'Invention', 'Patience'], s: 'd', h: '#4a2f28', hs: 'curl', b: 'full', r: ['#c07a4a', '#9a5b33'], belt: '#5b3a2a', item: 'hammer' },
  hermes: { n: 'Hermes', of: 'Messages and travel', w: ['Messages', 'Roads', 'Tricks'], s: 'b', h: '#8a5230', hs: 'curl', r: ['#8fc0ff', '#5f95e0'], d: '#ffd36e', top: 'wings', item: 'staff2' },
  dionysus: { n: 'Dionysus', of: 'Wine and theater', w: ['Grapes', 'Theater', 'Joy'], s: 'c', h: '#4a2f5a', hs: 'long', r: ['#b07ad8', '#8a55b8'], top: 'ivy', item: 'cup' },
  persephone: { n: 'Persephone', of: 'Spring, and the underworld', w: ['Flowers', 'Pomegranate', 'Return'], s: 'a', h: '#8a4a3a', hs: 'long', r: ['#ff9fc4', '#8a4bb0'], top: 'flowers', item: 'fruit' },
  cronus: { n: 'Cronus', of: 'King of the Titans', w: [], s: 'c', h: '#8a83b8', hs: 'mid', b: 'long', r: ['#6b5a9e', '#4d3f7c'], top: 'crown', item: 'scythe' },
  gaia: { n: 'Gaia', of: 'The Earth', w: [], s: 'd', h: '#3f7a4e', hs: 'long', r: ['#7fc47a', '#4f9a5a'], top: 'flowers' },
  rhea: { n: 'Rhea', of: 'Mother of the gods', w: [], s: 'b', h: '#7a4a3a', hs: 'long', r: ['#ffc78a', '#e09a58'], top: 'veil', v: '#ffe9d0', v2: '#ecc9a0' },
  pythia: { n: 'The Pythia', of: 'Voice of Delphi', w: [], s: 'c', h: '#4a2f28', hs: 'long', r: ['#ffffff', '#ddd5f5'], top: 'veil', v: '#b9a5ff', v2: '#9680ec', item: 'laurel', shut: 1 },
  prometheus: { n: 'Prometheus', of: 'The Titan who gave fire', w: [], s: 'c', h: '#5b3626', hs: 'curl', b: 'short', r: ['#c98a5a', '#a06a40'], item: 'fire' }
};
/* people of the Gospels, in simple first-century clothes */
const FOLK = {
  jesus: { s: 'c', h: '#4a2c20', hs: 'long', b: 'short', r: ['#fdf4e3', '#e6d5b6'], d: '#b5483f', glow: '#fff0c0' }, jplain: { s: 'c', h: '#4a2c20', hs: 'long', b: 'short', r: ['#fdf4e3', '#e6d5b6'], glow: '#fff0c0' }, jpray: { s: 'c', h: '#4a2c20', hs: 'long', b: 'short', r: ['#fdf4e3', '#e6d5b6'], glow: '#fff0c0', shut: 1 },
  jrisen: { s: 'c', h: '#4a2c20', hs: 'long', b: 'short', r: ['#ffffff', '#efe6d2'], d: '#ffe2a0', glow: '#ffe7a8' },
  mary: { s: 'c', h: '#4a2c20', hs: 'long', r: ['#8fb6f0', '#6590d6'], top: 'veil', v: '#dfeaff', v2: '#b9cdf5' }, joseph: { s: 'c', h: '#5b3a28', hs: 'short', b: 'full', r: ['#b98a5e', '#93683f'] }, john: { s: 'd', h: '#3a241c', hs: 'long', b: 'full', r: ['#a8794a', '#825a32'], belt: '#5b3a2a' },
  peter: { s: 'c', h: '#6b6078', hs: 'curl', b: 'full', r: ['#7fa8d8', '#5a82b4'] }, andrew: { s: 'd', h: '#3a241c', hs: 'short', b: 'short', r: ['#8fc09a', '#659a72'] }, magd: { s: 'c', h: '#6b2f24', hs: 'long', r: ['#e0857a', '#bd6259'], top: 'veil', v: '#f7d9cf', v2: '#e5b9ab' }, woman: { s: 'd', h: '#3a241c', hs: 'long', r: ['#c9a2e0', '#a07cc0'], top: 'veil', v: '#efe0ff', v2: '#d2bdf0' },
  man1: { s: 'b', h: '#5b3a28', hs: 'short', b: 'short', r: ['#d8a05a', '#b17c3c'] }, man2: { s: 'd', h: '#2e1d18', hs: 'curl', r: ['#7fc4b8', '#579a90'] }, elder: { s: 'c', h: '#f4f1ff', hs: 'mid', b: 'long', r: ['#c9b48a', '#a58f64'] }, son: { s: 'c', h: '#4a2c20', hs: 'curl', r: ['#a89a86', '#857863'] }, sam: { s: 'd', h: '#2e1d18', hs: 'short', b: 'short', r: ['#5cb89a', '#3c9178'], d: '#ffd36e' }, thomas: { s: 'b', h: '#3a241c', hs: 'curl', b: 'short', r: ['#9a8fd0', '#746ab0'] }
};
/* wings in three layers of feathers, each side moving on its own */
const wing1 = (a, b, c, s = 1) => `<g transform="scale(${s} 1)">${P('M-8 14C-30 6 -52 -22 -74 -66C-92 -58 -96 -34 -90 -14C-86 4 -76 18 -62 28C-66 34 -58 44 -46 44C-32 46 -16 38 -8 26Z', a)}${P('M-8 14C-30 6 -50 -18 -66 -48C-80 -36 -80 -16 -74 -2C-66 14 -56 22 -44 27C-34 33 -18 30 -8 22Z', b)}${P('M-8 13C-26 6 -42 -10 -54 -30C-62 -18 -58 -2 -48 8C-36 18 -20 22 -8 18Z', c)}${L('M-82 -30Q-74 -12 -60 0M-86 -6Q-74 10 -56 16M-70 20Q-56 28 -40 28', '#ffffff', 2.400, 'opacity=".7"')}</g>`;
const wings2 = (a, b, c) => () => `<g class="gd-a1">${wing1(a, b, c)}</g><g class="gd-a2">${wing1(a, b, c, -1)}</g>`, halo = '<ellipse cx="0" cy="-80" rx="24" ry="6.500" fill="none" stroke="#ffd36e" stroke-width="5"/>';
Object.assign(ITEM, {
  light: () => `<g class="gd-fl">${P('M0 -62C8 -48 9 -36 6 -20L4 4H-4L-6 -20C-9 -36 -8 -48 0 -62Z', '#fff3c4')}</g>` + P('M-4 4V-42L0 -52L4 -42V4Z', '#ffffff') + P('M0 -52L4 -42V4H0Z', '#ffe08a') + L('M-12 6H12', '#e0a63a', 5.500) + L('M0 8V20', '#6b4fd0', 6) + O(0, 22, 4, '#ffd36e'),
  scales: () => L('M0 26V-30M-22 -26H22', '#e0a63a', 4) + L('M-22 -26L-30 -4M-22 -26L-14 -4M22 -26L30 -4M22 -26L14 -4', '#ffd36e', 1.800) + P('M-32 -4H-12Q-14 6 -22 6T-32 -4ZM12 -4H32Q30 6 22 6T12 -4Z', '#ffd36e') + O(0, -32, 5, '#ffd36e'),
  shield: () => P('M-20 -20Q0 -28 20 -20V0Q18 20 0 28Q-18 20 -20 0Z', '#ffd36e') + P('M-15 -16Q0 -22 15 -16V0Q13 15 0 22Q-13 15 -15 0Z', '#4f7fe0') + P('M0 -20Q8 -20 15 -16V0Q13 15 0 22Z', '#3562bd') + L('M0 -14V14M-9 -4H9', '#fff', 5),
  lily: () => L('M0 34Q-4 6 0 -14', '#3f9e80', 4) + P('M0 14Q-15 10 -16 -4Q-2 0 0 14Z', '#5cc79d') + [-38, 0, 38].map(a => `<ellipse cx="0" cy="-30" rx="7" ry="17" fill="${a ? '#fff' : '#f0eaff'}" transform="rotate(${a} 0 -14)"/>`).join('') + L('M0 -16L-4 -30M0 -16L4 -30', '#ffc04a', 2.400),
  fish: () => `<g transform="rotate(-20 0 -4)">${P('M-20 -4Q-4 -20 16 -4Q-4 12 -20 -4Z', '#7fc4e8')}${P('M12 -4L26 -14V6Z', '#5aa7d0')}${O(-11, -6, 2, INK)}</g>`,
  star3: () => O(0, -14, 19, '#ffe08a', 'opacity=".45"') + S4(0, -14, 19, '#fff6d8') + S4(0, -14, 11, '#ffd36e'),
  horn: () => P('M-6 8Q-14 0 -4 -8L30 -34L34 -20L4 4Q-2 12 -6 8Z', '#ffd36e') + P('M30 -34L34 -20L30 -24Z', '#e0a63a')
});
const ANG = {
  michael: { n: 'Michael', of: 'Protector and leader of the heavenly army', w: ['Courage', 'Justice', 'Protection'], s: 'b', h: '#c98a3a', hs: 'curl', r: ['#4f7fe0', '#3562bd'], d: '#ffd36e', belt: '#ffd36e', item: 'light', left: 'shield', glow: '#ffe7a8', wg: ['#e4ecff', '#bcd0ff', '#ffe2a0'] },
  gabriel: { n: 'Gabriel', of: 'Messenger of good news', w: ['Messages', 'New beginnings', 'Do not be afraid'], s: 'c', h: '#4a2c20', hs: 'long', r: ['#fdf4ff', '#e2d3f5'], d: '#b9a5ff', item: 'lily', glow: '#e8dcff', wg: ['#fff', '#eadcff', '#c9b0ff'] },
  raphael: { n: 'Raphael', of: 'Healer and companion for the road', w: ['Healing', 'Travel', 'Friendship'], s: 'd', h: '#2e1d18', hs: 'curl', r: ['#7fd0a8', '#55aa84'], d: '#fff3c4', item: 'crook', left: 'fish', glow: '#c8f5dc', wg: ['#f0fff6', '#bdeed4', '#7fd0a8'] },
  uriel: { n: 'Uriel', of: 'Light and understanding', w: ['Wisdom', 'The stars', 'Honest answers'], s: 'a', h: '#a84a2c', hs: 'long', r: ['#ffb35a', '#e58a3a'], d: '#fff3c4', item: 'star3', glow: '#ffd36e', wg: ['#fff6e0', '#ffdc9a', '#ffb35a'] },
  guard: { n: 'A guardian', of: 'The one who walks beside', w: [], s: 'c', h: '#6b4433', hs: 'long', r: ['#fff', '#e6defa'], d: '#ffd0de', glow: '#fff0c0', wg: ['#fff', '#ece4ff', '#ffd9e6'] }
};
const ang = (k, o = {}) => { const a = ANG[k]; return man({ ...a, back: wings2(...a.wg) }, o) + (o.halo === 0 ? '' : `<g class="gd-in">${halo}</g>`); };
const god = (k, o) => man(GODS[k], o), folk = (k, o) => man(FOLK[k], o);
/* one character as a picture on its own */
const portrait = (svg, z = 60) => `<svg width="${z}" height="${z}" viewBox="-60 -100 120 164" preserveAspectRatio="xMidYMin meet" aria-hidden="true" class="gdp">${svg}</svg>`;
window.CAST = { ANG, ang, wings2, wing1, O, P, L, ITEM, HEAD, INK, SKIN, GODS, FOLK, man, god, folk, portrait };
})();
