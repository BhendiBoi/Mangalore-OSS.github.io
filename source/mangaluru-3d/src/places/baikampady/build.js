// NH 66 at Baikampady, market yard: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { barrier, guard, hall, piles, pots, stalls, temple, trade, words as boards } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { rr, pick, setSeed } from '../../surfaces.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  bkmotor1: words('bkmotor.motors', { en: 'MOTORS' }),
};

/** Gate of the market yard: a wide flat roof with green edges on white pillars, a gable with tiles at each end, a small tower with a gable over the room of the watchman. */
function gatehouse(k, S, b, h) {
  const L = on(k, b.p[0], b.p[1], h), W = '#d9d6ca', G = '#5fb09a', T = '#a5664a';
  for (const x of [2.4, 6, L - 8, L - 3]) for (const z of [-1, -5.6]) k.box('plaster', x, -0.3, z, 0.8, 5.9, 0.8, W);
  k.box('plaster', 0, 5.5, -7, L, 0.35, 7.4, W); k.box('paint', -0.1, 5.85, -7.1, L + 0.2, 0.25, 7.6, G);
  for (const [a, w] of [[2, 10], [L - 11, 9.6]]) { for (const [p, q, u, v] of [[a, 6.1, a + w / 2, 9.4], [a + w / 2, 9.4, a + w, 6.1]]) { k.tube('paint', [[p, q, 0.3], [u, v, 0.3]], 0.2, G, 4); for (let i = 0; i < 16; i++) { const s = (i + 0.5) / 16; k.box('tile', p + (u - p) * s - w / 64, q + (v - q) * s - 0.2, -7, w / 32 + 0.01, 0.3, 7.2, T); } } k.tube('plaster', [[a + 1.4, 6.1, 0.2], [a + w / 2, 8, 0.2], [a + w - 1.4, 6.1, 0.2]], 0.16, W, 4); }
  const x = L * 0.46; k.box('plaster', x, 0, -5, 5.6, 5.6, 4.6, W); k.box('dark', x + 1.2, 1.2, -0.38, 3.2, 1.2, 0.04, '#3a3a38'); k.box('paint', x - 0.1, 3, -0.36, 5.8, 1.9, 0.05, '#cfd2cc'); k.box('plaster', x, 6.1, -5, 0.5, 3, 4.4, '#b5ac9a'); k.box('plaster', x + 5.1, 6.1, -5, 0.5, 3, 4.4, '#b5ac9a'); k.box('paint', x - 0.2, 8.9, -5.2, 6, 0.3, 4.9, G); for (let i = 0; i < 6; i++) k.box('tile', x + i * 0.48, 9.2 + i * 0.32, -5.1, 5.6 - i * 0.96, 0.34, 4.7, i % 2 ? T : '#b5745a');
  boards(k, S, [[x + 0.8, 5.05, 4, 0.7, 'A. P. M. C.', '#d9d6ca', '#3f8a7a', -0.2], [x + 0.3, 6.2, 5, 0.6, 'MARKET YARD', '#c9c2b0', '#5a6a5e', -0.3]]);
  for (let i = 0; i < 12; i++) k.box('metal', L - 7 + i * 0.32, 0, -3, 0.05, 1.8, 0.05, '#5a5f63'); k.box('metal', L - 7, 1.75, -3, 3.8, 0.06, 0.06, '#5a5f63');
}
/** One part of the market building: open galleries with bands of green between cream walls, blue and white panels under the roof; the towers end in a gable. */
function market(k, S, b, h, floors, n) {
  setSeed(9300 + n); const L = on(k, b.p[0], b.p[1], h), d = Math.hypot(b.p[2][0] - b.p[1][0], b.p[2][1] - b.p[1][1]), C = '#d6cca8', G = '#5fb5a2', D = '#8d8672', tower = floors === 4, top = 4.2 + (floors - 1) * 3.8, m = Math.max(2, Math.round(L / 4.2));
  k.box('plaster', 0, -0.4, -d, L, top + 0.4, d - 2, C); for (let i = 0; i <= m; i++) k.box('plaster', i * (L - 0.5) / m, 0, -0.5, 0.5, top, 0.5, C);
  for (let f = 0; f <= floors; f++) { const y = f ? 4.2 + (f - 1) * 3.8 : 0; k.box('plaster', -0.2, y - 0.2, -d, L + 0.4, 0.3, d + 0.3, D); if (f) k.box('paint', -0.3, y - 0.75, 0.05, L + 0.6, 0.75, 0.3, G); if (f && f < floors) k.box('plaster', 0, y, -0.25, L, 0.95, 0.15, f % 2 ? C : '#cfc49c'); if (f < floors) for (let i = 0; i < m; i++) { k.box('dark', i * L / m + 0.8, y + (f ? 1 : 0.2), -1.96, L / m - 1.4, f ? 1.7 : 2.7, 0.05, f ? '#3f423e' : pick(['#5a6a72', '#4a4440', '#6d655a'])); } for (let i = 0; i < L * 0.7; i++) k.box('conc', rr(0, L - 0.3), y + rr(0.2, 0.7), 0.36, rr(0.1, 0.5), rr(0.1, 0.35), 0.01, '#7d7a68'); }
  for (let i = 0; i < L / 1.3; i++) { const x = i * 1.3, w = Math.min(1.3, L - x), c = i % 2 ? '#3f74ad' : '#dcdcd6'; k.box('paint', x, top + 0.1, -0.1, w, tower ? 2.2 : 1.7, 0.1, c); k.box('paint', x, top + 0.1, -d, w, tower ? 2.2 : 1.7, 0.1, c); } for (const x of [0, L - 0.1]) for (let z = -d; z < -0.2; z += 1.3) k.box('paint', x, top + 0.1, z, 0.1, tower ? 2.2 : 1.7, Math.min(1.3, -z), Math.round((z + d) / 1.3) % 2 ? '#3f74ad' : '#dcdcd6');
  const y = top + (tower ? 2.3 : 1.8); k.box('sheet', -0.6, y, -d - 0.6, L + 1.2, 0.12, d + 1.3, '#5a4f48'); if (tower) { for (let i = 0; i < 6; i++) k.box('plaster', L * 0.2 + i * L * 0.05, top - 0.2 + i * 0.36, 0.02, L * 0.6 - i * L * 0.1, 0.37, 0.2, i === 5 ? G : '#d9d2b4'); k.box('sheet', L * 0.2, y + 0.1, -d * 0.7, L * 0.6, 0.5, d * 0.5, '#4f4640'); }
  if (n === 2) boards(k, S, [[1.5, top - 0.7, L - 3, 0.7, 'A. P. M. C.', '#5fb5a2', '#2a3a44', 0.42], [0.6, 7.2, L - 1.2, 1.5, 'BANK', '#d9d2a0', '#7a5a2a', 0.42], [0.3, 4.3, 5, 1, 'CREDIT SOCIETY', '#6a6ab0', '#f2f0e6', 0.42], [6, 4.3, 5.4, 1, 'OFFICE', '#dfe0e6', '#2b4a9a', 0.42]]); if (n === 5) boards(k, S, [[8, 7.4, 13, 1, 'FARMERS', '#2f5fa8', '#f2f0e6', 0.42], [8, 3.2, 6, 0.9, 'BANK', '#3a5a8a', '#f2f0e6', 0.42]]);
}

export function bkgate(k, S, b, h) { void b; void h; gatehouse(k, S, b, h); }
export function bktower1(k, S, b, h) { void b; void h; market(k, S, b, h, 4, 1); }
export function bktower2(k, S, b, h) { void b; void h; market(k, S, b, h, 4, 2); }
export function bktower3(k, S, b, h) { void b; void h; market(k, S, b, h, 4, 3); }
export function bkwing1(k, S, b, h) { void b; void h; market(k, S, b, h, 3, 4); }
export function bkwing2(k, S, b, h) { void b; void h; market(k, S, b, h, 3, 5); }
export function bkauto(k, S, b, h) { hall(k, b, h, {'seed': 9201, 'eave': 2.3, 'top': 2.8, 'roof': ['#7a6a62', '#86766c'], 'post': '#5a5f63'}); boards(k, S, [[0, 2.3, 12.6, 0.7, 'ಆಟೋ ರಿಕ್ಷಾ ನಿಲ್ದಾಣ', '#2b2f6a', '#f2f0e6', 0.9]]); }
export function bkbus(k, S, b, h) { hall(k, b, h, {'seed': 9202, 'eave': 2.6, 'top': 3.2, 'roof': ['#9a4a3e', '#a55244', '#8f4438'], 'post': '#c9c6bc'}); boards(k, S, [[0.4, 2.35, 9, 0.7, 'ಬಸ್ ನಿಲ್ದಾಣ', '#d9d6e0', '#4a3a7a', 0.9], [11, 2.4, 6, 0.55, 'BUS STOP', '#e6e4da', '#3a4a8a', 0.9]]); }
export function bktarpa(k, S, b, h) { void S; hall(k, b, h, {'seed': 9203, 'eave': 2, 'top': 2.7, 'roof': ['#3a4f8a', '#445a96', '#35487e'], 'post': '#6a5a48'}); }
export function bktarpb(k, S, b, h) { void S; hall(k, b, h, {'seed': 9204, 'eave': 2, 'top': 2.6, 'roof': ['#3a4f8a', '#445a96', '#8f8d86'], 'post': '#6a5a48'}); }
export function bksheds(k, S, b, h) { void S; hall(k, b, h, {'seed': 9208, 'eave': 2.8, 'top': 3.8, 'roof': ['#8a6a58', '#7d5f50', '#96755f'], 'post': '#7a6a5a', 'slabs': 10});  barrier(k, [[1404.6, 11.8], [1413, 20.6]], {'h': 1.05}); barrier(k, [[1413, 20.6], [1447, 21.6]], {'h': 1.05}); barrier(k, [[1447, 21.6], [1457.4, 28.6]], {'h': 1.05}); barrier(k, [[1457.4, 28.6], [1465, 50]], {'h': 1.05}); barrier(k, [[1465, 50], [1465.4, 62]], {'h': 1.05}); barrier(k, [[1484.6, 12], [1484.4, 34], [1483, 62]], {'h': 0.4}); guard(k, [[1398, -10.9], [1500, -10.9]]); }
export function bkmotor(k, S, b, h) { trade(k, S, b, h, {'seed': 9205, 'eave': 4.4, 'top': 6, 'roof': ['#8a4a3e', '#96544a'], 'post': '#5a5f63', 'slabs': 0, 'front': {'h0': 4, 'bh': 1.3, 't': NAMES.bkmotor1.en, 'bg': '#8a7a68', 'fg': '#f2f0e6', 'col': '#6a625a', 'w': 0.3}}); }
export function bkarch(k, S, b, h) { temple(k, S, b, h, {'top': 5.4, 'c': '#dcb88a', 'g': '#b5563c', 'w': 1.4}); }
export function bkmarb(k, S, b, h) { trade(k, S, b, h, {'seed': 9206, 'eave': 3.8, 'top': 4.8, 'roof': ['#6d6a64', '#77746e', '#625f5a'], 'post': '#5a5f63', 'slabs': 24, 'front': {'h0': 3.4, 'bh': 1.2, 't': 'MARBLE AND GRANITE', 'bg': '#d9d6cc', 'fg': '#8a2a2a', 'col': '#8a867c', 'w': 0.3}});  pots(k, [[1045.4, -15.4], [1046.9, -15.4, 1.2], [1048.4, -15.6, 1.6], [1050, -15.6], [1051.6, -15.8, 1.7], [1053.2, -15.8, 1.2], [1055, -16], [1057, -16, 1.5]]); }
export function bkshel(k, S, b, h) { hall(k, b, h, {'seed': 9207, 'eave': 2.4, 'top': 2.8, 'roof': ['#7a5a4c', '#86645a'], 'post': '#5a4a42'});  stalls(k, S, [[1351.4, 13.6, 90, 5.4, '#6a5038', 'FRUIT', '#3a5a9a', '#f2e6c0'], [1338.4, 14.4, 92, 3, '#3a7a80', 'FLOWERS', '#2f5a8a', '#f2f0e6'], [1281.4, 14.2, 90, 2.6, '#b5342a', 'ICE CREAM', '#d9b23a', '#8a2a2a'], [1299.6, 15.6, 90, 3.4, '#4a5a7a', 'TEA', '#3a4a6a', '#f2f0e6'], [1101, 14.2, 92, 2.4, '#8a5a3c', 'SNACKS', '#8a2a2a', '#e6c86a']]); piles(k, [[1176.4, 14, 88, 1.4, 1.1]], ['#c9c6bc', '#b5b2a6']); }
