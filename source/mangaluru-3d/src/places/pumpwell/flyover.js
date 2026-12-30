// The Pumpwell flyover: two carriageways side by side, each a road of its own (level 1 in place.json). This file only draws them; line, heights, width, clearance and piers come from there through src/route/decks.js, so that wheels and model can never differ. Rules: docs/FLYOVERS.md.
// u = metres along a carriageway as it is driven, r = metres to its right; its outer side lies on its left, the divider on its right. y counts from the road one drives on. Seen in Street View of April to June 2025 from the ramps, from both service roads and from below; sizes ESTIMATED, within about half a metre.
import * as THREE from 'three';
import { bush, hexa, prism } from '../../route/shape.js';
import { on, word } from '../../route/parts.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { DECKS, RAIL } from '../../route/decks.js';

const cuts = (a, b, d) => { const n = Math.max(1, Math.round((b - a) / d)); return Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
const TOP = ['#5f6064', '#5b5c60', '#646569'], LINE = '#d6d3c8', YELLOW = '#cf9f2e', BLACK = '#262624', WHITE = '#d9d6cc', RAIN = ['#6a6860', '#5f5d57', '#74716a'];
/** Colours of the outer face of the parapet, as they follow each other. */
const FACE = ['#86a0ba', '#746a98', '#8ba3bb', '#9a968a', '#6f6594', '#829db8', '#a19c8e', '#786e9b', '#918c93'];
const PANEL = ['#574880', '#5d4e88', '#51437a', '#625390'], BEAM = '#4a3d74', PALE = ['#9a978e', '#a3a097', '#918e85'], BLUE = ['#86a9cd', '#7d9fc4', '#8fb0d2'];
const deck = (id) => DECKS?.all.find((d) => d.parts.some((p) => p.R.id === id));
/** Half the gap between the two carriageways: where one drawing ends and the other begins. */
const HALF = 1.1;

/** Draws one carriageway from u = a to b. id: code_id of one of its pieces. bars: [from u, to u] where the outer barrier is white and black instead of yellow and black; both are bent in the middle like arrows. tail: how far the inner barrier goes on behind the bridge. green: 'hedge' or 'grass' in the divider. bare: up to this u no lines are painted (new asphalt in April 2025). blue: the end wall at the end of the bridge that is light blue: 0 first, 1 second. */
export function half(k, S, P, id, { a = 0, b = Infinity, seed = 1, bars = [0, 0], tail = 0, hedge = [0, 0], blue = -1, plates = false, bare: unlined = 0 } = {}) {
  const D = deck(id); if (!D) return; setSeed(seed); b = Math.min(b, D.length); const m = k.m, l = -D.road.left, w = D.road.right, out = l - RAIL, lip = w + HALF;
  const high = (u, r) => D.high(Math.max(0, Math.min(D.length, u)), r), land = (u, r) => { const c = D.road.at(u, r); return groundHeight(c[0], c[1]); }, bridge = D.parts.find((p) => p.bridge), bare = (u) => u > bridge.a && u < bridge.b + tail;
  /** Block along the road between u0 and u1; [r0, r1, y] at its foot and at its top, lean: how far its top lies ahead. y: over the road, or a function (u, r) for an absolute height. */
  const bar = (mat, u0, u1, [r0, r1, y0], [q0, q1, y1], c, lean = 0) => { k.frame(); const V = (u, r, y) => { const p = D.road.at(u, r); return [p[0], typeof y === 'function' ? y(u, r) : high(u, r) + y, -p[1]]; }, q = (u) => [V(u, r1, y0), V(u + lean, q1, y1), V(u + lean, q0, y1), V(u, r0, y0)]; hexa(k, mat, q(u1), q(u0), c); };
  const beam = (mat, u0, u1, r0, r1, y0, y1, c) => bar(mat, u0, u1, [r0, r1, y0], [r0, r1, y1], c);
  // the road and its lines
  for (const [p, q] of cuts(a, b, 3)) { beam('conc', p, q, l - 0.05, 0, -0.34, 0.004, pick(TOP)); beam('conc', p, q, 0, w + 0.05, -0.34, 0.004, pick(TOP)); if (p >= unlined) for (const r of [l + 0.92, w - 0.5]) beam('paint', p, q, r, r + 0.14, 0.004, 0.012, LINE); beam('paint', p, q, l + 0.02, l + rr(0.55, 0.85), 0.004, 0.009, pick(['#7a7064', '#736a5f', '#80766a'])); }
  for (let u = Math.ceil(Math.max(a, unlined) / 9) * 9; u < b - 3; u += 9) beam('paint', u, u + 3, -0.02, 0.1, 0.004, 0.012, LINE);
  /** A barrier: grey body with a sloping inner face, coloured strips on that face. d: 1 = its outer face looks to the left. */
  const barrier = (p0, p1, o, d, kind) => {
    const side = (x0, x1) => (d > 0 ? [o + x0, o + x1] : [o - x1, o - x0]);
    for (const [p, q] of cuts(p0, p1, 3)) bar('conc', p, q, [...side(0.02, 0.43), 0], [...side(0.02, 0.25), 0.98], BLACK);
    const at = (y) => 0.432 - (0.18 * y) / 0.98, strip = (u0, u1, y0, y1, c, lean) => bar('paint', u0, u1, [...side(at(y0) - 0.03, at(y0) + 0.008), y0], [...side(at(y1) - 0.03, at(y1) + 0.008), y1], c, lean);
    for (let u = Math.ceil(p0); u < p1 - 1.6; u += 2) { const c = pick(kind === 'bars' ? [WHITE, WHITE, '#c4c1b8'] : [YELLOW, YELLOW, '#bd9230']); strip(u, u + 1, 0.01, 0.49, c, 0.34); strip(u + 0.34, u + 1.34, 0.49, 0.97, c, -0.34); }
    for (const [p, q] of cuts(p0, p1, 3)) beam('conc', p, q, ...side(-0.02, 0.27), 0.97, 1, pick(['#6d6a62', '#55524b', '#7d7a70']));
  };
  for (const [p, q] of [[a, Math.min(b, bars[0])], [Math.max(a, bars[1]), b]]) if (q - p > 0.5) barrier(p, q, out, 1, 'arrows');
  if (Math.min(b, bars[1]) - Math.max(a, bars[0]) > 0.5) barrier(Math.max(a, bars[0]), Math.min(b, bars[1]), out, 1, 'bars');
  // outer face of the parapet: upright fields of colour, black with rain at the top
  for (const [i, [p, q]] of cuts(a, b, 2.1).entries()) { const c = FACE[Math.round(p / 2.1) % FACE.length]; void i; beam('conc', p, q, out - 0.05, out + 0.03, (u, r) => Math.max(high(u, r) - 0.92, land(u, out - 0.4) - 0.2), 0.985, c); for (let j = 0; j < 3; j++) if (rr(0, 1) < 0.6) { const u = p + rr(0, 1.8); beam('conc', u, Math.min(b, u + rr(0.05, 0.26)), out - 0.062, out - 0.04, 0.97 - rr(0.2, 0.9), 0.975, pick(RAIN)); } }
  // divider: kerb, earth and green on the ramps, a second barrier on the bridge
  const div = (p0, p1) => { for (const [p, q] of cuts(p0, p1, 1)) beam('conc', p, q, w, w + 0.24, -0.3, 0.27, Math.round(p) % 2 ? '#3a3936' : '#a9a69c'); for (const [p, q] of cuts(p0, p1, 4)) beam('conc', p, q, w + 0.24, lip, -0.4, 0.22, pick(['#6b5442', '#745c48', '#5f5a40'])); };
  for (const [p, q] of [[a, Math.min(b, bridge.a)], [Math.max(a, bridge.b + tail), b]]) if (q - p > 0.5) div(p, q);
  { const p = Math.max(a, bridge.a), q = Math.min(b, bridge.b + tail); if (q - p > 0.5) { barrier(p, q, w + RAIL, -1, bars[1] ? 'bars' : 'arrows'); for (const [x, y] of cuts(p, q, 4)) beam('conc', x, y, w + RAIL - 0.02, lip, -0.4, 0.05, pick(PALE)); } }
  const plant = (u, r, s, o) => { const c = D.road.at(u, r); bush(P, c[0], high(u, r) + 0.2, c[1], s, o); };
  for (let u = Math.max(a, hedge[0]) + 0.5; u < Math.min(b, hedge[1]); u += 0.85) if (!bare(u) && rr(0, 1) > 0.06) plant(u, lip - 0.45, rr(0.42, 0.62), { h: rr(0.75, 1.05), kind: pick(['fine', 'fine', 'broad', 'flower']), N: 13, size: 0.42, tone: rr(0.85, 1.15) });
  for (let u = a + 0.6; u < b; u += 1.5) if (!bare(u) && !(u > hedge[0] && u < hedge[1])) plant(u, lip - 0.4, rr(0.2, 0.34), { h: 0.24, kind: 'vine', N: 7, size: 0.3, tone: 0.95 });
  if (plates) for (let u = a + 6; u < b; u += 17) if (!bare(u) && !(u > hedge[0] && u < hedge[1])) { const c = D.road.at(u, lip); k.frame(c[0], high(u, lip) + 0.2, c[1], -c[3]); k.tube('metal', [[0, 0, 0], [0, 0.9, 0]], 0.025, '#8d9192', 5); const g = new THREE.CylinderGeometry(0.3, 0.3, 0.03, 18); g.rotateX(Math.PI / 2); g.translate(0, 1.05, 0); k.add('paint', g, '#3f7a4a'); }
  for (const p of D.parts) { const p0 = Math.max(a, p.a), p1 = Math.min(b, p.b); if (p1 - p0 < 0.2) continue;
    if (!p.bridge) { wall(p0, p1); continue; }
    const V = D.depth(p), posts = DECKS.posts.filter((x) => x.D === D && x.s > p.a && x.s < p.b).map((x) => x.s).sort((x, y) => x - y), S2 = [p.a, ...posts, p.b];
    for (const [u, v] of cuts(p0, p1, 5)) beam('conc', u, v, out + 0.05, lip, -0.62, -0.34, '#8a857a');
    for (let i = 1; i < S2.length; i++) { const u = Math.max(p0, S2[i - 1]) + 0.05, v = Math.min(p1, S2[i]) - 0.05; if (v - u < 0.3) continue; for (let g = 0; g < 5; g++) { const r = out + 0.45 + (w + RAIL - 0.45 - out - 0.45) * g / 4, edge = g === 0, c = edge ? BEAM : pick(['#8a8579', '#847f73']); for (const [x, y] of cuts(u, v, 9)) { if (edge) beam('conc', x, y, out + 0.12, out + 0.5, -V, -0.6, BEAM); else { beam('conc', x, y, r - 0.16, r + 0.16, 0.22 - V, -0.6, c); beam('conc', x, y, r - 0.36, r + 0.36, -V, 0.26 - V, c); } } } }
    for (const s of posts) if (s >= p0 && s < p1) pier(s, V);
    for (const [u, d, n] of [[p.a, 1, 0], [p.b, -1, 1]]) if (u >= a - 0.01 && u <= b + 0.01) { const c = blue === n ? BLUE : PANEL, W = lip - out + 0.1; for (let q = 0; q < 5; q++) for (let y = 0; y < 3; y++) { const r0 = out - 0.1 + W * q / 5, g = Math.min(land(u + d * 2, l), land(u + d * 2, w)) - 0.6, t = (v, r) => high(v, r) - 0.62, y0 = (v, r) => g + (t(v, r) - g) * y / 3 + 0.012, y1 = (v, r) => g + (t(v, r) - g) * (y + 1) / 3; beam('conc', u - (d > 0 ? 0.85 : -0.02), u + (d > 0 ? -0.02 : 0.85), r0 + 0.012, r0 + W / 5 - 0.012, y0, y1, pick(c)); } }
    for (const u of S2) if (u > a && u < b) beam('paint', u - 0.05, u + 0.05, l, w, 0.004, 0.016, '#2f2d2a');
  }
  /** Wall of a ramp: blocks that grip into each other, upright grooves, violet; round pictures every 11.6 m. */
  function wall(p0, p1) {
    const r0 = out + 0.03, r1 = out + 0.33, low = (u) => land(u, out - 0.5), H = (u) => high(u, l) - 0.92 - low(u);
    for (const [i, [u, v]] of cuts(p0, p1, 1.8).entries()) { const x = (u + v) / 2, h = H(x); if (h < 0.15) continue; const n = Math.max(1, Math.round(h / 1.6)), f = (t) => (q, r) => low(q) - 0.25 + (high(q, r) - 0.9 - low(q) + 0.25) * t; for (let j = 0; j < n; j++) { beam('conc', u + 0.012, v - 0.012, r0, r1, f(j / n + 0.004), f((j + 1) / n - 0.004), pick(PANEL)); for (const g of (i + j) % 2 ? [0.3, 0.7] : [0.18, 0.4, 0.62, 0.84]) beam('conc', u + (v - u) * g - 0.03, u + (v - u) * g + 0.03, r0 - 0.012, r0 + 0.01, f((j + 0.08) / n), f((j + 0.92) / n), '#3d3459'); } if (rr(0, 1) < 0.3) beam('conc', u + 0.3, u + 0.3 + rr(0.1, 0.5), r0 - 0.016, r0, f(1 - rr(0.2, 0.6)), f(1), '#3a3447'); }
    for (let i = Math.ceil(p0 / 11.6); i * 11.6 < p1 - 2.4; i++) { const u = i * 11.6; if (u < p0 + 2.4 || H(u) < 3.7) continue; const R = Math.min(2, H(u) / 2 - 0.1), A = D.road.at(u + 1, r0 - 0.03), B = D.road.at(u - 1, r0 - 0.03), L = on(k, A, B, low(u) + Math.min(2.35, H(u) / 2)); picture(L / 2, R, i % 2); }
  }
  /** Round picture on the wall, one of two kinds: ochre with small people, huts and trees in dark lines, or violet grey with a flower in white and white points round its rim. */
  function picture(x, R, kind) {
    const g2 = (g, z, c, X = 0, Y = 0, turn = 0) => { g.rotateZ(turn); g.translate(x + X * R, Y * R, z); k.add('paint', g, c); }, disc = (q, z, c, X, Y) => g2(new THREE.CircleGeometry(q * R, q > 0.3 ? 40 : 14), z, c, X, Y), ring = (q0, q1, z, c) => g2(new THREE.RingGeometry(q0 * R, q1 * R, 40), z, c), bar = (X, Y, w, h, z, c, turn = 0) => g2(new THREE.PlaneGeometry(w * R, h * R), z, c, X, Y, turn), tri = (X, Y, w, h, z, c, turn = 0) => { const g = new THREE.CircleGeometry(1, 3); g.rotateZ(Math.PI / 2); g.scale(w * R * 0.58, h * R * 0.667, 1); g2(g, z, c, X, Y, turn); };
    if (kind) {
      const D = '#4a2c22'; disc(1, 0.015, '#c99a3a'); ring(0.93, 0.97, 0.035, D); ring(0.8, 0.83, 0.035, D); for (let i = 0; i < 28; i++) { const t = i * Math.PI / 14; tri(Math.cos(t) * 0.88, Math.sin(t) * 0.88, 0.09, 0.09, 0.035, D, t - Math.PI / 2); }
      for (const [X, Y] of [[-0.42, 0.12], [0.36, 0.3]]) { bar(X, Y, 0.26, 0.2, 0.035, D); bar(X, Y - 0.02, 0.09, 0.14, 0.055, '#c99a3a'); tri(X, Y + 0.17, 0.36, 0.17, 0.035, D); }
      for (const [X, Y] of [[0.02, 0.46], [0.58, -0.02], [-0.62, -0.18]]) { bar(X, Y - 0.1, 0.03, 0.24, 0.035, D); for (let i = 0; i < 5; i++) bar(X + Math.cos(i * 0.63 + 0.3) * 0.08, Y + 0.04 + Math.sin(i * 0.63 + 0.3) * 0.08, 0.15, 0.022, 0.035, D, i * 0.63 + 0.3); }
      for (let i = 0; i < 6; i++) { const X = -0.42 + i * 0.17, Y = -0.32 - Math.sin(i / 5 * Math.PI) * 0.12; disc(0.034, 0.035, D, X, Y + 0.14); tri(X, Y + 0.06, 0.1, 0.09, 0.035, D, Math.PI); tri(X, Y - 0.02, 0.1, 0.09, 0.035, D); for (const d of [-1, 1]) { bar(X + d * 0.03, Y - 0.1, 0.017, 0.11, 0.035, D, d * 0.25); bar(X + d * 0.065, Y + 0.08, 0.09, 0.016, 0.035, D, d * 0.5); } }
    } else {
      const W = '#d9d6dc'; for (let i = 0; i < 32; i++) { const t = i * Math.PI / 16; tri(Math.cos(t) * 0.95, Math.sin(t) * 0.95, 0.17, 0.14, 0.015, W, t - Math.PI / 2); } disc(0.92, 0.03, '#77708f'); ring(0.83, 0.86, 0.05, W); ring(0.5, 0.53, 0.05, W); ring(0.2, 0.23, 0.05, W); disc(0.09, 0.05, W);
      for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; tri(Math.cos(t) * 0.67, Math.sin(t) * 0.67, 0.2, 0.24, 0.05, W, t - Math.PI / 2); tri(Math.cos(t) * 0.65, Math.sin(t) * 0.65, 0.11, 0.14, 0.07, '#77708f', t - Math.PI / 2); tri(Math.cos(t + 0.26) * 0.37, Math.sin(t + 0.26) * 0.37, 0.12, 0.2, 0.05, W, t + 0.26 - Math.PI / 2); }
    }
  }
  /** Pier: a round column, a wide head whose ends rise, blocks under the girders. */
  function pier(s, V) {
    const mid = (out + w + RAIL) / 2, c = D.road.at(s, mid), y0 = groundHeight(c[0], c[1]), h = high(s, 0) - V - y0 - 0.12, inner = s - bridge.a > 8 && bridge.b - s > 8, C = inner ? BEAM : '#a09c92', T = Math.min(1.7, h * 0.4), W = (w + RAIL - out) / 2 - 0.2; k.frame(c[0], y0, c[1], -c[3]);
    prism(k, 'conc', Array.from({ length: 26 }, (_, q) => [Math.cos(q * Math.PI / 13) * 0.95, Math.sin(q * Math.PI / 13) * 0.95]), -1.2, h - T + 0.05, inner ? '#8f8b84' : '#a39f95');
    for (const d of [-1, 1]) { const q = (x, y, z) => [x, y, z], A = [q(0, h - T, 0.95), q(0, h, 0.95), q(0, h, -0.95), q(0, h - T, -0.95)], B = [q(d * W, h - T * 0.42, 0.95), q(d * W, h, 0.95), q(d * W, h, -0.95), q(d * W, h - T * 0.42, -0.95)]; if (d > 0) hexa(k, 'conc', B, A, C); else hexa(k, 'conc', A, B, C); }
    for (let g = 0; g < 5; g++) for (const z of [-0.7, 0.25]) k.box('conc', -W + 0.3 + (2 * W - 1) * g / 4, h - 0.02, z, 0.45, 0.16, 0.45, '#7d786d');
  }
  k.m = m;
}
/** Name of the circle in letters on the outer girder over the middle span. */
export function name(k, S, id, u, text, width) { const D = deck(id); if (!D) return; const m = k.m, r = -D.road.left - RAIL + 0.02, A = D.road.at(u + width / 2, r), B = D.road.at(u - width / 2, r); on(k, A, B, D.high(u, 0) - 2.55); S.add(k.m, 0, 0, 0.03, width, 1.3, { word: text, art: 'word', unlit: true, bg: BEAM, bg2: BEAM, fg: '#e4e0ee' }); k.m = m; }
/** Blue sign with the ways and arrows on the outer face of the parapet; u: its middle. */
export function plate(k, S, id, u) { const D = deck(id); if (!D) return; const m = k.m, r = -D.road.left - RAIL - 0.09, A = D.road.at(u + 0.7, r), B = D.road.at(u - 0.7, r); on(k, A, B, D.high(u, 0) - 0.08); k.box('metal', 0, 0, -0.03, 1.4, 1.02, 0.03, '#8d9192'); k.box('paint', 0.03, 0.03, 0, 1.34, 0.96, 0.012, '#1f55b0'); for (const y of [0.14, 0.38, 0.62]) { k.box('paint', 0.14, y, 0.012, 0.78, 0.1, 0.006, '#e8eaee'); k.box('paint', 1.06, y + 0.02, 0.012, 0.18, 0.05, 0.006, '#e8eaee'); } k.box('paint', 0.1, 0.84, 0.012, 1.18, 0.05, 0.006, '#e8eaee'); k.m = m; }
/** Lamp on the parapet: a tall post, a short arm over the road; two: a second, lower arm over the road below. (e, n): where it stands, H: its height over the road, arm: compass direction of the arm. */
export function mast(k, id, { e, n, H, arm, two }) {
  const D = deck(id); if (!D) return; const m = k.m, q = D.road.near(e, n); k.frame(e, D.high(Math.max(0, Math.min(D.length, q.s)), q.r), n, -arm * Math.PI / 180 + Math.PI); const G = '#8d9192';
  k.box('metal', -0.17, 0.95, -0.17, 0.34, 0.07, 0.34, '#6b6f70'); k.tube('metal', [[0, 0.6, 0], [0, H - 0.5, 0]], 0.095, G, 8, 0.05); for (const [d, y] of two ? [[1, H], [-1, H - 1.5]] : [[1, H]]) { k.tube('metal', [[0, y - 0.6, 0], [0, y - 0.14, 0.2 * d], [0, y + 0.03, 1.25 * d]], 0.034, G, 6); k.box('metal', -0.14, y, d > 0 ? 1.2 : -1.82, 0.28, 0.08, 0.62, '#5d6062'); k.box('paint', -0.11, y - 0.016, d > 0 ? 1.3 : -1.74, 0.22, 0.02, 0.44, '#e9e6d8'); } k.m = m;
}
/** Yellow board with an arrow, beside the divider. */
export function arrow(k, id, u, flip = 1) { const D = deck(id); if (!D) return; const m = k.m, c = D.road.at(u, D.road.right + 0.7); k.frame(c[0], D.high(u, 0) + 0.2, c[1], -c[3]); k.m.multiply(new THREE.Matrix4().makeRotationY(-Math.PI / 2)); k.tube('metal', [[0, 0, 0], [0, 2.4, 0]], 0.035, '#8d9192', 6); for (const z of [0.05]) { k.box('paint', -0.4, 1.45, z, 0.8, 0.95, 0.03, '#d9a02c'); for (const y of [0, 1]) k.box('dark', -0.06 * flip - 0.09, 1.6 + y * 0.3, z + 0.03, 0.18, 0.34, 0.012, '#1d1d1c', [0, 0, (y ? -0.75 : 0.75) * flip]); } k.m = m; }
