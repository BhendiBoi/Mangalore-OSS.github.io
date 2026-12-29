// Slope of the hill at Kapikad: grass and fallen leaves instead of bare earth, and the plants that fill the ground between the houses (green.js), made up: ESTIMATED, not counted, in no record.
export const inside = (p, e, n) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > n) !== (p[j][1] > n) && e < (p[j][0] - p[i][0]) * (n - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
/** The hill and both sides of Anegundi Road: [outline, share of palms among the trees]. */
export const COVER = [
  [[[-236, 1676], [-100, 1676], [-86, 1668], [-60, 1662], [-20, 1644], [20, 1624], [70, 1608], [110, 1604], [150, 1622], [196, 1650], [196, 1736], [200, 1826], [60, 1828], [-90, 1812], [-236, 1760]], 0.62],
  [[[-222, 1664], [-100, 1658], [-56, 1650], [-20, 1636], [24, 1614], [104, 1594], [112, 1570], [40, 1566], [-60, 1562], [-222, 1580]], 0.5],
  [[[-362, 1676], [-236, 1676], [-236, 1760], [-362, 1742]], 0.5], [[[-362, 1650], [-222, 1660], [-222, 1584], [-362, 1588]], 0.55],
  [[[196, 1640], [240, 1640], [242, 1826], [200, 1826], [190, 1750]], 0.45],
];
export const withStreet = (P) => Object.assign(P, { computers: true, late: true, seed: 7980, turf: COVER.map(([p]) => p), filling: 'khfilling', cleared: COVER.flatMap(([p]) => { const C = [], E = p.map((v) => v[0]), N = p.map((v) => v[1]); for (let e = Math.min(...E); e < Math.max(...E); e += 24) for (let n = Math.min(...N); n < Math.max(...N); n += 24) if (inside(p, e, n)) C.push([e, n, 17.5]); return C; }) });
