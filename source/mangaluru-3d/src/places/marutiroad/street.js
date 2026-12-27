// Road to Maruti Nagar, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
const line = [[-4554.92, 11479.04], [-4527.54, 11484.78], [-4488.5, 11497.37], [-4457.69, 11511.29], [-4450.28, 11517.29], [-4445.68, 11532.29], [-4440.68, 11552.28]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 13.2 };
const marks = [
  ['patch', [[14, -2.6], [30, -2.8], [30, 3], [14, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[30, -2.6], [46, -2.8], [46, 3], [30, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[46, -2.6], [62, -2.8], [62, 3], [46, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[62, -2.6], [78, -2.8], [78, 3], [62, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[78, -2.6], [94, -2.8], [94, 3], [78, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[94, -2.6], [110, -2.8], [110, 3], [94, 2.8]], {'c': 'rgba(150,112,86,.35)'}],
  ['patch', [[78, -3.4], [92, -3.2], [92, -1], [80, -0.8]], {'c': 'rgba(158,104,78,.7)'}],
  ['patch', [[14, 2.8], [44, 2.8], [44, 5.2], [14, 5.2]], {'c': 'rgba(150,112,86,.6)'}],
  ['cover', [[123.8, -0.4]], {'w': 0.45}],
];
const vehicles = [
  ['suv', 32.6, 3.6, 178, '#e6e6e2'],
  ['bike', 38.6, -2.6, 30],
  ['hatch', 59, 4.4, 200, '#a5262b'],
];
const tufts = [
  [16, 48, -3.7, -3.2, 20],
  [62, 72, -4, -3, 40],
  [78, 92, -8, -4, 50],
  [70, 78, 4, 5.2, 40],
  [92, 102, 3.4, 6.6, 40],
  [104, 134, -3.1, -2.5, 60],
  [131, 147, 2.6, 5, 60],
  [82, 92, 3.6, 4.8, 24],
];
const signs = {
  mrhut: [{'x': 0.4, 'y': 2.3, 'w': 3.6, 'h': 0.6, 't': 'ಉದ್ಯಾನ PARK', 'bg': '#c9d28a', 'fg': '#8a2a24'}],
};

export const withStreet = (p) => dress(p, { line, behind: -13.25, seed: 8870 /* parked vehicles: src/traffic.js */, marks, vehicles, tufts, signs });
