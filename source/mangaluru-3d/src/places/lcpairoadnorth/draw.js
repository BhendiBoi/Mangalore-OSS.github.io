// What the pictures of L C Pai Road past Kodialguttu Road show and the form of place.json has no word for: bands and tactile tiles in the footpath, its second level, shapes of the trees, the hedge of palms, plants, and vehicles that stood at the kerb.
// Only for the picture; what counts stands in place.json and in src/data. Street View, May 2025, looked at 2026-12-27.
import { toMetres } from '../../geo.js';
import { side, run } from '../jailroad/draw.js';
import RECORDS from '../../data/street/lcpairoadnorth.json' with { type: 'json' };

/** Vehicles that stood there: [kind, e, n, compass, extras]. Each read from one position: ESTIMATED. They are only for the picture and are not counted; where they park is on record. */
const STANDING = [
  ['scooter', 50.6, 587, 55, { i: 3 }], ['scooter', 45.3, 584.7, 40, { i: 5 }], ['scooter', 57.6, 592, 80, { i: 0 }], ['scooter', 61.4, 600.6, 300, { i: 2 }], ['hatch', 84.6, 597.6, 226, { color: '#eceeee' }],
  ['scooter', 82.7, 616.2, 10, { i: 5 }], ['eauto', 97.5, 689.6, 6, {}], ['tall', 98.3, 694.4, 6, { color: '#e2e4e4' }], ['bike', 111.4, 683.9, 200, { i: 4 }], ['scooter', 111.9, 692.6, 130, { i: 1 }], ['scooter', 111.4, 698.4, 170, { i: 5 }], ['auto', 107.2, 703.4, 188, {}], ['scooter', 92.9, 704.6, 150, { i: 6 }],
];
/** Outlines of trees whose kind was not settled, for a tree 5.9 m high. LAYERS: feathered leaves on wide flat branches (BL 98, BP 278). DENSE: dark round crowns (BO 98, BN 98). LOOSE: light crowns, large leaves (BM 98). ALMOND: tiers, trunk with creepers (BK 98). */
const LAYERS = { r: 0.13, fork: 1.6, leaf: 'fine', size: 0.46, density: 27, twigs: 12, tone: 0.95, bark: '#8f8172', crown: [[0, 5.2, 0, 1.9, 0.6], [1.8, 4.6, 0.6, 1.7, 0.45], [-1.8, 4.3, -0.6, 1.7, 0.45], [0.5, 3.9, 1.8, 1.6, 0.42], [-0.5, 3.8, -1.9, 1.6, 0.42], [2.8, 3.9, -0.8, 1.2, 0.4], [-2.8, 3.7, 0.9, 1.2, 0.4]] };
const DENSE = { r: 0.15, fork: 1.3, leaf: 'broad', size: 0.4, density: 24, twigs: 9, tone: 0.72, bark: '#5f554b', crown: [[0, 4.9, 0, 1.5, 1], [1.2, 3.9, 1, 1.5, 1.1], [-0.9, 3.8, -1.2, 1.5, 1.1], [0.4, 3, 1.7, 1.4, 0.9], [-0.6, 2.9, -0.3, 1.4, 1], [-1.5, 3.3, 0.8, 1.3, 0.9], [1.6, 3, -0.8, 1.2, 0.8]] };
const LOOSE = { r: 0.09, fork: 2.2, leaf: 'broad', size: 0.44, density: 15, twigs: 10, tone: 1.1, bark: '#a8937a', crown: [[0, 5, 0, 1.4, 0.9], [1.2, 4.3, 0.4, 1.3, 0.85], [-1.2, 4.1, -0.4, 1.3, 0.85], [0.2, 3.5, 1.1, 1.1, 0.7], [-0.2, 3.3, -1.1, 1.1, 0.7]] };
const ALMOND = { r: 0.17, fork: 2.1, leaf: 'broad', size: 0.5, density: 17, twigs: 10, tone: 1.1, bark: '#5d5145', crown: [[0, 5.2, 0, 1.6, 0.7], [1.9, 4.3, 0.6, 1.5, 0.5], [-1.8, 4.2, -0.6, 1.5, 0.5], [0.5, 3.6, 1.8, 1.4, 0.45], [-0.5, 3.5, -1.8, 1.4, 0.45], [2.2, 3.2, -1, 1, 0.4]] };
const SLIM = { r: 0.06, fork: 1.4, leaf: 'broad', size: 0.34, density: 22, twigs: 6, tone: 1.15, bark: '#a79c8a', crown: [[0.3, 5.3, 0.4, 0.75, 0.5], [0, 4.1, 0, 0.6, 0.7], [-0.4, 2.9, -0.2, 0.75, 0.6], [0.3, 2.3, 0.4, 0.6, 0.5]] };
const CLIMB = { r: 0.08, fork: 1.6, leaf: 'broad', size: 0.36, density: 22, twigs: 9, tone: 1.1, bark: '#8a7a66', crown: [[0, 5.2, 0, 0.9, 0.8], [0.9, 4.4, 0.3, 0.9, 0.9], [-0.8, 4.2, -0.3, 0.9, 0.9], [0.2, 3.2, 0.7, 0.9, 0.9], [-0.2, 2.6, -0.6, 0.9, 0.8]] };
/** Ground that was looked through tree by tree: no guessed trees of the city map here. [e, n, r] */
const CLEARED = [[46, 594, 14], [62, 600, 13], [34, 598, 12], [78, 607, 12], [80, 620, 12], [80, 636, 12], [84, 650, 13], [84, 664, 13], [84, 678, 13], [84, 692, 13], [86, 704, 12], [64, 574, 12], [78, 580, 13], [92, 592, 13], [100, 604, 13], [106, 616, 14], [112, 628, 14], [112, 642, 14], [114, 656, 14], [114, 670, 14], [116, 684, 14], [116, 698, 14]];
/** Strips laid into the footpaths, filled by draw() and drawn in build.js: [from, to, width, colour]. */
export const JOINTS = [];
/** The hedge of golden cane palms, one clump for each mark in place.json: [e, n, height]. */
export const HEDGE = [];
/** Pavements that the strip beside a road does not reach. a: line of the kerb, b: line behind it, both the same way. The first three: before the black gate; round the corner house; the pole at the north corner. UPPER: second level of the west footpath from the transformer to the gate house. */
export const CORNERS = [
  { a: [[33, 569.7], [37.9, 574.8], [42.8, 578.5], [47.6, 582.4]], b: [[28.4, 574.6], [33.4, 578.9], [39, 580.9], [45.1, 586.2]], h: 0.15 },
  { a: [[87.6, 629.2], [87.4, 630.2], [86.6, 631.2], [85.5, 631.9]], b: [[85.7, 629.4], [85.8, 629.9], [85.7, 630.4], [85.3, 631]], h: 0.15 },
  { a: [[88.1, 638.8], [89.4, 639.8], [90.5, 641.6]], b: [[86.4, 641], [87.1, 641.4], [87.7, 642.1]], h: 0.14 },
  { a: [[104.6, 657], [106, 664], [106.7, 670], [107.7, 678.6]], b: [[105.2, 656.4], [107, 663], [109, 670], [109.9, 678.6]], h: 0.15 },
];
export const UPPER = { a: [[92.9, 669], [93.5, 676], [94.3, 684], [95, 690.4], [95.2, 694]], b: [[90.9, 669], [91.4, 676], [91.8, 682.2], [92.5, 690.2], [92.9, 694]], h: 0.27 };

/** Colour of the small pink tiles of the footpaths, worn and dusty. */
export const TINT = '#b98d7f';
/** Pieces of kerb painted black and yellow, half worn: the line of the kerb (BC 140, BF 115, BH 281, BK 98). */
export const PAINTED = [];
const HIDDEN = { width_m: 0.6, length_m: 0.8 }, SHAPE = (r) => (r.form === 'grate' ? 'grate' : r.lid === 'round' ? 'round' : 'plate');
/** Takes the place as fromMap() gives it and adds what is drawn on top. */
export function draw(P) {
  Object.assign(P, { computers: true /* closed on phones: they do not build it */, seed: 7620 /* a dice of its own, so that no parked vehicle elsewhere moves */, cleared: CLEARED, standing: STANDING, boards: [], marks: [], lids: [], bollards: [], cabinets: [], tufts: [], shrubs: [], pots: [], paves: [...CORNERS, UPPER], zebras: P.zebras });
  const roads = Object.fromEntries(P.roads.map((R) => [R.id, R])), line = P.roads.filter((R) => /^lcpai-\d$/.test(R.id)).flatMap((R) => R.pts.slice(1).map((q, i) => [R.pts[i], q])), alongRoad = (e, n) => { let best = Infinity, dir = null; for (const [a, b] of line) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (x * x + y * y))), d = Math.hypot(a[0] + x * t - e, a[1] + y * t - n); if (d < best) { best = d; dir = [x, y]; } } return dir; };
  for (const r of RECORDS) { if (r.state !== 'seen' || r.kind !== 'drain' || r.form === 'covered') continue; const [e, n] = toMetres(r.lon, r.lat), s = r.width_m ? r : HIDDEN; P.lids.push({ e, n, kind: SHAPE(r), ...(SHAPE(r) === 'plate' ? { color: '#4d4b48' } : {}), w: s.width_m, l: s.length_m || s.width_m, dir: alongRoad(e, n) }); }
  for (const id of ['lcpai-4', 'lcpai-5']) for (const f of Object.values(roads[id].foot)) if (f) Object.assign(f, { painted: false, look: 'flag', tint: TINT });
  roads['lcpai-4'].foot.l.deep = [[0, 7, 4.3], [7, 13, 3.6], [13, 25, 3], [25, 40, 1.8], [40, 200, 1.95]]; roads['lcpai-5'].foot.l.deep = [[0, 27, 3.2], [27, 200, 3.9]];
  roads['lcpai-4'].foot.r.deep = [[0, 20, 3], [20, 37, 3.1], [37, 200, 2.3]]; roads['lcpai-5'].foot.r.deep = [[0, 34, 2.8], [34, 200, 3]];
  for (const p of P.poles) p.color = '#a0978a';
  { const [a, b] = P.poles.filter((q) => /pole of the transformer/.test(q.map.note || '')); P.transformers = [{ a: [a[0], a[1]], b: [b[0], b[1]], H: 8.5, map: { ...a.map, note: 'Transformer between two poles' } }]; }
  P.bollards = [[100.4, 634.5, 104.6, 633], [101.6, 644.6, 104.7, 643.7]].flatMap(([a, b, c, d]) => [0, 1, 2, 3, 4].map((i) => ({ e: a + (c - a) * i / 4, n: b + (d - b) * i / 4, h: 0.95, w: 0.17 })));
  P.cabinets = [{ e: 91.2, n: 658.4, w: 0.8, d: 0.5, h: 1.45, up: 0, deg: 98, color: '#3f5f94' }];
  for (const w of P.walls) { const { map } = w, note = map.note || '';
    if (/Low cream wall/.test(note)) Object.assign(w, { mat: 'plaster', color: map.height_m > 0.5 ? '#d3cbb8' : '#b8ac97' });
    else if (/White wall whose top rises/.test(note)) w.h = 1.5; // the waves are drawn in build.js
    else if (/White garden wall with pilasters/.test(note)) w.h = 2.75;
    else if (/Wall of the flats/.test(note)) w.piers = undefined; }
  P.drawnTrees = []; /* palms that build.js draws; still records */ const keep = []; for (const t of P.trees) { const note = t.map.note || '', H = t.map.height_m;
    if (/Golden cane/.test(note)) { HEDGE.push([t.e, t.n, H]); P.drawnTrees.push(t); continue; } keep.push(t); const lean = [((Math.abs(t.e * 7) % 10) - 5) * 0.16, 0.4];
    if (/^Mango/.test(note)) Object.assign(t, { plant: 'mango', H }); else if (/^Mast tree/.test(note)) Object.assign(t, { plant: 'mast', H }, /clipped/.test(note) ? { W: 0.85, low: 0.36, tone: 1.45, blunt: 1.2 } : {}); else if (/Indian almond/.test(note)) Object.assign(t, { shape: ALMOND, s2: H / 5.9 }); else if (t.kind === 'rain') Object.assign(t, { plant: 'rain', H, W: 7, lean: [2.4, 1.1], fork: 0.52, slim: 1.15 });
    else if (/[Aa]reca/.test(note)) Object.assign(t, { palm: 'areca', H, lean: [lean[0] * 0.3, 0.1] }); else if (t.kind === 'palm') Object.assign(t, { palm: 'coconut', H, lean });
    else if (t.kind === 'fine') Object.assign(t, { shape: LAYERS, s2: H / 5.9 }); else if (/[Dd]ense|dark crown/.test(note)) Object.assign(t, { shape: DENSE, s2: H / 5.9 }); else if (/Frangipani/.test(note)) Object.assign(t, { shape: SLIM, s2: H / 5.9 }); else if (/Bougainvillea/.test(note)) Object.assign(t, { shape: CLIMB, s2: H / 5.9 }); else Object.assign(t, { shape: LOOSE, s2: H / 5.9 }); }
  P.trees = keep;
  // dark strip of asphalt along the east side at the bend, darker slabs, dirt at the west kerb, wet concrete at the long grate
  P.marks.push({ k: 'patch', pts: [[48.4, 572.2], [52.9, 575.6], [57.6, 578.9], [63.2, 582.9], [62.2, 584.4], [56.4, 580.4], [51.4, 577], [47, 573.6]], c: 'rgba(66,65,67,.5)' }, { k: 'patch', pts: [[103, 690], [106.6, 689.6], [107.3, 697.4], [103.8, 697.8]], c: 'rgba(84,83,82,.42)' }, { k: 'patch', pts: [[84.3, 617], [85.9, 616.6], [86.9, 619.6], [85.3, 620.2]], c: 'rgba(92,80,66,.5)' });
  P.marks.push({ k: 'silt', pts: [[84.6, 613.6], [86, 618], [87.4, 623.4], [88.7, 628.4]], w: 0.45, c: '120,106,86' }, { k: 'silt', pts: [[92.5, 645], [94, 655], [95.6, 667], [96.8, 680], [97.7, 690]], w: 0.4, c: '122,108,90' }, { k: 'silt', pts: [[92.6, 607], [94.6, 613.6]], w: 0.3, c: '120,106,88' });
  P.marks.push({ k: 'crack', pts: [[78.4, 596.4], [79.6, 595.4], [81, 594.9]], w: 0.09 }, { k: 'crack', pts: [[89.6, 636.4], [91.2, 634.6], [93.6, 633.9]], w: 0.07 }, { k: 'crack', pts: [[98.9, 672], [100.8, 673.4]], w: 0.06 }, { k: 'stain', pts: [[100.5, 656], [101.8, 664]], w: 0.8 });
  // slanting courses of red blocks between the grey ones on the paved forecourt (BD 318)
  { const A = [57.2, 594.6], u = [0.846, 0.534], v = [-0.534, 0.846]; for (let i = 0; i < 26; i++) { const s = i * 0.62 - 1.2, pts = []; for (let t = 0; t <= 8.4; t += 0.6) { const e = A[0] + u[0] * (s + t * 0.62) + v[0] * t * 0.72, n = A[1] + u[1] * (s + t * 0.62) + v[1] * t * 0.72, front = (n - 596.2) - (e - 58.6) * 1.6; if (front > -0.4 && e < 63.2) break; if (e > 70 || n > 604.6) break; pts.push([e, n]); } if (pts.length > 1) P.marks.push({ k: 'paint', pts, w: 0.24, a: 1, c: i % 2 ? 'rgba(160,76,58,.55)' : 'rgba(96,94,92,.4)' }); } }
  // grey bands across the red blocks, red tactile tiles along the west kerb with a dark tile here and there
  for (const id of ['lcpai-4', 'lcpai-5']) for (const sd of ['l', 'r']) { const R = roads[id], f = R.foot[sd]; if (!f) continue; const pts = R.pts.map((p) => [p[0], p[1]]), s = sd === 'l' ? 1 : -1, w = sd === 'l' ? R.left : R.right, A = run(side(pts, s * (w + 0.2)), 2.9, 0), far = (n) => (sd === 'l' ? (n < 588 ? 3.9 : n < 600 ? 2.8 : n < 640 ? 1.7 : n < 668 ? 3 : 1.7) : n < 606 ? 2.8 : n < 630 ? 2.1 : 2.6);
    for (const [[e, n]] of A) { if ((sd === 'l' && n > 629 && n < 642.4) || (sd === 'r' && n > 627 && n < 634)) continue; const [dx, dy] = alongRoad(e, n), L = Math.hypot(dx, dy), q = far(n); JOINTS.push([[e, n], [e - dy / L * q * s, n + dx / L * q * s], 0.34, '#8f8377']); }
    if (sd === 'l') { const T = run(side(pts, w + 0.37), 0.62, 0); T.forEach(([a, b], i) => { const n = a[1]; if ((n > 599.4 && n < 616.4) || (n > 621 && n < 650.6) || (id === 'lcpai-4' && n < 583.4) || (n > 696.2 && n < 700.6) || i % 9 === 4) return; JOINTS.push([a, b, 0.38, i % 9 > 7 ? '#484b51' : '#9d5a4e']); }); } }
  for (const [id, sd, a, b] of [['lcpai-4', 'r', 577, 584.5], ['lcpai-4', 'r', 600, 607.5], ['lcpai-4', 'l', 617.5, 627.6], ['lcpai-5', 'r', 652.5, 667]]) { const R = roads[id], q = sd === 'l' ? R.left : R.right; PAINTED.push(run(side(R.pts.map((p) => [p[0], p[1]]), (sd === 'l' ? 1 : -1) * (q + 0.08)), 0.5, 0).map(([p]) => p).filter((p) => p[1] > a && p[1] < b)); }
  { const a = run(side(CORNERS[0].a, 0.42), 0.62, 0); a.forEach(([p, q], i) => { if (i > 5 && i < 15) JOINTS.push([p, q, 0.38, i % 5 === 2 ? '#484b51' : '#9d5a4e']); if (i % 4 === 1) JOINTS.push([p, [p[0] - 2.5, p[1] + 2.7], 0.34, '#8f8377']); }); } // before the black gate (AW 315)
  // plants: where they grow was seen, how each one stands is made up
  const odd = (i, q) => ((i * q + 3) % 23) / 23; let i = 0; const S = (e, n, r, kind, tone = 1) => { i++; P.shrubs.push({ e, n, r, kind, tone: tone * (0.92 + 0.2 * odd(i, 13)), N: 32 }); };
  for (const [e, n, r, kind, tone] of [[46.4, 590.4, 0.9, 'broad'], [48.4, 591, 0.8, 'fine'], [50.4, 591.8, 0.8, 'broad'], [51.6, 593, 1, 'fine'], [55.8, 594.2, 1, 'broad'], [54.8, 595.8, 0.9, 'vine'], [42.6, 587.4, 0.7, 'fine'], [44.6, 588.6, 0.7, 'vine'], // garden of the red house
    [69, 601.6, 1, 'broad'], [70, 600.9, 0.7, 'vine'], [71.6, 601.6, 0.7, 'broad'], [72.6, 602.2, 0.6, 'vine'], [58.7, 593.2, 0.35, 'fine'], [77.7, 610.9, 0.5, 'vine'], [86.4, 632.3, 0.45, 'broad'], [87.3, 641.6, 0.6, 'broad'], [85.4, 640.4, 0.6, 'vine'], // white house, corner
    [57.6, 573.2, 1, 'broad', 0.8], [60.4, 574.6, 1.1, 'vine', 0.8], [66.2, 579.4, 0.8, 'broad', 0.9], [73.6, 581.6, 0.8, 'fine'], [74.4, 583.2, 0.7, 'broad'], [71, 581, 0.7, 'broad'], [75.2, 579.6, 0.8, 'vine'], // south-east gardens
    [82.6, 588.6, 1, 'broad', 0.7], [85, 590.6, 1.1, 'vine', 0.7], [87.4, 592.4, 1, 'broad', 0.7], [89.8, 595.4, 1.1, 'broad', 0.7], [91.6, 597.8, 1, 'vine', 0.75], [93.4, 600.4, 1.1, 'broad', 0.7], [94.6, 603.2, 1, 'fine', 0.75], [96, 598, 1.4, 'broad', 0.65], [93.4, 594.4, 1.4, 'broad', 0.65], [88.6, 588.6, 1.4, 'broad', 0.65], [84.4, 585.4, 1.3, 'broad', 0.7], // behind the wave-topped wall
    [105.8, 626.2, 0.6, 'broad'], [106.8, 625.4, 0.7, 'vine'], [107.8, 624.8, 0.8, 'broad'], [104.6, 627, 0.45, 'fine'], [104.3, 636.6, 0.5, 'fine'], [109.6, 622.6, 1.1, 'broad', 0.7], [112.6, 621.4, 1.3, 'broad', 0.7], [116, 620.2, 1.4, 'broad', 0.7], [120, 619, 1.4, 'vine', 0.7],
    [109, 679, 0.4, 'broad'], [110.8, 700.6, 0.5, 'vine'], [113.6, 701.6, 0.9, 'vine'], [114.4, 704, 1.1, 'broad'], [90.8, 688, 1, 'broad', 0.8], [90.2, 695, 1.1, 'vine'], [90.4, 691.4, 0.9, 'broad'], [90.2, 703.6, 0.8, 'vine']]) S(e, n, r, kind, tone);
  for (let q = 0; q < 26; q++) { i++; P.tufts.push({ e: 90.6 + 0.9 * odd(i, 7) + q * 0.09, n: 651 + q * 0.75, s: 0.07 + 0.09 * odd(i, 5) }); }
  for (let q = 0; q < 30; q++) { i++; P.tufts.push({ e: 86.4 - q * 0.62, n: 640.2 + q * 0.145 - 0.6 * odd(i, 7), s: 0.18 + 0.24 * odd(i, 5) }); }
  for (const [e, n] of [[104.6, 636.2], [104.4, 636.8], [104.8, 637.2], [103.8, 627.2], [104.4, 627.4], [80, 611.2], [80.2, 610.8], [96.2, 698], [97.4, 699.2], [97.9, 697.6]]) { i++; P.tufts.push({ e, n, s: 0.25 + 0.25 * odd(i, 5) }); }
  return P;
}
