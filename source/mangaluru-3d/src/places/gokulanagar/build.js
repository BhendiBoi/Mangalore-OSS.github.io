// NH 66 at Kulai, Gokula Nagara: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { cranes, frame, hall, heaps, piles, spot, temple, trade, words as boards } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { words } from '../../real-names/index.js';
// General words of the boards that may show a real name: it stands in its own file in src/real-names, and nowhere here.
const NAMES = {
  gnpat1: words('gnpat.marbles-and-granites', { en: 'MARBLES AND GRANITES' }),
  gnkinga1: words('gnkinga.marble-and-granites-co', { en: 'MARBLE AND GRANITES CO.', kn: 'ಮಾರ್ಬಲ್ ಗ್ರಾನೈಟ್ಸ್' }),
  gnkingb1: words('gnkingb.marble-and-granites-co', { en: 'MARBLE AND GRANITES CO.' }),
  gnkar1: words('gnkar.marbles-and-granites', { en: 'MARBLES AND GRANITES', kn: 'ಮಾರ್ಬಲ್ಸ್' }),
  gnking1: words('gnking.marble-and-granites-co', { en: 'MARBLE AND GRANITES CO' }),
  gnkris1: words('gnkris.marble-and-granite-centre', { en: 'MARBLE AND GRANITE CENTRE' }),
};

export function gngate(k, S, b, h) { temple(k, S, b, h, {'top': 5.2}); }
export function gnshed(k, S, b, h) { void S; hall(k, b, h, {'seed': 9101, 'eave': 3.4, 'top': 5, 'roof': ['#8a5a4a', '#96604e', '#7d5244'], 'post': '#6d6259', 'slabs': 6}); }
export function gnpat(k, S, b, h) { trade(k, S, b, h, {'seed': 9102, 'eave': 3.7, 'top': 5.2, 'roof': ['#6d706e', '#7a7d7a', '#646765'], 'post': '#2f4a86', 'slabs': 16, 'front': {'h0': 3.7, 'bh': 1.7, 't': NAMES.gnpat1.en, 'bg': '#e2dfd6', 'fg': '#c2282e', 'col': '#c9c6bc', 'w': 0.5}}); }
export function gnkinga(k, S, b, h) { trade(k, S, b, h, {'seed': 9103, 'eave': 5, 'top': 6.8, 'roof': ['#8d8f8c', '#9a9c98', '#83857f'], 'post': '#7a7d7a', 'slabs': 30, 'front': {'h0': 4.5, 'bh': 2.1, 't': NAMES.gnkinga1.en, 't2': NAMES.gnkinga1.kn, 'bg': '#c2202c', 'fg': '#f2f0e6', 'col': '#8f9a6e', 'w': 0.9}}); }
export function gnkingb(k, S, b, h) { trade(k, S, b, h, {'seed': 9104, 'eave': 4.8, 'top': 6.6, 'roof': ['#8d8f8c', '#9a9c98', '#83857f'], 'post': '#7a7d7a', 'slabs': 44, 'front': {'h0': 4.4, 'bh': 2.2, 't': NAMES.gnkingb1.en, 't2': '', 'bg': '#c2202c', 'fg': '#f2f0e6', 'col': '#8f9a6e', 'w': 0.9, 'mid': 1}}); }
export function gnred(k, S, b, h) { void S; hall(k, b, h, {'seed': 9105, 'eave': 6.4, 'top': 9, 'roof': ['#a5594a', '#b0614f', '#9a5244'], 'post': '#8a5a4a', 'slabs': 14}); }
export function gnframe(k, S, b, h) { void b; void h; const L = on(k, b.p[0], b.p[1], h); frame(k, S, L, 7.4, 9.6, { post: 1, c: '#c9ccca' }); cranes(k, [[526.4, 14.6, 74], [531.6, 14.4, 96], [537, 15, 88, '#d0923a'], [542.4, 14.4, 104], [547.6, 14.8, 92, '#c07a2c'], [519.6, 14.8, 82]]); }
export function gnkar(k, S, b, h) { trade(k, S, b, h, {'seed': 9106, 'eave': 4, 'top': 5.8, 'roof': ['#7d5a4e', '#8a6354', '#72524a'], 'post': '#5a4a42', 'slabs': 26, 'front': {'h0': 3.1, 'bh': 1.5, 't': NAMES.gnkar1.en, 't2': NAMES.gnkar1.kn, 'bg': '#4a2a26', 'fg': '#e6b84a', 'col': '#5a4038', 'w': 0.4, 'mid': 2}}); }
export function gnking(k, S, b, h) { trade(k, S, b, h, {'seed': 9107, 'eave': 4.4, 'top': 6, 'roof': ['#6d706e', '#7a7d7a'], 'post': '#5a5f63', 'slabs': 16, 'front': {'h0': 4.3, 'bh': 1.4, 't': NAMES.gnking1.en, 'bg': '#c2202c', 'fg': '#f2f0e6', 'col': '#8a8f8a', 'w': 0.25}}); }
export function gnopen(k, S, b, h) { void S; hall(k, b, h, {'seed': 9108, 'eave': 4, 'top': 6, 'roof': ['#5a6256', '#646c5e', '#525a4e'], 'post': '#4a5a4e', 'slabs': 22}); }
export function gntemp(k, S, b, h) { void S; hall(k, b, h, {'seed': 9109, 'eave': 3.2, 'top': 3.6, 'roof': ['#6a5a50', '#74645a'], 'post': '#5a5f63'}); spot(k, 0, 0, () => 0); piles(k, [[787.6, 13.4, 80, 1.7, 1.2], [788, 14.6, 96, 1.7, 1], [784, 14.6, 62, 3.4, 0.9]]); heaps(k, [[787.4, 17.4, 2, 1.1, '#a58a68'], [785.6, 16, 1, 0.4, '#8d8a84']]); }
export function gnkris(k, S, b, h) { hall(k, b, h, {'seed': 9110, 'eave': 4.6, 'top': 7.2, 'roof': ['#6d706e', '#7a7d7a'], 'post': '#7a7d7a', 'slabs': 24}); const L = on(k, b.p[0], b.p[1], h); boards(k, S, [[1, 5, L - 2, 1.5, NAMES.gnkris1.en, '#1f8a7a', '#f2f0e6', 1.1, '']]); }
