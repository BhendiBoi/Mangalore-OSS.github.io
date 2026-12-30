// How the two boats go: one closed way over deep water, a timetable, and the small movements of a hull. Numbers only (scripts/check-water.mjs sails it).
// Everything follows from the clock: the same second always gives the same picture. Up the river on this side, back on the far side, so the two never cross.
import { toWorld, toStation, PONTOON, deep, px } from './site.js';

/** The boat in metres: length and beam over all, waterline length, floor above the water, height above the water, draught. */
export const BOAT = { L: 26, B: 7.4, free: 0.8, air: 4.75, draught: 0.9, seats: 72, chairs: 4, stand: 38 };
export const BERTH = [33.2, PONTOON.z1 + 0.17 + BOAT.B / 2], KNOT = 0.5144;
const TOP = 9.4 * KNOT, GO = 0.2, SLOW = 0.15, SIDE = 0.3; // m/s; m/s2 speeding up, slowing down, sideways in a turn
const S = (x, z) => toWorld(x, z), B = BERTH;
/** Points of the way, in the order they are sailed, from the berth. */
const POINTS = [S(B[0], B[1]), S(B[0] - 9, B[1] + 0.9), S(B[0] - 20, B[1] + 3.2), S(B[0] - 36, B[1] + 8), S(B[0] - 58, B[1] + 16.5), S(B[0] - 92, B[1] + 33),
  px(520, 306), px(568, 238), px(628, 188), px(672, 142), px(676, 92), px(634, 62), px(580, 74), px(530, 118), px(478, 176), px(424, 236), px(376, 306), px(338, 380), px(312, 460), px(292, 545), px(276, 632), px(278, 704), px(320, 748), px(376, 742), px(420, 700), px(452, 655),
  S(B[0] + 66, B[1] + 17), S(B[0] + 42, B[1] + 9), S(B[0] + 23, B[1] + 3.6), S(B[0] + 9, B[1] + 0.8)];

function curve(P) { // centripetal Catmull-Rom, a point every half metre
  const n = P.length, raw = []; for (let i = 0; i < n; i++) { const p = [-1, 0, 1, 2].map((k) => P[(i + k + n) % n]), t = [0]; for (let k = 1; k < 4; k++) t.push(t[k - 1] + Math.sqrt(Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1])));
    for (let k = 0; k < 40; k++) { const u = t[1] + (t[2] - t[1]) * k / 40, L = (a, b, x, y) => a.map((v, j) => (v * (y - u) + b[j] * (u - x)) / (y - x)), A = L(p[0], p[1], t[0], t[1]), C = L(p[1], p[2], t[1], t[2]), D = L(p[2], p[3], t[2], t[3]); raw.push(L(L(A, C, t[0], t[2]), L(C, D, t[1], t[3]), t[1], t[2])); } }
  let len = 0; const at = raw.map((q, i) => { const v = len, r = raw[(i + 1) % raw.length]; len += Math.hypot(r[0] - q[0], r[1] - q[1]); return v; }), N = Math.round(len * 2), out = []; let j = 0; for (let i = 0; i < N; i++) { const s = i * len / N; while (j < raw.length - 1 && at[j + 1] <= s) j++; const a = raw[j], b = raw[(j + 1) % raw.length], u = (s - at[j]) / ((at[j + 1] ?? len) - at[j]); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
  return { P: out, len, N };
}
/** The same way with its corners rounded over some 25 m, except near the berth. */
function smooth(c) { const { P, N } = c, R = 26, far = (i) => { const d = Math.min(i, N - i) / 2; return Math.max(0, Math.min(1, (d - 12) / 40)); }; for (let k = 0; k < 3; k++) { const Q = P.map((p) => p.slice()); for (let i = 0; i < N; i++) { const r = Math.round(R * far(i)); if (!r) continue; let e = 0, n = 0; for (let j = -r; j <= r; j++) { const q = Q[(i + j + N) % N]; e += q[0]; n += q[1]; } P[i] = [e / (2 * r + 1), n / (2 * r + 1)]; } } return P; }
const C = curve(smooth(curve(POINTS)).filter((_, i, a) => i % 8 === 0 && i < a.length - 4)), N = C.N, step = C.len / N, w = (i) => ((i % N) + N) % N;
const soft = (f, r) => { let a = f; for (let k = 0; k < 2; k++) { const b = new Float64Array(N); let s = 0; for (let i = -r; i <= r; i++) s += a[w(i)]; for (let i = 0; i < N; i++) { b[i] = s / (2 * r + 1); s += a[w(i + r + 1)] - a[w(i - r)]; } a = b; } return a; };
const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a)), head = C.P.map((p, i) => { const q = C.P[w(i + 1)], o = C.P[w(i - 1)]; return Math.atan2(q[0] - o[0], q[1] - o[1]); });
const bend = soft(head.map((h, i) => turn(head[w(i + 1)] - head[w(i - 1)]) / (2 * step)), 12); // 1/m, plus = to the right
/** Speed at every point: as the bends allow, from rest and to rest at the berth, the last metres at a walking pace. */
const pace = new Float64Array(N + 1); for (let i = 0; i <= N; i++) pace[i] = Math.min(TOP, Math.sqrt(SIDE / Math.max(1e-4, Math.abs(bend[w(i)])))); pace[0] = pace[N] = 0;
for (let i = 1; i <= N; i++) pace[i] = Math.min(pace[i], Math.sqrt(pace[i - 1] ** 2 + 2 * GO * step)); for (let i = N - 1; i >= 0; i--) { const left = (N - i) * step; pace[i] = Math.min(pace[i], Math.sqrt(pace[i + 1] ** 2 + 2 * (left < 14 ? 0.05 : SLOW) * step)); }
const when = new Float64Array(N + 1); for (let i = 1; i <= N; i++) when[i] = when[i - 1] + step / Math.max(0.02, (pace[i] + pace[i - 1]) / 2);
/** At the berth, seconds from standing still: the arms close, the doors open, people off and on, doors shut, arms let go. */
export const STOP = { hold: 1.6, open: 3.2, off: 3.4, on: 14, shut: 41, free: 44, go: 46 };
/** Heading of a boat that lies at the berth. */
export const LINE = (() => { const a = toWorld(1, 0), b = toWorld(0, 0); return Math.atan2(b[0] - a[0], b[1] - a[1]); })();
export const SAIL = when[N], ROUND = SAIL + STOP.go, LENGTH = C.len, HALF = ROUND / 2;

/** Seconds since this boat last came to rest at the berth. b: 0 or 1. The second one is half a round behind. */
export const since = (t, b) => { const q = (t + 58 + b * HALF) % ROUND; return q < 0 ? q + ROUND : q; };
/** How many times it has come in so far (for who is on board). */
export const visit = (t, b) => Math.floor((t + 58 + b * HALF) / ROUND);
/** The line of light in the floor of the station. As soon as one boat has cast off it starts at the entrance for the next one, some 110 seconds before that comes in, and reaches the gangway as the boat comes to rest; it stays while the doors are open. left: seconds until a boat lies at the berth, head: how far along the line, glow. */
export const coming = (t) => { const T = Math.min(since(t, 0), since(t, 1)), go = T - STOP.go; return { left: HALF - T, head: go > 0 ? go / (HALF - STOP.go) : 1, glow: go > 0 ? Math.min(1, go / 3) : 1 - ss(T, STOP.shut, STOP.go - 1) }; };
const ss = (v, a, b) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const put = (q, s) => { const f = s / step, i = Math.floor(f), u = f - i, a = C.P[w(i)], b = C.P[w(i + 1)]; q.e = a[0] + (b[0] - a[0]) * u; q.n = a[1] + (b[1] - a[1]) * u; q.k = bend[w(i)] * (1 - u) + bend[w(i + 1)] * u; q.way = head[w(i)] + turn(head[w(i + 1)] - head[w(i)]) * u; };
/** Heading of the hull at a point of the way. Close to the berth it lies parallel and moves over sideways, as with a thruster in each bow. */
const hullAt = (q, s) => { const own = q.way + Math.atan(q.k * 5.2), far = s < LENGTH / 2 ? ss(s, 4, 62) : ss(LENGTH - s, 4, 58); return LINE + turn(own - LINE) * far; };
/** Where boat b is at second t. h: heading of the hull (it points into the bend, so the stern swings out), v m/s, a m/s2, roll and trim in radians, up in metres, door 0..1, hold 0..1 the arms, s metres since the berth. */
export function boatAt(t, b, q = {}) {
  const T = since(t, b), go = T - STOP.go; let s = 0, v = 0, a = 0;
  if (go > 0) { let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (when[m] <= go) lo = m; else hi = m; } const u = (go - when[lo]) / (when[hi] - when[lo]); v = pace[lo] + (pace[hi] - pace[lo]) * u; a = (pace[hi] ** 2 - pace[lo] ** 2) / (2 * step); s = (lo + u) * step; }
  put(q, s); q.h = hullAt(q, s); q.v = v; q.a = a; q.s = s; q.T = T;
  q.door = go > 0 ? 0 : ss(T, STOP.hold, STOP.open) * (1 - ss(T, STOP.shut, STOP.free - 1)); q.hold = go > 0 ? 0 : ss(T, 0, STOP.hold) * (1 - ss(T, STOP.free, STOP.go));
  const p = b * 2.7, free = 1 - 0.7 * q.hold; q.roll = (v * v * q.k * 0.06 + free * (0.0042 * Math.sin(t * 1.31 + p) + 0.003 * Math.sin(t * 0.83 + 2 * p + 1))); q.trim = a * 0.035 + 0.0045 * ss(v, 1, 4.5) + free * 0.0028 * Math.sin(t * 1.07 + p + 2);
  q.up = free * (0.012 * Math.sin(t * 1.17 + p) + 0.009 * Math.sin(t * 0.71 + 3 * p)); return q;
}
/** The way itself, for the wake, the map and the check. */
export const wayAt = (s) => { const q = {}; put(q, ((s % C.len) + C.len) % C.len); q.h = hullAt(q, s); return q; };
export const WAY_POINTS = C.P.filter((_, i) => i % 12 === 0);
/** Corners of the hull in the plane, e and n. */
export const corners = (q, l = BOAT.L / 2, m = BOAT.B / 2) => [[l * 0.96, m * 0.5], [l * 0.55, m], [-l, m], [-l, -m], [l * 0.55, -m], [l * 0.96, -m * 0.5]].map(([f, r]) => [q.e + Math.sin(q.h) * f + Math.cos(q.h) * r, q.n + Math.cos(q.h) * f - Math.sin(q.h) * r]);
export { toStation, deep };
/** Seconds from casting off until the boat has gone s metres, and its speed there. */
export const timeAt = (s) => when[Math.max(0, Math.min(N, Math.round(s / step)))], paceAt = (s) => pace[Math.max(0, Math.min(N, Math.round(s / step)))];
