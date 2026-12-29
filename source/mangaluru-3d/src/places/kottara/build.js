// NH 66 at Kottara Chowki: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { barricades, barrier, hall, heaps, lattice, piles, spot, stalls } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { word } from '../nhsouth/fit.js';
import { hexa } from '../../route/shape.js';
import { span } from '../nhsouth/span.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  kovsk1: words('kovsk.motorcycles', { en: 'MOTORCYCLES' }),
  kovsk2: words('kovsk.towers', { en: 'TOWERS' }),
};

/** Front with six floors in grey and white: white frames that lean, blue glass, a dark and a green showroom below. */
const slantfront = (k, S, b, g) => { const h = b.map.height_m, L = on(k, b.p[0], b.p[1], g), T = b.t || 24, W = '#e2e4e4', G = '#7f8a92', B = '#3f7fae'; k.box('conc', 0, -0.4, -T, L, h, T - 0.3, G); k.box('glass', 0.8, 0.4, -0.32, L * 0.42, 4, 0.12, '#1c2226'); k.box('paint', 0.8, 4, -0.2, L * 0.42, 1.1, 0.2, '#24272b'); word(S, k, 2, 4.1, 0.02, 10, 0.9, NAMES.kovsk1.en, { unlit: true, bg: '#24272b', bg2: '#24272b', fg: '#e2e2de' }); k.box('glass', L * 0.6, 0.4, -0.32, L * 0.34, 3.2, 0.12, '#2a3a2a'); k.box('paint', L * 0.6, 3.6, -0.2, L * 0.34, 1.2, 0.24, '#a5c03a'); word(S, k, L * 0.66, 3.7, 0.06, 9, 1, 'BATTERIES', { unlit: true, bg: '#a5c03a', bg2: '#a5c03a', fg: '#1f2a1f' }); k.box('conc', L * 0.44, 4.6, -0.3, L * 0.15, 0.4, 3, W);
  for (let f = 0; f < 4; f++) { const y = 6.2 + f * 3.4, q = f * 0.7; for (const [x, w] of f < 3 ? [[0.8, 5.4], [6.8, 5.4], [13, 5 + q], [20 + q, 5.6], [26, 3], [31.4, 5.4 + q]] : [[0.8, 11.6], [13, 12], [26, 3], [31.4, 9], [42, 9.4]]) { k.box('glass', x, y, -0.3, w, 2.2, 0.1, f < 3 ? B : '#26323c'); for (let i = 0; i <= w; i += 1.35) k.box('paint', x + i, y, -0.22, 0.05, 2.2, 0.05, '#2a4a60'); } }
  k.box('glass', L - 11.6, 5.9, -0.28, 10.8, 6.4, 0.12, B); for (let i = 0; i < 9; i++) k.box('paint', L - 11.6 + i * 1.35, 5.9, -0.18, 0.05, 6.4, 0.05, '#2a4a60'); for (const y of [5.4, h - 5, h - 1]) k.box('conc', -0.3, y, -0.4, L + 0.6, 0.6, 0.9, W); for (const x of [0, 6.2, 12.4]) k.box('conc', x, 5.4, -0.3, 0.5, h - 10, 0.5, W); for (const y of [9, 12.4]) k.box('conc', 18, y, -0.2, 13, 0.7, 0.7, W); k.box('conc', 30.4, 9, -0.2, 0.7, 4, 0.7, W);
  const lean = (x0, x1, y0, y1) => { const q = (x, y) => [[x - 0.5, y, 0.4], [x + 0.5, y, 0.4], [x + 0.5, y, -0.3], [x - 0.5, y, -0.3]]; hexa(k, 'conc', q(x0, y0), q(x1, y1), W); }; lean(36.6, 39.4, 5.6, h - 4.6); lean(17, 19.6, 5.6, h - 4.6); word(S, k, L - 7, h - 8, -0.24, 5, 1.6, NAMES.kovsk2.en, { unlit: true, bg: G, bg2: G, fg: '#e6e8e8' }); };
/** Bus stop: a roof on posts, yellow boards along it, a round sign on top, a bench. */
const busstop = (k, S, s, t) => spot(k, s, t, () => { for (const x of [-4.4, 0, 4.2]) k.box('metal', x, 0, -1.6, 0.14, 3, 0.14, '#3a3c40'); k.box('sheet', -4.8, 2.9, -2, 9.6, 0.1, 3, '#a9a59a'); k.box('conc', -4.6, 0, -2, 9.2, 0.35, 2.4, '#a5a096'); k.box('conc', -4, 0.35, -1.7, 8, 0.45, 0.5, '#8d8a80'); k.box('paint', -4.4, 0.9, -1.9, 8.8, 1.7, 0.06, '#c9b02c'); k.tube('paint', [[0, 4.7, 0.9], [0, 4.7, 1]], 1.1, '#3a7a3a', 20); }, 90);
/** A deep drain between walls, water at its bottom. */
const drain = (k) => spot(k, 7395, 28.4, () => { k.box('dark', -4, 0.01, -2.6, 8, 0.03, 5.2, '#23241f'); }, 0);
const KERBS = [[[7098, 12.6], [7300, 12.8], [7352, 14.6]], [[7368, 15], [7398, 15.6]], [[7200, -0.4], [7255, -0.3]], [[7255, -0.3], [7352, -0.2]], [[7368, -0.3], [7400, -0.4]], [[7296, -12.2], [7306, -11.6]], [[7326, -11.8], [7400, -11.8]]];
/** Heads of the kerbs in yellow and black. */
const stripes = (k) => { for (const P of KERBS) barrier(k, P, { h: 0.32, w: 0.3, d: 0.6 }); };

export function kovsk(k, S, b, h) { void b; void h; slantfront(k, S, b, h);span(k, 'kottara-flyover1', { a: 150, b: 306, seed: 1512, edge: 'stripes', girders: 4, lanes: 2, cap: 1.5, thick: 1.9, capc: '#3a8a5a', legc: ['#b5863c', '#3a7ab0', '#a5584a', '#6a8a3a'] }); barricades(k, [[7148, -18.4, 0, 5]]); }
export function kogarage(k, S, b, h) { void S; hall(k, b, h, {'seed': 1501, 'eave': 3, 'top': 3.7, 'roof': ['#8a7a6a', '#7d6e60'], 'post': '#7a8288'}); span(k, 'kottara-flyover1', { a: 306, b: 600, seed: 1511, edge: 'stripes', girders: 4, lanes: 2, cap: 1.5, thick: 1.9, capc: '#3a8a5a', legc: ['#b5863c', '#3a7ab0', '#a5584a', '#6a8a3a'] }); heaps(k, [[7075, -30, 4, 1.4, '#a5573a'], [7092, -26, 3, 1, '#a5573a']]); piles(k, [[7070, -24, 0, 3, 1.2], [7064, -26, 90, 2.4, 1]]); lattice(k, [[7088, 22.8, 17, 45], [7110, -66, 30, 45]]); }
export function kobus(k, S, b, h) { void b; void h; void b; void h; span(k, 'kottara-flyover1', { a: 0, b: 150, seed: 1513, edge: 'stripes', girders: 4, lanes: 2, cap: 1.5, thick: 1.9, capc: '#3a8a5a', legc: ['#b5863c', '#3a7ab0', '#a5584a', '#6a8a3a'] }); stripes(k); busstop(k, S, 7317.6, 26.4); drain(k); for (const s of [7319.4, 7326, 7332.6]) spot(k, s, -23, () => { k.box('metal', -0.1, -0.3, -0.1, 0.2, 13.4, 0.2, '#5a5f66'); }, 90); heaps(k, [[7356, -20, 5, 1.6, '#a5714f'], [7372, -24, 6, 2, '#a5714f'], [7312, 9, 2.4, 0.8, '#8d7a68'], [7320, 4, 2, 0.6, '#8d7a68']]); stalls(k, S, [[7399, 27.6, -90, 3.2, '#7a6a5c', 'SNACKS', '#d9c02c', '#2a2a2a']]); barricades(k, [[7391, -13, 0, 4]]); spot(k, 7388, -14, () => { k.box('conc', -5, -0.4, -1, 2.2, 2.4, 1.6, '#8d8a80'); k.box('conc', 2.6, -0.4, -1, 3.4, 2, 1.6, '#8d8a80'); k.tube('conc', [[-3, 1.5, -0.2], [2.8, 1.5, -0.2]], 0.42, '#9a968b', 14); }, 90); }
