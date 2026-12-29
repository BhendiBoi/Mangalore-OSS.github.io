// The flyover of Surathkal: from its foot at 2,104 m north of Honnakatte junction the ramp rises between two walls, from 2,236 to 2,669 m it is a bridge on piers, highest over the junction with the market road at about 2,450 m; then the northern ramp falls between walls and meets the ground at about 2,880 m. It carries the southbound carriageway only; the northbound one stays on the ground west of it.
// One drives on it: it is a road like any other, in four pieces (surathkal-flyover1, -2 and surathkalnorth-flyover1, -2 in the two place.json). Everything here reads its line, its heights and its width from there, through src/route/decks.js, so that wheels and model can never differ. Read from Street View of November 2025 (from the ramp, from both sides, from below); heights within about half a metre, over the junction within about one; places across the road within about one.
// s, t as in ../hosabettu/line.js, but on the line of the flyover itself: t is right at its middle and edges whatever way it bends. Everything is drawn in metres of the scene, so that it follows the bend and the slope without steps.
import * as THREE from 'three';
import { on } from '../../route/parts.js';
import { word } from '../nhsouth/fit.js';
import { hexa, prism, plate } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick } from '../../surfaces.js';
import { place } from '../hosabettu/line.js';
import { plain } from '../hosabettu/kit.js';
import { DECKS, RAIL } from '../../route/decks.js';
import { road } from '../../route/roads.js';

const D = DECKS?.all.find((d) => d.parts.some((p) => p.R.id === 'surathkal-flyover1')), MID = 6.35; // null on phones, which do not get this street
/** The outer faces of its parapets, across the road. */
export const WEST = D ? MID - D.road.right - RAIL : 0, EAST = D ? MID + D.road.left + RAIL : 0; // the line runs to the south, the way it is driven: its right side lies in the west
const STEP = 13, marks = D ? Array.from({ length: Math.ceil(900 / STEP) + 1 }, (_, i) => D.road.near(...place(2000 + i * STEP, MID)).s) : [], along = (s) => { const x = Math.max(0, Math.min(marks.length - 1.001, (s - 2000) / STEP)), i = Math.floor(x); return Math.max(0, Math.min(D.length, marks[i] + (marks[i + 1] - marks[i]) * (x - i))); }; // metres along the flyover at s, evened out: beside a corner of the line in line.js s runs back a little
const at = (s, t) => D.road.at(along(s), MID - t).slice(0, 2), facing = (s) => -D.road.at(along(s))[3] - Math.PI;
/** Where a piece of it begins or ends, as s. */
const sAt = (u) => { u = Math.max(0.01, Math.min(D.length - 0.01, u)); let a = 2000, b = 2900; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (along(m) > u) a = m; else b = m; } return +((a + b) / 2).toFixed(1); }, joint = (id) => (D ? sAt(D.parts.find((p) => p.R === road(id)).a) : 0);
/** Where the bridge begins and ends, its southern foot. */
export const BRIDGE = joint('surathkal-flyover2'), END = joint('surathkalnorth-flyover2'), FOOT = D ? sAt(D.length) : 0, NORTH = D ? sAt(0) : 0; // NORTH: as far as it is built
/** Middles of the piers: the walls of concrete that place.json has under the bridge. */
export const PIERS = D ? DECKS.posts.filter((w) => w.D === D && Math.hypot(w.a[0] - w.b[0], w.a[1] - w.b[1]) < 6).map((w) => sAt(w.s)).sort((a, b) => a - b) : [];
/** Height of its road, of the ground at a place beside it, and of the road over that ground. */
export const top = (s, t = MID) => D.high(along(s), MID - t); const land = (s, t) => groundHeight(...at(s, t)), rise = (s) => top(s) - land(s, MID), deep = (s) => D.depth(D.part(along(s)));
/** As in ../hosabettu/kit.js, on the line of the flyover. */
const spot = (k, s, t, f) => { const m = k.m, [e, n] = at(s, t); k.frame(e, groundHeight(e, n), n, facing(s)); f(); k.m = m; }, front = (k, s0, t0, s1, t1, f) => { const m = k.m, a = at(s0, t0), b = at(s1, t1); f(on(k, a, b, groundHeight((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))); k.m = m; };
const P = (s, t, y) => { const [e, n] = at(s, t); return [e, y, -n]; };
/** Block that runs along the road from a to b, between t0 and t1; y0, y1: its lower and upper edge over the road of the flyover at each end. */
const beam = (k, mat, a, b, t0, t1, y0, y1, c, f = top) => { const m = k.m; k.frame(); const q = (s) => { const h = f(s, t0), g = f(s, t1); return [P(s, t1, g + y0), P(s, t1, g + y1), P(s, t0, h + y1), P(s, t0, h + y0)]; }; hexa(k, mat, q(b), q(a), c); /* the far end first: the other way round the block is inside out, and one sees its lower side instead of the road */ k.m = m; };
const cuts = (a, b, d) => { const n = Math.max(1, Math.round((b - a) / d)); return Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
const STAIN = ['#6a675f', '#5b5850', '#77736a', '#4c4a44'], BAND = ['#989589', '#918e83', '#a09d91', '#8b887d'], PLAIN = ['#a19f98', '#a9a7a0', '#999790', '#aeaca4'], YELLOW = '#c9982c', BLACK = '#2e2d2b';

/** Road, white lines and the two barriers with blocks in yellow and black. */
function surface(k, a, b) {
  for (const [p, q] of cuts(a, b, 3)) { { const c = pick(['#8a867d', '#87837a', '#8d8980']); beam(k, 'conc', p, q, WEST + 0.1, MID, -0.36, 0, c); beam(k, 'conc', p, q, MID, EAST - 0.1, -0.36, 0, c); } for (const t of [WEST + 0.8, EAST - 0.9]) beam(k, 'paint', p, q, t, t + 0.13, 0, 0.012, '#cfccc2'); }
  for (let s = Math.ceil(a / 9) * 9; s < b - 3; s += 9) beam(k, 'paint', s, s + 3, 8, 8.12, 0, 0.012, '#cfccc2');
  for (const [p, q] of cuts(a, b, 1.05)) { const c = Math.round(p / 1.05) % 2 ? YELLOW : BLACK, u = pick([c, c, c === YELLOW ? '#b58a2e' : '#3a3936']); for (const [o, d] of [[WEST, 1], [EAST, -1]]) { const t = (x) => o + d * x, w = (x0, x1, y0, y1) => beam(k, 'conc', p, q, Math.min(t(x0), t(x1)), Math.max(t(x0), t(x1)), y0, y1, u); w(0.02, 0.2, 0, 0.98); w(0.2, 0.3, 0, 0.42); w(0.3, 0.45, 0, 0.16); } }
}
/** Outer face of the parapets: a pale band with long dark stains of rain, a little step at its lower edge. */
function bands(k, a, b) {
  for (const [p, q] of cuts(a, b, 3)) { const low = Math.min(0.36, Math.max(0, rise((p + q) / 2))); for (const [t0, t1] of [[WEST - 0.03, WEST + 0.02], [EAST - 0.02, EAST + 0.03]]) beam(k, 'conc', p, q, t0, t1, -low, 1, pick(BAND)); }
  for (const [out, d] of [[WEST - 0.045, 1], [EAST + 0.045, -1]]) for (let s = a + 0.1; s < b - 0.4; s += rr(0.1, 0.34)) { const w = rr(0.05, 0.28), y = 0.95 - rr(0.12, 1.25), t = out + d * 0.02; if (rise(s) > 0.5) beam(k, 'conc', s, Math.min(b, s + w), Math.min(out, t), Math.max(out, t), y, 0.99, pick(STAIN)); }
  for (const [p, q] of cuts(a, b, 2.2)) for (const [t0, t1] of [[WEST - 0.05, WEST + 0.03], [EAST - 0.03, EAST + 0.05]]) beam(k, 'conc', p, q, t0, t1, 0.94, 1.01, pick(['#4a4741', '#6d685e', '#8d877a']));
}
/** Wall of the ramp: blocks of about 1.5 m, by turns ribbed and plain, each second row half a block higher. On the east side some plain ones are painted: brown fields with little white figures. */
function wall(k, a, b, west) {
  const w = 1.5, t = west ? WEST + 0.28 : EAST - 0.28; for (let s = a, i = Math.round(a / w); s < b - 0.05; s += w, i++) {
    const e = Math.min(b, s + w), H = top((s + e) / 2, t) - 0.34 - land((s + e) / 2, t) + 0.25; if (H < 0.12) continue; const run = (f) => (west ? front(k, e, t, s, t, f) : front(k, s, t, e, t, f)); // looks at it from outside
    run((L) => { const m0 = -0.25; for (let y = (i % 2) * -0.75, j = 0; y < H - 0.02; y += 1.5, j++) { const y0 = Math.max(0, y), h = Math.min(H, y + 1.5) - y0; if (h < 0.1) continue; const Y = y0 + m0, ribs = (i + j) % 2 === 0; k.box('conc', 0.012, Y + 0.012, -0.3, L - 0.024, h - 0.024, 0.3, pick(PLAIN)); if (ribs) for (let x = 0.09; x < L - 0.08; x += 0.17) k.box('conc', x, Y + 0.03, 0, 0.09, h - 0.06, 0.035, pick(PLAIN)); else if (h > 1.2) { const paint = !west && i % 3 === 0 && s < 2300; k.box('conc', 0.14, Y + 0.14, 0, L - 0.28, h - 0.28, 0.02, paint ? '#9a5140' : pick(['#96938a', '#9c9990', '#8e8b82'])); if (paint) mural(k, 0.14, Y + 0.14, L - 0.28, h - 0.28); else for (let q = 0; q < 3; q++) k.box('conc', rr(0.2, L - 0.4), Y + rr(0.2, h * 0.5), 0.022, rr(0.03, 0.09), rr(0.2, h * 0.45), 0.004, pick(['#85827a', '#7b786f'])); } } if (rr(0, 1) < 0.5) k.box('conc', rr(0, L - 0.2), H + m0 - rr(0.5, Math.min(2.4, H)), 0.037, rr(0.03, 0.12), rr(0.3, 1.2), 0.004, pick(['#7f7c74', '#8f7a62', '#75726a'])); });
  }
}
/** Little white figures that dance in a ring, a border of small triangles. */
function mural(k, x, y, w, h) {
  const W = '#e2d9c8', z = 0.024, line = (a, b, r = 0.012) => k.tube('paint', [[a[0], a[1], z], [b[0], b[1], z]], r, W, 4); for (let i = 0; i < 9; i++) for (const q of [y + 0.03, y + h - 0.07]) k.box('paint', x + 0.04 + i * (w - 0.08) / 9, q, z, 0.05, 0.04, 0.006, W, [0, 0, 0.78]); for (let i = 0; i < 9; i++) for (const q of [x + 0.03, x + w - 0.07]) k.box('paint', q, y + 0.08 + i * (h - 0.16) / 9, z, 0.04, 0.05, 0.006, W, [0, 0, 0.78]);
  const kind = pick([0, 1, 2]); if (kind === 2) { line([x + w / 2, y + 0.15], [x + w / 2, y + h * 0.7], 0.018); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) line([x + w / 2, y + h * (0.3 + i * 0.07)], [x + w / 2 + s * w * (0.32 - i * 0.03), y + h * (0.44 + i * 0.075)]); } else for (let i = 0; i < 5; i++) { const a = i * 1.2566 + kind, X = x + w / 2 + Math.cos(a) * w * 0.26, Y = y + h / 2 + Math.sin(a) * h * 0.24; k.box('paint', X - 0.035, Y - 0.02, z, 0.07, 0.07, 0.006, W, [0, 0, 0.78]); k.box('paint', X - 0.02, Y + 0.09, z, 0.04, 0.04, 0.006, W); for (const s of [-1, 1]) { line([X, Y], [X + s * 0.05, Y - 0.13]); line([X, Y + 0.05], [X + s * 0.1, Y + (i % 2 ? 0.1 : 0)]); } }
}
/** Slab and five girders of the bridge from a to b, the outer ones brown with rain. */
function girders(k, a, b) {
  for (const [p, q] of cuts(a, b, 5.15)) beam(k, 'conc', p, q, WEST + 0.05, EAST - 0.05, -0.62, -0.36, '#8f897d'); const V = deep((a + b) / 2); // how far the lowest edge lies below the road
  for (const [p, q] of [BRIDGE, ...PIERS].map((p, i) => [Math.max(a, p), Math.min(b, PIERS[i] ?? END)]).filter(([p, q]) => q - p > 0.3)) for (const [i, t] of [1.9, 4.12, 6.35, 8.57, 10.8].entries()) { const c = i % 4 ? '#8a8478' : '#9a8270', g = 0.12; beam(k, 'conc', p + g, q - g, t - 0.13, t + 0.13, 0.22 - V, -0.62, c); beam(k, 'conc', p + g, q - g, t - 0.34, t + 0.34, -V, 0.24 - V, i % 4 ? '#7f796d' : '#a39a8b'); beam(k, 'conc', p + g, q - g, t - 0.4, t + 0.4, -0.78, -0.62, c); }
}
/** Pier: a short wall with round ends, a wide head whose ends rise, blocks under the girders, two slanting ribs on each side up to the edge of the slab. */
function pier(k, S, s) {
  const m = k.m, g = land(s, MID), h = top(s) - deep(s) - g - 0.14; spot(k, s, MID, () => {
    const d = 0, R = '#7d2f33', W = '#c9c6bd', oval = (r, l) => Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, c = Math.cos(a), q = Math.sin(a); return [Math.sign(c) * (l / 2 - r) + c * r, q * r]; });
    const T = Math.min(1.7, (h - d) * 0.55), r = Math.min(0.85, (h - d) * 0.3); /* low piers near the northern ramp: a thinner head */ prism(k, 'conc', oval(0.75, 2.8), d - 0.4, d + r, R); prism(k, 'conc', oval(0.74, 2.78), d + r, h - T + 0.15, W); if (h - d > 3) for (const z of [0.75, -0.77]) { const q = new THREE.CylinderGeometry(0.42, 0.42, 0.02, 24); q.rotateX(Math.PI / 2); q.translate(0, d + 1.75, z); k.add('paint', q, pick(['#a5433a', '#3f7a5a', '#c9a02c'])); const o = new THREE.TorusGeometry(0.42, 0.03, 6, 24); o.translate(0, d + 1.75, z + (z > 0 ? 0.015 : -0.015)); k.add('paint', o, '#e2d9c8'); }
    const cap = (a, b, z0, z1, c) => plate(k, 'conc', [[-4.05, h - 0.56 * T * b], [-1.55, h - T * b], [1.55, h - T * b], [4.05, h - 0.56 * T * b], [4.05, h - a], [-4.05, h - a]], z0, z1, c); cap(0, 1, -0.85, 0.85, W); for (const [z0, z1] of [[0.85, 0.865], [-0.865, -0.85]]) plate(k, 'conc', [[-4.05, h - 0.3 * T], [4.05, h - 0.3 * T], [4.05, h], [-4.05, h]], z0, z1, R); for (const x of [-4.06, 4.05]) k.box('conc', x, h - 0.3 * T, -0.85, 0.012, 0.3 * T, 1.7, R);
    for (const t of [1.9, 4.12, 6.35, 8.57, 10.8]) if (Math.abs(t - 6.35) < 4.2) for (const z of [-0.6, 0.15]) k.box('conc', t - 6.35 - 0.25, h, z, 0.5, 0.16, 0.45, '#8f897d'); for (const x of [-4.45, 4.45]) k.box('conc', x - 0.45, h - 0.02, -0.7, 0.9, 0.17, 1.4, '#a39e92');
    for (const sd of [-1, 1]) for (const z of [-0.62, 0.38]) hexa(k, 'conc', ...(sd < 0 ? [[[-5.72, h + 1.62, z + 0.24], [-5.72, h + 1.78, z + 0.24], [-5.72, h + 1.78, z], [-5.72, h + 1.62, z]], [[-4.6, h + 0.1, z + 0.24], [-4.6, h + 0.75, z + 0.24], [-4.6, h + 0.75, z], [-4.6, h + 0.1, z]]] : [[[4.6, h + 0.1, z + 0.24], [4.6, h + 0.75, z + 0.24], [4.6, h + 0.75, z], [4.6, h + 0.1, z]], [[5.72, h + 1.62, z + 0.24], [5.72, h + 1.78, z + 0.24], [5.72, h + 1.78, z], [5.72, h + 1.62, z]]]).reverse(), '#8f897d');
    k.tube('paint', [[4.3, h + 0.2, 0.95], [4.3, h - 0.7 * T, 0.95]], 0.08, '#dcdad2', 8);
  }); k.m = m;
  if (s > 2300 && s < 2358) { front(k, s + 0.88, 3, s + 0.88, 10, () => 0); spot(k, s, MID, () => word(S, k, -2.2, h - 1.02, 0.9, 4.4, 0.42, 'MINI BUS OWNERS', plain({ bg: '#6a7078', fg: '#e0b83a' }))); }
}
/** Lamp on a parapet, the western one if nothing is said, over the bridge: high mast with an arm to each side. */
export const mast = (k, s, H = 8.9, t = WEST + 0.1) => { const m = k.m; spot(k, s, t, () => { const y = top(s, t) + 0.9 - land(s, t); k.box('metal', -0.2, y - 0.05, -0.2, 0.4, 0.1, 0.4, '#5b5f62'); k.tube('metal', [[0, y, 0], [0, y + H, 0]], 0.1, '#8d9192', 8, 0.055); for (const d of [-1, 1]) { k.tube('metal', [[0, y + H - 0.1, 0], [d * 1.7, y + H + 0.12, 0]], 0.035, '#8d9192', 6); k.box('metal', d * 1.7 + (d < 0 ? -0.62 : 0), y + H + 0.05, -0.12, 0.62, 0.1, 0.24, '#c9cccb'); } }); k.m = m; };
/** All of it from a to b. */
export function flyover(k, S, a, b) {
  const m = k.m, p = Math.max(a, FOOT), e = Math.min(b, NORTH); surface(k, p, e); bands(k, p, e);
  for (const [c, d] of [[p, Math.min(e, BRIDGE)], [Math.max(p, END), e]]) if (d > c) { wall(k, c, d, true); wall(k, c, d, false); }
  if (e > BRIDGE && p < END) { girders(k, Math.max(p, BRIDGE), Math.min(e, END)); for (const s of PIERS) if (s > a && s < e + 0.1) pier(k, S, s); }
  for (const s of [BRIDGE - 0.5, END, NORTH - 0.5]) if (a <= s && b >= s + 0.5) beam(k, 'conc', s, s + 0.5, 0.8, 11.9, -0.8 - rise(s), -0.36, '#8f897d'); // the end walls of the ramps, and where the northern one is cut off
  k.m = m;
}
