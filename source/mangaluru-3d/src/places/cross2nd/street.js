// 2nd Cross Road, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
const line = [[-4434.45, 10883.9], [-4411.01, 10888.17], [-4372.52, 10894.9], [-4345.03, 10906.91], [-4337.52, 10914.91], [-4327.35, 10921.3], [-4318.34, 10923.7], [-4293.94, 10925.05], [-4269.92, 10923.45]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 10.6 };
const marks = [
  ['patch', [[12, -2.3], [28, -2.4], [28, 2.3], [12, 2.4]], {'c': 'rgba(176,140,118,.4)'}],
  ['patch', [[28, -2.3], [44, -2.4], [44, 2.3], [28, 2.4]], {'c': 'rgba(176,140,118,.4)'}],
  ['patch', [[44, -2.3], [60, -2.4], [60, 2.3], [44, 2.4]], {'c': 'rgba(176,140,118,.4)'}],
  ['patch', [[60, -2.3], [76, -2.4], [76, 2.3], [60, 2.4]], {'c': 'rgba(176,140,118,.4)'}],
  ['patch', [[76, -2.3], [92, -2.4], [92, 2.3], [76, 2.4]], {'c': 'rgba(176,140,118,.4)'}],
  ['patch', [[104, 2.2], [110, 2.2], [112, 7], [105, 6]], {'c': 'rgba(150,146,140,.7)'}],
  ['patch', [[88, -2.2], [97, -3.6], [100, -6], [90, -4]], {'c': 'rgba(150,146,140,.7)'}],
  ['patch', [[153, 3], [158, 3], [159, 6], [154, 6.4]], {'c': 'rgba(172,168,160,.7)'}],
  ['crack', [[128, 0.3], [134, -0.2], [141, 0.4]], {'w': 0.04}],
];
const vehicles = [
  ['hatch', 163, 7.6, 80, '#4a4f8a'],
];
const tufts = [
  [24, 84, -10, -4, 120],
  [24, 84, 4, 12, 170],
  [119, 144, -3, -2.4, 26],
  [144, 166, -2.9, -2.3, 30],
  [122, 130, 4, 9, 40],
  [146, 166, 3, 14, 120],
  [99, 116, 8, 18, 30],
];

export const withStreet = (p) => dress(p, { line, behind: -15.6, seed: 8840 /* parked vehicles: src/traffic.js */, marks, vehicles, tufts });
