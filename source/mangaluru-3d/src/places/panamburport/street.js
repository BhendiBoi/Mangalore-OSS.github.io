// NH 66 at Panambur, conveyor bridge, 3500 to 4000 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, DUST, GREEN, DRY } from '../nhsouth/line.js';

const marks = [
  // both carriageways, the grass between the roads, the divider
  ...lane(3500, 3846, -0.9, -9.4), ...lane(3500, 3846, 0.9, 9.4), ...lane(3886, 4000, -0.9, -9.4), ...lane(3886, 4000, 0.9, 9.4), ...strip(DRY, 3500, 3846, -0.8, 0.8), ...strip(DRY, 3886, 4000, -0.8, 0.8),
  ...strip(GREEN, 3500, 3796, -12, -9.6), ...strip(EARTH, 3796, 3968, -13, -9.4), ...strip(GREEN, 3890, 3966, -12.6, -10), ...strip(GREEN, 3500, 3834, 9.6, 11.8), ...strip(GREEN, 3886, 4000, 9.6, 11.8), ...strip(DUST, 3836, 3884, 9.2, 19),
  ...strip(GREEN, 3500, 3796, -46, -17.2), ...strip(GREEN, 3796, 3866, -60, -42), ...strip(EARTH, 3796, 3866, -42, -13), ...strip(GREEN, 3866, 3966, -42, -28), ...strip(EARTH, 3888, 3966, -19.4, -13),
  ...strip(DUST, 3500, 3548, 19, 26), ...strip(GREEN, 3548, 3728, 19, 27.2), ...strip(GREEN, 3736, 3832, 19, 27), ...strip(GREEN, 3808, 3850, 27, 60), ...strip(GREEN, 3872, 4000, 18.8, 43),
];
const vehicles = [
  ['truck', 3829.8, -17.6, 2, '#c9622c'],
  ['truck', 3839.6, -27, 70, '#c9562c'],
  ['truck', 3843.6, -27.4, 72, '#8d9490'],
  ['truck', 3850.4, -27, 74, '#b5342e'],
  ['truck', 3912, -16.6, 2, '#6fae3a'],
  ['truck', 3926, -16.8, 2, '#b5442c'],
  ['truck', 3945, -16.6, 2, '#6fae3a'],
  ['truck', 3956, -17, 2, '#c9402c'],
  ['truck', 3902, -23.4, 2, '#a5402c'],
  ['truck', 3934, -23.4, 2, '#5a6a8a'],
  ['truck', 3952, -23.6, 2, '#d9d8d2'],
  ['truck', 3960, -23.4, 2, '#dcdad2'],
  ['bike', 3990.6, -31, 0, '#26282b'],
  ['bike', 3992.2, -31, 0, '#b5242e'],
  ['bike', 3993.8, -31.2, 0, '#26282b'],
  ['hatch', 3512, -48, 90, '#e6e6e2'],
  ['sedan', 3516, -48, 90, '#a9adb2'],
  ['suv', 3521, -48, 92, '#e6e6e2'],
  ['truck', 3515, 38, 20, '#c9a22c'],
  ['truck', 3857, -27.6, 76, '#7a8a9a'],
];
const boards = [
  [3503, -27, 3507, -27, 1.6, 2.2, 'NOTICE', '#4a7ab0', '#f2f0e6'],
  [3743, 23, 3738, 24, 2.6, 2, 'WELCOME', '#2f56a0', '#f2f0e6'],
  [3752, 19.8, 3749.6, 20, 0.2, 2.2, 'NOTICE', '#e2e6ea', '#2f4f8a'],
  [3966, -29, 3969.4, -29, 2.8, 1.4, 'GATE 1', '#2f3f7a', '#f2f0e6'],
];
const tufts = [
  [3500, 3845, -0.7, 0.7, 280],
  [3886, 4000, -0.7, 0.7, 100],
  [3500, 3790, -11.9, -9.7, 620],
  [3886, 3966, -12.6, -9.8, 150],
  [3500, 3835, 9.7, 11.7, 460],
  [3886, 4000, 9.7, 11.7, 150],
  [3548, 3725, 19.4, 27, 1200],
  [3738, 3830, 19.4, 26.6, 520],
  [3548, 3800, -28, -17.4, 900],
  [3893, 3964, -42, -28, 160],
  [3880, 4000, 19.4, 30, 420],
  [3798, 3830, 28, 40, 120],
  [3750, 3826, -44, -28, 420],
];

export const withStreet = (p) => dress(p, { from: 3500, to: 4000, seed: 9811 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts });
