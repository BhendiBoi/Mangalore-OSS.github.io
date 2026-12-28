// What place.json has no field for: painted lines, dust and stains, and vehicles that stood there. added.js puts it on top of the map file.
// Read from the Street View positions of May 2025 whose links stand in place.json: ESTIMATED, about half a metre near the road and 1 to 2 m further off.
import { at, run, way } from './line.js';
const WHITE = 'rgba(226,225,218,.8)', DUST = '150,126,98', paint = (pts, w = 0.12, a = 0.85) => ({ k: 'paint', pts, w, a, c: WHITE });
const marks = [
  // edge of the driven part towards the parking strip; dust along the kerbs and beside the divider
  paint([[-1090, 1455], [-1080.6, 1453]], 0.4, 0.6), paint([[-1089.6, 1456.4], [-1080.2, 1454.4]], 0.4, 0.6),
  { k: 'silt', pts: run(2, 190, -10.4), w: 1.5, c: DUST }, { k: 'silt', pts: run(2, 192, -0.75), w: 0.5, c: DUST }, { k: 'silt', pts: run(2, 78, 6.6), w: 0.6, c: DUST }, { k: 'silt', pts: run(110, 192, 0.75), w: 0.5, c: DUST }, { k: 'silt', pts: run(110, 196, 8.4), w: 0.9, c: DUST },
  { k: 'stain', pts: run(20, 84, -5.4), w: 0.6 }, { k: 'stain', pts: run(112, 190, -5), w: 0.6 }, { k: 'stain', pts: run(112, 190, 4.6), w: 0.6 }, { k: 'crack', pts: [at(63, -8), at(64.4, -5.6), at(64, -2)] }, { k: 'crack', pts: [at(139, -9), at(140, -5), at(139.4, -1)] },
  // crossing before the circle, over the way towards it only: the bars are worn
  ...Array.from({ length: 11 }, (_, i) => paint([at(198.9, -11 + i), at(201.9, -11 + i)], 0.5, 0.62)),
  // black tar over the joints on the west side of the circle
  { k: 'stain', pts: [[-1104, 1402], [-1105.4, 1414], [-1104, 1424]], w: 1.2 }, { k: 'stain', pts: [[-1100, 1434], [-1094, 1442], [-1093, 1454]], w: 1.2 },
];
/** Vehicles as they stood when the pictures were taken: [kind, e, n, compass, extras]. */
const by = (kind, s, t, turn, o) => [kind, ...at(s, t), Math.round((way(s) + turn + 360) % 360), ...(o ? [o] : [])];
const standing = [
  ...Array.from({ length: 8 }, (_, i) => by(i % 3 === 1 ? 'scooter' : 'bike', 179.4 + i * 1.05, -10.1, 92 + (i * 7) % 15, { i })), by('auto', 166.4, -9.9, 172), by('auto', 189.6, -10.2, 4), by('scooter', 192, -10, 82, { i: 4 }), by('auto', 199.4, -14, 268), by('auto', 201.8, -14.2, 266),
  by('hatch', 116, 12.4, 268, { color: '#a9acae' }), by('hatch', 119, 12.4, 272, { color: '#8f9da8' }), by('scooter', 99.6, 11.2, 262, { i: 1 }), by('bike', 101, 11.4, 268, { i: 2 }), by('bike', 102.4, 11.2, 270, { i: 5 }),
  by('suv', 163.6, 18.4, 176, { color: '#7d8488' }), by('hatch', 156.6, 24.6, 88, { color: '#e6e6e2' }), by('hatch', 185.6, 11.4, 178, { color: '#eceded' }), by('sedan', 207.6, 13.6, 176, { color: '#26304a' }), by('bike', 199.6, 13.8, 268, { i: 3 }), by('bike', 200.8, 13.6, 272, { i: 6 }), by('scooter', 202, 13.8, 266, { i: 7 }),
  ['hatch', -1115.4, 1383, 356, { color: '#e2e2de' }], ['auto', -1118.6, 1442.4, 312],
];
export function withStreet(p) {
  p.areas.push({ p: [at(181, 10.4), at(181, 18), at(196, 18), at(196, 11.4)], surface: 'laterite' }); // bare red earth, dug up for a drain
  return Object.assign(p, { marks, standing, seed: 7600 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ });
}
