// Market Road in Surathkal: the two unfinished buildings on its right side. All other houses are drawn by the general builder from place.json and street.js.
import { concrete } from '../sideroads/kit.js';

export function mkmalla(k, S, b, h) { void S; concrete(k, b, h, { seed: 8801, floors: 3, gh: 3.8, fh: 3.3, bayX: 6.6, bayZ: 7, bricks: 9 }); }
export function mkmallb(k, S, b, h) { void S; concrete(k, b, h, { seed: 8802, floors: 3, gh: 4.4, fh: 3.6, bayX: 6.6, bayZ: 7.4, stump: 2.2, bricks: 3 }); }
