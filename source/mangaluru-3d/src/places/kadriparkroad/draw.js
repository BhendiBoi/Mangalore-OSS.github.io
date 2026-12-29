// What the pictures of the first 125 m of Kadri Park Road show and the form of place.json has no word for: strips of red blocks where vehicles park, painted lines, covers, plants, and vehicles that stood there.
// Only for the picture; what counts stands in place.json and in src/data. Street View of May 2025, looked at 2026-12-29.
import { toMetres } from '../../geo.js';
import { shapeOf, landOf } from '../georgefernandeschurch/draw.js';
import RECORDS from '../../data/street/kadriparkroad.json' with { type: 'json' };

/** The road as one line [east, north, height, metres from the start], filled by draw(). */
export const LINE = [];
/** Rain trees, filled by draw() and grown in build.js. */
export const GROWN = [];
/** The point s metres along the road and d metres to its right (left: minus), with the direction of the road and its height there. */
export const off = (s, d) => { let i = 1; while (i < LINE.length - 1 && LINE[i][3] < s) i++; const a = LINE[i - 1], b = LINE[i], L = b[3] - a[3], u = (b[0] - a[0]) / L, v = (b[1] - a[1]) / L, t = s - a[3]; return [a[0] + u * t + v * d, a[1] + v * t - u * d, u, v, a[2] + (b[2] - a[2]) * t / L]; };
const at = (s, d) => off(s, d).slice(0, 2);
/** Vehicles that stood there. ESTIMATED; not counted. */
const by = (kind, s, d, turn, o) => { const q = off(s, d); return [kind, q[0], q[1], Math.round((Math.atan2(q[2], q[3]) * 57.3 + turn + 720) % 360), ...(o ? [o] : [])]; };
const SHAPE = (r) => (r.form === 'grate' ? 'grate' : r.lid === 'round' ? 'round' : 'plate');

export function draw(P) {
  LINE.length = 0; for (const r of P.roads) for (const q of r.pts) { const a = LINE.at(-1), l = a ? Math.hypot(q[0] - a[0], q[1] - a[1]) : 0; if (!a || l > 0.05) LINE.push([...q, a ? a[3] + l : 0]); }
  Object.assign(P, { computers: true /* closed on phones: they do not build it */, seed: 7667, cleared: Array.from({ length: 10 }, (_, i) => i * 15).flatMap((s) => [-34, -20, -6, 8, 22, 36].map((d) => [...at(s, d), 12])), boards: [], marks: [], lids: [], bollards: [], cabinets: [], tufts: [], shrubs: [], pots: [],
    standing: [by('hatch', 49.6, -6, 330, { color: '#c6cac8' }), by('sedan', 54.6, -6.2, 330, { color: '#c6cac8' }), by('suv', 71, -6, 180, { color: '#c6cac8' }), by('sedan', 77, -6, 180, { color: '#9a9ea0' }), by('hatch', 82, -6, 180, { color: '#5a5f63' }), by('hatch', 87.4, -6, 200, { color: '#c6cac8' }), ...[52, 58.4, 60, 66, 73].map((s, i) => by(i % 2 ? 'bike' : 'scooter', s, 6, 250 + i * 6, { i })), ...[114, 115.2, 116.4].map((s, i) => ['scooter', 961.8 + i * 1.1, 1481.6 - i * 0.5, 200, { i }]), ['mpv', 852.4, 1519.2, 200, { color: '#c6cac8' }], ['mpv', 862.6, 1515, 205, { color: '#b9bdbf' }]] });
  const M = (k, pts, o) => P.marks.push({ k, pts, ...o }), run = (a, b, d, step = 4) => { const o = []; for (let s = a; s < b; s += step) o.push(at(s, d)); o.push(at(b, d)); return o; };
  for (const r of RECORDS) { if (r.state !== 'seen' || r.kind !== 'drain' || r.to) continue; const [e, n] = toMetres(r.lon, r.lat); let best = [1e9]; for (let s = 0; s < LINE.at(-1)[3]; s += 1) { const q = off(s, 0), l = Math.hypot(q[0] - e, q[1] - n); if (l < best[0]) best = [l, q[2], q[3]]; } P.lids.push({ e, n, kind: SHAPE(r), w: r.width_m, l: r.length_m || r.width_m, dir: [best[1], best[2]] }); }
  { const b = P.buildings.find((q) => q.id === 'kprshelter'); if (b) b.onPosts = true; } for (const r of P.roads) r.joins = true;
  P.zebras.forEach((z) => { z.r = [-4.6, 4.4]; }); for (const r of P.roads) if (r.foot.l) Object.assign(r.foot.l, { painted: true, look: 'flag', tint: '#8f8d88' });
  for (const p of P.poles) { p.color = '#8b8479'; p.H = p.map.height_m; } for (const l of P.lamps) { l.drawn = true; l.heads = [[1.5, 0, 0]]; }
  { const own = (w) => /^(Low wall of brown|Round planter|Low red wall)/.test(w.map.note || ''); P.drawnWalls = P.walls.filter(own); P.walls = P.walls.filter((w) => !own(w)); }
  for (const t of P.trees) { if (t.kind === 'palm') Object.assign(t, { palm: 'date', H: 2.4, lean: [0, 0] }); else if (t.kind === 'broad') Object.assign(t, { shape: shapeOf(t.map.note || ''), s2: t.map.height_m / 6 }); } P.drawnTrees = P.trees.filter((t) => t.kind === 'rain' || t.kind === 'palm'); P.trees = P.trees.filter((t) => !P.drawnTrees.includes(t)); GROWN.splice(0, GROWN.length, ...P.drawnTrees.filter((t) => t.kind === 'rain'));
  P.lands = [landOf(P.roads.flatMap((r) => r.pts), [900, 1440, 1060, 1544], 8, 24)]; // level with the road: what lies behind the walls was not seen
  // lines: white along both lanes, dashes in the middle, worn
  const white = 'rgba(224,223,216,.85)'; for (const [a, b, d] of [[44, 125.6, -3.75], [44, 125.6, 3.75], [8, 40, 4.1]]) M('paint', run(a, b, d), { w: 0.13, a: 0.8, c: white }); for (let s = 46; s < 124; s += 5) M('paint', [at(s, 0), at(s + 2.2, 0)], { w: 0.12, a: 0.8, c: white }); for (const s of [39.2, 44.8]) M('paint', [at(s, -4.4), at(s, 0)], { w: 0.3, a: 0.5, c: white }); for (const r of P.roads) M('joint', r.pts.map((p) => [p[0], p[1]]), { w: 0.03 });
  M('drain', [[833.5, 1525.7], [843, 1528.9], [854.2, 1534.5]], { w: 0.45 }); M('stain', run(50, 70, 1.8), { w: 1.2 }); M('stain', run(84, 104, -1.6), { w: 1.3 }); M('silt', run(48, 125, -8), { w: 0.6, c: '120,96,74' }); M('silt', run(48, 125, 7.2), { w: 0.6, c: '120,96,74' });
  const odd = (i, q) => ((i * q + 3) % 23) / 23; let i = 0; const B = ([e, n], r, kind = 'broad', tone = 1, N = 30) => { i++; P.shrubs.push({ e, n, r, kind, tone: tone * (0.92 + 0.2 * odd(i, 13)), N }); };
  for (let s = 34; s < 125; s += 2.4) { B(at(s, -13.6 - 1.4 * odd(i, 7)), 1.7, odd(i, 5) > 0.5 ? 'vine' : 'broad', 1); if (s < 78) B(at(s + 1, -17 - 2 * odd(i, 11)), 2.4, 'broad', 0.9); } // behind the wall
  for (let s = 62; s < 84; s += 1) B(at(s, 9.2 + 0.5 * odd(i, 7)), 0.7, odd(i, 5) > 0.7 ? 'flower' : 'broad', 1.05, 26); for (let s = 98; s < 118; s += 1) B(at(s, 9.2 + 0.5 * odd(i, 7)), 0.75, odd(i, 5) > 0.5 ? 'flower' : 'broad', 0.95, 24); for (let s = 112; s < 126; s += 1.6) B(at(s, 11 + 1.6 * odd(i, 7)), 1, 'broad', 0.95); for (let s = 40; s < 126; s += 2) { B(at(s, 24 + 3 * odd(i, 7)), 2.6, 'broad', 0.9); B(at(s + 1, 29 + 4 * odd(i, 5)), 3.2, 'broad', 0.8); } // beds and what stands behind
  for (let j = 0; j < 14; j++) { const t = j / 13; B([849.4 + 9 * t, 1515.6 - 4 * t + Math.sin(j)], 0.75, j % 3 ? 'broad' : 'flower', 1.1); B([859.6 + 8.6 * t, 1511.4 + 2 * t + Math.sin(j) * 0.5], 0.7, 'broad', 1.05); } for (let s = 47.4; s < 56; s += 0.9) B(at(s, 5.9 + 0.5 * odd(i, 7)), 0.26, 'fine', 1.1, 14); for (let j = 0; j < 9; j++) B([849 + j * 2.4, 1508.6 - j * 0.6 + Math.sin(j)], 1.9, 'broad', 0.95);
  for (const [s, d, r] of [[48.4, -7.6, 0.8], [49.4, -7.2, 0.7], [64, -7.4, 0.5], [92, -7.6, 0.5], [105.6, -7.6, 0.45], [118.6, -7.4, 0.5]]) B(at(s, d), r, 'fine', 1.4, 24); // saplings and tufts in the square beds
  return P;
}
