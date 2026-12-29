// Small helpers that the stretches of George Fernandes Road use for their models.
import * as THREE from 'three';
import { on, word as board, slope } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { depth, cyl, stand } from '../lcpairoad/kit.js';

/** Board with up to three lines: o.k in Kannada on top, the name, o.s small below. */
export const word = (S, k, x, y, z, w, h, t, { k: kn, s, ...o } = {}) => {
  if (!kn) { board(S, k, x, y, z, w, h, t, s ? { ...o, word2: s, split: 0.7 } : o); return; }
  if (!s) { board(S, k, x, y, z, w, h, kn, { ...o, word2: t, split: 0.42 }); return; }
  board(S, k, x, y + h * 0.26, z, w, h * 0.74, kn, { ...o, word2: t, split: 0.4 }); board(S, k, x, y, z, w, h * 0.26, s, o);
};
export const begin = (k, b, G, seed) => { setSeed(seed); return [on(k, b.p[0], b.p[1], G), depth(b)]; };
/** Streaks of dirt that run down a wall. */
export const streaks = (k, x0, x1, y, h, z, m, c = '#5a544c') => { for (let i = 0; i < m; i++) { const l = rr(0.2, 1) * h; k.box('dark', rr(x0, x1), y - l, z, rr(0.02, 0.07), l, 0.004, c); } };
/** Outline of a bowed front between x0 and x1: r = how far it stands out in the middle, back = how far it goes behind the wall. */
export const bow = (x0, x1, r, back = 0.3, n = 10, z = 0) => [[x0, z - back], ...Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, z + r * Math.sin(Math.PI * t)]; }), [x1, z - back]];
/** Bars that stand along a bowed front. */
export const bowBars = (k, x0, x1, r, y, h, n, c, w = 0.06, z = 0) => { for (let i = 0; i <= n; i++) { const t = i / n; k.box('paint', x0 + (x1 - x0) * t - w / 2, y, z + r * Math.sin(Math.PI * t) - 0.02, w, h, 0.06, c); } };
export const sheet = (k, x0, x1, y0, z0, y1, z1, c, edge = 0.14) => { slope(k, 'sheet', x0, x1, y0, z0, y1, z1, 0.04, c); if (edge) k.box('paint', x0, y0 - edge + 0.04, z0 - 0.03, x1 - x0, edge, 0.04, c); };
export const post = (k, x, z, y0, y1, r = 0.05, c = '#8b9094') => k.tube('metal', [[x, y0, z], [x, y1, z]], r, c, 6);
/** Large hoarding on steel legs. a, b = its ends, left to right for whoever reads it. paint(k, S, L, H) draws the invented picture from its lower left corner. */
export function hoard(k, S, a, b, y0, H, paint, { legs = 4, foot = -0.5, c = '#7f888c', back = '#c9ccca' } = {}) {
  const L = on(k, a, b, groundHeight((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) + y0); for (let i = 0; i < legs; i++) { const x = 0.2 + i * (L - 0.5) / (legs - 1); k.box('metal', x, foot - y0, -0.55, 0.14, y0 - foot + H, 0.14, c); for (let y = 0.3; y < H - 1; y += 1.6) k.tube('metal', [[x + 0.07, y, -0.45], [x + 0.07, y + 1.4, -0.14]], 0.025, c, 4); }
  for (let y = 0.1; y < H; y += 1.4) k.box('metal', 0, y, -0.16, L, 0.07, 0.07, c); k.box('metal', 0, 0, -0.08, L, H, 0.05, back); paint(k, S, L, H);
}
export const field = (k, x, y, w, h, c, z = 0) => k.box('paint', x, y, z - 0.02, w, h, 0.024, c);
/** Lines of small print that nobody can read. */
export const print = (k, x, y, w, n, c, z = 0.012, s = 0.16) => { for (let i = 0; i < n; i++) k.box('paint', x, y - i * s * 1.7, z, w * rr(0.45, 1), s * 0.7, 0.006, c); };
/** Fence of upright sheets along points [e, n]. o: colours, up = height over the ground, lean = how far single sheets lean, uneven = how much their tops differ. */
export function sheets(k, pts, h, { colors, up = 0, lean = 0, uneven = 0.02, w = 0.95, rail = true } = {}) {
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / w)), p = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    for (let q = 0; q < n; q++) { const A = p(q / n), B = p((q + 1) / n), g = Math.min(groundHeight(...A), groundHeight(...B)), l = on(k, A, B, g + up), H = h + rr(-uneven, uneven) * h, t = lean ? rr(-lean, lean) : 0, c = pick(colors); k.box('metal', 0.01, -0.05, -0.02, l - 0.02, H, 0.03, c, [0, 0, t]); for (let x = 0.1; x < l - 0.05; x += 0.2) k.box('metal', x, -0.05, 0.005, 0.05, H, 0.03, c, [0, 0, t]); }
    if (rail) for (const y of [0.3, 0.75]) { on(k, a, b, Math.min(groundHeight(...a), groundHeight(...b)) + up); k.box('metal', 0, h * y, -0.09, L, 0.05, 0.05, '#7d7a74'); } }
}
/** Heap of small things around a place on the ground: m bits, r wide, colours. */
export function heap(k, e, n, m, r, size, colors, up = 0.12, mat = 'paint') { for (let i = 0; i < m; i++) { const a = rr(0, 6.28), q = r * Math.sqrt(rr(0, 1)); stand(k, e + Math.cos(a) * q, n + Math.sin(a) * q * 0.7, rr(0, 3)); const z = rr(0.4, 1) * size; k.box(mat, 0, up * (1 - q / r) * rr(0, 1), 0, z, z * rr(0.25, 0.7), z * 0.8, pick(colors), [rr(-0.4, 0.4), 0, rr(-0.4, 0.4)]); } }
export const LITTER = ['#e2e0d8', '#c9c6bc', '#7d93a8', '#26262a', '#a07a5c', '#8a9a78', '#d8d2b8'], cone = (k, e, n) => { stand(k, e, n); k.box('paint', -0.18, 0, -0.18, 0.36, 0.04, 0.36, '#2a2a2c'); cyl(k, 'paint', 0, 0.04, 0, 0.15, 0.66, '#d9552b', 12, 0.035); cyl(k, 'paint', 0, 0.3, 0, 0.105, 0.12, '#e6e4dc', 12, 0.085); };
/** Gable roof with its ridge along the front: eaves at y0, ridge H higher, from z0 (front) to z1 (back). */
export const gable = (k, x0, x1, z0, z1, y0, H, c, mat = 'tile') => { const m = (z0 + z1) / 2; slope(k, mat, x0, x1, y0, z0, y0 + H, m, 0.09, c); slope(k, mat, x0, x1, y0, z1, y0 + H, m, 0.09, c); k.tube(mat === 'tile' ? 'tile' : 'metal', [[x0, y0 + H + 0.08, m], [x1, y0 + H + 0.08, m]], 0.09, c, 7); };
/** A skin over a grid of points [e, height, n]: rows of equal length, wound so that it shows its face to somebody who sees the first row at the bottom and goes from left to right. tint(i, j) = colour of a corner. */
export function skin(k, mat, rows, tint) {
  const m = rows[0].length, pos = [], col = [], uv = [], ix = [], c = new THREE.Color(); rows.forEach((r, i) => r.forEach(([e, y, n], j) => { pos.push(e, y, -n); c.set(tint(i, j)); col.push(c.r, c.g, c.b); uv.push(j * 0.5, i * 0.5); if (i && j) { const a = (i - 1) * m + j - 1, b = a + 1, d = i * m + j - 1, f = d + 1; ix.push(a, b, f, a, f, d); } }));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); k.frame(); k.add(mat, g);
}
/** Bands in the footpath, lying close on the slabs however these slope: [from, to, width, colour]. */
export const strips = (k, L) => { for (const [a, q, w, c] of L) { const l = Math.hypot(q[0] - a[0], q[1] - a[1]), u = [(q[0] - a[0]) / l, (q[1] - a[1]) / l], m = Math.max(2, Math.ceil(l / 0.5)), z = Math.max(2, Math.ceil(w / 0.3)); skin(k, 'conc', Array.from({ length: z + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => { const f = (i / z - 0.5) * w, e = a[0] + u[0] * l * j / m - u[1] * f, n = a[1] + u[1] * l * j / m + u[0] * f; return [e, groundHeight(e, n) + 0.018, n]; })), () => c); } };
/** Mound of earth: r wide, h high. */
export const mound = (k, e, n, r, h, c) => { stand(k, e, n, rr(0, 3)); for (let i = 0; i < 5; i++) { const g = new THREE.SphereGeometry(1, 14, 8), s = i ? rr(0.35, 0.6) : 1, a = rr(0, 6.28); g.scale(r * s, h * (i ? rr(0.5, 0.85) : 1), r * s * rr(0.7, 0.9)); g.translate(i ? Math.cos(a) * r * 0.6 : 0, -0.03, i ? Math.sin(a) * r * 0.45 : 0); k.add('plaster', g, c); } };
/** Words straight on a surface, without a frame. */
export const flat = (k, S, x, y, w, h, t, o = {}) => S.add(k.m, x, y, 0.045, w, h, { word: t, art: 'word', unlit: true, ...o });
/** Lamp arms over the top of a hoarding, n of them. */
export const arms = (k, L, H, n, c = '#8b9094') => { for (let i = 0; i < n; i++) { const x = (i + 0.5) * L / n; k.tube('metal', [[x, H - 0.3, -0.15], [x, H + 0.6, 0.3], [x, H + 1, 1.6]], 0.028, c, 5); k.box('metal', x - 0.16, H + 0.92, 1.5, 0.32, 0.12, 0.26, '#3f4244'); } };
