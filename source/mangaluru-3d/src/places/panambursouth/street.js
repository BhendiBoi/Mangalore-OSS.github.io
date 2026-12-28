// NH 66 at Panambur, Beach Road, 3000 to 3500 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, DUST, GREEN, DRY } from '../nhsouth/line.js';

const marks = [
  // both carriageways, the grass between the roads, the divider
  ...lane(3000, 3344, -0.9, -9.4), ...lane(3000, 3344, 0.9, 9.4), ...lane(3372, 3500, -0.9, -9.4), ...lane(3372, 3500, 0.9, 9.4), ...strip(DRY, 3000, 3344, -0.8, 0.8), ...strip(DRY, 3372, 3500, -0.8, 0.8),
  ...strip(GREEN, 3000, 3034, -12.9, -9.8), ...strip(EARTH, 3034, 3070, -13.4, -9.4), ...strip(GREEN, 3070, 3186, -12.9, -9.8), ...strip(DUST, 3186, 3206, -13.4, -9.4), ...strip(GREEN, 3206, 3246, -13.3, -9.8), ...strip(DUST, 3246, 3386, -13.4, -9.4), ...strip(GREEN, 3398, 3500, -12, -9.6),
  ...strip(GREEN, 3000, 3344, 9.8, 12.4), ...strip(GREEN, 3372, 3500, 9.8, 11.4), ...strip(GREEN, 3000, 3340, 19.6, 28.4), ...strip(GREEN, 3404, 3444, 18.6, 42),
  ...strip(GREEN, 3000, 3017, -31, -20), ...strip(GREEN, 3070, 3142, -46, -19.8), ...strip(GREEN, 3154, 3186, -33, -20), ...strip(EARTH, 3204, 3249, -31, -20), ...strip(GREEN, 3280, 3296, -32, -20), ...strip(EARTH, 3339, 3384, -31, -19), ...strip(GREEN, 3404, 3500, -31, -17.4),
];
const vehicles = [
  ['truck', 3022.4, -28, 80, '#d9d8d2'],
  ['bike', 3019.6, -31, 20, '#26282b'],
  ['truck', 3318, -25, 86, '#c9b03a'],
  ['truck', 3311, -26, 92, '#b5342e'],
  ['truck', 3323, -27, 88, '#c9a22c'],
  ['truck', 3306, -24, 96, '#c9b03a'],
  ['truck', 3329, -29, 90, '#e2ddd0'],
  ['truck', 3315.6, -34, 90, '#b5442c'],
  ['suv', 3353.6, -25, 30, '#a9a294'],
  ['hatch', 3258, -34, 90, '#e6e6e2'],
  ['truck', 3276.4, -54, 90, '#a5402c'],
  ['bike', 3266.4, 18.8, 200, '#26282b'],
  ['bike', 3328, 21.4, 200, '#26282b'],
  ['truck', 3348.6, 30, 92, '#b5342e'],
  ['auto', 3345.6, 20, 180, '#26282b'],
  ['van', 3346, 24, 182, '#3a4a6a'],
  ['truck', 3466.4, 33, 92, '#e6e6e2'],
  ['truck', 3459.4, 42, 90, '#c98a2c'],
  ['truck', 3460, 52, 92, '#a5402c'],
  ['hatch', 3432, -44, 88, '#e6e6e2'],
  ['sedan', 3436, -44, 90, '#a9adb2'],
  ['hatch', 3440, -44, 92, '#b5342e'],
  ['suv', 3446, -52, 90, '#e6e6e2'],
];
const boards = [
  [3044.6, -29.6, 3047.4, -29.6, 1, 6.4, 'PETROL', '#e2e2de', '#d9622c'],
  [3038.6, -34, 3048.6, -34, 1.2, 2.4, 'WELCOME', '#26365e', '#d9b23a'],
  [3001.4, -26, 3006.6, -26, 1.4, 3.4, '24 HOURS', '#dfe6e0', '#2f6a4a'],
  [3070.4, -30, 3072.4, -30, 0.3, 4, 'OFFICE', '#dfe6ee', '#2f4f8a'],
  [3232.8, -28, 3236, -28, 0.2, 7, 'PETROL', '#e6e2e6', '#8a2f6a'],
  [3207, -34, 3226, -34, 1.4, 2.6, 'WELCOME', '#8a2f6a', '#f2e6ee'],
  [3322, -30, 3328.6, -30, 0.3, 8.8, 'PETROL', '#2f5aa8', '#f2f0e6'],
  [3361, -28, 3365.4, -28, 2.6, 1.8, 'ಪಣಂಬೂರು', '#2448a8', '#f2f0e6', 'PANAMBUR   KULUR'],
  [3484, -28, 3488, -28, 1.4, 2.4, 'NOTICE', '#4a7ab0', '#f2f0e6'],
  [3339.6, 21, 3336.8, 21, 2, 1.7, 'ದೇವಸ್ಥಾನ', '#b5423c', '#f2e2c0', 'TEMPLE'],
  [3336.4, 21.6, 3334.8, 21.6, 1.4, 1.5, 'NOTICE', '#e6e6e2', '#2f3a5a'],
  [3215, 20.6, 3213.8, 20.6, 0.8, 1.6, 'NOTICE', '#e6e6e2', '#4a4a4c'],
  [3454.4, 24.3, 3452.6, 24.3, 0.8, 1, 'NOTICE', '#e6e6e2', '#b5302a'],
];
const tufts = [
  [3000, 3345, -0.7, 0.7, 330],
  [3372, 3500, -0.7, 0.7, 120],
  [3000, 3034, -12.7, -9.9, 60],
  [3070, 3188, -12.7, -9.9, 200],
  [3204, 3246, -13, -9.9, 60],
  [3398, 3500, -11.9, -9.8, 220],
  [3000, 3344, 9.8, 12, 620],
  [3370, 3500, 9.8, 12, 190],
  [3000, 3340, 19.8, 28, 1500],
  [3404, 3444, 19.6, 30, 260],
  [3426, 3500, -24, -17.4, 260],
  [3154, 3186, -32, -20, 130],
  [3404, 3424, -24, -17.4, 120],
  [3280, 3296, -32, -21, 70],
];
const signs = {
  pbshop: [{'x': 1.5, 'y': 3.5, 'w': 14, 'h': 0.8, 't': 'SHOP   ATM', 'bg': '#d9622c', 'fg': '#f2f0e6'}],
  pbstall: [{'x': 1, 'y': 2.5, 'w': 7, 'h': 0.9, 't': 'ಹೋಟೆಲ್', 'bg': '#d9c23a', 'fg': '#2f6a3a'}],
  pbbus: [{'x': 0.1, 'y': 2.4, 'w': 4.4, 'h': 0.7, 't': 'ತಂಗುದಾಣ', 'bg': '#d9c23a', 'fg': '#2f3a6a'}],
};

export const withStreet = (p) => dress(p, { from: 3000, to: 3500, seed: 9711 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs });
