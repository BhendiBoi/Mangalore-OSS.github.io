// Draws the roads that go on past the last barricades (goeson.js), in plain form and light: kerbs, a divider with bushes, yard walls with gaps for lanes, palms and trees as cards behind them. The houses there are those of the far town (src/far.town.build.js), the ground is laid by src/route/ground.js.
// ESTIMATED through and through: nobody looked at a picture of these stretches. Nothing here is in a list, a count or the data set. For computers.
import * as THREE from 'three';
import { getSeed, setSeed, rr, rnd } from '../textures.js';
import { place } from '../reveal.js';
import { terrainHeight } from '../terrain.js';
import { SIDE, around } from '../route/roads.js';
import { BUILDINGS } from './index.js';

const inside = (p, e, n) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > n) !== (p[j][1] > n) && e < (p[j][0] - p[i][0]) * (n - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
/** cards(root, kind, list, ratio): the far trees of src/far.js. */
export function buildGoesOn(root, cards) {
  const L = SIDE.filter((R) => R.goesOn); if (!L.length) return; const was = getSeed(); setSeed(9127);
  const pos = [], nor = [], col = [], idx = [], C = new THREE.Color(), T = { broad: [], fine: [], banyan: [], palm: [] };
  /** An upright strip from a to b, w wide, from y0 to y1 above the ground: top and both long sides. */
  const bar = (a, b, w, y0, y1, c) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) return; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], r = [u[1], -u[0]], ha = terrainHeight(...a), hb = terrainHeight(...b); C.set(c).multiplyScalar(rr(0.9, 1.06));
    const face = (v, n) => { const o = pos.length / 3; for (const [e, h, q] of v) { pos.push(e, h, -q); nor.push(n[0], n[1], -n[2]); col.push(C.r, C.g, C.b); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }, P = (q, h, s, y) => [q[0] + r[0] * s * w / 2, h + y, q[1] + r[1] * s * w / 2];
    face([P(a, ha, 1, y1), P(b, hb, 1, y1), P(b, hb, -1, y1), P(a, ha, -1, y1)], [0, 1, 0]); face([P(a, ha, 1, y0), P(b, hb, 1, y0), P(b, hb, 1, y1), P(a, ha, 1, y1)], [r[0], 0, r[1]]); face([P(b, hb, -1, y0), P(a, ha, -1, y0), P(a, ha, -1, y1), P(b, hb, -1, y1)], [-r[0], 0, -r[1]]); face([P(a, ha, -1, y0), P(a, ha, 1, y0), P(a, ha, 1, y1), P(a, ha, -1, y1)], [-u[0], 0, -u[1]]); };
  const free = (e, n, m) => { const q = around(e, n)[0]; return !(q && q.gap < m) && !BUILDINGS.some((b) => Math.abs(b.p[0][0] - e) < 60 && Math.abs(b.p[0][1] - n) < 60 && inside(b.p, e, n)); }, KERB = ['#3b3a34', '#9c8440'], GREY = '#8d877c';
  for (const R of L) {
    const at = (s, x) => R.at(Math.min(R.length, s), x).slice(0, 2);
    for (const [x, near] of [[-R.left, 1], [R.right, 1], ...(R.divider ? [[-R.divider, 1], [R.divider, 1]] : [])]) for (let s = 1.5, i = 0; s < R.length - 1; s += near && s < 70 ? 1 : 6, i++) bar(at(s, x), at(s + (s < 70 ? 1 : 6), x), 0.2, -0.25, 0.17, s < 70 ? KERB[i % 2] : GREY); // painted stones as far as one can tell them apart
    if (R.divider) for (let s = 1.5; s < R.length - 6; s += 6) { bar(at(s, 0), at(s + 6, 0), R.divider * 2 - 0.2, -0.2, 0.13, '#7d5a42'); if (rnd() < 0.8) { const [e, n] = at(s + rr(0, 5), 0); T[rnd() < 0.5 ? 'fine' : 'broad'].push({ e, n, h: terrainHeight(e, n) - 0.35, s: rr(1.5, 2.4), c: rr(0.6, 0.95) }); } }
    for (const [sg, w, off] of [[-1, R.left, R.walls[0]], [1, R.right, R.walls[1]]]) for (let s = R.wallsFrom?.[sg < 0 ? 0 : 1] ?? 3; s < R.length - 8;) { // a wall for each yard, now and then a lane or a gate between two
      const l = rr(9, 22), h = rr(1.3, 2), c = ['#b9b0a0', '#a39a8c', '#c4b28c', '#8a7f74', '#a8705a'][Math.floor(rnd() * 5)], x = sg * (w + off); for (let q = s; q < Math.min(R.length, s + l) - 0.5; q += 4) { const a = at(q, x), b = at(Math.min(s + l, q + 4), x); if (free(...a, 0.4) && free(...b, 0.4)) bar(a, b, 0.22, -0.6, h, c); }
      for (let q = s + rr(0, 5); q < s + l; q += rr(6, 13)) { const [e, n] = at(q, sg * (w + off + rr(2.6, 8))); if (!free(e, n, 3)) continue; const kind = ['palm', 'broad', 'palm', 'fine', 'broad', 'banyan'][Math.floor(rnd() * 6)]; T[kind].push({ e, n, h: terrainHeight(e, n) - 0.4, s: kind === 'palm' ? rr(10, 16) : rr(7, 13), c: rr(0.6, 0.95) }); }
      s += l + (rnd() < 0.4 ? rr(3, 6) : rr(0.3, 1.2)); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide }); m.userData = { macro: 0.5 }; const M = place(new THREE.Mesh(g, m), 'far', { cast: false }); M.name = 'goeson'; root.add(M);
  for (const k in T) if (T[k].length) cards(root, k, T[k], k === 'palm' ? 0.95 : 1.02).name = 'fartrees'; // the far town takes away what would grow through one of its roofs
  setSeed(was);
}
