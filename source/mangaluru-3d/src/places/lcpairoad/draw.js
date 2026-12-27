// What the pictures of L C Pai Road show and the form of place.json has no word for: the dark speed table, bands in the footpath, pillars in the walls, shapes of the trees, plants in the beds, and vehicles that stood at the kerb.
// Only for the picture; what counts stands in place.json and in src/data. Street View, May 2025, looked at 2026-12-27.
import { toMetres } from '../../geo.js';
import { side, run } from '../jailroad/draw.js';
import RECORDS from '../../data/street/lcpairoad.json' with { type: 'json' };

/** Vehicles that stood there: [kind, e, n, compass, extras]. Each read from one position: ESTIMATED. They are only for the picture and are not counted; where they park is on record. */
const STANDING = [
  ['bike', 21.7, 439.6, 20, { i: 4 }], ['bike', 21.4, 437.2, 25, { i: 1 }], ['scooter', 23.1, 448, 8, { i: 0 }], ['scooter', 23.2, 453.3, 10, { i: 2 }], ['scooter', 22.7, 457.6, 40, { i: 7 }], ['ace', 21.2, 464.8, 184, { color: '#e4e6e6' }],
  ['hatch', 9.4, 463.2, 268, { color: '#46554f' }], ['suv', 9.3, 468.2, 262, { color: '#eceded' }], ['suv', 10.4, 492.6, 268, { color: '#a81f24' }], ['hatch', 9.8, 479.4, 266, { color: '#c9cccd' }], ['suv', 11, 500.6, 268, { color: '#4a4f45' }],
  ['bike', 15.9, 519.1, 190, { i: 5 }], ['van', 12.9, 522.8, 6, { color: '#a9adb0' }], ['scooter', 19.5, 542.7, 250, { i: 6 }], ['bike', 20, 543.7, 245, { i: 3 }], ['bike', 20.9, 552.2, 300, { i: 8 }],
  ['hatch', 21.5, 561.6, 292, { color: '#eceeee' }], ['hatch', 23.7, 564, 296, { color: '#b3241f' }], ['suv', 12.9, 563.2, 112, { color: '#d9dcdd' }], ['tall', 13.7, 566, 112, { color: '#dfe2e2' }], ['tall', 14.7, 568.8, 112, { color: '#d3d6d8' }], ['scooter', 36.3, 531.3, 200, { i: 2 }],
];
/** Outlines of trees whose kind was not settled, for a tree 5.9 m high. LAYERS: fine leaves on flat branches before the tower (AS 95). DENSE: the dark tree in the ruin (AK 95). LOOSE: light crowns. */
const LAYERS = { r: 0.1, fork: 2, leaf: 'fine', size: 0.46, density: 26, twigs: 11, tone: 0.92, bark: '#cdb9a2', crown: [[0, 5.2, 0, 1.7, 0.6], [1.6, 4.5, 0.5, 1.5, 0.42], [-1.7, 4.2, -0.5, 1.6, 0.42], [0.4, 3.7, 1.6, 1.5, 0.4], [-0.5, 3.5, -1.7, 1.5, 0.4], [2.5, 3.6, -0.7, 1.1, 0.35], [-2.6, 3.4, 0.8, 1.1, 0.35]] };
const DENSE = { r: 0.12, fork: 1.5, leaf: 'broad', size: 0.4, density: 21, twigs: 8, tone: 0.8, bark: '#b8a58f', crown: [[0, 4.9, 0, 1.3, 1], [0.9, 3.9, 0.9, 1.35, 1.1], [-0.6, 3.8, -1.1, 1.3, 1.1], [0.3, 2.9, 1.5, 1.2, 0.9], [-0.5, 2.7, -0.2, 1.3, 1], [-1.1, 3.2, 0.6, 1.1, 0.9]] };
const LOOSE = { r: 0.08, fork: 2, leaf: 'broad', size: 0.42, density: 14, twigs: 10, tone: 1.12, bark: '#d8c7b0', crown: [[0, 5, 0, 1.4, 0.9], [1.2, 4.2, 0.4, 1.3, 0.9], [-1.2, 4, -0.4, 1.3, 0.9], [0.2, 3.3, 1, 1.1, 0.8], [-0.2, 3.1, -1, 1.1, 0.8]] };
/** Ground that was looked through tree by tree: no guessed trees of the city map here. [e, n, r] */
const CLEARED = [[2, 432, 14], [28, 446, 10], [4, 455, 14], [30, 462, 9], [4, 480, 14], [30, 484, 10], [5, 500, 14], [36, 508, 14], [4, 524, 14], [40, 528, 16], [10, 545, 14], [52, 545, 14], [8, 564, 16], [30, 560, 14], [48, 566, 14], [24, 578, 12]];
/** Joints and bands across the footpaths, filled by draw() and drawn in build.js: [from, to, width, colour]. */
export const JOINTS = [];
/** Pavements that the strip beside a road does not reach. a: line of the kerb, b: line behind it, both the same way. */
export const CORNERS = [
  { a: [[20.3, 424], [20.7, 430.2]], b: [[21.6, 424], [23.1, 430.2]], h: 0.14 }, // on from the corner of Jail Road
  { a: [[27.48, 533.4], [27.55, 534], [28.4, 540], [28.8, 541.7], [29.2, 543.1], [29.9, 544.3], [31.3, 544.8], [35.2, 544.1]], b: [[29.4, 533.4], [29.4, 534], [29.4, 539], [29.9, 541.3], [30.3, 542.4], [30.9, 543.1], [31.6, 543.4], [35.1, 543]], h: 0.15 },
  { a: [[36.7, 560.2], [39.4, 563], [44.6, 568.3], [48.4, 571.9], [52.8, 574.5]], b: [[36.95, 560.1], [40.9, 563.1], [46.3, 568], [50.3, 570.9], [54.6, 572.4]], h: 0.15 },
];
/** Beds with plants. BED: lawn and clipped shrubs before the tower (AS 95, AU 115). STRIP: before the shops of the mall (AL 275). */
export const BED = [[28.3, 521.3], [30.2, 520.7], [31.3, 527.2], [30.6, 531.4], [33.2, 532], [34.4, 537], [36.5, 541], [38.6, 542.4], [35.1, 543], [31.6, 543.4], [30.9, 543.1], [30.3, 542.4], [29.9, 541.3], [29.4, 539], [29.45, 534], [29.5, 528]];
export const STRIP = { a: [[6.65, 447.4], [6.95, 455.2], [7.25, 464]], b: [[5.75, 447.4], [6.05, 455.2], [6.3, 464]] };

const HIDDEN = { width_m: 0.6, length_m: 0.8 }, SHAPE = (r) => (r.form === 'grate' ? 'grate' : r.lid === 'round' ? 'round' : 'plate');
/** Takes the place as fromMap() gives it and adds what is drawn on top. */
export function draw(P) {
  Object.assign(P, { computers: true /* closed on phones: they do not build it */, seed: 7610 /* a dice of its own, so that no parked vehicle elsewhere moves */, cleared: CLEARED, standing: STANDING, boards: [], marks: [], lids: [], bollards: [], cabinets: [], tufts: [], shrubs: [], pots: [], paves: CORNERS, islands: [BED] });
  const roads = Object.fromEntries(P.roads.map((R) => [R.id, R])), line = P.roads.filter((R) => /^lcpai-\d$/.test(R.id)).flatMap((R) => R.pts.slice(1).map((q, i) => [R.pts[i], q])), alongRoad = (e, n) => { let best = Infinity, dir = null; for (const [a, b] of line) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (x * x + y * y))), d = Math.hypot(a[0] + x * t - e, a[1] + y * t - n); if (d < best) { best = d; dir = [x, y]; } } return dir; };
  for (const r of RECORDS) { if (r.state !== 'seen' || r.kind !== 'drain' || r.form === 'covered') continue; const [e, n] = toMetres(r.lon, r.lat), s = r.width_m ? r : HIDDEN; P.lids.push({ e, n, kind: SHAPE(r), w: s.width_m, l: s.length_m || s.width_m, dir: alongRoad(e, n) }); }
  for (const l of P.lamps) if (/floodlight|LED head/.test(l.map.note || '')) Object.assign(l, { top: true, heads: [[0.2, 0, -0.1]] }); // the head sits on the post itself
  for (const id of ['lcpai-1', 'lcpai-2']) { const { l, r } = roads[id].foot; Object.assign(r, { painted: true, block: 0.45, look: 'paver', tint: '#b88e80' }); Object.assign(l, { painted: false, h: 0.1 }); }
  roads['lcpai-2'].foot.r.deep = [[0, 16, 2.4], [16, 30, 1.8], [30, 41, 1.4], [41, 200, 1.9]]; // it narrows along the long house
  for (const a of P.areas) if (a.surface === 'worn') a.surface = 'soil';
  for (const p of P.poles) p.color = '#c2bbae';
  for (const w of P.walls) { const { map } = w, note = map.note || '';
    if (map.kind === 'fence') w.fence = '#22252a';
    else if (/Grey with cream pillars/.test(note)) w.piers = { step: 3.5, w: 0.5, up: 0.05, color: '#e3d7b7' };
    else if (/turns in to the gate/.test(note)) w.piers = { step: 4, w: 0.5, up: 0.1, color: '#e6dcc0', cap: '#ded2b2' };
    else if (/Old rough wall/.test(note)) Object.assign(w, { mat: 'plaster', color: '#aeaa98', cap: '#8f8b7c' });
    else if (/Grey mossy wall/.test(note)) Object.assign(w, { mat: 'plaster', color: '#b3afa4', cap: '#8a857a' });
    else if (/Low mossy wall/.test(note)) Object.assign(w, { mat: 'plaster', color: '#cdc8a4' });
    else if (/south side of the car yard/.test(note)) w.piers = { step: 3, w: 0.2, up: 0.02, color: '#cfd4d6' }; }
  for (const t of P.trees) { const note = t.map.note || '', H = t.map.height_m;
    if (/mango/i.test(note)) Object.assign(t, { plant: 'mango', H }); else if (t.kind === 'palm') Object.assign(t, { palm: 'coconut', H, lean: [((Math.abs(t.e * 7) % 10) - 5) * 0.16, 0.4] });
    else if (t.kind === 'fine') Object.assign(t, { shape: LAYERS, s2: H / 5.9 }); else if (/grown out of the ruin|dark crown/.test(note)) Object.assign(t, { shape: DENSE, s2: H / 5.9 }); else Object.assign(t, { shape: LOOSE, s2: H / 5.9 }); }
  // the dark speed table with its worn white marks at both kerbs, the dark patch round the lid at the bend, broken concrete
  const T = [[17.45, 524.7], [26.35, 523.6], [26.95, 528], [18.1, 529.1]];
  P.marks.push({ k: 'patch', pts: T, c: 'rgba(48,47,49,.74)' }, { k: 'patch', pts: [[33.7, 558.2], [34.9, 560], [36.4, 562.4], [38.7, 565.8], [42.4, 570], [41.2, 571.1], [36.8, 566.6], [33.4, 561.4], [31.9, 559]], c: 'rgba(56,55,57,.66)' }, { k: 'patch', pts: [[26.1, 554.2], [27.9, 553.9], [28.2, 555.9], [26.4, 556.2]], c: 'rgba(140,136,128,.5)' }, { k: 'crack', pts: [[27.6, 556.2], [28.2, 555.2], [28.9, 554.4]], w: 0.1 }, { k: 'crack', pts: [[29, 554.3], [28.4, 552.6]], w: 0.07 });
  for (const [a, b, u] of [[T[0], T[3], [1, -0.12]], [T[1], T[2], [-1, 0.12]]]) for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4, e = a[0] + (b[0] - a[0]) * t, n = a[1] + (b[1] - a[1]) * t; P.marks.push({ k: 'paint', pts: [[e + u[0] * 0.25, n + u[1] * 0.25], [e + u[0] * 1.7, n + u[1] * 1.7]], w: 0.34, a: 0.25, c: 'rgba(206,204,196,.4)' }); }
  { P.zebras = []; /* the paint of a zebra is drawn fresh; here faded traces */ const [a, b] = [[43.2, 544.8], [44.6, 551]]; for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 7, e = a[0] + (b[0] - a[0]) * t, n = a[1] + (b[1] - a[1]) * t; P.marks.push({ k: 'paint', pts: [[e - 1.2, n + 0.3], [e + 1.2, n - 0.3]], w: 0.45, a: 0.3, c: 'rgba(206,203,194,.42)' }); } }
  // red bands in a zigzag between the grey blocks of the forecourt (AL, AN, AO 275)
  for (let n = 444.6, q = 0; n < 508.4; n += 0.95, q++) { const t = (n - 446) / 62, e1 = 10.8 + 4.1 * t, e0 = n < 464 ? 7.2 : 7.4 + 1.3 * t, pts = []; for (let e = e0, u = 0; e < e1 + 0.01; e += 0.42, u++) pts.push([e, n + (u % 2 ? 0.16 : -0.16)]); P.marks.push({ k: 'paint', pts, w: 0.5, a: 1, c: 'rgba(150,72,54,.42)' }); }
  // orange lines of the parking bays, square to the road, about 2.6 m apart (AL, AN, AO 275)
  for (let n = 449.6; n < 508; n += 2.65) { if (n > 480.4 && n < 486) continue; const t = (n - 446) / 62, e1 = 10.6 + 4.1 * t, e0 = n < 464 ? 7.3 + 0.2 * t : 7.6 + 1.2 * t; P.marks.push({ k: 'paint', pts: [[e0, n + 0.2], [e1, n - 0.2]], w: 0.12, a: 0.85, c: 'rgba(196,128,52,.75)' }); }
  // joints between the old slabs of the west strip; grey bands across the red blocks in the east
  for (const id of ['lcpai-1', 'lcpai-2']) { const R = roads[id], pts = R.pts.map((p) => [p[0], p[1]]), O = run(side(pts, R.left + 0.18), 1.25, 0), I = run(side(pts, R.left + R.foot.l.w), 1.25, 0), k = Math.min(O.length, I.length); for (let i = 0; i < k; i++) if (O[i][0][1] > 441.8 && O[i][0][1] < 534) JOINTS.push([O[i][0], I[i][0], 0.04, '#827a6e']); const A = run(side(pts, -(R.right + 0.2)), 3.2, 0), B = run(side(pts, -(R.right + 1.75)), 3.2, 0); for (let i = 0; i < Math.min(A.length, B.length); i++) if (A[i][0][1] > 432 && A[i][0][1] < 533) JOINTS.push([A[i][0], B[i][0], 0.36, '#8f8377']); }
  P.marks.push({ k: 'silt', pts: [[11.8, 430.4], [11.7, 436], [11.9, 441]], w: 0.6, c: '116,96,74' }, { k: 'silt', pts: [[16.3, 516.8], [17.2, 527]], w: 0.25, c: '120,104,88' }, { k: 'stain', pts: [[24.5, 536], [25, 541]], w: 0.5 });
  // plants: where they grow was seen, how each one stands is made up
  const odd = (i, q) => ((i * q + 3) % 23) / 23; let i = 0;
  { const mid = STRIP.a.map((p, j) => [(p[0] + STRIP.b[j][0]) / 2, p[1]]); for (const [a] of run(mid, 0.42, 0)) { i++; P.tufts.push({ e: a[0] + 0.3 * (odd(i, 7) - 0.5), n: a[1], s: 0.42 + 0.16 * odd(i, 5) }); } }
  for (const [a] of run([[11.2, 430.8], [11.35, 436], [11.75, 440.8]], 0.5, 0)) { i++; P.tufts.push({ e: a[0] + 0.35 * odd(i, 7), n: a[1], s: 0.14 + 0.2 * odd(i, 5) }); }
  for (let q = 0; q < 46; q++) { i++; const n = 442.2 + 10 * odd(i, 7), e = 24.6 + 4.6 * odd(i, 5); if (q % 4 === 0) P.shrubs.push({ e, n, r: 0.5 + 0.7 * odd(i, 11), kind: ['vine', 'broad', 'fine'][q % 3], tone: 0.7 + 0.35 * odd(i, 13), N: 30 }); else P.tufts.push({ e, n, s: 0.2 + 0.4 * odd(i, 9) }); }
  for (const [e, n, r, kind] of [[33.4, 540.8, 0.75, 'fine'], [32.9, 538.2, 0.6, 'fine'], [34.4, 542.4, 0.6, 'broad'], [32.6, 536.4, 0.55, 'fine'], [31.4, 539.6, 0.45, 'broad'], [31, 535.6, 0.5, 'flower'], [30.6, 537.2, 0.4, 'broad'], [34.6, 539.2, 0.8, 'fine'], [31.8, 542.6, 0.4, 'flower'], [30.6, 523, 0.45, 'broad'], [30.8, 524.6, 0.4, 'fine'], [31, 526.1, 0.45, 'broad'], [30.4, 521.6, 0.55, 'broad'], [27.5, 573.4, 1, 'fine'], [23.7, 572.1, 0.8, 'broad'], [24.7, 572.5, 0.7, 'vine'], [35.4, 557.4, 0.7, 'vine'], [40.8, 556, 1.1, 'broad'], [38.8, 557.2, 0.8, 'fine'], [44.6, 555.4, 1.2, 'broad'], [48.3, 562.4, 1.2, 'flower'], [18.5, 552.4, 0.6, 'broad'], [13, 509.3, 0.7, 'broad'], [12, 509, 0.6, 'fine']]) P.shrubs.push({ e, n, r, kind, tone: 0.95 + 0.25 * odd(++i, 13), N: 32 });
  for (let q = 0; q < 90; q++) { i++; const t = odd(i, 7), v = odd(i, 11), n = 521.6 + 21 * ((q + v) / 90), e = 29.7 + (n > 532 ? Math.min(4.4, (n - 531) * 0.7) : 1.1) * t; P.tufts.push({ e, n, s: 0.12 + 0.14 * odd(i, 5) }); }
  return P;
}
