// The house of the water metro as numbers: a small wooden house in a flat glass house, a garden between the two, a garden on the roof. Nothing is drawn here, so scripts/check-water.mjs can test it.
// Station axes (site.js): x along the river, z out over the water; heights y count from the floor (DECK). A rectangle is [x0, x1, z0, z1].
// Heights: nothing stands higher than 8.80 m above the water (the owner's decision of 29 December 2026; the watchtower itself is estimated lower, see site.js), and the floor already lies 1.75 m above it. So the rooms are 3.0 and 2.5 m high, and the glass rail of the roof garden is the highest part.
import { DECK, GANG, PONTOON, slopeAt, toWorld } from './site.js';

// ---- lines, areas and outlines
/** A smooth line through points, a point about every 12 cm. */
function curve(P, step = 0.12) { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step); for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(P[P.length - 1]); return o; }
/** Distance of a point from a line. */
const off = (L, x, z) => { let m = 1e9; for (let i = 1; i < L.length; i++) { const [ax, az] = L[i - 1], bx = L[i][0] - ax, bz = L[i][1] - az, t = Math.max(0, Math.min(1, ((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz))); m = Math.min(m, Math.hypot(x - ax - bx * t, z - az - bz * t)); } return m; };
/** The smaller of two depths, with the corner between them rounded. */
const round = (a, b, r) => { const u = Math.max(r - a, 0), v = Math.max(r - b, 0); return Math.max(r, Math.min(a, b)) - Math.hypot(u, v); };
const area = (L) => L.reduce((s, p, i) => { const q = L[(i + 1) % L.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2, within = (L, x, z) => { let on = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if ((L[i][1] > z) !== (L[j][1] > z) && x < (L[j][0] - L[i][0]) * (z - L[i][1]) / (L[j][1] - L[i][1]) + L[i][0]) on = !on; return on; };
/** Closed lines along which f is `at`, over a rectangle, on a grid of step g. */
export function outlines(f, [x0, x1, z0, z1], g, at) {
  const W = Math.round((x1 - x0) / g), D = Math.round((z1 - z0) / g), v = (i, j) => (i < 0 || j < 0 || i > W || j > D ? -1 : f(x0 + i * g, z0 + j * g) - at), F = []; for (let j = 0; j <= D; j++) for (let i = 0; i <= W; i++) F.push(v(i, j)); const q = (i, j) => F[j * (W + 1) + i];
  const cut = (i, j, k, l) => { const a = q(i, j), b = q(k, l), t = a / (a - b); return [x0 + (i + (k - i) * t) * g, z0 + (j + (l - j) * t) * g]; }, next = new Map(), spot = new Map(), id = (i, j, side) => (side ? 'v' : 'h') + i + ',' + j;
  for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], on = c.map(([a, b]) => q(a, b) > 0), E = [id(i, j, 0), id(i + 1, j, 1), id(i, j + 1, 0), id(i, j, 1)]; if (on.every((o) => o === on[0])) continue; const from = [], to = []; for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; if (on[k] !== on[l]) { spot.set(E[k], cut(...c[k], ...c[l])); (on[k] ? from : to).push(E[k]); } } from.forEach((e, k) => next.set(e, to[k])); }
  const L = []; while (next.size) { const [s] = next.keys(), o = []; let e = s; while (e && next.has(e)) { o.push(spot.get(e)); const n = next.get(e); next.delete(e); e = n; } L.push(o.filter((p, i) => { const r = o[(i + 1) % o.length]; return Math.hypot(p[0] - r[0], p[1] - r[1]) > 0.02; })); } return L;
}

export const HOUSE = { x0: 3, x1: 33, z0: -1.3, z1: 12, grid: 6, low: 3.0, slab: 0.22, high: 2.5, roof: 0.23 }, UP = HOUSE.low + HOUSE.slab, CEIL = UP + HOUSE.high, TOP = CEIL + HOUSE.roof, RAIL = 1.05, HIGHEST = TOP + RAIL;
/** The roof reaches out over the entrance, the head of the gangway and the balcony. */
export const ROOF = [0.5, 35.5, -4.3, 14.5], POSTS = [3, 9, 15, 21, 27, 33].flatMap((x) => [-1.05, 4.9, 11.75].map((z) => [x === 3 ? 3.2 : x === 33 ? 32.8 : x, z]));
/** The smaller house, and the stair that leans on it and leads up to its roof. sit: how much of the width is for sitting. */
export const BOX = [15, 26, 1.9, 7.9], STAIR = { x0: 12, x1: 15, z0: 3.9, z1: 9.6, n: 20, sit: 1.4 }, LANDING = [12, 15, 2.1, 3.9];
export const STAIR2 = { x0: 27.6, x1: 32.2, z0: -1.0, z1: 0.8, n: 17 }, LIFT = [26.3, 27.9, 2.0, 3.7], NET = [9.7, 12, 2.1, 4.5];
/** The three floors one can be on. The lift is entered from its side downstream, at x1. */
export const LEVELS = [0, UP, TOP];
/** Sunken round seat for eight; the opening over the tide; the long window in the roof; the opening over the stair to the roof. */
export const RING = { x: 31, z: 2.6, r: 1.6, deep: 0.42 }, TIDEPOOL = [29, 32.6, 7.6, 11.4], SKY = [5.2, 25, -0.7, 1.7], HATCH = [27.9, 32.2, -1.0, 0.8];
/** Where the walls of glass stand open: side, from, to. */
export const OPEN = [['land', 4.2, 7.4], ['river', 4.4, 9], ['river', 27, 33]];
/** Ways through the garden, middle lines, 2 m wide: the way from the entrance to the boat winds round the big tree and round the thicket, so that the river comes last; the second leads under the net to the path beside the small house. */
export const PATH = curve([[5.8, -2.2], [5.75, -0.9], [5.25, 0.7], [4.95, 2.4], [5.35, 4.1], [6.8, 5.5], [8.7, 6.2], [9.95, 7.3], [9.75, 8.8], [8.3, 9.95], [7.0, 11.0], [6.7, 12.4]]), BYWAY = curve([[9.3, 6.9], [10.15, 5.9], [10.5, 4.4], [10.75, 2.9], [11.5, 1.5], [13, 0.93], [15, 0.93]]), HALF = 1.0;
/** Stones to step on, straight through the thicket and over the pool of rain water, for those who like. */
export const STONES = [[5.3, 5.3], [5.1, 5.93], [5.48, 6.47], [5.25, 7.1], [5.63, 7.65], [5.45, 8.27], [5.92, 8.75], [6.28, 9.3], [6.6, 9.9]], POOL = { x: 5.3, z: 7.15, a: 1.5, b: 1.0, turn: 0.25 };
/** Where soil may lie; the ways are taken out of it. The first part stands on the bank, inside walls of laterite that go down to firm ground. */
const SOIL = [[3.12, 11.9, -1.17, 9.95], [12, 17.6, -1.17, -0.08], [19.9, 25.8, 0.98, 1.86], [26.15, 27.85, 3.78, 4.72]], FLOOR = [[10.9, 12, 2.0, 4.0]], EDGE = 0.17;
/** How deep a point lies in a bed, in metres; negative outside. Corners are round. */
export const soil = (x, z) => { let best = -9; for (const [x0, x1, z0, z1] of SOIL) { const r = 0.35, dx = Math.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, dz = Math.abs(z - (z0 + z1) / 2) - (z1 - z0) / 2 + r; best = Math.max(best, r - Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) - Math.min(Math.max(dx, dz), 0)); } for (const L of [PATH, BYWAY]) best = round(best, off(L, x, z) - HALF, 0.3); for (const [x0, x1, z0, z1] of FLOOR) best = Math.min(best, Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1)) - 0.02); return best; };
/** Outlines of the beds at a depth, closed, each a list of [x, z]. */
export const beds = (deep = 0) => outlines(soil, [2.9, 28, -1.4, 10.2], 0.08, deep).filter((L) => Math.abs(area(L)) > 0.45); export const BEDS = beds();
/** Is there soil under this point (or a wall round it)? */
export const inBed = (x, z, m = 0) => BEDS.some((L) => within(L, x, z)) && soil(x, z) > m;
export const TREE = { x: 8.35, z: 1.15, H: 5.35, r: 2.2 }; export { EDGE, off };
/** Upper floor and balcony. */
export const UPPER = [[15, 33, 1.9, 12], [26, 33, -1.3, 1.9], LANDING, [15, 35.5, 12, 14.5], [33, 35.5, -1.3, 12]];
/** The floor of stone indoors, the wooden floor under the eaves. */
export const GROUND = [3, 33, -1.34, 12], DECKS = [[0.6, 3, -1.34, 12], [0.6, GANG.x0, 12, 14.5]];
/** On the roof: the rail stands back from the edge; ways of wood between the beds; places to sit. */
export const ROOFRAIL = [1.8, 34.2, -3.0, 13.2], WAYS = [[3.2, 34.0, 2.7, 4.5], [32.2, 34.0, -1.0, 11.8], [3.2, 5.0, 4.5, 11.8], [5, 32.2, 10.0, 11.8], [5, 9.3, 7.0, 10], [14.9, 19.2, 7.0, 10], [24.6, 28.9, 7.0, 10], [16.1, 17.9, 4.5, 7.0], [28, 32.2, 0.9, 2.7]];

const inside = (R, x, z, m = 0) => x > R[0] - m && x < R[1] + m && z > R[2] - m && z < R[3] + m; export { inside };
/** What is left of rectangles when a hole is taken out. */
export const cut = (L, h) => L.flatMap((r) => { if (h[0] >= r[1] || h[1] <= r[0] || h[2] >= r[3] || h[3] <= r[2]) return [r]; const a = Math.max(r[2], h[2]), b = Math.min(r[3], h[3]); return [[r[0], r[1], r[2], a], [r[0], r[1], b, r[3]], [r[0], h[0], a, b], [h[1], r[1], a, b]].filter((q) => q[1] - q[0] > 1e-3 && q[3] - q[2] > 1e-3); });

// ---- furniture: places to be, each with its own size and view
export const TABLE = { x0: 20.9, x1: 25.5, z: 9.15, w: 0.85 }, SWINGS = [[17.0, 9.15], [19.1, 9.15]], NOOKS = [{ side: 'land', x0: 16.5, x1: 18.7 }, { side: 'river', x0: 16.0, x1: 18.0 }], BAR = [19.4, 25.0];
/** Light chairs: x, z, the way they face, floor. */
export const CHAIRS = [[32.1, 5.33, 0, 1, 0], [32.1, 6.77, 0, -1, 0], [16.1, 5.0, -1, 0.15], [16.1, 6.5, -1, -0.15], [16.0, 9.6, -1, 0.1], [16.0, 11.0, -1, -0.1], [22.28, 4.9, 1, 0], [23.72, 4.9, -1, 0], [23.0, 6.2, 0, -1], [30, 8.6, 0.3, 1], [31.5, 8.6, -0.3, 1], [24, 13.2, 0.2, 1], [25.5, 13.2, -0.2, 1]].map(([x, z, dx, dz, y = UP]) => ({ x, z, dx, dz, y }));
/** The hollow under the wide stair: a round opening in a wooden wall, behind it a deep bed to read in. r: radius of the opening, y its middle over the floor, z1 the back. */
export const CAVE = { x: 13.5, y: 1.4, r: 1.02, z0: 3.9, z1: 5.35 }, WHEELS = { x: 30.9, z: 6.35, dx: 0.15, dz: 1 };
// ---- play: places one can do something at. What happens there: play.js
/** Boards of channe mane on low tables; player 0 sits on the side (-dx, -dz). */
export const BOARDS = [{ x: 32.1, z: 6.05, dx: 0, dz: 1, y: 0 }, { x: 23.0, z: 4.9, dx: 1, dz: 0, y: UP }], LOW = 0.47;
/** The post in the mangroves on which the river climbs, and the ring one sets on it. The ring goes `reach` up and down round the middle of the river. */
export const POST = { x: 29.3, z: 10.5, r: 0.07, reach: 0.66 };
/** Where people stand in the garden and at the bar: x, z, the way they look. Leaves keep away from them, and a table does not crowd them. */
export const STANDS = { stone: [5.3, 5.3, 0.05, 1], roots: [TIDEPOOL[0] - 0.45, 8.5, 1, 0.1], bar: [20.15, 7.98, 0.05, -1] };
/** The chain that leads rain from the roof down into the pool. */
export const CHAIN = { x: 4.45, z: 7.25 };
/** How far out from the middle of the pool: 1 is its rim. */
export const pool = (x, z) => { const a = x - POOL.x, b = z - POOL.z, c = Math.cos(POOL.turn), s = Math.sin(POOL.turn), u = a * c + b * s, v = b * c - a * s; return Math.hypot(u / POOL.a, v / POOL.b) * (1 + 0.09 * Math.sin(3 * Math.atan2(v, u) + 1)); };
/** The line of light in the floor, from the entrance to the head of the gangway: it lies near the left edge of the winding way, so that nobody has to walk on it. */
export const LINE = (() => { const d = HALF - 0.22, L = []; for (let i = 1; i < PATH.length - 1; i++) { const [a, b] = PATH[i - 1], [c, e] = PATH[i + 1], l = Math.hypot(c - a, e - b), p = [PATH[i][0] + (e - b) / l * d, PATH[i][1] - (c - a) / l * d]; if (p[1] > -1.2 && p[1] < 11.3 && off(PATH, ...p) > d - 0.02) L.push(p); } const S = [...L.filter((_, i) => i % 6 === 0), [7.62, 11.9], [8.2, 12.42], [9.2, 12.52], [GANG.x0, 12.52]]; return curve(S, 0.08); })();
/** Thin solar cells beside the long window. */
export const CELLS = [11.9, 22.6, -2.85, -1.15];
/** The name of the place in letters that stand on the edge of the balcony and look at the river: text, left end, height of the letters. */
export const NAME = { z: 14.53, y: UP + 0.05, L: [['ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ', 15.6, 0.66], ['Sultan Bathery', 21.9, 0.52]] };
/** Low seats on the roof, in three groups: middle of each group. */
/** Upstairs in the middle: a long bench round a trough with plants, for sitting with the back to it on either side, and a woven mat with a low table. */
export const ISLAND = { x0: 17.7, x1: 20.5, z: 8.3, w: 1.36, trough: 0.42 }, MAT = { x: 26.4, z: 7.4, w: 3, d: 2.3 };
export const SKYSEATS = [[7.4, 8.4], [16.8, 8.4], [27.0, 8.4]];
/** The tall plants, one by one: kind, x, z, height, radius of the crown. The low ones between them are strewn by garden.js. Kinds: src/flora/. */
export const PLANTS = [['tree', TREE.x, TREE.z, TREE.H, TREE.r], ['banana', 7.35, 8.05, 3.1, 1.05], ['banana', 3.85, 9.1, 2.7, 0.9], ['areca', 3.95, 5.7, 3.3, 1.0], ['areca', 4.3, 6.05, 2.5, 0.9], ['areca', 3.7, 6.3, 1.9, 0.8], ['treefern', 6.75, 6.95, 2.3, 1.5], ['treefern', 7.35, 3.35, 2.0, 1.35], ['areca', 3.72, 0.4, 2.6, 0.9], ['areca', 11.35, 8.9, 2.3, 0.8], ['areca', 11.1, 9.3, 1.7, 0.7],
  ['banana', 14.7, -0.62, 3.0, 0.9], ['treefern', 12.9, -0.65, 1.9, 1.2], ['areca', 16.8, -0.62, 2.7, 0.9], ['areca', 20.5, 1.42, 2.6, 0.8], ['banana', 23.0, 1.42, 2.8, 0.9], ['areca', 25.2, 1.42, 2.3, 0.8], ['areca', 26.62, 4.25, 2.7, 0.8], ['areca', 27.4, 4.2, 2.1, 0.7], ['mangrove', 30.1, 9.0, 1.9, 1.0], ['mangrove', 31.6, 10.25, 1.5, 0.85]];

// ---- walking
/** What one cannot walk through: [x0, x1, z0, z1, floor it stands on]. */
export const SOLID = (() => { const o = [], H = HOUSE, t = 0.06, add = (r, y = 0) => o.push([...r, y]), side = (name, a, b, make) => { let at = a; for (const [, p, q] of OPEN.filter((g) => g[0] === name).sort((m, n) => m[1] - n[1])) { add(make(at, p)); at = q; } if (at < b) add(make(at, b)); };
  side('land', H.x0, H.x1, (a, b) => [a, b, H.z0 - t, H.z0 + t]); side('river', H.x0, H.x1, (a, b) => [a, b, H.z1 - t, H.z1 + t]); add([H.x0 - t, H.x0 + t, H.z0, H.z1]); add([H.x1 - t, H.x1 + t, H.z0, H.z1]); add([27, 33, H.z1 - t, H.z1 + t]); // a rail closes the last opening
  for (const [a, b] of [[15, 21], [24, 33]]) add([a, b, H.z1 - t, H.z1 + t], UP); add([H.x1 - t, H.x1 + t, H.z0, H.z1], UP);
  for (const [x, z] of POSTS) { add([x - 0.1, x + 0.1, z - 0.1, z + 0.1]); if (x > 15) add([x - 0.1, x + 0.1, z - 0.1, z + 0.1], UP); } add(TIDEPOOL);
  const [x0, x1, z0, z1] = BOX; add([x0, x1, z0, z0 + 0.16]); add([x0, BAR[0], z1 - 0.16, z1]); add([BAR[0], BAR[1], 7.0, 7.6]); add([BAR[1], x1, z1 - 0.16, z1]); add([x0, x0 + 0.16, z0, z1]); add([x1 - 0.16, x1, z0, 5.4]); add([x1 - 0.16, x1, 7.3, z1]);
  add([STAIR.x0, STAIR.x1, CAVE.z0 - 0.02, CAVE.z1]); add([WHEELS.x - 0.35, WHEELS.x + 0.35, WHEELS.z - 0.5, WHEELS.z + 0.5]); for (const b of BOARDS) add([b.x - 0.35, b.x + 0.35, b.z - 0.35, b.z + 0.35], b.y); add([TABLE.x0, TABLE.x1, TABLE.z - 0.75, TABLE.z + 0.75]); for (const [x, z] of SWINGS) add([x - 0.75, x + 0.75, z - 0.3, z + 0.3]); for (const y of LEVELS) o.push([...LIFT, y, 'lift']); for (const c of CHAIRS) add([c.x - 0.35, c.x + 0.35, c.z - 0.35, c.z + 0.35], c.y); add([ISLAND.x0, ISLAND.x1, ISLAND.z - ISLAND.w / 2, ISLAND.z + ISLAND.w / 2], UP); add([MAT.x - 0.5, MAT.x + 0.5, MAT.z - 0.5, MAT.z + 0.5], UP); for (const [x, z] of SKYSEATS) add([x - 1.3, x + 1.3, z - 1.35, z - 0.4], TOP), add([x - 0.4, x + 0.5, z, z + 0.75], TOP), add(x === SKYSEATS[1][0] ? [x + 1.0, x + 1.9, z - 0.45, z + 1.25] : [x - 1.9, x - 1.0, z - 0.45, z + 1.25], TOP); return o; })();
/** Is one's way barred there, on the floor whose feet stand at y above DECK? By walls, furniture, water and beds; the stepping stones are free. lift: is the shaft of the lift barred too. */
export const barred = (x, z, y, m = 0, lift = true) => SOLID.some((r) => (lift || r[5] !== 'lift') && Math.abs(r[4] - y) < 0.8 && inside(r, x, z, m)) || (Math.abs(y) < 0.8 && soil(x, z) > -m && off(STONES, x, z) > 0.3 - m * 0.4);
/** Height of the floor one stands on, river at height h, for somebody whose feet are at y (all above the water); undefined where there is none. Of several floors one above the other it is the highest that one can step on. */
export function floorAt(x, z, h, y = DECK) {
  const P = PONTOON, low = y < DECK + 1.2; if (low && x > GANG.x0 - 0.02 && x < GANG.x1 && z > GANG.z - GANG.w / 2 && z < GANG.z + GANG.w / 2) return DECK - slopeAt(h) * (x - GANG.x0);
  if (low && x > P.x0 && x < P.x1 && z > P.z0 && z < P.z1 + 0.14) return h + P.free; if (low && x >= GANG.x1 && x < P.bay[1] && z > GANG.z0 - 0.05 && z <= P.z0) return h + P.free;
  let best; const try1 = (v) => { if (DECK + v <= y + 0.45 && (best === undefined || DECK + v > best)) best = DECK + v; }, S = STAIR, T = STAIR2;
  if (x > T.x0 && x < T.x1 && z > T.z0 && z < T.z1) try1(UP + (TOP - UP) * (x - T.x0) / (T.x1 - T.x0)); else if (UPPER.some((r) => inside(r, x, z, 0.001))) try1(UP); if (WAYS.some((r) => inside(r, x, z, 0.001))) try1(TOP);
  if (x > S.x0 && x < S.x1 && z > S.z0 && z < S.z1) try1(UP * (S.z1 - z) / (S.z1 - S.z0)); else if (inside(GROUND, x, z, 0.001)) try1(Math.hypot(x - RING.x, z - RING.z) < RING.r ? -RING.deep : off(STONES, x, z) < 0.3 ? 0.06 : 0); else if (DECKS.some((r) => inside(r, x, z, 0.001))) try1(0);
  return best;
}
/** The first look: from a boat on the river to the open wall, on foot through the garden and up the stair into the branches. Eyes, what they look at, angle of view, second at which one is there. */
export const TOUR = [[[50, 3.6, 64], [20, 4.7, 6], 38, 0], [[29, 3.4, 43], [17, 4.6, 6], 46, 7], [[11, 3.3, 28], [11, 4.5, 5], 54, 13.5], [[6, 3.37, 18.5], [8.4, 4.4, 3], 60, 19.5], [[6.6, 3.37, 12.9], [8.6, 4.5, 1.6], 66, 24.5], [[8.2, 3.37, 10.1], [8.6, 4.8, 1.4], 68, 28], [[9.0, 3.37, 9.9], [10.4, 5.3, 2.6], 68, 30.2], [[11.3, 3.37, 10.55], [13.6, 5.2, 4], 68, 32.8], [[14.0, 3.37, 10.3], [13.9, 5.8, 3.2], 68, 35.4], [[14.2, 4.98, 6.75], [11.6, 6.4, 1.6], 68, 39.8], [[14.0, 6.59, 3.7], [9.4, 6.5, 1.3], 70, 43.6], [[12.9, 6.59, 2.95], [8.2, 6.0, 0.9], 70, 46.2], [[13.55, 6.59, 2.98], [9.3, 5.5, 5.6], 69, 48.8], [[14.2, 6.59, 3.0], [13.9, 4.9, 8.4], 68, 51.6]]; // it ends facing the stair down, so that the first step forward leads on
/** Eyes, look and angle at a second of it: smooth curves through the marks, still at both ends. */
export function tourAt(t) {
  const L = TOUR, i = Math.max(0, Math.min(L.length - 2, L.findIndex((k) => k[3] > t) < 0 ? L.length - 2 : L.findIndex((k) => k[3] > t) - 1)), flat = (k) => [...k[0], ...k[1], k[2]], d = L[i + 1][3] - L[i][3], u = Math.max(0, Math.min(1, (t - L[i][3]) / d)), a = flat(L[i]), b = flat(L[i + 1]);
  const lean = (j) => { if (!j || j === L.length - 1) return a.map(() => 0); const p = flat(L[j - 1]), q = flat(L[j + 1]); return p.map((v, n) => (q[n] - v) / (L[j + 1][3] - L[j - 1][3]) * d); }, m = lean(i), n = lean(i + 1), r = a.map((v, k) => v * (2 * u ** 3 - 3 * u * u + 1) + m[k] * (u ** 3 - 2 * u * u + u) + b[k] * (3 * u * u - 2 * u ** 3) + n[k] * (u ** 3 - u * u));
  return { p: r.slice(0, 3), q: r.slice(3, 6), fov: r[6], on: t >= L[4][3] };
}
/** Corners of all that is new and stands up, for the ring round the tower. */
export const outline = () => [[ROOF[0], ROOF[2]], [ROOF[1], ROOF[2]], [ROOF[1], ROOF[3]], [ROOF[0], ROOF[3]], [PONTOON.x0, PONTOON.z0], [PONTOON.x1, PONTOON.z0], [PONTOON.x1, PONTOON.z1], [PONTOON.x0, PONTOON.z1]].map(([x, z]) => toWorld(x, z));
