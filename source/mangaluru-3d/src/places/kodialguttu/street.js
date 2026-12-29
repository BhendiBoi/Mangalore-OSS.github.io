// Kodialguttu Road from MG Road: what a map file has no field for. Footpaths that lie back from the road, slabs and marks on the ground, lids, boards on the wall of the building site, shapes of the trees, vehicles that stood there. added.js puts it on top of place.json.
// Read from the Street View positions of May 2025 whose links stand in place.json. ESTIMATED, about 0.5 m near the road and 1 m further off. The words on the hoardings are invented, not those that hang there. From 154 m on: street2.js.
import { measure } from '../sideroads/line.js';
import { toMetres } from '../../geo.js';
import { withEast, outline } from './street2.js';
import RECORDS from '../../data/street/kodialguttu.json' with { type: 'json' };

/** The line along which the camera drove. s = metres along it from MG Road, t = metres to the right (south) of it. */
const { place, compass } = measure([[-480.72, 482.54], [-470.98, 487.36], [-461.88, 491.43], [-452.59, 495.67], [-443.39, 500.3], [-434.02, 504.81], [-424.96, 508.98], [-415.78, 513.4], [-406.95, 518.04], [-398.16, 522.46], [-390.15, 528.41], [-382, 535.11], [-374.08, 540.74], [-367.27, 547.88], [-355.37, 556.08]]);
export { place };
const row = (s0, s1, t0, t1 = t0, step = 3) => { const n = Math.max(1, Math.round((s1 - s0) / step)); return Array.from({ length: n + 1 }, (_, i) => place(s0 + (s1 - s0) * i / n, t0 + (t1 - t0) * i / n)); };
/** The walks: kerb line, inner line, height over the earth beside them. */
export const WALKS = {
  concrete: { a: row(9, 29.4, -4), b: row(9, 29.4, -5.4), h: 0.16 },
  site: { a: row(46.6, 77.4, -3.9, -4.05), b: row(46.6, 77.4, -5.35, -5.5), h: 0.16 },
  pavers: { a: row(119.4, 136.1, -2.85, -2.65), b: row(119.4, 136.1, -4.35, -4.15), h: 0.16 },
};
/** Concrete slabs over the drain on the south side: [from, to, inner edge, outer edge]. */
export const SLABS = [[39.7, 43.5, 3.7, 4.6], [50.4, 61.4, 3.75, 4.75], [67.5, 74.1, 3.6, 4.7]];
const patch = (c, ...pts) => ({ k: 'patch', pts: pts.map(([s, t]) => place(s, t)), c }), silt = (s0, s1, t, w, c = '150,112,82') => ({ k: 'silt', pts: row(s0, s1, t), w, c }), drain = (s0, s1, t0, t1, w) => ({ k: 'drain', pts: row(s0, s1, t0, t1), w }), hole = (s, t, w, l) => ({ k: 'patch', pts: [[s - l / 2, t - w / 2], [s + l / 2, t - w / 2], [s + l / 2, t + w / 2], [s - l / 2, t + w / 2]].map(([a, b]) => place(a, b)), c: 'rgba(24,21,18,.92)' });
const marks = [
  // red earth and dust that lies over both edges of the concrete, ruts at the gates, a darker strip along the middle
  silt(4, 118, -2.6, 1.7), silt(8, 96, -3.4, 1.4), silt(28, 48, -4.8, 2.2, '158,104,72'), silt(76, 96, -4.2, 2, '158,110,78'), silt(2, 60, 3.3, 0.8), silt(84, 113, 4.2, 1.2, '128,92,66'), silt(136, 154, -2.6, 1.4), { k: 'silt', pts: row(8, 150, 0.2, 1.7), w: 0.7, c: '112,100,84' },
  // open drains
  drain(0.3, 23.4, 4.6, 4.6, 0.6), drain(30.3, 31.4, 3.7, 3.7, 0.6), drain(36.2, 39.7, 4.1, 4.1, 0.5), drain(61.4, 66.6, 4, 4, 0.55), drain(76.3, 84.3, 4, 3.9, 0.45), drain(91.3, 93.8, 4.2, 4.3, 0.45),
  hole(30.2, -4.8, 1.3, 1.6), hole(45.8, -4.8, 1.1, 1.5), hole(78, -4.5, 0.65, 0.75), hole(118.3, -3.6, 1.4, 1.6), hole(138, -3.8, 0.8, 1),
  { k: 'crack', pts: [place(46, 0.9), place(48, 1.4), place(51, 1.1)] }, { k: 'crack', pts: [place(97, 2.6), place(101, 3), place(106, 3.4)] }, { k: 'crack', pts: [place(133, 0.4), place(135, 1.4)] },
];
/** Vehicles as they stood in the pictures: [kind, e, n, compass, extras]. Where they park is on record; the single vehicles are only for the picture. */
const at = (kind, s, t, turn, o) => [kind, ...place(s, t).map((v) => +v.toFixed(2)), Math.round((compass(s) + turn + 360) % 360), ...(o ? [o] : [])];
const standing = [at('bike', 27, -3.4, 70, { i: 2 }), at('bike', 28.8, -3.4, 62, { i: 4 }), at('bike', 49, -4.7, 20, { i: 1 }), at('hatch', 71, -3.1, 0, { color: '#4a5a68' }), at('hatch', 93, -3.3, 95, { color: '#4b4d4c' }), at('hatch', 57.6, 8.6, 200, { color: '#eceeed' }), at('auto', 114.8, 4.7, 180), at('auto', 117.8, 4.7, 178), at('auto', 120.8, 4.7, 182), at('eauto', 123.9, 4.6, 180), at('hatch', 123, -7.6, 180, { color: '#eceeed' }), at('suv', 143.4, 8.4, 262, { color: '#e9eaea' })];
const board = (s0, s1, t, h0, h, word, word2, bg, fg) => ({ a: place(s0, t), b: place(s1, t), h0, h, art: 'word', word, word2, bg, bg2: bg, fg, fg2: fg, basis: 'estimated' });
/** Green net on the wall of the site; build.js hangs it. */
export const NET = { a: place(71, -5.75), b: place(77.5, -5.8) };
/** Clumps of cane palm, drawn by build.js: [e, n, height, how wide]. */
export const CANES = [];
const LID = { grate: 'grate', round: 'round' };
export function withStreet(p) {
  for (const r of p.roads) { Object.assign(r, { flatL: 34, flatR: 30, blend: 26 }); for (const f of [r.foot.l, r.foot.r]) if (f) Object.assign(f, { own: true, h: 0 }); } // the walks lie 2 m back from the road: `paves` below
  p.poles.forEach((q) => { q.color = q.map.material === 'steel' ? '#9a9c9b' : '#6f6358'; });
  { const [a, b] = p.poles.filter((q) => /pole of the transformer/.test(q.map.note)); p.transformers = [{ a: [a[0], a[1]], b: [b[0], b[1]], H: 8.3, map: { ...a.map, note: 'Transformer between two poles, 3.2 m above the ground' } }]; }
  for (const w of p.walls) if (/Old wall of rough plaster/.test(w.map.note)) w.piers = { step: 3.3, w: 0.3, up: 0.02, color: '#878074', cap: '#7d776c' };
  p.drawnTrees = []; const keep = [];
  for (const t of p.trees) { const note = t.map.note, H = t.map.height_m, lean = [((Math.abs(t.e * 7) % 10) - 5) * 0.05, 0.1];
    if (/golden cane/.test(note)) { CANES.push([t.e, t.n, H, t.map.crown_radius_m / 1.5]); p.drawnTrees.push(t); continue; } keep.push(t);
    if (/^Mango/.test(note)) Object.assign(t, { plant: 'mango', H, W: 5.5 }); else if (/^Slender tree/.test(note)) Object.assign(t, { kind: 'tall', s: 0.48 }); else if (/behind the transformer|^Big dark tree|^Dense dark tree/.test(note)) Object.assign(t, { shape: outline('lush', H, t.map.crown_radius_m), s: +(H / 11.7).toFixed(2) }); else if (/red crown shaft/.test(note)) Object.assign(t, { palm: 'areca', H, lean }); }
  p.trees = keep; for (const a of p.areas) if (a.surface === 'worn') a.surface = 'soil'; // bare earth, not worn asphalt
  const dirOf = (e, n) => { let best = Infinity, d = [1, 0]; for (const r of p.roads.filter((r) => /-\d$/.test(r.id) && !/north|south/.test(r.id))) for (let i = 1; i < r.pts.length; i++) { const [a, b] = [r.pts[i - 1], r.pts[i]], q = Math.hypot((a[0] + b[0]) / 2 - e, (a[1] + b[1]) / 2 - n); if (q < best) { best = q; d = [b[0] - a[0], b[1] - a[1]]; } } return d; };
  p.lids = RECORDS.filter((r) => r.kind === 'drain' && ['manhole', 'grate'].includes(r.form) && !(r.length_m > 3)).map((r) => { const [e, n] = toMetres(r.lon, r.lat); return { e, n, kind: LID[r.lid === 'round' ? 'round' : r.form] || 'plate', w: r.width_m, l: r.length_m, dir: dirOf(e, n) }; });
  { const [e, n] = place(3.6, 4.6); p.cabinets = [{ e, n, w: 0.65, d: 0.4, h: 0.8, up: 0.35, deg: 333, color: '#c9cac6' }]; }
  p.hoardings = [board(7.2, 14.2, -5.62, 0.85, 2.6, 'INTERIORS', 'made for your home', '#dcd9d2', '#2c3d57'), board(14.35, 18.4, -5.65, 0.85, 2.6, 'DESIGN', 'plan and build', '#eceeed', '#24407f'), board(21.6, 30.9, -5.85, 0.85, 2.6, 'NEW HOMES', 'flats on this site', '#e7ebe9', '#24506e'), board(44.8, 49.2, -5.62, 0.85, 2.6, 'BUILDERS', 'at work here', '#eceeed', '#24407f'), board(49.4, 59.5, -5.68, 0.85, 2.6, 'HOMES IN THE SKY', 'flats on this site', '#d9e2e6', '#24506e'), board(63, 70.5, -5.72, 0.85, 2.6, 'NEW HOMES', 'flats on this site', '#e7ebe9', '#24506e')];
  let i = 0; const odd = (q) => ((++i * q + 3) % 23) / 23, bush = (s, t, r, kind, tone = 1) => { const [e, n] = place(s, t); return { e, n, r, kind, tone: tone * (0.92 + 0.2 * odd(13)), N: 32 }; };
  p.shrubs = [ // where they grow was seen, how each one stands is made up
    ...[5.4, 6.4, 7.2].map((s) => bush(s, -5.4, 0.9, 'vine')), bush(20, -5.75, 0.8, 'vine'), bush(61.2, -5.75, 0.8, 'vine'), bush(9.4, 3.9, 0.6, 'broad'), bush(16, 6.6, 0.9, 'broad'), bush(20, 6.8, 0.9, 'fine'), bush(22.4, 6.6, 0.8, 'broad'),
    bush(59.4, 6, 1, 'fine'), bush(61.8, 6.2, 1, 'broad'), bush(63.4, 6, 0.8, 'fine'), bush(56.6, 5.9, 0.7, 'vine'), bush(86, 7.4, 0.6, 'fine'),
    ...Array.from({ length: 17 }, (_, q) => bush(93.4 + q * 1.15, 6.4 + 1.3 * odd(7), 1.1 + 0.3 * odd(5), ['vine', 'broad', 'vine', 'fine'][q % 4], 0.85)), ...Array.from({ length: 12 }, (_, q) => bush(94 + q * 1.7, 9 + 1.6 * odd(7), 1.5, ['broad', 'vine'][q % 2], 0.75)),
    ...[97.4, 100, 102, 104.6, 106.4].map((s) => bush(s, -4, 0.8, 'fine')), ...[107.4, 108.6, 109.8, 110.8].map((s) => bush(s, -3.6, 0.9, 'vine')), ...[125, 127.4, 129.8, 132].map((s) => bush(s, 8, 1.3, 'broad', 0.75)), bush(134, 7.8, 0.7, 'vine'), bush(136.6, 7.6, 0.8, 'vine'), bush(141, -4.4, 0.6, 'broad'), bush(147.6, -4.7, 0.6, 'vine')];
  p.tufts = [[2, 25, 3.5, 4.2, 70], [35.6, 43.6, 3.2, 3.7, 40], [61, 67, 3.3, 3.8, 24], [62, 66.6, 4.6, 5.6, 26], [76, 84.6, 3.4, 6.4, 80], [86, 92, 4.6, 9, 50], [94, 112, 4.4, 5.4, 60], [124, 134, 5.6, 7.4, 60], [136, 139, 5.2, 6.4, 20], [138.4, 142, -4.6, -3.2, 34], [145.6, 149, -5, -3.6, 34], [87, 90, -4.6, -3, 24], [97, 111, -2.7, -2.2, 34]].flatMap(([a, b, l, r, n]) => Array.from({ length: n }, () => { const [e, q] = place(a + (b - a) * odd(7), l + (r - l) * odd(11)); return { e, n: q, s: 0.14 + 0.22 * odd(5) }; }));
  return withEast(Object.assign(p, { marks, standing, paves: Object.values(WALKS), seed: 7810 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */, cleared: [6, 26, 46, 66, 86, 106, 126, 146].map((s) => [...place(s, 0), 21]) /* looked through tree by tree up to about 14 m on both sides */, computers: true /* closed on phones until somebody has tried it on one */ }));
}
