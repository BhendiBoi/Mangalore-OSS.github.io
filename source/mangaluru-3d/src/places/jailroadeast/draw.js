// What the pictures of this end of Jail Road show and the form of place.json has no word for: painted lines, hoardings, pillars in the walls, shapes of the trees, plants in the bed by the church, and vehicles that stood at the kerb.
// Only for the picture; what counts stands in place.json and in src/data. Street View, May 2025, looked at 2026-12-26 and 2026-12-27.
import { toMetres } from '../../geo.js';
import { side, run } from '../jailroad/draw.js';
import RECORDS from '../../data/street/jailroadeast.json' with { type: 'json' };

/** Vehicles that stood there: [kind, e, n, compass, extras]. Each read from one position: ESTIMATED. They are only for the picture and are not counted; where they park is on record. */
const STANDING = [
  ['scooter', -70.6, 262.6, 200, { i: 3 }], ['hatch', -64.4, 268.8, 222, { color: '#3a3b3f' }], ['hatch', -56.7, 274.9, 135, { color: '#8a8580' }], ['hatch', -54.5, 278, 132, { color: '#9a1c26' }], ['ape', -53, 282, 160], ['scooter', -51.2, 283.2, 200, { i: 6 }],
  ['suv', -61, 289.1, 40, { color: '#eceded' }], ['sedan', -6.1, 339, 33, { color: '#eceded' }], ['van', 3.7, 359.6, 198, { color: '#dcae1c' }], ['suv', 5.5, 367.1, 197, { color: '#6a141b' }], ['suv', 1.9, 386.9, 17, { color: '#eceded' }],
  ['suv', -4.6, 401.6, 300, { color: '#27364f' }], ['scooter', 22.2, 411.9, 150, { i: 1 }], ['eauto', 36.2, 394.4, 205], ['auto', 38, 390.6, 195],
];
/** Hoardings on posts, left to right as one stands before them. Sizes from two positions, 0.3 m. What hangs there now belongs to companies: these pictures are made up. */
const HOARDINGS = [
  { a: [-22.7, 311], b: [-23.9, 304.3], h0: 2.65, h: 4.65, art: 'resort', at: 'the corner of the fork, north side' }, { a: [-30.6, 286.3], b: [-40.4, 286.9], h0: 2.15, h: 4.9, art: 'resort', at: 'the south side of the fork' }, { a: [17.8, 378.7], b: [11.1, 374.4], h0: 2.5, h: 4.6, art: 'jewel', at: 'the corner by the rain tree' },
];
/** Outlines of trees whose kind was not settled, for a tree 5.9 m high; own() in jyoti.trees.js makes them larger. STRAIGHT: the tall trees with large leaves before the garden. THIN: the light ones in the bed by the church. */
const STRAIGHT = { r: 0.1, fork: 2.7, leaf: 'broad', size: 0.62, density: 15, twigs: 8, tone: 1.3, bark: '#fff4e2', crown: [[0, 5, 0, 1.7, 1.3], [1.1, 4.2, 0.4, 1.4, 1.1], [-1.1, 4, -0.4, 1.4, 1.1], [0.2, 3.3, 0.7, 1.2, 0.8]] }, THIN = { r: 0.07, fork: 2.1, leaf: 'broad', size: 0.36, density: 6, twigs: 10, tone: 0.82, bark: '#fff4e2', crown: [[0, 5.1, 0, 1.3, 0.85], [1.25, 4.4, 0.4, 1.1, 0.75], [-1.25, 4.3, -0.4, 1.1, 0.75], [0.3, 4.5, 1.1, 1, 0.7], [-0.3, 4.1, -1.1, 1, 0.7]] };
/** AIRY: the trees with a light yellow-green crown at the corner of the fork (Y heading 120). */
const AIRY = { r: 0.08, fork: 1.9, leaf: 'fine', size: 0.6, density: 9, twigs: 10, tone: 1.2, bark: '#e8dcc8', crown: [[0, 5, 0, 1.5, 0.95], [1.2, 4.2, 0.4, 1.3, 0.9], [-1.2, 4, -0.4, 1.3, 0.9], [0.2, 3.3, 1, 1.1, 0.8], [-0.2, 3.2, -1, 1.1, 0.8]] };
/** Ground that was looked through tree by tree: no guessed trees of the city map here. [e, n, r] */
const CLEARED = [[-80, 245, 12], [-66, 258, 12], [-55, 270, 12], [-44, 278, 10], [-70, 293, 12], [-55, 310, 10], [-42, 325, 10], [-30, 340, 8], [-25, 283, 14], [-8, 282, 12], [-12, 310, 12], [0, 330, 12], [8, 350, 10], [14, 367, 10], [20, 380, 10], [-10, 370, 8], [-3, 388, 8], [2, 415, 10]];
/** The bed before the church, from the gate to the drive: line of its painted kerb and line of the wall behind. */
export const BED = { kerb: [[-12.2, 358.9], [-11.1, 359.6], [-8.6, 367.2], [-5.6, 378.7], [-2.1, 386.4], [-0.1, 392.9], [-0.6, 394]], wall: [[-12.3, 359.5], [-11.4, 362.6], [-9.2, 369.6], [-6.7, 378.8], [-3.8, 386.6], [-1.3, 394]] };
/** Pavements round the two corners of the side roads, where the strip beside a road does not reach. a: line of the kerb, b: line behind it, both the same way. */
export const CORNERS = [
  { a: [[-34.4, 323.5], [-31.4, 326.6], [-28.2, 330.8], [-25.4, 334.8], [-25, 336.6], [-25.4, 338.4]], b: [[-36.1, 324.9], [-33.2, 328.1], [-30, 332.2], [-28.4, 335], [-27.9, 337], [-27.6, 338.8]], h: 0.15 },
  { a: [[-14.5, 345.7], [-15.2, 344.5], [-16.2, 343.7], [-17.5, 343.3], [-18.7, 343.9], [-19.6, 345.4], [-20.6, 348.5], [-20.9, 351.5]], b: [[-17.6, 347.6], [-17.7, 347.5], [-17.8, 347.4], [-17.9, 347.4], [-18, 347.6], [-18.1, 347.9], [-18.3, 349], [-18.3, 351]], h: 0.15 },
  { a: [[-10, 300.9], [-16, 300.8], [-20.2, 300.8], [-22.3, 302.6], [-25.1, 305.2], [-26.4, 307.8], [-25.4, 310.6], [-23.2, 314.4], [-22, 317.6], [-20.87, 319.72]], b: [[-10, 303.4], [-15, 303.3], [-19.6, 303.2], [-21, 304], [-22.4, 306], [-22.9, 308.2], [-22.6, 311], [-21.2, 313.8], [-18.85, 317.95]], h: 0.15 },
  { a: [[9.6, 375.7], [11, 377.4], [13, 379.2], [15.6, 380.6], [19, 381.2], [22.5, 380.8], [27, 378.8], [32, 376]], b: [[11.7, 374.6], [12.6, 375.1], [14, 375.8], [16, 376.5], [18.8, 376.8], [21, 375.8], [25.2, 373.6], [30, 372.4]], h: 0.15 },
  { a: [[31.8, 399.8], [27.4, 405.3], [24.5, 410.4], [22.7, 413.2], [21.2, 417], [20.3, 421], [20.2, 424]], b: [[34.4, 401.4], [29.6, 404.8], [26.6, 411.8], [25, 415.4], [23.4, 418.4], [21.7, 421.2], [21.6, 424]], h: 0.12 },
  { a: [[-43.4, 289.6], [-37.5, 289.7], [-32, 291], [-25.7, 288.5], [-14.8, 287.1], [-7, 286.4]], b: [[-43.3, 286.4], [-38.7, 286.1], [-30.3, 285.7], [-21.1, 285.8], [-14, 284.8], [-7, 283.8]], h: 0.15 },
  { a: [[6.2, 402.7], [9.1, 409.2], [11.1, 416.6], [12.9, 423.6]], b: [[4.3, 403.7], [7.2, 409.9], [9.1, 417.2], [10.8, 423.9]], h: 0.15 },
];
const inside = (P, e, n) => { let c = false; P.forEach(([x, y], i) => { const [u, v] = P.at(i - 1); if ((y > n) !== (v > n) && e < (u - x) * (n - y) / (v - y) + x) c = !c; }); return c; };
/** The two planted traffic islands, at the fork and at the junction. People walk round them. */
export const ISLANDS = [[[-34.4, 302.6], [-36.7, 299.6], [-35.6, 298.7], [-33.8, 298.6], [-32.8, 299.6], [-32.7, 301.2], [-33.2, 302.4]], [[15.2, 388.6], [20.6, 388.2], [23.4, 392], [23.4, 396], [18.3, 396.4], [16.4, 394.8]]];
/** Jail Road narrows at its end: metres from its middle to the left and the right kerb, [metres north, left, right], from the north down. */
const NARROWS = [[424, 3.7, 3.7], [416.6, 5, 4.9], [409, 5.1, 5.6], [401, 5.75, 5.75]];
/** Painted lines: 2.95 m from line to line, dashes and gaps of about 1 m, a full line 0.3 m inside the kerb from the shrine on (W, X, Y, AB, AC). */
const LANE = 2.95, DASH = 1, WHITE = 'rgba(222,220,212,.7)', WORN = 'rgba(210,207,198,.45)', LINES = { 'jail-6': [LANE, -LANE], 'jail-7': [LANE], 'jail-8': [LANE, 0], 'jail-9': [LANE, 0, -LANE] };
const CROSS = [372.2, 379.4]; // no lane line on the raised crossing, by metres north

const HIDDEN = { width_m: 0.6, length_m: 0.8 }, SHAPE = (r) => (r.form === 'grate' ? 'grate' : r.lid === 'round' ? 'round' : 'plate');
/** Takes the place as fromMap() gives it and adds what is drawn on top. */
export function draw(P) {
  Object.assign(P, { computers: true /* closed on phones: they do not build it */, cleared: CLEARED, standing: STANDING, boards: [], marks: [], lids: [], bollards: [], cabinets: [], tufts: [], shrubs: [], pots: [], paves: CORNERS, islands: ISLANDS });
  const { src } = P.walls[0].map; P.hoardings = HOARDINGS.map(({ at, ...o }) => ({ ...o, basis: 'measured', map: { basis_position: 'measured', seen: 'yes', note: `Hoarding on steel posts at ${at}. What it advertises is left out.`, src } }));
  const line = P.roads.filter((R) => /^jail-\d+$/.test(R.id)).flatMap((R) => R.pts.slice(1).map((q, i) => [R.pts[i], q])), alongRoad = (e, n) => { let best = Infinity, dir = null; for (const [a, b] of line) { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (x * x + y * y))), d = Math.hypot(a[0] + x * t - e, a[1] + y * t - n); if (d < best) { best = d; dir = [x, y]; } } return dir; };
  for (const r of RECORDS) { if (r.state !== 'seen') continue; const [e, n] = toMetres(r.lon, r.lat);
    if (r.kind === 'drain') { const s = r.width_m ? r : HIDDEN; P.lids.push({ e, n, kind: SHAPE(r), w: s.width_m, l: s.length_m, dir: alongRoad(e, n) }); }
    if (r.item === 'bollard') P.bollards.push({ e, n, h: r.height_m, w: r.width_m }); if (r.item === 'cabinet') P.cabinets.push({ e, n, w: r.width_m, d: r.length_m, h: r.height_m, up: r.height_m < 0.8 ? 0.35 : 0, deg: r.height_m < 0.8 ? 108 : 130, color: '#b3b4ab' }); }
  { const T = P.poles.filter((q) => /transformer/.test(q.map.note || '')); P.transformers = [0].flatMap(() => [[T[0], P.poles[P.poles.indexOf(T[0]) + 1], 7.4], [T[1], P.poles[P.poles.indexOf(T[1]) + 1], 7.5]]).map(([a, b, H]) => ({ a: [a[0], a[1]], b: [b[0], b[1]], H, map: { basis_position: 'measured', seen: 'yes', note: 'On a shelf between two poles, about 3 m above the ground.', src: a.map.src } })); }
  for (const l of P.lamps) if (!l.double) Object.assign(l, { top: true, heads: [[0.2, 0, -0.1]] }); // the head sits on the post itself, without an arm
  for (const R of P.roads) for (const f of [R.foot.l, R.foot.r]) if (f) Object.assign(f, { look: 'chequer', block: 0.45 });
  { const R = P.roads.find((q) => q.id === 'jail-10'); R.widths = NARROWS; R.foot.l.own = true; } // its kerb and pavement are the last of CORNERS
  for (const a of P.areas) if (a.surface === 'worn') a.surface = 'soil'; // bare earth, not worn asphalt
  for (const z of P.zebras) Object.assign(z, { bar: 0.58, fresh: true });
  for (const p of P.poles) p.color = '#c2bbae';
  { const f = P.roads.find((R) => R.id === 'jail-9').foot.l; f.deep = [[0, 27, 3.9], [27, 34, 3.4], [34, 66, 3.1], [66, 200, 2.1]]; } // before the church gate, beside the bed, along the grey wall
  for (const w of P.walls) { const { cap, mat, h, map } = w, note = map.note || '';
    if (map.kind === 'fence') w.fence = '#22252a';
    else if (mat === 'laterite') { w.color = '#ecd3c1'; w.cap = '#a3978a'; if (/pillars/.test(note)) w.piers = { step: 3.4, w: 0.34, up: 0.1, color: '#9b7f6e', cap: '#a3978a' }; }
    else if (/red pillars/.test(note)) w.piers = { step: 3.05, w: 0.32, up: 0.04, color: '#a5472f' };
    else if (/foot of rough stone/.test(note)) Object.assign(w, { mat: 'algae', color: '#c4d2ff', cap: '#5f6062', piers: { step: 3.1, w: 0.3, up: 0.02, color: '#707174' } });
    else if (/white pillars/.test(note)) w.piers = { step: 2.5, w: 0.3, up: 1.15, color: '#efeee9' };
    else if (/planted bed/.test(note)) w.piers = { step: 3, w: 0.24, up: 1.1, color: '#8f9290' };
    else if (cap && h > 2) w.piers = { step: 3.7, w: 0.5, up: 0.05, color: '#e3d7b7' };
    else if (/grey concrete with posts/i.test(note)) Object.assign(w, { mat: 'algae', color: '#d3daf0', cap: '#6d6a65', piers: { step: 3, w: 0.28, up: 0.03, color: '#7c7973' } }); }
  for (const t of P.trees) { const note = t.map.note || '', H = t.map.height_m;
    if (/mast tree/i.test(note)) Object.assign(t, { plant: 'mast', H, W: /quite covered/.test(note) ? 2.6 : H > 14 ? 2.1 : 1.8 }); else if (t.kind === 'rain') Object.assign(t, { plant: 'rain', H, fine: 2.1 }, /leans over/.test(note) ? { lean: [-2.6, 1.6] } : {}); else if (/mango/i.test(note)) Object.assign(t, { plant: 'mango', H, ...(/dense dark crown/.test(note) ? { W: 7, fine: 1.9 } : {}) });
    else if (t.kind === 'palm') Object.assign(t, { palm: 'coconut', H, lean: [((Math.abs(t.e * 7) % 10) - 5) * 0.16, 0.4] }); else if (/Tall, straight|Leans over/.test(note)) Object.assign(t, { shape: STRAIGHT, s2: H / 5.9 }); else if (/Light crown/.test(note)) Object.assign(t, { shape: AIRY, s2: H / 5.9 }); else if (/Thin trunk/.test(note)) Object.assign(t, { shape: THIN, s2: H / 5.9 }); }
  // lane lines, and the line along the kerb
  const put = (q, o) => P.marks.push({ k: 'paint', pts: q, w: 0.11, a: 0.95, c: WHITE, ...o });
  for (const R of P.roads) { const pts = R.pts.map((p) => [p[0], p[1]]); for (const d of LINES[R.id] || []) for (const q of run(side(pts, d), DASH, DASH)) if (!(R.id === 'jail-9' && ((q[1][1] > CROSS[0] && q[0][1] < CROSS[1]) || q[0][1] > 392))) put(q, R.id === 'jail-7' ? { a: 0.6, c: WORN } : {});
    if (R.id === 'jail-9') for (const d of [R.left - 0.3, 0.3 - R.right]) for (const [a, b] of d > 0 ? [[346, CROSS[0]], [CROSS[1], 393]] : [[330, CROSS[0]]]) { const q = run(side(pts, d), 0.5, 0).map(([p]) => p).filter(([, n]) => n > a && n < b); if (q.length > 1) put(q, { w: 0.13, a: 1 }); } }
  { const K = NARROWS.map(([n]) => n), R = P.roads.find((q) => q.id === 'jail-10'), q = []; for (let s = 0.2; s < R.pts.length - 1; s += 0.1) { const i = Math.floor(s), t = s - i, [a, b] = [R.pts[i], R.pts[i + 1]], n = a[1] + (b[1] - a[1]) * t, L = Math.hypot(b[0] - a[0], b[1] - a[1]), j = Math.max(1, K.findIndex((x) => x <= n)), [u, v] = [NARROWS[j - 1], NARROWS[j]], w = v[1] + (u[1] - v[1]) * (n - v[0]) / (u[0] - v[0]) - 0.45; q.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / L * w, n + (b[0] - a[0]) / L * w]); } put(q, { w: 0.13, a: 1 }); } // on along the grey wall (AG, heading 5)
  P.marks.unshift({ k: 'patch', pts: [[-2.4, 374.6], [8.5, 370.9], [10.2, 375.8], [-0.7, 379.5]], c: 'rgba(46,44,45,.62)' }); // the dark asphalt of the raised crossing
  for (const q of run([[-29, 324.2], [-20.9, 333], [-14.3, 341.6]], DASH, DASH)) put(q); // across the mouth of the side road
  put([[-14.8, 344.9], [-15.9, 343.5], [-17.6, 342.9], [-19.1, 343.5], [-20, 345.2]], { w: 0.13, a: 1 });
  // earth that washes on to the concrete at the fork and along the kerbs (W, Y)
  P.marks.push({ k: 'silt', pts: [[-48.2, 303.9], [-43, 310.3], [-35.6, 319.1]], w: 0.3, c: '120,104,88' }, { k: 'silt', pts: [[-19.4, 320.6], [-14.6, 326.2], [-10.8, 331]], w: 0.3, c: '120,106,90' }, { k: 'silt', pts: [[-55.4, 295.6], [-52.4, 298.6], [-50, 301.8]], w: 0.8, c: '142,104,76' }, { k: 'stain', pts: [[-7.4, 361.6], [-4.8, 362.4]], w: 0.5 });
  // grass behind the inner kerb and on the island at the fork, plants in the bed by the church: where they grow was seen, how each one stands is made up
  const odd = (i, q) => ((i * q + 3) % 23) / 23, W = P.walls.find((w) => /goes on along the side road/.test(w.map.note || '')).pts.slice(1, 6);
  let i = 0; for (const [a, b] of run(side(W, -1.15), 0.42, 0)) { i++; P.tufts.push({ e: a[0] + (odd(i, 7) - 0.5) * 1.5, n: a[1] + (odd(i, 11) - 0.5) * 1.5, s: 0.26 + 0.3 * odd(i, 5) }); if (i % 2) P.tufts.push({ e: b[0] + (odd(i, 13) - 0.5) * 1.6, n: b[1] + (odd(i, 9) - 0.5) * 1.6, s: 0.2 + 0.2 * odd(i, 3) }); }
  { const B = P.walls.find((w) => /goes on along the side road/.test(w.map.note || '')).pts.slice(3); for (const [d, step, big] of [[1.7, 0.8, 0], [3.1, 1, 0.7]]) for (const [a] of run(side(B, d), step, 0)) { i++; P.shrubs.push({ e: a[0] + odd(i, 7) - 0.5, n: a[1] + odd(i, 11) - 0.5, r: 1.15 + big + 0.75 * odd(i, 5), kind: ['broad', 'vine', 'fine', 'broad', 'vine'][(i * 3) % 5], tone: 0.85 + 0.4 * odd(i, 13), N: 40 }); } }
  // thick green behind the garden wall: that it is there was seen, each bush is made up
  for (const [d, step] of [[-1.6, 1.3], [-4.2, 1.9], [-7.5, 2.4]]) for (const [a] of run(side([[-72, 250.5], [-66.5, 256.5], [-61.1, 268.4], [-55.6, 274.5], [-50, 281]], d), step, 0)) { i++; P.shrubs.push({ e: a[0] + 1.6 * (odd(i, 7) - 0.5), n: a[1] + 1.6 * (odd(i, 11) - 0.5), r: 1.2 + 1.1 * odd(i, 5) - d * 0.06, kind: ['broad', 'fine', 'broad', 'vine', 'broad'][(i * 3) % 5], tone: 0.75 + 0.35 * odd(i, 13), N: 38 }); }
  for (let q = 0; q < 34; q++) { const u = odd(q, 7), v = odd(q, 5); const e = -36 + 3 * u, n = 299.3 + 0.4 * (1 - u) + 2.2 * v; if (inside(ISLANDS[0], e + (e + 34.4) * 0.3, n + (n - 300.4) * 0.3)) P.tufts.push({ e, n, s: 0.24 + 0.2 * odd(q, 11) }); }
  for (let q = 0; q < 9; q++) P.shrubs.push({ e: -79.4 - 0.55 * q + 0.6 * odd(q, 7), n: 246.9 - 0.36 * q - 1.6 * odd(q, 5), r: 1.1 + 0.9 * odd(q, 11), kind: ['broad', 'fine', 'broad'][q % 3], tone: 0.8 + 0.3 * odd(q, 13), N: 40 }); // bushes beside the gate of the bungalow (Q heading 135)
  { const K = run(BED.kerb.slice(1, 6), 0.55, 0), at = (p) => { let best = 1e9, o = null; for (let j = 1; j < BED.wall.length; j++) { const [a, b] = [BED.wall[j - 1], BED.wall[j]], x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y))), z = [a[0] + x * t, a[1] + y * t], d = Math.hypot(z[0] - p[0], z[1] - p[1]); if (d < best) { best = d; o = z; } } return o; };
    for (const [j, [a]] of K.entries()) { const b = at(a), t = 0.35 + 0.35 * odd(j, 9); P.shrubs.push({ e: a[0] + (b[0] - a[0]) * t, n: a[1] + (b[1] - a[1]) * t, r: 0.5 + 0.45 * odd(j, 5), kind: ['flower', 'broad', 'fine', 'broad', 'flower'][(j * 3) % 5], tone: 0.95 + 0.35 * odd(j, 13), N: 26 }); } }
  return P;
}
