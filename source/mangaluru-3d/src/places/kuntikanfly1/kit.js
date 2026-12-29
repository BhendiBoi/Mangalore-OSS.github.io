// Pieces that the places along NH 66 at Kuntikan share: fences of yellow hoops, the railing of three thin pipes, white lines, the grid of a front in glass.
import { stand, along } from '../anegundi1/kit.js';
import { ribbon } from '../../route/props.js';
import { road } from '../../route/roads.js';
import { groundHeight } from '../../terrain.js';
import { PLACES } from '../index.js';
import { rr, rnd, pick } from '../../surfaces.js';
import { noise } from '../anegundi3/earth.js';
import { blades } from '../kuntikan1/kit.js';

export const railsOf = (id, q) => PLACES.find((p) => p.id === id).mine.rails.filter((r) => q.test(r.map.note || ''));
/** Barriers of bent yellow pipe, each a hoop about 2.2 m long with thin bars, rusty, now and then one leans or is missing. */
export function hoops(k, pts, { gaps = 0.08, c = ['#b8862f', '#a97a2c', '#c0913a', '#8f6a34'] } = {}) {
  along(k, pts, 2.35, (l, s, dy) => { if (rnd() < gaps) return; const m = k.m, C = pick(c), h = rr(0.86, 0.98), w = l - 0.12, t = rr(-0.05, 0.05); k.m = m.clone(); const P = (x, y) => [x, y + dy * x / l, t * y];
    k.tube('metal', [P(0.05, -0.15), P(0.05, h - 0.14), P(0.09, h - 0.04), P(0.2, h), P(w - 0.15, h), P(w - 0.04, h - 0.04), P(w, h - 0.14), P(w, -0.15)], 0.024, C, 6); k.tube('metal', [P(0.05, 0.14), P(w, 0.14)], 0.017, C, 5); for (let x = 0.32; x < w - 0.15; x += 0.3) k.tube('metal', [P(x, 0.14), P(x, h)], 0.011, C, 4); k.m = m; });
}
/** Three thin pipes in fields of yellow and black between posts; posts: a short one of concrete every so often. */
export function pipes(k, pts, { H = 0.9, posts = true } = {}) {
  let i = 0; along(k, pts, 2.4, (l, s, dy) => { const bent = rnd() < 0.08 ? rr(-0.12, 0.05) : 0; k.tube('metal', [[0, -0.2, 0], [0, H + 0.02, 0]], 0.03, '#b8882c', 6); for (const y of [0.24, 0.56, H - 0.03]) for (let j = 0; j < 3; j++) k.tube('metal', [[l * j / 3, y + dy * j / 3 + (j ? bent * (j === 1 ? 1 : 0.6) : 0), 0], [l * (j + 1) / 3, y + dy * (j + 1) / 3 + (j < 2 ? bent * (j ? 0.6 : 1) : 0), 0]], 0.02, (i + j) % 3 ? '#c4943a' : '#2b2a28', 6); i++; if (posts && rnd() < 0.12) k.box('conc', l * 0.5, -0.2, -0.32, 0.24, rr(0.6, 0.85), 0.2, '#8d877a'); });
}
/** White lines on a road of the ground: [metres to the right, dash 0 = unbroken]. from and to in metres along it. */
export function lines(k, id, list, { from = 0, to } = {}) {
  const R = road(id), end = Math.min(to ?? R.length, R.length); for (const [r, dash, wear = 0.12] of list) for (let s = from + (dash ? 1.5 : 0); s < end - 0.3; s += dash || 3) { if (rnd() < wear) continue; ribbon(k, 'paint', R, { a: s, b: Math.min(end, s + (dash ? 3 : 3)), l: r - 0.06, r: r + 0.06, lift: 0.014, color: pick(['#d5d1c6', '#c6c2b7', '#b7b3a8']) }); }
}
/** Dust, tyre marks and seams on the highway, faint: strips of slightly other grey. */
export function wear(k, id, half, inner) { const R = road(id); for (const s of [-1, 1]) for (let a = 0; a < R.length - 1; a += 4) ribbon(k, 'conc', R, { a, b: Math.min(R.length, a + 4), l: Math.min(s * half, s * (half - rr(0.5, 1))), r: Math.max(s * half, s * (half - rr(0.5, 1))), lift: 0.008, color: pick(['#8c7d69', '#857765', '#93836d']) }); void inner; }
/** Glass front in panes with thin dark bars, some panes open or darker. */
export function panes(k, x, y, w, h, nx, ny, { z = 0, glass = ['#3f7fa0', '#4a8bab', '#36708f', '#558fae'], bar = '#1f3a4a', dark = 0.02 } = {}) { const a = w / nx, b = h / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) k.box('glass', x + i * a, y + j * b, z, a, b, 0.03, rnd() < dark ? '#1b2227' : pick(glass)); for (let i = 0; i <= nx; i++) k.box('paint', x + i * a - 0.02, y, z + 0.03, 0.04, h, 0.03, bar); for (let j = 0; j <= ny; j++) k.box('paint', x, y + j * b - 0.02, z + 0.03, w, 0.04, 0.028, bar); }
/** Tall grass and weeds at the foot of a wall or beside a road, blade by blade, half green and half dry, in clumps as in the pictures. o: { wide, per tufts to a metre, H metres, dry 0..1, y(e, n) the ground it stands on } */
export function grass(k, pts, { wide = 1.2, per = 9, H = 0.42, dry = 0.4, y = groundHeight } = {}) {
  const B = []; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let j = 0, N = Math.round(L * per); j < N; j++) { const s = rnd() * L, d = rr(-0.5, 0.5) * wide, e = a[0] + u[0] * s - u[1] * d, n = a[1] + u[1] * s + u[0] * d, f = noise(e * 0.5, n * 0.5), h = H * (0.45 + 1.15 * f); if (f < 0.24) continue; const g = y(e, n) - 0.03, old = noise(e * 0.31 + 40, n * 0.31) < dry;
    for (let q = 0; q < 8; q++) { const w = rr(0, 6.28), t = rr(0.12, 0.75); B.push([e + rr(-0.12, 0.12), g, -n + rr(-0.12, 0.12), Math.cos(w) * t, 1, Math.sin(w) * t, h * rr(0.6, 1.5), rr(0.014, 0.026), old && q % 3 ? pick(['#a08a52', '#b09a60', '#8f7c4a', '#96824c']) : pick(['#66803a', '#7a9242', '#8aa04a', '#5a7434', '#95a452'])]); } } } blades(k, B);
}
/** A sapling that grew out of the foot of a wall: some bare stems with single broad leaves up to their tips, flat against the face. */
export function sapling(k, e, n, h, yaw, stems = 2) { const m = k.m, L = [], g = groundHeight(e, n), x = Math.cos(yaw), z = Math.sin(yaw); k.frame(0, 0, 0, 0); for (let i = 0; i < stems; i++) { const H = h * (1 - 0.22 * i), lean = (i % 2 ? 0.04 : -0.24) * H, P = (t) => [e + x * lean * t ** 1.3, g + H * t, -(n + z * lean * t ** 1.3)]; k.tube('paint', [0, 0.25, 0.5, 0.75, 1].map(P), 0.022, '#6d5a48', 5, 0.008); for (let t = 0.22; t < 1; t += 0.12 / H) { const p = P(t), a = rr(0, 6.28); for (let q = 0; q < 2; q++) L.push([...p, Math.cos(a + q * 2.6), rr(-0.3, 0.5), Math.sin(a + q * 2.6), rr(0.17, 0.28), 0.14, pick(['#7da343', '#94b650', '#6a9039', '#a3bf5c'])]); } } k.m = m; blades(k, L); }
/** A round lamp on a post of a garden wall. */
export const globe = (k, e, n, y, r = 0.2) => stand(k, e, n, 0, () => { k.tube('paint', [[0, 0, 0], [0, 0.16, 0]], 0.05, '#4a4540', 7); k.tube('glass', [[0, 0.16, 0], [0, 0.2, 0]], 0.02, '#fff', 5); }, y);
export const base = (e, n) => groundHeight(e, n);
