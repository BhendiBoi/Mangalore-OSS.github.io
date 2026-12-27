// NITK Beach Road beside NH 66: the arch with lions over the road. Drawn by hand; everything else comes from place.json and street.js.
import { on } from '../../route/parts.js';
import { setSeed, pick } from '../../surfaces.js';
const BLOCK = ['#a9a79e', '#9d9b92', '#b3b1a8', '#a3a097'];
/** Two posts of grey blocks, laid course by course. */
function posts(k, L) {
  for (const x of [0, L - 1]) { k.box('conc', x + 0.06, -0.6, -0.94, 0.88, 4.9, 0.88, '#8b897f'); for (let i = 0; i < 11; i++) k.box('conc', x, i * 0.39 - 0.05, -1, 1, 0.36, 1, pick(BLOCK)); k.box('plaster', x + 0.1, 3.5, -0.2, 0.8, 0.75, 0.9, '#c9573a'); }
}
/** The left posts, the beam over the road and the parapet with lions in relief. */
export function brposts(k, S, b, h) {
  void S; setSeed(8901); const L = on(k, b.p[0], b.p[1], h), W = 7.6; posts(k, L);
  k.box('plaster', -0.5, 4.25, -1.6, L + 1, 0.55, W + 0.2, '#d9c79a'); k.box('plaster', -0.9, 4.8, -2, L + 1.8, 0.16, W + 1, '#6a3a30');
  for (const x of [-0.6, L + 0.4]) { k.box('plaster', x, 4.96, -1.7, 0.2, 1.05, W + 0.4, '#3f4a4c'); for (const z of [-1.8, 0.75, 3.3, 5.9]) k.box('plaster', x - 0.1, 4.96, z, 0.4, 1.35, 0.34, '#a8443a');
    for (let i = 0; i < 6; i++) { const z = -1.05 + i * 1.25 + (i > 1 ? 0.12 : 0) + (i > 3 ? 0.14 : 0), f = x < 0 ? x - 0.06 : x + 0.2; k.box('plaster', f, 5.38, z, 0.06, 0.3, 0.72, '#e6e2d4'); k.box('plaster', f, 5.52, z + 0.58, 0.06, 0.34, 0.3, '#e6e2d4'); for (const q of [0.04, 0.24, 0.5, 0.66]) k.box('plaster', f, 5.1, z + q, 0.06, 0.3, 0.09, '#d9d4c4'); k.box('plaster', f, 5.6, z - 0.12, 0.06, 0.24, 0.07, '#d9d4c4'); }
    k.box('plaster', x - 0.05, 6.01, -1.7, 0.3, 0.12, W + 0.4, '#6a3a30'); }
}
/** The posts on the right side. */
export function brpostr(k, S, b, h) { void S; setSeed(8902); posts(k, on(k, b.p[0], b.p[1], h)); }
