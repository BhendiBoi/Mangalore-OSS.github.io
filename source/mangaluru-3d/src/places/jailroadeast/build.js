// Jail Road from the bend towards Pio Mall: models of its buildings and of what stands in the street, by hand from Street View of May 2025 (positions in place.json). Metres from each front: x left to right, y up, z towards the viewer.
// Names on the boards are invented. Only what can be seen from the road is built; there are no insides. Sizes were read from one or two pictures: ESTIMATED.
import * as THREE from 'three';
import { on, side, at, word, win, slope, ac } from '../../route/parts.js';
import { plate, steps, handrail, bush, paving, kerb } from '../../route/shape.js';
import { crate } from '../../route/goods.js';
import { road, line } from './line.js';
import { groundHeight } from '../../terrain.js';
import { rr, rnd, pick, setSeed } from '../../surfaces.js';

const depth = (b) => Math.hypot(b.p[2][0] - b.p[1][0], b.p[2][1] - b.p[1][1]);
/** Draw f standing on the ground at e, n; its front looks towards the compass direction deg. */
const spot = (k, e, n, deg, f) => { k.frame(e, groundHeight(e, n), n, -deg * Math.PI / 180 + Math.PI); f(); };
/** Work on the wall that faces left: x runs from the back to the front. */
const left = (k, d, f) => { const m = k.m; k.m = at(k, 0, 0, -d, -Math.PI / 2); f(); k.m = m; };
/** Four sloping sides of a tile roof over a front L wide and d deep: eave E, ridge R, overhang o, c how far the ridge is cut at each end. */
function hipped(k, L, d, E, R, o, c, tones, mat = 'tile') {
  slope(k, mat, -o, L + o, E, o, R, -d / 2, 0.12, tones[0], c, c); slope(k, mat, -o, L + o, E, -d - o, R, -d / 2, 0.12, tones[1], c, c);
  for (const [x0, x1] of [[-o, c - o], [L + o, L + o - c]]) { const q = [[x0, E, o], [x0, E, -d - o], [x1, R, -d / 2]], v = x0 < x1 ? [q[1], q[0], q[2]] : q, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, d, 0, d / 2, 4], 2)); g.computeVertexNormals(); k.add(mat, g, tones[1]); }
}
const cylinder = (k, mat, x, y, z, r0, r1, h, c, n = 20) => { const g = new THREE.CylinderGeometry(r1, r0, h, n); g.translate(x, y + h / 2, z); k.add(mat, g, c); };
/** Second kerb, in black and yellow, at the inner edge of the footpath on the left (o = -1) or right side; the outer one belongs to the road. */
const edge = (k, s0, s1, t, o) => kerb(k, line(s0, s1, o * t), { h: 0.17, colors: ['#26261f', '#c99f33'] });
/** Dark bollard with two pale rings. */
const bollard = (k, e, n) => spot(k, e, n, 0, () => { cylinder(k, 'paint', 0, 0, 0, 0.075, 0.065, 0.95, '#1e2022', 12); for (const y of [0.62, 0.78]) cylinder(k, 'paint', 0, y, 0, 0.078, 0.078, 0.04, '#b9bbb8', 12); });
/** Shrubs along a line of points, n to a metre. */
const hedge = (P, pts, per, r, h, kinds = ['broad'], wide = 0.4) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let j = 0; j < L * per; j++) { const u = (j + rnd()) / (L * per), e = a[0] + (b[0] - a[0]) * u + rr(-wide, wide), n = a[1] + (b[1] - a[1]) * u + rr(-wide, wide), q = rr(r[0], r[1]); bush(P, e, groundHeight(e, n), n, q, { h: q * h, kind: pick(kinds), N: 22, tone: rr(0.8, 1.1) }); } } };
/** Stall of four sticks under a blue sheet, a table of goods below it. */
const stall = (k, e, n, deg, w = 2.6) => spot(k, e, n, deg, () => { for (const [x, z] of [[0, 0], [w, 0], [0, -1.9], [w, -1.9]]) k.tube('wood', [[x, 0, z], [x, z ? 2.3 : 2, z]], 0.03, '#6b543c', 5); slope(k, 'paint', -0.2, w + 0.2, 1.98, 0.3, 2.32, -2.1, 0.03, '#2c5fae'); k.box('wood', 0.2, 0.7, -1.2, w - 0.4, 0.06, 0.8, '#77604a'); for (const x of [0.25, w - 0.35]) k.box('wood', x, 0, -0.8, 0.08, 0.7, 0.08, '#5e4a38'); for (let i = 0; i < 3; i++) crate(k, 0.35 + i * 0.62, 0.76, -0.6); });
/** Large board on posts, blank but for bands of colour, as the painted scene on it is not copied. */
const hoarding = (k, S, e, n, deg, w, h, y, bands, post = '#6f7478', text) => spot(k, e, n, deg, () => { for (const x of [0.25, w / 2, w - 0.25]) k.tube('metal', [[x, 0, -0.1], [x, y + h, -0.1]], 0.06, post, 8); k.box('metal', 0, y, -0.06, w, h, 0.06, '#d9d8d2'); let u = y + 0.05; for (const [q, c] of bands) { k.box('paint', 0.06, u, 0.005, w - 0.12, (h - 0.1) * q, 0.012, c); u += (h - 0.1) * q; } if (text) word(S, k, w * 0.12, y + h * 0.62, 0.14, w * 0.76, h * 0.22, text, { bg: '#f0eee8', fg: '#2c5a84' }); });
/** The southern half: the bend, the yard and the wide junction. It hangs on the small house in the yard. */
function south(k, S, P) {
  setSeed(9101); 
  { const [e, n] = [-55.9, 291.6]; spot(k, e, n, 40, () => cylinder(k, 'metal', 0, -0.02, 0, 0.34, 0.34, 0.05, '#55534e', 20)); } for (const [e, n] of [[-57.6, 299.4], [-56.7, 300.3], [-55.8, 301.2]]) bollard(k, e, n);
  // rusty posts with a frame on the laterite wall
  const T = [[-72.6, 284], [-69.9, 287.3], [-67.2, 290.7], [-64.5, 294.1]]; for (const [e, n] of T) spot(k, e, n, 130, () => k.tube('metal', [[0, 1.2, 0], [0, 4.4, 0]], 0.04, '#5b4336', 6)); for (let i = 1; i < T.length; i++) { const [a, b] = [T[i - 1], T[i]]; on(k, a, b, groundHeight(...a)); for (const y of [1.9, 4.3]) k.tube('metal', [[0, y, 0], [Math.hypot(b[0] - a[0], b[1] - a[1]), y, 0]], 0.028, '#5b4336', 5); }
  // pillars at the drive, a grey gate leaf standing open
  for (const [e, n] of [[-57.6, 303.6], [-49.6, 309.6]]) spot(k, e, n, 130, () => { k.box('plaster', -0.22, -0.2, -0.22, 0.44, 1.9, 0.44, '#c9c5ba'); k.box('conc', -0.27, 1.7, -0.27, 0.54, 0.09, 0.54, '#8b877d'); }); spot(k, -50.2, 310.4, 100, () => { k.box('metal', 0, 0.12, 0, 2.6, 1.5, 0.05, '#aeb1b0'); for (const y of [0.4, 1.2]) k.box('metal', 0, y, 0.04, 2.6, 0.06, 0.04, '#8c8f8e'); });
  spot(k, -59.4, 299.7, 135, () => { word(S, k, -0.5, 2.7, 0.2, 1, 0.7, 'TO LET', { bg: '#ece6e2', fg: '#b03a34' }); });
  // garden gate at the bend: stone pillars, a small tiled roof, black bars
  spot(k, -86.2, 245.4, 330, () => { for (const x of [0, 2.9]) { k.box('laterite', x, -0.2, -0.45, 0.5, 2.7, 0.5, '#a39a88'); } hipped2(k); k.box('dark', 0.5, 0.1, -0.3, 2.4, 1.7, 0.02, '#17181a'); for (let x = 0.6; x < 2.9; x += 0.16) k.box('metal', x, 0.1, -0.25, 0.035, 1.85, 0.035, '#222426'); });
  hedge(P, [[-83, 244.6], [-77.6, 247.8], [-66, 246.8], [-58, 246.6]], 1.1, [0.7, 1.3], 1.3, ['broad', 'banana', 'fine'], 0.8); hedge(P, [[-73.5, 254.6], [-70, 253.8]], 0.4, [0.3, 0.5], 1);
  // the yard: stalls, dry leaves, plants in the shade, a row of stones at its edge
  stall(k, -50.6, 260.6, 200); stall(k, -57.8, 262, 190, 2.2); stall(k, -46, 259.8, 200, 3); 
  hedge(P, [[-42, 268], [-28, 272], [-26, 283]], 0.7, [0.5, 1], 1.2, ['broad'], 1.6); for (let s = 25.4; s < 39; s += 0.72) { const [e, n] = road(s, 6.95); spot(k, e, n, rr(120, 150), () => k.box('conc', -0.3, -0.05, -0.12, 0.6, rr(0.1, 0.17), 0.24, pick(['#8f8b82', '#7d796f', '#99958b']))); }
  hedge(P, [[-30, 262], [-23, 272], [-24, 281]], 1.4, [0.8, 1.6], 1.4, ['broad', 'fine'], 2.2); hedge(P, [[-36, 285.4], [-12, 286.4]], 0.6, [0.6, 1.1], 1.4, ['broad'], 0.4);
  // island at the corner of the wide road, the large board behind it
  { const I = [[-34, 298.2], [-31.8, 296.8], [-28.4, 299], [-26.8, 301.4], [-28, 302.8], [-30.6, 302]]; kerb(k, [...I, I[0]], { h: 0.18, colors: ['#26261f', '#c99f33'] }); paving(k, 'conc', [I[0], I[5], I[4]], [I[1], I[2], I[3]], 0.12, '#7f6a4a', 0, 0.8); hedge(P, [[-32.4, 298.6], [-28.2, 301]], 1.6, [0.2, 0.36], 1, ['fine'], 0.5); }
  hoarding(k, S, -24.3, 304.6, 232, 5, 3, 1.6, [[0.34, '#5f8a4a'], [0.22, '#8fb7a4'], [0.44, '#a9cbe0']]); spot(k, -45.4, 288.4, 300, () => { k.tube('metal', [[0, 0, 0], [0, 2.9, 0]], 0.035, '#a7aaa8', 7); word(S, k, -0.4, 2, 0.14, 0.8, 0.9, 'SLOW', { bg: '#eceae4', fg: '#30353a' }); });
  for (const [a, b] of [[[-44.2, 288.8], [-26, 289.6]], [[-26, 289.6], [-9, 290.2]]]) { kerb(k, [a, b], { h: 0.16, colors: ['#26261f', '#c99f33'] }); paving(k, 'paver', [[a[0], a[1] - 0.2], [b[0], b[1] - 0.2]], [[a[0], a[1] - 1.9], [b[0], b[1] - 1.9]], 0.15, '#8d5a4e', 0, 1.2); }
}
/** Small tiled roof over the garden gate. */
const hipped2 = (k) => { const m = k.m; k.m = at(k, -0.3, 0, 0.3); slope(k, 'tile', 0, 4, 2.5, 0.25, 3.1, -0.5, 0.08, '#8a5a44', 0.4, 0.4); slope(k, 'tile', 0, 4, 2.5, -1.25, 3.1, -0.5, 0.08, '#7d4f3c', 0.4, 0.4); k.m = m; };
/** The northern half: hedge, transformer, chequered footpaths, crossing and roundabout. It hangs on the modern hall. */
function north(k, S, P) {
  setSeed(9102); edge(k, 78, 109, 9.55, -1); 
  hedge(P, [road(80, -10.4), road(88, -11.2), road(99, -12), road(108.5, -12.6)], 2, [0.9, 1.5], 1.9, ['broad', 'broad', 'fine'], 0.6); hedge(P, [[-17.8, 353.2], [-15.8, 356.8]], 0.8, [0.4, 0.7], 1.2);
  // transformer between its two poles, a platform, bars and a grey box
  { const a = [-42.1, 318.1], b = [-40.7, 320.3], L = on(k, a, b, groundHeight(...a)); for (const y of [3, 6.4, 7.6]) k.box('metal', -0.3, y, -0.08, L + 0.6, 0.12, 0.16, '#6f7270'); k.box('metal', 0.5, 3.12, -0.45, L - 1, 1.35, 0.9, '#8c9290'); for (let x = 0.55; x < L - 0.6; x += 0.18) k.box('metal', x, 3.25, 0.45, 0.05, 1, 0.12, '#7b817f'); for (let i = 0; i < 3; i++) { cylinder(k, 'paint', 0.7 + i * 0.5, 4.47, 0, 0.05, 0.03, 0.35, '#6b3b2c', 8); k.tube('metal', [[0.7 + i * 0.5, 4.8, 0], [0.4 + i * 0.7, 6.5, 0]], 0.012, '#3a3a3a', 4); } }
  spot(k, -34.4, 331.2, 125, () => { k.box('metal', 0, 0.1, -0.4, 1.1, 1.35, 0.42, '#cfd0ca'); k.box('conc', -0.05, -0.1, -0.45, 1.2, 0.22, 0.52, '#8c887e'); k.box('metal', 0.53, 0.15, 0.03, 0.02, 1.2, 0.01, '#8f918c'); });
  for (const s of [119, 120.6, 122.2]) bollard(k, ...road(s, -7.4)); bollard(k, ...road(163, -7.1));
  // boards on the old wall and on blue posts behind it
  on(k, [-10.6, 327.4], [-16, 318.4], groundHeight(-13, 323)); k.box('paint', 2.4, 0.5, 0.15, 3.3, 1.45, 0.02, '#4c9ac4'); word(S, k, 2.6, 0.62, 0.3, 2.9, 0.5, 'CLEAN CITY', { bg: '#4c9ac4', fg: '#f3f4f0' }); k.box('paint', 2.6, 1.3, 0.175, 2.9, 0.5, 0.01, '#dfe7ea');
  hoarding(k, S, -20.6, 308.6, 305, 4.4, 5.4, 2.6, [[0.4, '#3f79a6'], [0.6, '#8fbfda']], '#3a567e', 'NEW HOMES'); for (const [e, n] of [[8.6, 359.6], [9.9, 362.6]]) spot(k, e, n, 300, () => k.tube('metal', [[0, 0, 0], [0, 3.1, 0]], 0.06, '#38588a', 8));
  // strip of plants before the hall: flowering shrubs, a yellow and black edge, air conditioners by the slits
  hedge(P, [[-13, 360.4], [-9.2, 369.6], [-5.6, 378], [-1.9, 386.6]], 2.2, [0.35, 0.75], 1.25, ['broad', 'broad', 'flower'], 0.35); kerb(k, [[-12.6, 358.8], [-8.9, 367.6], [-5.3, 376.1], [-1.3, 385.6]], { h: 0.15, colors: ['#26261f', '#c99f33'] });
  spot(k, -2.4, 389.3, 100, () => { k.box('plaster', 0, 0, -0.12, 3.6, 1.9, 0.22, '#e6e4dd'); k.box('paint', 0.25, 0.4, 0.105, 3.1, 1.05, 0.012, '#f0eee8'); /* a board of a place of prayer: left blank, its words are neither copied nor made up */ });
  // roundabout: painted kerb, earth, low plants
  { const O = (r0, r1) => Array.from({ length: 21 }, (_, i) => [19.2 + Math.cos(i * Math.PI / 10) * r0, 391.8 + Math.sin(i * Math.PI / 10) * r1]), a = O(2.3, 3.7), c = O(0.1, 0.1); kerb(k, a, { h: 0.24, len: 0.6, colors: ['#26261f', '#c99f33'] }); paving(k, 'conc', a, c, 0.18, '#7a6142', 0, 0.8); hedge(P, O(1.5, 2.7), 1.5, [0.22, 0.42], 1.15, ['broad', 'flower', 'fine'], 0.3); }
  // raised corner under the great tree, round into the north arm of Karangalpady Cross Road
  { const C = [road(156.6, 6.65), [15.4, 380], [16.6, 381.7], [18.6, 382.7], [20.8, 381.6], [22.2, 379.6], [24.3, 373.7], [26.6, 368], [29, 362.3], [31.7, 356.7]], B = [[14.6, 374.9], [15.6, 376.2], [17, 375.8], [18.6, 375.2], [19.6, 374.8], [20.4, 373.8], [21.6, 372], [24, 366.6], [26.5, 361.1], [29.2, 355.4]]; kerb(k, C, { h: 0.17, colors: ['#26261f', '#c99f33'] }); paving(k, 'paver', C, B, 0.14, '#8a5b4e', 0, 1); }
  // the grey wall with its cream piers, the letter box
  for (const [e, n] of [[1.4, 399.4], [3.2, 402.5], [5, 405.6], [7.6, 413], [8.4, 423.4]]) spot(k, e, n, 110, () => { k.box('plaster', -0.28, -0.2, -0.28, 0.56, 2.45, 0.56, '#d8cba0'); k.box('plaster', -0.33, 2.2, -0.33, 0.66, 0.1, 0.66, '#b7a678'); }); spot(k, 2.6, 400.9, 120, () => { k.box('paint', -0.22, 0.95, 0.02, 0.44, 0.62, 0.26, '#b3271f'); k.box('dark', -0.15, 1.4, 0.285, 0.3, 0.05, 0.01, '#1a1a1a'); });
  spot(k, 24.4, 379, 290, () => { k.tube('metal', [[0, 0, 0], [0, 2.7, 0]], 0.03, '#a0a3a1', 6); word(S, k, -0.35, 1.8, 0.14, 0.7, 0.8, 'EVENTS', { bg: '#d7a63a', fg: '#7a2420' }); });
  for (const [e, n] of [[18.2, 374.6]]) spot(k, e, n, 0, () => k.box('laterite', -2.7, -0.2, -0.2, 5.4, 1.35, 0.34, pick(['#8f8574', '#857a69'])));
}

/** Low white building with a tiled roof: a dark notice board, two windows, a door. */
export function jewhite(k, S, b, h) {
  setSeed(9111); const L = on(k, b.p[0], b.p[1], h), d = depth(b); k.box('plaster', 0, -1, -d, L, 4.1, d - 0.02, '#e2ded4'); k.box('plaster', -0.01, -0.1, -0.02, L + 0.02, 0.55, 0.05, '#a9a498'); hipped(k, L, d, 3, 5.2, 0.6, 2.8, ['#9a5a46', '#8b4f3e']);
  k.box('metal', 2.3, 1.05, 0.02, 3.2, 1.55, 0.08, '#3a3044'); for (let i = 0; i < 2; i++) for (let j = 0; j < 6; j++) k.box('paint', 2.55 + i * 1.5, 1.25 + j * 0.21, 0.105, rr(0.8, 1.25), 0.07, 0.005, '#c9c3d2'); win(k, 6.6, 1.1, 1.2, 1.2, { frame: '#6b4a38', nx: 3 }); k.box('dark', 8.7, 0, -0.02, 0.95, 2.1, 0.05, '#2b2725'); win(k, 10.1, 1.1, 0.9, 1.2, { frame: '#6b4a38' }); side(k, L, () => win(k, 2, 1.1, 1.2, 1.2, { frame: '#6b4a38', nx: 3 }));
}
/** Small open shop: a counter with jars, a coloured board, a sheet roof. */
export function jestall(k, S, b, h) {
  setSeed(9112); const L = on(k, b.p[0], b.p[1], h), d = depth(b); k.box('plaster', 0, -1, -d, L, 3.9, d - 1.4, '#8c6b5a'); for (const x of [0, L - 0.14]) k.box('plaster', x, -1, -1.42, 0.14, 3.7, 1.42, '#9a7461'); k.box('conc', 0, -1, -1.4, L, 1.05, 1.4, '#8e897f'); k.box('dark', 0.14, 0.05, -1.38, L - 0.28, 2.3, 0.04, '#26201d'); k.box('metal', 0.3, 0.05, -0.75, L - 0.6, 0.95, 0.6, '#b7a24d');
  for (let i = 0; i < 7; i++) cylinder(k, 'paint', 0.45 + i * 0.38, 1, -0.45, 0.1, 0.1, 0.24, pick(['#c9543a', '#d9b04a', '#5a8c4a', '#d8d2c2']), 10); word(S, k, 0.1, 2.2, 0.14, L - 0.2, 0.5, 'TEA & JUICE', { bg: '#2f7d54', fg: '#f3f0e4' }); slope(k, 'sheet', -0.2, L + 0.2, 2.72, 0.9, 3.05, -d - 0.1, 0.04, '#8f8a83');
}
/** Small white and blue house in the yard. The southern half of the street hangs on it. */
export function jecottage(k, S, b, h, P) {
  setSeed(9113); const L = on(k, b.p[0], b.p[1], h), d = depth(b), B = '#3f6798'; k.box('plaster', 0, -1, -d, L, 3.55, d - 0.02, '#dbe0e4'); for (const f of [(g) => g(L), (g) => side(k, L, () => g(d))]) f((w) => { k.box('plaster', -0.01, -0.2, -0.01, w + 0.02, 0.85, 0.03, B); win(k, w * 0.16, 1.1, 1.1, 1.05, { frame: '#3f4f66', nx: 3 }); win(k, w * 0.66, 1.1, 1.1, 1.05, { frame: '#3f4f66', nx: 3 }); }); hipped(k, L, d, 2.5, 4.6, 0.6, 3.1, ['#a3694f', '#94593f']);
  k.box('wood', L * 0.44, 0, 0.02, 0.9, 2, 0.05, '#4a5f82'); south(k, S, P);
}
/** Small open shrine on the point between Jail Road and the lane: white, round at the back, a red step, two yellow pillars before a dark recess, a flat roof with a red edge, above it a stepped grey gable with a small cross. The board over the opening and the walls are left without words and figures. */
export function jechapel(k, S, b, h) {
  setSeed(9114); const L = on(k, b.p[0], b.p[1], h), M = L / 2, W = '#eceae5', half = (r, y, H, c) => { const g = new THREE.CylinderGeometry(r, r, H, 20, 1, false, Math.PI / 2, Math.PI); g.translate(M, y + H / 2, -1.9); k.add('plaster', g, c); };
  k.box('paint', -0.25, -1, -2, L + 0.5, 1.2, 2.55, '#8b3a2f'); k.box('paint', 0.1, -1, -2, L - 0.2, 1.38, 2.3, '#97443a');
  half(M, -1, 5.7, W); for (const x of [0, L - 0.85]) { k.box('plaster', x, 0.2, -1.9, 0.85, 4.5, 1.9, W); k.box('paint', x + 0.01, 0.2, 0.001, 0.83, 0.5, 0.02, '#8b3a2f'); } k.box('plaster', 0.85, 4, -1.9, L - 1.7, 0.7, 1.9, W);
  k.box('dark', 0.85, 0.38, -1.88, L - 1.7, 3.62, 0.06, '#3b332c'); for (const x of [0.87, L - 1.07]) k.box('plaster', x, 0.38, -0.3, 0.2, 3.62, 0.24, '#d9c069'); k.box('conc', 1.1, 0.38, -1.5, L - 2.2, 1.05, 0.55, '#d8d3c6'); k.box('paint', 1.05, 1.43, -1.55, L - 2.1, 0.07, 0.65, '#f0eee8');
  for (const [o, y, H, c] of [[0.3, 4.7, 0.1, W], [0.32, 4.8, 0.07, '#a4473a']]) { half(M + o, y, H, c); k.box('plaster', -o, y, -1.9, L + 2 * o, H, 2.3, c); }
  const T = [[1.65, 0], [1.65, 0.3], [1.35, 0.3], [1.35, 0.58], [1.02, 0.58], [1.02, 0.86], [0.7, 0.86], [0.7, 1.14], [0.38, 1.14], [0.38, 1.34], [0.2, 1.42]]; plate(k, 'plaster', [...T.map(([x, y]) => [M - x, 4.87 + y]), ...[...T].reverse().map(([x, y]) => [M + x, 4.87 + y])], -0.5, -0.28, '#8f9191');
  k.box('paint', 0.1, 4.92, 0.2, L - 0.2, 0.55, 0.06, '#eef0ef'); for (const y of [4.92, 5.42]) k.box('paint', 0.1, y, 0.262, L - 0.2, 0.05, 0.006, '#4a6d9c'); k.box('plaster', M - 0.05, 6.27, -0.44, 0.1, 0.75, 0.1, '#c9c8c2'); k.box('plaster', M - 0.25, 6.65, -0.43, 0.5, 0.1, 0.08, '#c9c8c2');
}
/** Modern hall: tan panels, five dark slits between slanted fins, at its south end a lower part with a wooden door up some steps. The northern half of the street hangs on it. */
export function jemodern(k, S, b, h, P) {
  setSeed(9115); const L = on(k, b.p[0], b.p[1], h), d = depth(b), T = ['#a18c69', '#a99470', '#978260'], X = 10.5, top = (x) => 9 + (x - X) * 0.13; k.box('acp', 0, -1, -d, X, 9.6, d - 0.4, T[0]); prism2(k, X, L, d, top, T[0]);
  // south end: window, door, steps, a high square block above
  k.box('acp', 0, 3.4, -0.4, X, 5.4, 0.42, T[1]); k.box('acp', 0, 8.6, -5, 2.6, 2.4, 4.6, T[2]); k.box('metal', 1.22, 11, -2.62, 0.16, 2.2, 0.16, '#6d5a4a'); k.box('metal', 1.23, 12.35, -3.35, 0.14, 0.16, 1.6, '#6d5a4a'); /* the tall cross on the block, seen from the south */ k.box('acp', 0, -1, -0.4, 1.6, 4.4, 0.4, T[2]); k.box('acp', X - 2.2, -1, -0.4, 2.2, 4.4, 0.4, T[1]); k.box('plaster', 1.6, -1, -0.42, X - 3.8, 4.4, 0.1, '#c9bda2'); win(k, 1.9, 1.5, 3, 1.6, { frame: '#2c2d2e', glass: '#39454c', nx: 3, z: -0.28 }); k.box('wood', 5.7, 0.95, -0.3, 1.5, 2.4, 0.06, '#8a5a34'); for (const x of [5.7, 6.43]) k.box('wood', x + 0.05, 1.05, -0.24, 0.62, 2.2, 0.02, '#754a2a'); k.box('conc', 4.6, -0.5, -0.4, 3.6, 1.44, 1.5, '#b9b3a4'); steps(k, 'conc', 5, 2.8, 2.3, 0, 1.1, 0.94, '#aaa496'); handrail(k, [[4.8, 0, 2.3], [4.8, 0.94, 1.1], [4.8, 0.94, -0.2]], 0.9); handrail(k, [[8, 0, 2.3], [8, 0.94, 1.1], [8, 0.94, -0.2]], 0.9);
  // fins: each a slanted panel that stands out 0.9 m at the top, dark glass in the slit beside it
  const n = 5, w = (L - X) / n; for (let i = 0; i < n; i++) { const x = X + i * w, y = top(x + w), c = T[i % 3], f = (u, v, z) => [u, v, z]; k.box('glass', x + 0.1, 0.4, -0.36, w * 0.4, y - 1.6, 0.04, '#26343c'); for (let q = 1; q < 5; q++) k.box('metal', x + 0.1, 0.4 + q * (y - 1.6) / 5, -0.33, w * 0.4, 0.06, 0.03, '#1c2226'); k.box('acp', x, y - 1.25, -0.42, w, 1.25, 1, T[(i + 1) % 3]); const g = new THREE.BufferGeometry(), A = [f(x + w * 0.42, -0.4, 0.15), f(x + w, -0.4, 0.15), f(x + w, y - 1.2, 0.62), f(x + w * 0.42, y - 1.2, 0.62)], B = A.map(([u, v]) => [u, v, -0.42]), v = [...A, ...B].flat(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([...A, ...B].flatMap(([u, q, z]) => [u + z, q]), 2)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 0, 3, 4, 3, 7, 1, 5, 6, 1, 6, 2, 3, 2, 6, 3, 6, 7]); g.computeVertexNormals(); k.add('acp', g.toNonIndexed(), c); }
  for (const x of [X - 1.9, X - 0.9]) ac(k, x, 0.35, 0.1); side(k, L, () => { for (let x = 1.6; x < d - 2; x += 3.6) k.box('glass', x, 1.2, -0.02, 1.2, 7.4, 0.05, '#2b3a42'); }); north(k, S, P);
}
/** Body of the hall whose top rises to the north. */
const prism2 = (k, x0, x1, d, top, c) => { const m = k.m; k.m = at(k, 0, 0, -d); plate(k, 'acp', [[x0, -1], [x1, -1], [x1, top(x1)], [x0, top(x0)]], 0, d - 0.42, c); k.m = m; };
/** Cream house: grey pillars and bands, two floors of windows, a sheet roof over the terrace, a slanting sheet towards the hall. */
export function jecream(k, S, b, h) {
  setSeed(9116); const L = on(k, b.p[0], b.p[1], h), d = depth(b), C = '#ddc68c', G = '#8f949b', wall = (w, n) => { const s = w / n; k.box('plaster', 0, 3.35, 0, w, 0.5, 0.22, G); k.box('plaster', 0, 6.95, 0, w, 0.65, 0.22, G); for (let i = 0; i <= n; i++) k.box('plaster', Math.min(w - 0.4, Math.max(0, i * s - 0.2)), -0.5, 0, 0.4, 7.6, 0.2, G); for (let i = 0; i < n; i++) { for (const y of [0.95, 4.5]) { if (y < 1 && i % 3 === 1) { k.box('dark', i * s + s / 2 - 0.6, 0, 0.01, 1.2, 2.3, 0.05, '#3c2f28'); continue; } win(k, i * s + 0.65, y, s - 1.3, 1.45, { frame: '#e9e6dc', nx: 4 }); } } };
  k.box('plaster', 0, -1, -d, L, 8.6, d - 0.02, C); wall(L, 4); side(k, L, () => wall(d, 4)); word(S, k, 1, 3.4, 0.36, 4.2, 0.42, 'COMMUNITY HOUSE', { bg: '#2f6aa3', fg: '#f4f3ee' });
  for (const [x, z] of [[0.3, -0.3], [L - 0.3, -0.3], [0.3, -d + 0.3], [L - 0.3, -d + 0.3], [L / 2, -0.3], [L / 2, -d + 0.3]]) k.tube('metal', [[x, 7.6, z], [x, 9.2, z]], 0.05, '#77797a', 6); slope(k, 'sheet', -0.7, L + 0.7, 9.1, 0.8, 9.9, -d / 2, 0.05, '#6d6a66'); slope(k, 'sheet', -0.7, L + 0.7, 9.1, -d - 0.8, 9.9, -d / 2, 0.05, '#625f5b'); slope(k, 'sheet', 2, L - 2, 6.3, 4.8, 8, 0.3, 0.05, '#8b8782'); for (const x of [2.2, L - 2.2]) k.tube('metal', [[x, 0, 4.6], [x, 6.3, 4.6]], 0.06, '#77797a', 7);
}
/** Unpainted grey house: a gabled porch over two floors on tall round pillars. */
export function jegrey(k, S, b, h) {
  setSeed(9117); const L = on(k, b.p[0], b.p[1], h), d = depth(b), C = '#8c8d8b', x0 = L * 0.38; k.box('conc', 0, -1, -d, L, 8.4, d - 0.02, C); k.box('conc', -0.4, 7.2, -d - 0.4, L + 0.8, 0.25, d + 0.8, '#77787a'); for (const y of [1, 4.4]) { win(k, 0.7, y, 1.5, 1.4, { frame: '#5b5d5e', nx: 3 }); k.box('dark', L * 0.6, y - 1, 0.01, 1.3, 2.3, 0.05, '#3a3633'); }
  k.box('conc', x0, 3.4, 0, L - x0, 0.32, 3, '#7d7e7e'); k.box('conc', x0 - 0.2, 6.9, 0, L - x0 + 0.4, 0.35, 3.2, '#7d7e7e'); for (const x of [x0 + 0.35, L - 0.35]) cylinder(k, 'conc', x, -0.8, 2.6, 0.26, 0.24, 7.8, '#a2a29e', 16); plate(k, 'conc', [[x0 - 0.2, 7.25], [L + 0.2, 7.25], [(x0 + L) / 2, 8.8]], 2.9, 3.15, '#6f7072'); const M = (x0 + L) / 2; hexaRoof(k, x0 - 0.5, M, L + 0.5); handrail(k, [[x0 + 0.5, 3.72, 2.8], [L - 0.5, 3.72, 2.8]], 0.95, { color: '#8a8b89' });
}
/** Two slopes over the gable of the porch. */
const hexaRoof = (k, a, m, c) => { for (const [x, u] of [[a, 1], [c, -1]]) { const g = new THREE.BufferGeometry(), y = 7.1, v = [[x, y, 3.5], [m, 9, 3.5], [m, 9, -1.5], [x, y, -1.5]], t = v.map(([p, q, z]) => [p, q + 0.14, z]), O = u > 0 ? [0, 3, 2, 0, 2, 1] : [0, 1, 2, 0, 2, 3], U = O.map((i, j) => O[j - (j % 3) + 2 - (j % 3)]); g.setAttribute('position', new THREE.Float32BufferAttribute([...U.map((i) => t[i]), ...O.map((i) => v[i]), ...U.map((i) => v[i]), ...O.map((i) => t[i])].flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: 48 }, (_, i) => i % 5), 2)); g.computeVertexNormals(); k.add('conc', g, '#66676a'); } };
/** Two-storey shops at the junction: dark boards along the top, striped cloths, shutters and open shops. */
export function jeshops(k, S, b, h) {
  setSeed(9118); const L = on(k, b.p[0], b.p[1], h), d = depth(b), front = (w, names) => { const s = w / names.length; k.box('dark', 0.1, 0.05, -0.02, w - 0.2, 2.6, 0.04, '#2b2622'); k.box('plaster', 0, 3.55, 0, w, 0.25, 0.5, '#8a8070'); k.box('metal', 0.1, 6.3, 0.05, w - 0.2, 1.2, 0.08, '#2c3540'); names.forEach(([t, bg, fg], i) => { const x = i * s; k.box('plaster', x, -0.4, 0, 0.3, 4, 0.12, '#cdbf9e'); word(S, k, x + 0.35, 2.75, 0.24, s - 0.5, 0.62, t, { bg, fg }); if (i % 2) for (let y = 0.05; y < 2.6; y += 0.16) k.box('metal', x + 0.35, y, 0.02, s - 0.45, 0.14, 0.03, y % 0.32 < 0.16 ? '#8d9598' : '#7f878a'); else { for (let q = 0; q < 6; q++) k.box('paint', x + 0.5 + q * (s - 0.9) / 6, 0.3, 0.02, (s - 1) / 7, rr(0.8, 1.9), 0.02, pick(['#c9543a', '#d9b04a', '#4d7fae', '#e2ded2', '#5a8c4a'])); slope(k, 'paint', x + 0.3, x + s, 2.35, 1.4, 2.75, 0.12, 0.03, i ? '#3f6fa8' : '#d8d4c8'); } win(k, x + s / 2 - 0.8, 4.3, 1.6, 1.4, { frame: '#5c5148', nx: 3 }); }); };
  k.box('plaster', 0, -1, -d, L, 8.6, d - 0.02, '#cbbb93'); front(L, [['CITY PRINTS', '#28303a', '#e8d9a0'], ['MILK & BREAD', '#2f6aa3', '#f4f3ee'], ['FOOTWEAR', '#28303a', '#e9e6de'], ['TAILOR', '#7c2f2a', '#f1e6c8']]); side(k, L, () => front(d, [['KEYS & LOCKS', '#28303a', '#e8d9a0'], ['FRUIT', '#2f7d54', '#f4f3ee'], ['PHONE REPAIR', '#7c2f2a', '#f1e6c8']]));
}
