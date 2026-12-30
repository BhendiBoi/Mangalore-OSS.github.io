// The green that fills the hill at Kapikad: palms, trees, bushes and weeds wherever the satellite picture (2026) and Street View (May 2025) show no roof, road or yard.
// Every single plant here is made up; only that the ground is covered, how thickly, and the share of palms is read from the pictures: ESTIMATED. None of them is counted, none has a species, none is in any record.
import { around } from '../../route/roads.js';
import { BUILDINGS, PADS, PLACES } from '../index.js';
import { COVER, inside } from './street.js';
import { getSeed, setSeed } from '../../surfaces.js';
import { groundHeight } from '../../terrain.js';

/** Kept free: the pit, the open plot of low green, side ways, drives and yards that are drawn elsewhere, and what a picture shows bare. */
const FREE = [[[-13, 1640], [9, 1630], [20, 1650], [14, 1668], [-12, 1668]], [[-46, 1640], [-20, 1634], [-22, 1598], [-46, 1600]], [[-76, 1656], [-42, 1650], [-40, 1640], [-76, 1650]], [[-53.5, 1660], [-44.6, 1659], [-47.6, 1676], [-55, 1686], [-57, 1684], [-51.4, 1672]]];
/** Where Bejai New Road runs (positions of Street View, May 2025). It is not built: only kept free. */
const WAY = [[204, 1632], [209, 1643], [210, 1665], [203, 1696], [196, 1718], [191.5, 1732], [190.5, 1748], [195.5, 1764], [201, 1787], [227, 1800], [242, 1806]];
/** Where the camera stood on the hill: nothing made up grows right before it, the pictures would show it. */
const STOOD = [[-343, 1665], [-323, 1667], [-293, 1670], [-272, 1672], [-242, 1672], [-221, 1671], [-200, 1671], [-166, 1668], [-143, 1669], [-118, 1668], [-99, 1667], [-65, 1661], [-45, 1654], [-20, 1642], [5, 1629], [23, 1620], [41, 1614], [70, 1605], [91, 1600], [193, 1732], [177, 1741], [157, 1739], [147, 1738], [129, 1737], [114, 1733], [104, 1730], [94, 1726], [76, 1720], [66, 1717], [46, 1710], [37, 1705], [28, 1701]];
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
/** Every plant of the filling: free of houses, yards, roads, walls and of the trees that are on record. Worked out once. */
export function filling() {
  if (all) return all; all = []; const Z = [-370, 245, 1555, 1832], hit = (b) => b[0] < Z[1] && b[1] > Z[0] && b[2] < Z[3] && b[3] > Z[2], cells = new Map(), put = (o, b) => { if (hit(b)) for (let i = Math.floor(b[0] / 12); i <= Math.floor(b[1] / 12); i++) for (let j = Math.floor(b[2] / 12); j <= Math.floor(b[3] / 12); j++) { const k = i * 4096 + j; (cells.get(k) || cells.set(k, []).get(k)).push(o); } }, at = (e, n) => cells.get(Math.floor(e / 12) * 4096 + Math.floor(n / 12)) || [];
  for (const b of BUILDINGS) put({ k: 'house', p: b.p }, box(b.p, 8)); for (const p of PLACES) { for (const a of p.areas || []) put({ k: 'yard', p: a.p }, box(a.p, 3)); for (const t of p.trees || []) put({ k: 'tree', e: t.e, n: t.n }, box([[t.e, t.n]], 4)); for (const w of [...(p.walls || []), ...(p.drawnWalls || [])]) if (w.pts) put({ k: 'wall', p: w.pts }, box(w.pts, 3)); for (const g of [...(p.gates || []), ...(p.drawnWalls || []).filter((w) => w.a && w.b)]) put({ k: 'gate', p: [g.a, g.b] }, box([g.a, g.b], 6)); for (const [e, n] of p.poles || []) put({ k: 'tree', e, n, pole: 1 }, box([[e, n]], 2)); } for (const q of PADS) put({ k: 'yard', p: q.p }, box(q.p, 3)); put({ k: 'way', p: WAY }, box(WAY, 8)); for (const p of FREE) put({ k: 'yard', p }, box(p, 3));
  /** How much room there is: metres to the nearest house, yard, wall, tree. */
  const room = (e, n) => { const o = { house: 99, yard: 99, wall: 99, tree: 99, gate: 99, way: 99 }; for (const q of at(e, n)) { const d = q.k === 'tree' ? Math.hypot(q.e - e, q.n - n) + (q.pole ? 2.2 : 0) : off(q.p, e, n, q.k === 'wall' || q.k === 'gate' || q.k === 'way'); if (d < o[q.k]) o[q.k] = d; } o.eye = Math.min(...STOOD.map((c) => Math.hypot(c[0] - e, c[1] - n))); const r = around(e, n)[0]; o.road = r ? r.gap : 99; return o; }, tall = [];
  for (const [p, palms] of COVER) { const [e0, e1, n0, n1] = box(p), strew = (step, wild, k, f) => { for (let x = e0; x < e1; x += step) for (let y = n0; y < n1; y += step) { const e = +(x + (hash(x, y, k) - 0.5) * step * wild).toFixed(2), n = +(y + (hash(y, x, k) - 0.5) * step * wild).toFixed(2); if (!inside(p, e, n)) continue; const o = room(e, n); if (o.yard < 0.6 || o.way < 4.6 || o.eye < 3 || o.gate < 4 || (e > -24 && n < 1650 && o.road < 6.5 && hash(e, n, 3) < 0.8) || o.road < 0.5 || (o.road < 15 && o.house < (n > 1688 && n < 1732 && e > -20 ? 2.8 : 6.5))) continue; f(e, n, o, hash(e, n, k), hash(n, e, k + 1)); } };
    strew(5.6, 0.95, 1, (e, n, o, q, r) => { const isPalm = hash(e, n, 9) < palms; if (o.house < (isPalm ? 2.4 : 3.6) || o.tree < 3 || o.eye < 7 || o.wall < 1 || o.road < (isPalm ? 2.6 : 4) || (o.road > 30 && hash(n, e, 12) < 0.3) || tall.some((t) => Math.hypot(t[0] - e, t[1] - n) < 3.1)) return; tall.push([e, n]); all.push({ e, n, q, r, near: o.road < 24, draw: isPalm ? palm : tree }); });
    strew(3.3, 0.95, 5, (e, n, o, q, r) => { if (o.house < 1.7 || o.wall < 0.7 || o.road < 1.6 || o.tree < 1.8 || (o.road > 24 && q < 0.3)) return; all.push({ e, n, q, r, near: o.road < 20, draw: shrub }); });
    strew(1.25, 0.95, 7, (e, n, o, q, r) => { if (o.road > 16 || o.house < 1.2 || o.wall < 0.4 || o.road < 0.9) return; all.push({ e, n, q, r, draw: weed }); });
  } return all;
}
/** How they are drawn, by name: the prepared list holds names (src/route/build.js, countSquares). */ filling.draws = { palm, tree, shrub, weed };
