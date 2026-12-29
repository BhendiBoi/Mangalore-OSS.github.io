// Leafy trees grown from the numbers in species.js. First the ends of the branches are spread over the crown, then the wood grows towards them: a limb leads to all ends of its share,
// parts in two, and again, thinner each time, until every end has its twig. So the outline is the species and the branching is the tree's own.
// Every tree draws from the place it stands on (own() in palm.js), never from the shared random row: a new tree moves nothing else.
import { trunk } from './trunks.js';
import * as THREE from 'three';
import { rosette } from './radial.js';
import { TREES } from './species.js';
import { own } from './palm.js';
import { RICH } from '../lean.js';
import { solid } from './blades.js';
import { place } from '../reveal.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), hsl = (h, s, l) => `hsl(${h.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}%)`, N = 512;
function blade(x, l, w, h, s, L) { const g = x.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, hsl(h, s, L)); g.addColorStop(0.47, hsl(h - 4, s, L * 1.18)); g.addColorStop(0.53, hsl(h, s, L * 0.92)); g.addColorStop(1, hsl(h - 3, s, L * 1.12)); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(w * 0.62, l * 0.18, w * 0.56, l * 0.72, 0, l); x.bezierCurveTo(-w * 0.56, l * 0.72, -w * 0.62, l * 0.18, 0, 0); x.fill(); }
// Peepal. Slender stalk, two basal lobes and a long taper beyond the blade.
function heart(x, l, w, h, s, L) {
  x.save(); x.scale(w, l);
  x.strokeStyle = hsl(h - 18, s, L * 1.31); x.lineWidth = .026;
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, .28); x.stroke();
  x.fillStyle = hsl(h, s, L); x.beginPath(); x.moveTo(0, .26);
  x.bezierCurveTo(-.39, .03, -.66, .43, -.31, .57);
  x.bezierCurveTo(.04, .74, -.12, .78, .08, 1);
  x.bezierCurveTo(.01, .77, .09, .69, .31, .57);
  x.bezierCurveTo(.69, .36, .34, .06, 0, .26); x.fill();
  x.beginPath(); x.moveTo(0, .26); x.lineTo(.015, .73); x.stroke(); x.restore();
}
// A spoon-shaped blade, with its broadest part near the rounded tip.
function almond(x, l, w, h, s, L) {
  const g = x.createLinearGradient(-w / 2, 0, w / 2, 0);
  for (const [t, v] of [[0, .74], [.48, 1.12], [.51, .88], [1, 1.17]]) g.addColorStop(t, hsl(h, s, L * v));
  x.fillStyle = g; x.beginPath(); x.moveTo(0, 0);
  x.bezierCurveTo(.47*w, .32*l, .86*w, l, 0, l);
  x.bezierCurveTo(-.78*w, l, -.49*w, .41*l, 0, 0); x.fill();
  x.lineWidth = 1.2; x.strokeStyle = hsl(h - 12, s, L * 1.19);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, l * .93);
  for (let j = 1; j <= 5; j++) for (const sign of [-1, 1]) {
    const y = j * .135 * l;
    x.moveTo(0, y); x.lineTo(sign * Math.sin(j * .41) * w * .35, y + l * .14);
  }
  x.stroke();
}
// Branchlets hang as a group. The centre of each spray is shaded and the
// last few leaves flare out before falling back towards the ground.
function hangingSprays(x, P, R, tone) {
  for (let j = 0; j < P.sprays; j++) {
    const a = j * 2.4, r = R.r(65, 156), cx = N/2 + Math.cos(a)*r, cy = 184 + Math.sin(a)*r;
    x.strokeStyle = '#534e33'; x.lineWidth = 3; x.beginPath(); x.moveTo(N/2, 92);
    x.quadraticCurveTo(cx, cy - 71, cx, cy + 40); x.stroke();
    const col = tone(.71 + j * .045);
    for (let i = 0; i < P.n; i++) {
      const f = i / P.n, side = i % 2 ? 1 : -1;
      x.save(); x.translate(cx + side * R.r(0, 14), cy + 58 - f * 75);
      x.rotate(side * (.15 + f * .64) + R.r(-.25, .25));
      blade(x, P.l * R.r(.76, 1.12), P.w * R.r(.78, 1.25), col[0], col[1], col[2] * R.r(.77, 1.28));
      x.restore();
    }
  }
}
function panicle(x, P, R) {
  // The purple flowers sit on short side stalks. Brown seed capsules
  // remain under the newest buds on the same upright stem.
  for (let j = 0; j < 3; j++) {
    const dx = (j-1)*121, top = j === 1 ? 39 : R.r(94,149);
    x.strokeStyle = '#6e6945'; x.lineWidth = 6;
    x.beginPath(); x.moveTo(256,482); x.lineTo(256+dx,top); x.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i/13, u = 256+dx*(1-t), v = top + t*(440-top), side = i%2 ? 1 : -1;
      const a = u + side*R.r(21,83)*(.51 + t), b = v-R.r(7,31);
      x.beginPath(); x.moveTo(u,v); x.lineTo(a,b); x.stroke();
      if (t > .68 || R() < .16) {
        x.fillStyle = '#774f38'; x.beginPath(); x.arc(a,b,10,0,6.283); x.fill();
        continue;
      }
      x.save(); x.translate(a,b);
      for (let k = 0; k < 6; k++) {
        x.rotate(1.047);
        x.fillStyle = hsl(R.r(...P.hue), R.r(39,62), R.r(52,74));
        x.beginPath(); x.moveTo(0,0);
        x.bezierCurveTo(-31,-13,-13,-31,-6,-23);
        x.bezierCurveTo(15,-40,24,-14,0,0); x.fill();
      }
      x.restore();
    }
  }
}

function flatPods(kit, G, R, tips, count) {
  for (let i = 0; i < count;) {
    const t = R.of(tips), n = Math.min(count-i, R.int(...G.count));
    for (let j = 0; j < n; j++) {
      const l = R.r(...G.length), w = R.r(...G.width);
      const g = new THREE.SphereGeometry(1, 5, 5);
      g.scale(w/2, l/2, .006);
      g.translate(0,-l/2,0); g.rotateZ(R.r(.08,.74)); g.rotateY(j*2.4+i);
      g.translate(t.x,t.y,t.z); kit.add('paint',g,R.of(G.brown));
    }
    i += n;
  }
}

/** The picture on one leaf card: a few twigs as they grow on this species. feather: small leaflets in pairs; rosette: stars of leaves at the twig ends; sprig: leaves along the twigs; hanging: long leaves that hang. */
function card(P, seed) {
  const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), R = own(seed, 5), tone = (d) => { const y = P.young && R() < P.young[2]; return [R.r(...(y ? P.young[0] : P.green[0])), R.r(...(y ? P.young[1] : P.green[1])), R.r(...P.green[2]) * d * (y ? 1.35 : 1)]; };
  if (P.shape === 'feather') for (let k = 0; k < P.twigs * 3; k++) { // three layers, the lowest darkest
    const d = 0.66 + 0.4 * k / (P.twigs * 3), a = k * 2.399 + R.r(-0.3, 0.3), r0 = R.r(0, 70), len = R.r(120, 205), bend = R.r(-0.5, 0.5); let px = N / 2 + Math.cos(a) * r0, py = N / 2 + Math.sin(a) * r0; const col = tone(d); x.strokeStyle = hsl(48, 24, 26 * d); x.lineWidth = 3;
    for (let i = 0; i < P.pairs; i++) { const b = a + bend * i / P.pairs, s = len / P.pairs, nx = px + Math.cos(b) * s, ny = py + Math.sin(b) * s; if (Math.hypot(nx - N / 2, ny - N / 2) > N / 2 - P.l * 1.6) break; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); px = nx; py = ny; for (const q of [-1, 1]) for (let j = 0; j < (P.l < 15 ? 4 : 2); j++) { const o = (j + 0.6) * P.l * 0.85, f = b + q * 1.25; x.save(); x.translate(px + Math.cos(f) * o, py + Math.sin(f) * o); x.rotate(f - 1.5708 + q * 0.5 + R.r(-0.25, 0.25)); const w = col.map((v, z) => v * (z === 2 ? R.r(0.82, 1.2) : 1)); blade(x, P.l * R.r(0.9, 1.3), P.w * R.r(0.9, 1.2), ...w); x.restore(); } }
  }
  if (P.shape === 'rosette') for (let k = 0; k < P.stars * 2; k++) { const d = 0.62 + 0.46 * k / (P.stars * 2), a = k * 2.399, r0 = Math.sqrt((k + 0.4) / (P.stars * 2)) * (N / 2 - P.l * 0.98), cx = N / 2 + Math.cos(a) * r0, cy = N / 2 + Math.sin(a) * r0, col = tone(d); x.strokeStyle = hsl(36, 20, 24 * d); x.lineWidth = 4; x.beginPath(); x.moveTo(N / 2, N / 2); x.quadraticCurveTo(N / 2 + Math.cos(a + 0.3) * r0 * 0.6, N / 2 + Math.sin(a + 0.3) * r0 * 0.6, cx, cy); x.stroke();
    for (let i = 0; i < P.n; i++) { x.save(); x.translate(cx, cy); x.rotate(P.droop ? R.r(-1.25, 1.25) * (i % 4 ? 1 : 1.5) : i * 6.283 / P.n + R.r(-0.25, 0.25));
      const old = P.autumn && R() < P.autumn;
      (P.spoon ? almond : blade)(x, P.l * R.r(0.62, 1), P.w * R.r(0.85, 1.15), old ? R.r(9, 29) : col[0], old ? 58 : col[1], old ? 37 : col[2] * R.r(0.8, 1.22)); x.restore(); } }
  // sprig: leaves one after the other along a few twigs, a last one at the end; with lobes each leaf is cut into pointed fingers
  if (P.shape === 'sprig') for (let k = 0; k < P.twigs * 2; k++) { const d = 0.6 + 0.48 * k / (P.twigs * 2), a0 = k * 2.399 + R.r(-0.3, 0.3), a = a0 + R.r(-0.7, 0.7), bend = R.r(-0.6, 0.6), col = tone(d), r0 = P.lobes ? 14 : R.r(10, 95), len = (N / 2 - P.l * 0.9 - 8 - r0) * (P.lobes ? 1 : R.r(0.8, 1)); let px = N / 2 + Math.cos(a0) * r0, py = N / 2 + Math.sin(a0) * r0; x.strokeStyle = hsl(40, 22, 24 * d); x.lineWidth = 3;
    const one = (f, big) => { x.save(); x.translate(px, py); x.rotate(f - 1.5708); const l = P.l * big * R.r(0.75, 1.08), w = P.w * big * R.r(0.85, 1.12), c = [col[0], col[1], col[2] * R.r(0.8, 1.22)]; if (P.lobes) { blade(x, l, w * 0.34, ...c); for (let i = 0; i < P.lobes; i++) for (const q of [-1, 1]) { x.save(); x.translate(0, l * (0.12 + 0.6 * i / P.lobes)); x.rotate(-q * (0.95 - 0.09 * i)); blade(x, w * (0.62 - 0.05 * Math.abs(i - 2)), w * 0.24, ...c); x.restore(); } } else (P.heart ? heart : blade)(x, l, w, ...c); x.restore(); };
    for (let i = 0; i < P.pairs; i++) { const b = a + bend * i / P.pairs, s = len / P.pairs, nx = px + Math.cos(b) * s, ny = py + Math.sin(b) * s; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); px = nx; py = ny; one(b + (i % 2 ? 1 : -1) * R.r(0.5, 1.05), 0.7 + 0.3 * i / P.pairs); if (P.opposite || R() < 0.62) one(b - (i % 2 ? 1 : -1) * R.r(0.5, 1.4), 0.6 + 0.35 * i / P.pairs); } one(a + bend, 1); }
  if (P.panicle) panicle(x, P, R);
  else if (P.shape === 'flower') for (let k = 0; k < 6; k++) { const a = k * 1.047 + R.r(-0.4, 0.4), r0 = k ? R.r(90, 165) : 0, cx = N / 2 + Math.cos(a) * r0, cy = N / 2 + Math.sin(a) * r0; x.strokeStyle = hsl(80, 30, 34); x.lineWidth = 5; x.beginPath(); x.moveTo(N / 2, N / 2); x.lineTo(cx, cy); x.stroke(); // loose bunches at the end of a twig
    for (let i = 0; i < 9; i++) { const b = R.r(0, 6.283), d = R.r(6, 62), l = R.r(17, 27); x.save(); x.translate(cx + Math.cos(b) * d, cy + Math.sin(b) * d); x.rotate(R.r(0, 6)); for (let j = 0; j < 5; j++) { x.rotate(1.2566); blade(x, l, l * 0.8, R.r(...P.hue), 84, R.r(40, 58)); } x.restore(); } }
  if (P.sprays) hangingSprays(x, P, R, tone);
  else if (P.shape === 'hanging') for (let i = 0; i < P.n; i++) { const d = 0.62 + 0.46 * i / P.n, col = tone(d); x.save(); x.translate(R.r(60, N - 60), R.r(14, N - P.l - 12)); x.rotate(R.r(-0.3, 0.3)); blade(x, P.l * R.r(0.75, 1.05), P.w * R.r(0.85, 1.2) * 1.6, ...col); x.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const made = {};
/** The leaf material of one species, `tree-<species>`; the light version asks for it by this name too. */
export const treeLeaf = (kind) => (made[kind] ||= (() => { const [name, part] = kind.slice(5).split('~'), S = TREES[name], m = new THREE.MeshStandardMaterial({ map: card(part === 'flower' ? { shape: 'flower', ...S.flower } : part === 'old' ? { ...S.leaf, autumn: .025 } : S.leaf, kind.length * 31 + S.tips), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.92, metalness: 0, envMapIntensity: 0.55 }); m.userData = { foliage: true, sway: true, kind }; return m; })());

/** Where the branches of a crown end: points around the middle of the tree, in metres. */
function ends(S, R, H, W, thick = 1) {
  const out = [], n = Math.round(S.tips * thick * Math.min(1.25, Math.max(0.45, H / ((S.high[0] + S.high[1]) / 2)))), b = S.base * H, a0 = R.r(0, 6.283), wave = [R.r(0, 6), R.r(0, 6)], rim = (a) => W * (1 + 0.14 * Math.sin(2 * a + wave[0]) + 0.1 * Math.sin(3 * a + wave[1])), floors = S.tiers ? R.int(...S.tiers) : 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = a0 + i * 2.39996 + R.r(-0.16, 0.16), r = rim(a);
    if (S.form === 'umbrella') { const q = Math.sqrt(u) * R.r(0.93, 1.04); out.push(V(Math.cos(a) * r * q, H - (H - b) * (0.92 * q ** 2.3 + R.r(0, 0.16)), Math.sin(a) * r * q)); } // a roof whose rim hangs lower
    else if (S.form === 'column') { const q = 1 - u ** 0.85, w = r * Math.min(1, 0.16 + (1 - q) * (S.blunt || 1.9)) * (1 - 0.25 * Math.max(0, 0.25 - q) * 4) * R.r(0.74, 1.05); const reach = S.cascade ? w * (i % 4 ? .93 : .53) : w;
      out.push(V(Math.cos(a) * reach, H - (H - b) * (1 - q), Math.sin(a) * reach)); }
    else if (S.form === 'tiers') { const f = i % floors, y = b + (H - b) * (f + 0.3) / floors, w = r * (1 - 0.72 * (f / floors) ** 1.4) * Math.sqrt(R.r(S.floors ? 0.05 : 0.2, 1)), dip = S.floors ? 0.24 : 0.12;
      const end = V(Math.cos(a) * w, y + R.r(-dip, dip) + w * 0.06, Math.sin(a) * w);
      end.tier = f; out.push(end); }
    else { const s = 1 - 1.72 * u, k = R.r(0.74, 1), q = Math.sqrt(Math.max(0, 1 - s * s)) * k; out.push(V(Math.cos(a) * r * q, b + (H - b) * (0.44 + 0.56 * s * k), Math.sin(a) * r * q)); } }
  return out;
}
/** Metres from the edge of a crown up to which its leaves have a shape of their own. Beyond that, and below the level full, the cards of the same tree take their place. */
const SHAPED = 24;
function byDistance(I, tree, shaped) {
  const all = I.count, near = (cam) => RICH.on && Math.hypot(cam.position.x - tree.at.x, cam.position.y - tree.at.y, cam.position.z - tree.at.z) - tree.r < SHAPED;
  I.onBeforeRender = (r, s, cam) => { I.count = near(cam) === shaped ? all : 0; };
  if (!shaped) I.onBeforeShadow = () => { I.count = all; };
}
/** Collects the leafy trees of one part. kit takes the wood; draw(scene) puts the leaves there. */
export function treeBed(kit) {
  const leaves = {}, o = new THREE.Object3D(), q = new THREE.Quaternion(), c = new THREE.Color(), Z = V(0, 0, 1), T0 = (kind) => TREES[kind.slice(5).split('~')[0]];
  /** kind: a tree of species.js. (e, n): where, y: height of the ground, H: metres to the top. o2: lean [e, n] in metres, W crown radius, leaf 0..1 how much of its leaves it has (some stand nearly bare in the hot months), flower 0..1 share of the branch ends in flower, pods: how many long pods hang, slim: trunk and limbs as a share of the usual, low: where the crown begins, share of the height, thick: how many times the usual number of branch ends (a crown under which the ground lies in full shade), fine: leaf cards so many times smaller and as many more (below the level full only part of it), tone: how light the leaves are, limb: how thick the limbs are, fork: height of the first fork as a share of the height, bark: list of colours for the wood in place of the kind's own, fit: include the outer sprays in W, blades: every leaf has its own shape at the level full (blades.js), split: offset in metres of two leaders on a mature column, blunt: how soon a column gets thick below its tip (1.9 usual, 1 a long slim tip). Tells the crown as [e, height, n, radius, half height]. */
  function add(kind, e, y, n, H, { lean = [0, 0], W, leaf: green = 1, flower = 0, pods = 0, thick = 1, slim = 1, fine = 1, tone = 1, limb = 1, low, fork: first, bark: skin, blunt, fit = false, split = 0, blades = false } = {}) {
    trunk(e, n, 0.25 * H + 1, lean); let S = TREES[kind]; if (!S) throw new Error(`there is no tree called "${kind}"`);
    if (S.radial) {
      const R = own(e, n, H);
      return rosette(kit, S, R, e, y, n, H, W ?? H * R.r(...S.wide), lean);
    }
    if (slim !== 1 || low || blunt) S = { ...S, trunk: S.trunk * slim, base: low ?? S.base, blunt: blunt ?? S.blunt };
    const R = own(e, n, H), wide = W ?? H * R.r(...S.wide);
    // Ordinarily W is measured to the branch tips. For a surveyed crown
    // reserve room for leaves beyond them, especially on narrow saplings.
    const size = Math.min(1.15, Math.max(.6, H / S.high[1] * 1.1));
    const k = fit ? Math.min(size, wide * .49, H * .245) : size;
    const inset = S.form === 'tiers' ? 0 : k * (S.twigs ? .74 : .61);
    const reach = fit ? Math.max(wide*.59, wide - inset - .032*wide) : wide;
    const T = ends(S, R, H, reach, thick);
    // From below the two points emerge from one column. The shorter
    // leader is offset and begins a little below the dominant one.
    const divide = (y, side) => split * side * Math.min(1, Math.max(0, (y/H-.68)*3.8));
    if (split) T.forEach((v, i) => {
      const side = i % 2 ? 1 : -1, f = Math.max(0,(v.y/H-.66)/.34);
      v.x = v.x * (1-.7*f) + divide(v.y, side);
      v.z *= 1-.49*f;
      v.y -= split * (side > 0 ? .43 : 1.21) * f;
    });
    const r0 = S.trunk * H * R.r(0.88, 1.14), bark = R.of(skin || S.bark), F = V(e, y - 0.25, -n), at = (p) => V(e + p.x + lean[0] * Math.min(1, p.y / H), y + p.y, -n + p.z - lean[1] * Math.min(1, p.y / H)), tips = T.map(at), axis = (t) => at(V(0, H * t, 0));
    const seg = (r) => (r > 0.16 ? 9 : r > 0.06 ? 6 : r > 0.025 ? 4 : 3), wood = (pts, a, b) => kit.tube('bark', pts, a, bark, seg(a), b, pts.length === 2 ? 1 : a > 0.1 ? 6 : a > 0.04 ? 4 : 2), thin = (k) => Math.max(0.012, r0 * limb * 0.96 * (k / tips.length) ** 0.46); kit.frame();
    const flare = (h) => { wood([V(e, y - 0.3, -n), V(e, y + r0 * 1.5, -n)], r0 * 1.75, r0 * 1.12); for (let i = 0, k = R.int(3, 5); i < k; i++) { const a = i * 6.283 / k + R.r(-0.4, 0.4), d = r0 * R.r(2.4, 3.6); kit.tube('bark', [V(e, y + r0 * R.r(1.4, 2.4), -n), V(e + Math.cos(a) * d * 0.55, y + r0 * 0.45, -n + Math.sin(a) * d * 0.55), V(e + Math.cos(a) * d, y - 0.12, -n + Math.sin(a) * d)], r0 * 0.5, bark, 6, r0 * 0.16, 4); } return h; };
    /** Wood from p to all ends in L; dir: where it is going. */
    const grow = (p, dir, L, r, depth = 0) => {
      if (L.length === 1) { const t = L[0], m = p.clone().lerp(t, 0.5); m.addScaledVector(dir, p.distanceTo(t) * 0.14); m.y -= p.distanceTo(t) * 0.03; wood([p, m, t], r, 0.01); return; }
      const mid = L.reduce((s, t) => s.add(t), V(0, 0, 0)).multiplyScalar(1 / L.length), d = p.distanceTo(mid), go = mid.clone().sub(p).normalize().lerp(dir, depth ? 0.34 : 0.45).normalize(), end = p.clone().addScaledVector(go, d * (depth ? R.r(0.42, 0.58) : R.r(0.46, 0.6))), m = p.clone().lerp(end, 0.5).addScaledVector(dir, d * 0.05).add(V(R.r(-1, 1), R.r(-0.6, 0.6), R.r(-1, 1)).multiplyScalar(d * 0.045));
      const next = thin(L.length); wood([p, m, end], r, next); const out = end.clone().sub(m).normalize(); // parts along the longest way through its ends, not quite in the middle
      let a = L[0]; for (const t of L) if (t.distanceToSquared(mid) > a.distanceToSquared(mid)) a = t; let b = L[0]; for (const t of L) if (t.distanceToSquared(a) > b.distanceToSquared(a)) b = t; const s = R.r(0.8, 1.25), A = [], B = []; for (const t of L) (t.distanceTo(a) * s < t.distanceTo(b) ? A : B).push(t); if (!A.length) A.push(B.pop()); if (!B.length) B.push(A.pop());
      if (A.length < B.length) { const t = A.slice(); A.length = 0; A.push(...B); B.length = 0; B.push(...t); } grow(end, out, A, next * 0.99, depth + 1); grow(end.clone().addScaledVector(out, -next * 0.5), out, B, Math.min(next * 0.92, thin(B.length) * 1.1), depth + 1); // the thicker part goes on without a step
    };
    if (S.form === 'column' || S.form === 'tiers') { // one stem to the top, side branches from it
      flare(0);
      const K = [F, axis(.33), axis(.66), axis(.97)]; K[1].x += R.r(-.1,.1); K[2].z += R.r(-.1,.1);
      K[3].x += split;
      wood(K, r0, r0 * .2);
      if (split) wood([K[2], axis(.8).add(V(-.44*split,0,0)), axis(.93).add(V(-split,0,0))], r0*.35, r0*.09);
      if (S.form === 'column') tips.forEach((t, i) => {
        const h = Math.min(.97, (T[i].y + H*.05)/H), p = axis(h);
        p.x += divide(h*H, i % 2 ? 1 : -1);
        const m = p.clone().lerp(t,.5); m.y += S.cascade ? .37 : .12;
        wood([p,m,t], .022,.008);
      });
      else { // Keep the forks of a tier together even when its tips vary in height.
        const floor = new Map();
        T.forEach((t, i) => { const f = S.floors ? t.tier : Math.round((t.y - Math.hypot(t.x, t.z) * 0.06) / (H * 0.09)); if (!floor.has(f)) floor.set(f, []); floor.get(f).push(i); });
        for (const L of floor.values()) { const p = axis(Math.min(0.95, L.reduce((s, i) => s + T[i].y - Math.hypot(T[i].x, T[i].z) * 0.06, 0) / L.length / H)), arms = {}; for (const i of L) (arms[Math.floor((Math.atan2(T[i].z, T[i].x) + 3.1416) / 1.57)] ||= []).push(tips[i]); for (const k in arms) { const go = arms[k][0].clone().sub(p).setY(0.1).normalize(); grow(p, go, arms[k], thin(arms[k].length) * 0.7, 1); } } }
    } else {
      const f0 = R.r(...S.fork), f = first ?? f0, fork = axis(f), k = R.int(...S.limbs), m = F.clone().lerp(fork, 0.55).add(V(R.r(-1, 1) * r0 * 0.5, 0, R.r(-1, 1) * r0 * 0.5)); flare(0); wood([F, m, fork], r0 * 1.06, r0 * 0.9);
      const inner = T.map((t, i) => [Math.hypot(t.x, t.z), i]).sort((a, b) => a[0] - b[0]), mid = k > 3 ? Math.round(T.length * 0.2) : 0, core = new Set(inner.slice(0, mid).map((p) => p[1])), rest = T.map((t, i) => [Math.atan2(t.z, t.x), i]).filter((p) => !core.has(p[1])).sort((a, b) => a[0] - b[0]), parts = [], arms = k - (mid ? 1 : 0); let from = 0; const cuts = Array.from({ length: arms }, () => R.r(0.75, 1.3)), sum = cuts.reduce((s, v) => s + v, 0); let acc = 0; for (let i = 0; i < arms; i++) { acc += cuts[i]; const to = i === arms - 1 ? rest.length : Math.round(rest.length * acc / sum); parts.push(rest.slice(from, to).map((p) => tips[p[1]])); from = to; } if (mid) parts.push([...core].map((i) => tips[i]));
      for (const L of parts) { if (!L.length) continue; const c0 = L.reduce((s, t) => s.add(t), V(0, 0, 0)).multiplyScalar(1 / L.length), dir = c0.sub(fork); dir.y = Math.max(dir.y, Math.hypot(dir.x, dir.z) * R.r(0.5, 0.95)); const p = fork.clone(); p.y -= r0 * R.r(0.7, 1.9); grow(p, dir.normalize(), L, Math.min(r0 * limb * 0.78, thin(L.length) * 1.12)); }
    }
    // Only a few rosettes carry an old leaf. Repeating the same red blade
    // across every card makes the whole tree look as though it is in fruit.
    const autumn = S.leaf.old ? (leaves[`tree-${kind}~old`] ||= []) : null;
    const near = blades && RICH.on ? (leaves[`tree-${kind}~solid`] ||= []) : null, withered = near && (leaves[`tree-${kind}~withered`] ||= []), far = near && (leaves[`tree-${kind}~far`] ||= []), mine = near && { r: wide, at: null }; /* one tree: its shaped leaves show near by, its cards further off and in every shadow */
    if (near) { const F = S.leaf.shape === 'feather'; near.fill = F ? .05 : .15; near.keep = blades > 0 && blades !== true ? blades : F ? .9 : .56; /* blades: true, or the share of bunches kept */ }
    const list = (leaves[`tree-${kind}`] ||= []), red = flower ? (leaves[`tree-${kind}~flower`] ||= []) : null, mid = at(V(0, H * (S.base + 1) / 2, 0)), half = H * (1 - S.base) / 2, small = RICH.on ? fine : 1 + (fine - 1) * 0.45, [bunch, rad, flat] = S.bunch, cards = Math.round(bunch * small ** 1.75), tint = R.r(0.9, 1.12) * S.light * tone, leaf = (x, yy, z, size, shade, to = list) => { const nrm = V((x - mid.x) / wide, (yy - mid.y) / half * 0.8 + 0.5, (z - mid.z) / wide).normalize(); if (autumn && to === list && R() < S.leaf.old * (near ? .3 : 1)) to = autumn;
      const card = [x, yy, z, nrm, size, shade * tint, R(), R(), R()];
      if (!near || to === red) { to.push(card); return; } far.push([...card, mine]);
      // Shaped leaves outside. A bunch covers more than a card seems to, so a good half of them closes the crown.
      // One card in seven moves inwards and goes dark: the closed green one sees behind them.
      if (card[6] < near.keep) { const b = card.slice(); b[4] *= 1.14; b[5] *= 1.04; /* as dark as the cards that take over further off, and as in the photographs */ b.push(mine); (to === autumn ? withered : near).push(b); }
      if (card[7] < near.fill) list.push([mid.x + (x - mid.x) * .42, yy + (mid.y - yy) * .3, mid.z + (z - mid.z) * .42, nrm, size * .8, shade * tint * .56, ...card.slice(6)]); };
    if (mine) mine.at = mid.clone();
    for (const t of tips) { const h = (t.y - y) / H, buds = []; for (let i = 0; i < (S.twigs || 0); i++) { const a = R.r(0, 6.283), d = R.r(0.45, 1.15) * rad * k, b = V(t.x + Math.cos(a) * d, t.y + R.r(-0.9, 0.5) * rad * k * flat - d * (S.hang || 0), t.z + Math.sin(a) * d); kit.tube('bark', [t, b], 0.011, bark, 3, 0.005); buds.push(b); } const near = (i) => (buds.length ? buds[i % buds.length] : t), loose = buds.length ? S.loose ?? 0.32 : 1, shade = 0.62 + 0.42 * Math.min(1, h * 0.8 + 0.25 * Math.hypot(t.x - mid.x, t.z - mid.z) / wide); if (red && S.flower?.panicle) {
        if (h > .56 && R() < flower) {
          const spike = t.clone().add(V(R.r(-.13,.13),.44,R.r(-.11,.11)));
          wood([t,spike],.012,.004);
          leaf(spike.x,spike.y,spike.z,.53,1.14/tint,red);
        }
      } else if (red && R() < flower) for (let i = 0; i < 3; i++) leaf(near(i).x + R.r(-1, 1) * rad * k * 0.6 * loose, near(i).y + R.r(-0.05, 0.12) * rad, near(i).z + R.r(-1, 1) * rad * k * 0.6 * loose, S.card * k * R.r(0.38, 0.62), R.r(0.95, 1.15) / tint, red);
      for (let i = 0; i < cards; i++) { if (green < 1 && R() > green) continue; const a = R.r(0, 6.283), d = Math.sqrt(R()) * rad * k * loose, c0 = near(i);
        if (S.cascade) {
          const down = i / cards, spread = d * (.44 + .53 * down);
          leaf(t.x + Math.cos(a)*spread, t.y + (.33 - down)*S.cascade*k, t.z + Math.sin(a)*spread,
            S.card / small * k * R.r(.85, 1.18), shade * (1.1 - .34*down));
          continue;
        }
        leaf(c0.x + Math.cos(a) * d, c0.y + R.r(-1, 0.8) * rad * k * flat * loose, c0.z + Math.sin(a) * d, S.card / small * k * R.r(0.75, 1.2), shade * R.r(0.86, 1.12)); } }
    for (let i = 0; i < (S.sprouts || 0); i++) { const h = R.r(S.fork[0] * 0.75, S.base * 0.95), a = R.r(0, 6.283), p = axis(h), d = r0 * 1.3 + wide * 0.22 * Math.max(0, h / S.base - 0.4); leaf(p.x + Math.cos(a) * d, p.y, p.z + Math.sin(a) * d, S.card * 0.7, 0.72); }
    if (S.podGroup) flatPods(kit, S.podGroup, R, tips, pods);
    else for (let i = 0; i < pods; i++) { const t = R.of(tips), l = R.r(0.3, 0.5), x = t.x, z = t.z; kit.tube('bark', [V(x, t.y - 0.02, z), V(x + R.r(-0.05, 0.05), t.y - l * 0.5, z), V(x + R.r(-0.1, 0.1), t.y - l, z)], 0.022, '#2c211b', 4, 0.012, 2); }
    return [e + lean[0] * 0.7, y + H * (S.base + 1) / 2, n + lean[1] * 0.7, wide, half];
  }
  /** One mesh of cards for each species of this part. */
  function draw(scene) { const sets = []; for (const kind in leaves) { const L = leaves[kind], own = new Map(); for (const p of L) (own.get(p[9]) || own.set(p[9], []).get(p[9])).push(p); /* trees with shaped leaves one by one, all others of a kind together */ for (const [one, list] of own) sets.push([kind, list, one]); }
    for (const [kind, L, one] of sets) { const [base, part] = kind.slice(5).split('~'), own3 = part === 'solid' || part === 'withered' ? solid(base) : null, stuff = own3 ? own3.leaf : treeLeaf(part === 'far' ? `tree-${base}` : kind), I = new THREE.InstancedMesh(own3 ? own3.shape : new THREE.PlaneGeometry(1, 1), stuff.clone(), L.length); I.material.userData = { ...stuff.userData }; L.sort((a, b) => a[6] - b[6]); /* any order, so drawing only part of them thins the crown evenly */
    L.forEach(([x, y, z, nrm, s, l, , t2, t3], i) => { q.setFromUnitVectors(Z, nrm); o.position.set(x, y, z); o.quaternion.copy(q); if (kind.endsWith('~flower') && T0(kind).flower?.panicle) {
        o.rotation.set((t3-.5)*.51,t2*6.283,(t2*9%1-.5)*.42, 'YXZ');
      } else if (T0(kind).leaf.droop === 'down') {
        // Keep the leaf tips below the twigs, including on the far side.
        if (own3) { o.rotateZ(t2 * 43.98); o.rotateX((t3 - .5) * .9); o.rotateY((t2 * 7 % 1 - .5) * .9); }
        else o.rotation.set((t3 - .5) * 1.65, t2 * 6.283, (t2 * 7 % 1 - .5) * .93, 'YXZ');
      } else if (T0(kind).leaf.shape === 'hanging') { o.rotation.set(0, own3 ? Math.atan2(nrm.x, nrm.z) + (t2 - .5) * 2.4 : t2 * 6.283, 0);
      if (T0(kind).cascade) { o.rotateX((t3 - .5) * 1.16); o.rotateZ((t2 * 9 % 1 - .5) * .75); } } else { const P = T0(kind).leaf, w = P.shape === 'feather' ? 1.3 : 2.1; if (own3 && P.heart) o.rotation.set((t3 - .5) * .9 - 1.571, t2 * 43.98 % 6.283, (t2 * 7 % 1 - .5) * .7, 'YXZ'); /* heart leaves hang from their stalks, whichever way the twig looks */ else { o.rotateX((t2 - 0.5) * w); o.rotateY((t3 - 0.5) * w); o.rotateZ(P.droop ? (t2 * 7 % 1 - 0.5) * 1.3 : t2 * 43.98); } } o.scale.setScalar(s); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, part === 'withered' ? c.setRGB(l * 2.3, l * (.45 + .5 * t2), l * .5) : own3 && t2 > .93 ? c.setRGB(l * 1.42, l * 1.24, l * .8) : c.setRGB(l * (0.92 + 0.14 * t3), l, l * (0.84 + 0.14 * t2))); });
    I.computeBoundingSphere(); I.userData.leaves = L.length; if (one) byDistance(I, one, !!own3); scene.add(place(I, 'trees', { alpha: !own3, ...(own3 && { cast: false }) })); } for (const k in leaves) delete leaves[k]; }
  return { add, draw };
}
