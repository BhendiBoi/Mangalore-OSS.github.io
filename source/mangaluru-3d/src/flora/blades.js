// Leaves with a shape of their own, for plants one walks right past. A leaf card (card() in tree.js) is one flat picture of a hundred leaves: from a few metres
// it reads as a plate, and from its edge as a streak. Here every leaf is two to four triangles, set round a short twig and folded or bent as on the species.
// One bunch is one instance and lies in the unit square of the card it replaces, the outside of the crown along +z (hanging and standing bunches keep y upright),
// so the far version made by src/lightbake.js still works with the card of the same species.
// Used at the level full only, and only for trees that ask for it with `blades: true`.
import * as THREE from 'three';
import { TREES } from './species.js';
import { own } from './palm.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 0, 1), hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;
// Outlines: pairs [along, half width] between foot and tip. The last pair may be the tip itself.
const OUTLINE = {
  blade: [[.42, .5]],
  oval: [[.3, .46], [.7, .4]],
  heart: [[.08, .42], [.34, .56], [.68, .17]],
  spoon: [[.34, .2], [.66, .47], [.9, .4]],
  leaflet: [[.45, .5]],
};
/** A bag of leaves that becomes one geometry. */
function bag(R) {
  const pos = [], nor = [], uv = [], col = [], id = [];
  /** foot, direction (unit), face (roughly the upper side), length, width, sag: how far the tip falls towards -z or -y (down), tone, strip of the picture. */
  function leaf(foot, dir, face, l, w, { shape = 'blade', sag = V(0, 0, 0), tone = 1, strip = 0, out = UP, soft = .6 } = {}) {
    const side = V().crossVectors(dir, face).normalize(), f = V().crossVectors(side, dir).normalize(), n = f.clone();
    if (n.dot(out) < 0) n.negate();
    n.lerp(out, soft).normalize();
    const at = (t, q) => foot.clone().addScaledVector(dir, t * l).addScaledVector(side, q * w).addScaledVector(f, Math.abs(q) * w * .34).addScaledVector(sag, t * t * l);
    const put = (p, t, q) => {
      pos.push(p.x, p.y, p.z);
      const m = n.clone().addScaledVector(side, q * .55).normalize(); nor.push(m.x, m.y, m.z);
      uv.push((strip + .5 + q * .92) / 4, .02 + t * .96);
      const c = tone * (.8 + .26 * t); col.push(c, c, c * (1.03 - .1 * t)); return pos.length / 3 - 1;
    };
    const foot0 = put(at(0, 0), 0, 0); let L = foot0, M = foot0;
    for (const [t, q] of OUTLINE[shape]) {
      const a = put(at(t, -q), t, -q), b = put(at(t, q), t, q);
      if (L === M) id.push(L, b, a); else id.push(L, M, b, L, b, a); L = a; M = b;
    }
    const tip = put(at(1, 0), 1, 0); id.push(L, M, tip);
  }
  /** A thin twig, three sided, drawn in the brown strip of the picture. */
  function twig(a, b, r) {
    const d = b.clone().sub(a).normalize(), s = V().crossVectors(d, Math.abs(d.z) < .9 ? UP : V(1, 0, 0)).normalize(), s0 = pos.length / 3;
    for (const [p, k] of [[a, r], [b, r * .5]]) for (const q of [-1, 1]) { pos.push(p.x + s.x * k * q, p.y + s.y * k * q, p.z + s.z * k * q); nor.push(0, .3, .95); uv.push(3.5 / 4, .5); col.push(.8, .8, .8); }
    id.push(s0, s0 + 1, s0 + 3, s0, s0 + 3, s0 + 2);
  }
  function done() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(id); return g;
  }
  return { leaf, twig, done, R };
}
const ball = (R, a, up) => V(Math.cos(a) * Math.cos(up), Math.sin(a) * Math.cos(up), Math.sin(up)); // a: round the axis, up: towards the outside

/** The bunch of one species, from the numbers of its leaf card. */
function bunch(S, seed) {
  const P = S.leaf, R = own(seed, 77), B = bag(R), k = 1 / 512, l = P.l * k, w = P.w * k * 1.12;
  if (P.shape === 'hanging') { // a hanging twig with leaves to both sides, the lowest flaring out
    const z = V(0, 0, 1);
    for (let j = 0; j < 2; j++) {
      const x0 = j ? .16 : -.12, lean = j ? .1 : -.05, y0 = .5 - j * .13, y1 = -.22 + j * .06; B.twig(V(x0 * .3, y0, -.05), V(x0 + lean, y1, .03), .006);
      for (let i = 0; i < 12; i++) {
        const t = i / 11, q = i % 2 ? 1 : -1, foot = V(x0 * (.3 + .7 * t) + lean * t, y0 + (y1 - y0) * t, .03 * t), a = R.r(.28, .95) * (1.12 - .45 * t);
        const dir = V(q * Math.sin(a), -Math.cos(a), R.r(-.35, .55)).normalize();
        B.leaf(foot, dir, V(R.r(-.5, .5), .2, 1).normalize(), l * R.r(1, 1.35), w * R.r(1.1, 1.5), { sag: V(0, -.22, 0), tone: R.r(.78, 1.22), strip: R() < .2 ? 1 : R() < .3 ? 2 : 0, out: z, soft: .5 });
      }
    }
    return B.done();
  }
  if (P.shape === 'feather') { // long leaves of small leaflets in pairs
    const L = Math.max(l * 1.7, .05), W = Math.max(w * 1.6, .019);
    for (let j = 0; j < 4; j++) {
      const a = j * 1.62 + R.r(-.4, .4), up = R.r(-.25, .75), dir = ball(R, a, up), foot = V(R.r(-.06, .06), R.r(-.06, .06), R.r(-.1, .05)), len = R.r(.4, .52), tone = R.r(.8, 1.2), strip = R() < .25 ? 1 : 0;
      const at = (t) => foot.clone().addScaledVector(dir, t * len).add(V(0, 0, -.2 * t * t * len * 1.6)), side = V().crossVectors(dir, UP).normalize(); B.twig(foot, at(.95), .005);
      for (let i = 0; i < 8; i++) { const t = .2 + .8 * i / 7.4, p = at(t); for (const q of [-1, 1]) { const d = side.clone().multiplyScalar(q).addScaledVector(dir, .55).add(V(0, 0, R.r(-.3, .05))).normalize(); B.leaf(p, d, UP, L * (1.15 - .5 * Math.abs(t - .5)) * 1.3, W * 1.25, { shape: 'leaflet', tone: tone * R.r(.86, 1.14), strip, soft: .55 }); } }
    }
    return B.done();
  }
  if (P.shape === 'rosette') { // tufts at the ends of short twigs
    const tufts = P.spoon ? 3 : 4, n = P.spoon ? 7 : 8;
    for (let j = 0; j < tufts; j++) {
      const a0 = j * 6.283 / tufts + R.r(-.4, .4), c = V(Math.cos(a0) * R.r(.17, .28), Math.sin(a0) * R.r(.17, .28), R.r(-.12, .14)), tone = R.r(.82, 1.16), strip = R() < .28 ? 1 : 0; B.twig(V(0, 0, -.22), c, .009);
      for (let i = 0; i < n; i++) { // the older leaves of a tuft fall back, the last ones stand up
        const a = i * 2.39996 + R.r(-.3, .3), up = P.spoon ? .1 + .5 * i / n : P.droop ? -.75 + 1.35 * i / n : -.2 + .9 * i / n, dir = ball(R, a, up);
        B.leaf(c, dir, ball(R, a, up + 1.57), l * R.r(.95, 1.3), w * R.r(1, 1.3), { shape: P.spoon ? 'spoon' : 'blade', sag: V(0, 0, P.droop ? -.42 : -.16), tone: tone * R.r(.84, 1.16), strip: R() < .2 ? 2 : strip, soft: .5 });
      }
    }
    return B.done();
  }
  // leaves one after the other along a few twigs
  const twigs = P.heart ? 3 : 4, n = P.heart ? 5 : P.l > 90 ? 4 : 6;
  for (let j = 0; j < twigs; j++) {
    const a = j * 6.283 / twigs + R.r(-.45, .45), dir = ball(R, a, R.r(-.1, .6)), foot = V(R.r(-.05, .05), R.r(-.05, .05), R.r(-.16, 0)), len = .46 - l * .4, tone = R.r(.82, 1.18), strip = R() < .28 ? 1 : 0, side = V().crossVectors(dir, UP).normalize(); B.twig(foot, foot.clone().addScaledVector(dir, len), .007);
    for (let i = 0; i <= n; i++) {
      const t = (i + .7) / (n + .7), q = i % 2 ? 1 : -1, p = foot.clone().addScaledVector(dir, t * len), d = i === n ? dir.clone() : dir.clone().multiplyScalar(.62).addScaledVector(side, q * .85);
      d.z += P.heart ? R.r(-1.9, -.6) : R.r(-.42, .2); d.normalize();
      B.leaf(p, d, P.heart ? ball(R, a, R.r(.2, .8)) : UP.clone().add(V(R.r(-.4, .4), R.r(-.4, .4), 0)).normalize(), l * R.r(1.05, 1.4), w * R.r(1.05, 1.3), { shape: P.heart ? 'heart' : P.l > 90 ? 'oval' : 'blade', sag: V(0, 0, -.18), tone: tone * R.r(.84, 1.16), strip: R() < .2 ? 2 : strip, soft: .5 });
    }
  }
  return B.done();
}
/** Four opaque strips: two greens, a young leaf, bark. The midrib and side veins are drawn, the outline is the geometry's. */
function strips(P, seed, bark = '#6d5c48') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'), R = own(seed, 9), mid = (r) => (r[0] + r[1]) / 2, [H, S, L] = P.green, Y = P.young || [[62, 76], [42, 54]];
  for (let j = 0; j < 4; j++) {
    const [h, s, l] = j === 0 ? [mid(H), mid(S), mid(L)] : j === 1 ? [H[0] + 2, S[1], L[1]] : j === 2 ? [(mid(Y[0]) + H[0]) / 2, mid(Y[1]) * .92, L[1] * 1.12] : [0, 0, 0], x0 = j * 64; x.save(); x.beginPath(); x.rect(x0, 0, 64, 256); x.clip();
    if (j === 3) { x.fillStyle = bark; x.fillRect(x0, 0, 64, 256); x.restore(); continue; }
    const g = x.createLinearGradient(x0, 0, x0 + 64, 0); for (const [t, v] of [[0, .86], [.46, 1.1], [.5, 1.18], [.54, .9], [1, 1.06]]) g.addColorStop(t, hsl(h, s, l * v)); x.fillStyle = g; x.fillRect(x0, 0, 64, 256);
    x.lineWidth = 1.4; x.strokeStyle = hsl(h - 9, s * .8, l * 1.3); for (let i = 0; i < 13; i++) for (const q of [-1, 1]) { x.beginPath(); x.moveTo(x0 + 32, 256 - i * 19); x.lineTo(x0 + 32 + q * 32, 256 - i * 19 - 26); x.stroke(); }
    x.lineWidth = 3; x.strokeStyle = hsl(h - 12, s * .75, l * 1.5); x.beginPath(); x.moveTo(x0 + 32, 256); x.lineTo(x0 + 32, 8); x.stroke();
    for (let i = 0; i < 60; i++) { x.fillStyle = `hsl(${h - R.r(5, 34)} ${s * .7}% ${l * R.r(.6, 1.5)}% / .25)`; x.fillRect(x0 + R.r(0, 62), R.r(0, 254), R.r(1, 4), R.r(1, 6)); } x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const made = {}, stuff = (map, kind, sway = true) => { const m = new THREE.MeshStandardMaterial({ map, vertexColors: true, side: THREE.DoubleSide, roughness: .82, metalness: 0, envMapIntensity: 1 }); m.userData = { foliage: true, sway, kind }; return m; };
/** Shape and material of the bunches of a species. The material names the card kind for the far version. */
export const solid = (kind) => (made[kind] ||= { shape: bunch(TREES[kind], kind.length * 17 + 5), leaf: stuff(strips(TREES[kind].leaf, kind.length * 31), `tree-${kind}`) });

// ---- the ground ---------------------------------------------------------------
const FIELD = { green: [[84, 102], [38, 50], [22, 34]], young: [[66, 78], [38, 46]] }, WEED = { green: [[84, 104], [38, 52], [24, 37]], young: [[66, 82], [44, 56]] };
/** `sod`: grass blades from one foot, one unit high, the foot at y = 0. `weed`: a low plant with oval leaves on a few stems. `seedling`: a flat rosette. */
function low(kind) {
  const R = own(kind.length * 13, 3), B = bag(R), y = V(0, 1, 0);
  if (kind === 'sod') for (let i = 0; i < 17; i++) {
    const a = i * 2.39996 + R.r(-.4, .4), out = R.r(.08, .62), foot = V(Math.cos(a) * R.r(0, .34), -.03, Math.sin(a) * R.r(0, .34)), dir = V(Math.cos(a) * out, 1, Math.sin(a) * out).normalize(), h = R.r(.5, 1.12);
    B.leaf(foot, dir, V(Math.cos(a), .3, Math.sin(a)).normalize(), h, R.r(.035, .062), { sag: V(Math.cos(a) * .42, -.3 * out - .06, Math.sin(a) * .42), shape: 'blade', tone: R.r(.78, 1.22), strip: i % 6 === 0 ? 2 : i % 2, out: y, soft: .72 });
  } else for (let j = 0, m = kind === 'weed' ? 5 : 3; j < m; j++) {
    const a = j * 2.51 + R.r(-.4, .4), tall = kind === 'weed' ? R.r(.6, 1) : .16, tip = V(Math.cos(a) * .36, tall, Math.sin(a) * .36), foot = V(Math.cos(a) * .05, 0, Math.sin(a) * .05); if (kind === 'weed') B.twig(foot, tip, .012);
    for (let i = 0; i < 7; i++) { const t = (i + 1) / 7, b = a + i * 2.2, p = foot.clone().lerp(tip, t), d = V(Math.cos(b), R.r(-.1, .5), Math.sin(b)).normalize(); B.leaf(p, d, V(-Math.cos(b) * .3, 1, -Math.sin(b) * .3).normalize(), R.r(.2, .33), R.r(.13, .19), { shape: 'oval', sag: V(0, -.2, 0), tone: (.7 + .4 * t) * R.r(.86, 1.14), strip: i > 4 ? 2 : i % 2, out: y, soft: .55 }); }
  }
  return B.done();
}
export const LOW = ['sod', 'weed', 'seedling'];
export const ground = (kind) => (made[kind] ||= { shape: low(kind), leaf: stuff(strips(kind === 'sod' ? FIELD : WEED, kind.length * 7, '#6f7440'), 'grass') });
