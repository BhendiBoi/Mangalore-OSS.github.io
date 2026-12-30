// The long screen under the roof of each boat, before the helm: on the left the way and how long it still takes, on the right a picture that changes. Boats like these partly pay for themselves with such pictures.
// Everything advertised here is IMAGINED: nothing that exists, no company, no person.
import * as THREE from 'three';
import { sign } from '../../textures.js';
import { WAY_POINTS, wayAt, ROUND, STOP } from './sail.js';

const KN = '"Noto Sans Kannada", "Kannada Sangam MN", "Nirmala UI", sans-serif', EN = 'Poppins, "Helvetica Neue", Arial, sans-serif', WARM = '#f6ead6', AMBER = '#f2a65a', NIGHT = '#0f2622';
/** Size, where on it the picture begins, and the middle of its face in the boat's axes. */
export const SCREEN = { w: 1.96, h: 0.4, split: 0.64, at: [0, 2.63, -6.93] };
/** Writes a line; a line longer than `most` is set smaller. */
const text = (c, s, x, y, font, color, align = 'left', most = 0) => { c.font = font; c.fillStyle = color; c.textAlign = align; const l = c.measureText(s).width; if (most && l > most) c.font = font.replace(/[\d.]+px/, (v) => `${parseFloat(v) * most / l}px`); c.fillText(s, x, y); };

// ---- the pictures that pay
const crown = (c, x, y, r) => { // the head-dress of a Yakshagana dancer, from circles and rays
  for (const [k, col] of [[1, '#c9912f'], [0.86, '#7c1f1d'], [0.72, '#e4b44a'], [0.5, '#1f4a3c'], [0.36, '#e4b44a']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r * k, Math.PI, 0); c.lineTo(x + r * k * 0.62, y + r * 0.42); c.lineTo(x - r * k * 0.62, y + r * 0.42); c.closePath(); c.fill(); } c.fillStyle = '#fff3d6'; for (let i = 0; i < 15; i++) { const a = Math.PI * (1 + (i + 0.5) / 15); c.beginPath(); c.arc(x + Math.cos(a) * r * 0.93, y + Math.sin(a) * r * 0.93, r * 0.035, 0, 7); c.fill(); }
  c.fillStyle = '#d98a55'; c.beginPath(); c.ellipse(x, y + r * 0.42, r * 0.25, r * 0.3, 0, 0, 7); c.fill(); c.fillStyle = '#7c1f1d'; c.fillRect(x - r * 0.26, y + r * 0.1, r * 0.52, r * 0.09); };
const coconut = (c, x, y, r) => { c.fillStyle = '#5f8f3e'; c.beginPath(); c.ellipse(x, y, r * 0.82, r, 0, 0, 7); c.fill(); c.fillStyle = '#87b257'; c.beginPath(); c.ellipse(x - r * 0.22, y - r * 0.1, r * 0.4, r * 0.75, 0.15, 0, 7); c.fill(); c.fillStyle = '#f7f1e2'; c.beginPath(); c.ellipse(x, y - r * 0.78, r * 0.42, r * 0.17, 0, 0, 7); c.fill(); c.strokeStyle = '#b5644a'; c.lineWidth = r * 0.09; c.beginPath(); c.moveTo(x + r * 0.05, y - r * 0.75); c.lineTo(x + r * 0.42, y - r * 1.5); c.stroke(); };
const ad = (c, x, w, h, [a, b, d], [ca, cb, cd]) => { const l = x + w * 0.38, m = w * 0.57; text(c, a, l, h * 0.34, `700 ${h * 0.21}px ${KN}`, ca, 'left', m); text(c, b, l, h * 0.58, `600 ${h * 0.12}px ${EN}`, cb, 'left', m); text(c, d, l, h * 0.76, `500 ${h * 0.1}px ${EN}`, cd, 'left', m); };
const ADS = [
  ['#dfe8cd', (c, x, w, h) => { coconut(c, x + w * 0.19, h * 0.58, h * 0.25); ad(c, x, w, h, ['ಎಳನೀರು', 'Fresh tender coconut', 'at the long table, all day'], ['#33562a', '#2b3d22', '#5c7048']); }],
  ['#4a1914', (c, x, w, h) => { crown(c, x + w * 0.19, h * 0.54, h * 0.32); ad(c, x, w, h, ['ಯಕ್ಷಗಾನ', 'Yakshagana', 'Saturday, 7 pm, roof garden'], ['#f0c25e', WARM, '#d9b48e']); }]];

/** Draws one screen. left: seconds to the berth, 0 while the boat lies there; s: metres sailed; n: which picture. */
function draw(c, W, H, { left, s, n }) {
  const A = W * SCREEN.split; c.textBaseline = 'middle'; c.fillStyle = NIGHT; c.fillRect(0, 0, W, H); const kn = (k) => `${H * k}px ${KN}`, en = (k) => `${H * k}px ${EN}`;
  text(c, 'ಮುಂದಿನ ನಿಲ್ದಾಣ', H * 0.16, H * 0.17, '600 ' + kn(0.1), '#9fc0ae'); text(c, 'Next stop', H * 1.02, H * 0.175, '500 ' + en(0.095), '#9fc0ae');
  text(c, 'ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ', H * 0.15, H * 0.44, '700 ' + kn(0.235), WARM); text(c, 'Sultan Bathery', H * 0.155, H * 0.76, '600 ' + en(0.2), AMBER);
  // the round on the river, north up
  const xs = WAY_POINTS.map((p) => p[0]), ys = WAY_POINTS.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min(H * 0.62 / (y1 - y0), H * 0.75 / (x1 - x0)), mx = A - H * 0.98, P = ([e, m]) => [mx + (e - (x0 + x1) / 2) * k, H * 0.5 - (m - (y0 + y1) / 2) * k];
  c.lineJoin = c.lineCap = 'round'; c.beginPath(); WAY_POINTS.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...P(p))); c.closePath(); c.strokeStyle = '#24524a'; c.lineWidth = H * 0.085; c.stroke(); c.strokeStyle = '#8fd0b8'; c.lineWidth = H * 0.018; c.stroke();
  const at = wayAt(s), [bx, by] = P([at.e, at.n]), [sx, sy] = P(WAY_POINTS[0]); c.fillStyle = AMBER; c.beginPath(); c.arc(sx, sy, H * 0.045, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(bx, by, H * 0.034, 0, 7); c.fill();
  const min = Math.ceil(left / 60); text(c, left > 0 ? String(min) : '0', A - H * 0.1, H * 0.43, '700 ' + en(0.3), WARM, 'right'); text(c, left > 0 ? 'min' : 'here', A - H * 0.1, H * 0.7, '500 ' + en(0.11), '#9fc0ae', 'right');
  const [ground, picture] = ADS[n % ADS.length]; c.fillStyle = ground; c.fillRect(A, 0, W - A, H); picture(c, A, W - A, H);
}
/** The lit face of a screen, for one boat. set(q) takes what sail.js says about the boat and draws anew when something on it has changed. */
export function buildScreen(lean) {
  const W = lean ? 640 : 1960, H = Math.round(W * SCREEN.h / SCREEN.w), tex = sign(W, H, () => {}), c = tex.image.getContext('2d'); tex.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.75, roughness: 0.25 }); m.userData = { layer: 'always', key: 'screen' }; const face = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.w, SCREEN.h), m); face.name = 'screen'; face.position.set(...SCREEN.at); let was = '';
  return { face, set(q, t) { const sail = q.T > STOP.go, left = sail ? ROUND - q.T : 0, n = Math.floor(t / 12), now = [Math.ceil(left / 60), Math.round(q.s / 25), n % ADS.length].join(); if (now === was) return; was = now; draw(c, W, H, { left, s: q.s, n }); tex.needsUpdate = true; } };
}
