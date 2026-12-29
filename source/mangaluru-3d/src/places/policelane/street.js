// s runs south at 194.5 degrees from (-440,-1299), u to the east of it.
// Survey offsets in metres, independent of the bends of the lane.
import map from './place.json' with { type: 'json' };
import { toMetres } from '../../geo.js';

const a = 14.5 * Math.PI / 180, d = Math.sin(a), c = Math.cos(a);
export const xy = (s, u) => [-440 - d * s + c * u, -1299 - c * s - d * u];
export const patch = (s, t, u, v) => [xy(s, u), xy(t, u), xy(t, v), xy(s, v)];
// The five paved approaches are slightly raised above the soil. Use
// exactly the same edges when placing the grit, staining and paving.
export const drives = [
  [.92,5.65,1.3,25,'conc','#887d6a'], [27.01,30.85,.89,23,'conc','#978b79'],
  [52.82,55.58,1.47,23,'cobble','#cbb396'], [78.64,82.99,1.93,27,'cobble','#c8b59b'],
  [108.24,115.08,1.49,27,'conc','#a39983'],
];
export const driveRise = .034;
const row = (layer) => map.features.filter(f => f.properties.layer === layer);
// The map records the light height. The power cross arms extend above it.
const support = { plpost1: 8.35, plpost2: 8.32, plpost4: 8.32, plpost5: 8.36, plpost7: 7.6 };
export const posts = map.features.filter(f => /^plpost/.test(f.properties.code_id)).map(f => ({
  at: toMetres(...f.geometry.coordinates), lamp: f.properties.heads, H: support[f.properties.code_id] ?? f.properties.height_m,
}));
const white = '#e9e9e4', silver = '#b4b4b0';
const standing = [
  ['scooter', 1.48, -1.53, 14], ['scooter', 1, 4.65, 12], ['scooter', 1.54, 9.16, 297], ['bike', .68, 13.6, 166],
  ['tall', 8.05, 2.98, 11, white], ['hatch', 20.36, -7.7, 284, silver], ['bike', 29.93, -6.68, 132],
  ['scooter', 40.09, 4.52, 289], ['sedan', 47.83, 2.78, 13, silver], ['hatch', 50.12, -7.79, 293, white],
  ['scooter', 48.26, -8.13, 288], ['hatch', 60.53, -4.84, 14, '#6d6c69'], ['hatch', 54.45, 22.6, 101, '#938b81'],
  ['bike', 61.41, 5.03, 270], ['scooter', 63.22, 5.18, 290], ['suv', 67.16, 4.07, 281, white],
  ['scooter', 79.54, 6, 114], ['bike', 82.79, 6.09, 290], ['bike', 82.71, 8.65, 284],
  ['bike', 79.13, 9.11, 120], ['scooter', 79.38, 11.52, 265], ['scooter', 79.66, 14.19, 277], ['bike', 82.48, 12.69, 285],
  ['sedan', 90.01, 4.14, 105, white], ['bike', 91.78, 6.51, 293], ['scooter', 93.8, -3.84, 267], ['bike', 91.69, -4.95, 293],
  ['hatch', 109.74, 21.64, 97, '#323638'], ['van', 118.42, 7.72, 12, '#2d3333'], ['hatch', 119.57, 14.11, 175, white],
].map(([type, s, u, dir, color]) => [type, ...xy(s, u), dir, color ? { color } : {}]);

// The open-ground layer also covers the courtyard previously seen only over the wall.
// Stop the red soil at the concrete, with the three interruptions for the side drives.
const areas = [], marks = [], turf = [];
function strip(s, t, u, v, surface) { areas.push({ p: patch(s, t, u, v), surface }); }
strip(0, 7.5, 1.3, 25, 'soil');
strip(58, 86.14, -7.18, -30, 'soil');
strip(60, 84.9, -18.3, -19.48, 'grass');
strip(1.02, 5.99, 1.2, 33, 'concrete');
// Earth continues through the gate and up to the broken edge near pl045b.
areas.push({ p: [xy(-4.3, -4.11), xy(-3.52, 4.1), xy(1.1, 7.9), xy(1.21, 3.5), xy(2.61, 1.32), xy(2.46, -.24), xy(2.94, -1.73), xy(2.43, -4.36)], surface: 'soil' });
for (let s = -3.72; s < 3.11; s += .77) marks.push({ k: 'silt', pts: [xy(s, -4.14), xy(s + .48, 4.45)], w: 1.2, c: '112,74,54' }, { k: 'stain', pts: [xy(s, -4.14), xy(s + .48, 4.45)], w: 1.27, c: '78,58,44' });
strip(26.97, 30.74, .65, 32, 'concrete');
strip(52.76, 55.47, 1.18, 30, 'cobble');
strip(78.49, 82.93, 1.75, 33, 'cobble');
strip(108.05, 115.18, 1.1, 38, 'concrete');
strip(115.23, 137, 4.77, 24, 'concrete');
// pl165f shows a little more concrete between the soil and the temple.
// Ease out to the old estimated width beyond that, leaving the rest of
// the placeholder and its rows of houses at their original offsets.
for (const side of [-1, 1]) {
  const edge = (s, w) => xy(s, -.9046 - .04275 * (s - 115.28) + side * w);
  areas.push({ p: [edge(115.24, 2.23), edge(127, 2.23), edge(134, 3.2), edge(134, 5.02), edge(115.24, 5.02)], surface: 'soil' });
  marks.push({ k: 'silt', pts: [edge(115.24, 2.23), edge(127, 2.23), edge(134, 3.2)], w: .46, c: '137,103,76' });
}
areas.push({ p: [xy(115.19, -3.135), xy(115.19, 1.326), xy(127, .825), xy(127, -3.636)], surface: 'concrete' });
strip(112.92, 116.9, -3.17, -8.97, 'soil');
for (const u of [-3.88, -4.7, -5.57, -6.68, -7.52]) {
  const end = 118 + (u + 7.52) * 2.9;
  for (const offset of [-.25, .25]) marks.push({ k: 'stain', pts: [xy(113.2, u + offset), xy(end, u + offset)], w: 1.41, c: '68,63,52' });
}
strip(86.45, 94.82, -2.63, -7, 'concrete');
for (const [s,t,u] of [[85.9,94.82,-4.82], [95.06,112.6,-4.01], [65.6,85.3,-5.77], [112.38,116.8,-5.18], [1,6.3,-4.41]]) {
  for (const shift of [-.88, .18, .64]) marks.push({ k: 'stain', pts: [xy(s, u + shift), xy(t, u + shift)], w: 1.35, c: '61,51,39' });
}
for (const s of [108.25, 109.63, 112.95, 114.31]) {
  marks.push({ k: 'stain', pts: [xy(s, 1.51), xy(s - .19, 17.83), xy(s, 33)], w: 1.65, c: '88,77,66' });
}
// Dust, wet earth and leaf mould under the tower and the sheds, pl090r.
// The ground becomes lighter and sandier towards the lane.
for (const [s,t,u,w] of [[32.7,51,-8.7,1.9],[36.3,46.6,-7.4,1.76],[37.6,42.4,-5.99,1.53],
  [42.8,46.3,-5.37,.88],[47.1,51.9,-6.29,1.13],[77.4,85.5,-4.7,1.64],[80.8,84.8,-3.69,1.08]]) {
  const pts = [xy(s,u),xy(.57*s+.43*t,u-.31),xy(t,u+.19)];
  marks.push({ k:'stain', pts, w, c:'53,49,35' },{ k:'silt', pts, w:w*.82, c:'76,65,47' });
}
// The soil of the photographs is brown leaf mould on the west side, ochre laterite dust before the
// pink flats (pl075f, pl090l) and dark again under the last trees. The city's red earth is only the ground coat.
for (const [s,t,u,v,c] of [[-2,11,-8.2,-3,'82,66,46'],[21,36.5,-9,-3,'104,80,55'],[36.5,52,-11,-2.9,'74,59,41'],[52,65,-8.4,-2.9,'92,72,50'],[64.5,86,-6.9,-2.7,'78,62,43'],[91,108,-6.2,-2.4,'100,90,66'],
  [58,86,-12,-7.6,'132,104,72'],[7.5,27,1.7,6.8,'92,78,48'],[31,52.8,1.7,6.2,'150,110,70'],[55.6,78.6,1.9,6.6,'128,96,62'],[83,108,2.3,7,'86,69,48'],[115.3,133,2,5,'124,86,60']]) {
  const rows = Math.max(1, Math.ceil(Math.abs(v-u) / .95));
  for (let j = 0; j < rows; j++) {
    const at = u + (v-u) * (j+.5) / rows, pts = [];
    for (let q = s; q <= t; q += 1.4) pts.push(xy(q, at + .3 * Math.sin(q * 1.7 + j * 2.1)));
    marks.push({ k:'silt', pts, w:1.12, c }); if (j % 2) marks.push({ k:'stain', pts: pts.slice(1, -1), w:.7, c:'58,46,33' });
  }
}
export const vergeLine = [[1, -.94], [6, -.92], [18, -1.23], [27, -1.4], [40, -1.09], [54, -.87], [66, -.59], [77, -.36], [86, -.26], [95, -.52], [105, -.75], [115.28, -.9]];
for (const side of [-1, 1]) for (let i = 1; i < vergeLine.length; i++) {
  const [s, u] = vergeLine[i - 1], [t, v] = vergeLine[i], A = xy(s, u + side * 2.24), B = xy(t, v + side * 2.24);
  if (side < 0 && s >= 95) continue;
  const edge = (s, u) => xy(s, u + side * (side < 0 ? 11 : 8));
  areas.unshift({ p: [A, B, edge(t, v), edge(s, u)], surface: 'soil' });
  // A soft broken margin, with grit washed inwards at the drives.
  // Leave the surveyed concrete edge and walkable width in place.
  const path = (offset, wiggle) => {
    const pts = [], count = Math.ceil((t - s) / .86);
    for (let j = 0; j <= count; j++) {
      const f = j / count, at = s + (t - s) * f;
      const wind = .58 * Math.sin(at * 1.15 + side) + .42 * Math.cos(at * 3.9);
      pts.push(xy(at, u + f * (v - u) + side * (offset + wiggle * wind)));
    }
    return pts;
  };
  marks.push({ k: 'silt', pts: path(2.26, .23), w: .87, c: '123,95,67' },
    { k: 'silt', pts: path(1.71, .31), w: .49, c: '159,128,91' },
    { k: 'stain', pts: path(3.08, .45), w: 1.04, c: side < 0 ? '85,68,48' : '115,82,52' });
  // Warm sand coloured concrete, browner than the city's (pl075f, pl105f), with a paler trodden middle left between.
  for (const offset of [.55, 1.35]) { const pts = path(offset, .12); for (let j = 0; j + 1 < pts.length; j += 2) marks.push({ k: 'silt', pts: pts.slice(j, j + 2), w: .95, c: '139,115,86' }); }
  if (side > 0) {
    // Broad stretches of exposed concrete between the washed-over sand.
    const pts = path(.18, .64);
    for (let j = 0; j + 1 < pts.length; j += 3) {
      marks.push({ k: 'silt', pts: pts.slice(j, j+2), w: 1.28 + .36*Math.sin(j+s), c: '146,118,86' });
    }
  }
}
for (const q of [[8.45, 26.4, .94, 6.58], [31, 39, 1.11, 5.37], [49, 52.3, 2.2, 6], [51.83, 53.1, -3.4, -7.3], [56.88, 59.14, -3.32, -6.73], [56, 61, 2, 6],
  [68.7, 77.5, 1.99, 6.41], [104.2, 107.84, 5.93, 26.65], [115.58, 117.94, 3.58, 6.73], [94, 106, 2.14, 6.77], [8, 21, -3.39, -8.6], [29.7, 34.6, -3.4, -4.68], [37, 49.8, -3.28, -5.77]]) {
  const [s, t, u, v] = q, p = [], steps = Math.ceil((t - s) / .32);
  for (let i = 0; i <= steps; i++) {
    const a = s + (t - s) * i / steps;
    const edge = .27 * Math.sin(2.31*a) + .13 * Math.sin(14.3*a) + .17 * Math.cos(5.1*a);
    p.push(xy(a, u + edge));
  }
  p.push(xy(t, v), xy(s, v)); turf.push(p); areas.push({ p, surface: 'grass' });
  // Seen between the blades: roots and old straw, green in the thick of it.
  const rows = Math.ceil(Math.abs(v - u) / .9);
  if (t - s < 30 && Math.abs(v - u) < 8) for (let j = 0; j < rows; j++) { const at = u + (v - u) * (j + .55) / rows, pts = []; for (let q = s + .5; q <= t - .3; q += 1.2) pts.push(xy(q, at + .2 * Math.sin(q * 2.1 + j))); if (pts.length > 1) marks.push({ k: 'silt', pts, w: 1.02, c: j % 3 === 1 ? '84,84,46' : '66,80,36' }); }
}
// Worn-through patches at the lid, below the papaya and beside the wires.
for (const [s,u,l,w] of [[11.36,4.45,1.3,.77],[15.48,3.98,2.1,1.22],[32.11,4.46,1.53,1.1],
  [41.09,-4.76,1.42,.66],[51.8,3.79,.93,.87],[57.08,4.6,1.36,.71],[98.4,3.31,1.31,.86]]) {
  const rim = Array.from({ length: 19 }, (_, j) => {
    const a = j * 6.283 / 19, r = .82 + .21 * Math.sin(j * 7.3 + s) + .14 * Math.cos(13.71 * j);
    return xy(s + l * Math.cos(a) * r, u + w * Math.sin(a) * r);
  });
  areas.push({ p: rim, surface: 'soil' });
  marks.push({ k: 'stain', pts: [...rim, rim[0]], w: .71, c: '87,73,45' },
    { k: 'silt', pts: [xy(s-l,u), xy(s+l,u)], w, c: '111,78,48' });
}
for (const [s, u, r] of [[1.89, 4.76, .35], [11.36, 4.45, .34]]) marks.push({ k: 'cover', pts: [xy(s, u)], w: r, c: 'rgba(126,115,96,.86)' });

// Species are transcribed only for identified individuals. A drawing of a
// feather crown should never supply a species to the query tool by accident.
const names = { 'Cocos nucifera': 'coconut', 'Terminalia catappa': 'badam', 'Monoon longifolium': 'mast', 'Mangifera indica': 'mango', 'Carica papaya': 'papaya', 'Ficus religiosa': 'peepal' };
const other = {
  fan1: 'fan', fan2: 'fan', fan3: 'fan', gatepalm: 'fronds', farfrond: 'fronds', towerpalm: 'fronds', short: 'fronds', spire1: 'fronds', spire2: 'fronds',
  banana: 'banana', drive: 'banana',
};
// Open identifications. Keep the visible habit separate from the species
// field. Bark colours here tint the dark, already brown bark texture.
const grey = ['#e1ddc7', '#fbf4e3'], dark = ['#b2a288', '#927c68'];
const narrow = { plant: 'longleaf', slim: .62, bark: grey, fine: 1.24 };
const small = { plant: 'leafy', slim: .47, fork: .105, low: .12, fine: 1.43, bark: grey };
const paired = { plant: 'pinnate', slim: .66, low: .36, fine: 1.16 };
const forms = {
  gate: { ...narrow, thick: 3.24, low: .158, fork: .195, slim: 1.07, limb: .8, bark: dark, tone: .85, lean: [-1.4, .58] },
  far: { plant: 'mangofull', thick: 2.1, low: .36, tone: .8 },
  fork: { ...narrow, fork: .15, low: .15, thick: 1.57, tone: 1.07, bark: dark },
  loose: { ...small, low: .33, fork: .27, leaves: .64, thick: .87, tone: 1.23, lean: [-.66, .34] },
  fern: { ...paired, fork: .28, tone: 1.14, leaves: .83 },
  pinkleaf: { ...narrow, low: .42, slim: .48, leaves: .53, thick: .6, tone: 1.29 },
  pinkbush: { ...small, plant: 'longleaf', thick: 2.7, low: .06, tone: 1.02, lean: [-.31, -.18] },
  tower: { ...small, low: .37, slim: .34, thick: .86, leaves: .61, lean: [-.26, 1.26], tone: 1.28 },
  pods: { ...paired, pods: 108, fork: .16, leaves: .79, low: .26, tone: 1.02, lean: [.1, -.6] },
  russet: { ...small, plant: 'flush', low: .215, thick: 1.84, tone: .87, slim: .81 },
  paired: { ...small, low: .36, fork: .23, thick: .73, leaves: .7, lean: [.34, .1] },
  porch: { ...small, low: .21, thick: 1.43, tone: .83 },
  bare: { ...paired, leaves: .34, thick: .82, fork: .45, low: .43, lean: [.63, .21] },
  steep: { ...paired, slim: .43, fork: .108, thick: 1.1, leaves: .96, low: .38, slim: .97, limb: 1.49 },
  slim1: { ...narrow, leaves: .43, slim: .5, bark: dark, thick: .61, lean: [-.31, .03] },
  slim2: { ...narrow, leaves: .35, slim: .42, bark: dark, thick: .55, lean: [.36, -.35] },
  mound: { ...small, plant: 'longleaf', low: .12, thick: 1.72, tone: 1.12, leaves: .82, fine: 1.16 },
  plume: { ...paired, slim: .42, low: .3, leaves: .71, tone: 1.35, lean: [-.29, .14] },
  bent: { ...small, fork: .34, low: .37, lean: [.7, 1.06], tone: .91, slim: .76 },
  thin: { ...small, fork: .4, low: .38, leaves: .72, lean: [.81, -.48] },
  purple: { ...small, plant: 'crapewild', low: .29, fork: .21, thick: 1.3, leaves: .95, flower: .44, tone: .98 },
  pale: { ...small, low: .41, leaves: .44, thick: .79, tone: 1.56 },
  drive1: { ...small, tone: 1.05, low: .27 },
  drive2: { ...small, tone: .78, thick: 1.24 },
  corner: { ...small, plant: 'longleaf', thick: 1.64, fine: 1.72, tone: .94, low: .2 },
  post: { ...small, low: .18, thick: 1.72, tone: .86 },
  sapling: { ...small, slim: .31, fork: .32, low: .42, thick: .42, leaves: .32, tone: 1.44 },
  climber: { ...small, low: .48, fork: .31, thick: .85, slim: .41, tone: .89 },
  copper: { ...small, plant: 'flush', low: .32, tone: 1.18, slim: .48 },
  pruned: { ...small, low: .53, fork: .34, leaves: .64, thick: .81, slim: .62, tone: 1.24 },
  young: { ...narrow, tone: 1.59, slim: .51, low: .33, leaves: .81 },
  beyond: { ...narrow, low: .17, fork: .14, thick: 1.37, bark: dark, tone: .84 },
};
export const special = [];
function plants(p) {
  const records = row('trees');
  p.drawnTrees = [];
  p.trees = p.trees.filter((t, i) => {
    const id = records[i].properties.code_id, key = id.slice(7), species = Object.keys(names).find(name => t.map.note.startsWith(name + '.'));
    const H = t.map.height_m, W = t.map.crown_radius_m, form = names[species] || other[key] || t.kind;
    t.map.code_id = id;
    if (names[species]) Object.assign(t.map, { species, basis_species: 'seen' });
    Object.assign(t, { H, W, key, form, fit: true, blades: key === 'gate' || key === 'pinkbush' ? .86 : true });
    if (form === 'coconut') Object.assign(t, { palm: 'coconut', H: H - 3.45, leafLength: W * 1.09, fronds: key === 'east' ? 18 : 21, lean: key === 'east' ? [-.34, -2.35] : [-.75, -1.45] });
    // t12/t14: a mature column. Its lowest sprays meet the shed roof.
    else if (form === 'mast') Object.assign(t, { plant: 'mastspray', thick: 2.3, low: .15, split: 1.18, blunt: 2.5, tone: .98, bark: dark, lean: [-.39, .38] });
    else if (form === 'mango') Object.assign(t, { plant: 'mangofull', thick: 1.2, tone: .88, slim: .81, fork: .255, low: .235, fine: 1.24, bark: dark, lean: [-.54, -.18] });
    else if (form === 'badam') Object.assign(t, { plant: 'badamfull', thick: 1.4, fine: 1.15, low: key === 'tier1' ? .22 : .25, tone: .84, bark: grey, lean: key === 'tier2' ? [.61, 1.52] : [-.38, -.76] });
    else if (form === 'papaya') Object.assign(t, { plant: form, lean: key === 'pink' ? [.03, .17] : [.19, -.22 * Math.sin(H * 5)] });
    else if (key === 'rosette') Object.assign(t, { plant: 'plume', lean: [.17, -.08] });
    else if (['banana', 'fronds', 'fan'].includes(form)) { special.push(t); p.drawnTrees.push(t); return false; }
    else if (form === 'peepal') Object.assign(t, { plant: form, thick: 1.35, tone: .72, low: .303, fork: .205, slim: .72, limb: .68, lean: [-.47, -.11] });
    else Object.assign(t, forms[key]);
    return true;
  });
}
// The main carriageway here falls to about 1.35 m. Across the earth
// entrance, distribute the rise to the 3 m gate over the full available
// distance. Fade into the existing ground at the kerb and the two walls.
const apron = {
  p: patch(-6.9, .16, -5.42, 3.38),
  grade(e, n, ground) {
    const s = -(e + 440) * d - (n + 1299) * c, u = (e + 440) * c - (n + 1299) * d;
    const run = 6.49 - .124 * (u + 1), t = 1 + s / run;
    const end = Math.max(0, 1 - 6.2 * Math.min(t, 1 - t));
    const weight = Math.max(0, Math.min(1 - end * end, (u + 5.42) / 2.3, (3.38 - u) / 2));
    const low = 1.34 - .032 * (u + 1);
    return ground + weight * (low + (2.99 - low) * t - ground);
  },
};
export function withStreet(p) {
  plants(p);
  for (const l of p.lamps) { l.drawn = true; l.heads = [[1.13, 0, 0]]; }
  p.poles.drawn = true; // transformer and cable poles, built with their actual cross arms
  Object.assign(p.roads[0], { surveyedMarks: true, joints: .23, flatR: 21, flatL: 20 });
  for (const b of p.buildings) if (/^pl(sheet|tower|high)/.test(b.id)) b.onPosts = true;
  p.drawnWalls = p.walls.splice(5);
  p.walls[4].cap = '#3e4031';
  return Object.assign(p, { standing, pads: [apron], checked: p.sourceRecord.looked, seed: 97211, late: true, turf, areas, marks });
}
