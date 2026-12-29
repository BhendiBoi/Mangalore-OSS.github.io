// Street-facing elevations, Police Lane, June 2025. Reference ids in place.json.
import { peach, rose, whiteFlats, high, inner } from './flats.js';
import { yellow, gable, tower, yard, sheet } from './west.js';
import { hall, temple } from './hall.js';
import { frontage } from './yard.js';

export function rsflats1(k, S, b, h, P) { peach(k, b, h); frontage(k, P); }
export function plrose(k, S, b, h) { rose(k, b, h); }
export function plnorth(k, S, b, h) { whiteFlats(k, b, h, false); }
export function plsouth(k, S, b, h) { whiteFlats(k, b, h, true); }
export function plinnernorth(k, S, b, h) { inner(k, b, h, false); }
export function plinnersouth(k, S, b, h) { inner(k, b, h, true); }
export function plhigh(k, S, b, h) { high(k, b, h); }
export function plyellow(k, S, b, h) { yellow(k, b, h); }
export function plgable(k, S, b, h) { gable(k, b, h); }
export function pltower(k, S, b, h) { tower(k, b, h); }
export function plyard(k, S, b, h) { yard(k, b, h, 0); }
export function pltiles(k, S, b, h) { yard(k, b, h, 1); }
export function plstairs(k, S, b, h) { yard(k, b, h, 2); }
export function plhall(k, S, b, h) { hall(k, S, b, h); }
export function pltemple(k, S, b, h) { temple(k, S, b, h); }
export function plsheet1(k, S, b, h) { sheet(k, b, h, 1); }
export function plsheet2(k, S, b, h) { sheet(k, b, h, 2); }
export function plsheet3(k, S, b, h) { sheet(k, b, h, 3); }
export function plsheet4(k, S, b, h) { sheet(k, b, h, 4); }
export function plsheet5(k, S, b, h) { sheet(k, b, h, 5); }
export function plsheet6(k, S, b, h) { sheet(k, b, h, 6); }
export function plsheet7(k, S, b, h) { sheet(k, b, h, 7); }
