// Regent Park Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
const line = [[-4531.04, 11286.56], [-4562.43, 11283.66], [-4592.52, 11280.49], [-4632.93, 11275.67], [-4672.91, 11271.16], [-4702.93, 11267.76]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 15.2 };
const marks = [
  ['patch', [[18, -2.4], [36, -2.5], [36, 2.5], [18, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[36, -2.4], [54, -2.5], [54, 2.5], [36, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[54, -2.4], [72, -2.5], [72, 2.5], [54, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[72, -2.4], [90, -2.5], [90, 2.5], [72, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[90, -2.4], [108, -2.5], [108, 2.5], [90, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[108, -2.4], [126, -2.5], [126, 2.5], [108, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[126, -2.4], [144, -2.5], [144, 2.5], [126, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[144, -2.4], [162, -2.5], [162, 2.5], [144, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[162, -2.4], [180, -2.5], [180, 2.5], [162, 2.5]], {'c': 'rgba(120,112,100,.22)'}],
  ['patch', [[72, 2.4], [79, 2.6], [78, 4.2], [73, 4]], {'c': 'rgba(112,88,62,.7)'}],
  ['patch', [[109, 2.4], [116, 2.6], [115, 4.2], [110, 4]], {'c': 'rgba(112,88,62,.7)'}],
  ['patch', [[147, 2.4], [154, 2.6], [153, 4.2], [148, 4]], {'c': 'rgba(112,88,62,.7)'}],
  ['patch', [[70, -2.4], [76, -2.6], [75, -3.6], [71, -3.5]], {'c': 'rgba(112,88,62,.6)'}],
  ['patch', [[150, -2.4], [156, -2.6], [155, -3.6], [151, -3.5]], {'c': 'rgba(112,88,62,.6)'}],
];
const vehicles = [
  ['hatch', 107, -6.8, 92, '#8d9194'],
  ['mpv', 139.6, -6.6, 90, '#c4c7c9'],
  ['hatch', 131.4, 3.1, 182, '#2f5fae'],
];
const tufts = [
  [18, 66, 2.8, 4.4, 110],
  [40, 74, -3.6, -2.8, 40],
  [72, 118, 3.4, 12, 170],
  [84, 96, 3, 5, 30],
  [117, 132, -3.4, -2.7, 20],
  [136, 152, 2.8, 3.5, 30],
  [134, 152, 4.4, 16, 60],
];

export const withStreet = (p) => dress(p, { line, behind: -15.6, seed: 8860 /* parked vehicles: src/traffic.js */, marks, vehicles, tufts });
