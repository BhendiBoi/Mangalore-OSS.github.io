// Small helpers for the models of Pinto's Lane, used by build.js and things.js. Metres from the front of a house: x left to right, y up from the ground, z towards the viewer. Nothing here says where something stands.
import { on, side, win, slope } from '../../route/parts.js';
import { plate } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick } from '../../surfaces.js';
import { left, cyl, stand, hole } from '../lcpairoad/kit.js';
import { place } from './street.js';

export const K = 'plaster', TILES = '#b39a72', SHEET = '#6d5d54', LAT = ['#b96c52', '#ab6049', '#c67c62'];
/** Letters without a ground of their own. */
export const letters = (S, k, x, y, z, w, h, t, fg) => { if (t) S.add(k.m, x, y, z, w, h, { t, fg, clear: true, unlit: true, sharp: 1.6 }); };
/** Flat board with its frame; rows: [words, colour, lower edge, height, from, to] in shares of the board. */
export const sign = (S, k, x, y, z, w, h, bg, rows) => { k.box('metal', x - 0.04, y - 0.04, z - 0.13, w + 0.08, h + 0.08, 0.1, '#4a4a4a'); k.box('paint', x, y, z - 0.03, w, h, 0.03, bg); for (const [t, fg, v, q, a = 0.05, b = 0.95] of rows) letters(S, k, x + w * a, y + h * v, z + 0.012, w * (b - a), h * q, t, fg); };
export const rod = (k, x, z, H, c = '#8d9396', r = 0.035, y = -0.3) => k.tube('metal', [[x, y, z], [x, H, z]], r, c, 6);
export const each = (pts, f) => pts.slice(1).forEach((q, i) => f(pts[i], q));
/** Body of a house. rec: the ground floor lies so far back, up to gh, so that shops or cars fit in; feet: x of the pillars before it. */
export const body = (k, L, d, H, c, { rec = 0, gh = 3, feet = [], foot = c, back = '#8a8378', w = 0.4 } = {}) => { if (!rec) { k.box(K, 0, -0.8, -d, L, H + 0.8, d, c); return; } k.box(K, 0, gh, -d, L, H - gh, d, c); k.box(K, 0, -0.8, -d, L, gh + 0.8, d - rec, back); for (const x of feet) k.box(K, x, -0.8, -w, w, gh + 0.8, w, foot); };
/** Same window at each x. o as in win. */
export const wins = (k, X, y, w, h, o = {}) => { for (const x of X) { win(k, x, y, w, h, { frame: '#d4d1c8', ...o }); if (o.hood) k.box(K, x - 0.15, y + h + 0.1, 0, w + 0.3, 0.08, 0.5, o.hood); } };
/** Does the same on the front (x along it), the wall facing right and the wall facing left. */
export const flanks = (k, L, d, f) => { side(k, L, () => f(1)); left(k, d, () => f(-1)); };
/** Railing of thin bars on a balcony or terrace. */
export const railing = (k, x0, x1, y, z, h = 0.95, c = '#3a3d40', step = 0.16) => { for (const q of [0.05, h]) k.box('metal', x0, y + q, z - 0.02, x1 - x0, 0.045, 0.045, c); for (let x = x0; x <= x1; x += step) k.box('metal', x, y, z - 0.01, 0.022, h, 0.022, c); };
/** A balcony cut into the front: dark room with a door, slab and railing. wall: solid parapet in that colour instead of bars. */
export const loggia = (k, x, y, w, h, { z = 0.02, out = 0.9, rail = '#3a3d40', slab = '#b9b5ab', wall, room = '#4a4640' } = {}) => { k.box('dark', x, y, z - 0.02, w, h, 0.03, room); win(k, x + w * 0.12, y + 0.02, w * 0.34, h * 0.82, { frame: '#8a7a68', nx: 2, z: z + 0.02 }); win(k, x + w * 0.56, y + 0.8, w * 0.32, h * 0.48, { frame: '#b8b4aa', nx: 2, z: z + 0.02 }); k.box(K, x - 0.08, y - 0.14, z, w + 0.16, 0.15, out, slab); if (wall) { k.box(K, x - 0.08, y, z + out - 0.12, w + 0.16, 0.95, 0.12, wall); for (const u of [x - 0.08, x + w - 0.04]) k.box(K, u, y, z, 0.12, 0.95, out, wall); } else { railing(k, x, x + w, y, z + out - 0.05, 0.95, rail); for (const u of [x, x + w]) for (const q of [0.05, 0.95]) k.box('metal', u - 0.02, y + q, z, 0.04, 0.04, out - 0.05, rail); } };
/** Roof with a ridge along the front: two slopes and the pointed walls at its ends. */
export const gable = (k, x0, x1, z0, z1, y, H, c = TILES, wall = '#b9ae98', mat = 'tile') => { const m = (z0 + z1) / 2; slope(k, mat, x0, x1, y, z0, y + H, m, 0.08, c); slope(k, mat, x0, x1, y, z1, y + H, m, 0.08, c); k.tube('tile', [[x0, y + H + 0.06, m], [x1, y + H + 0.06, m]], 0.09, '#7d4432', 5); const k0 = k.m, w = z0 - z1; side(k, x1 - 0.5, () => plate(k, K, [[-z0 + 0.5, y], [-z0 + w - 0.5, y], [-m, y + H - 0.3]], -0.1, 0, wall)); side(k, x0 + 0.6, () => plate(k, K, [[-z0 + 0.5, y], [-z0 + w - 0.5, y], [-m, y + H - 0.3]], -0.1, 0, wall)); k.m = k0; };
/** Large sheet roof on thin posts. */
export const sheets = (k, x0, x1, z0, z1, y0, y1, foot, c = '#7f8688', mat = 'sheet') => { slope(k, mat, x0, x1, y0, z0, y1, z1, 0.06, c); const n = Math.max(2, Math.round((x1 - x0) / 4)); for (let i = 0; i <= n; i++) { const x = x0 + 0.4 + (x1 - x0 - 0.8) * i / n; for (const t of [0.06, 0.5, 0.94]) k.tube('metal', [[x, foot, z0 + (z1 - z0) * t], [x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t]], 0.045, '#6f7476', 5); k.tube('metal', [[x, y0 - 0.12, z0], [x, y1 - 0.12, z1]], 0.04, '#6f7476', 4); } };
/** Lines like boards on a wall. */
export const lines = (k, x0, x1, y0, y1, step, c, z = 0.004) => { for (let y = y0 + step; y < y1; y += step) k.box(K, x0, y, z - 0.01, x1 - x0, 0.025, 0.02, c); };
/** Grille of white bars over a wide opening. */
export const grille = (k, x, y, w, h, c = '#c3c6c4') => { hole(k, x, y, w, h, 0.02, '#3b3a38'); for (let q = y + 0.1; q < y + h; q += 0.17) k.box('metal', x, q, 0.05, w, 0.04, 0.03, c); for (let u = x; u <= x + w + 0.01; u += w / Math.max(1, Math.round(w / 1.1))) k.box('metal', u - 0.025, y, 0.04, 0.05, h, 0.05, c); };
/** Awning of sheets. */
export const awning = (k, x0, x1, y, out, c, H = 0.45) => slope(k, 'sheet', x0, x1, y, out, y + H, 0.02, 0.04, c);
/** Helpers that need the measure of one street: place(s, t) of its street.js. spot = frame on the ground at s, t, turned by r; span = frame from one point to another, gives the length; mound, blocks (laterite, upper rows not full), heap lie at s, t. */
export function along(place) {
  const spot = (k, s, t, r = 0) => stand(k, ...place(s, t), r);
  const span = (k, s0, t0, s1, t1) => { const a = place(s0, t0), b = place(s1, t1); return on(k, a, b, Math.max(groundHeight(...a), groundHeight(...b))); };
  const mound = (k, s, t, r, h, tones, lumps = 26) => { spot(k, s, t, 0.4); cyl(k, 'conc', 0, -0.06, 0, r, h, tones[0], 13, r * 0.16); cyl(k, 'conc', r * 0.35, -0.06, r * 0.2, r * 0.7, h * 0.66, tones[1], 11, r * 0.14); for (let i = 0; i < lumps; i++) { const a = rr(0, 6.28), q = rr(0.5, 1.12), b = rr(0.04, 0.12); k.box('conc', Math.cos(a) * q * r, Math.max(0, h * (1 - q)), Math.sin(a) * q * r, b, b * 0.7, b, pick(tones), [rr(0, 1), rr(0, 3), rr(0, 1)]); } };
  const blocks = (k, s, t, turn, w, d, rows, tones = LAT) => { spot(k, s, t, turn); for (let y = 0; y < rows; y++) for (let x = -w / 2; x < w / 2 - 0.1; x += 0.42) for (let z = -d / 2; z < d / 2 - 0.05; z += 0.25) if (y < rows - 2 || rr(0, 1) < 0.65) k.box('conc', x + rr(-0.02, 0.02), y * 0.2, z + rr(-0.02, 0.02), 0.4, 0.19, 0.23, pick(tones), [0, rr(-0.04, 0.04), 0]); };
  const heap = (k, s, t, r, h, tones, n = 40, mat = 'conc') => { spot(k, s, t, 0.4); for (let i = 0; i < n; i++) { const a = rr(0, 6.28), q = Math.sqrt(rr(0, 1)), b = rr(0.12, 0.34); k.box(mat, Math.cos(a) * q * r - b / 2, h * (1 - q) * rr(0.4, 1) - 0.08, Math.sin(a) * q * r - b / 2, b * rr(0.8, 1.6), b * rr(0.5, 0.9), b, pick(tones), [rr(-0.4, 0.4), rr(0, 3), rr(-0.4, 0.4)]); } };
  return { spot, span, mound, blocks, heap };
}
export const { spot, span, mound, blocks, heap } = along(place);
