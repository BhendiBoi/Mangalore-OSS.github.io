// NH 66 at Lohith Nagar, up to the meeting point with the next piece: covers, dust, weeds, vehicles that stood there. Placed by eye along measured lines: ESTIMATED. Street View, May 2025, looked at 2026-12-29.
import { put } from '../anegundi1/street.js';
import { lie, tidy, greens } from '../kuntikan1/street.js';
import { railings, tar } from '../kuntikanfly1/street.js';
import RECORDS from '../../data/street/kuntikanfly6.json' with { type: 'json' };
import { A, row } from '../kuntikanfly3/axis.js';
import { looks } from '../kuntikanfly3/looks.js';
import { car, DUST, EARTH, GRASS, LEAF, WHITE } from '../kuntikanfly3/street.js';

export const VERGE = [[row([[760, 9.6], [780, 9.5], [799, 9.6]]), 1, 0.36, 0.25], [row([[760, 16.4], [780, 16.6], [798, 15.8]]), 1.6, 0.44, 0.25], [row([[760, -10.5], [776, -10.4], [790, -9.8]]), 1, 0.4, 0.3], [row([[824, 10.6], [845, 10.4], [870.8, 10.2]]), 1.1, 0.3, 0.3], [row([[830, -10.4], [850, -10.4], [870.8, -10.3]]), 1.6, 0.4, 0.4], [row([[804, -13], [816, -11.4], [824, -10.6]]), 1.2, 0.3, 0.5]];
export const withStreet = (P) => {
  lie(P, { 'kuntikanfly6-1': [10, 10, 4], 'kuntikanfly6-west': [2.9, 2.9, 4], 'kuntikanfly6-east': [3, 3.2, 4], 'kuntikanfly6-lane': [2.5, 2.5, 5], 'kuntikanfly6-side': [1.8, 1.8, 4] }); for (const R of P.roads) if (R.median) R.median.own = true;
  put(P, { seed: 8960, records: RECORDS, own: () => false,
    cleared: [...[770, 795, 820, 845, 862].flatMap((u) => [[-46, 22], [-22, 20], [0, 22], [22, 20], [46, 24]].map(([r, d]) => [...A(u, r), d]))],
    standing: [car('suv', 764.6, -17, 172, { color: '#e2e3e1' }), car('van', 770.4, -17.6, 176, { color: '#d9a83a' }), car('van', 818.6, -12.4, 176, { color: '#e6e4de' }), car('hatch', 806.6, 17.2, 30, { color: '#e9eae8' })],
    marks: [...tar(P, ['kuntikanfly6-1', 'kuntikanfly6-east', 'kuntikanfly6-west'], 'rgba(50,51,53,.72)'), ...[[[[760, 10], [786, 9.9], [800, 8.4]], 0.85], [[[760, 15.2], [786, 15.2], [800, 13.8]], 0.6]].map(([L, a]) => ['paint', row(L), { w: 0.12, a, c: WHITE }]), ...VERGE.map(([L, w]) => ['silt', L, { w: w + 0.5, a: 0.95, c: GRASS }]), ['silt', row([[760, -18], [790, -17.4], [806, -15]]), { w: 3.4, c: EARTH }], ['silt', row([[760, -16.4], [800, -14]]), { w: 1.4, c: LEAF }], ['silt', row([[812, 9.4], [845, 9.5], [870.8, 9.5]]), { w: 0.8, c: '176,160,138' }], ['silt', row([[812, -9.2], [870.8, -9.4]]), { w: 0.8, c: DUST }],
      ...[[[772, 3], [780, 4.4], [790, 3.4], [800, 4.8]], [[812, 3], [820, 5], [830, 4], [842, 5.4]], [[826, 6.4], [834, 7.6], [844, 6.8]], [[848, 3], [856, 4.6], [866, 3.8]], [[836, -3], [844, -4.6], [854, -3.6]], [[824, 2.4], [825.6, 8]]].map((L) => ['crack', row(L), { w: 0.04 }])],
    green: [[row([[760, 9.6], [799, 9.6]]), 0.7, 0.8, 0.4], [row([[760, 18], [780, 18.2], [800, 17.4]]), 1.8, 2, 0.8, ['fine', 'vine', 'broad']], [row([[760, 21.6], [776, 22]]), 5, 2, 1.4, ['fine', 'broad', 'fine', 'vine']], [row([[778, 22], [800, 21]]), 3, 1.2, 0.8, ['vine', 'fine', 'broad']], [row([[762, -20.6], [780, -20]]), 2.6, 2, 1, ['broad', 'vine', 'fine']], [row([[788, -18.6], [804, -17.4], [820, -14.6]]), 2.4, 2.2, 1, ['broad', 'vine', 'broad', 'fine']], [row([[788, -23], [822, -20]]), 5, 1.6, 1.4, ['broad', 'vine', 'broad', 'fine']], [row([[830, -12.6], [850, -12.4], [870.8, -12.4]]), 2.4, 2.6, 1, ['broad', 'fine', 'vine', 'broad']], [row([[832, -16.4], [870.8, -16]]), 5, 1.8, 1.6, ['broad', 'vine', 'broad', 'fine']],
      [row([[823, 12.6], [846, 12.2], [870.8, 12]]), 1.6, 3.2, 1, ['fine', 'vine', 'fine', 'fine']], [row([[826, 14.6], [848, 14.2], [870.8, 14]]), 3, 4, 1.2, ['fine', 'fine', 'vine', 'fine']], [row([[830, 20], [870.8, 19]]), 6, 1.6, 1.8, ['broad', 'fine', 'vine', 'broad']], [row([[800, 17], [806, 15]]), 1.4, 1.4, 0.6, ['fine', 'vine']]] });
  const D = { kgflatwhite: 1.1, kgredlow: -1.3 }; for (const b of P.buildings) if (D[b.id]) b.dh = D[b.id]; greens(P); tidy(P); looks(P); railings(P); return P;
};
