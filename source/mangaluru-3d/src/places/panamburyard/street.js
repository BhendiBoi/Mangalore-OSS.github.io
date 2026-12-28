// NH 66 at Panambur, yard of the boxes, 4500 to 5000 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, GREEN, DRY } from '../nhsouth/line.js';

const marks = [
  // the carriageways, the grass between the roads, the divider
  ...lane(4500, 4838, -0.9, -9.4), ...lane(4500, 4838, 0.9, 9.4), ...strip(DRY, 4500, 4838, -0.8, 0.8),
  ...strip(EARTH, 4500, 4840, -12.8, -9.4), ...strip(GREEN, 4500, 4840, -43, -12.8), ...strip(EARTH, 4500, 4604, 9.4, 18.6), ...strip(EARTH, 4604, 4836, 9.4, 14), ...strip(GREEN, 4606, 4640, 14, 32), ...strip(GREEN, 4640, 4836, 14, 35), ...strip(GREEN, 4500, 4600, 34, 37), ...strip(GREEN, 4840, 5000, -62, -25),
];
const vehicles = [
  ['truck', 4506.6, 24, 2, '#4a4a4c'],
  ['truck', 4524, 26, 2, '#8a3a34'],
  ['truck', 4538, 25, 2, '#c9b03a'],
  ['truck', 4552, 24.6, 2, '#4a5a8a'],
  ['truck', 4562, 26.4, 2, '#c9b48a'],
  ['truck', 4574, 26, 2, '#8a4a4a'],
  ['truck', 4664, 34, 2, '#e2e2de'],
  ['truck', 4886, -22, 182, '#c9c0a8'],
  ['ace', 4610, 14.6, 20, '#3a5a9a'],
];
const boards = [
  [4710.4, 20.4, 4705.8, 20.4, 2.4, 2.1, 'LORRIES', '#e2e6e2', '#2f7a4a'],
];
const tufts = [
  [4500, 4836, -0.7, 0.7, 340],
  [4500, 4840, -41, -12.6, 1900],
  [4840, 4940, -46, -19, 620],
  [4940, 5000, -60, -26, 400],
  [4606, 4836, 13.6, 34, 1500],
  [4590, 4606, 14, 20, 40],
  [4860, 4990, 18, 42, 420],
  [4500, 4586, 33.8, 36.4, 120],
];

export const withStreet = (p) => dress(p, { from: 4500, to: 5000, seed: 10011 /* parked vehicles: src/traffic.js */, wide: 100, near: [-64, 92], marks, vehicles, boards, tufts });
