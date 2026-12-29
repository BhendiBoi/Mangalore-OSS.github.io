// Anegundi Road at the foot of the hill: the land of the whole hill (land.json), covers, dust, green, vehicles that stood there. Placed by eye along measured lines: ESTIMATED. Street View, May 2025, looked at 2026-12-28.
import { put } from '../anegundi1/street.js';
import RECORDS from '../../data/street/anegundi3.json' with { type: 'json' };
import LAND from './land.json' with { type: 'json' };

const EARTH = '134,102,82', DUST = '146,134,118', GRASS = '88,98,58', LEAF = '104,84,66';
const LOW = { agres: -0.65, agcanteen: 0.05 };
/** The bed of the stream north and south of the road; its depth is ESTIMATED from the look over the parapet. */
const BED = [{ p: [[-88.4, 1669.6], [-79.6, 1668.3], [-80.6, 1675], [-87, 1683], [-99, 1690.6], [-105.4, 1691.6], [-105.6, 1687], [-97.6, 1685.6], [-90, 1679], [-87.6, 1674.4]], h: -12.5 }, { p: [[-87.8, 1660.6], [-79.8, 1659.4], [-80, 1648], [-83, 1634], [-88.4, 1634], [-87.4, 1648]], h: -12.8 }];
export const withStreet = (P) => {
  P.lands = [LAND]; for (const b of P.buildings) if (LOW[b.id]) b.dh = LOW[b.id];
  // along the old walls the hill begins right behind the wall: the ground of the road ends there
  for (const [id, a, b, c] of [['anegundi3-1', 7, 7, 12], ['anegundi3-2', 3, 3, 8], ['anegundi3-3', 2.3, 9, 1.5], ['anegundi3-4', 2, 4, 4]]) Object.assign(P.roads.find((r) => r.id === id), { flatL: a, flatR: b, blend: c });
  put(P, { seed: 7860, records: RECORDS, pads: BED, own: (t) => /^Green netting|^Tall old retaining|^Old retaining wall of laterite|^Grey sheets at the end|^Red sheets of the building|^Grey block wall between orange/.test(t),
    cleared: [[-124, 1684, 14], [-104, 1684, 18], [-86, 1676, 14], [-60, 1676, 18], [-40, 1668, 16], [-22, 1652, 14], [-140, 1650, 18], [-112, 1650, 18], [-92, 1650, 16], [-58, 1642, 22], [-28, 1630, 16], [-140, 1622, 20]],
    standing: [['hatch', -114.6, 1675.2, 14, { color: '#e8e9e7' }], ['van', -123.6, 1673.4, 272, { color: '#8fbfa6' }], ['suv', -103.4, 1669.9, 278, { color: '#e6e7e6' }], ['hatch', -101.6, 1663.2, 98, { color: '#2f4b46' }], ['hatch', -107.6, 1663.9, 98, { color: '#e4e6e6' }], ['bike', -112.4, 1664.4, 300, { i: 2 }], ['scooter', -97.2, 1671.8, 28, { i: 3 }], ['bike', -92.4, 1669.9, 30, { i: 1 }], ['scooter', -136, 1664.9, 100, { i: 1 }], ['suv', -72.6, 1665.4, 105, { color: '#eceded' }], ['hatch', -62.4, 1653.8, 200, { color: '#ecedee' }], ['hatch', -52.8, 1649.4, 196, { color: '#1f4f9c' }], ['bike', -38.6, 1645.4, 226, { i: 0 }]],
    marks: [
      ['silt', [[-134, 1674.4], [-122, 1675.4], [-111.4, 1675.2]], { w: 7, c: EARTH }], ['silt', [[-133, 1672.2], [-112, 1671.6]], { w: 1.4, c: EARTH }], ['silt', [[-98, 1670.6], [-90, 1669.2]], { w: 2.4, c: LEAF }], ['silt', [[-122, 1663.6], [-98, 1662.2]], { w: 1.2, c: GRASS }], ['silt', [[-140, 1664.6], [-129, 1664.2]], { w: 1.6, c: EARTH }],
      ['silt', [[-72, 1666.4], [-60, 1664.6], [-50, 1660.6]], { w: 2, c: GRASS }], ['silt', [[-45, 1659.2], [-34, 1654.2], [-22, 1648.6]], { w: 2.2, c: GRASS }], ['silt', [[-72, 1658.6], [-60, 1656.6], [-46, 1651.2]], { w: 1.1, c: DUST }], ['silt', [[-42, 1649.6], [-34, 1645.6], [-22, 1639]], { w: 2, c: EARTH }], ['silt', [[-47.2, 1661.6], [-49.4, 1667], [-52, 1676], [-52.6, 1684]], { w: 1.6, c: '150,118,92' }], ['silt', [[-66, 1674], [-40, 1668]], { w: 9, c: LEAF }], ['silt', [[-64, 1684], [-36, 1680]], { w: 10, c: GRASS }], ['silt', [[-112, 1656], [-98, 1656]], { w: 8, c: LEAF }],
      ['joint', [[-140, 1668.7], [-112, 1667.7], [-90, 1665.2], [-72, 1662.5], [-56, 1658.3], [-36, 1651.3], [-20, 1642.5]], { w: 0.05 }], ['stain', [[-118.8, 1665.2], [-116.4, 1664.8]], { w: 0.7 }], ['stain', [[-122, 1665.6], [-120.6, 1665.4]], { w: 0.6 }], ['crack', [[-95, 1668.6], [-92, 1667.4], [-90.6, 1668.6]], { w: 0.06 }], ['silt', [[-58, 1651.8], [-54.6, 1650.6]], { w: 5.4, c: '150,84,66' }],
    ],
    green: [[[[-121, 1663.8], [-98, 1662.2]], 0.9, 4, 0.36], [[[-71.6, 1666.2], [-60, 1664.6], [-50, 1660.8]], 1.8, 7, 0.42], [[[-44.6, 1658.8], [-34, 1654], [-22, 1648.4]], 2, 6, 0.46], [[[-80, 1657.4], [-73, 1654.4]], 0.8, 3, 0.36], [[[-36, 1641.8], [-22, 1636.4]], 1.4, 3, 0.42], [[[-134, 1662.8], [-129, 1662.8]], 1.2, 3, 0.4],
      [[[-71, 1670.4], [-62, 1669], [-55, 1667], [-51.6, 1665.6]], 1.6, 2, 1, ['vine', 'broad', 'fine']], [[[-43.6, 1662.8], [-37.4, 1660.2], [-32, 1658]], 2, 2, 1.1, ['broad', 'vine', 'fine']], [[[-66, 1674], [-40, 1669]], 7, 0.9, 0.9, ['broad', 'fine', 'banana', 'vine']], [[[-64, 1684], [-36, 1680]], 7, 0.7, 0.9, ['broad', 'fine', 'banana']],
      [[[-141.4, 1662.2], [-138.6, 1662.4]], 0.6, 1.6, 0.7, 'broad'], [[[-150, 1662.6], [-146.4, 1662.8]], 0.9, 1.6, 0.8, ['fine', 'broad']], [[[-134, 1659], [-129, 1657]], 3, 1.2, 0.9, ['banana', 'broad', 'fine']], [[[-119, 1658], [-98.6, 1657]], 5, 0.8, 0.9, ['banana', 'broad', 'fine', 'broad']], [[[-88, 1657.6], [-81, 1656.6]], 2, 1.3, 1, ['broad', 'banana', 'fine']], [[[-89, 1671.4], [-88.4, 1676]], 1, 1, 0.8, ['vine', 'broad']], [[[-79, 1669], [-79.6, 1678]], 1.6, 1.2, 0.9, ['vine', 'broad', 'fine']], [[[-116.6, 1678.6], [-113.4, 1679.4]], 0.8, 1.4, 0.8, ['broad', 'fine']], [[[-40, 1638], [-26, 1632]], 6, 0.5, 0.7, ['fine', 'broad']]],
  });
  for (const t of P.trees) if (t.plant === 'bougainvillea') Object.assign(t, { H: 5.7, W: 2.5, low: 0.42, flower: 0.9 }); /* it stands on the edge of the wall: the lower 2.5 m of the drawn stem are behind the stones */
  return P;
};
