// Shapes that the models along L C Pai Road share: balusters, a hipped roof, walls of laterite blocks. Nothing here says where something stands.
import * as THREE from 'three';
import { on } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick } from '../../surfaces.js';

/** White baluster rail in the current frame, from x0 to x1 at height y. */
export const balusters = (k, x0, x1, y, h, z = 0, c = '#e4e6e4') => { k.box('plaster', x0, y, z - 0.1, x1 - x0, 0.09, 0.2, c); k.box('plaster', x0, y + h - 0.1, z - 0.12, x1 - x0, 0.1, 0.24, c); for (let x = x0 + 0.1; x < x1; x += 0.2) k.box('plaster', x - 0.045, y + 0.08, z - 0.045, 0.09, h - 0.17, 0.09, c); };
/** Hipped roof over a rectangle: eaves at y0, ridge H higher. in = how far the ridge ends lie inside. */
export function hip(k, x0, x1, z0, z1, y0, H, c = '#96573f', mat = 'tile', inset = Math.min(x1 - x0, z0 - z1) / 2) {
  const q = (p, col) => { const G = new THREE.BufferGeometry(), v = [], u = []; for (let i = 1; i < p.length - 1; i++) for (const j of [0, i, i + 1]) { v.push(...p[j]); u.push(p[j][0] + p[j][2] * 0.4, p[j][1] * 1.6); } G.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); G.computeVertexNormals(); k.add(mat, G, col); };
  const wide = x1 - x0 > z0 - z1, y1 = y0 + H, a = [x0, y0, z0], b = [x1, y0, z0], f = [x1, y0, z1], g = [x0, y0, z1], xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, m = wide ? [x0 + inset, y1, zm] : [xm, y1, z0 - inset], n = wide ? [x1 - inset, y1, zm] : [xm, y1, z1 + inset], d = '#' + new THREE.Color(c).multiplyScalar(0.9).getHexString();
  if (wide) { q([a, b, n, m], c); q([b, f, n], d); q([f, g, m, n], d); q([g, a, m], d); } else { q([a, b, m], c); q([b, f, n, m], d); q([f, g, n], d); q([g, a, m, n], d); }
  for (const [s, e] of [[a, m], [b, wide ? n : m], [f, n], [g, wide ? m : n], [m, n]]) k.tube('tile', [s, e], 0.08, '#7d4432', 5); k.box('paint', x0, y0 - 0.14, z1, x1 - x0, 0.14, z0 - z1, '#7d5a4a');
}
/** Point s metres along a line of [e, n] points. */
export const pt = (P, s) => { for (let i = 1; i < P.length; i++) { const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= L || i === P.length - 1) return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * s / L, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * s / L]; s -= L; } };
export const ring = (x, y, r, n = 18) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.283) * r, y + Math.sin(i / n * 6.283) * r]), about = (p, f) => { const c = [0, 1].map((i) => p.reduce((a, q) => a + q[i], 0) / p.length); return p.map((q) => q.map((v, i) => c[i] + (v - c[i]) * f)); };

/** Wall of cut laterite: blocks of about 0.4 x 0.2 m in rows with a joint between them, a few lighter or darker; it follows the ground in steps. old = the top is broken. */
export function blocks(k, P, h, c, old) { const dark = '#' + new THREE.Color(c).multiplyScalar(0.62).getHexString(), T = [0.86, 0.93, 1.07, 1.14].map((f) => '#' + new THREE.Color(c).multiplyScalar(f).getHexString()); for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.max(1, Math.round(L / 2.4)); for (let j = 0; j < N; j++) { const p = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], A = p(j / N), B = p((j + 1) / N), y = Math.min(groundHeight(...A), groundHeight(...B)), H = Math.max(groundHeight(...A), groundHeight(...B)) - y > 0.5 ? h + 0.25 : h - (old ? rr(0, 0.35) : 0), l = on(k, A, B, y); k.box('plaster', 0, -0.6, -0.11, l + 0.01, H + 0.6, 0.22, c); let r = 0; for (let v = 0.02; v < H - 0.05; v += 0.205) { k.box('conc', 0, v, -0.115, l, 0.014, 0.23, dark); for (let u = 0.1 + 0.2 * (r % 2); u < l; u += 0.4) { k.box('conc', u, v, -0.115, 0.012, Math.min(0.205, H - v), 0.23, dark); if (rr(0, 1) < 0.3) k.box('plaster', u + 0.015, v + 0.018, -0.116, Math.min(0.37, l - u), Math.min(0.18, H - v - 0.02), 0.232, pick(T)); } r++; } if (old) for (let u = 0; u < l - 0.4; u += 0.42) if (rr(0, 1) < 0.5) k.box('plaster', u, H, -0.11, 0.38, 0.19, 0.21, pick(T)); } } }
