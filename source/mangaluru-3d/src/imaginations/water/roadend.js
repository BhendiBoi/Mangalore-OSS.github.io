// What stands about at the end of Sulthan Bathery Road today: stalls, roofs of sheet on pipes, parked scooters and rickshaws, the poles and their many wires. And roofs of real tiles in relief.
// REAL after the picture of May 2025 named in site.js (P7); places come from the foot of each thing in that picture (area.js, END). Colours of vehicles as seen; what the stalls sell is not to be seen, so their goods are ESTIMATED. No real shop or advertiser is named and no number plate is copied.
import * as THREE from 'three';
import { box, V } from '../../kit.js';
import { place } from '../../reveal.js';
import { make } from '../../vehicle/index.js';
import { Q as HULL } from '../../vehicle/hull.js';
import { rr, rnd } from '../../textures.js';
import { POLES, END } from './area.js';

const mix = (a, b, t) => a + (b - a) * t;
/** A slope of Mangalore tiles, w across and s from ridge to eaves, lying like a plane of three.js that looks at +z with the ridge up: every tile has its raised roll and its lip over the next one. Old: tones of burnt clay, soot and lichen in patches. */
export function tiles(w, s, fine = 6) {
  const rows = Math.max(2, Math.round(s / 0.32)), cols = Math.max(2, Math.round(w / 0.21)), dy = s / rows, dx = w / cols, T = [[0, 0.03], [0.14, 0.034], [0.27, 0.006], [0.52, 0.0], [0.62, 0.012], [0.74, 0.0]].slice(0, fine), pos = [], uv = [], col = [], id = [], c = new THREE.Color(), a0 = rr(0, 50);
  const soot = (x, y) => 0.5 + 0.25 * Math.sin(x * 0.83 + a0 + 1.7 * Math.sin(y * 0.6 + a0)) + 0.25 * Math.sin(y * 1.31 + x * 0.37 + a0 * 2);
  for (let r = 0; r < rows; r++) { const y0 = -s / 2 + r * dy, y1 = y0 + dy + 0.03, sh = (rnd() - 0.5) * 0.02; for (let q = 0; q < cols; q++) {
    const x0 = -w / 2 + q * dx, k = soot(x0, y0), one = rnd(), lift = 0.004 * rnd(), old = Math.max(0, k - 0.6) * 1.1 + (one > 0.93 ? 0.3 : 0); c.setHSL(mix(0.026, 0.043, rnd()), mix(0.62, 0.22, Math.min(1, old)), mix(0.325, 0.13, Math.min(1, old)) * (0.84 + 0.32 * one) + (one < 0.05 ? 0.1 : 0)); const at = pos.length / 3, n = T.length + 1;
    for (let i = 0; i < n; i++) { const [t, h] = i < T.length ? T[i] : [1, 0.03], x = x0 + sh + t * dx; for (const [y, z, d] of [[y1, h, 0.72], [y0, h + 0.03 + lift, 1.06], [y0, h + 0.03 + lift, 0.7], [y0 + 0.004, h - 0.004, 0.32]]) { pos.push(x, y, z); uv.push(x, y); const l = d * (h < 0.01 ? 0.78 : 1); col.push(c.r * l, c.g * l, c.b * l); } }
    for (let i = 0; i < n - 1; i++) { const a = at + i * 4, b = a + 4; id.push(a, a + 1, b + 1, a, b + 1, b, a + 2, a + 3, b + 3, a + 2, b + 3, b + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
/** The row of half-round tiles in mortar along a ridge that runs along x. */
export function ridge(k, w, y, z, L) { const n = Math.round(w / 0.36), d = w / n; for (let i = 0; i < n; i++) { const r = 0.12 * rr(0.95, 1.08), m = new THREE.Matrix4().makeTranslation(-w / 2 + (i + 0.5) * d, y, z); k.add('plaster', new THREE.CylinderGeometry(r, r * 1.12, d + 0.05, 9, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), `hsl(${rr(11, 19).toFixed(0)},${rr(28, 46).toFixed(0)}%,${rr(26, 42).toFixed(0)}%)`, L ? L.clone().multiply(m) : m); } }

/** Poles and wires. The upper three wires run on round insulators, three more on the arm below, and under them hang a bundled cable and the lines of telephone and television with more sag. */
export function wires(k, height, lean) {
  const top = ([e, n], h) => height(e, n) + h, dir = POLES.map((_, i) => { const a = POLES[Math.max(1, i - 1)][0], b = POLES[Math.min(POLES.length - 1, i + 1)][0]; return Math.atan2(b[1] - a[1], b[0] - a[0]); });
  const arm = (i, x, y) => { const [[e, n], h] = POLES[i], a = dir[i] + Math.PI / 2; return [e + Math.cos(a) * x, top([e, n], h) + y, n + Math.sin(a) * x]; };
  POLES.forEach(([[e, n], h, arms, lamp], i) => { const y = height(e, n); k.frame(); k.tube('conc', [V(e, y - 0.2, n), V(e, y + h, n)], arms ? 0.14 : 0.1, i ? '#6d6a62' : '#a7a79c', 10, 0.085); if (!arms) return;
    k.frame(e, y + h, n, dir[i] + Math.PI / 2); k.box('steel', -0.9, -1.35, -0.04, 1.8, 0.075, 0.06, '#4d4d4b'); k.box('steel', -0.3, -0.36, -0.03, 0.6, 0.06, 0.05, '#4d4d4b'); for (const q of [-1, 1]) k.tube('steel', [[q * 0.55, -1.3, 0], [0, -1.8, 0]], 0.014, '#4d4d4b', 5);
    for (const [x, u] of [[-0.8, -1.22], [0.2, -1.22], [0.8, -1.22]]) k.add('paint', new THREE.CylinderGeometry(0.03, 0.045, 0.13, 8).translate(x, u, 0), '#cfc8ba'); for (const [x, u] of [[-0.26, -0.28], [0.26, -0.28], [0, 0.05]]) k.add('paint', new THREE.CylinderGeometry(0.085, 0.085, 0.09, 12).rotateX(Math.PI / 2).translate(x, u, 0.07), '#2b2421');
    if (!lean) { const P = []; for (let j = 0; j <= 40; j++) { const a = j / 40 * 6.283 * 3; P.push([0.13 + 0.03 * Math.cos(a * 3.1), -2.75 + 0.2 * Math.cos(a), 0.2 * Math.sin(a)]); } k.tube('rubber', P, 0.011, '#161615', 5, 0.011, 80); k.box('paint', -0.13, -h + 1.55, 0.1, 0.26, 0.36, 0.14, '#8b8a80'); for (let y2 = -h + 1.2; y2 < -2.6; y2 += 0.9) k.box('steel', -0.13, y2, -0.13, 0.26, 0.02, 0.26, '#53514c'); }
    if (lamp) { k.tube('steel', [[0, -2.55, 0], [0.4, -2.42, -0.3], [1.5, -2.3, -0.5]], 0.028, '#77766f', 6); k.box('paint', 1.35, -2.36, -0.58, 0.72, 0.07, 0.16, '#dcdad2', [0, 0.12, 0]); } });
  k.frame(); const hang = (a, b, r, sag, col = '#1d1d1c') => { const l = Math.hypot(b[0] - a[0], b[2] - a[2]), P = []; for (let i = 0; i <= 10; i++) { const t = i / 10; P.push(V(mix(a[0], b[0], t), mix(a[1], b[1], t) - l * sag * 4 * t * (1 - t), mix(a[2], b[2], t))); } k.tube('rubber', P, r, col, 4, r, 20); };
  for (let i = 2; i < POLES.length; i++) { for (const [x, y] of lean ? [[-0.8, -1.16], [0.8, -1.16]] : [[-0.26, -0.26], [0.26, -0.26], [0, 0.07], [-0.8, -1.16], [0.2, -1.16], [0.8, -1.16]]) hang(arm(i - 1, x, y), arm(i, x, y), 0.007, 0.016 + 0.004 * rnd()); hang(arm(i - 1, 0.1, -1.95), arm(i, 0.1, -1.95), 0.018, 0.021); if (!lean) for (const [x, y, r] of [[-0.1, -2.5, 0.009], [0.12, -2.6, 0.006], [0.1, -2.95, 0.006]]) hang(arm(i - 1, x, y), arm(i, x, y), r, rr(0.03, 0.05)); }
  // lines into the houses and stalls near by; in the picture they leave the pole on all sides, where they end is ESTIMATED
  if (!lean) for (const [i, to, h] of END.drops) for (const q of [-0.12, 0.12]) hang(arm(i, q, -1.7), [to[0] + q, height(...to) + h, to[1]], 0.006, 0.02);
}

/** Stalls and roofs, boards without words of real people or firms, the platform of red blocks, poles of bamboo. */
export function roadEnd(scene, k, height, lean) {
  const at = ([e, n], yaw) => k.frame(e, height(e, n), n, yaw), O = END.eye;
  const look = ([e, n]) => Math.atan2(O[0] - e, -(O[1] - n)); // turns the front (+z) towards the spot of the picture
  // left stall: a frame of posts with sheets of tin and blue canvas, open in front, sacks and tubs under it
  const roof = (W, D, h, t, col, x = 0, z = 0) => k.add('sheet', box(W, 0.02, D).rotateX(Math.atan(t / D)).translate(x, h + t / 2, z), col);
  { at(END.stallA, look(END.stallA)); const W = 3.4, D = 2.4; for (const x of [-W / 2, -0.35, W / 2]) for (const z of [-D / 2, D / 2]) k.tube('ribs', [[x, -0.2, z], [x + 0.03, z < 0 ? 2.2 : 2.45, z]], 0.045, '#5d4d3a', 6); k.box('sheet', -W / 2, 0, -D / 2, W, 2.2, 0.03, '#6d6a62'); k.box('sheet', -W / 2, 0.1, -D / 2, 0.03, 1.9, D * 0.7, '#7b776c'); roof(W + 0.9, D + 1, 2.2, -0.26, '#8f8d86'); k.add('cloth', box(1.7, 0.02, 1.5).rotateX(0.2).translate(-0.5, 2.5, 0.95), '#dcdcd6');
    k.box('plaster', -W / 2 + 0.1, 0, D / 2 - 0.55, 1.5, 0.85, 0.5, '#5b6d8e'); k.box('ribs', -W / 2 + 0.05, 0.85, D / 2 - 0.6, 1.6, 0.04, 0.62, '#6b5844'); k.box('cloth', -0.2, 0.9, D / 2 + 0.02, 1.7, 1.15, 0.025, '#27335e'); if (!lean) { for (let i = 0; i < 9; i++) k.box('paint', 0.0 + (i % 3) * 0.42, 1.12 + Math.floor(i / 3) * 0.3, D / 2 + 0.047, rr(0.2, 0.34), 0.05, 0.004, '#c9ced8');
      for (const [x, z, r, h, c] of [[-1.3, 1.65, 0.22, 0.42, '#2f62a8'], [-0.7, 1.75, 0.17, 0.3, '#c9c4b8'], [1.25, 1.6, 0.26, 0.5, '#2c5fa3'], [1.3, 0.7, 0.24, 0.6, '#8c3b2a']]) k.add('paint', new THREE.CylinderGeometry(r, r * 0.84, h, 14).translate(x, h / 2, z), c); for (let i = 0; i < 12; i++) k.box('paint', -1.55 + i * 0.12, 0.89, D / 2 - 0.35 + (i % 2) * 0.1, 0.09, rr(0.14, 0.3), 0.09, `hsl(${rr(0, 60).toFixed(0)},${rr(35, 70).toFixed(0)}%,${rr(35, 60).toFixed(0)}%)`); } }
  // right stall: red board on top, cream boxes in front
  { at(END.stallB, look(END.stallB)); const W = 3.1, D = 2.2; for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) k.tube('ribs', [[x, -0.2, z], [x, 2.5, z]], 0.045, '#6b5b47', 6); k.box('sheet', -W / 2, 0, -D / 2, W, 2.3, 0.03, '#5d6a6a'); k.box('sheet', W / 2 - 0.03, 0, -D / 2, 0.03, 2.2, D, '#6f6c64'); roof(W + 0.7, D + 0.9, 2.3, 0.2, '#99958a'); k.box('paint', -W / 2 - 0.1, 2.05, D / 2 + 0.04, W + 0.2, 0.85, 0.04, '#b9361f');
    if (!lean) { k.box('paint', -W / 2 - 0.02, 2.13, D / 2 + 0.085, W + 0.04, 0.05, 0.005, '#e7c25a'); k.box('paint', -W / 2 - 0.02, 2.75, D / 2 + 0.085, W + 0.04, 0.05, 0.005, '#e7c25a'); for (const [x, c] of [[-1.15, '#e9dfc4'], [0.95, '#d9a441']]) k.box('paint', x, 2.25, D / 2 + 0.085, 0.45, 0.42, 0.005, c); for (let i = 0; i < 5; i++) k.box('paint', -0.5 + i * 0.25, 2.38, D / 2 + 0.085, 0.17, 0.16, 0.005, '#f1e7cf'); } // a pattern of letters nobody can read
    k.box('plaster', -0.7, 0, D / 2 + 0.05, 1.5, 0.62, 0.75, '#d3c08d'); k.box('plaster', -0.75, 0.62, D / 2 + 0.2, 0.8, 0.5, 0.55, '#d8c797'); k.box('ribs', -1.35, 0, D / 2 - 0.1, 0.7, 1.7, 0.05, '#7c6248', [-0.22, 0, 0]); }
  // two roofs of corrugated sheet on pipes, one leaning to the back; earth and a low step under the first
  for (const [p, W, D, h, t, col, yaw] of END.shades) { at(p, yaw); for (const x of [-W / 2 + 0.12, W / 2 - 0.12]) for (const z of [-D / 2 + 0.1, D / 2 - 0.1]) k.tube('steel', [[x, -0.15, z], [x, z > 0 ? h : h + t, z]], 0.032, '#8d8b84', 8); for (const z of [-D / 2 + 0.1, 0, D / 2 - 0.1]) k.box('steel', -W / 2, mix(h, h + t, 0.5 - z / D) - 0.05, z - 0.02, W, 0.05, 0.04, '#5d5b55'); const g = new THREE.PlaneGeometry(W + 0.5, D + 0.6, lean ? 1 : Math.round(W * 13), 1).rotateX(-Math.PI / 2), A = g.attributes.position; for (let i = 0; i < A.count; i++) A.setY(i, (lean ? 0 : (i % (A.count / 2) % 2 ? 0.018 : -0.018)) + h + t / 2 + 0.03 - A.getZ(i) / D * t); g.computeVertexNormals(); const u = g.clone().translate(0, -0.012, 0), ix = u.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; u.computeVertexNormals(); k.add('sheet', g, col); k.add('sheet', u, '#6b6459'); }
  // the tin board on two posts beside the pole: blue over orange, with bars where words were and plain figures. No name
  { at(END.board, look(END.board)); for (const x of [-0.9, 0.9]) k.tube('steel', [[x, -0.2, 0], [x, 3.35, 0]], 0.03, '#5b5a55', 6); k.box('paint', -1.0, 2.05, 0.03, 2.0, 0.64, 0.03, '#d65a33'); k.box('paint', -1.0, 2.69, 0.03, 2.0, 0.62, 0.03, '#2b2f6b');
    if (!lean) { for (let i = 0; i < 4; i++) k.box('cloth', 0.02 + i * 0.22, 2.1, 0.06, 0.16, 0.42 + 0.05 * (i % 2), 0.005, ['#e8d9c8', '#f0e2d0', '#d9b79c', '#efe7dc'][i]); for (const [x, y, w] of [[-0.85, 3.12, 0.7], [-0.7, 2.98, 0.85], [-0.55, 2.84, 0.5]]) k.box('paint', x, y, 0.06, w, 0.045, 0.005, '#cdd3ea'); for (let i = 0; i < 3; i++) k.box('paint', -0.85 + i * 0.17, 2.3, 0.06, 0.1, 0.1, 0.005, '#f3ece2', [0, 0, 0.785]); } }
  // a platform of red blocks with a kerb, by the water
  { const P = END.platform, y = Math.max(...P.map((p) => height(...p))) + 0.1; k.frame(); const g = new THREE.ShapeGeometry(new THREE.Shape(P.map(([e, n]) => new THREE.Vector2(e, n)))).rotateX(-Math.PI / 2).translate(0, y, 0); k.add('laterite', g, '#b8705a');
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); k.frame(a[0], y, a[1], Math.atan2(b[1] - a[1], b[0] - a[0])); k.box('plaster', -0.06, -0.7, -0.06, l + 0.12, 0.73, 0.14, '#8e4a38'); } }
  for (const [p, h] of END.bamboo) { at(p, 0); const a = rr(-0.12, 0.12), b = rr(-0.12, 0.12); k.tube('ribs', [[0, -0.2, 0], [a / 2, h / 2, b / 2], [a, h, b]], 0.052, '#8a7350', 7, 0.036); if (!lean) for (let y = 0.4; y < h; y += 0.42) k.add('ribs', new THREE.TorusGeometry(0.049 - 0.003 * y, 0.006, 4, 8).rotateX(Math.PI / 2).translate(a * y / h, y, b * y / h), '#6f5a3c'); }
  // the notice of the monument on two posts, seen from behind in the picture of 2016: what it says is not to be seen, so it stays blank
  { at(END.notice, END.noticeYaw); for (const x of [-0.85, 0.85]) k.box('ribs', x - 0.04, -0.3, -0.04, 0.08, 2.35, 0.08, '#8e8a80'); k.box('paint', -0.95, 0.85, -0.02, 1.9, 1.15, 0.035, '#87847b'); k.box('paint', -0.95, 0.85, 0.02, 1.9, 1.15, 0.01, '#3f5a86'); k.box('paint', -0.88, 0.92, 0.031, 1.76, 1.01, 0.003, '#40608f'); }
  k.frame();
}

/** Parked vehicles, as many and as they stood in May 2025. Nobody sits in them. */
export function parked(scene, height) {
  HULL.blank = true;
  for (const [kind, p, heading, o] of END.vehicles) { const g = make(kind, { ...o, crew: false }), [e, n] = p; g.position.set(e, height(e, n), -n); g.rotation.set(0, -heading * Math.PI / 180, kind === 'bike' || kind === 'scooter' ? 0.13 : 0, 'YXZ'); g.traverse((m) => { if (m.isMesh) place(m, 'street', { cast: m.castShadow }); }); scene.add(g); }
}
