// The land round Pumpwell: the satellite survey of the project ends 800 m from the middle of the city, so the places here bring heights of their own.
// Beside NH 66 the land lies as high as the service road on that side; the ramps stand on ground that falls from the foot of the flyover to the service roads. Further off it is level: ESTIMATED, nothing measured there.
import { near, place } from './line.js';

const mid = (T, s) => { let i = 1; while (i < T.length - 1 && T[i][0] < s) i++; const [a, b] = [T[i - 1], T[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))); };
/** Heights of the land over the junction of Court Road and KRR Road: [s, height] west and east of the highway. Altitudes of Street View minus 41 m. */
const WEST = [[0, -3.6], [58, -4.1], [97, -5.2], [144, -6.7], [208, -8.0], [264, -8.7], [326, -9.0], [440, -9.3], [494, -9.5], [554, -10.0], [604, -10.5], [734, -10.8], [850, -10.4]];
const EAST = [[0, -4.0], [74, -4.7], [116, -5.8], [157, -6.9], [202, -8.0], [265, -8.8], [322, -9.1], [440, -9.5], [508, -9.6], [564, -9.9], [850, -9.8]];
/** Along the roads that join: [e, n, height], altitudes of Street View minus 41 m; the last of each row is the estimate that it goes on like this. */
const JOIN = [[2002, -711, -8.9], [1975, -708, -8.2], [1950, -705, -7.3], [1919, -702, -6.8], [1882, -696, -5.3], [1850, -693, -4.5], [2022, -779, -8.95], [1980, -789, -7.9], [1941, -782, -6.1], [1891, -779, -4.2], [1862, -788, -3.4], [2150, -713, -8.9], [2173, -708, -8], [2202, -697, -6.3], [2252, -677, -4.3], [2300, -674, -3.2]];
const beside = (e, n, r) => { let t = 0, w = 0; for (const [x, y, h] of JOIN) { if ((x < 2060) !== (r < 0)) continue; const q = 1 / ((e - x) ** 2 + (n - y) ** 2 + 60); t += h * q; w += q; } return t / w; };
export const landAt = (e, n) => { const [s, r] = near(e, n), t = Math.max(0, Math.min(1, (r + 12) / 24)), base = mid(WEST, s) * (1 - t) + mid(EAST, s) * t, u = Math.max(0, Math.min(1, (Math.abs(r) - 45) / 40)) * Math.max(0, Math.min(1, 1.6 - Math.abs(s - 460) / 160)), q = u * u * (3 - 2 * u); return q ? base * (1 - q) + beside(e, n, r) * q : base; };
const STEP = 12, box = { e: 1700, n: -1330, nx: 67, ny: 97 };
/** Grid of heights as src/terrain.js reads it, row by row from the south-west. */
export const LAND = { ...box, step: STEP, edge: 60, h: Array.from({ length: box.nx * box.ny }, (_, i) => +landAt(box.e + (i % box.nx) * STEP, box.n + Math.floor(i / box.nx) * STEP).toFixed(2)) };

/** Ground under the ramps, in level steps of 4 m that nobody sees: at the foot as high as the road there, then falling to the service roads. h: height of the foot; at: its place on the line; dir: +1 where the ramp goes on to the south. */
export const under = (at, to, h, dir) => { const L = [], half = 9.75; for (let q = 0; q < Math.abs(to - at) - 0.1; q += 4) { const a = at + dir * q, b = at + dir * Math.min(Math.abs(to - at), q + 4), s = (a + b) / 2, c = place(s, 0), flat = landAt(...c), fall = h - 0.9 - 0.2 * q /* at once lower than a step, so that nobody below counts as on the road */; L.push({ p: [place(a, -half), place(b, -half), place(b, half), place(a, half)], h: +Math.max(flat, fall).toFixed(2) }); } return L; };
