// What a map file has no field for yet: marks on the ground, vehicles that stood there, the fall of the land. added.js puts it on top of place.json.
// Read from the Street View positions of April and November 2025 whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. The line and the tools are those of ../hosabettu.
import { place, compass } from '../hosabettu/line.js';
import { EARTH, DUST, GREEN, DARK, RED, run, patch, long, paint, pieces, silt } from '../hosabettu/marks.js';
import { upTo } from '../sideroads/line.js';
import { way as fieldroad } from '../fieldroad/street.js';
import { way as beachroad } from '../beachroad/street.js';
const SAND = 'rgba(172,134,106,.85)', PALE = 'rgba(178,166,148,.8)', BLOCKS = 'rgba(146,128,116,.8)', CEMENT = 'rgba(178,172,160,.8)', TAR = 'rgba(96,94,92,.55)', LEAVES = 'rgba(128,104,76,.8)';
const marks = [
  // west: strip of grass, old road, earth, roads
  ...long(GREEN, 4358, 4466, -13, -10.2), patch(EARTH, [4465, -9.6], [4479, -9.6], [4479, -13.4], [4465, -13.4]), ...long(GREEN, 4479, 4660, -13, -10.2), ...long(DUST, 4660, 4689, -13, -10), patch(RED, [4357.6, -16.6], [4371, -16.6], [4371, -25], [4367, -32], [4370.4, -50], [4373, -74], [4365, -74], [4362.6, -50], [4359.6, -30]), ...long(GREEN, 4371, 4536, -30, -16.8), patch(EARTH, [4537, -16.8], [4544, -16.8], [4544, -23], [4546, -40], [4540, -40], [4537, -23]), ...long(GREEN, 4544, 4620, -24, -16.8), patch(EARTH, [4612, -17], [4628, -17], [4630, -28], [4612, -28]), ...long(GREEN, 4628, 4830, -30, -17.6), patch(RED, [4828.6, -17.6], [4835.4, -17.6], [4837, -34], [4838.4, -56], [4832, -76], [4825.6, -75], [4831.6, -56], [4830.4, -34]), ...long(GREEN, 4836, 4858, -40, -17.8),
  // east: strip of grass, service road, yards
  ...long(GREEN, 4358, 4680, 10.4, 12.8), ...long(TAR, 4358, 4858, 12.8, 17.6), ...long(GREEN, 4689, 4858, 11.6, 12.7), ...long(GREEN, 4358, 4397, 17.6, 30), patch(EARTH, [4397, 17.4], [4410, 17.4], [4408, 26], [4397, 26]), ...long(GREEN, 4410, 4816, 17.6, 32), patch(BLOCKS, [4816, 17.5], [4833, 17.5], [4833, 20.4], [4816, 20.6]), ...long(EARTH, 4833, 4858, 17.5, 20.4), ...long(DUST, 4808, 4858, 13, 17.6),
  // asphalt: darker mends, joints, cracks, dust along the edges
  ...[[4372, 2.2, 5.4, 9], [4408, -8.8, -5.8, 8], [4446, 5.4, 9.2, 9], [4484, -5.2, -2, 9], [4520, 6, 9.6, 12], [4557, -9, -5.6, 8], [4594, 2, 5, 9], [4631, -5, -1.8, 8], [4664, -8.2, -3.4, 12], [4686, -6.4, -2.6, 9], [4730, 2, 5.4, 9], [4772, -9, -5.4, 11], [4812, 5.4, 9.2, 8], [4842, -5.2, -2, 9]].map(([s, a, b, l]) => patch(DARK, [s, a], [s + l, a + 0.2], [s + l + 0.3, b], [s + 0.2, b - 0.2])), ...[[4390, -9.4, -1], [4458, 1, 10], [4531, -9.4, -1], [4606, 1, 10], [4694, -10.4, -1], [4762, 1, 10.4], [4824, -10.4, -1]].map(([s, a, b]) => ({ k: 'paint', pts: run([[s, a], [s + 0.12, (a + b) / 2], [s + 0.2, b]]), w: 0.1, a: 0.12 })),
  ...silt(4360, 4857, -1.1, 0.5, '132,104,78'), ...silt(4360, 4857, 1.1, 0.5, '124,104,84'), ...silt(4360, 4688, -9.6, 1.1, '168,142,112'), ...silt(4360, 4688, 10, 1, '158,130,102'), ...silt(4690, 4857, -10.6, 0.9, '150,122,96'), ...silt(4690, 4857, 10.6, 0.9, '150,122,96'), ...silt(4360, 4857, -16.8, 0.8, '162,128,98'), ...silt(4360, 4857, 12.9, 0.6, '150,122,94'),
  // lines: nearly gone in the south, clear from the bank on
  ...paint(pieces(4362, 4640, 3, 6), -5.2, 0.12, 0.16), ...paint(pieces(4362, 4640, 3, 6), 5.4, 0.12, 0.14), ...paint(pieces(4646, 4856, 3, 6), -5.2, 0.12, 0.62), ...paint(pieces(4646, 4856, 3, 6), 5.4, 0.12, 0.62), ...paint(pieces(4650, 4857, 10, 0), -9.4, 0.13, 0.6), ...paint(pieces(4650, 4857, 10, 0), 9.5, 0.13, 0.6), ...paint(pieces(4650, 4857, 10, 0), 1.35, 0.13, 0.66),
];
// [kind, s, t, turn from the direction of the road, extras]
const row = (s0, s1, t, n, turn, kinds, colors) => Array.from({ length: n }, (_, i) => [kinds[i % kinds.length], +(s0 + (s1 - s0) * i / Math.max(1, n - 1)).toFixed(2), t + (i % 3) * 0.12, turn + (i * 7) % 13 - 6, ...(i % 3 === 1 ? [{ color: colors[i % colors.length] }] : [])]);
const C = ['#a83a34', '#2f5f9e', '#33363a', '#d9d8d2'], W = '#e6e7e5', G = '#8f9698', K = '#26282a', B2 = ['scooter', 'bike'], standing = [
  // east
  ['bike', 4400.6, 20, 40, { color: K }], ['bike', 4402.8, 21.4, 60], ['bike', 4401.6, 23, 70, { color: '#a83a34' }], ['bike', 4405.4, 20.6, 50], ['scooter', 4826, 18.8, 70, { color: G }], ['scooter', 4822.4, 18.4, 60, { color: K }], ['bike', 4820.4, 18.2, 50, { color: K }], ['hatch', 4846.6, 17.2, 178, { color: '#b5242e' }], ['hatch', 4853, 17.2, 178, { color: W }], ['scooter', 4842.6, 18.4, 30, { color: '#a83a34' }],
].map(([k, s, t, turn, o]) => { const [e, n] = place(s, t); return [k, +e.toFixed(2), +n.toFixed(2), Math.round((compass(s) + turn + 720) % 360), ...(o ? [o] : [])]; });

export function withStreet(p) {
  for (const R of p.roads) Object.assign(R, /^nitkhostels-[1-3]$/.test(R.id) ? { flatL: 60, flatR: 60, blend: 60 } : /^nitkhostels-[45]$/.test(R.id) ? { flatL: 0, flatR: 0, blend: 0.4 } : /(service2|oldroad2)$/.test(R.id) ? { flatL: 60, flatR: 60, blend: 60 } : {}, R.median && { median: { ...R.median, own: true } }); /* the kerb of this divider is plain: street.models.js draws it; from 4,689 m on the carriageways lie on a bank: the land beside it takes the height of the roads below */
  const own = (w) => w.fence || [0.75, 1.75, 2.6].includes(w.map.height_m); p.drawnWalls = p.walls.filter(own); /* still records: scripts/export-dataset.mjs */ p.walls = p.walls.filter((w) => !own(w)); /* railings, fences of sheets, the walls of the bank, the campus wall and the closed gate: street.models.js */
  for (const w of p.walls) { const m = w.map.material; if (m === 'laterite') w.mat = 'plaster'; /* the picture of the blocks turns nearly black in the shade */ w.color = m === 'plaster' ? '#cfcac0' : m === 'laterite' ? '#7d5a4a' : w.color; }
  /* The survey of heights ends 800 m from the middle of the city; see ../honnakatte/street.js. Beside the road the ground takes its height (flatL, flatR), further out it lies in steps along the road, behind the houses and trees. */
  const L = p.roads.filter((R) => /(service|service2)$/.test(R.id)).flatMap((R) => R.pts);
  const rise = (s) => { const [e, n] = place(s, 0); let best = [1e9, 0]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], x = b[0] - a[0], y = b[1] - a[1], u = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (x * x + y * y || 1))), d = Math.hypot(a[0] + x * u - e, a[1] + y * u - n); if (d < best[0]) best = [d, a[2] + (b[2] - a[2]) * u]; } return best[1]; };
  const pads = [];
  for (let s = 4358; s < 4857.9;) { const q = Math.min(4858, s + 25); for (const [a, b] of [[-240, -62], [62, 240]]) pads.push({ p: [[s, a], [s, b], [q + 0.1, b], [q + 0.1, a]].map(([u, t]) => place(u, t)), h: rise((s + q) / 2) }); s = q; }
  return Object.assign(p, { marks: upTo(marks, [beachroad, fieldroad]), standing, pads, seed: 6609 /* parked vehicles: src/traffic.js */ });
}
