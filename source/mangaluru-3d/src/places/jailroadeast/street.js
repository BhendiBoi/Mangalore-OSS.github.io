// What place.json has no field for: painted lines, trodden earth and leaves on the ground, the chequered footpaths, slim upright trees by their own shape (drawn as mast trees; the species is not settled), vehicles that stood there. added.js puts it on top of the map file.
// Read from the Street View positions of May 2025 whose links stand in place.json, most of it from one position: ESTIMATED, about half a metre near the road and 1 to 2 m further off.
import { road, line, compass } from './line.js';
const WHITE = 'rgba(226,225,218,.82)', EARTH = 'rgba(126,98,74,.9)', BED = 'rgba(112,86,60,.92)', RED = 'rgba(142,78,64,.85)', MEND = 'rgba(70,66,60,.4)';
const dashes = (s0, s1, t, on = 2, off = 3) => { const r = []; for (let s = s0; s < s1 - on; s += on + off) r.push({ k: 'paint', pts: line(s, s + on, t, 1), w: 0.12, a: 0.85, c: WHITE }); return r; };
const patch = (c, ...pts) => ({ k: 'patch', pts, c }), silt = (s0, s1, t, w, c) => ({ k: 'silt', pts: line(s0, s1, t), w, c });
const marks = [
  // the shaded yard, dusty along the road, leaves under the trees
  patch(EARTH, [-65.6, 264.6], [-61, 262.2], [-52, 261.4], [-44, 259.2], [-34, 262], [-25, 262.4], [-28, 284.8], [-37, 285.4], [-45.4, 284.8], [-50.4, 281.2], [-54.8, 276.6], [-60.2, 271]), silt(26, 40, 7.4, 1.1, '150,118,88'), ...[[-62, 266], [-52, 270], [-44, 264], [-34, 270], [-47, 278]].map(([e, n]) => ({ k: 'silt', pts: [[e - 3, n - 1], [e, n + 0.6], [e + 3, n]], w: 1.2, c: '96,70,44' })),
  // beds: before the hall with the red roof, before the modern hall; red blocks on the forecourt of the cream house
  patch(BED, ...line(78, 109, -9.6), [-33.6, 344.3], [-46.2, 313.9]), patch(BED, [-12.8, 359], [-9.1, 367.8], [-5.5, 376.3], [-1.5, 385.8], [-4.8, 390.4], [-17.5, 360.3]), patch(RED, [-17.6, 392.4], [-4.8, 391.6], [-0.4, 392], [1, 398], [-17.8, 397.9]),
  // lines and mended spots, dust at both edges
  patch('rgba(38,38,39,.92)', ...line(151.4, 154.6, -6.4, 1), ...line(151.4, 154.6, 6.4, 1).reverse()), ...Array.from({ length: 12 }, (_, i) => ({ k: 'paint', pts: line(151.5, 154.5, -5.93 + i * 1.05 /* where the worn bars of the game lie: src/water.js */, 1), w: 0.6, a: 1, c: 'rgba(222,220,212,.95)' })), ...dashes(3, 30, 0), ...dashes(52, 150, -2.4), ...dashes(60, 150, 2.5), ...dashes(160, 204, -1.7), ...dashes(176, 204, 1.9), patch(MEND, ...line(20, 24, -3), ...line(20, 24, -1.6).reverse()), patch(MEND, ...line(134, 136.4, -4.4), ...line(134, 136.4, -3).reverse()), silt(2, 58, -6.4, 0.5, '132,112,86'), silt(76, 122, 6.8, 0.6, '132,112,86'), silt(126, 146, 6.3, 0.6, '132,112,86'), silt(160, 205, 5.4, 0.9, '150,126,98'),
];
/** Vehicles as they stood when the pictures were taken: [kind, e, n, compass, extras]. The places where they park are on record; the single vehicles are only for the picture. */
const at = (kind, s, t, turn, o) => [kind, ...road(s, t).map((v) => +v.toFixed(2)), Math.round((compass(s) + turn + 360) % 360), ...(o ? [o] : [])];
const standing = [
  at('hatch', 45, -5.6, 0, { color: '#e4e5e4' }), at('auto', 30, 9.4, 160), at('auto', 34, 9.2, 165), at('scooter', 41.5, 8.6, 95, { i: 3 }), at('bike', 43, 8.8, 88, { i: 4 }), ['auto', -61, 264.6, 80], ['scooter', -54.6, 263.4, 20, { i: 1 }], ['scooter', -52.8, 263.2, 14, { i: 6 }], ['auto', -48.6, 266.8, 250],
  ['auto', -74.5, 257.2, 255], at('hatch', 103, 5.9, 180, { color: '#8d9296' }), at('hatch', 162.6, -4.5, 0, { color: '#e4e5e4' }), ['hatch', -7, 394.7, 95, { color: '#dfe0e0' }],
  ['auto', 21.6, 404.6, 160], ['auto', 20.2, 408.6, 162], ['van', 29.6, 393.8, 100, { color: '#e8e9e8' }], ['hatch', 35.4, 387.4, 96, { color: '#a7352f' }], ['scooter', 24.6, 399, 70, { i: 2 }],
];
export function withStreet(p) {
  for (const R of p.roads) for (const f of [R.foot.l, R.foot.r]) if (f) f.look = 'chequer'; // red and grey blocks in turn
  for (const t of p.trees) if (/slim upright tree/i.test(t.map.note || '')) Object.assign(t, { plant: 'mast', H: 11.5 + (Math.round(Math.abs(t.e) * 10) % 5) * 0.6, W: 2.6 }); else if (/round chapel/.test(t.map.note || '')) Object.assign(t, { plant: 'mast', H: 11, W: 2 });
  for (const w of p.walls) if (/Old wall of grey plaster|The same wall along the road to the east/.test(w.map.note || '')) w.piers = { step: 3.2, w: 0.28, up: 0.05, color: '#6a675f' };
  return Object.assign(p, { marks, standing, seed: 7400 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ });
}
