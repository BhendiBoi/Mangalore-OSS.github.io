// Questions to the city. Works on the layers of the open dataset (GeoJSON), in the browser and in Node, and never changes them.
//   ask(layers).from('trees').where({ species: 'mango' }).near([74.8440, 12.8790], 200).count('area')
//   ask(layers).within({ road: 'Court Road' }).from('walls').sum('length_m')      a street, an area or a circle first, then the question
// Ready questions with a name (gaps between lamps, narrow footpaths ...): questions.js. From the command line: node scripts/query.mjs
import { toMetres } from '../geo.js';
import { commonName, filledIn, speciesOf } from './species.js';
const points = (g) => (g.type === 'Point' ? [g.coordinates] : g.type === 'Polygon' ? g.coordinates[0] : g.type === 'MultiLineString' ? g.coordinates.flat() : g.coordinates);
/** Metres from a point to a thing; 0 inside an area. */
export function distance([lon, lat], g) {
  const [x, y] = toMetres(lon, lat), P = points(g).map((c) => toMetres(c[0], c[1])); if (P.length === 1) return Math.hypot(P[0][0] - x, P[0][1] - y); let best = Infinity, inside = false;
  for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], u = P[i][0] - a, v = P[i][1] - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1e-9))); best = Math.min(best, Math.hypot(a + u * t - x, b + v * t - y)); if (b > y !== P[i][1] > y && x < (u * (y - b)) / v + a) inside = !inside; }
  return g.type === 'Polygon' && inside ? 0 : best;
}
const box = (g) => { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (const q of points(g)) { const [e, n] = toMetres(q[0], q[1]); a = Math.min(a, e); b = Math.max(b, e); c = Math.min(c, n); d = Math.max(d, n); } return [a, b, c, d]; };
/** Roughly the middle of a thing, [longitude, latitude]. */
export const middle = (g) => { if (g.type === 'Point') return g.coordinates; const P = points(g); return g.type === 'Polygon' ? [0, 1].map((i) => P.slice(0, -1).reduce((s, c) => s + c[i], 0) / (P.length - 1)) : P.length === 2 ? [0, 1].map((i) => (P[0][i] + P[1][i]) / 2) : P[P.length >> 1]; };
const same = (have, want) => (typeof want === 'function' ? want(have) : want instanceof RegExp ? want.test(have ?? '') : Array.isArray(want) ? want.some((w) => same(have, w)) : want === null ? have == null || have === '' : Array.isArray(have) ? have.map(String).includes(String(want)) : String(have ?? '').toLowerCase() === String(want).toLowerCase());
/** A list of things that can be narrowed down step by step. Every step gives a new list. */
export class Found {
  constructor(things) { this.things = things; }
  /** { area: 'mgroad' }, { height_m: (h) => h > 12 }, { note: /wall/ }, { species: null } for: not known */
  where(o) { return new Found(this.things.filter((t) => Object.entries(o).every(([k, w]) => (k === 'species' && typeof w === 'string' ? same(t.p.species, w) || same(t.p.common, w) || new RegExp(`\\b${w.replace(/[^\p{L} -]/gu, '')}`, 'iu').test(t.p.common || '') : same(t.p[k], w))))); }
  near(at, metres) { return new Found(this.things.map((t) => ({ ...t, away_m: +distance(at, t.g).toFixed(1) })).filter((t) => t.away_m <= metres).sort((a, b) => a.away_m - b.away_m)); }
  /** Any property, or several joined by a plus sign: 'area+kind'. Biggest first. */
  count(by) { if (!by) return this.things.length; const m = new Map(); for (const t of this.things) { const k = by.split('+').map((q) => t.p[q] ?? 'not known').join(' · '); m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); }
  sum(k) { return +this.things.reduce((s, t) => s + (Number(t.p[k]) || 0), 0).toFixed(1); }
  /** Smallest, middle and biggest value, and how many things have one. */
  range(k) { const L = this.things.map((t) => t.p[k]).filter((v) => typeof v === 'number').sort((a, b) => a - b); return L.length ? { have: L.length, of: this.things.length, min: L[0], middle: L[L.length >> 1], max: L.at(-1) } : null; }
  list(n = Infinity) { return this.things.slice(0, n).map((t) => ({ ...t.p, at: points(t.g)[0], ...(t.away_m === undefined ? {} : { away_m: t.away_m }) })); }
}
/** Things that belong to a street: they carry its name, or, if they carry none, they stand at most `reach` metres beyond its edge. */
function beside(road, roads, reach) {
  const own = roads.filter((r) => same(r.p.road, road) || same(r.p.name, road)); if (!own.length) throw Error(`No street "${road}" is built. Near to it: ${[...new Set(roads.map((r) => r.p.road))].filter((r) => r.toLowerCase().includes(String(road).toLowerCase().split(' ')[0])).slice(0, 8).join(', ') || 'none'}`);
  const names = new Set(own.map((r) => r.p.road)), L = own.map((r) => ({ g: r.g, w: Math.max(r.p.width_left_m || 0, r.p.width_right_m || 0, (r.p.width_m || 0) / 2) + reach, b: box(r.g) }));
  return (t) => { if (t.p.road) return names.has(t.p.road); const at = middle(t.g), [e, n] = toMetres(...at); return L.some(({ g, w, b }) => e > b[0] - w && e < b[1] + w && n > b[2] - w && n < b[3] + w && distance(at, g) <= w); };
}
/** layers: { trees: FeatureCollection, ... }. drawn: from drawnPlants(), if the 3D scene is at hand. Trees get more properties: species and common (from tag, note or 3D), species_from, species_sure, and placed.
 *  Records that were taken back (status removed) keep their number in the dataset, but are not things of the city: they are left out unless `removed` is true. */
export function ask(layers, { drawn, removed = false } = {}) {
  const done = new Map(), tree = (x) => { const s = speciesOf(x.properties, drawn?.(toMetres(...x.geometry.coordinates))); return { ...x.properties, species: s.name, common: s.name && commonName(s.name), species_from: s.from, species_sure: s.sure, ...(s.maybe ? { maybe: s.maybe.map(commonName).join(' or ') } : {}), placed: filledIn(x.properties) ? 'filled in' : 'one by one' }; };
  const read = (name) => { if (!layers[name]) throw Error(`There is no layer "${name}". There are: ${Object.keys(layers).join(', ')}`); if (!done.has(name)) done.set(name, layers[name].features.filter((x) => removed || x.properties.status !== 'removed').map((x) => ({ p: name === 'trees' ? tree(x) : x.properties, g: x.geometry }))); return done.get(name); };
  const city = (tests) => ({ layers: Object.keys(layers), from: (name) => new Found(tests.reduce((L, f) => L.filter(f), read(name))),
    /** The same city, but only one street, one area, or a circle: { road: 'Court Road', reach: 12 }, { area: 'mgroad' }, { near: [lon, lat, metres] } */
    within: ({ road, reach = 12, area, near }) => city([...tests, ...(road ? [beside(road, read('roads'), reach)] : []), ...(area ? [(t) => same(t.p.area, area)] : []), ...(near ? [(t) => distance(near, t.g) <= (near[2] || 50)] : [])]) });
  return city([]);
}
