// What place.json has no field for: painted lines, strips of paving at the kerbs, the posts of the walls, and vehicles that stood there. added.js puts it on top of the map file.
// Read from the Street View positions of May 2025 whose links stand in place.json: ESTIMATED, about half a metre near the road and 1 to 2 m further off.
import { run, at } from './line.js';
const WHITE = 'rgba(226,225,218,.82)', DUST = '150,126,98', paint = (pts, w = 0.12, a = 0.9) => ({ k: 'paint', pts, w, a, c: WHITE });
const dashes = (e0, e1, t, on, off) => { const r = []; for (let e = e0; e < e1; e += on + off) r.push(paint([at(e, t), at(e + on, t)])); return r; };
const marks = [
  // white lines 3.8 m from the middle, up to the mouth of the side road; a broken line in the middle from the end of the hotel on
  paint(run(-374, -262, -3.8)), paint(run(-374, -283.6, 3.8)), ...dashes(-343, -264, 0, 2, 2.6),
  { k: 'silt', pts: run(-372, -334, -5.8), w: 0.5, c: DUST }, { k: 'silt', pts: run(-306, -262, -5.7), w: 0.7, c: DUST }, { k: 'silt', pts: run(-372, -322, 5.8), w: 0.4, c: DUST }, { k: 'stain', pts: run(-330, -300, -1.8), w: 0.5 },
];
/** Vehicles as they stood when the pictures were taken: [kind, e, n, compass, extras]. The places where they park are on record; the single vehicles are only for the picture. */
const kerbside = (kind, e, t, turn, o) => { const [x, y] = at(e, t), [a, b] = [at(e - 2, t), at(e + 2, t)]; return [kind, x, y, Math.round((Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + turn + 360) % 360), ...(o ? [o] : [])]; };
/** Along the front of the shops, u metres from its east end, z metres before it. */
const front = (kind, u, z, deg, o) => [kind, +(-287 - 0.9799 * u + 0.1994 * z).toFixed(2), +(236.7 + 0.1994 * u + 0.9799 * z).toFixed(2), deg, ...(o ? [o] : [])];
const standing = [
  kerbside('hatch', -307, -4.95, 0, { color: '#5d6063' }), kerbside('hatch', -300.8, -4.95, 0, { color: '#2a2d30' }), kerbside('hatch', -294.6, -4.95, 0, { color: '#8e2b2a' }), kerbside('hatch', -281.6, -4.95, 180, { color: '#b9bec2' }), kerbside('hatch', -268.4, -4.95, 0, { color: '#4a4e52' }), kerbside('auto', -262, -5.1, 0),
  front('hatch', 0.7, 3.1, 172, { color: '#b9bec2' }), front('suv', 4, 3.7, 332, { color: '#eceded' }), front('sedan', 8.6, 4.1, 160, { color: '#63676b' }),
  ...[['bike', 13.2, 3], ['bike', 14.4, 6], ['scooter', 15.6, 2], ['bike', 17.6, 1], ['scooter', 18.8, 4], ['bike', 20, 9], ['scooter', 21.4, 5], ['scooter', 22.8, 3], ['bike', 24, 0], ['scooter', 25.4, 7]].map(([k, u, i], j) => front(k, u, 3.7 + (j % 3) * 0.25, 188 + (j * 7) % 19, { i })),
  ...[[-270.9, 229.4], [-271.3, 227.8], [-271.6, 226.2], [-272, 224.4], [-272.3, 222.8]].map(([e, n], i) => [i % 2 ? 'bike' : 'scooter', e, n, 262 + (i * 5) % 14, { i: i * 2 }]),
];
export function withStreet(p) {
  for (const w of p.walls) if (/Compound wall/.test(w.map.note || '')) w.piers = { step: 4, w: 0.34, up: 0.06, color: '#7c3a30' }; else if (/wall of the grove|turns into the side road/.test(w.map.note || '')) w.piers = { step: 4.2, w: 0.3, up: 0.05, color: '#a5523a' };
  p.zebras.push({ road: 'pvs-jail' /* mgroad.data.js */, s: 64.4, w: 3 }); // white bars before the gate of the college
  return Object.assign(p, { marks, standing, seed: 7500 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ });
}
