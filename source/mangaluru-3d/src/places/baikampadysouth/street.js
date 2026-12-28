// NH 66 at Baikampady, Road No. 3, 2000 to 2500 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, DUST, GREEN, DRY } from '../nhsouth/line.js';

const marks = [
  // both carriageways, the grass over the ditches, the divider
  ...lane(2000, 2500, -0.9, -9.4), ...lane(2000, 2500, 0.9, 9.4), ...strip(DRY, 2000, 2500, -0.8, 0.8),
  ...strip(GREEN, 2000, 2172, -12.8, -9.6), ...strip(GREEN, 2194, 2432, -12.8, -9.6), ...strip(GREEN, 2446, 2482, -12.8, -9.6), ...strip(GREEN, 2012, 2030, 9.6, 12.4), ...strip(GREEN, 2064, 2140, 9.6, 12.4), ...strip(GREEN, 2206, 2228, 9.6, 12.4), ...strip(GREEN, 2246, 2500, 9.6, 12.4),
  ...strip(DUST, 2172, 2194, -13.6, -9.4), ...strip(DUST, 2432, 2446, -13.4, -9.4), ...strip(DUST, 2482, 2500, -13.4, -9.4), ...strip(DUST, 2030, 2064, 9.4, 12.6), ...strip(DUST, 2140, 2168, 9.4, 12.6), ...strip(DUST, 2192, 2206, 9.4, 12.6), ...strip(DUST, 2228, 2246, 9.4, 12.6),
  // yards beside the service roads
  ...strip(EARTH, 2000, 2064, -33, -22.4), ...strip(EARTH, 2116, 2182, -26.6, -21.2), ...strip(EARTH, 2192, 2350, -24.6, -21.2), ...strip(GREEN, 2066, 2083, -29, -21.4), ...strip(GREEN, 2097, 2114, -26.4, -21.4), ...strip(GREEN, 2070, 2118, 20.6, 29.2), ...strip(GREEN, 2262, 2500, 20.2, 29), ...strip(GREEN, 2196, 2346, -34, -24.6), ...strip(DUST, 2164, 2196, 20, 25),
];
const vehicles = [
  ['truck', 2007, -25.4, 0, '#a5382c'],
  ['truck', 2017.6, -25.2, 0, '#b5442c'],
  ['truck', 2034.6, -26.4, 0, '#b5302a'],
  ['truck', 2050, -26.8, 0, '#5a5a58'],
  ['truck', 2060.4, -26, 0, '#4a4a4a'],
  ['bus', 2088.4, -34, 185, '#4a9a3a'],
  ['truck', 2106.6, -36, 2, '#c9c6c0'],
  ['ape', 2126, -24.4, 0, '#e6e6e2'],
  ['van', 2131, -24, 2, '#c98a2c'],
  ['truck', 2141, -24.6, 0, '#b5602c'],
  ['truck', 2152, -24.6, 0, '#c9422c'],
  ['truck', 2166, -24.4, 0, '#d9d8d2'],
  ['truck', 2203, -24, 0, '#b5482f'],
  ['truck', 2238, -23.6, 0, '#4a4a48'],
  ['truck', 2261.6, -23.4, 0, '#a5342c'],
  ['truck', 2396, -54, 0, '#c9742c'],
  ['truck', 2362, -40, 90, '#b5342c'],
  ['auto', 2402, -52, 40, '#26282b'],
  ['ape', 2391.6, -19, 180, '#e6e6e2'],
  ['scooter', 2417.6, -19.4, 180, '#26282b'],
  ['truck', 2449.6, -37, 180, '#d6c49a'],
  ['suv', 2460.6, -26.4, 180, '#e6e6e2'],
  ['suv', 2456, -29, 150, '#c9c6b8'],
  ['truck', 2002, 18.6, 182, '#a5442f'],
  ['truck', 2016.6, 18.6, 182, '#b5442c'],
  ['truck', 2032.4, 30, 100, '#6a2f2a'],
  ['truck', 2039, 19.8, 350, '#a5402c'],
  ['truck', 2086, 17.6, 180, '#8a2a30'],
  ['truck', 2097, 32, 2, '#3a4a42'],
  ['truck', 2091, 38, 0, '#c9c6b8'],
  ['truck', 2075, 34, 4, '#2f3f5a'],
  ['truck', 2069, 40, 30, '#a5442f'],
  ['truck', 2110, 38, 2, '#a9aba8'],
  ['truck', 2121, 38, 0, '#4a4a4a'],
  ['truck', 2142, 19, 190, '#c9482c'],
  ['truck', 2163.6, 30, 80, '#8a5a34'],
  ['truck', 2190, 30, 90, '#a5442f'],
  ['truck', 2214.6, 18.4, 180, '#a53a2c'],
  ['truck', 2226, 18.6, 182, '#d9d8d2'],
  ['truck', 2199.6, 26, 80, '#a5663c'],
  ['truck', 2246, 30, 90, '#c9c6b8'],
];
const boards = [
  [2127, -44, 2135.4, -44, 3.4, 2.8, 'FLEET CARD', '#dfe2e6', '#2f4f9e'],
  [2106.4, -28.6, 2108.6, -28.4, 0.2, 2.4, 'NO ENTRY', '#dfdeda', '#b5302a'],
  [2126.4, -26.6, 2128.4, -26.6, 0.6, 2.2, 'DEF', '#dfe2e6', '#2f4f9e'],
  [2343.4, -21.6, 2344.4, -21.6, 2.2, 1.2, 'GAS', '#5a7a3a', '#d9d6a0'],
  [2418.8, -28, 2419.4, -33, 3, 4, 'GAS', '#4f9a7a', '#e6f0e6'],
  [2448, -52, 2461.6, -52, 2.4, 5.6, 'HOME LOANS', '#2f3a8a', '#f2f0e6'],
  [2383.6, -27, 2388.8, -27, 1.4, 1.8, 'SAFETY FIRST', '#7aa58a', '#f2f0e6'],
  [2043.4, 22, 2042.2, 22.4, 3.6, 3.4, 'PETROL', '#c9562c', '#2f3f8a'],
  [2401.4, 20.2, 2399.4, 20.2, 0.9, 1.3, 'OFFER', '#b5242e', '#e6d24a'],
];
const tufts = [
  [2000, 2500, -0.7, 0.7, 420],
  [2000, 2170, -12.7, -9.8, 320],
  [2196, 2430, -12.7, -9.8, 460],
  [2446, 2482, -12.7, -9.8, 60],
  [2064, 2140, 9.8, 12.6, 160],
  [2206, 2500, 9.8, 12.4, 520],
  [2066, 2083, -29, -21.6, 60],
  [2097, 2114, -26, -21.6, 80],
  [2070, 2118, 21, 29, 220],
  [2262, 2500, 20.2, 28.6, 620],
  [2196, 2350, -31, -24, 420],
  [2126, 2180, -31, -26, 140],
  [2424, 2446, -32, -22, 80],
];

export const withStreet = (p) => dress(p, { from: 2000, to: 2500, seed: 9411 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts });
