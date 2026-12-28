// NH 66 at Baikampady, Road No. 3: buildings that have a model of their own. All other houses are drawn by the general builder from place.json and street.js. Tools: ../nhsouth/kit.js.
import { guard, hall, heaps, highsign, lattice, oiltank, pots, spot, station, totems } from '../nhsouth/kit.js';
import { on, word } from '../../route/parts.js';
import { prism } from '../../route/shape.js';

/** Chimney in red and white rings, H metres high. */
function chimney(k, b, h, H) { const L = on(k, b.p[0], b.p[1], h), n = 9; for (let i = 0; i < n; i++) { const r = (y) => L / 2 * (1 - 0.35 * y / H), y0 = i * H / n, y1 = (i + 1) * H / n, P = Array.from({ length: 24 }, (_, q) => [L / 2 + Math.cos(q * Math.PI / 12) * r((y0 + y1) / 2), -L / 2 + Math.sin(q * Math.PI / 12) * r((y0 + y1) / 2)]); prism(k, 'plaster', P, y0 - (i ? 0 : 1), y1, i % 2 ? '#dcd9d2' : '#b5483c'); } }
/** Upright stripes round a tank. */
function stripes(k, b, h, H) { const L = on(k, b.p[0], b.p[1], h), r = L / 2; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14; k.box('metal', r + Math.sin(a) * (r + 0.05) - 0.4, 0, -r + Math.cos(a) * (r + 0.05) - 0.4, 0.8, H - 0.1, 0.8, '#3f74b0'); } }
/** Bare frame for a picture that stands across the road, plants on it. */
const bare = (k, s, t) => spot(k, s, t, () => { for (const [x, y] of [[0, 15.6], [3.6, 8]]) k.box('metal', x, -0.2, 0, 0.2, y, 0.2, '#5a463c'); k.box('metal', 0, 4.6, 0, 3.8, 0.14, 0.14, '#5a463c'); k.tube('metal', [[1.9, 8.6, 0.1], [3.7, 7.8, 0.1]], 0.08, '#5a463c', 4); k.box('metal', -0.1, 10.6, -2.4, 0.12, 5, 5, '#4a5a56'); }, 180);

export function bsfuel(k, S, b, h) { station(k, S, b, h, {'c': '#2f56a0', 'c2': '#dfe4e8', 't': 'PETROL', 'n': 2, 'eave': 5.6});  highsign(k, S, [[2103.6, -27, 20.6, 3.4, 4.6, '#2f56a0', 'FUEL', '#e6f0f2']]); totems(k, S, [[2101.8, -29, 7.4, 1.5, '#2f7ab0', '#2f56a0', 'FUEL']]); }
export function bstanka(k, S, b, h) { void S; oiltank(k, b, h, {'H': 11.6, 'c': '#dfe4e8', 'c2': '#4a7ab0'}); stripes(k, b, h, 11.6); }
export function bstankb(k, S, b, h) { void S; oiltank(k, b, h, {'H': 16, 'c': '#a9bcb5', 'c2': '#9aada6'});  bare(k, 2222.4, -26); }
export function bschim(k, S, b, h) { void b; void h; chimney(k, b, h, 50); }
export function bsgas(k, S, b, h) { station(k, S, b, h, {'c': '#d98a2c', 'c2': '#c9a24a', 't': 'GAS FOR VEHICLES', 'n': 5, 'eave': 5.6, 'post': '#7a3a34'});  totems(k, S, [[2385.8, -28.4, 5.4, 2, '#dfe2dc', '#d98a2c', 'GAS']]); }
export function bsshed(k, S, b, h) { void S; hall(k, b, h, {'seed': 9401, 'eave': 2.8, 'top': 3.5, 'roof': ['#3a5fa0', '#4468a8'], 'post': '#a9acab'}); }
export function bshp(k, S, b, h) { station(k, S, b, h, {'c': '#2f3f94', 'c2': '#e6e4e0', 't': 'PETROL AND DIESEL', 'n': 2, 'eave': 6.6});  highsign(k, S, [[2444.6, -26, 20, 4, 4.6, '#dcdce0', 'PETROL', '#2f3f94']]); totems(k, S, [[2482.2, -26, 7.4, 1.6, '#2f3f94', '#b5302e', 'PUMP']]); pots(k, [[2461.6, -23, 2.4, '#8a7a66'], [2463, -23, 2.4, '#8a7a66'], [2468, -23, 2.4, '#8a7a66'], [2469.4, -23, 2.4, '#8a7a66']]); spot(k, 2465.6, -23, () => { k.box('conc', -2.2, 0, -0.5, 4.4, 1, 1, '#2f3134'); word(S, k, -2.2, 1, 0.1, 4.4, 1.3, 'WELCOME', { bg: '#dcdce0', bg2: '#dcdce0', fg: '#b5242e', unlit: true }); }, 90); }
export function bsindian(k, S, b, h) { station(k, S, b, h, {'c': '#c9622c', 'c2': '#e4e2dc', 't': 'PETROL AND DIESEL', 'n': 3, 'eave': 6.2});  highsign(k, S, [[2037, 21, 17, 4.4, 4.4, '#c9562c', 'PETROL', '#f2f0e6', 120]]); }
export function bstruck(k, S, b, h) { station(k, S, b, h, {'c': '#c9562c', 'c2': '#dcdad2', 't': 'PETROL AND DIESEL', 'n': 7, 'eave': 5.4});  lattice(k, [[2087.6, 26, 12.6, 30], [2110, 26.6, 12.6, 30], [2036, 38, 12.6, 30]]); }
export function bstruckb(k, S, b, h) { station(k, S, b, h, {'c': '#c9562c', 'c2': '#dcdad2', 't': 'WORKSHOP', 'n': 2, 'eave': 5.4}); }
export function bsyellow(k, S, b, h) { station(k, S, b, h, {'c': '#2f56a0', 'c2': '#d9b030', 't': 'PETROL AND DIESEL', 'n': 2, 'eave': 5.8});  lattice(k, [[2167.6, 25, 14.6, 30], [2206, 30, 14, 30]]); heaps(k, [[2456, 22, 2.6, 1.3, '#8d8a84'], [2451, 21.4, 2, 0.8, '#8d8a84']]); }
export function bsdepot(k, S, b, h) { station(k, S, b, h, {'c': '#a9abaa', 'c2': '#dcdcd8', 't': 'LOADING', 'n': 2, 'eave': 6}); }
export function bstrafo(k, S, b, h) { void b; void h; void S; const L = on(k, b.p[0], b.p[1], h); k.box('plaster', 0, 0, -3, L, 2.8, 3, '#b5ab98'); k.box('dark', 0.6, 0.1, 0.01, 1.2, 2, 0.03, '#4a5a4a'); for (const y of [9.4, 11.4, 13]) k.box('metal', -2.4, y, 1, 11, 0.14, 0.14, '#a9a08a'); for (let x = -2; x < 8; x += 0.9) k.box('dark', x, 9.5, 1, 0.14, 0.7, 0.14, '#3a3a40'); guard(k, [[2000, -11.4], [2172, -11.4]]); }
