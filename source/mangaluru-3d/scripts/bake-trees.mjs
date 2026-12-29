// The trees for the map of the whole city: where each one stands, its species and how sure that is. Made from the dataset, the notes and the plants of the 3D scene (src/query/), so that the map need not load the big file.
// node scripts/bake-trees.mjs            node scripts/bake-trees.mjs --check   only says whether the file still fits. Run it after export-dataset.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { openCity } from './query.mjs';
import { KINDS } from '../src/query/species.js';
import { toMetres } from '../src/geo.js';
const FILE = new URL('../src/map3d/trees.json', import.meta.url), city = await openCity(), groups = new Map(), known = new Set(KINDS.map((k) => k[0]));
/** One letter for how sure the species is: s seen, e estimated, n named in a note, l likely, d as it is drawn. m0, m1 ...: the note leaves it open between the kinds in `maybe`. */
const SURE = { seen: 's', estimated: 'e', named: 'n', likely: 'l', drawn: 'd' }, maybe = [];
for (const { p, g } of city.from('trees').things) {
  if (p.species && !known.has(p.species)) throw Error(`"${p.species}" is not in the list of src/query/species.js (tree ${p.id})`);
  const filled = p.placed === 'filled in', k = p.species && !filled ? p.species : filled ? 'filled in' : p.kind === 'palm' ? 'palm' : 'tree', [e, n] = toMetres(...g.coordinates); let s = SURE[p.species_sure] || ''; if (!p.species && p.maybe) { if (!maybe.includes(p.maybe)) maybe.push(p.maybe); s = `m${maybe.indexOf(p.maybe)}`; } if (filled) s = '';
  if (!groups.has(k)) groups.set(k, new Map()); const G = groups.get(k); if (!G.has(s)) G.set(s, []); G.get(s).push([Math.round(e * 10), Math.round(n * 10)]);
}
// Sorted, and each place as the way from the one before, in tenths of a metre: short numbers, a small file.
const pack = (L) => { let a = 0, b = 0; return L.sort((x, y) => Math.round(x[1] / 400) - Math.round(y[1] / 400) || x[0] - y[0] || x[1] - y[1]).flatMap(([e, n]) => { const o = [e - a, n - b]; a = e; b = n; return o; }); };
const size = (G) => [...G.values()].reduce((s, L) => s + L.length, 0), kinds = [...groups].sort((a, b) => size(b[1]) - size(a[1]) || (a[0] < b[0] ? -1 : 1)).map(([name, G]) => ` ${JSON.stringify(name)}: { ${[...G].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([s, L]) => `"${s}": ${JSON.stringify(pack(L))}`).join(', ')} }`);
const text = `{\n"about": "Trees for the map of the whole city. Made by scripts/bake-trees.mjs, not by hand. For each kind and each degree of certainty: east, north in tenths of a metre, always from the tree before.",\n"maybe": ${JSON.stringify(maybe)},\n"kinds": {\n${kinds.join(',\n')}\n}\n}\n`;
if (process.argv.includes('--check')) { let old = ''; try { old = readFileSync(FILE, 'utf8'); } catch { /* not there yet */ } console.log(old === text ? 'the trees of the map fit' : 'the trees have changed: node scripts/bake-trees.mjs'); process.exitCode = old === text ? 0 : 1; }
else { writeFileSync(FILE, text); console.log(`${[...groups.values()].reduce((s, G) => s + size(G), 0)} trees, ${[...groups.keys()].filter((k) => known.has(k)).length} species, ${(text.length / 1024).toFixed(0)} KB`); }
