// What place.json has no field for: stains, dust and cracks. added.js puts it on top of the map file. Read from Street View of May 2025: ESTIMATED.
import { MAIN } from './line.js';
const { run, at } = MAIN, DUST = '150,112,84';
const marks = [{ k: 'silt', pts: run(1, 88, 2.1), w: 0.9, c: DUST }, { k: 'silt', pts: run(1, 88, -2.3), w: 0.4, c: DUST }, { k: 'stain', pts: run(4, 40, 0.8), w: 0.5 }, { k: 'stain', pts: run(46, 84, -0.9), w: 0.5 }, { k: 'crack', pts: [at(22, -2), at(23, 0), at(22.4, 2)] }, { k: 'crack', pts: [at(58, -1.8), at(59.2, 0.4), at(58.8, 2.2)] }];
export function withStreet(p) { return Object.assign(p, { marks, seed: 7900 /* src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ }); }
