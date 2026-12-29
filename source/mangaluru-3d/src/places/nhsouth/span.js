// Bridges and flyovers of NH 66 south of Honnakatte junction. Each one is a road of its own place (level 1 in place.json); this file only draws it, and reads line, heights, widths, clearance and piers from there through src/route/decks.js, so that wheels and model can never differ. Rules: docs/FLYOVERS.md.
// u = metres along the road as it is driven, r = metres to its right; y counts from the surface one drives on.
import { hexa, prism } from '../../route/shape.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { DECKS, RAIL } from '../../route/decks.js';

const cuts = (a, b, d) => { const n = Math.max(1, Math.round((b - a) / d)); return Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
const YELLOW = '#c9982c', BLACK = '#2e2d2b', STAIN = ['#6a675f', '#5b5850', '#77736a', '#4c4a44'];
/** The road with this code_id, or undefined where there are none (phones). */
export const deck = (id) => DECKS?.all.find((d) => d.parts.some((p) => p.R.id === id));
/** Draws it from u = a to b. id: code_id of one of its pieces. top: colour of the road. edge: 'stripes' (sloping barrier in yellow and black), 'plain' (parapet of concrete), 'posts' (old parapet: posts and two beams). girders: how many, 0 = flat slab. legs: round columns per pier, 0 = one wall. capc, legc: colours of painted piers, with legc on one slim leg each. face: colours of the walls of the ramp; bank: the ramp runs on a bank of earth, no walls. lanes: broken lines. outer: colour of the outer face. */
export function span(k, id, { a = 0, b, seed = 1, top = ['#66666a', '#626266', '#6b6b6e'], edge = 'stripes', girders = 4, legs = 0, face = ['#a19f98', '#a9a7a0', '#999790'], bank = false, lanes = 2, outer = ['#989589', '#918e83', '#a09d91'], paint = '#cfccc2', cap = 1.2, thick = 1.1, capc, legc, pierPaint, weathered = false } = {}) {
  const D = deck(id); if (!D) return;
  // Kottara's original three drawing ranges count from its first open span.
  // Joining the southern approach extends the same deck backwards.
  const joined = D.parts[0].R.id === 'nhkottara5-flyover';
  if (joined && id === 'kottara-flyover1') {
    const start = D.parts.find(p => p.R.id === id).a;
    a += start;
    if (b != null) b += start;
  }
  setSeed(seed); b = Math.min(b ?? D.length, D.length); const m = k.m, l = -D.road.left, w = D.road.right, P = (u, r, y) => { const c = D.road.at(u, r); return [c[0], y, -c[1]]; }, high = (u, r) => D.high(Math.max(0, Math.min(D.length, u)), r), land = (u, r) => { const c = D.road.at(u, r); return groundHeight(c[0], c[1]); };
  /** Block along the road; low and up are heights over the road, or functions (u, r) that give absolute ones. */
  const beam = (mat, u0, u1, r0, r1, low, up, c) => { k.frame(); const y = (v, u, r) => (typeof v === 'function' ? v(u, r) : high(u, r) + v), q = (u) => [P(u, r1, y(low, u, r1)), P(u, r1, y(up, u, r1)), P(u, r0, y(up, u, r0)), P(u, r0, y(low, u, r0))]; hexa(k, mat, q(u1), q(u0), c); };
  for (const [p, q] of cuts(a, b, 3)) { for (const [x, z] of [[l - 0.05, 0], [0, w + 0.05]]) beam('conc', p, q, x, z, -0.34, 0.004, pick(top)); for (const r of [l + 0.45, w - 0.58]) beam('paint', p, q, r, r + 0.13, 0.004, 0.014, paint); }
  for (let i = 1; i < lanes; i++) for (let u = Math.ceil(a / 9) * 9; u < b - 3; u += 9) beam('paint', u, u + 3, l + (w - l) * i / lanes - 0.06, l + (w - l) * i / lanes + 0.06, 0.004, 0.014, paint);
  // parapets
  for (const [o, d] of [[l - RAIL, 1], [w + RAIL, -1]]) { const box = (p, q, x0, x1, y0, y1, c) => beam('conc', p, q, Math.min(o + d * x0, o + d * x1), Math.max(o + d * x0, o + d * x1), y0, y1, c);
    if (edge === 'posts') { for (const [p, q] of cuts(a, b, 2.4)) { box(p, p + 0.28, 0.08, 0.36, 0, 1, pick(['#b5b0a2', '#a9a496'])); for (const y of [0.32, 0.72]) box(p + 0.28, q, 0.14, 0.3, y, y + 0.17, pick(['#b5b0a2', '#aba698', '#a19c8e'])); box(p, q, 0, 0.45, -0.34, 0.14, pick(outer)); } } else for (const [p, q] of cuts(a, b, edge === 'stripes' ? 1.05 : 2.6)) { const c = edge === 'stripes' ? (Math.round(p / 1.05) % 2 ? YELLOW : BLACK) : pick(outer); box(p, q, 0.02, 0.22, 0, 0.98, c); box(p, q, 0.22, 0.32, 0, 0.42, c); box(p, q, 0.32, 0.45, 0, 0.16, c); }
    if (edge !== 'posts') { for (const [p, q] of cuts(a, b, 3)) box(p, q, weathered ? -0.059 : -0.03, 0.03, (u, r) => Math.max(high(u, r) - 0.36, land(u, o - d * 0.3) - 0.2), 0.985, pick(outer)); for (let u = a + 0.1; u < b - 0.4; u += rr(0.15, 0.6)) box(u, Math.min(b, u + rr(0.05, weathered ? 0.088 : 0.25)), weathered ? -0.072 : -0.045, -0.02, 0.9 - rr(0.12, weathered ? 0.58 : 1.1), 0.98, weathered ? pick(['#686253', '#716a59', '#625d51']) : pick(STAIN)); } }
  for (const p of D.parts) { const p0 = Math.max(a, p.a), p1 = Math.min(b, p.b); if (p1 - p0 < 0.2) continue;
    if (!p.bridge) { if (!bank) for (const [r0, r1] of [[l - RAIL + 0.02, l - RAIL + 0.32], [w + RAIL - 0.32, w + RAIL - 0.02]]) for (const [u, v] of cuts(p0, p1, 1.6)) { const r = (r0 + r1) / 2, H = high((u + v) / 2, r) - land((u + v) / 2, r); if (H < 0.2) continue; const n = Math.max(1, Math.round(H / 1.5)); for (let i = 0; i < n; i++) beam('conc', u + 0.012, v - 0.012, r0, r1, (x, y) => land(x, y) - (i ? 0 : 0.3) + (high(x, y) - 0.34 - land(x, y)) * i / n + 0.012, (x, y) => land(x, y) + (high(x, y) - 0.34 - land(x, y)) * (i + 1) / n - 0.006, pick(face)); } continue; }
    const V = D.depth(p), posts = DECKS.posts.filter((x) => x.D === D && x.s > p.a && x.s < p.b).map((x) => x.s).sort((x, y) => x - y), S = [p.a, ...posts, p.b];
    for (const [u, v] of cuts(p0, p1, 5)) beam('conc', u, v, l - RAIL + 0.08, w + RAIL - 0.08, girders ? -Math.min(V, 0.62) : -V, -0.34, '#8f897d');
    if (girders && V > 0.7) for (let i = 1; i < S.length; i++) { const u = Math.max(p0, S[i - 1]) + 0.12, v = Math.min(p1, S[i]) - 0.12; if (v - u < 0.3) continue; for (let g = 0; g < girders; g++) { const r = l + (w - l) * (g + 0.5) / girders, c = g % (girders - 1) ? '#8a8478' : '#9a8a74'; for (const [x, y] of cuts(u, v, 9)) { beam('conc', x, y, r - 0.16, r + 0.16, 0.2 - V, -0.6, c); beam('conc', x, y, r - 0.36, r + 0.36, -V, 0.24 - V, c); } } }
    for (const s of posts) if (s >= a - 0.01 && s < b) { const c = D.road.at(s, (l + w) / 2), y0 = groundHeight(c[0], c[1]), t = high(s, 0) - V, h = t - y0; k.frame(c[0], y0, c[1], -c[3]); const W = w - l, oval = (r, L) => Array.from({ length: 24 }, (_, i) => { const q = i * Math.PI / 12, x = Math.cos(q), z = Math.sin(q); return [Math.sign(x) * (L / 2 - r) + x * r, z * r]; }), T = Math.min(cap, h * 0.4), C = pick(['#a5a196', '#9f9b90', '#aaa69b']); k.box('conc', -W * 0.46, h - T, -thick * 0.7, W * 0.92, T - 0.02, thick * 1.4, pierPaint?.[posts.indexOf(s)] || capc || C); if (legs) for (let i = 0; i < legs; i++) { const x = W * 0.78 * (legs > 1 ? i / (legs - 1) - 0.5 : 0); prism(k, 'conc', Array.from({ length: 18 }, (_, q) => [x + Math.cos(q * Math.PI / 9) * thick * 0.5, Math.sin(q * Math.PI / 9) * thick * 0.5]), -1.5, h - T + 0.05, C); } else prism(k, 'conc', oval(thick * 0.5, W * (legc ? 0.2 : 0.62)), -1.5, h - T + 0.05, legc ? pick(legc) : C); }
    for (const [u, d] of [[p.a, 1], [p.b, -1]]) if (u >= a - 0.01 && u <= b + 0.01) {
      // The seam between the two open stretches is not an abutment.
      if (joined && D.parts.some(q => q !== p && q.bridge && Math.abs((d > 0 ? q.b : q.a) - u) < .01)) continue;
      const x = u + d * 0.05, g = (v, r) => Math.min(land(u + d * 1.5, r), land(u + d * 3, r)) - 0.8; beam('conc', Math.min(x, x - d * 0.9), Math.max(x, x - d * 0.9), l - RAIL - 0.3, w + RAIL + 0.3, g, -Math.min(V, 0.62), '#969186'); }
  }
  k.m = m;
}
