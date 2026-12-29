// Ask the city a question. Reads only.
//   node scripts/query.mjs                                   what can be asked
//   node scripts/query.mjs ask                               the ready questions, for example: lamp-gaps, narrow-footpaths, tangles, green-streets
//   node scripts/query.mjs ask street street="Court Road"    everything on one street, counted
//   node scripts/query.mjs ask lamp-gaps over=80 top=20      ask one of them; street= or area= or near=lon,lat,m keeps to one place
//   node scripts/query.mjs labels street-things              every label of a layer, what it means, and which values are in use
//   node scripts/query.mjs species                           every species, with the number of trees and where the name stands
//   node scripts/query.mjs trees species=mango by=area       how many mango trees in each area
//   node scripts/query.mjs trees area=mgroad species=        trees there without a species (empty = not known)
//   node scripts/query.mjs street-lights near=74.8450,12.8759,100 list=5
//   node scripts/query.mjs buildings storeys=">=5" by=area   also <, >, <=, >=, and note=~wall for: contains
//   node scripts/query.mjs trees street="KRR Road" by=common a street works for every layer, also where things carry no street name
//   node scripts/query.mjs trees placed="one by one" sum=... range=height_m   add "json" for a machine
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ask } from '../src/query/index.js';
import { QUESTIONS, answer } from '../src/query/questions.js';
import { commonName, drawnPlants } from '../src/query/species.js';
const HOME = join(dirname(fileURLToPath(import.meta.url)), '..');
/** Everything at once, for other scripts: const city = await openCity(); city.from('trees')... `scene: false` leaves the 3D scene out, which is faster. */
export async function openCity({ scene = true } = {}) {
  const DIR = [join(HOME, 'dataset/layers'), join(HOME, '../../data/mangaluru-3d/layers')].find(existsSync), files = readdirSync(DIR).filter((f) => f.endsWith('.geojson') && !f.startsWith('._')), cache = {}, layers = {};
  for (const f of files) Object.defineProperty(layers, f.slice(0, -8), { enumerable: true, get: () => (cache[f] ||= JSON.parse(readFileSync(join(DIR, f), 'utf8'))) });
  let drawn; if (scene) { const [{ PLACES }, flora] = await Promise.all([import('../src/places/index.js'), import('../src/flora/species.js')]); drawn = drawnPlants(PLACES, ...Object.values(flora).filter((v) => v && typeof v === 'object')); }
  return ask(layers, { drawn });
}
/** What the data dictionary says about each label: 'layer,field' -> meaning. */
function meanings() { const f = [join(HOME, 'dataset/data_dictionary.csv'), join(HOME, '../../data/mangaluru-3d/data_dictionary.csv')].find(existsSync), m = new Map(); let row = [''], q = false; const end = () => { if (row.length > 6) m.set(`${row[0]},${row[1]}`, row[6]); row = ['']; }; for (const c of readFileSync(f, 'utf8')) { if (c === '"') q = !q; else if (c === ',' && !q) row.push(''); else if (c === '\n' && !q) end(); else row[row.length - 1] += c; } end(); return m; }
const table = (rows) => { const w = rows[0].map((_, i) => Math.max(...rows.map((r) => String(r[i]).length))); for (const r of rows) console.log(r.map((c, i) => (typeof c === 'number' ? String(c).padStart(w[i]) : String(c).padEnd(w[i]))).join('  ').trimEnd()); };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [what, ...rest] = process.argv.slice(2), json = rest.includes('json'), O = Object.fromEntries(rest.filter((r, i) => r !== 'json' && !(i === 0 && ['ask', 'labels'].includes(what))).map((r) => { const i = r.indexOf('='); if (i < 0) { console.log(`I do not understand "${r}". Write it as name=value.`); process.exit(1); } return [r.slice(0, i), r.slice(i + 1)]; })), { by, list, near, sum, range, street, ...where } = O, stop = (t) => { console.log(t); process.exit(1); };
  const at = near && near.split(',').map(Number); if (at && !(at[0] > 70 && at[0] < 80 && at[1] > 10 && at[1] < 16)) stop('near=longitude,latitude,metres. Longitude comes first, for example near=74.8450,12.8759,100');
  const name = what === 'ask' ? process.argv[3] : null, city = await openCity({ scene: what === 'species' || what === 'trees' || name === 'street' || name === 'species' });
  if (!what) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport')[0].replace(/^\/\/ ?/gm, '')); console.log('\nLayers: ' + city.layers.join(', ')); process.exit(0); }
  if (what === 'ask') {
    if (!name) { table(Object.entries(QUESTIONS).map(([k, q]) => [k, q.asks, [q.needs === 'road' ? 'needs street=' : '', ...Object.entries(q.takes || {}).map(([a, v]) => `${a}=${v}`)].filter(Boolean).join(' ')])); process.exit(0); }
    const { top, area, ...values } = where; let a; try { a = answer(city, name, { road: street, area, near: at, ...Object.fromEntries(Object.entries({ ...values, ...(top && QUESTIONS[name]?.takes?.top ? { top } : {}) }).map(([k, v]) => [k, Number.isNaN(Number(v)) ? v : Number(v)])) }); } catch (e) { stop(e.message); }
    const n = Number(top) || 30, rows = a.rows.slice(0, n); if (json) console.log(JSON.stringify({ asks: a.asks, says: a.says, head: a.head, rows: a.rows })); else { console.log(`${a.asks}${a.says ? `\n${a.says}` : ''}\n`); table([a.head, ...rows]); if (a.rows.length > n) console.log(`\n${a.rows.length - n} more: top=${a.rows.length}`); } process.exit(0);
  }
  if (what === 'labels') {
    const l = process.argv[3]; if (!city.layers.includes(l)) stop(`Which layer? ${city.layers.join(', ')}`); const F = city.from(l), K = [...new Set(F.things.flatMap((t) => Object.keys(t.p)))], mean = meanings();
    for (const k of K) { const have = F.where({ [k]: (v) => v !== undefined && v !== null }), C = have.count(k), r = F.range(k), values = r && r.have === have.count() ? `${r.min} to ${r.max}, middle ${r.middle}` : C.length <= 14 && (C.length < have.count() || C.length < 4) ? C.map(([v, n]) => `${v} ${n}`).join(', ') : `${C.length} different ones, for example: ${C[0]?.[0]}`; console.log(`${k}  (${have.count()} of ${F.count()})\n    ${mean.get(`${l},${k}`) || mean.get(`*,${k}`) || ({ species: 'Scientific name, from the property, the note or the plant it is drawn as', common: 'Everyday name of the species', species_from: 'Where the species stands: tag, note or 3d', species_sure: 'How sure the species is', placed: 'one by one, or filled in by the computer inside an outline', maybe: 'Kinds between which the note leaves it open' })[k] || ''}\n    ${values}`); } process.exit(0);
  }
  if (!city.layers.includes(what) && what !== 'species') { console.log(`There is no layer "${what}". There are: species, ${city.layers.join(', ')}`); process.exit(1); }
  const op = (v) => { const m = v.match(/^(>=|<=|>|<|~)(.+)$/); if (!m) return v === '' ? null : v; const x = Number(m[2]); return m[1] === '~' ? (h) => String(h ?? '').toLowerCase().includes(m[2].toLowerCase()) : (h) => typeof h === 'number' && (m[1] === '>' ? h > x : m[1] === '<' ? h < x : m[1] === '>=' ? h >= x : h <= x); };
  let here = city; try { if (street) here = city.within({ road: street }); } catch (e) { stop(e.message); } const all = here.from(what === 'species' ? 'trees' : what), known = new Set(all.things.flatMap((t) => Object.keys(t.p))); for (const k of [...Object.keys(where), ...(by ? by.split('+') : []), sum, range].filter(Boolean)) if (!known.has(k)) { console.log(`"${what}" has no property "${k}". It has: ${[...known].join(', ')}`); process.exit(1); }
  let q = all.where(Object.fromEntries(Object.entries(where).map(([k, v]) => [k, op(v)]))); if (at) q = q.near(at, at[2] || 50);
  if (what === 'species') {
    const one = q.where({ placed: 'one by one' }), from = (n, f) => one.where({ species: (s) => s === n, species_from: f }).count(), rows = one.where({ species: (s) => s }).count('species').map(([n, c]) => [commonName(n), n, c, from(n, 'tag'), from(n, 'note'), from(n, '3d')]);
    const out = { trees: q.count(), one_by_one: one.count(), with_species: rows.reduce((s, r) => s + r[2], 0), settled_by_a_picture: one.where({ species_sure: 'seen' }).count(), note_leaves_it_open: one.where({ species: null, species_from: 'note' }).count(), no_name_anywhere: one.where({ species: null, species_from: null }).count(), species: rows };
    if (json) console.log(JSON.stringify(out)); else { table([['Common name', 'Scientific name', 'Trees', 'by tag', 'by note', 'by 3D'], ...rows]); console.log(`\n${out.trees} trees, ${out.one_by_one} of them placed one by one. ${out.with_species} of those have a species (${rows.length} kinds), ${out.settled_by_a_picture} settled by a picture. ${out.note_leaves_it_open} have a note that leaves it open, ${out.no_name_anywhere} have no name anywhere.`); }
  } else {
    const out = { found: q.count(), ...(by ? { by: q.count(by) } : {}), ...(sum ? { sum: q.sum(sum) } : {}), ...(range ? { range: q.range(range) } : {}), ...(list ? { list: q.list(Number(list) || 10) } : {}) };
    if (json) console.log(JSON.stringify(out)); else { console.log(`${out.found} of ${all.count()} in ${what}`); if (by) table(out.by.length ? out.by : [['nothing', 0]]); if (sum) console.log(`${sum} together: ${out.sum}`); if (range) console.log(out.range ? `${range}: ${out.range.min} to ${out.range.max}, middle ${out.range.middle}, known for ${out.range.have} of ${out.range.of}` : `${range}: no numbers`); for (const x of out.list || []) console.log(JSON.stringify(x)); }
  }
}
