// NH 66 at Panambur, 2500 to 3000 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, bars, lane, EARTH, DUST, GREEN, DRY, CEMENT } from '../nhsouth/line.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  pnhospb1: words('pnhospb.board-kn', { kn: 'ಆಸ್ಪತ್ರೆ' }),
};

const marks = [
  // both carriageways, the grass between the roads, the divider
  ...lane(2500, 2866, -0.9, -9.4), ...lane(2500, 2866, 0.9, 9.4), ...lane(2902, 3000, -0.9, -9.4), ...lane(2902, 3000, 0.9, 9.4), ...strip(DRY, 2500, 2866, -0.8, 0.8), ...strip(DRY, 2902, 3000, -0.8, 0.8),
  ...bars(2865, -9, 8.6, 3.6), ...bars(2903, -9, 9, 3.6),
  ...strip(GREEN, 2500, 2590, -12.8, -9.8), ...strip(GREEN, 2606, 2862, -12.8, -9.8), ...strip(GREEN, 2742, 2826, 9.8, 12.2), ...strip(GREEN, 2652, 2676, 9.8, 12.2), ...strip(GREEN, 2694, 2728, 9.8, 12.2), ...strip(GREEN, 2900, 3000, 9.8, 12.4), ...strip(DUST, 2500, 2866, 9.2, 10.4), ...strip(DUST, 2590, 2606, -13.4, -9.4), ...strip(DUST, 2548, 2588, 9.4, 12.6), ...strip(DUST, 2632, 2652, 9.4, 12.6),
  ...strip(EARTH, 2566, 2607, -30, -21), ...strip(EARTH, 2666, 2690, -34, -21), ...strip(GREEN, 2608, 2664, -36, -21), ...strip(GREEN, 2500, 2562, -40, -21), ...strip(GREEN, 2690, 2746, -30, -21), ...strip(EARTH, 2757, 2870, -26, -21), ...strip(EARTH, 2912, 3000, -20, -9.4), ...strip(GREEN, 2516, 2534, 20, 30), ...strip(DUST, 2690, 2724, 20, 24), ...strip(CEMENT, 2752, 2866, 22.6, 28), ...strip(GREEN, 2896, 2922, 21, 40), ...strip(GREEN, 2924, 3000, 20, 34),
];
const vehicles = [
  ['truck', 2570.6, -25, 185, '#d9d8d2'],
  ['truck', 2586.4, -27, 268, '#2f3a4a'],
  ['suv', 2684, -24, 176, '#c9ccd0'],
  ['van', 2824.6, -22.6, 8, '#1f2f4a'],
  ['auto', 2912, -20.6, 60, '#26282b'],
  ['auto', 2915.4, -21, 64, '#26282b'],
  ['auto', 2918.4, -21.4, 60, '#26282b'],
  ['truck', 2596, -48, 90, '#b5442c'],
  ['truck', 2604, -50, 90, '#c9c6b8'],
  ['truck', 2538.4, 18.6, 182, '#a5402c'],
  ['truck', 2547, 28, 60, '#a5402c'],
  ['truck', 2551, 25, 60, '#b5442c'],
  ['truck', 2543, 33, 55, '#a5402c'],
  ['truck', 2604, 18.6, 182, '#7a2f34'],
  ['truck', 2592.6, 22, 170, '#d9dadc'],
  ['truck', 2618, 18.4, 182, '#4a5a8a'],
  ['truck', 2648, 18.8, 182, '#b5402c'],
  ['truck', 2652, 30, 90, '#d9d8d2'],
  ['truck', 2653, 36, 88, '#dcdad2'],
  ['truck', 2652, 42, 92, '#c9c6b8'],
  ['truck', 2612, 32, 2, '#b5862c'],
  ['truck', 2630, 34, 0, '#8a5a34'],
  ['hatch', 2779, 25, 4, '#e6e6e2'],
  ['van', 2800.6, 23.6, 182, '#dfe2e6'],
  ['bike', 2818, 22.6, 200, '#26282b'],
  ['sedan', 2758, 25, 95, '#e6e6e2'],
  ['truck', 2966, 15, 182, '#2f3a44'],
];
const boards = [
  [2509.6, -13.2, 2508.8, -13.2, 1.4, 1.2, 'NOTICE', '#c9c6bc', '#6a6a66'],
  [2654.6, -21.8, 2656, -21.8, 0.3, 1.8, 'PARKING', '#dfe2ea', '#2f4f9e'],
  [2690.8, -22, 2692, -22, 0.3, 1.8, 'NOTICE', '#dfe6f2', '#2f4f9e'],
  [2719.6, -29, 2726, -29, 0.2, 1.5, 'WELCOME', '#b5302a', '#f2e6c0'],
  [2765.4, -24.6, 2767, -24.6, 0.4, 1.8, 'NOTICE', '#dfe2ea', '#2f4f9e'],
  [2875, -29, 2882.6, -28.4, 2.4, 3.2, 'WELCOME', '#dfe2dc', '#3a6a4a'],
  [2882.8, -28.4, 2885.4, -28.2, 0.8, 3.6, 'ಬಂದರು', '#2448a8', '#f2f0e6', 'PORT  SCHOOL  POST'],
  [2903.6, -27.4, 2912.6, -27.6, 3.3, 2.2, 'ಬಂದರು ಪ್ರಾಧಿಕಾರ', '#2b3f9a', '#f2f0e6', 'PORT AUTHORITY'],
  [2920.4, -20.4, 2922.4, -20.4, 0.3, 2.4, 'NOTICE', '#dfe2ea', '#2f4f9e'],
  [2745, 24, 2742.4, 24.4, 3.6, 1.2, 'ಆಸ್ಪತ್ರೆ', '#a5242e', '#f2e6e0', 'HOSPITAL'],
  [2752, 24.4, 2749.6, 24.4, 3.6, 1.2, 'EMERGENCY', '#b5242e', '#f2f0e6'],
  [2585, 30.6, 2578.4, 30.6, 1.4, 2.4, 'LUBRICANTS', '#6ab0c0', '#f2f0e6'],
  [2875, 22, 2870, 22, 0.8, 1.6, 'WELCOME', '#dfe2dc', '#b5302a'],
];
const tufts = [
  [2500, 2590, -12.7, -9.9, 320],
  [2606, 2862, -12.7, -9.9, 700],
  [2904, 3000, -0.7, 0.7, 80],
  [2500, 2866, -0.7, 0.7, 300],
  [2742, 2826, 9.8, 12, 360],
  [2588, 2632, 9.8, 12, 70],
  [2652, 2728, 9.8, 12, 190],
  [2900, 3000, 9.8, 12.2, 300],
  [2500, 2560, -24, -21.2, 190],
  [2608, 2664, -24, -21.2, 190],
  [2690, 2746, -28, -21.4, 160],
  [2516, 2534, 20, 30, 80],
  [2690, 2722, 20, 28.6, 90],
  [2896, 2920, 22, 38, 120],
  [2924, 3000, 20, 33, 460],
  [2768, 2858, 20.2, 22.4, 120],
];
const signs = {
  pnhospb: [{'x': 10, 'y': 3.6, 'w': 18, 'h': 1, 't': NAMES.pnhospb1.kn, 'bg': '#dfdfda', 'fg': '#4a4a4c'}],
};

export const withStreet = (p) => dress(p, { from: 2500, to: 3000, seed: 9611 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs });
