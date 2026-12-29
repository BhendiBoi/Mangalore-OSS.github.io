// Large individual blades. One batch per plant goes into the shared kit.
// Points are relative to the foot, +z south. Each plant supplies its own R.
import * as THREE from 'three';
import { LEAN, RICH } from '../lean.js';

const turn = 2.39996;
function offset([x, y, z], a, along, up, across = 0) {
  return [x + along * Math.cos(a) - across * Math.sin(a), y + up, z + along * Math.sin(a) + across * Math.cos(a)];
}
function blades(kit) {
  const pos = [], colors = [], ids = [], tint = new THREE.Color();
  function point(p, color, factor = 1) {
    tint.set(color).multiplyScalar(factor);
    colors.push(tint.r, tint.g, tint.b);
    return pos.push(...p) / 3 - 1;
  }
  function finish() {
    // Separate normals for the back. A blade has to read from below too.
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(ids); g.computeVertexNormals();
    // Kit.add applies the local frame in place. Clone both sides first.
    const back = g.clone(); back.setIndex(ids.slice().reverse()); back.computeVertexNormals();
    kit.add('paint', g); kit.add('paint', back);
  }
  return { point, ids, finish };
}

export function fanCrown(kit, S, R, head, L, count) {
  const { point, ids, finish } = blades(kit), spin = R.r(0, 6.28);
  if (LEAN.on) count = Math.min(14, count);
  for (let i = 0; i < count; i++) {
    const age = i / Math.max(1, count - 1), a = spin + i * turn + R.r(-.13, .13);
    const tilt = S.tilt[0] + age * (S.tilt[1] - S.tilt[0]) + R.r(-.13, .13);
    const start = offset(head, a, .065, .24 - age * .43), long = L * R.r(.85, 1.06);
    const base = offset(start, a, long * S.stalk * Math.cos(tilt), long * S.stalk * Math.sin(tilt));
    kit.tube('paint', [start, base], .034, age > .8 ? S.fibre : '#8c9051', 4, .017);
    const green = R.of(S.green), arc = R.r(...S.arc), folds = LEAN.on ? 12 : R.int(...S.pleats);
    const root = point(base, green, .66), rise = tilt + R.r(.02, .44);
    let last;
    for (let j = 0; j <= folds; j++) {
      const t = arc * (2 * j / folds - 1), r = long * (1 - S.stalk) * (1 - .16 * Math.abs(t));
      const ray = (angle, l, bend) => offset(base, a, l * Math.cos(angle) * Math.cos(rise),
        l * Math.cos(angle) * Math.sin(rise) - bend, l * Math.sin(angle));
      const rim = point(ray(t, r * R.r(.49, .69), j % 2 ? .047 : -.042), green, j % 2 ? .75 : 1.16);
      if (j) {
        const tip = ray(t - arc / folds, r * R.r(.86, 1.05), r * R.r(...S.drop) * (.6 + age));
        const end = point(tip, green, R.r(.63, 1.13));
        ids.push(root, last, rim, last, end, rim);
      }
      last = rim;
    }
  }
  for (let i = 0; i < 13; i++) {
    const a = spin + i * turn;
    kit.tube('paint', [offset(head, a, .085, -.49), offset(head, a, .26, R.r(-.89, -.21))], .062, S.fibre, 4, .019);
  }
  finish();
}

function papaya(kit, S, R, H, W, lean) {
  const { point, ids, finish } = blades(kit), spin = R.r(0, 6.28), radius = R.r(...S.trunk);
  const height = H - .39 * W, stem = t => [lean[0] * t + .074 * Math.sin(t * 3.14), t * height, -lean[1] * t];
  kit.tube('paint', [stem(-.04), stem(.49), stem(1)], radius * 1.23, R.of(S.stem), 9, radius * .72);
  if (!LEAN.on) for (let t = .08; t < .97; t += R.r(...S.gap) / height) {
    const a = spin + t * 38, r = radius * (1.21 - .5 * t);
    const scar = u => offset(stem(t), a + u, r, .02 * Math.abs(u));
    kit.tube('paint', [scar(-.64), scar(0), scar(.64)], .009, '#877657', 3, .007, 3);
  }
  const count = LEAN.on ? 9 : R.int(...S.leaves);
  for (let i = 0; i < count; i++) {
    const age = i / Math.max(1, count - 1), a = spin + turn * i + R.r(-.16, .16), r = W * R.r(...S.reach);
    const foot = stem(1 - age * .29 * W / height), reach = r * (.62 + .38 * Math.sin(Math.PI * age));
    const base = offset(foot, a, reach, W * (.39 - age * age * .98 + R.r(-.054, .038)));
    kit.tube('paint', [foot, offset(foot, a, reach * .52, (base[1] - foot[1]) * .5 + .064), base], .014, S.stalk, 4, .008, 3);
    const green = R.of(S.green), lobes = LEAN.on ? 7 : R.int(...S.lobes), mid = point(base, S.stalk);
    // Each lobe has a raised midrib, two smaller points and deep sinuses.
    for (let j = 0; j < lobes; j++) {
      const v = 2 * j / (lobes - 1) - 1, angle = a + v * 2.52;
      const len = W * (.441 - .102 * Math.abs(v)) * R.r(.84, 1.11);
      const dip = S.drop[0] + age ** 2 * S.drop[1], spread = 2.51 / (lobes - 1);
      const wave = R.r(-.13, .11);
      const tip = (t, u, ridge) => point(offset(base, angle + u * spread, len * t,
        len * (ridge - dip * t * t + (.21 * Math.cos(angle - a) + wave) * t)), green, ridge ? 1.09 : .85 + .15 * u);
      const vein = tip(.48, 0, .033), end = tip(1, 0, 0);
      for (const sign of [-1, 1]) {
        const edge = [mid, tip(.40, sign, 0), tip(R.r(.51, .67), sign * .96, 0), tip(.54, sign * .56, 0), tip(R.r(.72, .85), sign * .61, 0), tip(.71, sign * .37, 0), end];
        for (let u = 1; u < edge.length; u++) ids.push(vein, edge[sign > 0 ? u - 1 : u], edge[sign > 0 ? u : u - 1]);
      }
    }
  }
  finish();
}

// A new paddle stands rolled up. The outer leaves fold down on each side
// of the midrib, with tears running inward from the margins along veins.
function banana(kit, S, R, H, W, lean) {
  const { point, ids, finish } = blades(kit), spin = R.r(0, 6.28), radius = R.r(...S.trunk);
  const top = [lean[0], H * .62, -lean[1]], count = LEAN.on ? 7 : R.int(...S.leaves);
  kit.tube('paint', [[0, -.18, 0], top], radius * 1.35, R.of(S.stem), 9, radius * .72);
  for (let j = 0; j < 6; j++) {
    // Overlapping old sheaths fade from ochre at the foot to olive.
    const a = spin + j * turn;
    kit.tube('paint', [offset([0, -.07, 0], a, radius, 0), offset(top.map(v => v * .55), a, radius, 0),
      offset(top, a, .065, -.48 + j * .078)], radius * .59, R.of(S.stem), 5, .032, 4);
  }
  for (let i = 0; i < count; i++) {
    const age = i / Math.max(1, count - 1), a = spin + i * turn + R.r(-.21, .21), fresh = i === 0;
    const reach = W * R.r(.83, 1.07) * (fresh ? .26 : 1 - .29 * age ** 3);
    const half = W * R.r(...S.half) * (fresh ? .69 : 1), dry = age > .62 && R() < .6;
    const base = offset(top, a, .06, -age * .48), green = R.of(S.green);
    const line = t => offset(base, a, reach * t, fresh ? H * .38 * t : W * t * (.66 - (.33 + age) * t));
    const N = LEAN.on ? 6 : RICH.on ? 23 : 15;
    kit.tube('paint', [base, line(.32), line(.67), line(1)], .034, S.rib, 4, .006, 8);
    for (const sign of [-1, 1]) {
      let split = 0;
      for (let j = 0; j < N; j++) {
        const t = .16 + .84 * j / N, end = .16 + .84 * (j + 1) / N;
        const torn = split; split = R() < S.tear * (fresh ? .38 : 1 + age) ? R.r(.15, .81) : 0;
        const color = dry && t > R.r(.55, .89) ? R.of(S.dry) : green;
        const rib = point(line(t), green, .98), next = point(line(end), green, 1.13);
        const edge = (u, rip, side) => {
          const width = half * Math.sin((u - .15) * 3.67) ** .34;
          return point(offset(line(u), a, width * (.27 + rip * side), -width * (.23 + .32 * age + rip * side),
            width * sign * (1 - .27 * rip)), color, R.r(.68, 1.05) * (1.19 - .36 * age));
        };
        const l = edge(t, torn, .19), r = edge(end, split, -.19);
        ids.push(rib, l, next, next, l, r);
      }
    }
  }
  finish();
}
// A slender upright axis with the oldest feather leaves curving down.
function plume(kit, S, R, H, W, lean) {
  const { point, ids, finish } = blades(kit), count = LEAN.on ? 13 : R.int(...S.leaves);
  const stem = t => [lean[0] * t, H * t, -lean[1] * t];
  kit.tube('paint', [stem(-.04), stem(.49), stem(.89)], R.r(...S.trunk), R.of(S.stem), 7, .031);
  const spin = R.r(0, 6.28);
  for (let i = 0; i < count; i++) {
    const a = spin + i * turn + R.r(-.2, .2), rank = i / (count - 1), root = stem(.55 + .34 * rank);
    const span = W * R.r(...S.reach) * (1.07 - .48 * rank * rank), arch = R.r(.91, 1.14);
    const loc = (t, u = 0, dy = 0) => offset(root, a, t * span, H * arch * (.24 * t - (.39 - .253 * rank) * t * t) + dy, u);
    kit.tube('paint', [root, loc(.31), loc(.67), loc(1)], .014, '#707538', 4, .004);
    const pairs = LEAN.on ? 11 : R.int(...S.pairs), width = W * R.r(...S.half);
    for (let j = 0; j < pairs; j++) for (const side of [-1, 1]) {
      const t = .125 + .85 * j / pairs, len = (.27 + .73 * Math.sin(Math.PI * t)) * width * side;
      const green = R.of(S.green), value = .79 + .45 * rank, w = .65 / pairs, dy = R.r(-.124, -.067);
      const b = point(loc(t), green, value);
      point(loc(t - w * .42, len * .47, dy * .4), green, value * .8);
      point(loc(t + w * 1.3, len, dy), green, value);
      point(loc(t + w, len * .52, dy * .36), green, value * .86);
      point(loc(t + w * .38, len * .54, dy * .14), green, value * 1.13);
      for (let l = 0; l < 4; l++) ids.push(b + l, b + (l + 1) % 4, b + 4);
    }
  }
  finish();
}
const radial = { banana, papaya, plume };
export function rosette(kit, S, R, e, y, n, H, W, lean) {
  kit.frame(e, y, n);
  radial[S.form](kit, S, R, H, W, lean);
  return [e + lean[0], y + H * .77, n + lean[1], W, H * .23];
}
