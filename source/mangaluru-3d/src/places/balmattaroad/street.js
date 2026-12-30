// What place.json has no field for: stains, dust, and vehicles that stood there. added.js puts it on top of the map file. Read from Street View of May 2025: ESTIMATED, about half a metre near the road and 1 to 2 m further off.
import { MAIN } from './line.js';
const { at, run, way } = MAIN, DUST = '150,112,84', GREY = '150,140,124';
const marks = [
  { k: 'silt', pts: run(24, 56, -6.6), w: 1.6, c: '150,88,56' }, { k: 'silt', pts: run(2, 58, 6.2), w: 1.1, c: DUST }, { k: 'silt', pts: run(60, 134, -6.8), w: 0.9, c: GREY }, { k: 'silt', pts: run(60, 134, 6), w: 0.8, c: GREY }, { k: 'silt', pts: run(136, 240, -5.3), w: 0.6, c: GREY }, { k: 'silt', pts: run(196, 244, 5.4), w: 0.9, c: DUST }, { k: 'silt', pts: run(244, 306, -5.8), w: 0.5, c: GREY },
  ...[[4, 120, -2.2], [4, 120, 2], [130, 300, -2], [130, 300, 2.2]].map(([a, b, t]) => ({ k: 'stain', pts: run(a, b, t), w: 0.6 })), { k: 'crack', pts: [at(47, -5), at(48.6, -1), at(48, 4)] }, { k: 'crack', pts: [at(158, -4), at(159, 0), at(158.4, 4)] },
];
/** Vehicles as they stood: [kind, e, n, compass, extras]. */
const by = (kind, s, t, turn, o) => [kind, ...at(s, t), Math.round((way(s) + turn + 360) % 360), ...(o ? [o] : [])], W = ['#e6e6e2', '#a9acae', '#5a3f34', '#26304a', '#b3302c', '#33373a', '#8f8a80'];
const standing = [
  by('hatch', 9, 8, 2, { color: '#eceded' }), by('hatch', 18.6, 7.9, 0, { color: '#565b60' }), by('suv', 23.6, 7.8, 1, { color: '#e2e2de' }), by('hatch', 16, -7.4, 178, { color: '#1d1f22' }),
  by('sedan', 63, -9, 178, { color: '#eceded' }), by('auto', 58, -11, 96), by('hatch', 70, -13, 92, { color: '#e8e8e4' }), by('hatch', 73, -13.4, 88, { color: '#b3302c' }), by('suv', 95, -9.4, 90, { color: '#e2e2de' }), ...[79, 80.2, 81.6, 85, 86.2].map((s, i) => by(i % 2 ? 'scooter' : 'bike', s, -9.4, 90 + i * 3, { i })),
  ...[118, 121.6, 125.2, 131.4, 135, 138.6].map((s, i) => by(i === 1 ? 'suv' : i % 2 ? 'sedan' : 'hatch', s, -9.6, 90 + (i % 3) * 3 - 3, { color: W[i] })), by('sedan', 111, 8.4, 88, { color: '#e6e6e2' }), by('hatch', 114, 11.4, 86, { color: '#d9c9a4' }), by('sedan', 131, 7.6, 180, { color: '#17191b' }),
  by('suv', 156, 9.4, 92, { color: '#eceded' }), by('hatch', 162, 9.2, 88, { color: '#b3302c' }), ...[178, 185, 186.4].map((s, i) => by(i ? 'scooter' : 'bike', s, 9, 92, { i })), by('hatch', 171, -7.4, 2, { color: '#eceded' }), by('hatch', 158.4, -7.4, 0, { color: '#b3302c' }), ...[177.4, 179, 183, 184.4, 186, 187.4, 189].map((s, i) => by(i % 3 ? 'scooter' : 'bike', s, -7.4, 88 + (i * 5) % 11, { i })),
  ...[200, 201.4, 203, 204.6].map((s, i) => by('bike', s, -7.8, 90 + i * 2, { i })), by('suv', 211.6, -7.2, 0, { color: '#eceded' }), by('suv', 220, -7.2, 2, { color: '#e4e6e6' }), by('scooter', 217, -8.6, 90, { i: 2 }), by('scooter', 218.6, -11, 94, { i: 5 }), by('scooter', 230, -7.6, 88, { i: 1 }),
];
export function withStreet(p) { return Object.assign(p, { marks, standing, seed: 7700 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ }); }
