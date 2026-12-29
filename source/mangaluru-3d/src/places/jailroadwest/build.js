// Jail Road from MG Road to the grove: models of the flats over their shops, the college gate and what stands in the street, by hand from Street View of May 2025 (positions in place.json). Metres from each front: x left to right, y up, z towards the viewer.
// Names on the boards are invented. Only what can be seen from the road is built; there are no insides. Sizes were read from one or two pictures: ESTIMATED.
import * as THREE from 'three';
import { on, side, at as turned, word, win, slope, ac, tank } from '../../route/parts.js';
import { steps, handrail, paving, kerb, bush } from '../../route/shape.js';
import { crate } from '../../route/goods.js';
import { at, run } from './line.js';
import { groundHeight } from '../../terrain.js';
import { rr, pick, setSeed } from '../../surfaces.js';

/** Draw f standing on the ground at e, n; its front looks towards the compass direction deg. */
const spot = (k, e, n, deg, f) => { k.frame(e, groundHeight(e, n), n, -deg * Math.PI / 180 + Math.PI); f(); };
/** Work on the wall that faces left: x runs from the back to the front. */
const left = (k, d, f) => { const m = k.m; k.m = turned(k, 0, 0, -d, -Math.PI / 2); f(); k.m = m; };
const cylinder = (k, mat, x, y, z, r0, r1, h, c, n = 20) => { const g = new THREE.CylinderGeometry(r1, r0, h, n); g.translate(x, y + h / 2, z); k.add(mat, g, c); };
const bollard = (k, e, n) => spot(k, e, n, 0, () => { cylinder(k, 'paint', 0, 0, 0, 0.075, 0.065, 0.95, '#1e2022', 12); for (const y of [0.62, 0.78]) cylinder(k, 'paint', 0, y, 0, 0.078, 0.078, 0.04, '#b9bbb8', 12); });
const WALL = '#a89a86', BAND = '#8d806d', CREAM = '#ded8c8', TAN = '#a3917b', DARK = '#1f2325';

/** Blocks in the strips along the kerbs, the footpath that goes on level before the shops, and the kerb round the corner of the side road. */
function floor(k) {
  for (const [e0, e1, t0, t1] of [[-372, -332, -6.05, -3.9], [-314, -262, -6.05, -3.9], [-372, -318, 3.9, 6.05], [-318, -284, 3.9, 6.05]]) paving(k, 'cobble', run(e0, e1, t0), run(e0, e1, t1), 0.02, '#c9c0b0');
  paving(k, 'chequer', run(-317.6, -286, 6.6), run(-317.6, -286, 9.4), 0.045, '#d9cdc6'); paving(k, 'chequer', [[-285.8, 241.5], [-284, 240.7], [-282.1, 239.1], [-280.9, 236.5], [-281.5, 231]], [[-287, 239.2], [-286.2, 238.4], [-285.2, 237.2], [-284.2, 235.2], [-284.6, 231]], 0.15, '#d9cdc6');
  kerb(k, [[-286, 241.7], [-284, 240.9], [-282, 239.2], [-280.7, 236.6], [-281.4, 231]], { h: 0.17, colors: ['#26261f', '#c99f33'] });
  paving(k, 'chequer', [[-267.1, 234.6], [-263.8, 236.4], at(-259.4, 6.2)], [[-267.2, 233], [-264, 233.6], [-259.8, 233.9]], 0.15, '#d9cdc6'); kerb(k, [[-269.6, 226], [-268.8, 231.6], [-267.2, 234.7], [-263.9, 236.4], at(-259.5, 6.2)], { h: 0.17, colors: ['#26261f', '#c99f33'] });
  for (const p of [[-281.7, 236.6], [-282.2, 237.7], [-283.7, 239.5], [-284.4, 240], [-285, 240.4], [-266.4, 234], [-265.4, 234.6], [-263.4, 235], [-250.6, 235.2], [-248.8, 235.1], [-246.6, 235]]) bollard(k, ...p); for (const t of [-7, -7.6]) bollard(k, ...at(-332.6, t)); bollard(k, ...at(-331.8, -6.6));
}
/** High wall on the north side: grey concrete below, cream panels above, dark red posts; a sign on the footpath. */
function wall(k) {
  const pts = [[-380.2, 260.6], [-366.5, 261.4], [-356, 261.5], [-345, 261.6], [-331.7, 260.7]];
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i], pts[i - 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.8)); for (let q = 0; q < n; q++) {
      const p = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], A = p(q / n), B = p((q + 1) / n), y = groundHeight((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 1), L = on(k, A, B, y); // the panels step up with the road
      k.box('conc', 0, -1.2, -0.3, L, 2.85, 0.3, pick(['#8d8880', '#86817a', '#918b81'])); k.box('conc', 0, 0.8, 0, L, 0.03, 0.006, '#6f6a63'); k.box('plaster', 0, 1.65, -0.26, L, 1.4, 0.2, '#d9cba6'); k.box('plaster', -0.02, 3.05, -0.32, L + 0.04, 0.09, 0.32, '#a9a08d'); k.box('plaster', -0.19, 1.6, -0.34, 0.38, 1.6, 0.4, '#8a3b2e');
    }
  }
  spot(k, -354.6, 259.9, 262, () => { cylinder(k, 'metal', 0, 0, 0, 0.03, 0.03, 2.6, '#3a3d3f', 8); for (const [r, z, c] of [[0.32, 0.03, '#b5282a'], [0.24, 0.045, '#e8e7e1']]) { const g = new THREE.CylinderGeometry(r, r, 0.02, 24); g.rotateX(Math.PI / 2); g.translate(0, 2.45, z); k.add('paint', g, c); } const g = new THREE.BoxGeometry(0.06, 0.5, 0.02); g.rotateZ(0.78); g.translate(0, 2.45, 0.06); k.add('paint', g, '#b5282a'); });
}
/** Dark posts with two rails between the footpath and the parking place of the hotel. */
function rails(k) {
  const P = run(-374, -318.4, 9, 6.1); P.forEach(([e, n], i) => { spot(k, e, n, 0, () => { cylinder(k, 'metal', 0, -0.2, 0, 0.07, 0.06, 1.5, DARK, 10); cylinder(k, 'metal', 0, 1.28, 0, 0.11, 0.11, 0.07, DARK, 10); }); if (!i || i === 4) return; const [a, b] = [P[i - 1], [e, n]], y = groundHeight(...a), L = on(k, a, b, y), up = groundHeight(e, n) - y; for (const h of [0.55, 1.05]) k.tube('metal', [[0, h, 0], [L, up + h, 0]], 0.025, DARK, 6); });
}
/** Gate of the college: white posts and beams, dark grilles, a big board over the wall beside it; the lettering is a general word. */
function gate(k, S) {
  const A = [-331.1, 260.6], B = [-328.3, 260.9], C = [-324.5, 262.6], Z = [-318.9, 262.2], W = '#dedcd3', G = '#23282b', leaf = (x, w, h) => { for (let u = 0; u <= w + 0.01; u += w / Math.round(w / 0.16)) k.box('metal', x + u - 0.015, 0.12, 0, 0.03, h, 0.03, G); for (const y of [0.12, h * 0.5, h + 0.08]) k.box('metal', x, y, -0.01, w, 0.07, 0.05, G); k.box('metal', x, 0.12, -0.015, w, h * 0.45, 0.02, '#2b3134'); };
  // seen from the road, left to right: a - b small gate, b - c closed leaf, c - z open drive
  for (const [a, b, post, y, h] of [[A, B, 0.7, 3.1, 0.5], [B, C, 0.4, 4.2, 0.35], [C, Z, 0.45, 3.9, 0.5]]) { const L = on(k, b, a, groundHeight(...A)); k.m = turned(k, L, 0, 0, Math.PI); k.box('plaster', -post / 2, -0.6, -0.3, post, y + 0.6, 0.6, W); k.box('plaster', -post / 2, y, -0.35, L + post, h, 0.7, W); if (a !== C) leaf(post / 2, L - post, 2.2); }
  { on(k, Z, A, groundHeight(...A)); k.box('plaster', -0.25, -0.6, -0.3, 0.5, 5, 0.6, W); }
  spot(k, -326.8, 262, 188, () => { k.box('plaster', -3.4, 4.75, -0.15, 6.8, 1.05, 0.3, '#e7e5dd'); S.add(k.m, -3, 4.95, 0.17, 6, 0.65, { word: 'COLLEGE', art: 'word', clear: true, fg: '#24282b', font: 'serif', unlit: true }); for (const x of [-3.2, 0, 3.2]) k.tube('metal', [[x, 3, 0], [x, 4.8, 0]], 0.05, '#77797a', 6); });
  // leaf standing open inwards, white wall with dark strips, the board on it
  spot(k, -319.3, 263.2, 262, () => leaf(-0.4, 2.8, 2.2)); { const a = [-318.8, 262.05], b = [-314.2, 260.15], L = on(k, b, a, groundHeight(...b)); k.m = turned(k, L, 0, 0, Math.PI); for (const y of [0.95, 1.28, 1.61]) k.box('paint', 0.35, y, 0.04, L - 0.9, 0.24, 0.04, '#33383a'); for (let x = 0.12; x < L; x += 0.3) k.box('plaster', x, -0.4, 0, 0.12, 2.45, 0.04, '#d2d0c8'); word(S, k, 0.1, 2.4, -0.2, L - 0.2, 2.7, 'RESULTS', { word2: 'well done, everybody', bg: '#e9e4d2', fg: '#24407c' }); for (const x of [0.3, L - 0.3]) k.tube('metal', [[x, 1.8, -0.35], [x, 5.1, -0.35]], 0.05, '#6f7478', 6); }
}
/** Entrance of the grove: a thin arch of steel over two orange posts, a cart under a blue sheet. */
function grove(k, S, P) {
  for (const p of [[-258, 233.4], [-264.4, 233.3]]) spot(k, ...p, 0, () => { k.box('plaster', -0.42, -0.4, -0.42, 0.84, 2.2, 0.84, '#b9543a'); k.box('plaster', -0.48, 1.78, -0.48, 0.96, 0.1, 0.96, '#a34730'); });
  spot(k, -261.2, 233.35, 0, () => { const R = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [Math.cos(a) * 3.2, 1.8 + Math.sin(a) * 2.4, 0]; }); k.tube('metal', R, 0.035, '#d9dad6', 6); k.tube('metal', R.map(([x, y]) => [x * 0.84, 1.8 + (y - 1.8) * 0.78, 0]), 0.03, '#d9dad6', 6); word(S, k, -1.3, 3.62, 0.08, 2.6, 0.42, 'ಹಸಿರು ಅಂಗಳ', { bg: '#2f5a3c', fg: '#f1f0ea' }); });
  spot(k, -262.5, 234.3, 0, () => { k.box('wood', -1, 0.62, -0.5, 2, 0.4, 1, '#b5502f'); for (const x of [-0.7, 0.7]) for (const z of [-0.52, 0.48]) { const g = new THREE.TorusGeometry(0.3, 0.035, 6, 18); g.translate(x, 0.32, z); k.add('metal', g, '#2b4a6b'); } for (const x of [-0.95, 0.95]) for (const z of [-0.45, 0.45]) k.tube('wood', [[x, 1, z], [x, 2.05, z]], 0.025, '#7a6248', 5); slope(k, 'paint', -1.3, 1.3, 1.95, 0.75, 2.4, 0, 0.03, '#2c5fae'); slope(k, 'paint', -1.3, 1.3, 1.95, -0.75, 2.4, 0, 0.03, '#2a589f'); for (let i = 0; i < 3; i++) crate(k, -0.85 + i * 0.6, 1.02, -0.3); });
  for (let i = 0; i < 34; i++) { const e = rr(-267, -244), n = rr(207, 231.4); if (e > -264.4 && e < -258 && n > 222) continue; const r = rr(0.5, 1.15); bush(P, e, groundHeight(e, n), n, r, { h: r * 1.1, kind: pick(['broad', 'fine', 'vine', 'banana']), N: 20, tone: rr(0.65, 0.95) }); }
  spot(k, -250.4, 233.1, 0, () => { for (let i = 0; i < 4; i++) { const g = new THREE.TorusGeometry(0.42 + i * 0.03, 0.02, 5, 20); g.translate(0.1, 5.1, 0.16 + i * 0.03); k.add('dark', g, '#2a2a2a'); } });
}
/** Boards, upper and lower: [words, second line, ground, letters]. */
const UP = [['THE WARDROBE', '#17181b', '#b48ad0'], ['VIOLET', '#ece9e4', '#7c2d45'], ['LAB SUPPLIES', '#f0f1ec', '#2f7a4a'], ['MANGO CORNER', '#c42f45', '#f8e6c2'], ['MILK & ICE', '#2456a4', '#f4f3ee'], ['SAVINGS & INSURANCE', '#2450a6', '#f2f4f6'], ['LADIES TAILOR', '#e9e7e0', '#a02f37']], LOW = [['WAFFLES', '#3a2c26', '#eadfc8'], ['LAUNDRY', '#d5dfe6', '#a5353a'], ['MOTOR SPARES', '#22262a', '#e8b93a'], ['PHOTO STUDIO', '#d8b52f', '#2a2d30'], ['DRIVING LESSONS', '#2374b8', '#f4f3ee']], EAST = [['TEN STAR', '#22262a', '#e8b93a'], ['DOSA HOUSE', '#7c2f2a', '#f1e6c8'], ['FITNESS', '#1d2023', '#d6d8d8'], ['OPTICIAN', '#2f7d74', '#f4f3ee'], ['BOOKS', '#28303a', '#e8d9a0'], ['PHARMACY', '#2f7d54', '#f4f3ee']];
/** One bay over the landing (y): shutter or glass, a board, a window above, a parapet. */
const bay = (k, S, x, w, y, [t, bg, fg], open, wide = w) => {
  if (open) { k.box('glass', x + 0.3, y, 0, w - 0.6, 2.2, 0.03, '#2a3a42'); for (const u of [0.3, w / 2 - 0.03, w - 0.36]) k.box('metal', x + u, y, 0.03, 0.06, 2.2, 0.04, '#5b6062'); } else for (let q = 0; q < 2.2; q += 0.2) k.box('metal', x + 0.35, y + q, 0.01, w - 0.7, 0.18, 0.03, q % 0.4 < 0.2 ? '#4a4f52' : '#424749');
  if (t) word(S, k, x + 0.12, y + 2.3, 0.3, wide - 0.24, 0.95, t, { bg, fg }); win(k, x + 0.7, y + 3.65, w - 1.4, 1.25, { frame: '#6d675c', glass: '#46525a', nx: 3 });
};
/** Three levels of shops with a landing and two stairs before them; on top, set back, a tower of eleven floors with a stack of round balconies at each end. The rest of the street hangs on it. */
export function jwshops(k, S, b, h0, P) {
  setSeed(9130); const h = groundHeight(...b.p[0]), L = on(k, b.p[0], b.p[1], h), d = Math.hypot(b.p[2][0] - b.p[1][0], b.p[2][1] - b.p[1][1]), Y = 1.3, T = Y + 6.35, w = L / 7, low = (x) => groundHeight(b.p[0][0] + (b.p[1][0] - b.p[0][0]) * x / L, b.p[0][1] + (b.p[1][1] - b.p[0][1]) * x / L + 1.6) - h; void h0;
  k.box('plaster', 0, -4, -d, L, T + 4, d - 0.02, WALL); k.box('plaster', -0.25, T - 1.15, -d - 0.1, L + 0.5, 1.15, d + 0.55, BAND); k.box('conc', -0.3, T, -d - 0.15, L + 0.6, 0.12, d + 0.65, '#7c7264'); k.box('plaster', 0, Y + 3.3, 0, L, 0.2, 0.55, BAND); for (let i = 0; i <= 7; i++) k.box('plaster', Math.min(L - 0.4, Math.max(0, i * w - 0.2)), -4, 0, 0.4, T + 3, 0.22, TAN);
  UP.forEach((B, i) => bay(k, S, i * w, w, Y, B, i % 3 === 0 || i === 2)); for (const [x, y] of [[2.2, 5.2], [L - 6, 5.1], [L - 11.4, 5.2]]) ac(k, x, Y + y - 1.7, 0.3);
  // landing, the shops below it, stairs, rails
  const X0 = 1.3 * w, X1 = 2 * w, X2 = 6.35 * w; k.box('conc', X1, Y - 0.22, 0, X2 - X1, 0.22, 1.9, '#9a9184'); k.box('conc', 0, Y - 0.22, 0, X0 - 0.2, 0.22, 1.5, '#9a9184'); k.box('conc', 0, -1, 0, X0 - 0.2, Y + 0.8, 1.3, '#8c8274'); LOW.forEach((B, i) => { const u = X1 + 0.3 + i * (X2 - X1 - 0.3) / 5, W = (X2 - X1 - 0.3) / 5 - 0.25; k.box('dark', u, low(u), 0.02, W, Y - 0.5 - low(u), 0.05, '#24282a'); for (let j = 0; j < 4; j++) k.box('paint', u + 0.15 + j * W / 4, low(u) + 0.1, 0.09, W / 5, rr(0.4, 0.95), 0.03, pick(['#8d9598', '#c9543a', '#d9b04a', '#4d7fae', '#e2ded2'])); word(S, k, u, Y - 0.62, 2.02, W, 0.62, B[0], { bg: B[1], fg: B[2] }); });
  for (let x = X1 + 0.1; x < X2 + 0.1; x += (X2 - X1) / 5) k.box('conc', x, -4, 1.6, 0.22, Y + 3.8, 0.22, '#9a9184');
  steps(k, 'conc', X0, 2.2, 3.4, low(X0), 0.2, Y, '#a59b8d'); steps(k, 'conc', X2 + 0.1, 2, 4.9, low(X2) , 0.3, Y, '#a59b8d'); const R = { color: DARK }; for (const x of [X0, X0 + 2.2]) handrail(k, [[x, low(X0), 3.4], [x, Y, 0.3]], 0.95, R); for (const x of [X2 + 0.1, X2 + 2.1]) handrail(k, [[x, low(X2), 4.9], [x, Y, 0.4]], 0.95, R); handrail(k, [[X1 + 0.1, Y, 1.8], [X2, Y, 1.8]], 0.95, R); handrail(k, [[0.1, Y, 1.4], [X0 - 0.3, Y, 1.4]], 0.95, R);
  // the side to the side road, and boards at the corner towards the hotel
  left(k, d, () => { const n = 6, v = d / n; k.box('plaster', 0, Y + 3.3, 0, d, 0.2, 0.55, BAND); for (let i = 0; i <= n; i++) k.box('plaster', Math.min(d - 0.4, Math.max(0, i * v - 0.2)), -4, 0, 0.4, T + 3, 0.22, TAN); EAST.slice().reverse().forEach((B, i) => { bay(k, S, i * v, v, Y - 0.9, B, i % 2 === 1); k.box('dark', i * v + 0.4, -4, 0.01, v - 0.8, Y + 1.6, 0.04, '#24282a'); }); });
  side(k, L, () => { word(S, k, 0.4, Y + 3.7, 0.12, 3.4, 0.85, 'COMPUTERS', { bg: '#e9ecee', fg: '#3a49a0' }); word(S, k, 0.4, Y + 2.75, 0.12, 3.4, 0.85, 'EVENING CLASSES', { bg: '#2f6aa3', fg: '#f4f3ee' }); win(k, 5, Y + 3.65, 2, 1.2, { frame: '#6d675c' }); win(k, 9, Y + 3.65, 2, 1.2, { frame: '#6d675c' }); });
  // tower
  const m = k.m; k.m = turned(k, 1.6, T, -4.2); const V = L - 3.2, D = 17, F = 3.05, N = 11, H = N * F, col = [[2.6, 2.4], [7.2, 1.7], [10.6, 2.4], [V - 13, 2.4], [V - 8.9, 1.7], [V - 5, 2.4]]; k.box('plaster', 0, 0, -D, V, H + 1.1, D, CREAM); for (const [x, u] of [[1.6, 0.9], [5.6, 1.1], [V / 2 - 1.1, 2.2], [V - 6.7, 1.1], [V - 2.5, 0.9]]) k.box('plaster', x, 0, 0, u, H + 1.6, 0.35, TAN); k.box('plaster', V / 2 - 3, H, -D * 0.7, 6, 4, 6, CREAM); k.box('conc', V / 2 - 3.2, H + 4, -D * 0.7 - 0.2, 6.4, 0.2, 6.4, '#8d8779'); for (const x of [4, 5.6, V - 5]) tank(k, x, H + 1.1, -6);
  const glass = () => pick(['#3c474d', '#48555c', '#343e44']), panes = (list, z) => { for (let f = 0; f < N; f++) for (const [x, u] of list) { k.box('glass', x, f * F + 0.95, z, u, 1.5, 0.03, glass()); k.box('paint', x - 0.06, f * F + 0.85, z, u + 0.12, 0.09, 0.09, '#eae5d8'); k.box('paint', x + u / 2 - 0.03, f * F + 0.95, z + 0.02, 0.05, 1.5, 0.03, '#d9d4c6'); if (f % 3 === 1 && u > 2) k.box('plaster', x - 0.15, f * F + 2.55, z, u + 0.3, 0.1, 0.5, TAN); } }; panes(col, 0.01);
  for (const x of [0.2, V - 0.2]) for (let f = 0; f < N; f++) { cylinder(k, 'plaster', x, f * F - 0.1, -0.4, 1.75, 1.75, 0.22, TAN, 18); const r = Array.from({ length: 9 }, (_, i) => { const a = -0.35 + (Math.PI + 0.7) * i / 8; return [x + Math.cos(a) * 1.68, 0, -0.4 + Math.sin(a) * 1.68]; }); for (const y of [0.55, 1.05]) k.tube('metal', r.map(([a, , z]) => [a, f * F + y, z]), 0.03, '#4a4238', 5); for (let i = 0; i < 9; i += 2) k.tube('metal', [[r[i][0], f * F, r[i][2]], [r[i][0], f * F + 1.05, r[i][2]]], 0.022, '#4a4238', 4); k.box('dark', x < 5 ? 0.3 : V - 1.4, f * F + 0.12, 0.01, 1.1, 2.2, 0.04, '#33302b'); }
  const flank = [[2.6, 1.6], [6.6, 2], [10.6, 1.6], [14, 1.4]]; side(k, V, () => { k.box('plaster', 5.2, 0, 0, 0.8, H + 1.6, 0.3, TAN); panes(flank, 0.01); }); left(k, D, () => { k.box('plaster', 5.2, 0, 0, 0.8, H + 1.6, 0.3, TAN); panes(flank, 0.01); }); k.m = m;
  setSeed(9131); floor(k); wall(k); rails(k); gate(k, S); grove(k, S, P);
}
