// All dimensions in the frame of a wall. The varying marks here stand for
// weathering and folds seen on that surface, not separately surveyed objects.
import * as THREE from 'three';
import { on, len, at, win } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { RICH } from '../../lean.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { xy } from './street.js';
import { damp } from '../../route/weathering.js';
export { damp, bloom, wash } from '../../route/weathering.js';

export const dark = '#282828', iron = '#58514a', chalk = '#eee8d8', rust = '#86443a';
export function start(k, b, h, seed) {
  setSeed(seed);
  return [on(k, b.p[0], b.p[1], h), len(b.p[1], b.p[2])];
}
export function local(k, x, y, z, yaw, f) {
  const m = k.m; k.m = at(k, x, y, z, yaw); f(); k.m = m;
}
// x south along an east facade (z west), reversed along a west facade.
export function spot(k, s, u, west = false) {
  const [e, n] = xy(s, u); k.frame(e, groundHeight(e, n), n, (west ? 75.5 : -104.5) * Math.PI / 180);
}
export function end(k, b, h, north, draw) {
  const i = north ? 3 : 1, m = k.m;
  draw(on(k, b.p[i], b.p[(i + 1) % 4], h)); k.m = m;
}
export function bar(k, pts, r = .021, color = iron) { k.tube('metal', pts, r, color, 6); }
export function bars(k, x, y, z, w, h, color = iron, spacing = .14, rise = .33) {
  const N = Math.ceil(w / spacing);
  for (let i = 0; i <= N; i++) k.box('metal', x + i * w / N - .011, y, z, .022, h, .024, color);
  for (let j = 0, m = Math.ceil(h / rise); j <= m; j++) k.box('metal', x - .012, y + j * h / m, z + .021, w + .024, .023, .021, color);
}
export function shade(k, x, y, z, w, color, moss = false, depth = .61) {
  k.box('conc', x, y, z - .048, w, .102, depth + .048, color, [.038, 0, 0]);
  k.box(moss ? 'algae' : 'plaster', x - .008, y - .034, z + depth - .042, w + .016, .093, .058, moss ? '#97986a' : color);
  if (moss) damp(k, x, y + .06, z + depth + .016, w, .1, '#50523a', .7);
}
export function windowAt(k, x, y, z, w, h, o = {}) {
  const { trim = chalk, hood = trim, moss, nx = 2, grille = false } = o;
  win(k, x, y, w, h, { z, nx, glass: pick(['#394042', '#283335', '#494a45', '#26292a']), frame: trim });
  if (grille) bars(k, x + .04, y + .04, z + .092, w - .08, h - .09, '#46413b', .128, .22);
  if (hood) shade(k, x - .19, y + h + .09, z, w + .38, hood, moss);
  if (o.open) local(k, x, y, z + .1, -1.02, () => win(k, 0, 0, w / nx, h, { frame: trim, nx: 1 }));
}
export function pipe(k, x, z, h, color, r = .054, side = 0) {
  const t = z + r + .067;
  k.tube('paint', [[x, -.17, t], [x, h, t]], r, color, 9);
  for (let y = .2; y < h; y += 1.56) {
    k.tube('paint', [[x, y, t], [x, y + .093, t]], r + .016, color, 9);
    k.box('metal', x - .034, y, z, .067, .055, t - z, '#6d665c');
  }
  if (side) for (let y = 2; y < h; y += 3.2) bar(k, [[x, y, t], [x + side * .14, y + .23, t], [x + side * .61, y + .29, t], [x + side * .7, y + .29, z]], r * .8, color);
}
// A double-sided rippled sheet with pinched upper corners. Used for the
// tightly tied blue tarps as well as short lengths of washing.
export function cloth(k, x, y, z, w, h, color, tie = 0, phase = .2, drape) {
  const full = w > 1, N = drape && RICH.on ? 60 : full ? 42 : 10, M = drape && RICH.on ? 43 : full ? 26 : 5;
  const p = [], index = [], uv = [];
  for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) {
    const a = j / N, b = i / M, wave = Math.sin(a * Math.PI);
    const pull = tie * (.47 * Math.sin(b * Math.PI) + .17 * Math.sin(b * 6 + phase));
    const crease = a - .41 + .15 * Math.sin(phase);
    const crinkle = Math.sin(39 * a + phase + .6 * Math.sin(b * 6)) + .42 * Math.sin(81 * a + b * 4);
    const folds = Math.sin(18 * b + 21 * crease * crease + phase) * Math.sin(b * Math.PI);
    if (drape) {
      const [dx, dy, dz] = drape(a, b, wave);
      const wrinkle = Math.sin(61 * a + 27 * b + 3 * crinkle) + Math.cos(72 * b - 17 * a + folds);
      p.push(x + w * a + dx, y - h * b + dy + .014 * b * wrinkle,
        z + dz + (.005 + .009 * b * b) * wrinkle + .013 * crinkle);
    } else p.push(x + w * (a + (.5 - a) * pull) + .019 * b * Math.sin(7 * b + phase),
      y - h * b - wave * (.045 + tie * (phase === 4 ? 1.54 : .69)) * (1 - b) + .04 * b * Math.sin(11 * a + phase),
      z + .024 * crinkle + tie * (.139 * folds + .61 * wave) + .062 * b);
    uv.push(a * w, (1 - b) * h);
    if (i && j) { const n = p.length / 3 - 1, m = n - N - 1; index.push(m - 1, n - 1, n, m - 1, n, m); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index); g.computeVertexNormals();
  // Kit.add moves its argument to world coordinates in place.
  const back = g.clone(); back.setIndex(index.reverse()); back.computeVertexNormals();
  k.add('plaster', g, color); k.add('plaster', back, color);
}
export function washing(k, x, y, z, w, list) {
  bar(k, [[x, y, z], [x + w / 2, y - .075, z], [x + w, y, z]], .009, '#4e4b46');
  list.forEach((color, i) => {
    const q = (i + .5) / list.length, width = Math.min(.81, w / list.length * rr(.62, .96));
    cloth(k, x + w * q - width / 2, y - .075 * Math.sin(q * Math.PI), z, width, rr(.42, .94), color, 0, i);
  });
}
