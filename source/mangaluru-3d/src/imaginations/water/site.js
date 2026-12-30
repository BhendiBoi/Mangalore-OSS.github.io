// The imagined water metro at Sultan Battery: every place and size as numbers. Nothing is drawn here, so scripts/check-water.mjs can test it without a browser.
//
// REAL, read off pictures (looked at on 29 December 2026; the pictures are only looked at, never used):
//   from above     satellite view, centre 12.8896 N 74.8205 E, 0.58 m for each point: https://www.google.com/maps/@12.8896,74.8205,300m/data=!3m1!1e3
//   ferry square   https://www.google.com/maps/@?api=1&map_action=pano&pano=CIHM0ogKEICAgIDuw9KXswE&heading=60&pitch=5&fov=90 (also 265 and 355), August 2022
//   tower          https://www.google.com/maps/@?api=1&map_action=pano&pano=CIHM0ogKEICAgICE5_SHpgE&heading=270&pitch=5&fov=90, July 2016
//   road and hall  https://www.google.com/maps/@?api=1&map_action=pano&pano=CM0RYn85WrMYRJRhJUJOTQ&heading=275&pitch=5&fov=90, May 2025
//   end of road    https://www.google.com/maps/@?api=1&map_action=pano&pano=7lrvqRwqdNE5-LE6kJx4rQ&heading=285&pitch=5&fov=90, May 2025
//   sand, bank     pano=CIHM0ogKEICAgICEsM_jygE heading 290, November 2017; pano=CIHM0ogKEICAgIDEy4S_zQE heading 300, September 2017
// ESTIMATED: all heights above the water, the far ends of the river, the depth of the river (nobody publishes it).
// IMAGINED: the station, the pontoon, the boats and the people. No official design exists; this one is ours and nobody's plan.
//
// Metres. e east, n north, h up from the middle water level; three.js x = e, y = h, z = -n. Here e and n count from the corner of the station, not from the city's origin.
export const ZERO = { lat: 12.8889761, lon: 74.8202889 }, PER = [108530, 110620]; // corner of the station; metres for one degree, the city's own numbers
export const local = (lat, lon) => [(lon - ZERO.lon) * PER[0], (lat - ZERO.lat) * PER[1]];
export const globe = (e, n) => [ZERO.lat + n / PER[1], ZERO.lon + e / PER[0]];
/** A point of the picture from above. */
export const px = (x, y) => [(x - 560.5) * 0.58, (494 - y) * 0.58], line = (...a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(px(a[i], a[i + 1])); return o; };

/** Middle of the watchtower as the protection is measured from it, and where its round body is drawn: in the picture from above it lies some 7 m further north-east. */
export const TOWER = { mid: local(12.8896981, 74.8210911), drum: px(719, 348), r: 8.5, H: 5.8, ramp: [px(719, 348), px(753, 377)] }, KEEP_OFF = 115;
/** The height is ESTIMATED: nobody publishes it. From the angles in the picture of July 2016, with a round body 17 m wide and a camera 1.7 to 2.4 m up, the top comes out 4.5 to 6.6 m above the ground; the length of the ramp seen from above (17 m) fits a camera 2.1 to 2.3 m up, so about 5.8 m. The brief reckons with 8.80 m above the water, which would need a tower of 7 m. */
export const LIMIT = 8.8;

/** The bank on this side, from upstream to downstream, and the far one. */
export const NEAR = line(1290, -700, 1180, -420, 1110, -160, 1078, 0, 1058, 60, 1046, 120, 1016, 172, 960, 200, 900, 232, 838, 258, 796, 262, 756, 265, 742, 279, 716, 287, 690, 299, 664, 322, 640, 334, 624, 356, 606, 380, 594, 398, 588, 414, 582, 430, 570, 448, 563, 464, 560, 480, 559, 500, 560, 520, 562, 545, 562, 570, 567, 600, 575, 625, 583, 652, 591, 684, 597, 715, 602, 760, 606, 830, 604, 930, 596, 1080, 580, 1300, 560, 1600);
export const FAR = line(900, -800, 760, -470, 640, -270, 520, -110, 438, 0, 402, 46, 374, 76, 355, 110, 330, 130, 302, 142, 290, 172, 272, 216, 246, 262, 238, 300, 216, 350, 196, 385, 181, 416, 172, 452, 167, 512, 148, 526, 120, 546, 100, 584, 86, 640, 74, 700, 58, 770, 20, 900, -50, 1090, -130, 1300, -230, 1600);
const seg = (P, e, n) => { let best = 1e9, side = 1, at = 0, s = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], x = b[0] - a[0], y = b[1] - a[1], L = Math.hypot(x, y), t = Math.max(0, Math.min(1, ((e - a[0]) * x + (n - a[1]) * y) / (L * L))), d = Math.hypot(e - a[0] - t * x, n - a[1] - t * y); if (d < best) { best = d; side = Math.sign(x * (n - a[1]) - y * (e - a[0])) || 1; at = s + t * L; } s += L; } return { d: best, side, at }; };
/** Metres inland from the bank on this side (minus: over the river), and from the far bank. */
export const inland = (e, n) => { const q = seg(NEAR, e, n); return q.d * q.side; }, beyond = (e, n) => { const q = seg(FAR, e, n); return -q.d * q.side; };
const ss = (v, a, b) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;

// ---- the station. Its own axes: x along the river (downstream), z out over the water, both from the corner nearest to the tower. It leaves the bank at ten degrees. The house itself: plan.js.
export const TURN = 10 * Math.PI / 180, DECK = 1.75;
export const toWorld = (x, z) => [-Math.sin(TURN) * x - Math.cos(TURN) * z, -Math.cos(TURN) * x + Math.sin(TURN) * z];
export const toStation = (e, n) => [-Math.sin(TURN) * e - Math.cos(TURN) * n, -Math.cos(TURN) * e + Math.sin(TURN) * n];
/** rotation.y of a three.js group that stands on these axes */
export const YAW = -Math.PI / 2 - TURN;
/** Tiles after IS 654 (410 x 235 mm, about 320 x 210 mm of each to be seen). They hang upright in front of the glass as a sunscreen. */
export const TILE = { L: 0.41, W: 0.235, show: 0.32, wide: 0.21 };
/** The gangway: from its hinge on the floor to its foot on the pontoon. 24 m, so that it is never steeper than 1 in 12. */
export const GANG = { x0: 10.3, x1: 34.3, z0: 12.12, z1: 14.5 }; GANG.z = (GANG.z0 + GANG.z1) / 2; GANG.w = 2.1;
export const PONTOON = { x0: 15.2, x1: 51.2, z0: 15.12, z1: 21, free: 0.8, deep: 1.5 };
PONTOON.bay = [34.3, 38.9]; // where the gangway lands
/** Tide: 1.22 m between high and low water at springs (Dora et al., Current Science, 25 October 2014, read in a search result only). Twice a day; when, is made up. */
export const TIDE = 1.22, tideAt = (hour) => TIDE / 2 * 0.86 * Math.cos((hour - 16.6) / 12.42 * 2 * Math.PI);
export const slopeAt = (h) => (DECK - (h + PONTOON.free)) / (GANG.x1 - GANG.x0);

// ---- today's square, from the three pictures taken at one spot: [compass bearing, metres]
export const EYE = px(591.6, 426.6), from = (deg, m) => [EYE[0] + Math.sin(deg * Math.PI / 180) * m, EYE[1] + Math.cos(deg * Math.PI / 180) * m];
export const REDWALL = [from(265, 8.1), from(280, 5.1), from(301, 4.5), from(315, 4.5), from(332, 5.2), from(355, 7), from(3, 9.2), from(10, 10.5), from(17, 13.7), from(23, 18.8), from(28, 30), from(30, 45)];
export const SQUARE = [...REDWALL, from(38, 42), from(45, 27), from(60, 22), from(85, 22), from(88, 13.4), from(97.7, 12.6), from(117, 12.2), from(135, 10), from(170, 8), from(207, 5.6), from(235, 6.5)];
/** The level way from the square to the station: paving, no roof. It keeps to the gap between the houses by the water. */
export const WAY = [from(180, 6), px(591, 450), px(592, 468), px(592, 484), toWorld(0.6, -11.4), toWorld(4.4, -8.4), toWorld(9, -7.2)];

/** Outside the red wall runs a strip of grass on an edge of old masonry that drops straight into the water (P5, P6). Metres from the red wall towards the river; undefined where there is no such edge. */
export const QUAYSIDE = 1.9, quayAt = (e, n) => { if (Math.abs(e - EYE[0]) > 70 || Math.abs(n - EYE[1]) > 70) return undefined; const q = seg(REDWALL, e, n), a = REDWALL[0], z = REDWALL[REDWALL.length - 1], end = Math.min(Math.hypot(e - a[0], n - a[1]), Math.hypot(e - z[0], n - z[1])); return end < q.d + 0.02 ? undefined : q.d * q.side; };
/** Height of the ground, and of the river bed. */
export function ground(e, n) {
  const w = quayAt(e, n); if (w > 0 && w < 9) return w < QUAYSIDE ? 1.66 : Math.min(bed(e, n), -1.1 - 0.1 * w); return bed(e, n);
}
function bed(e, n) {
  const d = inland(e, n), f = d < 0 ? beyond(e, n) : -1e9; if (f > -2) return mix(-1.6, 1.5, ss(f, -2, 7)) + 0.5 * ss(f, 10, 80);
  const [x, z] = toStation(e, n), quay = ss(Math.hypot(Math.max(0, -x - 6, x - 34), 0), 22, 4), wide = mix(4.5, 0.7, quay), land = 1.72 + 0.9 * ss(d, 14, 70) + 0.9 * ss(d, 70, 200) + 0.05 * Math.sin(e * 0.31) * Math.sin(n * 0.27) * ss(d, 6, 20);
  const k = ss(d, -wide, wide * 0.35); void z; return mix(-1.4 - 2.4 * ss(-d, 6, 60), land, k);
}
/** Deep water for the boats: at least so far from either bank. */
export const deep = (e, n) => Math.min(-inland(e, n), -beyond(e, n));
