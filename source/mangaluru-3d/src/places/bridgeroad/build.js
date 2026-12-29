// Bridge Road between the hotel and Balmatta: models of the houses and what stands on the walls, by hand from Street View of May 2025 (positions in place.json). Only what can be seen from the road is built. Sizes were read from one or two pictures: ESTIMATED.
import { front, hipped, spot, cylinder, rr, pick, setSeed, groundHeight, on, slope, win } from '../balmattaroad/parts.js';
import { kerb, bush } from '../../route/shape.js';
import { MAIN } from './line.js';
const { at, run, way } = MAIN;

export function brred(k, S, b, h0, P) { setSeed(9701); const [L, d] = front(k, b); void S; void h0; k.box('plaster', 0, -1.5, -d, L, 4.6, d, '#d7cdb9'); for (const x of [1.2, 4.6, 9]) win(k, x, 1, 1.5, 1.3, { frame: '#6b4636' }); k.box('wood', 7, 0, 0, 1.1, 2.1, 0.06, '#5d3c2b'); hipped(k, L, d, 2.9, 4.7, 0.8, 1.6, ['#a03a2d', '#8c3327'], 'sheet'); street(k, P); }
export function brwhite(k, S, b) { setSeed(9702); const [L, d] = front(k, b); void S; k.box('plaster', 0, -1.5, -d, L, 7.9, d, '#ecebe6'); for (const y of [0.9, 4]) for (let i = 0; i < 4; i++) { const x = 1 + i * (L - 2) / 4; win(k, x, y, 2, 1.4, { frame: '#f2efe8' }); slope(k, 'sheet', x - 0.25, x + 2.25, y + 1.45, 0.85, y + 1.95, 0, 0.05, '#b03a30'); } k.box('conc', -0.2, 3.1, 0, L + 0.4, 0.14, 0.7, '#d9d6cf'); for (let x = 0.6; x < L; x += 1.5) cylinder(k, 'conc', x, 3.24, 0.45, 0.13, 0.17, 0.3, '#9a4d38', 10); hipped(k, L, d, 6.4, 8.2, 0.8, 2.4, ['#a8382e', '#943127'], 'sheet'); }
export function brgate(k, S, b) { setSeed(9703); const [L, d] = front(k, b); void S; k.box('plaster', 0, -1.5, -d, L, 7.9, d, '#e9e7e0'); for (const y of [0.9, 4]) for (let i = 0; i < 4; i++) win(k, 0.9 + i * (L - 1.6) / 4, y, 1.9, 1.4, {}); k.box('conc', -0.3, 3.1, 0, L + 0.6, 0.14, 0.9, '#d5d1c6'); hipped(k, L, d, 6.4, 8.4, 0.8, 2.4, ['#a34432', '#8f3b2b']); }
export function brbrick(k, S, b) { setSeed(9704); const [L, d] = front(k, b); void S; k.box('laterite', 0, -1.5, -d, L, 5.1, d, '#7b4a38'); k.box('conc', -0.8, 3.6, -d - 0.5, L + 1.6, 0.25, d + 1.4, '#cfcabf'); for (let i = 0; i < 4; i++) win(k, 0.9 + i * (L - 1.4) / 4, 1, 2, 1.5, { frame: '#e8e4da' }); }
/** What stands on and before the walls: kerb, bank of red earth with a stump, balustrade, croton hedge, the diamond sign. */
function street(k, P) {
  kerb(k, run(1, 88, -2.6), { h: 0.16, colors: ['#8b8982', '#8b8982'] });
  for (let s = 2; s < 33; s += 2.2) { const [e, n] = at(s, -6.2); spot(k, e, n, way(s) + 90, () => k.box('conc', -1.3, -0.4, -1.4, 2.6, 1.5 + rr(0, 0.5), 2.2, pick(['#8e5136', '#96583b', '#844a31']))); } spot(k, ...at(24, -5.8), 0, () => cylinder(k, 'bark', 0, 1.3, 0, 0.42, 0.34, 0.8, '#6a5442', 12));
  for (let s = 63.8; s < 87; s += 0.42) spot(k, ...at(s, -4.8), way(s), () => cylinder(k, 'conc', 0, 1.7, 0, 0.07, 0.07, 0.62, '#cdc6b6', 8)); for (let s = 64; s < 86; s += 4) { const L = on(k, at(s, -4.8), at(Math.min(s + 4, 87), -4.8), groundHeight(...at(s, -4.8))); k.box('conc', 0, 2.3, -0.12, L, 0.14, 0.24, '#d5cfc0'); }
  for (let s = 62; s < 87; s += 0.8) { const [e, n] = at(s, 4.4 + rr(-0.2, 0.3)), r = rr(0.45, 0.8); bush(P, e, groundHeight(e, n) + 2.2, n, r, { h: r * 1.5, kind: pick(['flower', 'broad', 'flower']), N: 18, tone: rr(0.85, 1.15) }); }
  for (let i = 0; i < 30; i++) { const [e, n] = at(rr(1, 26), rr(4, 5.4)), r = rr(0.35, 0.8); bush(P, e, groundHeight(e, n) + 0.7, n, r, { h: r * 1.3, kind: pick(['broad', 'fine']), N: 16, tone: rr(0.75, 1) }); } for (let i = 0; i < 16; i++) { const [e, n] = at(rr(2, 32), -rr(5.6, 7.6)), r = rr(0.3, 0.6); bush(P, e, groundHeight(e, n) + 1.5, n, r, { h: r, kind: pick(['fine', 'broad']), N: 14, tone: rr(0.8, 1) }); }
  spot(k, ...at(70, 3.1), way(70) + 180, () => { const m = k.m.clone(); k.tube('metal', [[0, 0, 0], [0, 2.4, 0]], 0.03, '#8d9091', 6); k.m = m; });
}
