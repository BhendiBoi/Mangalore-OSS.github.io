// The street's own measure for build.js and street.js: the middle of the divider of MG Road, from the end of pvs-mg-15 (mgroad.north.js) to the tip of the island before the circle; s metres along it, t metres to the right, which is east. And the middle of the garden in the circle.
const MID = [[-935.4, 1237.6], [-947, 1240.4], [-960, 1243.6], [-970.5, 1246.1], [-980.2, 1249], [-990, 1253.6], [-998.8, 1259.7], [-1006.9, 1266.8], [-1013.4, 1274.8], [-1018.6, 1283.4], [-1023.2, 1292], [-1029.4, 1304.4], [-1041, 1327.4], [-1052.8, 1351.1], [-1061.3, 1368.6], [-1070.2, 1386.8], [-1078.4, 1402.4]];
const SUM = MID.reduce((o, p, i) => (o.push(i ? o[i - 1] + Math.hypot(p[0] - MID[i - 1][0], p[1] - MID[i - 1][1]) : 0), o), []);
/** Point [e, n] s metres along the middle, t metres to the right of it. */
export const at = (s, t = 0) => { const k = SUM.findIndex((x, j) => j && x >= s), i = k < 1 ? MID.length - 1 : k, [a, b] = [MID[i - 1], MID[i]], L = SUM[i] - SUM[i - 1], x = (b[0] - a[0]) / L, y = (b[1] - a[1]) / L, u = s - SUM[i - 1]; return [+(a[0] + x * u + y * t).toFixed(2), +(a[1] + y * u - x * t).toFixed(2)]; };
/** Points along the road between two of them. */
export const run = (s0, s1, t, step = 5) => { const r = [at(s0, t)]; for (let s = s0 + step; s < s1 - 1; s += step) r.push(at(s, t)); r.push(at(s1, t)); return r; };
/** Compass direction in which the road goes at s. */
export const way = (s) => { const [a, b] = [at(Math.max(0, s - 1)), at(s + 1)]; return (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 360) % 360; };
export const O = [-1090.3, 1419];
/** Point r metres from the middle of the garden in the compass direction deg. */
export const ring = (r, deg) => [+(O[0] + Math.sin(deg * Math.PI / 180) * r).toFixed(2), +(O[1] + Math.cos(deg * Math.PI / 180) * r).toFixed(2)];
