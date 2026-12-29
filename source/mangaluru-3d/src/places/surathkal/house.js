// Tools for the shop houses of NH 66 in Surathkal and north of it: a house of shops made from a list, round roofs, roofs of sheets over a terrace, marks of rain. First written for ./build.js; the place surathkalnorth uses them too.
import { side, win, shop, slope, glaze, ac, tank } from '../../route/parts.js';
import { word } from '../nhsouth/fit.js';
import { plate, handrail } from '../../route/shape.js';
import { rr, pick } from '../../surfaces.js';
import { begin, shut, plain, leftWall } from '../hosabettu/kit.js';

export const RED = '#c22f2c', NAVY = '#1f3a72', WHITE = '#e9e7e0', GREY = '#a9adad', DARK = '#8d9192', STAIN = ['#8f8a7f', '#7d786e', '#6b675e', '#9c968a'];
/** Round roof of sheets from x0 to x1, its edge at y, h high, from z0 back to z1. */
export const vault = (k, mat, x0, x1, y, h, z0, z1, c, n = 14) => { const q = (i, r) => [x0 + (x1 - x0) * i / n, y + (h + r) * Math.sin(Math.PI * i / n)]; plate(k, mat, [...Array.from({ length: n + 1 }, (_, i) => q(i, 0.06)), ...Array.from({ length: n + 1 }, (_, i) => q(n - i, 0)).map(([a, b]) => [a, b - 0.02])], z1, z0, c); };
/** Long marks of rain on a front, between y0 and y1. */
export const rain = (k, L, y0, y1, n, z = 0.012, C = STAIN) => { for (let i = 0; i < n; i++) { const h = rr(0.3, Math.min(1.8, y1 - y0)); k.box('conc', rr(0, L - 0.4), rr(y0, y1 - h), z, rr(0.06, 0.4), h, 0.006, pick(C)); } };
/** Roof of sheets over a terrace: two slopes from the edges at y0 up to the ridge at y1, on posts that begin at base. */
export const cover = (k, L, d, { base, y0, y1, c, c2 = c, over = 0.8, post = '#7a6a5c', n = 4 }) => { slope(k, 'sheet', -over, L + over, y0, over, y1, -d / 2, 0.06, c); slope(k, 'sheet', -over, L + over, y0, -d - over, y1, -d / 2, 0.06, c2); for (let i = 0; i <= n; i++) for (const z of [-0.15, -d + 0.15]) k.tube('metal', [[i * (L - 0.2) / n + 0.1, base, z], [i * (L - 0.2) / n + 0.1, y0 + 0.25, z]], 0.05, post, 6); };
/** House of shops from a list. c: wall, H: height of the walls, slabs: [y, how far out, colour], rows: [y, height, what, how many, x0, x1, more], signs: [x, y, w, h, words, ground, letters, z, second word], sides: heights of windows on both side walls. */
export function house(k, S, b, h, seed, o) {
  const [L, d] = begin(k, b, h, seed), T = o.trim || '#c9c2b0', bays = (o.rows || []).filter((r) => r[2] === 'open' && r[0] < 1).flatMap(([y, q, , n = 1, x0 = 0.4, x1 = L - 0.4]) => Array.from({ length: n }, (_, i) => { const w = (x1 - x0) / n; return [x0 + i * w + 0.12, x0 + (i + 1) * w - 0.12, y, y + q]; })).sort((p, q) => p[0] - q[0]);
  if (!bays.length) k.box('plaster', 0, -1.2, -d, L, o.H + 1.2, d, o.c); else { /* open shops: the wall stands 2.5 m back behind them */ const Y = Math.max(...bays.map((q) => q[3])); let x = 0; k.box('plaster', 0, -1.2, -d, L, o.H + 1.2, d - 2.5, o.c); k.box('plaster', 0, Y, -2.5, L, o.H - Y, 2.5, o.c); for (const [a, c, y0] of [...bays, [L, L, 0]]) { if (a > x + 0.02) k.box('plaster', x, -1.2, -2.5, a - x, Y + 1.2, 2.5, o.c); if (c > a) k.box('conc', a, -1.2, -2.5, c - a, y0 + 1.15, 2.5, '#a59d90'); x = c; } } k.box('conc', -0.2, -1.2, -d, L + 0.4, 1.28, d + (o.pod ?? 0.9), '#a59d90');
  for (const [y, out = 0.5, c = T] of o.slabs || []) k.box('conc', -0.1, y - 0.2, -0.2, L + 0.2, 0.2, 0.2 + out, c); if (o.par) k.box('plaster', -0.05, o.H - 0.05, -0.15, L + 0.1, o.par[0], 0.2, o.par[1] || o.c);
  for (const [y, q, what, n = 1, x0 = 0.4, x1 = L - 0.4, m = {}] of o.rows || []) { const z = m.z || 0, w = (x1 - x0) / n; if (what === 'win') for (let i = 0; i < n; i++) win(k, x0 + (i + 0.5) * w - w * (m.share || 0.6) / 2, y, w * (m.share || 0.6), q, { frame: m.frame || '#e6e2d8', nx: m.nx || 2, ny: m.ny || 1, z, ...(m.glass ? { glass: m.glass } : {}) });
    else if (what === 'glass') glaze(k, x0, y, x1 - x0, q, n, m.ny || 1, { glass: m.glass || '#33424a', frame: m.frame || '#c9cfd0', z: z + 0.03 }); else if (what === 'shut') for (let i = 0; i < n; i++) shut(k, x0 + i * w + 0.08, y, w - 0.16, q, m.c || GREY, m.c2 || DARK, z + 0.03); else if (what === 'dark') k.box('dark', x0, y, z + 0.01, x1 - x0, q, 0.04, m.c || '#3a3733');
    else if (what === 'open') for (let i = 0; i < n; i++) shop(k, x0 + i * w + 0.12, y, w - 0.24, q, (m.trade || ['stores', 'cloth', 'mobile', 'bakery', 'medical'])[i % (m.trade?.length || 5)]);
    else if (what === 'rail') { k.box('dark', x0, y, z + 0.01, x1 - x0, q, 0.04, m.c || '#4a4740'); const out = m.out ?? 0.5; handrail(k, [[x0, y, z + out], [x1, y, z + out]], m.high || 0.9, { color: m.rail || '#c9cccb', bars: [1, 0.66, 0.33] }); for (let i = 0; i <= n; i++) k.box('plaster', x0 + i * w - 0.12, y, z + out - 0.2, 0.24, q, 0.24, m.post || o.c); } }
  for (const [x, y, w, q, t, bg, fg, z = 0.16, t2] of o.signs || []) word(S, k, x, y, z, w, q, t, plain({ bg, fg, ...(t2 ? { word2: t2 } : {}) }));
  if (o.sides) { const f = (W) => { for (const y of o.sides) for (let x = 1.6; x < W - 2; x += 3.7) win(k, x, y, 1.4, 1.3, { frame: o.sideFrame || '#c9c6bb' }); }; side(k, L, () => f(d)); leftWall(k, d, () => f(d)); }
  if (o.roof) cover(k, L, d, o.roof); if (o.rain) rain(k, L, o.rain[0], o.rain[1], o.rain[2] || 24); for (const [x, y, z = -3] of o.tanks || []) tank(k, x, y, z, 0.7, 1.3); for (const [x, y, z = 0] of o.acs || []) ac(k, x, y, z);
  return [L, d];
}
/** Length of a building's front, before begin() has said it. */
export function L10(b) { return Math.hypot(b.p[1][0] - b.p[0][0], b.p[1][1] - b.p[0][1]); }
