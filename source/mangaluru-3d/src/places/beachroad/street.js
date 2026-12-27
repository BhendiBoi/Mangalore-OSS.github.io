// NITK Beach Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
const line = [[-5537.11, 14303.17], [-5570.53, 14292.47], [-5608.94, 14281.25], [-5638.71, 14273.86], [-5677.27, 14262.1], [-5711.28, 14252.5]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 22.6 };
const marks = [
  ['patch', [[62, -3], [92, -3], [92, -41], [75, -29]], {'c': 'rgba(178,100,70,.8)'}],
  ['patch', [[92, -3], [124, -3], [127, -26], [110, -51], [92, -41]], {'c': 'rgba(178,100,70,.8)'}],
  ['patch', [[24, 3.4], [41, 3], [41, 6], [33, 12]], {'c': 'rgba(178,100,70,.6)'}],
  ['patch', [[48, -3.2], [65, -3.2], [65, -1.6], [48, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[65, -3.2], [82, -3.2], [82, -1.6], [65, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[82, -3.2], [99, -3.2], [99, -1.6], [82, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[99, -3.2], [116, -3.2], [116, -1.6], [99, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[116, -3.2], [133, -3.2], [133, -1.6], [116, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[133, -3.2], [150, -3.2], [150, -1.6], [133, -1.8]], {'c': 'rgba(168,106,78,.75)'}],
  ['patch', [[48, 1.7], [64, 1.6], [63, 2.8], [49, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[66, 1.7], [82, 1.6], [81, 2.8], [67, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[84, 1.7], [100, 1.6], [99, 2.8], [85, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[102, 1.7], [118, 1.6], [117, 2.8], [103, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[120, 1.7], [136, 1.6], [135, 2.8], [121, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[138, 1.7], [154, 1.6], [153, 2.8], [139, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[156, 1.7], [172, 1.6], [171, 2.8], [157, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
  ['patch', [[174, 1.7], [190, 1.6], [189, 2.8], [175, 2.9]], {'c': 'rgba(168,106,78,.6)'}],
];
const vehicles = [
  ['hatch', 90.8, -20, 120, '#dcdcd8'],
  ['hatch', 104, -33, 60, '#e2e2de'],
  ['hatch', 119.8, -24, 95, '#dcdcd8'],
  ['hatch', 113, -27, 250, '#cfd2d2'],
  ['sedan', 101.6, -8.6, 80, '#d9dbdc'],
];
const boards = [
  [146.6, -4.1, 148.1, -3.9, 0.9, 1.7, 'KEEP CLEAN', '#e9ebe6', '#2f6f4a'],
  [149, 3.6, 147.2, 3.6, 1, 1.5, 'BEACH ROAD', '#2f8a55', '#f4f4ee'],
];
const tufts = [
  [46, 140, 3, 12, 320],
  [140, 178, 2.8, 5.6, 90],
  [48, 72, -8, -3.4, 70],
  [24, 41, -6, -2.8, 40],
  [142, 178, -6.4, -2.8, 60],
  [100, 112, -9, -5, 30],
];

export const withStreet = (p) => dress(p, { line, behind: -6.62, seed: 8900 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts });
