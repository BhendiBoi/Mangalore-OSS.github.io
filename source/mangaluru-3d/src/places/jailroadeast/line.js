// The street's own measure for build.js and street.js: s metres along Jail Road from the bend where the place jailroad ends, t metres to the right of the middle of the road. The points lie on a smooth curve through the middle as read from Street View and OpenStreetMap (place.json): ESTIMATED, to about half a metre.
/** Middle of the road at equal steps: [e, n]. */
const MID = [[-90.2,251.8], [-85.39,255.23], [-81.19,259.39], [-77.22,263.78], [-73.34,268.24], [-69.46,272.71], [-65.54,277.13], [-61.54,281.49], [-57.54,285.85], [-53.62,290.28], [-49.74,294.74], [-45.88,299.22], [-42.04,303.72], [-38.18,308.2], [-34.35,312.71], [-30.64,317.32], [-27.16,322.1], [-23.85,327], [-20.56,331.91], [-17.24,336.8], [-13.93,341.71], [-10.63,346.61], [-7.22,351.45], [-3.8,356.28], [-0.82,361.38], [1.3,366.89], [2.89,372.59], [4.58,378.26], [6.22,383.94], [7.96,389.59], [10.42,394.96], [12.41,400.52], [13.59,406.31], [14.07,412.21], [14.54,418.1], [15,424]], STEP = 5.9146;
const part = (s) => { const u = Math.max(0, Math.min(MID.length - 1.001, s / STEP)), i = Math.floor(u), [a, b] = [MID[i], MID[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a, b, u - i, (b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
/** Point [e, n] at s, t. */
export const road = (s, t = 0) => { const [a, b, u, x, y] = part(s); return [a[0] + (b[0] - a[0]) * u + y * t, a[1] + (b[1] - a[1]) * u - x * t]; };
/** Compass direction of the road at s, degrees. */
export const compass = (s) => { const [, , , x, y] = part(s); return (Math.atan2(x, y) * 180 / Math.PI + 360) % 360; };
/** Points along the road from s0 to s1. */
export const line = (s0, s1, t, step = 3) => { const r = [road(s0, t)]; for (let s = s0 + step; s < s1 - 0.5; s += step) r.push(road(s, t)); r.push(road(s1, t)); return r; };
