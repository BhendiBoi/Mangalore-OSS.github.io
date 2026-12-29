// Shivagiri Nagar Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  svcanteen1: words('svcanteen.canteen', { en: 'CANTEEN' }),
  svcanteen2: words('svcanteen.board-kn', { kn: 'ಕಟ್ಟಡ' }),
};
const line = [[-4402.98, 10766.64], [-4375.71, 10762.57], [-4336.0, 10756.76], [-4329.49, 10759.55], [-4301.92, 10789.85], [-4282.16, 10800.51], [-4252.63, 10809.51], [-4234.83, 10815.25], [-4221.32, 10820.9]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 19.6 };
const marks = [
  ['patch', [[72, -2.6], [90, -2.7], [90, 2.4], [72, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[90, -2.6], [108, -2.7], [108, 2.4], [90, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[108, -2.6], [126, -2.7], [126, 2.4], [108, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[126, -2.6], [144, -2.7], [144, 2.4], [126, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[144, -2.6], [162, -2.7], [162, 2.4], [144, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[162, -2.6], [180, -2.7], [180, 2.4], [162, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[180, -2.6], [198, -2.7], [198, 2.4], [180, 2.5]], {'c': 'rgba(158,122,96,.28)'}],
  ['patch', [[52, -3], [64, -3], [64, -5.6], [52, -6]], {'c': 'rgba(158,112,84,.7)'}],
  ['crack', [[44, 0.4], [49, 0.9], [55, 0.5]], {'w': 0.04}],
  ['crack', [[150, -0.3], [156, 0.3], [163, 0]], {'w': 0.04}],
];
const vehicles = [
  ['bike', 41.4, -6.4, 40],
  ['bike', 45.4, -7, 20],
  ['scooter', 54.4, -6.2, 90],
  ['bike', 36.4, 3.6, -60],
  ['scooter', 33.4, 3.9, -50],
  ['scooter', 47.4, 3.3, 170],
  ['hatch', 59.4, 4.2, 4, '#a8342c'],
  ['scooter', 47, -20, 90],
  ['auto', 103, 11, 200],
  ['auto', 106.4, 12, 190],
  ['suv', 120.4, 6, 74, '#e6e6e2'],
  ['hatch', 124.4, 6.4, 74, '#e6e6e2'],
  ['van', 187, -4.6, 96, '#e6e6e2'],
];
const boards = [
  [43.6, -7.8, 45.2, -8.2, 0.7, 1.3, 'ಕ್ಯಾಂಟೀನ್', '#c22f3c', '#f2f0e6', 'CANTEEN'],
  [57.8, -6.4, 60.6, -6.8, 1.3, 1, 'ಶಿವಗಿರಿ ನಗರ', '#cfd2ca', '#3a5a4a'],
  [95.6, 10.6, 94.8, 11.2, 1.2, 0.6, 'SCHOOL', '#d9c23a', '#2b2b2d'],
];
const tufts = [
  [24, 38, -14, -7, 60],
  [69, 77, -6, -3.6, 20],
  [76, 108, -3.4, -2.9, 40],
  [116, 131, -3.6, -2.9, 24],
  [100, 132, -26, -6, 160],
  [131, 160, -3.5, -2.6, 60],
  [156, 182, -10, -3.2, 130],
  [133, 168, 3, 4.3, 50],
  [170, 184, 2.6, 3.3, 26],
  [192, 202, -7, -3, 30],
];
const signs = {
  svcanteen: [{'x': 0.3, 'y': 3.2, 'w': 3.2, 'h': 1.1, 't': NAMES.svcanteen1.en, 'bg': '#c2283f', 'fg': '#f2d24a'}, {'x': 6.6, 'y': 3.2, 'w': 4, 'h': 1, 't': 'ಊಟ ತಿಂಡಿ', 'bg': '#3f7a4a', 'fg': '#f2f0e6'}, {'x': 7, 'y': 6.4, 'w': 2.6, 'h': 0.9, 't': NAMES.svcanteen2.kn, 'bg': '#d9d0c2', 'fg': '#b0303a'}],
  svslab: [{'x': 1.4, 'y': 2.7, 'w': 3, 'h': 1.2, 't': 'CLASSES', 'bg': '#2f5fa8', 'fg': '#f2f0e6'}],
};

export const withStreet = (p) => dress(p, { line, behind: -15.6, seed: 8830 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs });
