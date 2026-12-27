// Tools for the marks on the ground along NH 66, used by street.js here and by the places north of Hosabettu: patches, strips, painted lines, dust. s, t as in line.js.
import { place } from './line.js';
export const EARTH = 'rgba(152,118,90,.85)', DUST = 'rgba(150,120,94,.75)', GREEN = 'rgba(92,102,56,.6)', GREY = 'rgba(150,143,132,.8)', DARK = 'rgba(58,58,60,.38)', STRIP = 'rgba(158,136,112,.62)', BRICK = 'rgba(158,122,102,.75)', RED = 'rgba(158,110,82,.82)';
export const run = (pts) => pts.map(([s, t]) => place(s, t)), patch = (c, ...pts) => ({ k: 'patch', pts: run(pts), c }), strip = (c, a, b, l, r, step = 9) => { const n = Math.max(1, Math.round((b - a) / step)), S = Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); return patch(c, ...S.map((s, i) => [s, l + (i % 2) * 0.5]), ...S.reverse().map((s) => [s, r])); };
/** A long strip in pieces of 60 m, so that it follows the bend and each square of the ground takes only its own. */
export const long = (c, a, b, l, r) => { const o = []; for (let s = a; s < b - 0.5; s += 60) o.push(strip(c, s, Math.min(b, s + 60), l, r)); return o; };
export const paint = (list, t, w, a) => list.map(([p, q]) => ({ k: 'paint', pts: run([[p, t], [(p + q) / 2, t], [q, t]]), w, a }));
export const pieces = (a, b, len, gap) => { const o = []; for (let s = a; s < b - 1; s += len + gap) o.push([s, Math.min(b, s + len)]); return o; };
export const silt = (a, b, t, w, c) => { const o = []; for (let s = a; s < b - 1; s += 50) o.push({ k: 'silt', pts: run([[s, t], [s + 25 < b ? s + 25 : b, t], [Math.min(b, s + 50), t]]), w, c }); return o; };
