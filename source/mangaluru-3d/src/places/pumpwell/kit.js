// Pieces that the houses at Pumpwell share: a block with floors of one kind, a hall with a roof of sheets, a guard rail, kerbs, planted islands. Frame of a front: x from left to right as one stands before it, y up from the floor, z towards the viewer.
import * as THREE from 'three';
import { on, side, slope, tank, win, shop, word, glaze, ac } from '../../route/parts.js';
import { prism } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { left, back, size, balcony } from '../anegundi1/kit.js';
import { place, ahead } from './line.js';

export const plain = (o) => ({ unlit: true, bg2: o.bg, ...o });
/** For a line of along.js: spot(k, s, r, f, turn) draws f standing on the ground at s, r, with x along the line and z to its right; turn: degrees clockwise. steps(k, a, b, r, d, f) calls f(length, i) for every piece of about d metres between a and b at r (a number, or a function of s). */
export const walk = ({ place, ahead }) => {
  const spot = (k, s, r, f, turn = 0) => { const m = k.m, [e, n] = place(s, r), [x, y] = ahead(s); k.frame(e, groundHeight(e, n), n, Math.atan2(y, x) - turn * Math.PI / 180); f(); k.m = m; };
  return { spot, steps: (k, a, b, r, d, f) => { const n = Math.max(1, Math.round((b - a) / d)); for (let i = 0; i < n; i++) { const s = a + (b - a) * (i + 0.5) / n; spot(k, s, typeof r === 'function' ? r(s) : r, () => f((b - a) / n, i)); } } };
};
export const { spot, steps } = walk({ place, ahead });
/** Guard rail: one band of steel with two waves on posts. */
export const guard = (k, a, b, r) => steps(k, a, b, r, 4, (l) => { for (const x of [-l / 2, 0]) k.box('metal', x - 0.05, -0.3, -0.07, 0.1, 1.05, 0.14, '#8d8a80'); for (const [y, z] of [[0.42, 0], [0.5, 0.05], [0.58, 0], [0.66, 0.05]]) for (const q of [-1, 1]) k.box('metal', -l / 2, y, q > 0 ? 0.07 + z : -0.13 - z, l + 0.02, 0.09, 0.06, z ? '#b5b3aa' : '#99968c'); });

const FRONT = {
  glass: (k, L, y, h, o) => { glaze(k, 0.3, y + 0.25, L - 0.6, h - 0.5, Math.max(3, Math.round(L / 1.5)), 2, { glass: o.glass || '#33475a', frame: o.frame || '#565b60', z: 0.04 }); k.box('acp', 0, y - 0.25, 0, L, 0.5, 0.2, o.band || o.wall); },
  strips: (k, L, y, h, o) => { k.box('dark', 0.5, y + 0.9, -0.02, L - 1, h - 1.7, 0.04, '#23282b'); const n = Math.max(3, Math.round(L / 1.9)); for (let i = 0; i < n; i++) { const x = 0.5 + (L - 1) * i / n; k.box('glass', x + 0.06, y + 0.95, 0.02, (L - 1) / n - 0.12, h - 1.8, 0.03, pick(['#3a4952', '#33424b', '#46565e'])); k.box('paint', x - 0.03, y + 0.9, 0.03, 0.06, h - 1.7, 0.05, '#c9c9c2'); } k.box('conc', -0.1, y - 0.2, 0, L + 0.2, 0.95, 0.5, o.band || o.wall); k.box('conc', -0.1, y + h - 0.7, 0, L + 0.2, 0.16, 0.7, o.trim); },
  balc: (k, L, y, h, o) => { const n = Math.max(2, Math.round(L / (o.bay || 4.6))), W = L / n; for (let i = 0; i < n; i++) { if ((i + (o.shift || 0)) % 3 === 2) { win(k, i * W + W * 0.2, y + 0.9, W * 0.55, 1.4, { frame: '#d9d6cc', glass: '#3d4a52', nx: 3 }); k.box('conc', i * W + W * 0.12, y + 2.4, 0, W * 0.7, 0.08, 0.5, o.trim); } else balcony(k, i * W + 0.45, y, W - 0.9, { fh: h, out: o.out || 1.2, how: o.how || 'wall', c: o.band || o.wall, slab: '#c4bdae' }); } },
  windows: (k, L, y, h, o) => { const n = Math.max(2, Math.round(L / (o.bay || 3.2))), W = L / n; for (let i = 0; i < n; i++) { win(k, i * W + W * 0.2, y + 0.85, W * 0.6, 1.5, { frame: o.frame || '#d6d3c8', glass: o.glass || '#36444c', nx: 2 }); k.box('conc', i * W + W * 0.12, y + 2.45, 0, W * 0.76, 0.07, 0.45, o.trim); if (rr(0, 1) < (o.acs ?? 0.25)) ac(k, i * W + W * 0.25, y + 0.15, 0.05); } },
  open: (k, L, y, h, o) => { const n = Math.max(2, Math.round(L / 3.6)), W = L / n; k.box('dark', 0, y, -0.05, L, h - 0.4, 0.06, '#38342f'); for (let i = 0; i <= n; i++) k.box('conc', Math.min(L - 0.3, i * W), y - 0.1, 1.1, 0.3, h, 0.3, o.wall); k.box('conc', -0.05, y - 0.16, 0, L + 0.1, 0.18, 1.45, '#b5ad9c'); k.box('plaster', 0, y, 1.3, L, 0.85, 0.12, o.band || o.wall); for (let i = 0; i < n; i++) k.box('wood', i * W + W * 0.35, y, 0.02, 1, 2.1, 0.05, pick(['#6b4a34', '#7a5a40', '#8f8a80'])); },
};
/** House with floors of one kind over shops. o: seed, kind of front (glass, strips, balc, windows, open), wall, trim, band; base: colour of the ground floor; shops: [words, ground, letters, trade] from left to right; crown: height of a frame of steel on the roof; sheets: colour of a roof of sheets; pillars: colour of upright strips; porch. Gives [length, depth, height]. */
export function block(k, S, b, h, o) {
  setSeed(o.seed); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1), G = b.gh, F = b.fh, N = b.fl, H = G + N * F, W = o.wall;
  k.box('plaster', 0, -1.4, -d, L, H + 1.4, d - (o.shops ? 2.6 : 0.02), W); if (o.shops) { k.box('plaster', 0, G - 0.4, -2.7, L, H - G + 0.4, 2.68, W); k.box('conc', -0.2, -1.4, -2.7, L + 0.4, 1.44, 3.9, '#9a8f82'); }
  for (let f = 0; f < N; f++) FRONT[o.kind](k, L, G + f * F, F, { ...o, shift: f % 2 });
  if (o.shops) { const n = o.shops.length, w = L / n; for (const [i, [t, bg, fg, trade = true, t2]] of o.shops.entries()) { const x = i * w; shop(k, x + 0.3, 0.05, w - 0.6, G - 1.35, trade); k.box('plaster', x, -0.2, -0.6, 0.3, G, 0.6, o.base || W); if (t) word(S, k, x + 0.25, G - 1.2, 0.22, w - 0.5, 0.95, t, plain({ bg, fg, ...(t2 ? { word2: t2 } : {}) })); } k.box('plaster', L - 0.3, -0.2, -0.6, 0.3, G, 0.6, o.base || W); k.box('conc', -0.3, G - 0.22, 0, L + 0.6, 0.18, 1.2, o.trim); }
  const rest = (len) => { for (let f = 0; f < N + 1; f++) { const y = f ? G + (f - 1) * F : 0; for (let x = 1.6; x < len - 2; x += 4) if (rr(0, 1) < 0.8) { win(k, x, y + 1, 1.4, 1.35, { frame: '#cfccc2', glass: '#3b474e' }); k.box('conc', x - 0.2, y + 2.45, 0, 1.8, 0.07, 0.4, o.trim); } } for (let i = 0; i < len * 0.8; i++) k.box('plaster', rr(0, len - 0.4), H - rr(0.4, 2.6), 0.003, rr(0.08, 0.3), rr(0.4, 1.8), 0.004, '#7d786c'); };
  side(k, L, () => rest(d)); left(k, d, () => rest(d)); back(k, L, d, () => rest(L));
  if (o.pillars) for (let x = 0, n = Math.max(2, Math.round(L / 6)); x <= n; x++) k.box('acp', x * (L - 0.7) / n, G, 0, 0.7, H - G + 0.6, 0.5, o.pillars);
  for (const [x, z, w, q] of [[0, -0.2, L, 0.2], [0, -d, L, 0.2], [0, -d, 0.2, d], [L - 0.2, -d, 0.2, d]]) k.box('plaster', x, H, z, w, 0.95, q, o.trim); k.box('conc', 0, H - 0.05, -d, L, 0.08, d, '#8f897d');
  if (o.sheets) { for (let x = -0.8, i = 0; x < L + 0.7; x += 2.1, i++) for (const [z0, z1] of [[1.2, -d / 2], [-d - 0.8, -d / 2]]) slope(k, 'sheet', x, Math.min(L + 0.8, x + 2.12), H + 2.2, z0, H + 3.4, z1, 0.05, pick(o.sheets)); for (let x = 0; x <= L; x += L / 5) for (const z of [-0.2, -d + 0.1]) k.box('metal', Math.min(L - 0.1, x), H, z, 0.1, 2.4, 0.1, '#6b665f'); }
  else { k.box('plaster', L * 0.55, H, -d * 0.6, 4, 2.6, 4.4, W); for (let i = 0; i < 3; i++) tank(k, L * 0.2 + i * 1.5, H, -d * 0.55, 0.6, 1.3); }
  if (o.crown) { const c = '#b9bdbb'; for (let x = 0, n = Math.round(L / 3); x <= n; x++) { k.box('metal', x * (L - 0.14) / n, H, 0.25, 0.14, o.crown, 0.14, c); k.tube('metal', [[x * (L - 0.14) / n + 0.07, H + o.crown, 0.3], [x * (L - 0.14) / n + 0.07, H + o.crown * 0.4, -3]], 0.05, c, 4); } for (let y = 0; y <= 3; y++) k.box('metal', 0, H + o.crown * y / 3 - 0.06, 0.24, L, 0.12, 0.12, c); }
  if (o.porch) { const w = Math.min(7, L * 0.6), x = (L - w) / 2; k.box('conc', x, G - 0.6, 0, w, 0.4, 4.4, o.porch); for (const q of [x + 0.2, x + w - 0.6]) k.box('conc', q, -0.3, 3.7, 0.4, G - 0.2, 0.4, W); }
  return [L, d, H];
}
/** House on any outline: b.p with its front edges first. o.fronts: how many edges look to the road; each gets floors of o.kind like block(), a plain wall with windows elsewhere. o.ground(k, length, i): draws the ground floor of front i. o.flat: no low wall on the roof. Gives the height of its roof. */
export function shape(k, S, b, h, o) {
  setSeed(o.seed); const m = k.m, H = b.gh + b.fl * b.fh, p = b.p, [e, n] = p[0]; k.frame(e, h, n, 0); prism(k, 'plaster', p.map(([x, y]) => [x - e, n - y]), -1.4, H, o.wall); k.m = m;
  for (let i = 0; i < p.length; i++) { const L = on(k, p[i], p[(i + 1) % p.length], h), front = i < o.fronts; if (!o.flat) k.box('plaster', 0, H, -0.2, L, 0.95, 0.2, o.trim);
    for (let f = 0; f < b.fl; f++) { const y = b.gh + f * b.fh; if (front) FRONT[o.kind](k, L, y, b.fh, { ...o, shift: f % 2 }); else for (let x = 1.4; x < L - 2; x += 3.8) if (rr(0, 1) < 0.85) { win(k, x, y + 0.95, 1.5, 1.35, { frame: '#cfccc2', glass: '#3b474e' }); k.box('conc', x - 0.2, y + 2.4, 0, 1.9, 0.07, 0.4, o.trim); } }
    if (front && o.ground) o.ground(k, L, i); if (!front) for (let j = 0; j < L * 0.5; j++) k.box('plaster', rr(0, Math.max(0.1, L - 0.4)), H - rr(0.4, 2.6), 0.003, rr(0.08, 0.3), rr(0.4, 1.8), 0.004, '#8d887c'); }
  k.m = m; return H;
}
/** House of one floor under a roof of sheets, open to the road: small restaurants and stalls. shops as for block(). */
export function stalls(k, S, b, h, { seed, roof, wall, shops, eave = 2.9 }) {
  setSeed(seed); const L = on(k, b.p[0], b.p[1], h), d = size(b.p, 1), w = L / shops.length; k.box('conc', -0.2, -0.8, -d, L + 0.4, 0.84, d + 1.2, '#93877a'); k.box('plaster', 0, 0, -d, L, eave, 0.2, wall); for (const x of [0, L - 0.2]) k.box('plaster', x, 0, -d, 0.2, eave, d, wall);
  for (const [i, [t, bg, fg, trade = true, t2]] of shops.entries()) { const x = i * w, y = rr(-0.15, 0.25); if (i) k.box('plaster', x - 0.08, 0, -d, 0.16, eave, d - 0.2, wall); shop(k, x + 0.12, 0.05, w - 0.24, eave - 0.6, trade); word(S, k, x + 0.12, eave - 0.45 + y, 0.5, w - 0.24, 0.85, t, plain({ bg, fg, ...(t2 ? { word2: t2 } : {}) })); slope(k, 'sheet', x, x + w - 0.05, eave - 0.75 + y, rr(2, 2.8), eave - 0.3 + y, 0.45, 0.03, pick(['#3a6aa0', '#8a8d90', '#2f7a5a', '#a5a196'])); for (const q of [x + 0.15, x + w - 0.25]) k.tube('metal', [[q, 0, 2], [q, eave - 0.7 + y, 2]], 0.03, '#7a7f82', 5); if (rr(0, 1) < 0.7) { const c = pick(['#c23a30', '#2f5fa8', '#e2dfd2']); for (let j = 0; j < 3; j++) { k.box('paint', x + 0.6 + j * 1.1, 0.42, 1.1, 0.42, 0.04, 0.42, c); k.box('paint', x + 0.6 + j * 1.1, 0.44, 1.1, 0.42, 0.42, 0.04, c); for (const [u, v] of [[0, 0], [0.38, 0], [0, 0.38], [0.38, 0.38]]) k.box('paint', x + 0.6 + j * 1.1 + u, 0, 1.1 + v, 0.04, 0.42, 0.04, c); } } }
  for (let x = -0.5, i = 0; x < L + 0.4; x += 2.1, i++) for (const [z0, z1] of [[0.7, -d / 2], [-d - 0.6, -d / 2]]) slope(k, 'sheet', x, Math.min(L + 0.5, x + 2.12), eave + 0.35, z0, eave + 1.5, z1, 0.04, pick(roof)); return [L, d];
}
/** Kerb stones round an outline of points [e, n], two colours by turns. */
export function rim(k, pts, { h = 0.28, w = 0.24, c = ['#c9a02c', '#2b2a28'] } = {}) { let q = 0; const m = k.m; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.75)); for (let j = 0; j < n; j++, q++) { const t = (j + 0.5) / n, e = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; k.frame(e, groundHeight(e, v), v, Math.atan2(b[1] - a[1], b[0] - a[0])); k.box('conc', -L / n / 2, -0.2, -w / 2, L / n - 0.015, h + 0.2, w, c[q % 2]); } } k.m = m; }
/** Flat body with the outline pts from y0 to y1 over the ground at its middle. */
export function slab(k, mat, pts, y0, y1, c) { const m = k.m, e = pts.reduce((s, p) => s + p[0], 0) / pts.length, n = pts.reduce((s, p) => s + p[1], 0) / pts.length; k.frame(e, groundHeight(e, n), n, 0); prism(k, mat, pts.map((p) => [p[0] - e, n - p[1]]), y0, y1, c); k.m = m; }
/** Body whose front bends outwards: outline of a front with n + 1 points, deep metres out in the middle. */
export const bulge = (L, d, deep, n = 14) => [[0, -d], [L, -d], ...Array.from({ length: n + 1 }, (_, i) => { const t = 1 - i / n; return [L * t, deep * Math.sin(Math.PI * t)]; })];
export const cyl = (k, mat, x, y, z, r, h, c, r1 = r, n = 24) => { const g = new THREE.CylinderGeometry(r1, r, h, n); g.translate(x, y + h / 2, z); k.add(mat, g, c); };
/** Boards on a front of length L: [x, y, width, height, word, ground, letters], x as a part of the length. */
export const signs = (k, S, L, list) => { for (const [x, y, w, h, t, bg, fg] of list) word(S, k, x * L, y, 0.62, w, h, t, plain({ bg, fg })); };
/** Hoarding on a frame of steel: L wide, h high, from y up; z in front of the frame. */
export const hoarding = (k, S, x, y, z, L, h, t, bg, fg) => { for (let i = 0; i <= Math.round(L / 2.4); i++) { const q = x + i * L / Math.round(L / 2.4); k.tube('metal', [[q, 0, z - 0.3], [q, y + h, z - 0.3]], 0.06, '#7d8184', 5); k.tube('metal', [[q, 0, z - 1.8], [q, y + h * 0.7, z - 0.32]], 0.045, '#7d8184', 4); } word(S, k, x, y, z, L, h, t, plain({ bg, fg })); };
