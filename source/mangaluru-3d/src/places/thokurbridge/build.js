// NH 66 at Baikampady, bridge over the railway at Thokur: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { guard, hall, masts, spot, station, track, words } from '../nhsouth/kit.js';
import { on } from '../../route/parts.js';
import { span } from '../nhsouth/span.js';

/** What lies under and beside the bridges over the railway: tracks, masts with wires. */
function railway(k) {
  for (const d of [0, 5]) track(k, [[1549 + d, -62], [1601 + d, -11], [1612 + d, 0], [1623 + d, 11], [1629 + d, 18]]);
  for (const [a, b] of [[1629, 1662], [1634, 1669], [1631, 1676], [1636, 1683]]) track(k, [[a, 18], [b, 62]]);
  masts(k, [[1549, -48, 130], [1571, -27, 130], [1594.6, -22, 310], [1640.4, 40, 300], [1660.6, 44, 120], [1656, 60, 120]]);
}
const DECK = { edge: 'plain', girders: 4, bank: true, outer: ['#8d8a80', '#858278', '#96938a'] };
/** Fence of wire mesh over the outer parapet of the eastern bridge. */
const mesh = (k) => { for (let s = 1585; s < 1626; s += 3) spot(k, s + 1.5, -12.6, () => { const c = '#a5985a', y0 = -7.5 - (k.m.elements[13]), y = y0 + 0.4; for (const x of [-1.5, 1.44]) k.box('metal', x, y, 0, 0.06, 2, 0.06, c); for (const h of [0.05, 1.94]) k.box('metal', -1.5, y + h, 0, 3, 0.05, 0.05, c); for (let i = 1; i < 20; i++) { k.box('metal', -1.5 + i * 0.15, y, 0.02, 0.008, 1.95, 0.008, '#8a8050'); if (i < 14) k.box('metal', -1.5, y + i * 0.14, 0.02, 3, 0.008, 0.008, '#8a8050'); } if (Math.abs(s - 1597) < 1) k.box('sheet', -1.45, y + 0.1, 0.04, 2.9, 1.8, 0.02, '#cfccc4'); }, 90); };
/** Pale cabinet for signals. */
const cabinet = (k, b, h, c) => { const L = on(k, b.p[0], b.p[1], h); k.box('conc', -0.2, -0.2, -1.5, L + 0.4, 0.5, 1.8, '#8d8a80'); k.box('paint', 0, 0.3, -1.2, L, 1.6, 1.2, c); for (const x of [0.08, L / 2 + 0.03]) k.box('paint', x, 0.4, 0, L / 2 - 0.12, 1.4, 0.03, '#dcdcd6'); };

export function thbstall(k, S, b, h) { void S; hall(k, b, h, {'seed': 9301, 'eave': 1.9, 'top': 2.5, 'roof': ['#3a5fa8', '#4467ae'], 'post': '#6a5a48'});  guard(k, [[1655, 13.4], [1700, 13.2], [1760, 12], [1820, 10.8], [1866, 10.6]]); guard(k, [[1908, -11.2], [2000, -11.4]]); }
export function thworks(k, S, b, h) { hall(k, b, h, {'seed': 9302, 'eave': 2.7, 'top': 3.2, 'roof': ['#6d6a64', '#77746e'], 'post': '#5a5f63'}); words(k, S, [[0.2, 2.6, 4, 0.8, 'MECHANIC', '#2b3f8a', '#f2f0e6', 0.9]]); }
export function thstation(k, S, b, h) { station(k, S, b, h, {'c': '#c9622c', 'c2': '#e4e2dc', 't': 'PETROL AND DIESEL', 'n': 4, 'eave': 6.2}); }
export function thcabe(k, S, b, h) { void b; void h; cabinet(k, b, h, '#c9cac4'); railway(k); span(k, 'thokurbridge-east1', { ...DECK, seed: 9311 }); mesh(k); guard(k, [[1500, -11.4], [1530, -12.6], [1560, -13.4], [1583.6, -13.4]]); guard(k, [[1500, 11.4], [1530, 12.6], [1560, 13.4], [1583.6, 13.4]]); }
export function thcabw(k, S, b, h) { void b; void h; cabinet(k, b, h, '#a9aba8'); span(k, 'thokurbridge-west1', { ...DECK, edge: 'stripes', seed: 9312 }); guard(k, [[1655, -13.4], [1700, -13.2], [1760, -12], [1822, -10.8]]); }
