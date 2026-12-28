// NH 66 at Panambur, gates of the port, 4000 to 4500 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, DUST, GREEN, DRY } from '../nhsouth/line.js';

const marks = [
  // both carriageways, the grass between the roads, the divider
  ...lane(4000, 4500, -0.9, -9.4), ...lane(4000, 4500, 0.9, 9.4), ...strip(DRY, 4000, 4500, -0.8, 0.8),
  ...strip(GREEN, 4000, 4128, -12.8, -9.6), ...strip(DUST, 4128, 4166, -14, -9.4), ...strip(GREEN, 4166, 4384, -12.2, -9.6), ...strip(EARTH, 4384, 4500, -13, -9.4), ...strip(EARTH, 4000, 4120, -19.4, -13),
  ...strip(GREEN, 4000, 4060, -41, -27.4), ...strip(GREEN, 4060, 4120, -41, -27.4), ...strip(GREEN, 4166, 4500, -42, -17.4),
  ...strip(GREEN, 4000, 4230, 9.6, 11.8), ...strip(GREEN, 4000, 4146, 18.8, 42), ...strip(GREEN, 4248, 4342, 9.8, 25.4), ...strip(EARTH, 4356, 4500, 9.4, 15.4), ...strip(GREEN, 4430, 4500, 15.4, 18), ...strip(GREEN, 4358, 4500, 33.4, 35),
];
const vehicles = [
  ['truck', 4002, -22, 2, '#e2e2de'],
  ['truck', 4012, -24, 40, '#e6e6e2'],
  ['truck', 4021, -23.6, 150, '#d9d8d2'],
  ['truck', 4026.6, -24, 268, '#a5483a'],
  ['truck', 4034, -24, 60, '#d98a2c'],
  ['truck', 4043, -23, 85, '#5a6a8a'],
  ['truck', 4081, -19.6, 181, '#c9562c'],
  ['truck', 4062, -24, 2, '#c9a22c'],
  ['truck', 4104, -24, 2, '#a5402c'],
  ['suv', 4122, -24, 300, '#e6e6e2'],
  ['suv', 4126, -28, 330, '#e6e6e2'],
  ['hatch', 4129, -32, 330, '#5a5a5c'],
  ['suv', 4155, -31, 60, '#6a4a34'],
  ['sedan', 4158.6, -29, 65, '#c9cbc9'],
  ['hatch', 4162.4, -26, 60, '#b5242e'],
  ['hatch', 4166, -23, 60, '#e6e6e2'],
  ['bike', 4193, 24, 90, '#26282b'],
  ['bike', 4194.4, 24, 90, '#b5242e'],
  ['bike', 4195.8, 24, 90, '#26282b'],
  ['bike', 4197.2, 24, 90, '#3a4a6a'],
  ['bike', 4190, 24, 90, '#26282b'],
  ['bike', 4191.4, 24, 90, '#e6e6e2'],
  ['bike', 4163, 25, 90, '#26282b'],
  ['bike', 4165, 25, 90, '#2f5a9a'],
  ['bike', 4137, 21.2, 200, '#26282b'],
  ['truck', 4465, 21.6, 2, '#6a5a4c'],
  ['truck', 4476, 32, 2, '#a53a34'],
  ['truck', 4488, 22, 2, '#7a3a34'],
  ['truck', 4384, 22, 140, '#c9a22c'],
  ['truck', 4376, 20, 150, '#b5342e'],
  ['bus', 4398, 24.6, 2, '#e2e2e6'],
  ['sedan', 4412, 22, 170, '#4a5058'],
  ['truck', 4398, -15.4, 2, '#c9622c'],
  ['hatch', 4228, 45, 40, '#e6e6e2'],
  ['sedan', 4232, 46, 40, '#a9adb2'],
  ['hatch', 4236, 47, 40, '#e6e6e2'],
  ['bike', 4346, 40, 60, '#26282b'],
  ['truck', 4296, 34, 60, '#8a5a34'],
  ['truck', 4306, 33, 60, '#a5402c'],
];
const boards = [
  [4135.6, -39, 4133.4, -39, 0.6, 1.6, 'NOTICE', '#3f7ab8', '#f2f0e6'],
  [4080.8, 19.4, 4079.8, 19.4, 1.8, 1.2, 'NOTICE', '#e6e6e2', '#b5302a'],
  [4207, 18.8, 4205.2, 18.8, 0.6, 1.3, 'SALE', '#4a6ab0', '#d9c23a'],
  [4195.6, 20.4, 4193.8, 20.4, 1.4, 1.4, 'PARKING', '#e6e6e2', '#2f4f8a'],
  [4166.8, 20.6, 4165.4, 20.6, 1.4, 1.2, 'PARKING', '#e6e6e2', '#2f4f8a'],
];
const tufts = [
  [4000, 4500, -0.7, 0.7, 500],
  [4000, 4128, -12.5, -9.8, 150],
  [4168, 4384, -12, -9.7, 420],
  [4000, 4230, 9.7, 11.7, 360],
  [4170, 4390, -41, -18, 1300],
  [4404, 4500, -41, -13, 620],
  [4000, 4060, -40, -28, 260],
  [4000, 4140, 19.4, 36, 520],
  [4250, 4340, 15, 25, 420],
  [4358, 4430, 34, 35, 60],
  [4432, 4500, 33.6, 36, 160],
  [4430, 4500, 15.4, 17.8, 120],
];

export const withStreet = (p) => dress(p, { from: 4000, to: 4500, seed: 9911 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts });
