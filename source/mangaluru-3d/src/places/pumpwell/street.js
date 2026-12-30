// NH 66 at Pumpwell: what a map file has no field for yet: the land, the ground under the ramps, marks on the road, weeds, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json (April to June 2025, looked at 2026-12-29). Placed by eye in s and r of line.js: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. Boards carry general words, not the names that stand there.
import { put } from '../anegundi1/street.js';
import RECORDS from '../../data/street/pumpwell.json' with { type: 'json' };
import { place, ahead } from './line.js';
import { LAND, under } from './land.js';
import { tools, finish } from './dress.js';

const EARTH = '126,106,88', DUST = '142,128,112', GRASS = '96,106,60', DIRT = '96,86,76';
const { L, car, board, line, dashes, silt, joints } = tools({ place, ahead });

const marks = [
  ...[[45, 150], [766, 857]].flatMap(([a, b]) => [line(-1.5, a, b), line(1.5, a, b), line(-8.4, a, b), line(8.4, a, b), ...dashes(-4.9, a, b), ...dashes(4.9, a, b), silt(-8.9, a, b, 0.6, DUST), silt(8.9, a, b, 0.6, DUST)]),
  silt(-19.2, 46, 414, 1.5, EARTH), silt(-19.3, 516, 848, 1.8, EARTH), silt(-11.7, 46, 414, 0.7, DUST), silt(-11.7, 516, 760, 0.7, DUST),
  silt(15.7, 46, 414, 1.2, EARTH), silt(16.1, 516, 848, 1.2, EARTH), silt(10.9, 160, 414, 0.5, DUST), silt(11, 516, 760, 0.5, DUST),
  silt(-10.6, 46, 150, 1.6, GRASS), silt(-10.4, 768, 856, 1.8, GRASS), silt(10.2, 768, 856, 1.6, GRASS), silt(9.8, 46, 140, 0.8, GRASS),
  /* white lines at the edges of the eastern service road */ line(10.9, 50, 398), line(15.5, 50, 398), line(10.9, 526, 850), line(15.7, 750, 850),
  ['stain', L(-15.6, 440, 480), { w: 1.6 }], ['stain', L(13, 440, 478), { w: 1.4 }], silt(-22, 424, 500, 3, DIRT), silt(18.8, 430, 500, 1.6, DIRT),
  ['crack', [place(452, -18), place(461, -16.4), place(470, -17.6)], { w: 0.06 }], ['crack', [place(456, 14), place(464, 15.8), place(475, 14.8)], { w: 0.06 }],
  ['patch', [place(330, -14), place(337, -14), place(336.6, -12.4), place(330.4, -12.2)], { c: 'rgba(58,58,60,.6)' }], ['patch', [place(612, -17.4), place(622, -17), place(621.6, -14.6), place(612.4, -15)], { c: 'rgba(58,58,60,.55)' }],
];
const PARKED = [446, -43];
const vehicles = [
  ...Array.from({ length: 9 }, (_, i) => [i % 3 ? 'scooter' : 'bike', PARKED[0] + i * 0.25, PARKED[1] - i * 1.15, 165 + (i * 7) % 11, i % 5]),
  ['auto', 414, -21.6, 182, 0], ['auto', 417, -21.8, 178, 1], ['auto', 420, -22, 184, 2], ['auto', 423.4, -22.6, 172, 3], ['auto', 446, -25.4, 120, 1], ['auto', 449, -27.6, 118, 0], ['bus', 497, -25.2, 205, '#2f6fb0'], ['ace', 428, -26, 175, '#d08a2c'],
  ['auto', 505, 21.4, 0, 0], ['auto', 509, 21.2, 2, 2], ['hatch', 498, 25.4, -70, '#8d9092'], ['suv', 508, 25, 96, '#e6e6e2'], ['auto', 446, 21.6, 100, 1],
  ['hatch', 283, -22, 90, '#e2e2de'], ['sedan', 288, -22, 92, '#3a3d42'], ['scooter', 296, -21.4, 80, 1], ['bike', 297.4, -21.4, 84, 0], ['hatch', 312, -21.8, 90, '#8a2f2a'], ['suv', 318, -21.8, 91, '#e6e6e2'], ['scooter', 327, -21.6, 85, 2], ['scooter', 328.2, -21.6, 88, 3], ['sedan', 341, -21.7, 90, '#9da2a6'],
  ['hatch', 556, -21.3, 178, '#e2e2de'], ['bike', 562, -21, 100, 1], ['scooter', 563.4, -21, 98, 0], ['scooter', 564.8, -21, 95, 2], ['suv', 574, -21.4, 182, '#5a5f66'], ['hatch', 660, -23.4, 90, '#e2e2de'], ['sedan', 666, -23.6, 90, '#7f858a'], ['suv', 672, -23.6, 88, '#22262c'], ['bus', 736, -23, 180, '#c23a30'], ['van', 752, -22, 176, '#2f5fa8'], ['hatch', 760, -22, 95, '#e6e6e2'], ['van', 767, -22.2, 92, '#e2dfd2'], ['suv', 790, -22, 90, '#e2e2de'], ['hatch', 797, -22, 92, '#8a2f2a'],
  ['truck', 176, 21, 5, '#b5702c'], ['suv', 222, 22.4, 92, '#3a4a3a'], ['suv', 226, 22.4, 88, '#6d5a3a'], ['hatch', 262, 21.4, 90, '#e2e2de'], ['auto', 274, 19, 2, 1], ['hatch', 300, 21, 90, '#9da2a6'], ['scooter', 305, 20, 85, 3], ['sedan', 384, 36, 90, '#e6e6e2'], ['hatch', 389, 36, 92, '#3c4a63'], ['suv', 394, 36, 88, '#8d9092'], ['hatch', 408, 36, 90, '#a5302a'],
  ['bike', 578, 18.6, 80, 1], ['bike', 579.2, 18.6, 82, 2], ['scooter', 580.4, 18.6, 85, 0], ['bike', 588, 18.7, 78, 4], ['auto', 597, 18.8, 4, 2], ['auto', 632, 18.9, 0, 0], ['auto', 636, 18.9, 3, 3], ['truck', 676, 20, 0, '#8a4a3a'], ['bike', 685, 19, 88, 0],
];
const boards = [
  [536, 546, 23.6, 2, 7, 'YOUR AD HERE', '#2f5fa8', '#f2f0e6'], [632, 645, -27.6, 3.4, 5, 'YOUR AD HERE', '#2f8a86', '#f2f0e6'],
  [232, 239, -26.4, 4.4, 4, 'YOUR AD HERE', '#6a4a8a', '#f0c88a'], [240, 246, -31, 4, 4, 'YOUR AD HERE', '#e2dfd2', '#3a6a94'], [66, 71, -25.4, 1.2, 1.8, 'CAR A/C', '#c23a30', '#f2f0e6'], [128, 132, -23.4, 1.6, 1.3, 'NURSERY', '#2f7a4a', '#f2f0e6'], [51, 52.6, 18.4, 1.5, 0.7, 'WEIGHBRIDGE', '#2f5fa8', '#f2f0e6'], [173, 175.4, 19.4, 1.3, 1.2, 'ROOMS', '#e6e6e2', '#3a5a8a'],
];
const lies = { 'pumpwell-1': [1.4, 1, 6], 'pumpwell-2': [2, 1.6, 8], 'pumpwell-west1': [14, 2, 30], 'pumpwell-west3': [12, 2, 30], 'pumpwell-east1': [12, 1, 30], 'pumpwell-east3': [14, 1.2, 30] };

/** Grass, weeds and leaves on the ground between the houses: [s from, to, r from, to]. */
const TURF = [[46, 146, -36, -66], [128, 160, -26, -70], [181, 246, -26, -72], [352, 416, -23, -60], [614, 662, -33, -62], [44, 146, 18.5, 60], [150, 183, 18.5, 58], [198, 250, 46, 70], [276, 311, 45, 75], [312, 338, 34.5, 110], [344.6, 372, 19.5, 110], [578, 700, 34, 95], [780, 852, 19, 62]];
export const withStreet = (P) => {
  for (const l of P.lamps) if (l.on) l.drawn = true; /* flyover.js draws them on the parapet */
  P.lands = [LAND]; for (const R of P.roads) { const q = lies[R.id]; if (q) Object.assign(R, { flatL: q[0], flatR: q[1], blend: q[2] }); else if (!R.level) Object.assign(R, { flatL: 16, flatR: 16, blend: 30 }); for (const f of [R.foot.l, R.foot.r]) if (f) Object.assign(f, { painted: R.id !== 'pumpwell-east3' /* bare kerb there */, tint: '#8a7a72' }); if (R.median) Object.assign(R.median, { turf: true }); }
  P.turf = TURF.map(([a, b, c, d]) => [...L(c, a, b, 20), ...L(d, b, a, 20)]); for (const R of P.roads) R.grey = 0.45;
  const foot = (id, end) => { const p = P.roads.find((R) => R.id === id).pts; return p.at(end)[2]; };
  put(P, { seed: 6620, records: RECORDS, own: (t) => /^Pier of the flyover|^Circle:|^White sheets, corrugated|^Wall of the campus/.test(t), marks, standing: vehicles.map(car), boards: boards.map(board),
    pads: [/* beside the end of the ramp the ground stays as high as the road */ ...[[146, 150.4, 'pumpwell-1', -1], [765.6, 770, 'pumpwell-2', 0]].flatMap(([a, b, id, end]) => [[-10.1, -9.22], [9.22, 10.1]].map(([p, q]) => ({ p: [place(a, p), place(b, p), place(b, q), place(a, q)], h: foot(id, end) }))), ...under(150.4, 420.3, foot('pumpwell-1', -1), 1), ...under(765.6, 498.7, foot('pumpwell-2', 0), -1)],
    green: [
      [L(-10.6, 48, 150), 1.6, 2.2, 0.4], [L(-10.5, 770, 856), 1.6, 2.4, 0.42], [L(10.2, 770, 856), 1.2, 2, 0.4], [L(9.7, 48, 146), 0.7, 1.4, 0.34],
      [L(-21, 48, 126), 2, 0.8, 0.5], [L(-44, 46, 128), 12, 1.1, 1.7, ['broad', 'fine', 'banana']], [L(-62, 46, 160), 10, 0.8, 2, ['broad', 'fine']], [L(-46, 356, 416), 14, 0.7, 1.4, ['broad', 'fine']], [L(-26.4, 184, 244), 1.6, 0.9, 0.7, ['fine', 'broad']], [L(-62, 556, 612), 10, 0.7, 1.8, ['broad', 'fine']], [L(-50, 616, 660), 14, 0.6, 1.5, ['broad', 'fine']], [L(-22, 366, 414), 3, 1.6, 0.6, ['broad', 'fine', 'vine']], [L(-25, 366, 414), 5, 1.2, 0.8, ['broad', 'fine', 'banana']], [L(-28, 497, 507), 6, 2, 0.9, ['broad', 'banana', 'fine']], [L(-22.6, 176, 238), 0.7, 1.5, 0.6, ['fine', 'flower']],
      [L(19.5, 46, 140), 3, 1.2, 0.6, ['broad', 'fine', 'vine']], [L(26, 46, 176), 8, 0.9, 0.8, ['broad', 'fine', 'banana']], [L(20, 312, 366), 1.6, 1.8, 0.7, ['vine', 'broad']], [L(28, 312, 372), 9, 0.9, 0.7, ['broad', 'fine', 'banana']], [L(21, 780, 850), 3, 1, 0.5, ['fine', 'broad']], [L(24, 516, 566), 2, 0.8, 0.5], [L(40, 46, 140), 18, 0.8, 1.7, ['broad', 'fine', 'banana']], [L(48, 200, 306), 12, 0.6, 1.5, ['broad', 'banana', 'fine']], [L(54, 312, 368), 16, 0.6, 1.3, ['broad', 'fine', 'banana']], [L(44, 582, 700), 16, 0.7, 1.7, ['broad', 'fine']], [L(44, 784, 850), 14, 0.7, 1.4, ['broad', 'fine']],
      [[[2036, -784.4], [2024, -790], [2008, -795.6]], 2.4, 2, 1, ['broad', 'fine', 'flower']],
      /* the three planted islands in the east */ [[[2087, -725], [2093, -731]], 3.4, 2.6, 0.5, ['fine', 'broad', 'flower']], [[[2094, -727], [2106, -726.4]], 5, 3.4, 0.5, ['fine', 'flower', 'broad']], [[[2091, -701], [2107, -707]], 6, 2.8, 0.6, ['broad', 'fine', 'banana']], [[[2067, -685], [2081, -694]], 5, 2.8, 0.6, ['broad', 'fine', 'vine']],
    ] });
  finish(P);
  /* hedge of the divider before the northern foot; on the ramp flyover.js draws it */ for (let s = 45; s < 149; s += 0.8) { const [e, n] = place(s, ((s * 7) % 1 - 0.5) * 0.7); P.shrubs.push({ e, n, r: 0.55, kind: ['fine', 'flower', 'fine', 'broad'][Math.round(s) % 4], N: 16, tone: 1 }); }
  return P;
};
