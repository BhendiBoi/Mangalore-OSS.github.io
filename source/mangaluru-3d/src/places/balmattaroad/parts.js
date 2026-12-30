// Shared by the three links that close gaps between built streets (balmattaroad, karangalpady, bridgeroad): a house front made from a short list of numbers, tiled roofs, a scaffold, and small things. Metres from each front: x left to right, y up, z towards the viewer.
import * as THREE from 'three';
import { on, side, at as turned, word, win, shop, slope, ac, tank } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { rr, rnd, pick, setSeed } from '../../surfaces.js';

/** Draw f standing on the ground at e, n; its front looks towards the compass direction deg. */
export const spot = (k, e, n, deg, f) => { k.frame(e, groundHeight(e, n), n, -deg * Math.PI / 180 + Math.PI); f(); };
/** Work on the wall that faces left: x runs from the back to the front. */
export const left = (k, d, f) => { const m = k.m; k.m = turned(k, 0, 0, -d, -Math.PI / 2); f(); k.m = m; };
export const cylinder = (k, mat, x, y, z, r0, r1, h, c, n = 16) => { const g = new THREE.CylinderGeometry(r1, r0, h, n); g.translate(x, y + h / 2, z); k.add(mat, g, c); };
/** Stand before the front of building b: its width and depth. */
export const front = (k, b) => { const L = on(k, b.p[0], b.p[1], groundHeight(...b.p[0])); return [L, Math.hypot(b.p[2][0] - b.p[1][0], b.p[2][1] - b.p[1][1])]; };
/** Four sloping sides of a tile roof over a front L wide and d deep: eave E, ridge R, overhang o, c how far the ridge is cut at each end. */
export function hipped(k, L, d, E, R, o, c, tones, mat = 'tile') {
  slope(k, mat, -o, L + o, E, o, R, -d / 2, 0.12, tones[0], c, c); slope(k, mat, -o, L + o, E, -d - o, R, -d / 2, 0.12, tones[1], c, c);
  for (const [x0, x1] of [[-o, c - o], [L + o, L + o - c]]) { const q = [[x0, E, o], [x0, E, -d - o], [x1, R, -d / 2]], v = x0 < x1 ? [q[1], q[0], q[2]] : q, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, d, 0, d / 2, 4], 2)); g.computeVertexNormals(); k.add(mat, g, tones[1]); }
}
/** One wall V wide, floors f0 to N: o.kind says what each bay holds. w window, h window under a hood, b balcony, t band of glass, g all glass, o bare dark opening, s small square window. */
function face(k, V, o, f0) {
  const { N, g, F, bays, trim, glass = '#3b464d', frame = '#e4e0d6' } = o, n = Math.max(1, Math.round(V / bays)), w = V / n;
  for (let f = f0; f < N; f++) { const y = f ? g + (f - 1) * F : 0;
    for (let i = 0; i < n; i++) { const x = i * w, K = o.kind[(i + (o.shift ? f : 0)) % o.kind.length];
      if (K === 'w' || K === 'h') { win(k, x + w * 0.2, y + 0.95, w * 0.6, F * 0.45, { frame, glass }); if (K === 'h') k.box('conc', x + w * 0.12, y + 0.95 + F * 0.45, 0, w * 0.76, 0.08, 0.5, trim); if (rnd() < 0.16) ac(k, x + w * 0.3, y + 0.25, 0.02); }
      else if (K === 's') { win(k, x + w * 0.28, y + 1.05, w * 0.44, w * 0.44, { frame, glass, nx: 1 }); k.box('plaster', x + w * 0.22, y + 0.95, 0, w * 0.56, 0.08, 0.14, trim); }
      else if (K === 'o') { k.box('dark', x + w * 0.16, y + 0.8, 0, w * 0.68, F * 0.55, 0.03, pick(['#2c2f31', '#37322c', '#232729'])); k.box('conc', x + w * 0.12, y + 0.72, 0, w * 0.76, 0.08, 0.2, trim); if (rnd() < 0.3) k.box('wood', x + w * 0.16, y + 0.8, 0.02, w * 0.34, F * 0.55, 0.03, '#7a4c30'); }
      else if (K === 'b') { k.box('dark', x + w * 0.24, y + 0.12, 0, w * 0.5, F * 0.7, 0.03, '#2b2f31'); k.box('conc', x + w * 0.08, y, 0, w * 0.84, 0.14, 1.15, trim); if (o.rail) { for (const q of [0.5, 0.95]) k.box('metal', x + w * 0.08, y + q, 1.08, w * 0.84, 0.05, 0.05, o.rail); for (let u = 0.1; u < w * 0.8; u += 0.3) k.box('metal', x + w * 0.09 + u, y + 0.1, 1.09, 0.03, 0.88, 0.03, o.rail); } else k.box('plaster', x + w * 0.08, y + 0.1, 1.03, w * 0.84, 0.85, 0.1, o.wall2 || o.wall); if (o.arch) { k.box('plaster', x + w * 0.08, y + F * 0.8, 1.03, w * 0.84, F * 0.2, 0.1, o.wall2 || o.wall); for (const u of [0.08, 0.86]) k.box('plaster', x + w * u, y, 0, w * 0.06, F, 1.13, o.wall2 || o.wall); } }
      else if (K === 't') { k.box('glass', x, y + 0.95, 0, w, F * 0.48, 0.04, glass); k.box('acp', x, y + 0.95, 0.02, 0.07, F * 0.48, 0.05, frame); }
      else if (K === 'g') { k.box('glass', x, y + 0.05, 0, w, F - 0.1, 0.05, pick([glass, glass, '#506c80'])); k.box('acp', x, y, 0.02, 0.07, F, 0.06, frame); k.box('acp', x, y + F * 0.5, 0.02, w, 0.06, 0.06, frame); }
    }
    if (o.lines && f) k.box('conc', -0.04, y - 0.1, 0, V + 0.08, 0.2, 0.12, trim); }
  if (o.posts) for (let i = 0; i <= n; i++) k.box('plaster', Math.min(V - 0.4, Math.max(0, i * w - 0.2)), o.posts.y || 0, 0, 0.4, g + (N - 1) * F - (o.posts.y || 0), o.posts.z || 0.3, o.posts.c);
}
/** A plain block with its front from o: seed, N floors, g ground floor, F the others, wall, trim, bays (about how wide), kind, posts { c, z, y }, lines, roof (flat, slab, sheet, tiles), shops [[text, bg, fg, trade]], awning colour. Returns [L, d, H]. */
export function block(k, S, b, o) {
  setSeed(o.seed); const [L, d] = front(k, b), { N, g, F, wall, trim } = o, H = g + (N - 1) * F, open = o.shops ? 2.5 : 0;
  k.box('plaster', 0, g, -d, L, H - g + 0.02, d, wall); k.box('plaster', 0, -2, -d, L, g + 2, d - open, wall); if (N === 1) k.box('plaster', 0, g - 0.4, -d, L, 0.4, d, wall);
  if (o.roof === 'slab') { k.box('conc', -0.9, H, -d - 0.5, L + 1.8, 0.22, d + 1.6, trim); for (let i = 0; i < 2; i++) tank(k, L * (0.35 + i * 0.12), H + 0.2, -d / 2, 0.6, 1.2); }
  else if (o.roof === 'sheet') slope(k, 'sheet', -0.6, L + 0.6, H + 0.15, 1.1, H + 1.9, -d, 0.08, o.roofc || '#7a5a4a');
  else if (o.roof === 'tiles') { k.box('plaster', 0, H, -d, L, 0.7, d, wall); slope(k, 'tile', -0.2, L + 0.2, H + 0.35, 0.7, H + 1.05, -0.4, 0.1, o.roofc || '#a34a36'); }
  else { for (const [x, z, w, q] of [[0, -0.2, L, 0.2], [0, -d, L, 0.2], [0, -d, 0.2, d], [L - 0.2, -d, 0.2, d]]) k.box('plaster', x, H, z, w, 0.95, q, o.top || wall); k.box('plaster', L * 0.3, H, -d * 0.75, Math.min(4, L * 0.3), 2.5, d * 0.35, wall); tank(k, L * 0.72, H, -d * 0.5, 0.65, 1.3); }
  face(k, L, o, o.from ?? 1); const plain = { ...o, kind: o.sides || ['w'], posts: undefined, bays: 3.6 }; if (!o.bare) { side(k, L, () => face(k, d, plain, 1)); left(k, d, () => face(k, d, plain, 1)); }
  if (o.shops) { const n = o.shops.length, w = L / n; k.box('conc', 0, -0.4, -2.5, L, 0.5, 2.7, '#8d867a'); for (let i = 0; i <= n; i++) k.box('plaster', Math.min(L - 0.3, Math.max(0, i * w - 0.15)), 0, -2.5, 0.3, g, 2.5, trim);
    o.shops.forEach(([t, bg, fg, trade], i) => { const x = i * w + 0.2, q = w - 0.4; if (trade === 'glass') { k.box('glass', x, 0.1, -0.5, q, g - 1.3, 0.05, '#38474f'); for (const u of [0, 0.5, 1]) k.box('metal', x + (q - 0.08) * u, 0.1, -0.46, 0.08, g - 1.3, 0.06, '#c9ccca'); } else shop(k, x, 0.1, q, g - 1.3, trade ?? true); word(S, k, x + 0.05, g - 1.05, 0.14, q - 0.1, 0.9, t, { bg, fg }); });
    if (o.awning) slope(k, 'sheet', 0, L, g - 1.25, 1.5, g - 1.0, 0.1, 0.05, o.awning); }
  return [L, d, H]; }
/** Scaffold of poles before a front L wide and H high, z metres out. */
export function scaffold(k, L, H, z = 0.7, c = '#a08a5c') { for (let x = 0; x <= L + 0.1; x += 1.9) for (const q of [z, z + 1]) k.tube('wood', [[x + rr(-0.08, 0.08), 0, q], [x + rr(-0.1, 0.1), H + rr(0, 1.4), q]], 0.045, c, 5); for (let y = 1.9; y < H; y += 1.9) for (const q of [z, z + 1]) k.tube('wood', [[-0.3, y + rr(-0.06, 0.06), q], [L + 0.3, y + rr(-0.06, 0.06), q]], 0.04, c, 5); for (let x = 0; x < L - 5; x += 5.7) for (let y = 0; y < H - 5; y += 5.7) k.tube('wood', [[x, y, z + 1.05], [x + 5.7, y + 5.7, z + 1.05]], 0.035, '#8c784e', 5); }
/** Black bollard with a grey ring. */
export const bollard = (k, e, n) => spot(k, e, n, 0, () => { cylinder(k, 'paint', 0, 0, 0, 0.085, 0.07, 1.05, '#1e2022', 12); for (const y of [0.7, 0.86]) cylinder(k, 'paint', 0, y, 0, 0.088, 0.088, 0.05, '#4b4e50', 12); });
/** Board on posts, its lower left corner x from the middle, facing the compass direction deg. */
export const board = (k, S, e, n, deg, w, h, y, t, o = {}) => spot(k, e, n, deg, () => { for (const x of [-w / 2 + 0.15, w / 2 - 0.25]) k.box('metal', x, -0.3, -0.24, 0.1, y + h + 0.3, 0.1, o.post || '#4a4f54'); word(S, k, -w / 2, y, 0, w, h, t, o); });
export { rr, rnd, pick, setSeed, groundHeight, on, side, turned, word, win, shop, slope, ac, tank };
