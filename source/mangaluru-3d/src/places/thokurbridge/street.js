// NH 66 at Baikampady, bridge over the railway at Thokur, 1500 to 2000 m south of Honnakatte junction: what a map file has no field for yet. Marks on the ground, vehicles that stood there, boards. added.js puts it on top of place.json.
// Read from the Street View positions whose links stand in place.json. Placed by eye: ESTIMATED, about 0.5 m near the road and 1 to 2 m further off. s, t as in ../nhsouth/line.js. Words on boards are invented or say only what is sold.
import { dress, strip, lane, EARTH, DUST, GREEN, DRY } from '../nhsouth/line.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  thshop1: words('thshop.transport', { en: 'TRANSPORT' }),
};

const marks = [
  // both carriageways, their edges, the divider
  ...lane(1500, 1530, -1.4, -10.4), ...lane(1500, 1530, 1.4, 10.4), ...lane(1530, 1560, -2, -11.4), ...lane(1530, 1560, 2, 11.4), ...lane(1560, 1584, -2.5, -12.4), ...lane(1560, 1584, 2.5, 12.4), ...lane(1654, 1700, -2.5, -12.4), ...lane(1654, 1700, 2.5, 12.4), ...lane(1700, 1760, -1.8, -11.4), ...lane(1700, 1760, 1.8, 11.4), ...lane(1760, 1820, -1.3, -10.4), ...lane(1760, 1820, 1.3, 10.4), ...lane(1820, 1866, -0.9, -9.4), ...lane(1820, 2000, 0.9, 9.4), ...lane(1906, 2000, -0.9, -9.4),
  ...strip(GREEN, 1500, 1584, -1.8, 1.8), ...strip(GREEN, 1654, 1760, -1.7, 1.7), ...strip(DRY, 1760, 1868, -0.8, 0.8), ...strip(DRY, 1905, 2000, -0.8, 0.8),
  ...strip(GREEN, 1500, 1583, -17, -13.2), ...strip(GREEN, 1656, 1812, -17, -13), ...strip(GREEN, 1812, 1862, -28, -10), ...strip(GREEN, 1500, 1583, 13.2, 18), ...strip(GREEN, 1656, 1868, 12.6, 18), ...strip(EARTH, 1868, 1940, 9.4, 14), ...strip(GREEN, 1880, 1930, 15, 42), ...strip(DUST, 1864, 1906, -17, -9.4),
  ...strip(EARTH, 1906, 2000, -32, -24.4), ...strip(EARTH, 1940, 2000, 9.4, 20), ...strip(GREEN, 1906, 2000, -13.6, -11.6),
];
const vehicles = [
  ['bus', 1818, -34.4, 30, '#dfe2e4'],
  ['scooter', 1832.6, -24, 60, '#e6e6e2'],
  ['bike', 1835.6, -25, 80, '#26282b'],
  ['suv', 1802, -30, 20, '#8d9092'],
  ['van', 1915.6, -28.6, 0, '#e6e6e2'],
  ['van', 1959, -28, 350, '#e6e6e2'],
  ['truck', 1938, -28, 2, '#e6e6e2'],
  ['truck', 1949, -27.6, 2, '#b52a34'],
  ['truck', 1973.6, -28, 0, '#b5442c'],
  ['truck', 1988, -28, 0, '#a5402c'],
  ['truck', 1997.4, -24.4, 358, '#8a3a30'],
  ['truck', 1994.6, 15.6, 182, '#b5482f'],
  ['truck', 1998.6, 24.4, 186, '#8a2f2a'],
  ['bike', 1866.6, -37, 20, '#26282b'],
];
const boards = [
  [1834.2, -14.4, 1833, -14, 2.2, 1.5, 'SLOW', '#3a3a3a', '#8a8a84'],
  [1856.6, -41, 1860.8, -41, 1.6, 2.4, 'SPACE TO LET', '#d6d4cc', '#6a6a66'],
  [1861.6, -41, 1867, -41, 1.6, 2.3, 'ಸ್ವಾಗತ', '#2f7a4f', '#f2f0e6', 'WELCOME'],
  [1868.4, -41, 1872.6, -41, 0.9, 1.8, 'CARS', '#e0ded6', '#3a3a3a'],
  [1876.6, -40, 1881.6, -39.6, 1.4, 1, 'SERVICE', '#d9d6cc', '#b5302a'],
  [1868.8, -36, 1880, -35.4, 3, 3.2, 'TILES', '#dfdeda', '#3a8a94'],
  [1882.6, -34.6, 1890.8, -34.4, 4.2, 3.4, 'CHAIRS', '#d6d4c9', '#3a6a94'],
  [1893, 16, 1890.4, 16.2, 1.9, 1.1, 'ಮಂಗಳೂರು 14', '#1f4fa8', '#f2f0e6', 'MANGALURU  PANAMBUR'],
  [1969, 20, 1965.8, 20, 2.3, 1, 'REPAIRS', '#d2d6d9', '#3a4a5a'],
  [1975, 20, 1973.4, 20, 0.8, 1.6, 'NOTICE', '#a5a49c', '#4a4a44'],
];
const tufts = [
  [1500, 1584, -1.8, 1.8, 260],
  [1654, 1760, -1.7, 1.7, 260],
  [1760, 1868, -0.8, 0.8, 130],
  [1500, 1583, -15.6, -13.8, 280],
  [1656, 1822, -15.4, -13.4, 420],
  [1812, 1862, -26, -11, 420],
  [1500, 1583, 13.8, 15.8, 380],
  [1656, 1866, 12.6, 15.4, 480],
  [1880, 1940, 14, 30, 260],
  [1886, 1926, 30, 44, 200],
  [1940, 1964, 12.4, 16, 120],
  [1906, 2000, -13.6, -11.8, 160],
];
const signs = {
  thshop: [{'x': 0, 'y': 3, 'w': 10, 'h': 1.6, 't': NAMES.thshop1.en, 'bg': '#8a7a68', 'fg': '#d9d6c9'}],
};

export const withStreet = (p) => dress(p, { from: 1500, to: 2000, seed: 9311 /* parked vehicles: src/traffic.js */, marks, vehicles, boards, tufts, signs, level: [[1584.6, 1594, -12.9, 0, -7.6], [1594, 1620, -12.9, 0, -14.6], [1620, 1653.4, -12.9, 0, -7.6], [1584.6, 1607.2, 0, 12.9, -7.6], [1607.2, 1642.8, 0, 12.9, -14.6], [1642.8, 1653.4, 0, 12.9, -7.6], [1590, 1624, -260, -12.9, -14.6], [1604, 1652, 12.9, 260, -14.6]], banks: [[1500, 1540, -12.6, -19, -13.9], [1540, 1660, -13.6, -20, -14.6], [1660, 1745, -13.6, -20, -13], [1745, 1812, -12.4, -17, -12.6], [1500, 1540, 12.6, 19, -13.9], [1540, 1700, 13.6, 20, -14.6], [1700, 1760, 13.6, 20, -13.9], [1760, 1810, 12.4, 17, -13.2], [1810, 1866, 11.4, 15, -12.7]] });
