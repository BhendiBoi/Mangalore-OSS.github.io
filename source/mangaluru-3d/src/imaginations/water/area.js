// The real Sultan Battery area as numbers: what lies where today, read off pictures. Nothing imagined stands in this file, and nothing is drawn here.
// SOURCES, all looked at on 29 December 2026; the links stand in site.js:
//   A  from above, 0.58 m for each point; places are given as points of that picture, so each can be looked up again
//   P1 tower, July 2016 · P2 road and hall, May 2025 · P3 sand, November 2017 · P4 P5 P6 square, August 2022 · P7 end of the road, May 2025 · P8 bank, September 2017
// Sizes in the plan come from A (good to a metre or two), heights from the angle in a picture and the height of the camera (good to a tenth or so near by). Heights of houses that no picture shows are ESTIMATED.
import { px, line, from } from './site.js';

/** Ground by kind. Later ones lie on top. What is not named is green. A, colours after P3, P4, P7. */
export const GROUND = [
  ['earth', line(588, 436, 596, 414, 612, 397, 636, 372, 662, 346, 672, 326, 664, 314, 688, 301, 718, 284, 744, 278, 758, 262, 800, 261, 830, 262, 832, 288, 814, 306, 815, 328, 836, 340, 836, 360, 812, 366, 770, 370, 752, 382, 704, 398, 670, 412, 640, 414, 610, 416, 600, 436)], // open ground round the tower, down to the water
  ['earth', line(694, 428, 700, 404, 722, 391, 760, 376, 806, 366, 810, 398, 828, 418, 800, 427, 782, 443, 756, 453, 742, 462, 726, 441, 702, 435)], // field of the temple
  ['earth', line(812, 330, 836, 328, 842, 366, 806, 372)],
  ['paved', line(809.3, 354.5, 800.8, 339.6, 803, 334.5, 811, 331, 822, 328, 836, 340, 850, 349, 850, 358, 838, 360, 824, 357)], // worn blocks from the road to the water (P7)
  ['earth', line(736, 456, 752, 452, 756, 480, 742, 480)], ['earth', line(684, 520, 706, 540, 692, 600, 682, 600)],
  ['sand', line(563, 470, 588, 474, 597, 484, 603, 500, 598, 521, 563, 522)], // boats lay here in P3
  ['earth', line(566, 455, 600, 455, 604, 486, 590, 476, 566, 468)],
  ['sand', line(634, 478, 669, 451, 686, 485, 684, 560, 680, 652, 612, 657, 604, 610, 601, 522, 612, 504)], // open ground of Boloor Park
  ['hard', line(626, 552, 656, 552, 656, 633, 626, 633)], ['hard', line(615, 527, 637, 527, 637, 551, 615, 551)], ['hard', line(657, 505, 682, 505, 682, 570, 657, 570)], // courts
];
/** Lanes: points, width in metres, kind. */
export const LANES = [
  [line(590, 444, 591, 462, 598, 484, 602, 500, 593, 525, 589, 552, 593, 580, 599, 620, 604, 660, 612, 700, 617, 760, 622, 900), 4.6, 'earth'], // along the river
  [line(590, 453, 630, 452, 670, 444), 4, 'earth'], [line(603, 497, 640, 474, 668, 456), 4.6, 'earth'], [line(680, 654, 722, 644), 3.6, 'sand'], [line(626, 696, 664, 672), 2, 'sand'], [line(646, 706, 666, 670), 2, 'sand'],
  [line(736, 500, 740, 540, 737, 600, 737, 668), 3, 'hard'], [line(968, 440, 975, 520, 990, 560), 3.4, 'hard'], [line(1060, 420, 1068, 470, 1082, 495), 3.4, 'hard'], [line(1072, 452, 1190, 436), 3, 'hard'],
];
/** Sulthan Bathery Road. The middle strip is concrete, 6.5 m wide; red earth lies on both sides, 13.7 m from kerb to kerb; footpaths and walls beside the hall (P2, measured from its angles). */
export const ROAD = line(1290, 356, 1200, 349, 1100, 338, 1050, 331, 1010, 332, 960, 339, 930, 344, 870, 354, 836, 356), ROADBOOK = { conc: 6.5, kerb: 6.85, wall: 8.2, from: 270, to: 452 /* where kerbs, footpaths and walls run, in points along the road */ };
/** The long hall by the road with old Mangalore tiles: five ridges side by side (A), posts every 4 m, a blue wall 1.8 m high, eaves at 2.55 m (P2). */
export const HALL = { at: px(911, 308), w: 25, d: 27.5, yaw: 0.165, ridges: 5, eave: 2.55, wall: 1.8, bay: 4 };

/** Roofs (A): middle, width east-west and depth north-south in points, turn, kind of roof, height of the wall, colour of the wall. */
const T = 'tile', R = 'red', G = 'grey', B = 'blue', W = 'white', F = 'flat';
export const ROOFS = [
  [610, 445, 18, 13, 0.24, T, 2.9, '#d6adbb'], // pink house behind the painted boat (P4)
  [615, 467, 10, 13, 0, T, 2.8], [576, 468, 11, 11, 0.15, T, 2.7], [572, 542, 13, 28, -0.04, R, 3],
  [667, 609, 21, 73, -0.02, B, 5.5, '#a9adb0'], [687, 640, 18, 16, 0, B, 3.6, '#a9adb0'], [710, 607, 21, 45, -0.02, W, 5, '#b9b4a6'], [730, 609, 17, 45, -0.02, W, 5, '#b9b4a6'],
  [785, 499, 35, 18, 0, R, 4.2, '#d8b48c'], [776, 523, 51, 30, 0, R, 5, '#d8b48c'], [800, 467, 33, 25, -0.2, R, 4.4, '#c96a52'], [748, 487, 13, 25, 0.1, T, 3.4, '#d8b48c'], // temple
  [805, 291, 19, 17, 0.08, W, 3.2, '#cfcabd'], // boat club
  [1008, 351, 20, 17, 0.05, R, 3.2], [961, 385, 12, 17, 0.3, T, 3], [990, 378, 17, 17, 0.1, G, 3], [1043, 368, 8, 13, 0.1, T, 2.8], [1078, 412, 20, 17, 0.12, T, 3], [1045, 449, 30, 22, 0.3, R, 3.4], [1047, 472, 21, 18, 0.35, R, 3.2], [1061, 467, 20, 22, 0.4, F, 3.8], [1097, 436, 31, 20, 0.15, R, 3.4], [1120, 437, 14, 22, 0.15, F, 3.6], [1146, 431, 40, 24, 0.15, R, 3.4], [1129, 462, 21, 22, 0.15, R, 3.3], [1152, 462, 22, 18, 0.15, R, 3.3], [1093, 471, 16, 19, 0.3, F, 6.4], [1107, 490, 30, 19, 0.1, G, 3.4], [1129, 488, 14, 23, 0.1, R, 3.3], [1144, 485, 15, 21, 0.15, B, 3.3], [1162, 481, 19, 21, 0.15, F, 3.5], [1008, 492, 20, 24, 0.12, R, 3.2], [1058, 492, 23, 14, 0.15, R, 3], [1020, 517, 31, 20, 0.05, T, 3.2], [1047, 523, 20, 29, 0.12, R, 3.2], [1029, 538, 23, 22, 0.08, R, 3.2], [960, 519, 23, 19, 0.05, R, 3.2], [952, 547, 24, 22, -0.4, T, 3.2], [914, 539, 17, 20, 0.6, R, 3], [1151, 512, 20, 22, 0.2, R, 3.2], [1189, 502, 18, 23, 0.25, R, 3.2], [1120, 550, 27, 20, 0.2, T, 3.2], [1169, 382, 34, 18, 0.1, R, 3.3], [1128, 395, 14, 21, 0, R, 3.2], [1145, 401, 13, 20, 0, R, 3.2], [1178, 403, 15, 16, 0.2, R, 3.2], [1184, 361, 22, 15, 0.1, R, 3.2],
  [1088, 291, 19, 28, 0.03, T, 4.6], [1103, 297, 10, 29, 0.03, F, 4], [1137, 311, 34, 35, 0, R, 4.4], [1146, 271, 26, 30, 0.1, T, 3.4], [1190, 283, 24, 15, 0, G, 3.6],
  [817, 544, 11, 13, 0, T, 2.9], [818, 569, 16, 15, 0, T, 2.9], [801, 558, 13, 15, 0, T, 2.9], [826, 602, 12, 13, 0.2, T, 2.9], [799, 597, 12, 10, 0.1, T, 2.9], [758, 617, 26, 15, 0.3, R, 3], [804, 645, 12, 19, 0, T, 2.9], [754, 655, 13, 13, 0.4, F, 3.2], [783, 688, 13, 19, 0.1, T, 2.9], [742, 722, 19, 14, 0.2, T, 2.9], [775, 557, 19, 24, 0, G, 3], [846, 526, 27, 27, 0.05, G, 3.2],
  // beyond the river: boat yards and houses
  [325, 87, 46, 40, -0.1, B, 6, '#c0c4c4'], [180, 247, 42, 24, 0.35, W, 5, '#c9b9a0'], [113, 283, 26, 24, 0.1, R, 3], [150, 88, 14, 12, 0.2, T, 2.8], [92, 285, 14, 16, 0.1, T, 2.8], [120, 470, 26, 16, 0.3, G, 3], [40, 640, 24, 16, 0.3, T, 3],
];
/** Trees that stand singly: place, height, width of the crown in metres, kind and what it is told by. "leafy" where no picture settles the kind. */
export const TREES = [
  [from(3, 8.4), 8.6, 9, 'leafy', 'P6: dark crown, long leaves, leaning trunk in the first red planter', { lean: [1.5, 0.5], slim: 0.72, tone: 0.72 }], [from(17, 12.8), 8, 8, 'leafy', 'P6: second red planter', { lean: [1.6, 0.9], slim: 0.7, tone: 0.72 }], [from(27, 24), 6, 7, 'badamroad', 'P6: flat tiers of large leaves'],
  [px(858, 344.5), 15.5, 19, 'wide', 'P2: wide, shallow, closed crown on many rising limbs, trunk beside the parked three-wheelers'], [px(838, 311), 15, 18, 'wide', 'P2: behind the hall'], [px(851, 298), 14.5, 17, 'wide', 'P2: behind the hall'], [px(869, 288), 14, 17, 'wide', 'P2: behind the hall'], [px(857, 328), 8.6, 8.4, 'leafy', 'P2: light green round crown between them'], [px(676, 421), 15, 13, 'wide', 'P7: wide crowns behind the stage'], [px(652, 419), 14, 12, 'wide', 'P7: the same'], [px(700, 398), 14, 12, 'wide', 'P7: the same'], [px(793.5, 355), 5.6, 7.6, 'badamroad', 'P7: tiers of large leaves over the left stall'], [px(789, 338.5), 9.2, 8, 'leafy', 'P7: large pale leaves behind the stalls', { slim: 0.6 }], [px(786, 349), 5.4, 5, 'leafy', 'P7: dark round crown behind the left stall'],
  ...[[612, 358, 9], [605, 374, 8], [597, 391, 8], [586, 409, 7], [630, 334, 7], [641, 322, 6], [625, 405, 9], [700, 311, 9], [727, 311, 12], [695, 290, 7], [745, 268, 6], [757, 302, 4], [797, 333, 8], [778, 360, 8], [792, 361, 8], [708, 366, 10], [690, 381, 14], [664, 388, 10], [618, 425, 9], [640, 432, 10], [662, 434, 12], [706, 452, 19], [720, 470, 19], [702, 490, 19], [722, 505, 17], [706, 516, 13], [614, 521, 5], [575, 566, 12], [592, 572, 12], [584, 611, 8], [586, 645, 12], [592, 684, 12], [586, 706, 11], [640, 666, 12], [752, 572, 14], [772, 590, 12], [800, 434, 14], [812, 448, 14]].map(([x, y, r]) => [px(x, y), Math.min(13, 4 + r * 0.58 * 0.75), r * 1.16, 'leafy', 'A']),
];
/** Woods (A): outline, metres between the trees, height, kinds. Set at random inside the outline; no tree here is a real one. */
export const WOODS = [
  [line(834, 296, 850, 266, 900, 240, 985, 192, 1046, 240, 1062, 318, 1010, 318, 960, 324, 936, 318, 932, 286, 915, 274, 888, 288, 886, 338, 846, 342), 8.5, 13, ['leafy', 'leafy', 'wide']],
  [line(822, 372, 900, 366, 960, 354, 988, 366, 950, 400, 968, 440, 966, 500, 940, 508, 880, 520, 842, 482, 826, 432, 832, 414, 818, 396), 8, 13, ['leafy', 'leafy', 'wide', 'coconut']],
  [line(664, 684, 700, 664, 736, 672, 770, 700, 800, 668, 850, 720, 850, 900, 700, 900, 652, 780, 644, 724), 8, 10, ['leafy', 'coconut', 'coconut', 'mango']],
  [line(764, 612, 800, 604, 832, 616, 832, 680, 800, 664, 768, 660), 8, 9, ['leafy', 'mango', 'coconut']], [line(862, 548, 1000, 556, 1100, 566, 1190, 540, 1190, 760, 862, 760), 10, 9, ['coconut', 'leafy', 'mango']],
  [line(1080, 500, 1140, 505, 1140, 535, 1070, 540), 8, 8, ['leafy', 'mango']], [line(1060, 180, 1190, 180, 1180, 270, 1070, 270), 9, 11, ['leafy', 'wide']],
];
/** Poles of the electricity line: place, height, arms, lamp (P4, P6, P7, P2). Between the square and the pole by the stalls only their direction shows in P4 and P7, so those three places are ESTIMATED. */
export const POLES = [[from(346, 2.7), 7.4, 0], [from(86.3, 9), 6.6, 1], [px(676, 408), 7.4, 1], [px(742, 384), 7.6, 1], [px(776, 396), 8.4, 1], [px(800.7, 353.5), 9.1, 1, 1], [px(887.5, 361.6), 8.5, 1, 1], [px(945, 356), 8.5, 1, 1], [px(1010, 347), 8.5, 1, 1]];
/** What stands at the end of the road, read off P7 (May 2025). Horizon of that picture 33 points below its middle, camera 2.5 m up: with these the tall pole comes out at 9.1 m, the usual length. Places good to a metre or so near by, two or three beyond 20 m.
 *  vehicles: kind, place, compass heading of the nose, colours. They come and go; these are the ones of that day. */
export const END = {
  eye: px(828, 361), stallA: px(794, 357), stallB: px(792.5, 346.5), board: px(799.4, 351.4),
  shades: [[px(797.6, 344), 3.8, 3.4, 2.55, 0.22, '#a29c8e', 2.3], [px(793.6, 334.6), 4.6, 2.8, 2.3, 0.25, '#a0673f', 2.45]],
  platform: [px(805.5, 332.9), px(811, 331.2), px(820, 329), px(819, 322.5), px(801.8, 327.9)],
  bamboo: [[px(796.5, 376.6), 5.3], [px(775.9, 379.1), 5.2], [px(753.7, 380.9), 5.2], [px(746, 385), 4.9], [px(738, 383.5), 5]],
  notice: px(734, 362), noticeYaw: 0.72, // P1
  drops: [[4, px(785, 480), 3.4], [5, px(792.5, 346.5), 2.6], [5, px(794, 357), 2.5], [5, px(822, 334), 6], [6, px(911, 326), 3.2], [8, px(1008, 356), 3.3], [7, px(961, 380), 3.2]],
  vehicles: [
    ['auto', px(811.6, 345.2), 246, { v: { body: '#e6e6e0', canopy: '#1f2023', band: '#d98a35' }, color: '#e6e6e0' }],
    ['tall', px(794.4, 317.9), 312, { color: '#dcdedd' }],
    ['bike', px(814.2, 338.2), 62, { color: '#a3161c' }], ['scooter', px(801.7, 324.4), 280, { color: '#1c1d20' }],
    ['scooter', px(797.6, 336.6), 232, { color: '#23407e' }], ['bike', px(795.6, 335.8), 226, { color: '#18191c' }], ['scooter', px(793.4, 335), 240, { color: '#6d7176' }], ['bike', px(791.6, 334), 230, { color: '#202226' }],
    ['scooter', px(793, 360.8), 96, { color: '#1f3f8a' }], ['bike', px(791.4, 362.4), 88, { color: '#17181b' }], ['scooter', px(789.8, 359.4), 104, { color: '#2a2c30' }],
    ['eauto', px(861, 347.6), 86, {}], ['eauto', px(868.5, 347), 88, {}], // P2: two blue three-wheelers under the wide tree
    ['bike', px(692.8, 299.3), 235, { color: '#8a1518' }], ['bike', px(690.9, 298.3), 228, { color: '#17181b' }], // P1, July 2016
  ],
};
/** Red patches in the paving of the square (P4, P5, P6). */
export const PATCHES = [[357, 2.3], [27.6, 8], [50, 7.3], [45, 17.5], [280, 2.8], [234, 3.9], [49, 5.7], [25, 6.8], [84, 6.5], [101, 9]].map(([d, m]) => from(d, m));
