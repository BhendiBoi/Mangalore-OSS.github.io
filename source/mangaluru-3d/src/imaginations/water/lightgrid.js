// Where the light that is worked out beforehand is kept: numbers only, shared by the ray tracer (scripts/water-light.mjs) and the house (light.js).
// ROOMS: a loose grid of points through both storeys, at each the light that arrives from six sides, by day and from the lamps. FLOORS: a fine grid on the ground floor, the upper floor and the roof, for the shade under things.
import { UP, HOUSE } from './plan.js';
export const ROOMS = { x: -1.52, z: -5.02, step: 0.4, nx: 96, nz: 53, ny: 11 }, FLOORS = { x: -0.4, z: -4.6, step: 0.08, nx: 460, nz: 242 };
const A = 0.1, SA = (HOUSE.low - 0.2) / 5, B = UP + 0.1, SB = (HOUSE.high - 0.2) / 4;
/** Height of layer i over the floor, and the layer (with its fraction) that a height belongs to; between the storeys it runs on evenly. */
export const layerY = (i) => (i < 6 ? A + i * SA : B + (i - 6) * SB);
export const layerGLSL = (f) => `float layerOf(float y){ return y<${f(HOUSE.low - 0.1)}?(y-${f(A)})/${f(SA)}:y<${f(B)}?5.+(y-${f(HOUSE.low - 0.1)})/${f(B - HOUSE.low + 0.1)}:6.+(y-${f(B)})/${f(SB)}; }`;
