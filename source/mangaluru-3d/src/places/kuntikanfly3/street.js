// The north-west foot of the Kuntikan flyover: covers, dust, weeds, vehicles that stood there. Placed by eye along measured lines: ESTIMATED. Street View, May and June 2025, looked at 2026-12-29.
import { put } from '../anegundi1/street.js';
import { lie, tidy, greens } from '../kuntikan1/street.js';
import { railings, tar } from '../kuntikanfly1/street.js';
import RECORDS from '../../data/street/kuntikanfly3.json' with { type: 'json' };
import { A, row, way } from './axis.js';
import { looks } from './looks.js';

export const DUST = '158,138,114', LEAF = '112,84,56', EARTH = '140,100,76', RED = '156,94,66', GRASS = '92,104,56', WHITE = 'rgba(222,220,212,.86)';
/** Vehicle at u, r; turn: degrees from the way of the highway. */
export const car = (kind, u, r, turn, o) => [kind, ...A(u, r), (way(u) + turn + 360) % 360, o];
/** Grass blade by blade: [line, how wide, how high, how dry]. */
export const VERGE = [[row([[580, 9.5], [600, 9.4], [620, 9.4], [640, 9.4]]), 0.9, 0.3, 0.15], [row([[580, -10], [610, -10.4], [640, -10.6]]), 1.1, 0.34, 0.25], [row([[582, 11], [606, 11], [640, 10.8]]), 0.6, 0.26, 0.25], [row([[596, -17.6], [640, -17.4]]), 1.4, 0.5, 0.2]];
export const withStreet = (P) => {
  lie(P, { 'kuntikanfly3-1': [9.8, 9.7, 3], 'kuntikanfly3-west': [2.9, 2.9, 4], 'kuntikanfly3-east': [3.2, 3.6, 5] }); for (const R of P.roads) if (R.median) R.median.own = true;
  const cars = (list) => list.map(([k, u, r, t, o]) => car(k, u, r, t, o));
  put(P, { seed: 8900, records: RECORDS, own: (t) => /^High retaining wall|^End of the high|^Side of the drive|^Wall of laterite grown|^Plain wall of concrete/.test(t),
    cleared: [...[500, 525, 550, 575, 600, 625, 640].flatMap((u) => [[-46, 22], [-22, 20], [0, 22], [22, 22], [46, 24]].map(([r, d]) => [...A(u, r), d])), [-262, 2816, 30]],
    standing: cars([['suv', 605, 20, 78, { color: '#5c6468' }], ['hatch', 609, 20.2, 82, { color: '#e9eae8' }], ['hatch', 612.6, 20.4, 96, { color: '#e4e5e3' }], ['suv', 616.4, 20.2, 84, { color: '#9c2f2c' }], ['suv', 620.6, 20.2, 92, { color: '#eceded' }], ['sedan', 625, 20, 98, { color: '#dfe0dd' }], ['scooter', 629, 19.4, 80, { i: 1 }], ['scooter', 630.4, 19.4, 86, { i: 2 }], ['suv', 633.4, 19.8, 88, { color: '#33373b' }], ['hatch', 636.4, 19.8, 92, { color: '#a32f2f' }], ['suv', 639.2, 19.8, 86, { color: '#c4c8c8' }],
      ['auto', 592.6, 21.6, 40, { i: 0 }], ['auto', 596, 20.6, 170, { i: 2 }], ['auto', 599, 20.4, 172, { i: 1 }], ['hatch', 584.6, 21, 82, { color: '#35506f' }], ['hatch', 581, 21.4, 88, { color: '#c94b2f' }], ['van', 577, 21.6, 84, { color: '#e2e3e1' }], ['auto', 573.4, 20, 60, { i: 3 }], ['hatch', 570, 19.8, 78, { color: '#a32f2f' }], ['van', 566.6, 20.2, 84, { color: '#e6e7e6' }], ['hatch', 563, 20, 82, { color: '#dfe0dd' }], ['truck', 557, 22, 100, { color: '#a5382f' }], ['truck', 545.6, 22.6, 176, { color: '#3b4f7a' }], ['hatch', 536, 21, 84, { color: '#e9eae8' }], ['suv', 532.4, 21, 88, { color: '#e2e3e1' }], ['ace', 528.6, 21.4, 92, { color: '#d9d6c6' }], ['hatch', 541, 26.6, 82, { color: '#8d9293' }], ['suv', 537, 26.8, 88, { color: '#35506f' }], ['hatch', 533, 26.8, 90, { color: '#33373b' }], ['hatch', 529, 26.6, 84, { color: '#c4c8c8' }],
      ['hatch', 588, -18.4, 100, { color: '#a32f2f' }], ['sedan', 591.4, -18.6, 96, { color: '#6c7375' }], ['hatch', 597, -17.2, 170, { color: '#c4c8c8' }]]),
    marks: [...tar(P, ['kuntikanfly3-1', 'kuntikanfly3-east'], 'rgba(50,51,53,.72)'), ...tar(P, ['kuntikanfly3-west'], 'rgba(60,59,57,.66)'), ...[[[[580, 12.05], [600, 11.95], [620, 11.7], [640, 11.35]], 0.85], [[[588, 17.2], [610, 17], [640, 16.6]], 0.6], [[[582, -11.9], [610, -11.7], [640, -11.6]], 0.35]].map(([L, a]) => ['paint', row(L), { w: 0.12, a, c: WHITE }]), ...VERGE.slice(0, 3).map(([L, w]) => ['silt', L, { w: w + 0.5, a: 0.95, c: GRASS }]),
      ['silt', row([[524, 18], [560, 18], [602, 17.8]]), { w: 1.6, c: DUST }], ['silt', row([[562, -11.6], [580, -13]]), { w: 2, c: RED }], ['silt', row([[584, -17], [612, -17.2], [640, -17.2]]), { w: 1.4, c: EARTH }], ['silt', row([[582, 8.9], [640, 9]]), { w: 0.4, c: DUST }], ['silt', row([[530, 21], [592, 22]]), { w: 5, c: EARTH }],
      ['crack', row([[588, 4], [594, 5.4], [600, 4.6], [607, 5.8]]), { w: 0.04 }], ['crack', row([[612, 3], [618, 4.4], [626, 3.6]]), { w: 0.04 }]],
    green: [[row([[582, 9.5], [610, 9.4], [640, 9.3]]), 0.7, 0.7, 0.36], [row([[582, -10.4], [640, -10.6]]), 0.7, 0.5, 0.4], [row([[596, -19.6], [618, -19.6], [640, -19.4]]), 2.6, 2.2, 1, ['broad', 'vine', 'fine', 'broad']], [row([[606, -23.6], [640, -23]]), 4, 1.4, 1.5, ['broad', 'vine', 'broad']], [row([[497, -20.6], [520, -18.6], [546, -16.2]]), 1.2, 2.4, 0.6, ['vine', 'broad', 'fine', 'vine']], [row([[498, -24], [545, -20.6]]), 4, 1.6, 1.2, ['broad', 'fine', 'vine', 'flower']], [row([[580.6, -15.6], [585.6, -17]]), 1.6, 2.6, 0.9, ['broad', 'vine']], [row([[566, -13.6], [580, -14.6]]), 0.8, 1, 0.36]] });
  for (const b of P.buildings) if (/^kgsheds|^kgshedtwo|^kggarage/.test(b.id)) b.onPosts = true; for (const b of P.buildings) if (/^kgshed/.test(b.id)) b.dh = 1.3; greens(P); tidy(P); looks(P); railings(P); return P;
};
