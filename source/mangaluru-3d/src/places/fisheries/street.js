// Fisheries Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  fsoffice1: words('fsoffice.marble-and-granite', { en: 'MARBLE AND GRANITE' }),
};
const line = [[-4455.07, 10885.01], [-4486.61, 10876.2], [-4525.69, 10868.85], [-4565.41, 10863.01], [-4606.5, 10858.98], [-4630.52, 10856.68]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 14.2 };
const marks = [
  ['patch', [[16, -3], [32, -3.2], [32, 3], [16, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[32, -3], [48, -3.2], [48, 3], [32, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[48, -3], [64, -3.2], [64, 3], [48, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[64, -3], [80, -3.2], [80, 3], [64, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[80, -3], [96, -3.2], [96, 3], [80, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[96, -3], [112, -3.2], [112, 3], [96, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[112, -3], [128, -3.2], [128, 3], [112, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[128, -3], [144, -3.2], [144, 3], [128, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[144, -3], [160, -3.2], [160, 3], [144, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[160, -3], [176, -3.2], [176, 3], [160, 3.1]], {'c': 'rgba(158,132,104,.25)'}],
  ['patch', [[62, 2.5], [82, 2.6], [82, 4], [62, 3.8]], {'c': 'rgba(158,112,84,.6)'}],
  ['patch', [[82, 2.5], [102, 2.6], [102, 4], [82, 3.8]], {'c': 'rgba(158,112,84,.6)'}],
  ['patch', [[102, 2.5], [122, 2.6], [122, 4], [102, 3.8]], {'c': 'rgba(158,112,84,.6)'}],
  ['patch', [[122, 2.5], [142, 2.6], [142, 4], [122, 3.8]], {'c': 'rgba(158,112,84,.6)'}],
  ['patch', [[142, 2.5], [162, 2.6], [162, 4], [142, 3.8]], {'c': 'rgba(158,112,84,.6)'}],
  ['crack', [[84, 0.6], [90, 0.2], [97, 0.8]], {'w': 0.05}],
  ['patch', [[70, -1], [74, -1.2], [75, 1], [71, 1.2]], {'c': 'rgba(90,86,80,.35)'}],
];
const vehicles = [
  ['bike', 34.4, -4.8, 70],
  ['scooter', 44.6, -5, 80],
  ['bike', 37, 4.4, 220],
  ['scooter', 32.6, 5.2, 250],
  ['bike', 29, 6.4, 240],
  ['suv', 107.6, 3.4, 182, '#e6e6e2'],
];
const boards = [
  [143, 4.8, 147, 4.8, 3, 1.2, 'STEEL AND TILES', '#e6e4da', '#2b4a9a'],
];
const tufts = [
  [126, 170, -4.8, -2.9, 120],
  [128, 170, -26, -6, 240],
  [44, 60, 2.8, 4.6, 30],
  [160, 174, 3, 5.6, 60],
  [62, 92, 4.6, 6, 24],
  [110, 121, 5, 9, 30],
  [78, 100, -3.2, -2.8, 20],
];
const signs = {
  fsorange: [{'x': 0, 'y': 3.3, 'w': 21.4, 'h': 1.1, 't': '◆  ◇  ◆  ◇  ◆  ◇  ◆  ◇  ◆', 'bg': '#e2b888', 'fg': '#b04432'}],
  fsoffice: [{'x': 1, 'y': 2.75, 'w': 8, 'h': 0.7, 't': NAMES.fsoffice1.en, 'bg': '#d8d4c4', 'fg': '#a5302a'}],
  fsblue: [{'x': 1.4, 'y': 0.7, 'w': 5.6, 'h': 1.6, 't': 'CEMENT', 'bg': '#27479a', 'fg': '#f2f0e6'}, {'x': 9, 'y': 0.7, 'w': 5.6, 'h': 1.6, 't': 'STEEL', 'bg': '#27479a', 'fg': '#f2f0e6'}],
  fsblueb: [{'x': 0.9, 'y': 1, 'w': 4, 'h': 1.8, 't': 'CEMENT', 'bg': '#2646b0', 'fg': '#f2f0e6'}],
};

export const withStreet = (p) => dress(p, { line, behind: -15.6, seed: 8850 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs });
