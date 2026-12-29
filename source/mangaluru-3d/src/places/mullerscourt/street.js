// Yard and surroundings of Mathais Mullers Court: level ground, plants, vehicles that stood there. Placed by eye: ESTIMATED. Street View, May 2025, looked at 2026-12-28.
import { put } from '../anegundi1/street.js';
import RECORDS from '../../data/street/mullerscourt.json' with { type: 'json' };

/** Height of the yard, read at the gate and under the stilts. */
export const YARD = 7;
const PAD = [[87, 1729.3], [95.4, 1732.3], [103.6, 1735], [109.8, 1737], [115, 1738.2], [119.5, 1739.4], [120.7, 1742], [121, 1793.4], [66.4, 1789.4], [66.4, 1772], [72, 1760], [84.2, 1742]];
export const withStreet = (P) => {
  for (const R of P.roads) Object.assign(R, { flatL: 1.2, flatR: 1, blend: 3 });
  for (const b of P.buildings) if (b.id === 'mcflat') b.dh = 0.75; else if (b.id === 'mcyellow') b.dh = 0.6; /* its windows stand clear above the wall (lane058, heading 349; lane114, heading 337) */
  P.areas = [...(P.areas || []), { surface: 'concrete', p: [[121.4, 1736.4], [131, 1737.4], [128.8, 1739.4], [126.4, 1741.6], [125.4, 1746], [121.8, 1746]] }];
  return put(P, { seed: 7920, records: RECORDS, own: (t) => /^Fence of the court|^Laterite wall in a curve/.test(t), pads: [{ p: PAD, h: YARD }],
    cleared: [[100, 1750, 24], [100, 1775, 26], [76, 1775, 18], [76, 1732, 14], [131, 1750, 14], [66, 1750, 16]],
    standing: [['suv', 114.8, 1747.6, 268, { color: '#eceded' }], ['hatch', 107.9, 1746.4, 184, { color: '#a5222c' }], ['hatch', 111.4, 1746.9, 182, { color: '#b32430' }], ['suv', 100.2, 1747.2, 184, { color: '#23262b' }], ['sedan', 95.0, 1744.2, 250, { color: '#c9cccd' }], ['hatch', 88.2, 1733.2, 70, { color: '#3b3f44' }], ['hatch', 81.8, 1757.8, 268, { color: '#a5262c' }], ['sedan', 77.4, 1757.8, 272, { color: '#2f3b34' }], ['hatch', 114.6, 1760, 272, { color: '#d5d7d8' }], ['suv', 114.4, 1766.4, 268, { color: '#5b6068' }]],
    marks: [['silt', [[88, 1728.3], [97, 1730.8], [103, 1732.8]], { w: 1, c: '88,98,58' }], ['silt', [[111, 1735.2], [116, 1736.6], [121, 1738]], { w: 1.8, c: '88,98,58' }], ['silt', [[122.6, 1742], [122.8, 1757]], { w: 0.8, c: '88,98,58' }], ['crack', [[103, 1732.6], [107, 1733.8], [112, 1734.4]], { w: 0.05 }], ['silt', [[128.4, 1740.2], [136, 1740.6]], { w: 1.4, c: '88,98,58' }]],
    green: [[[[88, 1728.1], [102, 1732.3]], 0.6, 4, 0.36], [[[110.6, 1735.2], [120.4, 1737.6]], 1.4, 4, 0.36], [[[122.4, 1741], [122.6, 1757]], 0.5, 3, 0.32], [[[127.4, 1740.6], [136, 1740.4]], 0.8, 4, 0.36], [[[127.8, 1742.6], [133, 1742.8]], 0.5, 1.6, 0.7, ['broad', 'fine']], [[[136.4, 1743], [138.4, 1746]], 1.4, 1.8, 1.4, 'banana'], [[[96.6, 1732.6], [98.4, 1733]], 0.3, 1.4, 0.5, 'vine'], [[[72, 1739.4], [79, 1741.6]], 1.4, 1, 0.8, ['broad', 'fine']]],
  });
};
