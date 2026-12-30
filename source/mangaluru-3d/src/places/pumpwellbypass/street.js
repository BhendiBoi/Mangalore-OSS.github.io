// Kankanady Bypass Road at Pumpwell: what a map file has no field for: marks on the road, weeds, vehicles that stood there, boards. added.js puts it on top of place.json. The land under it comes from ../pumpwell/land.js.
// Read from the Street View positions whose links stand in place.json (May 2025, looked at 2026-12-29). Placed by eye in s and r of line.js: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. Boards carry general words, not the names that stand there.
import { put } from '../anegundi1/street.js';
import { tools, finish } from '../pumpwell/dress.js';
import RECORDS from '../../data/street/pumpwellbypass.json' with { type: 'json' };
import { place, ahead } from './line.js';

const EARTH = '126,106,88', DUST = '142,128,112';
const { L, car, board, silt } = tools({ place, ahead });

const marks = [
  silt(-7.4, 0, 152, 1.4, EARTH), silt(6.9, 0, 152, 1.4, EARTH), silt(-1.2, 0, 152, 0.5, DUST), silt(1.2, 0, 152, 0.5, DUST),
  ['stain', L(-6, 20, 60), { w: 1.3 }], ['stain', L(5.6, 80, 140), { w: 1.4 }], ['crack', [place(34, -3), place(41, -4.4), place(49, -3.6)], { w: 0.05 }], ['patch', [place(96, 2.4), place(104, 2.4), place(104, 4.6), place(96, 4.4)], { c: 'rgba(58,58,60,.55)' }],
];
const vehicles = [
  ['suv', 38, 12.6, 88, '#e6e6e2'], ['hatch', 43, 12.8, 92, '#8d9092'], ['scooter', 55, 10.6, 78, 1], ['bike', 56.4, 10.6, 82, 0], ['scooter', 57.8, 10.7, 80, 2], ['bike', 60, 10.6, 84, 3], ['scooter', 61.4, 10.6, 86, 0], ['bike', 66, 10.8, 80, 1], ['bike', 97, 10.4, 82, 2], ['scooter', 98.4, 10.4, 80, 3], ['van', 112, 11, 178, '#e2dfd2'], ['auto', 127, 10.4, 182, 1], ['bike', 134, 10.8, 88, 4], ['suv', 143, 11, 3, '#22262c'],
  ['suv', 31, -13.6, 92, '#e6e6e2'], ['hatch', 37, -13.6, 88, '#a5302a'], ['sedan', 46, -13.8, 90, '#9da2a6'], ['bike', 52.6, -10.8, 80, 1], ['scooter', 54, -10.8, 84, 2], ['scooter', 92, -10.2, 84, 0], ['hatch', 104, -10.6, 2, '#e2e2de'], ['suv', 116, -10.6, 0, '#5a5f66'], ['auto', 14, -10, 4, 2],
];
/* wide dark hoarding at the junction; small frames in the divider, across the road */
const boards = [[5.6, 23, -21.4, 4.2, 6, 'YOUR AD HERE', '#26407a', '#f2f0e6']];
const FRAMES = [12, 34, 56, 77, 99, 120].flatMap((s, i) => { const [word, bg, fg] = [['SALE', '#c23a30', '#f2f0e6'], ['RENT', '#e6e2d4', '#2f5fa8'], ['SCHOOL', '#2f7a4a', '#f2f0e6']][i % 3], o = { y: 0.7, h: 1.4, art: 'word', word, bg, bg2: bg, fg, unlit: true }; return [{ a: place(s, 0.5), b: place(s, -0.5), ...o }, { a: place(s + 0.12, -0.5), b: place(s + 0.12, 0.5), ...o }]; });
const TURF = [[0, 26, -20, -46], [58, 88, -22, -60], [92, 128, -30, -60], [0, 40, 26, 50], [84, 120, 32, 50]];
const green = [
  [L(0, 2, 152), 0.9, 2.4, 0.34], [L(-15, 0, 24), 5, 1.4, 0.8, ['broad', 'fine', 'vine']], [L(-26, 0, 28), 10, 0.9, 1.4, ['broad', 'fine', 'banana']], [L(-30, 60, 90), 12, 0.9, 1.6, ['broad', 'banana', 'fine']], [L(-36, 92, 126), 10, 0.7, 1.6, ['broad', 'fine']], [L(-10.4, 122, 138), 1.6, 1.4, 0.5, ['fine', 'broad']],
  [L(34, 0, 40), 12, 0.8, 1.5, ['broad', 'fine', 'banana']], [L(16.6, 0, 8), 2, 1.4, 0.7, ['broad', 'fine']], [L(38, 84, 118), 10, 0.6, 1.4, ['broad', 'fine']],
];
export const withStreet = (P) => {
  for (const R of P.roads) { Object.assign(R, { flatL: 12, flatR: 13, blend: 24, grey: 0.45 }); if (R.median) R.median.turf = true; }
  P.turf = TURF.map(([a, b, c, d]) => [...L(c, a, b, 20), ...L(d, b, a, 20)]);
  put(P, { seed: 6700, records: RECORDS, marks, standing: vehicles.map(car), boards: [...boards.map(board), ...FRAMES], green });
  return finish(P);
};
