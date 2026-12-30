// Kankanady Old Road at Pumpwell: the houses that have a model of their own, by hand from Street View of May 2025 (links in place.json).
// Boards carry general words, not the names that stand there. Backs that no picture shows are plain: ESTIMATED.
import { on, word, slope, glaze, shop, win, lattice, side, mast as tower, ball, tank } from '../../route/parts.js';
import { steps as stairs } from '../../route/shape.js';
import { setSeed, rr, pick } from '../../surfaces.js';
import { size, hip, left, back } from '../anegundi1/kit.js';
import { block, shape, plain, cyl, signs, hoarding, walk } from '../pumpwell/kit.js';
import { groundHeight } from '../../terrain.js';
import * as line from './line.js';

const { spot } = walk(line);
/** Pieces from point to point beside the road, without gaps in the bend. */
const pieces = (k, a, b, r, d, f) => { const m = k.m, n = Math.max(1, Math.round((b - a) / d)); for (let i = 0; i < n; i++) { const p = line.place(a + (b - a) * i / n, r), q = line.place(a + (b - a) * (i + 1) / n, r), e = (p[0] + q[0]) / 2, v = (p[1] + q[1]) / 2; k.frame(e, groundHeight(e, v), v, Math.atan2(q[1] - p[1], q[0] - p[0])); f(Math.hypot(q[0] - p[0], q[1] - p[1])); } k.m = m; };
/** Open drain along the south side, two lips of concrete with the dark channel between them; the way up the slope and the gate of the pink wall cross it on slabs. */
const drain = (k, a, b, r, w) => pieces(k, a, b, r, 2, (l) => { k.box('dark', -l / 2, -0.1, -w / 2, l + 0.05, 0.13, w, '#2a2622'); for (const z of [-w / 2 - 0.18, w / 2]) k.box('conc', -l / 2, -0.3, z, l + 0.05, 0.44, 0.18, '#7d766a'); });

/** Low shops for car parts, a wide hoarding on their roof. */
export function poauto(k, S, b, h) { const [L, , H] = block(k, S, { ...b, fl: 0 }, h, { seed: 6731, kind: 'windows', wall: '#d9c9a4', trim: '#a8987a', shops: [['AUTO WORKS', '#c23a30', '#f2f0e6', 'stores', 'ಆಟೋ'], ['', '', '', false], ['BATTERY', '#d9a02c', '#5a2a1a', 'stores']] }); const m = k.m; k.m = k.m.clone().multiply(k.m.clone().identity().setPosition(0, H, 0)); hoarding(k, S, 0.4, 0.8, -0.6, L - 0.8, 4.2, 'YOUR AD HERE', '#e9e4d4', '#a5302a'); k.m = m; }
export function popink(k, S, b, h) { const [L] = block(k, S, b, h, { seed: 6732, kind: 'balc', how: 'bars', wall: '#c9a59a', trim: '#a88a80', band: '#bf998d', base: '#8a5f54', shops: [['STORES', '#3a2f2c', '#e9dcc4', 'stores'], ['', '', '', false], ['', '', '', false]] }); for (let i = 0; i < 9; i++) k.box('plaster', rr(0, L - 1), rr(1, 9), 0.01, rr(0.3, 1.1), rr(0.6, 2.2), 0.005, '#8f7468'); }
/** Cottage: walls red below and pale above, grilles, a hipped roof of tiles and a lower one before the door. */
export function pored(k, S, b, h) {
  setSeed(6733); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1); k.box('plaster', 0, -1, -d, L, 4.5, d, '#c3c4a4'); k.box('plaster', -0.03, -1, -d - 0.03, L + 0.06, 1.9, d + 0.06, '#8a3a30'); k.box('conc', -0.3, -1, 0, L + 0.6, 1.1, 2.4, '#8a3a30');
  for (const x of [0.8, L - 3.6]) { win(k, x, 1.1, 2.6, 1.5, { frame: '#6a4a34', nx: 3 }); lattice(k, x, 1.1, 2.6, 1.5, 0.05, '#5a3a2e'); } k.box('wood', L / 2 - 0.6, 0.1, 0.02, 1.2, 2.3, 0.06, '#5a3a28'); for (const x of [0.1, L * 0.36, L * 0.64, L - 0.3]) k.box('plaster', x, 0.1, 2, 0.24, 2.6, 0.24, '#d6d2b4');
  slope(k, 'tile', -0.5, L + 0.5, 2.5, 2.9, 3.4, 0, 0.1, '#e8c9b8'); hip(k, 0, L, -d, 0, 3.45, 2.7, { c: '#e6c6b6' }); stairs(k, 'conc', L / 2 - 0.9, 1.8, 3.6, -0.7, 2.4, 0.1, '#9a5a4c');
  for (const f of [(q) => side(k, L, q), (q) => left(k, d, q), (q) => back(k, L, d, q)]) f(() => { for (const x of [1.4, 6]) win(k, x, 1.1, 1.3, 1.3, { frame: '#6a4a34' }); });
}
/** Long low house in violet with a pink wall under its eaves, a roof of tiles in one line. */
export function porow(k, S, b, h) {
  drain(k, 72, 82, 3.8, 0.6); drain(k, 85.6, 98, 3.8, 0.6); drain(k, 114, 140, 4.4, 0.7); pieces(k, 140, 143.6, 4.4, 1.8, (l) => k.box('conc', -l / 2, -0.1, -0.8, l - 0.04, 0.26, 1.6, '#a39c8e'));
  setSeed(6734); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1); k.box('plaster', 0, -1.6, -d, L, 4.7, d, '#7a3a78'); k.box('plaster', -0.03, -1.6, 0, L + 0.06, 2.4, 0.06, '#d678a8');
  for (let i = 0; i < 7; i++) { const x = 0.8 + i * (L - 1.6) / 7; if (i % 3 === 1) k.box('wood', x, 0, 0.04, 1, 2.1, 0.05, '#4a5a8a'); else { win(k, x, 0.95, 1.4, 1.15, { frame: '#d9b0c8', nx: 3 }); lattice(k, x, 0.95, 1.4, 1.15, 0.05, '#5a3a5a'); } }
  for (const [z0, z1] of [[1.5, -d / 2], [-d - 0.8, -d / 2]]) slope(k, 'tile', -0.7, L + 0.7, 2.5, z0, 4.9, z1, 0.1, '#dcb9a8'); k.tube('conc', [[-0.7, 5, -d / 2], [L + 0.7, 5, -d / 2]], 0.11, '#a59c8d', 6); for (const x of [0, L - 0.2]) for (let y = 0; y < 5; y++) k.box('plaster', x, 3.1 + y * 0.34, -d / 2 - (5 - y) * 0.62, 0.2, 0.36, (5 - y) * 1.24, '#7a3a78'); for (const x of [0.1, L * 0.34, L * 0.67, L - 0.1]) k.tube('metal', [[x, -0.4, 1.35], [x, 2.6, 1.35]], 0.045, '#e4e0da', 6);
}
/** Public washrooms: small windows under slabs, the board and black tanks on the flat roof. */
export function potoilet(k, S, b, h) {
  setSeed(6735); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1); k.box('plaster', 0, -1, -d, L, 4.3, d, '#e0b6b6'); k.box('plaster', -0.02, -1, -d - 0.02, L + 0.04, 1.3, d + 0.04, '#b57a78'); k.box('conc', -0.2, 3.2, -d - 0.2, L + 0.4, 0.3, d + 0.4, '#8f7f78');
  for (const q of [0.1, 0.3, 0.52, 0.72]) { const x = L * q; k.box('dark', x, 1.9, 0.01, 0.8, 0.65, 0.05, '#4a3a36'); k.box('conc', x - 0.35, 2.62, 0, 1.5, 0.09, 0.55, '#5a4640'); } word(S, k, L - 2, 1.1, 0.06, 1.5, 1.1, 'WASHROOMS', plain({ bg: '#4a2f6a', fg: '#f2f0e6' }));
  for (const x of [L - 8.2, L - 4.4]) k.box('metal', x, 3.4, 0, 0.08, 2, 0.08, '#8d9192'); word(S, k, L - 8.6, 3.7, 0.12, 4.6, 1.7, 'PUBLIC TOILET', plain({ bg: '#e9ecee', fg: '#26407a', word2: 'ಶೌಚಾಲಯ' })); for (const x of [L - 3.2, L - 1.4]) tank(k, x, 3.5, -d * 0.45, 0.62, 1.4);
  spot(k, -14.6, -19.2, () => { k.box('wood', -1.6, -0.1, -0.7, 3.2, 0.9, 1.4, '#8a6a48'); for (let i = 0; i < 22; i++) ball(k, 'paint', -1.4 + (i % 8) * 0.38, 0.92 + (i > 15 ? 0.16 : 0), -0.4 + Math.floor((i % 16) / 8) * 0.5, 0.13, pick(['#d9a02c', '#5a8a3a', '#c2512f', '#d9c04a'])); for (let i = 0; i < 5; i++) k.box('paint', 2 + (i % 2) * 0.62, -0.1 + Math.floor(i / 2) * 0.34, -0.3, 0.58, 0.32, 0.42, '#b5302a'); for (const x of [-1.8, 1.8]) for (const z of [-1, 1]) k.tube('metal', [[x, -0.3, z], [x, 2.3, z]], 0.03, '#8d9192', 5); slope(k, 'sheet', -2.1, 2.1, 2.2, 1.3, 2.6, -1.3, 0.03, '#2f5fa0'); }); // fruit stall under the tree
  spot(k, 8, -44, () => tower(k, 0, 0, 0, 30, 1.6, '#b0aaa4'));
}
/** White house: window boxes over the shops along the road; towards the circle white panels, a strip of dark glass and a round bay of it. */
export function pocorner(k, S, b, h) {
  const H = shape(k, S, b, h, { seed: 6736, fronts: 1, kind: 'windows', bay: 3.5, acs: 0, wall: '#e2e4e4', trim: '#c9cccd', glass: '#46525a', frame: '#8a7b6a', ground: (k, L) => { const n = 4, w = L / n; for (let i = 0; i < n; i++) { k.box('dark', i * w + 0.25, 0.05, 0.02, w - 0.5, 2.8, 0.05, i ? '#2a2c2e' : '#6f6a63'); if (i) glaze(k, i * w + 0.35, 0.15, w - 0.7, 2.5, 4, 1, { glass: '#3d4a50', frame: '#9a9c9e', z: 0.09 }); else for (let y = 0.2; y < 2.8; y += 0.14) k.box('metal', 0.3, y, 0.08, w - 0.6, 0.05, 0.03, '#86827a'); k.box('plaster', i * w, -0.3, 0, 0.25, 4, 0.5, '#d5d8d8'); } k.box('conc', -0.2, 3.7, 0, L + 0.4, 0.2, 1.3, '#c9cccd'); signs(k, S, L, [[0.02, 2.95, w - 0.4, 0.75, 'CAR AUDIO', '#26282a', '#e0c04a'], [0.27, 2.95, w - 0.4, 0.75, 'GENERAL STORE', '#c23a30', '#f2f0e6'], [0.52, 2.95, w * 2 - 0.6, 0.75, 'SEAT COVERS', '#2f5fa8', '#f2f0e6']]); } });
  const G = b.gh, L = on(k, b.p[0], b.p[1], h), n = Math.round(L / 3.5), W = L / n; for (let f = 0; f < b.fl; f++) for (let i = 0; i < n; i++) { const x = i * W + W * 0.2 - 0.12, y = G + f * b.fh + 0.72, w = W * 0.6 + 0.24; for (const q of [0, 1.68]) k.box('conc', x - 0.05, y + q, 0, w + 0.1, 0.12, 0.6, '#a89684'); for (const q of [0, w - 0.1]) k.box('conc', x + q, y, 0, 0.1, 1.7, 0.5, '#b5a490'); }
  const E = on(k, b.p[1], b.p[2], h); k.box('acp', 0, G, 0, E, H - G + 0.95, 0.24, '#e6e8e8'); k.box('glass', E * 0.38, G + 0.4, 0.24, 1.7, H - G - 0.6, 0.05, '#33434e'); const X = E * 0.76; cyl(k, 'glass', X, G, 0.1, 2, H - G, '#33434e'); for (let f = 0; f <= b.fl; f++) cyl(k, 'acp', X, G + f * b.fh - 0.15, 0.1, 2.06, 0.3, '#dfe2e2'); word(S, k, 0.3, G - 1, 0.4, E * 0.5, 0.9, 'PROVISIONS', plain({ bg: '#26407a', fg: '#f2f0e6' })); word(S, k, E * 0.55, G - 1, 0.4, E * 0.42, 0.9, 'BARBER', plain({ bg: '#6fae4a', fg: '#26301f' }));
  const m = k.m; k.m = k.m.clone().multiply(k.m.clone().identity().setPosition(0, H, 0)); hoarding(k, S, E * 0.45, 1.2, -0.8, E * 0.55, 5, 'HOME NEEDS', '#a5302a', '#f0d9a0'); k.m = m;
}
/** Flats over shops; the roof ends in one long grey bow from corner to corner. */
export function poflats(k, S, b, h) {
  const [L, d, H] = block(k, S, b, h, { seed: 6737, kind: 'balc', how: 'bars', bay: 5.2, wall: '#dcd8cc', trim: '#7a6a5a', band: '#8a6a52', base: '#6f655a', shops: [['BAKERY', '#d9702c', '#f2e6cc', 'bakery', 'ಬೇಕರಿ'], ['SWEETS', '#c23a30', '#f2f0e6', 'bakery'], ['', '', '', false], ['AUTO SPARES', '#26407a', '#f0d24a', 'stores'], ['CAR CARE', '#e9e6dc', '#a5302a', 'stores'], ['CLINIC', '#2f8a86', '#f2f0e6', false]] });
  const n = 18; for (let i = 0; i < n; i++) { const y = (t) => H + 0.9 + 2.6 * Math.sin(Math.PI * t), x0 = -0.8 + (L + 1.6) * i / n, x1 = -0.8 + (L + 1.6) * (i + 1) / n, y0 = y(i / n), y1 = y((i + 1) / n), q = Math.min(y0, y1); k.box('acp', x0, q - 0.35, -3.4, x1 - x0 + 0.02, Math.abs(y1 - y0) + 0.7, 5.2, '#5f6368'); k.box('plaster', x0, H, -0.3, x1 - x0 + 0.02, q - H - 0.3, 0.25, '#cfcabd'); }
  for (const x of [L * 0.3, L * 0.66]) { k.box('plaster', x, b.gh, 0, 1.6, H - b.gh + 1.6, 1.5, '#8a6a52'); }
  spot(k, 128, -8.4, () => { k.box('acp', -2.6, -0.1, -1.4, 5.2, 2.7, 2.4, '#2c2f31'); k.box('dark', -2.3, 1, 1, 4.6, 1.2, 0.05, '#4a3c30'); k.box('wood', -2.5, 0.9, 1, 5, 0.08, 0.5, '#8a6a48'); word(S, k, -2.4, 2.5, 1.1, 4.8, 0.8, 'COFFEE & TEA', plain({ bg: '#2c2f31', fg: '#e0b04a' })); }, 180);
}
/** Arcade in three pieces: bands of glass over open shops, the near end in tan panels. */
export function polong(k, S, b, h) {
  const H = shape(k, S, b, h, { seed: 6738, fronts: 2, kind: 'strips', wall: '#c9c2b2', trim: '#e0ddd4', band: '#e0ddd4', ground: (k, L, i) => { const n = Math.max(1, Math.round(L / 4.8)), w = L / n, T = [['TILES', '#2f5fa8'], ['PAINTS', '#c23a30'], ['', ''], ['FURNITURE', '#2f7a4a'], ['OFFICE', '#4a4d52'], ['TAILOR', '#8a2f4a'], ['MOBILES', '#26282a'], ['CAFE', '#d9702c']]; for (let j = 0; j < n; j++) { const [t, c] = T[(j + i * 3) % T.length]; shop(k, j * w + 0.3, 0.05, w - 0.6, 2.8, t ? 'stores' : false); k.box('conc', j * w, -0.6, 1.7, 0.4, 4.4, 0.4, '#d6d1c4'); if (t) word(S, k, j * w + 0.4, 2.95, 0.3, w - 0.8, 0.8, t, plain({ bg: c, fg: '#f2f0e6' })); } k.box('conc', 0, 3.75, 0, L, 0.3, 2.2, '#d6d1c4'); k.box('conc', 0, -0.9, 0, L, 0.95, 2.4, '#a39c8f'); } });
  const L = on(k, b.p[1], b.p[2], h); k.box('acp', 0, b.gh, 0.05, L, H - b.gh + 1.2, 0.7, '#c2a285'); glaze(k, L * 0.25, b.gh + 0.8, L * 0.5, H - b.gh - 1.6, 3, b.fl, { glass: '#38505e', frame: '#8a7460', z: 0.8 });
}
