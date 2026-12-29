// Measured in the local frame of the wall. The two sides of the Police
// Lane gate and the flats use the same local variations of runoff and moss.
import * as THREE from 'three';
import { RICH } from '../lean.js';
import { rr } from '../surfaces.js';

function film(k, p, color, index) {
  const g = new THREE.BufferGeometry(), uv = [];
  for (let i=0; i<p.length; i+=3) uv.push(p[i],p[i+1]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color,3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(index); g.computeVertexNormals(); k.add('plaster',g);
}
// Irregular thin films of damp, with a common top and tapering runoff.
// One indexed, vertex-coloured mesh per patch.
export function damp(k, x, y, z, w, fall, color = '#756957', strength = 1) {
  const detail = RICH.on ? 1 : .55, sign = Math.sign(fall);
  const pos = [], colors = [], id = [], col = new THREE.Color(color);
  // Runoff collects below the lip. Long streaks break into much smaller
  // islands as they dry. Keep the thin bands in the plane of the wall.
  const count = Math.ceil((w * 15 + 3) * strength * detail);
  for (let i = 0; i < count; i++) {
    const u = rr(.01,.99), mid = x + w * u, depth = rr(.002,.006);
    const size = Math.min(w * .084, rr(.008,.054)) * (.44 + .55 * Math.sin(u * Math.PI));
    const drop = Math.min(Math.abs(fall), 4.7) * rr(.16,.96) * (.59 + .39 * Math.cos(u * 15 + x));
    const top = y - sign * rr(0,.068) * Math.min(1, Math.abs(fall));
    const value = rr(1.19,2.4);
    let joined = true;
    const steps = drop < .19 ? 2 : drop < .46 ? 4 : 6;
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, r = size * (1 - .78 * t) * rr(.33,1.3);
      const center = mid + .011 * Math.sin(23 * t + u * 13);
      const c = col.clone().multiplyScalar(value * (.71 + .87 * t) * rr(.79,1.19));
      for (const side of [-1,1]) {
        pos.push(center + side * r, top - sign * t * drop, z + depth);
        colors.push(c.r, c.g, c.b);
      }
      if (j && joined) {
        const a = pos.length / 3 - 2;
        id.push(a - 2, a, a - 1, a - 1, a, a + 1);
      }
      joined = rr(0,1) > t * .58;
    }
  }
  film(k, pos, colors, fall < 0 ? id.reverse() : id);
}
// Ragged areas of discoloured plaster. A broken mass with small islands
// around it, lighter at the edges. No photo material is used.
export function bloom(k, x, y, z, w, h, color = '#786651', rim = '#bc9981') {
  const detail = RICH.on ? 18 : 11, N = Math.ceil(w * detail), M = Math.ceil(h * detail), p = [], c = [], tris = [];
  const dark = new THREE.Color(color), edge = new THREE.Color(rim), field = [];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
    const u = i / N - .5, v = j / M - .5, t = p.length / 3;
    const d = 2.15 * Math.hypot(u + .09 * Math.sin(9 * v), v + .04 * Math.cos(13 * u));
    const a = d + .09 * Math.sin(17 * u + 13 * v + x) + .14 * Math.cos(24 * v - 21 * u + y) + rr(-.45, .45);
    field.push(a);
    const tint = dark.clone().lerp(edge, Math.min(1, Math.max(0, .83 * a + .17))).multiplyScalar(rr(.76, 1.33));
    p.push(x + w * (u + rr(-.24, .24) / N), y + h * (v + rr(-.24, .24) / M), z);
    c.push(tint.r, tint.g, tint.b);
    if (!i || !j) continue;
    const b = t - N - 1;
    // Alternate diagonals to avoid diagonal teeth along all the edges.
    if ((i+j)%2) {
      if (field[b-1]+field[b]+field[t-1] < 2.51) tris.push(b-1,b,t-1);
      if (field[b]+a+field[t-1] < 2.53) tris.push(b,t,t-1);
    } else {
      if (a + field[b] + field[b - 1] < 2.53) tris.push(b - 1, b, t);
      if (a + field[t - 1] + field[b - 1] < 2.55) tris.push(b - 1, t, t - 1);
    }
  }
  if (!tris.length) return;
  film(k, p, c, tris);
}
const cellOf = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
function soft(x, y, s) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (cellOf(i, j, s) * (1 - a) + cellOf(i + 1, j, s) * a) * (1 - b) + (cellOf(i, j + 1, s) * (1 - a) + cellOf(i + 1, j + 1, s) * a) * b; }
const cloud = (x, y, s) => .55 * soft(x, y, s) + .3 * soft(x * 2.1 + 4, y * 2.1, s + 1) + .15 * soft(x * 4.7, y * 4.7 + 9, s + 2);
/** What fifteen monsoons do to a painted wall, over a whole face at once: grey-black mildew that runs down from the top, red splash and green at the foot, faded and patched paint between.
 * Smooth, unlike damp() and bloom(), which lie on top of it. top: height the water comes from, foot: height of the ground, mildew, splash, fade: how much of each; blotch: patches rather than runs. Level full only; draws nothing from the shared random row. */
export function wash(k, x, y, z, w, h, color, { top = y + h, foot = y, mildew = .6, splash = .6, fade = .5, seed = 1, reach = 2.4, soot = '#4d4a40', mud = '#7d5a40', green = '#5b6040', blotch = .4 } = {}) {
  if (!RICH.on) return;
  const N = Math.max(2, Math.ceil(w / .13)), M = Math.max(2, Math.ceil(h / .17)), p = [], c = [], id = [], base = new THREE.Color(color), S = new THREE.Color(soot), B = new THREE.Color(mud), G = new THREE.Color(green), q = new THREE.Color();
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
    const u = x + w * i / N, v = y + h * j / M, down = top - v, up = v - foot;
    const run = (soft(u * 2.6, v * .22, seed) * .62 + soft(u * 6.1, v * .5, seed + 3) * .38) * (1 - blotch) + cloud(u * 1.3, v * 1.1, seed + 5) * blotch, spread = cloud(u * .42, v * .5, seed + 7);
    const black = Math.min(1, Math.max(0, run * 1.75 - .52) * Math.exp(-Math.max(0, down) / reach) * 1.25 + Math.max(0, spread - .6) * 1.7 * (.4 + .6 * run)) * mildew;
    const low = Math.exp(-Math.max(0, up) / .42) * (.45 + .75 * soft(u * 1.7, v, seed + 11)) * splash, moss = Math.exp(-Math.max(0, up) / .9) * Math.max(0, soft(u * .8, v * .7, seed + 17) - .4) * 1.3 * splash;
    q.copy(base).multiplyScalar(1 + fade * (.3 * (cloud(u * .8, v * .8, seed + 23) - .5) + .12 * (soft(u * 7, v * 7, seed + 29) - .5)));
    q.lerp(B, Math.min(.85, low)).lerp(G, Math.min(.7, moss)).lerp(S, Math.min(.88, black));
    p.push(u, v, z + .0018); c.push(q.r, q.g, q.b); if (i && j) { const a = p.length / 3 - 1, b = a - N - 1; id.push(b - 1, b, a, b - 1, a, a - 1); }
  }
  film(k, p, c, id);
}
