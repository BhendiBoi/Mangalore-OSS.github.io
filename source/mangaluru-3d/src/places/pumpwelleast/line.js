// Capitanio School Road: the line along which this place is laid out, from the circle outwards. s = metres along it, r = metres to the left.
// Read off an aerial picture (about 0.15 m to a pixel, looked at 2026-12-29) and checked with where the Street View car stood. ESTIMATED, about 1 m. Metres of the scene: [e, n].
import { alongside } from '../pumpwell/along.js';

export const { LENGTH, ahead, place, near } = alongside([[2150, -712.6], [2160, -710.4], [2171, -707.6], [2182.9, -703.4], [2206.1, -694.8], [2232.2, -682.8], [2253.9, -676.6], [2277.1, -674], [2300, -674.4]]);
