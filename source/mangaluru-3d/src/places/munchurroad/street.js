// Munchur Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
const line = [[-5492.62, 14226.84], [-5434.98, 14242.69], [-5405.67, 14250.98], [-5366.21, 14261.58], [-5336.52, 14270.06], [-5296.57, 14281.06], [-5260.55, 14290.06]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 25.0 };
const marks = [
  ['patch', [[130, 4], [134.6, 4.2], [133, 24], [129, 24]], {'c': 'rgba(142,84,58,.85)'}],
  ['patch', [[62, 3.6], [78, 3.6], [77, 4.6], [63, 4.5]], {'c': 'rgba(142,98,70,.6)'}],
  ['patch', [[88, 3.6], [104, 3.6], [103, 4.6], [89, 4.5]], {'c': 'rgba(142,98,70,.6)'}],
  ['patch', [[126, 3.6], [142, 3.6], [141, 4.6], [127, 4.5]], {'c': 'rgba(142,98,70,.6)'}],
  ['patch', [[150, 3.6], [166, 3.6], [165, 4.6], [151, 4.5]], {'c': 'rgba(142,98,70,.6)'}],
  ['patch', [[190, 3.6], [206, 3.6], [205, 4.6], [191, 4.5]], {'c': 'rgba(142,98,70,.6)'}],
  ['crack', [[52, 0.4], [61, 1.4]], {'w': 0.06}],
  ['crack', [[84, 0.4], [93, 1.4]], {'w': 0.06}],
  ['crack', [[120, 0.4], [129, 1.4]], {'w': 0.06}],
  ['crack', [[176, 0.4], [185, 1.4]], {'w': 0.06}],
  ['crack', [[214, 0.4], [223, 1.4]], {'w': 0.06}],
];
const vehicles = [
  ['hatch', 139.6, 4.4, 12, '#3a3f48'],
  ['scooter', 160, 5, 70],
  ['scooter', 96, 8, 40],
  ['bike', 94.6, 9.4, 60],
  ['bike', 97.4, 9.8, 20],
];
const boards = [
  [69, 7.2, 66.6, 7.2, 1.6, 1.3, 'SHOP', '#3f8a56', '#f2ecd8'],
  [96.8, 7.6, 94.2, 7.6, 1.4, 1.4, 'BIKES', '#5f9ac0', '#f4f0e4'],
];
const tufts = [
  [30, 232, -3.2, -1.9, 220],
  [74, 92, 4.6, 11, 90],
  [98, 130, 4.8, 9, 90],
  [143, 154, 4.6, 7.6, 30],
  [163, 195, 4.4, 5.4, 60],
  [206, 232, 3.8, 6, 60],
  [62, 75, 4.4, 7, 30],
];
const signs = {
  mrmathru: [{'x': 5.6, 'y': 4.1, 'w': 1.5, 'h': 0.5, 't': 'ಮನೆ', 'bg': '#6a2a34', 'fg': '#f2ecdc'}],
};

export const withStreet = (p) => dress(p, { line, behind: -3.6, seed: 8890 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs });
