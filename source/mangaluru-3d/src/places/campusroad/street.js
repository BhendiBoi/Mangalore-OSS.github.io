// Road beside the college campus, Surathkal, beside NH 66 in Surathkal: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 m further off. s, t as in ../sideroads/line.js. Words on boards are invented or say only what is sold.
import { dress } from '../sideroads/line.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  crschool1: words('crschool.higher-primary-school', { en: 'HIGHER PRIMARY SCHOOL' }),
};
const line = [[-4716.63, 12209.79], [-4692.57, 12211.12], [-4662.68, 12213.63], [-4620.64, 12215.21], [-4589.95, 12215.74], [-4567.94, 12216.04], [-4527.92, 12216.74]];
/** Where it runs and at how many metres it begins; the places along NH 66 end their marks there. */
export const way = { line, from: 17.2 };
const marks = [
  ['patch', [[24, 2], [44, 2.4], [44, 4.6], [24, 4.2]], {'c': 'rgba(158,98,70,.75)'}],
  ['patch', [[44, 2], [64, 2.4], [64, 4.6], [44, 4.2]], {'c': 'rgba(158,98,70,.75)'}],
  ['patch', [[64, 2], [84, 2.4], [84, 4.6], [64, 4.2]], {'c': 'rgba(158,98,70,.75)'}],
  ['patch', [[84, 2], [104, 2.4], [104, 4.6], [84, 4.2]], {'c': 'rgba(158,98,70,.75)'}],
  ['patch', [[104, 2], [124, 2.4], [124, 4.6], [104, 4.2]], {'c': 'rgba(158,98,70,.75)'}],
  ['patch', [[68, -5], [82, -5], [81, -2.9], [69, -2.7]], {'c': 'rgba(158,98,70,.8)'}],
  ['patch', [[82, -5], [96, -5], [95, -2.9], [83, -2.7]], {'c': 'rgba(158,98,70,.8)'}],
  ['patch', [[96, -5], [110, -5], [109, -2.9], [97, -2.7]], {'c': 'rgba(158,98,70,.8)'}],
  ['patch', [[109, -5], [123, -5], [122, -2.9], [110, -2.7]], {'c': 'rgba(158,98,70,.8)'}],
  ['paint', [[31.8, -4.2], [34.4, -4.2]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, -3.4000000000000004], [34.4, -3.4000000000000004]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, -2.6], [34.4, -2.6]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, -1.7999999999999998], [34.4, -1.7999999999999998]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, -1.0], [34.4, -1.0]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, -0.20000000000000018], [34.4, -0.20000000000000018]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, 0.6000000000000005], [34.4, 0.6000000000000005]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
  ['paint', [[31.8, 1.4000000000000004], [34.4, 1.4000000000000004]], {'w': 0.4, 'c': 'rgba(220,216,205,.4)'}],
];
const vehicles = [
  ['scooter', 42, -5.6, 250],
  ['scooter', 46.4, -6, 240],
  ['scooter', 52.4, -6, 262],
  ['bike', 63, -6.4, 250],
  ['hatch', 71, -6, 186, '#c9ccce'],
  ['mpv', 79, -6.4, 184],
  ['mpv', 96.6, -7.2, 175, '#b9b7b0'],
  ['bike', 58.0, 3.9, 96],
  ['scooter', 59.7, 3.9, 102],
  ['scooter', 61.4, 3.9, 108],
  ['bike', 63.1, 3.9, 96],
  ['scooter', 64.8, 3.9, 102],
  ['scooter', 66.5, 3.9, 108],
  ['scooter', 38.6, 3.6, 100],
  ['hatch', 74.6, 4.4, 2, '#d9dbdc'],
  ['hatch', 81, 4.6, 2, '#aeb3b6'],
  ['hatch', 104.4, 4.6, 2, '#a5262b'],
  ['hatch', 116.6, 4.2, 2, '#c9ccce'],
];
const boards = [
  [100.6, -14.1, 107.4, -14.1, 3.5, 1.7, 'HOTEL', '#c23a3a', '#f2ecdc', 'ಹೋಟೆಲ್'],
];
const hoardings = [
  [28.6, 11, 23.2, 8.2, 3, 5, 'silk'],
];
const tufts = [
  [24, 60, 5.4, 14, 170],
  [60, 120, 7, 16, 160],
  [126, 160, 3.6, 5.8, 90],
  [118, 133, -6, -3.6, 60],
  [133, 160, -7.4, -3.6, 60],
  [26, 120, 3.8, 4.6, 50],
];
const signs = {
  crschool: [{'x': 4, 'y': 3.7, 'w': 17, 'h': 1.1, 't': NAMES.crschool1.en, 'bg': '#6a3a30', 'fg': '#f2ece0'}, {'x': 1.2, 'y': 1.4, 'w': 2.6, 'h': 1.5, 't': 'TOBACCO FREE SCHOOL', 'bg': '#e9e2c4', 'fg': '#5a3a28'}],
};

export const withStreet = (p) => dress(p, { line, behind: -3.69, seed: 8880 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, hoardings, tufts, signs });
