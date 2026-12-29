// Beside the north-west ramp of the Kuntikan flyover: covers, dust, weeds, vehicles that stood there. Placed by eye along measured lines: ESTIMATED. Street View, May and June 2025, looked at 2026-12-29.
import { put } from '../anegundi1/street.js';
import { lie, tidy, greens } from '../kuntikan1/street.js';
import { railings, tar } from '../kuntikanfly1/street.js';
import RECORDS from '../../data/street/kuntikanfly4.json' with { type: 'json' };
import { A, row } from '../kuntikanfly3/axis.js';
import { looks } from '../kuntikanfly3/looks.js';
import { car, DUST, EARTH, GRASS, RED, WHITE } from '../kuntikanfly3/street.js';

export const VERGE = [[row([[384, -10.2], [410, -10.6], [440, -10.9], [490, -11.6]]), 0.9, 0.36, 0.2], [row([[392, -15.4], [430, -15.6]]), 1.2, 0.44, 0.35]];
export const withStreet = (P) => {
  lie(P, { 'kuntikanfly4-west': [2.8, 2.8, 5], 'kuntikanfly4-east': [3.2, 3.2, 5] });
  put(P, { seed: 8920, records: RECORDS, own: (t) => /^Old laterite wall|^The same old laterite|^Low fence of red|^Wall of grey blocks/.test(t),
    cleared: [...[395, 420, 445, 470, 495].flatMap((u) => [[-52, 22], [-28, 20], [0, 22], [24, 20], [46, 22]].map(([r, d]) => [...A(u, r), d])), [-190, 2774, 26], [-200, 2766, 24], [-180, 2730, 18], [-240, 2674, 20]],
    standing: [car('hatch', 495, 20.6, 84, { color: '#e2e3e1' }), car('suv', 491, 20.6, 88, { color: '#a32f2f' }), car('hatch', 487, 20.6, 92, { color: '#35506f' }), car('sedan', 483, 20.6, 86, { color: '#dfe0dd' }), car('hatch', 478, 20.6, 88, { color: '#c4c8c8' }), car('hatch', 473, 20.6, 90, { color: '#e9eae8' }), car('hatch', 404, -5, 95, { color: '#e6e7e6' }), car('sedan', 398, -4, 92, { color: '#8d9293' })],
    marks: [...tar(P, ['kuntikanfly4-west', 'kuntikanfly4-east'], 'rgba(60,59,57,.66)'), ['paint', row([[384, -14.4], [410, -14.5], [440, -14.7], [470, -15.6]]), { w: 0.13, a: 0.85, c: WHITE }], ['paint', row([[384, -10.4], [440, -10.6], [470, -11.6]]), { w: 0.12, a: 0.35, c: WHITE }], ['silt', row([[384, -16.2], [396, -15.9], [440, -16]]), { w: 1.4, c: RED }], ['silt', row([[384, -18], [391, -18]]), { w: 4, c: EARTH }], ['silt', VERGE[0][0], { w: 1.2, c: GRASS }], ['silt', row([[462, -24], [492, -26]]), { w: 9, c: RED }], ['silt', row([[466, -34], [494, -36]]), { w: 9, c: RED }], ['silt', row([[402, 18.6], [450, 18.4]]), { w: 1.4, c: DUST }]],
    green: [[row([[384, -10.4], [410, -10.8], [440, -11]]), 0.8, 1.6, 0.6, ['broad', 'vine', 'fine']], [row([[384, -21], [392, -22.6]]), 2, 2.6, 0.7, ['broad', 'vine', 'fine', 'broad']], [row([[380, -26], [394, -26]]), 7, 2.6, 1.3, ['broad', 'fine', 'vine', 'broad']], [row([[393, -22.6], [412, -18.4]]), 1.2, 2.2, 0.9, ['broad', 'fine', 'vine']], [row([[412, -17.6], [440, -16.4]]), 1.2, 1.6, 0.9, ['broad', 'vine', 'broad']], [row([[446, -13.8], [476, -15]]), 1.6, 1.8, 1.2, ['broad', 'vine', 'broad', 'fine']], [row([[478, -20], [492, -19]]), 1.4, 1, 0.5, ['fine', 'vine']],
      [row([[402, 19.6], [430, 19.4], [462, 19]]), 2.4, 2, 1.2, ['broad', 'vine', 'broad', 'fine']], [row([[404, 24], [440, 24], [460, 23]]), 5, 1.4, 1.6, ['broad', 'vine', 'broad', 'fine']], [row([[464, 18.6], [498, 18.2]]), 0.8, 1.6, 0.6, ['broad', 'flower', 'fine']]] });
  const D = { kgdarkred: 1.6 }; for (const b of P.buildings) { if (b.id === 'kghall') b.onPosts = true; if (D[b.id]) b.dh = D[b.id]; } greens(P); tidy(P); looks(P); railings(P); return P;
};
