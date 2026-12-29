// NH 66 at 4th Mile Bridge: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { guard, hall, heaps, masts, spot, station, totems } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { word } from '../nhsouth/fit.js';
import { pick } from '../../surfaces.js';
import { hexa } from '../../route/shape.js';
import { place } from '../nhsouth/line.js';
import { groundHeight } from '../../terrain.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  fmoffice1: words('fmoffice.software', { en: 'SOFTWARE' }),
};

const at = (s, t, y) => { const [e, n] = place(s, t); return [e, y, -n]; };
const slab = (k, mat, s0, s1, t0, t1, y0, y1, c) => { k.frame(); const q = (s) => [at(s, t1, y0), at(s, t1, y1), at(s, t0, y1), at(s, t0, y0)]; hexa(k, mat, q(s1), q(s0), c); };
/** Front of blue glass between white bars. */
const officefront = (k, S, b, g) => { const h = b.map.height_m, L = on(k, b.p[0], b.p[1], g), T = b.t || 22; k.box('conc', 0, -0.4, -T, L, h, T - 0.5, '#d6d8d8'); k.box('glass', 0.5, 0.6, -0.7, L - 1, h - 2, 0.4, '#3f7a9c'); for (let x = 0.5; x < L; x += 1.5) k.box('paint', x, 0.6, -0.32, 0.05, h - 2, 0.06, '#2f5a74'); for (let y = 1.8; y < h - 1.5; y += 1.35) k.box('paint', 0.5, y, -0.32, L - 1, 0.05, 0.06, '#2f5a74'); k.box('conc', -0.6, h - 1.2, -1.2, L + 1.2, 1, 2, '#e2e4e4'); for (const x of [0, 4.2, L - 7, L - 1.2]) k.box('conc', x, 0, -0.5, 1.2, h - 1, 1, '#e2e4e4');
  k.box('conc', 8, h * 0.55, -0.4, L - 16, 0.7, 0.8, '#e2e4e4'); word(S, k, L / 2 - 6, h - 0.1, -0.2, 12, 1.4, NAMES.fmoffice1.en, { unlit: true, bg: '#dfe2e4', bg2: '#dfe2e4', fg: '#b5302a' }); };
/** Railing of pipes painted in yellow and black along P. */
const railings = (k, P, c = '#c9983a') => steps2(k, P, 2.4, (l, i) => { for (const y of [0.35, 0.68, 1.02]) k.tube('metal', [[-l / 2, y, 0], [l / 2, y, 0]], 0.04, i % 2 ? c : '#3a3630', 6); k.box('metal', -0.05, -0.3, -0.05, 0.1, 1.36, 0.1, i % 2 ? '#3a3630' : c); });
const steps2 = (k, P, d, f) => { for (let i = 1; i < P.length; i++) { const [a, b] = [place(...P[i - 1]), place(...P[i])], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / d)), h = Math.atan2(b[0] - a[0], b[1] - a[1]); for (let j = 0; j < n; j++) { const u = (j + 0.5) / n, e = a[0] + (b[0] - a[0]) * u, q = a[1] + (b[1] - a[1]) * u; k.frame(e, groundHeight(e, q), q, Math.PI / 2 - h); f(l / n, j); } } };
/** The canal on both sides of the road: a flat face of water. */
const canal = (k) => { for (const [s0, s1, t0, t1] of [[6512, 6529, -36, -14], [6518, 6536, -62, -36], [6524, 6542, -140, -62], [6510, 6527, 14, 38], [6502, 6518, 38, 62], [6494, 6510, 62, 140]]) slab(k, 'panel', s0, s1, t0, t1, -18.4, -18, pick(['#4a5a52', '#465650', '#4d5d54'])); };

export function fmhut(k, S, b, h) { hall(k, b, h, {'seed': 1402, 'eave': 2, 'top': 2.6, 'roof': ['#8a7f70', '#7d7264'], 'post': '#6a6258'});  guard(k, [[6573, -12.4], [6640, -12.2], [6690, -12]]); canal(k); totems(k, S, [[6566.6, 14.6, 7, 1.7, '#247a6e', '#c9302a', 'TILES']]); masts(k, [[6562, 24.8, 90]]); heaps(k, [[6646, 15, 1.4, 0.5, '#8d6f58']]); }
export function fmoffice(k, S, b, h) { void b; void h; officefront(k, S, b, h); railings(k, [[6934, 10.9], [6980, 11.3]]); railings(k, [[6861, 11.2], [6874, 11.2]], '#d9a83a'); totems(k, S, [[6872.8, 25, 6, 1.6, '#24272b', '#1c1e22', 'CARS'], [6794.6, 15.4, 5.4, 1.8, '#2f5fa8', '#d9b030', 'PETROL']]); heaps(k, [[6936, -22, 4, 1.4, '#a5573a'], [6962, -23, 5, 1.6, '#a5573a'], [6972, -24, 4, 1.2, '#a5573a']]); }
export function fmmarble(k, S, b, h) { void S; hall(k, b, h, {'seed': 1401, 'eave': 5.6, 'top': 6.6, 'roof': ['#8a8f93', '#94999c'], 'post': '#7a8288', 'slabs': 12});  for (const [s, t] of [[6700, -41], [6707, -41]]) spot(k, s, t, () => { for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) k.box('metal', x, 18.8, z, 0.08, 5.2, 0.08, '#a9adac'); for (let y = 19.6; y < 24; y += 1.1) k.box('metal', -0.6, y, -0.6, 1.28, 0.06, 1.28, '#8a8d8c'); for (const [x, z] of [[-0.9, 0], [0.8, 0], [0, 0.9]]) k.box('paint', x, 22, z, 0.25, 1.9, 0.18, '#d9dcdc'); }); heaps(k, [[6722, 14.6, 2.4, 1.1, '#8d6f58'], [6726, 15, 2.8, 1.4, '#9a8a78'], [6782, 14.4, 3, 1.5, '#7a6f50']]); }
export function fmpump(k, S, b, h) { station(k, S, b, h, {'c': '#2f5fa8', 'c2': '#d9b030', 't': 'PETROL AND DIESEL', 'n': 2, 'eave': 5.7}); }
