// Pieces that the houses along Anegundi Road and on the hill at Kapikad share: blocks of flats on stilts, tiled hip roofs, sunshades, balconies. Everything in the frame of one wall: x from left to right as one stands before it, y up from the floor of the house, z towards the viewer.
import { on, at, win, ac, slope, tank } from '../../route/parts.js';
import { prism, handrail } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, rnd, pick } from '../../surfaces.js';

export const size = (p, i) => { const a = p[i], b = p[(i + 1) % p.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
/** Work before wall i of an outline (against the clock, so the outside is always towards the viewer). f gets the length of the wall. */
export const edge = (k, p, i, h, f) => { const m = k.m, L = on(k, p[i], p[(i + 1) % p.length], h); f(L); k.m = m; };
export const every = (k, p, h, f) => p.forEach((_, i) => edge(k, p, i, h, (L) => f(L, i)));
/** A body with the outline p from y0 to y1. */
export const mass = (k, mat, p, h, y0, y1, c) => { const m = k.m; k.frame(0, h, 0, 0); prism(k, mat, p.map(([e, n]) => [e, -n]), y0, y1, c); k.m = m; };
/** The outline d metres further out (minus: further in); for right angles and blunt ones. */
export const grow = (p, d) => p.map((v, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], u = [v[0] - a[0], v[1] - a[1]], w = [b[0] - v[0], b[1] - v[1]], l = Math.hypot(...u) || 1, q = Math.hypot(...w) || 1, m = [u[1] / l, -u[0] / l], n = [w[1] / q, -w[0] / q], s = 1 + m[0] * n[0] + m[1] * n[1]; return [v[0] + (m[0] + n[0]) * d / s, v[1] + (m[1] + n[1]) * d / s]; });
/** Work on the wall that faces left; x from the back to the front. d = depth of the house. */
export const left = (k, d, f) => { const m = k.m; k.m = at(k, 0, 0, -d, -Math.PI / 2); f(); k.m = m; };
export const back = (k, L, d, f) => { const m = k.m; k.m = at(k, L, 0, -d, Math.PI); f(); k.m = m; };

/** Sunshade over a window: a thin slab with a sloping row of tiles or a painted edge. */
export const shade = (k, x, y, w, z = 0, c = '#8f4334', deep = 0.55, tiled = false) => { if (tiled) slope(k, 'tile', x, x + w, y, z + deep, y + 0.26, z, 0.07, c); else { k.box('conc', x, y, z, w, 0.07, deep, '#cfc6b8'); k.box('paint', x - 0.01, y - 0.012, z + deep, w + 0.02, 0.1, 0.03, c); } };
/** Window of coloured glass in a dark or light frame with its shade; bars in front if wanted. */
export const pane = (k, x, y, w, h, { z = 0, frame = '#5b5d5f', glass = '#39434a', nx = 2, bars = false, over = '#8f4334', deep = 0.5, tiled = false } = {}) => { win(k, x, y, w, h, { z, frame, glass, nx }); if (over) shade(k, x - 0.22, y + h + 0.14, w + 0.44, z, over, deep, tiled); if (bars) { for (let u = x + 0.12; u < x + w - 0.05; u += 0.16) k.box('metal', u, y, z + 0.1, 0.018, h, 0.018, '#4a4a48'); for (const v of [y + 0.05, y + h / 2, y + h - 0.07]) k.box('metal', x, v, z + 0.1, w, 0.022, 0.022, '#4a4a48'); } };
/** Small window of glass louvres, as bathrooms have. */
export const louvre = (k, x, y, w = 0.6, h = 0.9, z = 0) => { k.box('dark', x, y, z - 0.02, w, h, 0.04, '#26292a'); for (let v = y + 0.05; v < y + h - 0.04; v += 0.13) k.box('glass', x + 0.03, v, z + 0.015, w - 0.06, 0.1, 0.02, '#75858a', [0.45, 0, 0]); };
/** Pipe down the wall. */
export const pipe = (k, x, y0, y1, z = 0.09, c = '#d9d5ca') => { k.tube('paint', [[x, y0, z], [x, y1, z]], 0.055, c, 7); for (let y = y0 + 1.2; y < y1; y += 2.9) k.box('paint', x - 0.08, y, z - 0.09, 0.16, 0.07, 0.16, c); };
/** Balcony: a dark opening with a slab before it. how: 'wall' a solid parapet, 'bars' a railing, 'cage' bars up to the ceiling, 'glazed' closed with windows. */
export const balcony = (k, x, y, w, { fh = 3, out = 1.15, z = 0, how = 'bars', c = '#d9cdb8', slab = '#cbbfaa', rail = '#4a4744', door = '#6b4a34', washing = 0.25, soffit = '#b9ae9c' } = {}) => {
  k.box('dark', x, y + 0.02, z - 0.02, w, fh - 0.5, 0.04, '#2a2724'); k.box('wood', x + w * 0.12, y + 0.05, z + 0.02, Math.min(1.1, w * 0.4), 2.1, 0.04, door); if (w > 2.3) win(k, x + w * 0.55, y + 0.95, Math.min(1.3, w * 0.36), 1.2, { z: z + 0.02, frame: '#8a8379', glass: '#465056' });
  k.box('conc', x - 0.08, y - 0.13, z, w + 0.16, 0.14, out, slab); k.box('paint', x - 0.08, y - 0.15, z + 0.02, w + 0.16, 0.015, out - 0.04, soffit);
  if (how === 'wall') { k.box('plaster', x - 0.08, y, z + out - 0.11, w + 0.16, 0.92, 0.11, c); for (const u of [x - 0.08, x + w - 0.03]) k.box('plaster', u, y, z, 0.11, 0.92, out - 0.11, c); k.box('conc', x - 0.11, y + 0.92, z + out - 0.14, w + 0.22, 0.05, 0.17, slab); }
  else if (how === 'glazed') { k.box('plaster', x - 0.05, y, z + out - 0.1, w + 0.1, 0.85, 0.1, c); k.box('glass', x, y + 0.86, z + out - 0.07, w, fh - 1.35, 0.03, '#4b5a63'); for (let u = 0; u <= Math.round(w / 0.75); u++) k.box('acp', x + (w - 0.05) * u / Math.round(w / 0.75), y + 0.86, z + out - 0.05, 0.05, fh - 1.35, 0.04, '#dfe0dc'); for (const u of [x - 0.03, x + w]) { k.box('plaster', u, y, z, 0.03, 0.85, out - 0.1, c); k.box('glass', u, y + 0.86, z, 0.03, fh - 1.35, out - 0.08, '#4b5a63'); } }
  else { const H = how === 'cage' ? fh - 0.45 : 0.95; for (let u = x; u <= x + w + 0.01; u += how === 'cage' ? 0.17 : 0.13) k.box('metal', u, y, z + out - 0.06, 0.018, H, 0.018, rail); for (const v of how === 'cage' ? [0.06, 1, H] : [0.08, H]) { k.box('metal', x, y + v, z + out - 0.07, w, 0.035, 0.035, rail); for (const u of [x, x + w - 0.03]) k.box('metal', u, y + v, z, 0.035, 0.035, out - 0.05, rail); } for (const u of [x, x + w - 0.02]) for (let q = 0.12; q < out; q += 0.15) k.box('metal', u, y, z + q, 0.018, H, 0.018, rail); }
  if (rnd() < washing) for (let i = 0, u = x + 0.2; i < 4 && u < x + w - 0.5; i++, u += rr(0.45, 0.7)) k.box('cloth' in k.mats ? 'cloth' : 'paint', u, y + 1.05, z + out * 0.55, rr(0.3, 0.45), rr(0.55, 0.85), 0.015, pick(['#d6d2c6', '#4f6a93', '#b8473f', '#d9b85a', '#5f8f7a', '#e6e2da']));
};
/** Low hip roof of Mangalore tiles over x 0..L, z -d..0, with cement along its ridges. */
export function hip(k, x0, x1, z0, z1, y, rise, { over = 0.6, c = '#f2dccf', ridge = '#a59c8d', t = 0.1, mat = 'tile' } = {}) {
  const a = x0 - over, b = x1 + over, f = Math.max(z0, z1) + over, g = Math.min(z0, z1) - over, W = b - a, D = f - g, r = Math.min(W, D) / 2, m = k.m, yy = y - 0.02, along = W >= D;
  if (along) { slope(k, mat, a, b, yy, f, yy + rise, (f + g) / 2, t, c, r, r); k.m = at(k, a + b, 0, f + g, Math.PI); slope(k, mat, a, b, yy, f, yy + rise, (f + g) / 2, t, c, r, r); k.m = m; } else for (const s of [0, 1]) { k.m = s ? at(k, a + b, 0, f + g, Math.PI) : m; slope(k, mat, a, b, yy, f, yy + rise, f - r, t, c, r - 0.01, r - 0.01); k.m = m; }
  for (const s of [1, -1]) { const cx = (a + b) / 2, cz = (f + g) / 2, n = k.m; k.m = at(k, cx, 0, cz, s * Math.PI / 2); if (along) slope(k, mat, -D / 2, D / 2, yy, W / 2, yy + rise, W / 2 - r, t, c, r - 0.01, r - 0.01); else slope(k, mat, -D / 2, D / 2, yy, W / 2, yy + rise, 0, t, c, r, r); k.m = n; }
  const R = along ? [[a + r, (f + g) / 2], [b - r, (f + g) / 2]] : [[(a + b) / 2, f - r], [(a + b) / 2, g + r]], top = y + rise + t; k.tube('conc', [[R[0][0], top, R[0][1]], [R[1][0] + 0.001, top, R[1][1]]], 0.11, ridge, 6); for (const [u, v, q] of [[a, f, 0], [a, g, along ? 0 : 1], [b, f, along ? 1 : 0], [b, g, 1]]) k.tube('conc', [[u, y + t, v], [R[q][0], top, R[q][1]]], 0.1, ridge, 6);
}
/** Roof of corrugated sheets on steel posts over a flat roof: x0..x1, z0..z1, falling towards the viewer. */
export function sheetRoof(k, x0, x1, z0, z1, y0, y1, base, c = '#6f6a66', edgeC = '#8a4433') { slope(k, 'sheet', x0, x1, y0, z1, y1, z0, 0.04, c); k.box('metal', x0, y0 - 0.12, z1 - 0.04, x1 - x0, 0.16, 0.05, edgeC); const xa = x0 < 0 ? 0.25 : x0 + 0.5, xb = x0 < 0 ? x1 + x0 - 0.25 : x1 - 0.2, zf = Math.min(z1 - 0.6, 0), N = Math.max(1, Math.round((xb - xa) / 3.1)), yf = y0 + (y1 - y0) * (z1 - zf) / (z1 - z0); /* posts stand on the house, not beside it */ for (let i = 0, x = xa; i <= N; i++, x = xa + (xb - xa) * i / N) { k.box('metal', x, base, zf, 0.07, yf - base, 0.07, '#7b7873'); k.box('metal', x, base, z0 + 0.5, 0.07, y1 - base - 0.02, 0.07, '#7b7873'); k.tube('metal', [[x + 0.03, y0 - 0.02, z1 - 0.1], [x + 0.03, y1 - 0.06, z0 + 0.1]], 0.035, '#7b7873', 5); } }

/** What hangs on one wall of a block of flats, floor by floor. cols: [x, kind, width, extras]; x may be negative: counted from the right end.
 *  w window · v louvre · b balcony · o band in the second colour with a window · d pipe · p a part of the wall that stands `out` further forward */
export function facade(k, L, cols, { G, fh, n, wall, band = '#c8703a', shadeC = '#8f4334', frame, glass }) {
  const X = (x) => (x < 0 ? L + x : x), H = G + n * fh; for (const [x, kind, w, o = {}] of cols) { const a = X(x), z = o.z || 0;
    if (kind === 'p') { k.box('plaster', a, o.y0 ?? G, 0, w, (o.y1 ?? H) - (o.y0 ?? G), o.out || 0.6, o.c || wall); continue; } if (kind === 'd') { pipe(k, a, o.y0 ?? 0.3, H - 0.1, z + 0.09); continue; } if (kind === 'o') k.box('plaster', a, G, z, w, H - G, 0.035, o.c || band);
    for (let f = o.from || 0; f < (o.to || n); f++) { const y = G + f * fh; if (kind === 'w' || kind === 'o') { const q = kind === 'o' ? Math.min(w - 0.25, 1.5) : w, u = kind === 'o' ? a + (w - q) / 2 : a; pane(k, u, y + (o.y ?? 0.95), q, o.h || 1.25, { z: z + (kind === 'o' ? 0.04 : 0), nx: o.nx || Math.max(2, Math.round(q / 0.75)), over: kind === 'o' ? null : shadeC, frame: frame || pick(['#5b5d5f', '#6a6b6b', '#d9d8d2']), glass: glass || pick(['#39434a', '#414b50', '#2f383e']), bars: rnd() < (o.bars ?? 0.12), tiled: o.tiled }); if (rnd() < (o.ac ?? 0.16)) ac(k, u + 0.1, y + 0.15, z + (kind === 'o' ? 0.04 : 0)); }
      if (kind === 'v') { louvre(k, a, y + 1.15, w, 0.85, z); shade(k, a - 0.15, y + 2.12, w + 0.3, z, shadeC, 0.4); }
      if (kind === 'b') balcony(k, a, y + 0.05, w, { fh, z, ...o, how: Array.isArray(o.how) ? pick(o.how) : o.how }); } } }
/** A block of flats: open stilts for cars below (G high), n floors of fh above. faces[i] = what hangs on wall i. */
export function flats(k, p, h, { G = 2.9, fh = 3.05, n = 6, wall = '#e9e4da', stilts = true, faces = {}, band, shadeC, frame, glass, parapet = 0.9, coping, core = [], down = 1.2, step = 4.2, roof = '#9b958a', slabLines, ground = '#c9c0b2', skin = 'plaster' } = {}) {
  const H = G + n * fh; mass(k, skin, p, h, G, H, wall); mass(k, 'conc', grow(p, -0.05), h, -down, 0.02, '#857d72'); mass(k, 'conc', grow(p, -0.12), h, H, H + 0.04, roof);
  if (stilts) { mass(k, 'conc', grow(p, 0.02), h, G - 0.35, G, wall); every(k, p, h, (L) => { const q = Math.max(1, Math.round(L / step)); for (let i = 0; i < q; i++) k.box(skin, L * i / q - (i ? 0.3 : 0), 0, -0.45, 0.6, G - 0.3, 0.45, ground); }); for (const c of core) mass(k, 'plaster', c, h, 0, G - 0.3, '#b9b0a2'); } else mass(k, 'plaster', p, h, 0, G, wall);
  every(k, p, h, (L, i) => { if (slabLines) for (let f = 1; f < n; f++) k.box('plaster', 0, G + f * fh - 0.1, 0, L, 0.14, 0.05, slabLines); if (faces[i]) facade(k, L, faces[i], { G, fh, n, wall, band, shadeC, frame, glass }); if (parapet) { k.box(skin, 0, H, -0.18, L, parapet, 0.18, wall); if (coping) k.box('paint', -0.05, H + parapet, -0.24, L + 0.1, 0.1, 0.32, coping); } });
  return H;
}
/** Head of the stairs and tanks on a flat roof, in the frame of the front wall. */
export function rooftop(k, x, z, y, { w = 4, d = 5, h = 2.6, c = '#ddd6c9', tanks = 2 } = {}) { k.box('plaster', x, y, z - d, w, h, d, c); k.box('conc', x - 0.25, y + h, z - d - 0.25, w + 0.5, 0.14, d + 0.5, '#a89f91'); for (let i = 0; i < tanks; i++) tank(k, x + w + 1.1 + i * 1.4, y + 0.05, z - 1.2 - (i % 2) * 0.4); }
/** Iron railing on a low wall: bars with small spikes, posts every `post` metres. In the frame of the wall. */
export const ironwork = (k, L, y, h, { z = 0, c = '#2a2c2d', gap = 0.13, post = 2.4, knob } = {}) => { for (let x = 0.05; x < L; x += gap) k.box('metal', x, y, z, 0.016, h, 0.016, c); for (const v of [0.08, h - 0.18]) k.box('metal', 0, y + v, z - 0.005, L, 0.03, 0.026, c); for (let x = 0; x <= L + 0.01; x += post) { k.box('metal', Math.min(x, L - 0.05), y - 0.1, z - 0.015, 0.05, h + 0.2, 0.05, c); if (knob) k.box('paint', Math.min(x, L - 0.05) - 0.012, y + h + 0.1, z - 0.027, 0.075, 0.075, 0.075, knob); } };
/** Stand on the ground at e, n; x points along the compass direction deg minus 90, z towards the compass direction deg + 90. */
export const stand = (k, e, n, yaw, f, y = groundHeight(e, n)) => { const m = k.m; k.frame(e, y, n, yaw); f(); k.m = m; };
/** Along a wall in steps, each step standing on the ground of its own place: f(length, from, how high the ground is at the end, seen from the start). */
export function along(k, pts, step, f) { const m = k.m; let s = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.max(1, Math.round(L / step)), yaw = Math.atan2(b[1] - a[1], b[0] - a[0]), P = (j) => [a[0] + (b[0] - a[0]) * j / N, a[1] + (b[1] - a[1]) * j / N]; for (let j = 0; j < N; j++, s += L / N) { const p = P(j), q = P(j + 1), hp = groundHeight(...p), hq = groundHeight(...q); k.frame(p[0], Math.max(hp, hq), p[1], yaw); f(L / N, s, Math.min(hp, hq) - Math.max(hp, hq), j === N - 1 && i === pts.length - 1); } } k.m = m; }
/** Several stems from one foot with feather leaves: cane palms. */
export const canes = (P, list) => { for (const [e, n, H] of list) for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.18 + 0.09 * i; P.palm(e + Math.cos(a) * r, n + Math.sin(a) * r, H * rr(0.4, 0.66), [Math.cos(a) * rr(0.1, 0.4), Math.sin(a) * rr(0.1, 0.4)], 1.75, 8, 'cane'); } };
/** Street lamps that hang on line poles: an arm and a flat head. */
export const arms = (k, list) => { for (const l of list) stand(k, l.e, l.n, Math.PI / 2 - l.arm * Math.PI / 180, () => { k.tube('metal', [[-0.1, l.H - 0.5, 0], [0.55, l.H - 0.1, 0], [1, l.H, 0]], 0.028, '#8d9294', 6); k.box('paint', 0.85, l.H - 0.03, -0.12, 0.62, 0.09, 0.24, '#a3a7a8', [0, 0, 0.1]); k.box('glass', 0.92, l.H - 0.045, -0.09, 0.46, 0.015, 0.18, '#dcdccf', [0, 0, 0.1]); k.box('metal', -0.2, l.H - 0.62, -0.18, 0.14, 0.12, 0.36, '#6d6f6f'); }); };
export { handrail };
