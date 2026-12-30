// Kankanady Old Road at Pumpwell: what a map file has no field for: marks on the road, weeds, vehicles that stood there, boards. added.js puts it on top of place.json. The land under it comes from ../pumpwell/land.js.
// Read from the Street View positions whose links stand in place.json (May 2025, looked at 2026-12-29). Placed by eye in s and r of line.js: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. Boards carry general words, not the names that stand there.
import { put } from '../anegundi1/street.js';
import { tools, finish } from '../pumpwell/dress.js';
import RECORDS from '../../data/street/pumpwelloldroad.json' with { type: 'json' };
import { place, ahead } from './line.js';

const EARTH = '126,106,88', DUST = '142,128,112', GRASS = '96,106,60';
const { L, car, board, silt } = tools({ place, ahead });

const marks = [
  silt(-3, 0, 164, 1, EARTH), silt(3, 0, 164, 1, EARTH), silt(-3.6, 46, 112, 1, GRASS), silt(3.6, 62, 132, 1.2, GRASS), silt(3.8, 4, 40, 1.8, DUST),
  ['crack', [place(28, -1), place(35, 0.6), place(44, -0.4)], { w: 0.06 }], ['crack', [place(92, 1), place(99, 0.2), place(108, 1.2)], { w: 0.05 }], ['patch', [place(52, 0.4), place(58, 0.4), place(58, 2.2), place(52, 2.4)], { c: 'rgba(58,58,60,.6)' }], ['break', [place(70, 2.8), place(76, 2.6), place(81, 2.9)], { w: 0.4 }], ['stain', L(0, 108, 160), { w: 1.3 }],
];
const vehicles = [
  ['hatch', 7, 6.8, 178, '#e2e2de'], ['auto', 12, 7, 2, 1], ['bike', 17, 6.2, 82, 0], ['scooter', 26, -8.4, 85, 1], ['bike', 27.4, -8.4, 80, 2], ['suv', 34, -8.8, 90, '#e6e6e2'],
  ['hatch', 97, -5.4, 178, '#e6e6e2'], ['sedan', 106, -8.2, 90, '#8d9092'], ['hatch', 111, -8.2, 92, '#a5302a'], ['scooter', 117, -6.8, 82, 3], ['bike', 118.4, -6.8, 80, 1], ['bike', 119.8, -6.8, 86, 0], ['suv', 134, -8.6, 90, '#22262c'], ['hatch', 144, -9.4, 92, '#e2e2de'], ['sedan', 150, -9.8, 88, '#3c4a63'], ['scooter', 156, -8.4, 84, 2],
];
const boards = [[100, 102, -6, 1.5, 1.2, 'CAR WASH', '#2f5fa8', '#f2f0e6']];
const TURF = [[44, 78, -6, -26], [78, 98, -14, -30], [46, 66, 5, 8], [66, 134, 5, 40], [28, 44, 24, 44], [0, 12, 22, 40], [0, 18, -26, -44]];
const green = [
  [L(-4, 46, 98), 1.4, 2.6, 0.42], [L(4.2, 60, 134), 1.6, 2.8, 0.45], [L(-9, 46, 76), 6, 1, 1.2, ['broad', 'banana', 'fine']], [L(-22, 44, 96), 10, 0.7, 1.7, ['broad', 'fine', 'banana']],
  [L(7.4, 62, 78), 2, 1, 1.6, 'banana'], [L(9, 88, 118), 6, 1.2, 1.1, ['broad', 'fine', 'vine']], [L(20, 60, 132), 14, 0.7, 1.7, ['broad', 'banana', 'fine']], [L(5.4, 98, 114), 1.6, 1.8, 0.7, ['broad', 'fine']], [L(12, 0, 12), 4, 1, 1, ['broad', 'fine', 'flower']], [L(26, 2, 40), 8, 0.7, 1.4, ['broad', 'fine', 'banana']], [L(-30, 0, 40), 8, 0.7, 1.4, ['broad', 'fine']],
];
export const withStreet = (P) => {
  for (const R of P.roads) { Object.assign(R, { flatL: 7, flatR: 8, blend: 22, grey: 0.45 });  }
  P.turf = TURF.map(([a, b, c, d]) => [...L(c, a, b, 20), ...L(d, b, a, 20)]);
  put(P, { seed: 6730, records: RECORDS, marks, standing: vehicles.map(car), boards: boards.map(board), green });
  return finish(P);
};
