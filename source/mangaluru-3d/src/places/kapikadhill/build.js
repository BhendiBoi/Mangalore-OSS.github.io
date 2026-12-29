// Houses on the slope of the hill at Kapikad. Outlines and roof colours from the satellite picture, everything else ESTIMATED. The green between them: green.js.
import { on, tank } from '../../route/parts.js';
import { rr, setSeed } from '../../surfaces.js';
import { side } from '../../route/parts.js';
import { back, hip, left, pane, size } from '../anegundi1/kit.js';

export { filling as khfilling } from './green.js';
const house = (id, seed, wall, c, { mat = 'tile', flat = 0, rise = 2 } = {}) => (k, S, b, h, P) => {
  setSeed(seed); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1), H = (b.fl + 1) * 3; k.box('plaster', 0, -2.4, -d, L, H + 2.4, d, wall); const f = (w) => { for (let y = 0.95; y < H; y += 3.05) for (let x = 1.2; x < w - 1.4; x += 3.4) pane(k, x, y, 1.2, 1.2, { over: '#8f4334' }); }; f(L); side(k, L, () => f(d)); left(k, d, () => f(d)); back(k, L, d, () => f(L)); k.box('wood', L / 2 - 0.5, 0, 0.012, 1, 2.05, 0.05, '#5b4030');
  const x1 = L * (1 - flat); hip(k, 0, x1, 0, -d, H, Math.min(rise, Math.min(x1, d) * 0.34), { over: 0.7, c, mat }); if (flat) { k.box('conc', x1, H, -d - 0.3, L - x1 + 0.3, 0.16, d + 0.6, '#d8cdb0'); k.box('plaster', x1, H + 0.16, -0.14, L - x1, 0.8, 0.14, wall); tank(k, L - 1.4, H + 0.2, -d / 2 + rr(-1, 1), 0.5, 1); } void S; void id; void P;
};
export function khredlong(...a) { house('khredlong', 7981, '#d9cba9', '#d8937e')(...a); }
export function khredcross(...a) { house('khredcross', 7982, '#dccdb2', '#dd9c86')(...a); }
export function khgrey(...a) { house('khgrey', 7983, '#d2ccbe', '#8b8c8e', { mat: 'sheet', rise: 1.3 })(...a); }
export function khsheet(...a) { house('khsheet', 7984, '#cfc6b2', '#9a9a98', { mat: 'sheet', rise: 1.1 })(...a); }
export function khredwide(...a) { house('khredwide', 7985, '#ddd0b0', '#dd9c86', { rise: 2.6 })(...a); }
export function khbrown(...a) { house('khbrown', 7986, '#d6c6a4', '#b98a78')(...a); }
export function khredsmall(...a) { house('khredsmall', 7987, '#dccbb0', '#d8937e')(...a); }
export function khcream(...a) { house('khcream', 7988, '#e2d8bd', '#dd9c86', { flat: 0.5 })(...a); }
export function khdark(...a) { house('khdark', 7989, '#cfc6b4', '#7a7876', { mat: 'sheet', rise: 1.3 })(...a); }
export function khtwinw(...a) { house('khtwinw', 7990, '#d6c8a8', '#a08070')(...a); }
export function khtwine(...a) { house('khtwine', 7991, '#d3c4a6', '#a08070')(...a); }
export function khstream(...a) { house('khstream', 7992, '#dcc8a4', '#d8937e')(...a); }
