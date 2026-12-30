// The green behind the houses along Bejai Kavoor Road and Kuntikan Road: palms, trees, bushes and weeds inside the outlines of cover.js, after the way of ../kapikadhill/green.js.
// Every single plant here is made up; only that the ground behind the houses is green, and roughly how many of the tree tops are palms, is read from the pictures: ESTIMATED. None is counted, none has a species, none is in any record.
import { around } from '../../route/roads.js';
import { BUILDINGS, PLACES } from '../index.js';
import { COVER, FREE, STOOD, inside } from './cover.js';
import { getSeed, setSeed } from '../../surfaces.js';
import { groundHeight } from '../../terrain.js';

const hash = (a, b, k = 0) => { const v = Math.sin(a * 12.9898 + b * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); }, box = (p, m = 0) => [Math.min(...p.map((v) => v[0])) - m, Math.max(...p.map((v) => v[0])) + m, Math.min(...p.map((v) => v[1])) - m, Math.max(...p.map((v) => v[1])) + m];
/** Metres from a point to the nearest edge of an outline or line, 0 inside an outline. */
const off = (p, e, n, open) => { if (!open && inside(p, e, n)) return 0; let d = 1e9; for (let i = open ? 1 : 0; i < p.length; i++) { const a = p[(i + p.length - 1) % p.length], b = p[i], x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (x * x + y * y || 1))); d = Math.min(d, Math.hypot(a[0] + x * t - e, a[1] + y * t - n)); } return d; };

/** Crowns of trees nobody can name: lobes [e, height, n, radius, half height] for a tree of 10 m. The leaves are those of the shared cards, 8 to 14 cm long. */
const CROWNS = [
  [[0, 7.6, 0, 2.7, 2.2], [1.9, 5.8, 0.7, 2.1, 1.7], [-1.8, 6, -0.6, 2.2, 1.7], [0.3, 4.6, -1.5, 1.8, 1.4]],
  [[0.3, 8, 0.2, 2, 1.9], [-1.4, 6.4, 0.9, 1.7, 1.4], [1.6, 6.2, -0.8, 1.6, 1.3]],
  [[0, 7.2, 0, 3.1, 1.7], [2.4, 6.3, -1.2, 2, 1.2], [-2.3, 6.6, 1.2, 2.1, 1.2], [-0.6, 5, -1.8, 1.7, 1.3]],
];
/** Draws from the plant's own row of random numbers, so that nothing else moves. */
const own = (kind, f) => Object.assign((P, t) => { const was = getSeed(); setSeed((Math.abs(Math.round(t.e * 71 + t.n * 1301)) + 5) >>> 0); f(P, t); setSeed(was); }, { kind });
const palm = own('palm', (P, { e, n, q, r, near }) => P.palms.add('coconut', e, groundHeight(e, n), n, 8 + q * 7, { lean: [(hash(e, 3) - 0.5) * 2.6, (hash(n, 5) - 0.5) * 2.6], plain: r > 0.35 || !near, N: near ? 19 + Math.floor(r * 6) : 13 }));
const tree = own('tree', (P, { e, n, q, r, near }) => { const s = 0.62 + q * 0.62, C = CROWNS[Math.floor(r * 2.999)], k = near ? 1 : 1.35; P.tree(e, n, { r: 0.17 * s, fork: 3.2 * s, leaf: ['broad', 'banyan', 'vine', 'fine'][Math.floor(hash(e, n, 4) * 3.6)], size: 0.98 * k, density: 4.1 / k ** 1.8, twigs: near ? 4 : 2, tone: 0.78 + 0.36 * hash(n, e, 2), bark: '#a3927f', lean: [(q - 0.5) * 0.8, (r - 0.5) * 0.8], crown: C.map((c) => c.map((v) => v * s)) }); });
const shrub = own('shrub', (P, { e, n, q, r, near }) => P.shrub(e, n, near ? 0.45 + q * 0.75 : 0.9 + q * 0.9, ['broad', 'vine', 'fine', 'broad', 'vine', 'banana'][Math.floor(r * 5.4)], near ? 20 : 16, (r > 0.925 ? 0.7 : 0.82 + 0.34 * hash(n, e, 1))));
const weed = own('weed', (P, { e, n, q, r }) => { if (r < 0.55) P.tuft(e, n, 0.22 + q * 0.2); else P.shrub(e, n, 0.24 + q * 0.2, r < 0.85 ? 'vine' : 'fine', 9, 0.85 + 0.3 * q); });


let all = null;
/** Every plant of the filling, free of houses, yards, roads, walls and of the trees on record. Worked out once. */
export function ktfilling() {
  if (all) return all; all = []; const Z = box(COVER.flatMap(([p]) => p), 10), hit = (b) => b[0] < Z[1] && b[1] > Z[0] && b[2] < Z[3] && b[3] > Z[2], cells = new Map(), put = (o, b) => { if (hit(b)) for (let i = Math.floor(b[0] / 12); i <= Math.floor(b[1] / 12); i++) for (let j = Math.floor(b[2] / 12); j <= Math.floor(b[3] / 12); j++) { const k = i * 4096 + j; (cells.get(k) || cells.set(k, []).get(k)).push(o); } }, at = (e, n) => cells.get(Math.floor(e / 12) * 4096 + Math.floor(n / 12)) || [];
  for (const b of BUILDINGS) put({ k: 'house', p: b.p }, box(b.p, 8)); for (const p of PLACES) { for (const a of p.areas || []) put({ k: 'yard', p: a.p }, box(a.p, 3)); for (const t of p.trees || []) put({ k: 'tree', e: t.e, n: t.n }, box([[t.e, t.n]], 4)); for (const w of [...(p.walls || []), ...(p.drawnWalls || [])]) if (w.pts) put({ k: 'wall', p: w.pts }, box(w.pts, 3)); for (const g of [...(p.gates || []), ...(p.drawnWalls || []).filter((w) => w.a && w.b)]) put({ k: 'gate', p: [g.a, g.b] }, box([g.a, g.b], 6)); for (const [e, n] of p.poles || []) put({ k: 'tree', e, n, pole: 1 }, box([[e, n]], 2)); } for (const p of FREE) put({ k: 'yard', p }, box(p, 3));
  /** How much room there is: metres to the nearest house, yard, wall, tree. */
  const room = (e, n) => { const o = { house: 99, yard: 99, wall: 99, tree: 99, gate: 99 }; for (const q of at(e, n)) { const d = q.k === 'tree' ? Math.hypot(q.e - e, q.n - n) + (q.pole ? 2.2 : 0) : off(q.p, e, n, q.k === 'wall' || q.k === 'gate'); if (d < o[q.k]) o[q.k] = d; } o.eye = Math.min(...STOOD.map((c) => Math.hypot(c[0] - e, c[1] - n))); const r = around(e, n)[0]; o.road = r ? r.gap : 99; return o; }, tall = [];
  for (const [p, palms] of COVER) { const [e0, e1, n0, n1] = box(p), strew = (step, wild, k, f) => { for (let x = e0; x < e1; x += step) for (let y = n0; y < n1; y += step) { const e = +(x + (hash(x, y, k) - 0.5) * step * wild).toFixed(2), n = +(y + (hash(y, x, k) - 0.5) * step * wild).toFixed(2); if (!inside(p, e, n)) continue; const o = room(e, n); if (o.yard < 0.6 || o.eye < 4 || o.gate < 3 || o.road < 0.6) continue; f(e, n, o, hash(e, n, k), hash(n, e, k + 1)); } };
    strew(5.8, 0.95, 1, (e, n, o, q, r) => { const isPalm = hash(e, n, 9) < palms; if (o.house < (isPalm ? 2.2 : 3.4) || o.tree < 3 || o.eye < 17 || o.wall < 1 || o.road < (isPalm ? 10 : 9) || (o.road > 40 && hash(n, e, 12) < 0.25) || tall.some((t) => Math.hypot(t[0] - e, t[1] - n) < 3.2)) return; tall.push([e, n]); all.push({ e, n, q, r, near: o.road < 26, draw: isPalm ? palm : tree }); });
    strew(3.4, 0.95, 5, (e, n, o, q, r) => { if (o.house < 1.5 || o.wall < 0.7 || o.road < 2.4 || o.tree < 1.6 || (o.road > 26 && q < 0.4)) return; all.push({ e, n, q, r, near: o.road < 22, draw: shrub }); });
    strew(1.3, 0.95, 7, (e, n, o, q, r) => { if (o.road > 18 || o.house < 1.1 || o.wall < 0.4 || o.road < 1) return; all.push({ e, n, q, r, draw: weed }); });
  } return all;
}
/** How they are drawn, by name: the prepared list holds names (src/route/build.js, countSquares). */ ktfilling.draws = { palm, tree, shrub, weed };
