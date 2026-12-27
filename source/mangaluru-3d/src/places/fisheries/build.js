// Fisheries Road beside NH 66: its three open halls. All other houses are drawn by the general builder from place.json and street.js.
import { hall } from '../sideroads/kit.js';

/** High hall for slabs of stone: a round-backed roof of rusty sheets on trusses, stacks of slabs, open to the road. */
export function fshall(k, S, b, h) { void S; hall(k, b, h, { seed: 8851, eave: 6.4, top: 10.4, roof: ['#a5834a', '#94724a', '#b08e58'], post: '#8f8a7e', slabs: 26, porch: 8 }); }
export function fsopen(k, S, b, h) { void S; hall(k, b, h, { seed: 8852, eave: 4.8, top: 6.8, roof: ['#b5823e', '#a57638', '#8f6a3c'], post: '#7a7468', slabs: 8 }); }
/** High hall with green nets down its sides. */
export function fsnet(k, S, b, h) { void S; hall(k, b, h, { seed: 8853, eave: 8, top: 10.8, roof: ['#8d9490', '#7f8783', '#979e9a'], post: '#3f7a72', net: '#2f8f6e' }); }
