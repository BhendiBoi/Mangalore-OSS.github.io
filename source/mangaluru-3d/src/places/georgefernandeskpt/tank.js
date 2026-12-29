// The T-55 tank at the circle, set up in July 2026 beside the war memorial, with its base, its platform and the wall behind it. Not on Street View: by hand from videos of 2026 (video-t1 and video-t2 in place.json), looked at 2026-12-29.
// The size of the tank is that of the type: hull 6.45 m, 9.0 m with the gun, 3.27 m wide, 2.4 m high. Everything else, the place too, is ESTIMATED. Its number and its emblem are left out.
import * as THREE from 'three';
import { on, lattice } from '../../route/parts.js';
import { plate, kerb, bush, paving } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { cyl } from '../lcpairoad/kit.js';
import { strips } from '../georgefernandeschurch/kit.js';
import { TANK, tankAt } from './draw.js';

const G = '#3a4632', G2 = '#313c2b', G3 = '#44513a', DARK = '#1c1f1b';
/** Cylinder lying across the tank: x, y its middle, from z0 to z1. */
const drum = (k, mat, x, y, z0, z1, r, c, n = 20) => { const g = new THREE.CylinderGeometry(r, r, Math.abs(z1 - z0), n); g.rotateX(Math.PI / 2); g.translate(x, y, (z0 + z1) / 2); k.add(mat, g, c); };
/** The tank in the frame of k: x forward along the gun, z to its right, y0 = what it stands on. */
export function t55(k, y0) {
  const Y = (v) => y0 + v, P = (pts) => pts.map(([x, y]) => [x, Y(y)]);
  // hull between the tracks, sloping bow; guards over the tracks
  plate(k, 'paint', P([[-3.1, 0.5], [-2.7, 0.43], [2.5, 0.43], [3.22, 0.86], [2.35, 1.3], [-2.95, 1.3], [-3.2, 1.05]]), -1.02, 1.02, G); for (const s of [-1, 1]) { k.box('paint', -3.15, Y(1.02), s > 0 ? 1.0 : -1.635, 6.2, 0.05, 0.635, G2); plate(k, 'paint', P([[3.05, 1.07], [3.38, 0.86], [3.38, 0.82], [3.05, 1.02]]), s > 0 ? 1.0 : -1.635, s > 0 ? 1.635 : -1.0, G2); }
  const WH = [2.28, 0.92, 0, -0.92, -1.84]; // a wider gap between the first wheel and the second
  for (const s of [-1, 1]) { const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]), T = 0.045, loop = [[-2.62, 0.02], [2.3, 0.02], [2.72, 0.16], [3.08, 0.55], [3.12, 0.82], [2.95, 0.98], [2.6, 0.99], [1.2, 0.9], [0, 0.88], [-1.4, 0.9], [-2.55, 1.0], [-2.95, 0.96], [-3.14, 0.72], [-3.06, 0.42]];
    { const [a, b] = z(1.05, 1.62), m = loop.length; for (let i = 0; i < m; i++) { const p = loop[i], q = loop[(i + 1) % m], L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.max(1, Math.round(L / 0.137)); for (let j = 0; j < n; j++) { const x = p[0] + (q[0] - p[0]) * (j + 0.5) / n, y = p[1] + (q[1] - p[1]) * (j + 0.5) / n, g = new THREE.BoxGeometry(L / n - 0.018, T * 1.5, b - a); g.rotateZ(t); g.translate(x, Y(y + 0.03), (a + b) / 2); k.add('metal', g, j % 2 ? '#2b2c2a' : '#343531'); } } }
    for (const x of WH) { const [a, b] = z(1.12, 1.56); drum(k, 'paint', x, Y(0.48), a, b, 0.405, DARK, 26); drum(k, 'paint', x, Y(0.48), a - 0.012, b + 0.012, 0.33, G, 24); drum(k, 'paint', x, Y(0.48), a - 0.05, b + 0.05, 0.13, '#8f2f28', 14); for (let i = 0; i < 5; i++) { const q = i * 1.2566; drum(k, 'paint', x + Math.cos(q) * 0.225, Y(0.48 + Math.sin(q) * 0.225), a - 0.016, b + 0.016, 0.042, DARK, 8); } }
    { const [a, b] = z(1.12, 1.56); drum(k, 'paint', 2.82, Y(0.67), a, b, 0.25, G2, 18); drum(k, 'paint', -2.86, Y(0.66), a, b, 0.29, G2, 13); drum(k, 'paint', -2.86, Y(0.66), a - 0.04, b + 0.04, 0.11, '#8f2f28', 12); }
    for (const [x, w] of [[1.0, 1.0], [-0.3, 0.95], [-1.5, 0.95]]) k.box('paint', x, Y(1.07), s > 0 ? 1.08 : -1.58, w, 0.25, 0.5, pick([G, G3])); }
  // deck: driver's hatch, grilles, glacis fittings, two drums at the back
  cyl(k, 'paint', 1.95, Y(1.29), -0.55, 0.3, 0.05, G2, 18); k.box('dark', -2.8, Y(1.3), -0.9, 0.9, 0.03, 1.8, '#20231e'); for (let i = 0; i < 9; i++) k.box('paint', -2.78 + i * 0.1, Y(1.32), -0.88, 0.035, 0.03, 1.76, G2); { const g = new THREE.BoxGeometry(0.05, 0.16, 1.9); g.rotateZ(0.5); g.translate(2.7, Y(1.2), 0); k.add('paint', g, G2); } for (const z of [0.62, 0.86]) { cyl(k, 'metal', 2.62, Y(1.16), z, 0.03, 0.12, G2, 8); drum(k, 'paint', 2.66, Y(1.34), z - 0.02, z + 0.02, 0.1, '#c9c7b8', 12); } for (const z of [-0.95, 0.1]) drum(k, 'paint', -3.42, Y(1.12), z, z + 0.85, 0.28, G3, 20);
  // turret: a low round dome, two cupolas, rails, the lamp beside the gun
  { const o = [[1.18, 0], [1.2, 0.14], [1.14, 0.3], [1.0, 0.5], [0.8, 0.66], [0.52, 0.76], [0, 0.8]].map(([r, y]) => new THREE.Vector2(r, y)), g = new THREE.LatheGeometry(o, 36); g.scale(1.1, 1, 1); g.translate(0.3, Y(1.3), 0); k.add('paint', g, G); } for (const z of [-0.45, 0.45]) { cyl(k, 'paint', 0.05, Y(1.94), z, 0.33, 0.2, G2, 20); cyl(k, 'paint', 0.05, Y(2.14), z, 0.27, 0.05, G3, 18); } cyl(k, 'metal', 0.25, Y(2.1), 0.45, 0.035, 0.3, DARK, 8); drum(k, 'paint', 1.1, Y(1.98), 0.5, 0.52, 0.17, '#c9c7b8', 16); { const g = new THREE.CylinderGeometry(0.17, 0.12, 0.2, 16); g.rotateZ(Math.PI / 2); g.translate(1.0, Y(1.98), 0.51); k.add('paint', g, G2); } for (const s of [-1, 1]) k.tube('metal', [[0.8, Y(1.7), s * 1.0], [0.2, Y(1.72), s * 1.18], [-0.45, Y(1.7), s * 1.02]], 0.017, G3, 5);
  // gun, a little upwards, thicker at its mouth
  const at = (x) => [x, Y(1.72 + (x - 1.3) * 0.05), 0]; k.box('paint', 1.15, Y(1.52), -0.24, 0.38, 0.4, 0.48, G2); k.tube('paint', [at(1.3), at(3.4)], 0.105, G, 14, 0.085); k.tube('paint', [at(3.4), at(5.74)], 0.08, G, 14, 0.072); k.tube('paint', [at(5.28), at(5.74)], 0.112, G2, 14); { const g = new THREE.CircleGeometry(0.05, 14); g.rotateY(Math.PI / 2); g.translate(5.755, Y(1.72 + 4.455 * 0.05), 0); k.add('dark', g, '#0c0d0c'); }
  k.tube('metal', [[-0.6, Y(1.95), -0.7], [-0.75, Y(3.5), -0.75]], 0.012, DARK, 4);
}
/** The whole corner between the circle and Kadri Park Road. */
export function corner(k, S, P) {
  setSeed(9560); const T = (a, b) => tankAt(a, b), h = groundHeight(TANK.e, TANK.n), Y = 0.9;
  // new kerb along the road, dark grey pavers up to the platform
  const edge = [[873.8, 1537.2], [869.5, 1539.5], [865.6, 1541.6], [864.2, 1542.6], [863.4, 1544.2], T(-5, -8), T(4, -8), T(12, -7.6), T(17, -6.4)]; /* rounded, so that one can turn left here into Kadri Park Road */ kerb(k, edge, { h: 0.18, w: 0.24, len: 0.62, colors: ['#23241f', '#d8a92e'] }); paving(k, 'paver', edge, [[874.4, 1538.7], [870, 1541], [866.6, 1542.8], [865.9, 1543.2], [865.9, 1543.6], T(-5, -4.3), T(4, -4.3), T(9, -3.6), T(15, -4)], 0.12, '#5c7f98', 0, 1); paving(k, 'paver', [T(6.4, -4.4), T(9, -3.7), T(15, -4.1), T(17, -5)], [T(6.4, 5), T(9, 4.6), T(14, 3), T(17, 1)], 0.1, '#5c7f98', 0, 1); for (let a = -5; a < 15; a += 0.9) { const p = T(a, -7.4), q = T(a, -4.5); strips(k, [[p, q, 0.035, '#4d5052']]); }
  on(k, T(0, 0), T(1, 0), h); // x along the gun, z to the wall behind
  // platform: black stone with a low cast railing, red earth at its south end, red brown ground inside
  k.box('conc', -6.4, -0.5, -4.2, 12.8, 0.5 + Y - 0.06, 9.8, '#6a5a50'); for (const [x, z, w, d] of [[-6.4, -4.2, 12.8, 0.32], [-6.4, 5.28, 12.8, 0.32], [-6.4, -4.2, 0.32, 9.8], [6.08, -4.2, 0.32, 9.8]]) { k.box('coursed', x, -0.5, z, w, 0.5 + Y, d, '#2c2d2f'); k.box('conc', x - 0.04, Y, z - 0.04, w + 0.08, 0.06, d + 0.08, '#1d1e20'); } k.box('plaster', -6, Y - 0.06, -3.8, 1.6, 0.06, 9, '#a5583a');
  const rail = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.16); for (const y of [0.1, 0.48]) k.tube('metal', [[x0, Y + y, z0], [x1, Y + y, z1]], 0.018, '#17181a', 6); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, big = i % 9 === 0; k.box('metal', x - (big ? 0.035 : 0.01), Y + 0.04, z - (big ? 0.035 : 0.01), big ? 0.07 : 0.02, big ? 0.58 : 0.44, big ? 0.07 : 0.02, '#17181a'); } }; rail(-6.24, -4.04, 6.24, -4.04); rail(-6.24, -4.04, -6.24, 5.2); rail(6.24, -4.04, 6.24, 5.2);
  // base: rough dark rock in layers, upright blocks along it that rise to both ends, a white ring in the middle of each side
  const top = 2.3; for (let y = Y, i = 0; y < top - 0.02; i++) { const t = Math.min(0.24, top - y); for (const s of [-1, 1]) for (let x = -4; x < 3.98;) { const w = Math.min(rr(0.5, 1.3), 4 - x), o = rr(-0.1, 0.12); k.box('coursed', x, y, s > 0 ? 1.4 : -2.1 - o, w, t - 0.012, 0.7 + o, pick(['#4a4c4e', '#3f4143', '#55585a', '#47494a'])); x += w; } for (const s of [-1, 1]) for (let z = -2.1; z < 2.08;) { const w = Math.min(rr(0.5, 1.1), 2.1 - z), o = rr(-0.1, 0.12); k.box('coursed', s > 0 ? 3.3 : -4 - o, y, z, 0.7 + o, t - 0.012, w, pick(['#4a4c4e', '#3f4143', '#55585a'])); z += w; } y += 0.24; } k.box('conc', -3.9, Y, -2, 7.8, top - Y - 0.01, 4, '#4a4c4e');
  for (const s of [-1, 1]) { for (let i = 0; i < 13; i++) { const x = -4.1 + i * 0.68, H = 0.42 + 0.95 * Math.pow(Math.abs(i - 6) / 6, 1.7); if (Math.abs(i - 6) < 1) continue; k.box('conc', x, Y, s > 0 ? 2.3 : -2.62, 0.5, H, 0.32, '#7d8082'); } const g = new THREE.TorusGeometry(0.42, 0.06, 8, 30); g.translate(0.24, Y + 0.62, s * 2.42); k.add('paint', g, '#e6e6e0'); }
  { const m = k.m; k.m = m.clone().multiply(new THREE.Matrix4().makeTranslation(4, 0, -2.26)).multiply(new THREE.Matrix4().makeRotationY(Math.PI)); S.add(k.m, 1.1, 1.72, 0.02, 1.7, 0.5, { word: 'T-55', art: 'word', clear: true, fg: '#eceae2' }); k.m = m; }
  t55(k, top);
  // wall behind: cream frame, five fields of red lattice over red brown plaster
  { const L = on(k, [881.6, 1549.8], [875.6, 1538.2], h), C = '#e6d9b8', n = 5, w = (L - 0.4) / n; k.box('plaster', 0, -0.5, -0.4, L, 6.3, 0.34, '#d9ccac'); for (let i = 0; i <= n; i++) k.box('plaster', i * w, -0.3, -0.42, 0.4, 6.1, 0.54, C); k.box('plaster', -0.1, 5.4, -0.45, L + 0.2, 0.5, 0.62, C); k.box('plaster', 0, 1.75, -0.4, L, 0.22, 0.48, C); for (let i = 0; i < n; i++) { const x = i * w + 0.4; k.box('plaster', x, 0, -0.1, w - 0.4, 1.75, 0.06, '#8f3f30'); lattice(k, x, 1.97, w - 0.4, 3.43, -0.02, '#b23a2e'); } }
  for (const [a, b, r] of [[-5.4, 3.6, 0.5], [-5.4, 1, 0.45], [-5.3, -1.6, 0.45], [5.2, 3.8, 0.5], [5.2, 0.6, 0.4]]) { const [e, n] = T(a, b); bush(P, e, h + Y, n, r, { h: 0.5, kind: 'fine', N: 18, tone: 1.3 }); }
}
