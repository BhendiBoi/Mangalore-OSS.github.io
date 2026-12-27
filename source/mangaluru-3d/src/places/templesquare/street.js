// What place.json has no field for: worn paint and stains on the ground, vehicles that stood there. added.js puts it on top of the map file.
// Read from the Street View positions of May 2025 whose links stand in place.json, most of it from one position: ESTIMATED, about a metre.
const DUST = '132,118,100', DARK = 'rgba(70,68,66,.35)';
const silt = (w, c, ...pts) => ({ k: 'silt', pts, w, c }), patch = (c, ...pts) => ({ k: 'patch', pts, c });
const marks = [
  { k: 'paint', pts: [[-724.6, -646], [-724.7, -634], [-724.2, -619]], w: 0.12, a: 0.75, c: 'rgba(225,222,212,.8)' },
  silt(1.2, DUST, [-746, -672], [-749, -660], [-748, -648]), silt(1, DUST, [-738, -670], [-736.6, -660], [-737.4, -650]), silt(1.6, '92,74,54', [-746, -655], [-742, -652.6], [-738, -655]), silt(0.8, DUST, [-724, -640], [-723.6, -622]),
  patch(DARK, [-734.8, -636], [-732.4, -636], [-732.4, -634.6], [-734.8, -634.6]), patch(DARK, [-748, -676.6], [-746, -676.6], [-746, -674.8], [-748, -674.8]),
];
/** Vehicles as they stood when the pictures were taken: [kind, e, n, compass, extras]. The places where they park are on record; the single vehicles are only for the picture. */
const bikes = Array.from({ length: 11 }, (_, i) => [i % 3 === 1 ? 'bike' : 'scooter', +(-735.6 + (i % 2) * 0.15).toFixed(2), +(-670 + i * 0.95).toFixed(2), 262 + (i * 7) % 11, { i: i % 10 }]);
const standing = [...bikes,
  ['hatch', -758, -660.6, 358, { color: '#e6e7e7' }], ['hatch', -758, -655.6, 2, { color: '#b5622f' }], ['hatch', -758, -650.4, 0, { color: '#e6e7e7' }], ['suv', -758, -676.4, 2, { color: '#23262b' }], ['auto', -758.1, -670.6, 3],
  ['auto', -739, -640.6, 182], ['auto', -745.2, -641.6, 100], ['sedan', -742.2, -642.4, 178, { color: '#1c1d20' }], ['hatch', -737.6, -651.4, 268, { color: '#dfe0e0' }], ['hatch', -732.6, -652, 270, { color: '#8f959a' }], ['suv', -733, -656, 268, { color: '#e6e7e7' }],
];
/** The great tree by its outline as seen from the south edge and the north side: about 20 m high, leaves out to 12 m, the lowest hanging to 4 m, thinner in the crown. [east, height, north, radius, half height] from the foot. */
const GREAT = { r: 0.95, fork: 5, leaf: 'broad', size: 1.35, density: 3, twigs: 9, tone: 1.05, bark: '#7b6c5b', crown: [[0, 17, 0, 5, 3.2], [5.5, 13.6, 1, 4.8, 3.6], [-5.5, 13.4, -1, 4.8, 3.6], [1, 12.8, -5.8, 4.8, 3.6], [-1, 13, 5.8, 4.8, 3.6], [8.4, 9.4, -2, 3.7, 2.9], [-8.6, 9, -3, 3.9, 3], [-4, 8.2, -7.6, 3.8, 2.8], [4.4, 8.6, -7.6, 3.7, 2.8], [-6.4, 8.2, 5.8, 3.8, 2.8], [5, 8.6, 7.2, 3.7, 2.8], [-9.6, 5.8, -0.6, 2.6, 1.8], [-6.8, 5.6, -7, 2.5, 1.7], [7.4, 6, 4.8, 2.5, 1.8]] };
/** The lamps are cast posts with lanterns: build.js draws them (drawn), here they only give light. */
export const withStreet = (p) => { for (const l of p.lamps) { l.drawn = true; l.heads = [[0, 0, -0.2]]; } for (const t of p.trees) if (/great tree/.test(t.map.note || '')) t.shape = GREAT; for (const w of p.walls) if (w.fence) w.fence = '#67766c'; const f = p.roads[1].foot.l; if (f) f.look = 'cobble'; return Object.assign(p, { marks, standing, seed: 7500 /* parked vehicles: src/traffic.js */, late: true /* guessed trees of the far town: src/far.js */ }); };
