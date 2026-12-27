// Small helpers for the models along L C Pai Road, used by lcpairoad, lcpairoadnorth, lcpaibend, lcpaipark and lcpaibejai. Nothing here says where something stands.
import * as THREE from 'three';
import { on, at } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick } from '../../surfaces.js';

export const DARK = '#1f1d1b', YB = ['#2a2925', '#cf9a35'], SHUT = '#8f9091', depth = (b) => Math.hypot(b.p[2][0] - b.p[1][0], b.p[2][1] - b.p[1][1]);
export const left = (k, d, f) => { const m = k.m; k.m = at(k, 0, 0, -d, -Math.PI / 2); f(); k.m = m; }; // the wall that faces left: x runs from the back to the front
export const hole = (k, x, y, w, h, z = 0, c = DARK) => k.box('dark', x, y, z - 0.03, w, h, 0.05, c);
export const cyl = (k, mat, x, y, z, r, h, c, n = 14, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, n); g.translate(x, y + h / 2, z); k.add(mat, g, c); };
/** Roller shutter, closed. */
export const roll = (k, x, y, w, h, z = 0, c = SHUT) => { k.box('metal', x, y, z - 0.04, w, h, 0.05, c); for (let q = y + 0.12; q < y + h - 0.05; q += 0.17) k.box('metal', x, q, z + 0.01, w, 0.035, 0.018, c); };
/** Upright black bars between two points on the ground, from y0 to y1 above it. */
export const bars = (k, a, b, y0, y1, c = '#26292c') => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.max(groundHeight(...a), groundHeight(...b)); k.frame(a[0], g, a[1], Math.atan2(b[1] - a[1], b[0] - a[0])); for (const y of [y0 + 0.05, y1 - 0.22]) k.box('metal', 0, y, -0.02, L, 0.05, 0.04, c); for (let x = 0.12, i = 0; x < L; x += 0.17, i++) k.box('metal', x, y0, -0.012, 0.025, y1 - y0 + (i % 5 === 2 ? 0.1 : 0), 0.025, c); };
/** Pierced blocks: a light grid before the dark. */
export const pierced = (k, x, y, w, h, z = 0, c = '#cfc8b8') => { k.box('dark', x, y, z - 0.02, w, h, 0.03, '#4a3f3b'); for (let u = 0; u <= w + 0.01; u += w / Math.round(w / 0.36)) k.box('plaster', x + u - 0.05, y, z, 0.1, h, 0.05, c); for (let v = 0; v <= h + 0.01; v += h / Math.round(h / 0.36)) k.box('plaster', x, y + v - 0.05, z, w, 0.1, 0.05, c); };
/** Joints of a wall of metal panels. */
export const joints = (k, x, y, w, h, z, sx, sy, c = '#9ea3a6') => { for (let u = sx; u < w - 0.1; u += sx) k.box('acp', x + u, y, z, 0.02, h, 0.006, c); for (let v = sy; v < h - 0.1; v += sy) k.box('acp', x, y + v, z, w, 0.02, 0.006, c); };
/** Posts that carry a sheet roof, with a slanting tie. */
export const posts = (k, X, y0, y1, z, c = '#5a5148') => { for (const x of X) { k.tube('metal', [[x, y0, z], [x, y1, z]], 0.045, c, 6); k.tube('metal', [[x, y1 - 0.5, z], [x, y1, z + 0.6]], 0.028, c, 4); } };
export const TILE = ['#b0947e', '#a18672', '#a98d78']; // old tiles, more brown than red

/** Coils of cable on a pole, h metres over the ground there. */
export function coil(k, e, n, h, r = 0.42, m = 9) { k.frame(e, groundHeight(e, n) + h, n, 1.35); for (let i = 0; i < m; i++) { const g = new THREE.TorusGeometry(r * rr(0.62, 1.08), 0.014, 5, 20); g.scale(0.85, 1.1, 1); g.translate(rr(-0.07, 0.07), rr(-0.14, 0.14), 0.18 + i * 0.012); k.add('dark', g, '#1a1a1b'); } k.tube('dark', [[0.1, 0.4, 0.2], [0.14, -0.6, 0.18], [0.06, -1.7, 0.2]], 0.02, '#1c1c1d', 5); }
/** Black boxes with ribs where cables end. */
export const cableEnd = (k, x, y, z) => { k.tube('dark', [[x, y, z], [x, y + 0.75, z]], 0.05, '#232325', 7); for (let i = 0; i < 5; i++) cyl(k, 'dark', x, y + 0.1 + i * 0.13, z, 0.1, 0.05, '#202022', 9); };
/** Sets the frame on a front whose side walls do not stand square to it. */
export const skewed = (k, b) => { const L = on(k, b.p[0], b.p[1], 0), [, B, C] = b.p, d = depth(b), u = [(B[0] - b.p[0][0]) / L, (B[1] - b.p[0][1]) / L], o = [(B[0] - C[0]) / d, (B[1] - C[1]) / d], along = o[0] * u[0] + o[1] * u[1], out = o[0] * u[1] - o[1] * u[0]; k.m = k.m.clone().multiply(new THREE.Matrix4().set(1, 0, along, 0, 0, 1, 0, 0, 0, 0, out, 0, 0, 0, 0, 1)); return L; };
/** Strips laid into the ground, such as joints and bands: [from, to, width, colour]. They follow the ground piece by piece. */
export function laid(k, strips) { for (const [a, q, w, c] of strips) { const L = Math.hypot(q[0] - a[0], q[1] - a[1]), N = Math.ceil(L / 0.6); for (let i = 0; i < N; i++) { const p = (t) => [a[0] + (q[0] - a[0]) * t, a[1] + (q[1] - a[1]) * t], [A, B] = [p(i / N), p((i + 1) / N)], ya = groundHeight(...A), yb = groundHeight(...B); k.frame(A[0], ya, A[1], Math.atan2(B[1] - A[1], B[0] - A[0])); k.box('conc', 0, Math.min(0, yb - ya) - 0.02, -w / 2, L / N, 0.034 + Math.abs(yb - ya) / 2, w, c); } } }
/** Works on the ground at one place, turned by r. */
export const stand = (k, e, n, r = 0) => k.frame(e, groundHeight(e, n), n, r);
/** Box between two places on the ground, y0 to y1 above it, th thick to the left of the way. */
export const piece = (k, mat, a, b, y0, y1, th, c) => { const L = on(k, a, b, Math.min(groundHeight(...a), groundHeight(...b))); k.box(mat, 0, y0, 0, L, y1 - y0, th, c); return L; };
/** Clump of golden cane palms: stems of every height, so that leaves stand from the wall to the tip. */
export function clump(P, e, n, H, wide = 1) { const y = groundHeight(e, n); for (let i = 0, m = 11; i < m; i++) { const a = i * 2.4 + rr(0, 1), t = i / m, q = (0.2 + 1.25 * Math.sqrt(t)) * wide, h = H * (0.6 - 0.5 * t) * rr(0.85, 1.1), lean = 0.05 + 0.15 * t; P.palms.add('cane', e + Math.cos(a) * q, y, n - Math.sin(a) * q, h, { lean: [Math.cos(a) * h * lean, -Math.sin(a) * h * lean], L: Math.min(2, 0.9 + H * rr(0.14, 0.22)), N: 9, plain: true }); } }
/** Bunches of flowers in the crown of a tree: rows of [east, height over the ground, north, radius]. */
export function flowers(k, e, n, rows, m, s, colors) { for (const [de, h, dn, r] of rows) for (let i = 0; i < m; i++) { const a = rr(0, 6.28), q = r * Math.sqrt(rr(0.1, 1)); k.frame(e + de + Math.cos(a) * q, groundHeight(e, n) + h + rr(-r, r) * 0.8, n + dn + Math.sin(a) * q, rr(0, 3)); for (let j = 0; j < 3; j++) k.box('paint', rr(-s, s), rr(-s, s), rr(-s, s), s * rr(0.7, 1.4), s * rr(0.5, 1), s * rr(0.7, 1.4), pick(colors)); } }
