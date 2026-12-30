// The sunscreen: Mangalore tiles hung upright on thin rods in front of the glass, on the sides of the evening sun. Some are turned open, some are of glass, a few are left out.
// Size after IS 654 (410 x 235 mm); glass tiles have the same shape (IS 2858).
import * as THREE from 'three';
import { place } from '../../reveal.js';
import { LEAN } from '../../lean.js';
import { TILE } from './site.js';
import { setSeed, rr, rnd } from '../../textures.js';

/** Height of the upper face across the tile: a roll that covers the next tile's rim, two troughs, a rib between them. u: 0..1 */
const PROFILE = [[0, 0.012], [0.05, 0.026], [0.11, 0.029], [0.17, 0.02], [0.24, 0.006], [0.36, 0.002], [0.46, 0.008], [0.52, 0.017], [0.58, 0.017], [0.64, 0.008], [0.74, 0.002], [0.87, 0.006], [0.95, 0.012], [1.03, 0.013]];
/** One tile, x across, y up from the roof plane, z up the slope (its foot at z = 0, lying over the tile below). level: 2 all, 1 plain, 0 a sheet with the wave. */
export function tileShape(level = 2, glass = false) {
  const P = level === 2 ? PROFILE : level === 1 ? [[0, 0.014], [0.1, 0.029], [0.25, 0.005], [0.42, 0.004], [0.55, 0.018], [0.72, 0.003], [0.9, 0.008], [1.02, 0.013]]  : LEAN.on ? [[0, 0.014], [0.12, 0.028], [0.34, 0.003], [1.0, 0.014]] : [[0, 0.016], [0.12, 0.028], [0.34, 0.003], [0.56, 0.016], [0.8, 0.004], [1.0, 0.014]], W = TILE.wide, T = glass ? 0.013 : 0.015, L = TILE.show + (level ? 0.045 : 0.01), pos = [], uv = [], id = [];
  // it leans on the tile below: at the foot it lies a tile's thickness higher than at its head
  const lift = (z) => 0.03 * (1 - z / TILE.show) + 0.004, rows = level === 2 ? [[0, -0.004], [0.012, 0], [0.16, 0], [L, 0]] : [[0, 0], [L, 0]];
  const row = (z, dy, under) => { const k = pos.length / 3; for (const [u, h] of P) { pos.push(u * W, lift(z) + h + dy - (under ? T : 0), z); uv.push(u * 0.5, z); } return k; };
  const join = (a, b, flip) => { for (let i = 0; i < P.length - 1; i++) flip ? id.push(a + i, a + i + 1, b + i, b + i, a + i + 1, b + i + 1) : id.push(a + i, b + i, a + i + 1, a + i + 1, b + i, b + i + 1); };
  let last = null; for (const [z, d] of rows) { const k = row(z, d); if (last !== null) join(last, k); last = k; }
  if (!LEAN.on) { const a = row(0, -0.004 * (level > 1)), b = row(0, 0, true); join(b, a); } // the foot, as thick as the tile; a phone draws one sheet that is seen from both sides
  if (level) { const a = row(0, 0, true), b = row(L, 0, true); join(a, b, true); }
  if (level === 2) for (const k of [0, P.length - 1]) { const [u, h] = P[k], a = pos.length / 3; for (const z of [0, L]) for (const t of [0, T]) { pos.push(u * W, lift(z) + h - t, z); uv.push(0, z); } k ? id.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : id.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); return g;
}

/** A screen from a to c (x, z in the station's axes), rows of tiles from y0 up. k: the kit for the rods. */
export function buildScreens(root, M, k, quality, list) {
  setSeed(6541); const o = new THREE.Object3D(), col = new THREE.Color(), near = tileShape(quality ? 1 : 0), clay = [], glass = [], colours = []; near.translate(-TILE.wide / 2, -0.012, -TILE.show / 2).rotateX(-Math.PI / 2); // it now stands: x across, y up, its face to +z
  if (LEAN.on) M.clay.side = M.glasstile.side = THREE.DoubleSide;
  for (const { a, c, y0, rows } of list) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.floor(L / 0.245), yaw = -Math.atan2(c[1] - a[1], c[0] - a[0]), h = TILE.L + 0.02;
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = a[0] + (c[0] - a[0]) * u, z = a[1] + (c[1] - a[1]) * u, wave = 0.5 + 0.5 * Math.sin(i * 0.33 + a[0]); k.tube('steel', [[x, y0 - 0.06, z], [x, y0 + rows * h + 0.05, z]], 0.006, '#4a4743', 4);
      for (let r = 0; r < rows; r++) { const q = rnd(); if (q < 0.05) continue; o.position.set(x, y0 + (r + 0.5) * h, z); o.rotation.set(0, yaw + (0.25 + 0.95 * wave) * (r % 2 ? 1 : 0.86) + rr(-0.05, 0.05), 0); o.scale.set(1, (TILE.L - 0.01) / (TILE.show + 0.045), 1); o.updateMatrix(); if (q > 0.8) glass.push(o.matrix.clone()); else { clay.push(o.matrix.clone()); colours.push(col.setHSL(rr(14, 20) / 360, rr(0.44, 0.56), rr(0.44, 0.55)).clone()); } } }
    const fr = new THREE.Matrix4().makeRotationY(yaw).setPosition(a[0], 0, a[1]); for (const y of [y0 - 0.07, y0 + rows * h + 0.03]) k.add('steel', new THREE.BoxGeometry(L, 0.04, 0.05).translate(L / 2, y, 0), '#4a4743', fr); }
  [[clay, M.clay, colours], [glass, M.glasstile, null]].forEach(([L, mat, C]) => { const I = new THREE.InstancedMesh(near, mat, L.length); L.forEach((m, i) => { I.setMatrixAt(i, m); if (C) I.setColorAt(i, C[i]); }); I.computeBoundingSphere(); if (!C) I.renderOrder = 2; root.add(place(I, 'street', { cast: !!C, receive: !!C })); });
}
