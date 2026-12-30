// Capitanio School Road at Pumpwell: what a map file has no field for: marks on the road, weeds, vehicles that stood there, boards. added.js puts it on top of place.json. The land under it comes from ../pumpwell/land.js.
// Read from the Street View positions whose links stand in place.json (June 2025, looked at 2026-12-29). Placed by eye in s and r of line.js: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. Boards carry general words, not the names that stand there.
import { put } from '../anegundi1/street.js';
import { tools, finish } from '../pumpwell/dress.js';
import RECORDS from '../../data/street/pumpwelleast.json' with { type: 'json' };
import { place, ahead } from './line.js';

const EARTH = '126,106,88', RED = '136,96,74';
const { L, car, board, silt, joints } = tools({ place, ahead });

const marks = [
  silt(-7.3, 0, 156, 1.6, RED), silt(7.3, 0, 156, 1.5, EARTH), silt(-1.4, 0, 156, 0.6, RED), silt(1.4, 0, 156, 0.6, RED), ...joints(1, 7.8, 2, 156), ...joints(-7.8, -1, 2, 156), ['joint', L(4.4, 2, 156), { w: 0.04 }], ['joint', L(-4.4, 2, 156), { w: 0.04 }],
  ['stain', L(5.8, 6, 60), { w: 1.4 }], ['stain', L(-5.8, 40, 100), { w: 1.4 }], ['crack', [place(68, 3), place(74, 4.6), place(83, 3.8)], { w: 0.05 }],
];
const vehicles = [
  ['bus', 8, -10.8, 2, '#c23a30'], ['auto', -4, -13, 6, 0], ['auto', -7.6, -13.6, 8, 2], ['auto', -11, -14.4, 10, 1], ['bike', 22, -11, 84, 0], ['scooter', 23.4, -11, 82, 1], ['bike', 24.8, -11, 86, 3], ['scooter', 28, -10.8, 80, 2], ['bike', 31, -10.6, 84, 4], ['ace', 36.6, -10.6, 2, '#e2dfd2'], ['hatch', 60, -9.6, 0, '#8d9092'], ['suv', 78, -9.8, 3, '#e6e6e2'], ['auto', 92, -9.6, 0, 3], ['scooter', 112, -9.4, 84, 1], ['bike', 113.4, -9.4, 80, 0], ['bike', 116, -9.4, 85, 2], ['hatch', 128, -9.6, 182, '#a5302a'],
  ['hatch', 14, 11.4, 90, '#e2e2de'], ['suv', 20, 11.6, 92, '#3a3d42'], ['scooter', 25.6, 11, 82, 0], ['bike', 27, 11, 84, 1], ['scooter', 38, 11, 80, 3], ['sedan', 56, 13.4, 92, '#9da2a6'], ['hatch', 64, 13.6, 88, '#e6e6e2'], ['suv', 70, 13.4, 90, '#5a5f66'], ['bike', 76, 12, 84, 2], ['scooter', 77.4, 12, 82, 0], ['auto', 96, 10.6, 182, 1], ['bike', 105, 11.6, 80, 1], ['scooter', 106.4, 11.6, 84, 2], ['van', 124, 11, 180, '#2f5fa8'], ['hatch', 138, 11, 178, '#e2e2de'],
];
const boards = [/* on the roof where people wait */ [24, 29.6, 15.2, 2.75, 1.9, 'EASY LOANS', '#e9e6dc', '#8a2f6a'], [50, 52, -9.4, 1.6, 1.3, 'CLASSES', '#d9b02c', '#26407a'], [83, 85, 10.4, 1.5, 1.4, 'CLINIC', '#2f8a86', '#f2f0e6']];
const TURF = [[-10, 14, -24, -46], [30, 44, 34, 54], [52, 86, -26, -44], [60, 80, 34, 52]];
const green = [
  [L(0, 30, 156), 0.8, 0.5, 0.26], [L(-30, -8, 14), 12, 0.9, 1.5, ['broad', 'fine', 'banana']], [L(-30, 52, 86), 12, 0.7, 1.5, ['broad', 'fine', 'banana']], [L(42, 26, 48), 12, 0.7, 1.4, ['broad', 'fine', 'banana']], [L(-9.4, 44, 54), 1, 1.2, 0.4],
];
export const withStreet = (P) => {
  for (const R of P.roads) { Object.assign(R, { flatL: 13, flatR: 13, blend: 24, grey: 0.45 }); if (R.median) R.median.turf = true; }
  P.turf = TURF.map(([a, b, c, d]) => [...L(c, a, b, 20), ...L(d, b, a, 20)]);
  put(P, { seed: 6750, records: RECORDS, marks, standing: vehicles.map(car), boards: boards.map(board), green });
  P.stands = [{ e: 2171.2, n: -691.6, yaw: 0.319, w: 5.2, d: 1.8, color: '#8a8d90' }]; /* roof where people wait, boards on it; recorded in STOPS of scripts/export-dataset.mjs */
  return finish(P);
};
