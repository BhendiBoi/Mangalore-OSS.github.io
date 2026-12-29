// The street's own measure for build.js and street.js: the middle of Jail Road between its two kerbs, as pvs-jail (mgroad.data.js) and jail-0 (jailroad) have it, by metres east; t metres to the right, which is south.
const MID = [[-386.8, 251], [-376, 252.8], [-366, 252.5], [-357, 252.6], [-345, 252.9], [-335, 252.9], [-324.5, 252.5], [-314, 251.6], [-303.8, 250.3], [-293.5, 248.9], [-283.8, 247.3], [-272, 245.1], [-262, 243.2], [-251.6, 242.1], [-239.6, 241.3]];
/** Point [e, n] t metres south of the middle where the road passes e. */
export const at = (e, t = 0) => { const k = MID.findIndex((p, i) => i && p[0] >= e), i = k < 1 ? MID.length - 1 : k, [a, b] = [MID[i - 1], MID[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / L, y = (b[1] - a[1]) / L, u = (e - a[0]) / (b[0] - a[0]); return [+(e + y * t).toFixed(2), +(a[1] + (b[1] - a[1]) * u - x * t).toFixed(2)]; };
/** Points along the road between two of them. */
export const run = (e0, e1, t, step = 5) => { const r = [at(e0, t)]; for (let e = e0 + step; e < e1 - 1; e += step) r.push(at(e, t)); r.push(at(e1, t)); return r; };
