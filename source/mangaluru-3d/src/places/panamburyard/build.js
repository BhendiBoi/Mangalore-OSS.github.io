// NH 66 at Panambur, yard of the boxes: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { barricades, boxes, heaps, lattice, pipes, pylons, ringlamps, spot } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { rr, pick } from '../../surfaces.js';

/** Chimney of steel, white, with a black platform on top. */
const stack = (k, s, t, H = 45) => spot(k, s, t, () => { const r = 1.4; k.tube('metal', [[r, -0.4, -r], [r, H - 4, -r]], r * 0.8, '#dcdad4', 14, r * 0.7); k.tube('metal', [[r, H - 4, -r], [r, H, -r]], r * 0.75, '#2f2d2c', 14); k.tube('metal', [[r, H - 1.4, -r], [r, H - 1, -r]], r * 1.6, '#3a3836', 14); });
/** Heap of coconuts on a low table of boards, a small roof beside it. */
const coconuts = (k, s, t) => spot(k, s, t, () => { k.box('wood', -1.7, 0.25, -1.4, 3.4, 0.1, 2.8, '#6a5038'); for (const x of [-1.5, 1.2]) for (const z of [-1.2, 1]) k.box('conc', x, 0, z, 0.35, 0.26, 0.3, '#9a958a'); for (let i = 0; i < 230; i++) { const y = rr(0, 1), q = (1 - y) * 1.45, a = rr(0, Math.PI * 2), d = q * Math.sqrt(rr(0.55, 1)), x = Math.sin(a) * d, z = Math.cos(a) * d * 0.8; k.tube('paint', [[x - 0.09, 0.42 + y * 1.35, z], [x, 0.45 + y * 1.35, z], [x + 0.09, 0.42 + y * 1.35, z]], 0.13, pick(['#d98a3a', '#c97a2f', '#e0a050', '#b98a4a']), 7); } for (const [x, z] of [[1.9, -1.6], [3.7, -1.6], [1.9, 0.4], [3.7, 0.4]]) k.box('metal', x, 0, z, 0.06, 2, 0.06, '#3a6aa8'); k.box('sheet', 0.9, 2, -1.9, 3.4, 0.05, 2.7, '#a59a80'); }, 100);

export function pyboxa(k, S, b, h) { void S; boxes(k, b, h, {'seed': 1001, 'high': 2});  pylons(k, [[4533, -60, 52, 2.4, '#a9adac'], [4508, 104, 56, 1.6, '#b9bcbb']]); ringlamps(k, [[4506.6, 70, 29], [4612, 50, 21]]); pipes(k, [[4506.8, -17.4, 90, 13, 0.75], [4513, -20.6, 92, 7, 0.65, '#8a6a58'], [4948.4, -27.6, 90, 4.4, 0.8]]); heaps(k, [[4569, -19.4, 1.6, 0.5, '#a59f94'], [4574, -18, 1.8, 0.45, '#a59f94'], [4912, 2, 5, 2, '#a5714f'], [4932, 4, 6, 1.6, '#8d8a84'], [4958, 0, 5, 2.2, '#a5714f'], [4980, 8, 6, 2.4, '#a5714f']]); barricades(k, [[4577.4, 11.6, 90, 4.2], [4518, 11.4, 80, 6]]); coconuts(k, 4757, 14); stack(k, 4906, 154, 46); stack(k, 4900, 147); stack(k, 4895, 140); lattice(k, [[4497 + 8, 35.4, 9.4, 45], [4565, 36.6, 9.6, 45]]); }
export function pyboxb(k, S, b, h) { void S; boxes(k, b, h, {'seed': 1002, 'high': 3}); }
export function pyboxc(k, S, b, h) { void S; boxes(k, b, h, {'seed': 1003, 'high': 3}); }
export function pyboxd(k, S, b, h) { void S; boxes(k, b, h, {'seed': 1004, 'high': 2}); }
export function pychim(k, S, b, h) { void b; void h; const L = on(k, b.p[0], b.p[1], h), r = L / 2; k.tube('conc', [[r, -0.4, -r], [r, 38, -r]], r, '#7a5e55', 16, r * 0.62); k.tube('conc', [[r, 38, -r], [r, 39, -r]], r * 0.7, '#5a463f', 16); }
