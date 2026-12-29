// Real names on boards (src/real-names/*.json): filled in, on a building that stands, used in the code, and nowhere in the dataset.
//   node scripts/check-names.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { against } from './against.mjs';
const HOME = join(dirname(fileURLToPath(import.meta.url)), '..'), DIR = join(HOME, 'src/real-names'), bad = [], S = JSON.parse(readFileSync(join(HOME, 'schemas/real-name.schema.json'), 'utf8')), { BUILDINGS } = await import('../src/places/index.js'), IDS = new Set(BUILDINGS.map((b) => b.id));
const walk = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.name.startsWith('._') ? [] : f.isDirectory() ? walk(join(d, f.name)) : [join(d, f.name)])) : []);
// words('building.board', { en: 'STORE' }) in the code: which boards can have a real name, and with which lines
const BOARDS = new Map(); for (const f of walk(join(HOME, 'src/places')).filter((f) => f.endsWith('.js'))) for (const m of readFileSync(f, 'utf8').matchAll(/\bwords\('([^']+)', \{([^}]*)\}\)/g)) { if (BOARDS.has(m[1])) bad.push(`${m[1]} is used for two boards`); BOARDS.set(m[1], new Set([...m[2].matchAll(/(\w+): /g)].map((q) => q[1]))); }
const one = (q, at) => { const L = against(S, q).map((l) => `${at}: ${l.join(': ')}`); for (const [k, t] of Object.entries(q.words || {})) { if (typeof t !== 'string' || !t || t.length > 60) L.push(`${at}: words.${k} must be a text of 1 to 60 letters`); else if ((t.match(/\p{Nd}/gu) || []).length > 5) L.push(`${at}: "${t}" looks like a telephone number`); else if (/\b(dr|adv|mr|mrs|ms|prof)\b\.?\s/i.test(t)) L.push(`${at}: "${t}" looks like the name of a private person`); } return L; };
const files = readdirSync(DIR).filter((f) => f.endsWith('.json') && !f.startsWith('._')), done = [];
for (const f of files) {
  let q; try { q = JSON.parse(readFileSync(join(DIR, f), 'utf8')); } catch (e) { bad.push(`${f}: this is not valid JSON. ${e.message}`); continue; }
  const L = one(q, f); bad.push(...L); if (L.length) continue; done.push(q);
  if (`${q.id}.json` !== f) bad.push(`${f}: the file must have the name of its id: ${q.id}.json`); if (q.id.split('.')[0] !== q.building) bad.push(`${f}: the id has to begin with the building, ${q.building}`); if (!IDS.has(q.building)) bad.push(`${f}: there is no building "${q.building}"`);
  const B = BOARDS.get(q.id); if (!B) bad.push(`${f}: no board in src/places asks for words('${q.id}', ...)`); else for (const k of Object.keys(q.words)) if (!B.has(k)) bad.push(`${f}: the board has no line "${k}". It has ${[...B].join(', ')}`);
}
{ const t = readFileSync(join(DIR, 'README.md'), 'utf8').match(/```json\n([\s\S]*?)```/); if (!t) bad.push('README.md: the example is missing'); else bad.push(...one(JSON.parse(t[1]), 'README.md, example')); }
// The name stands in its own file only: otherwise deleting the file would not take it down.
const NAMES = done.flatMap((q) => Object.values(q.words).filter((t) => t.length > 7).map((t) => [q.id, t.toLowerCase()]));
for (const [d, re] of [['src', /\.(js|json|html)$/], ['dataset', /\.(json|geojson|csv|md)$/], ['../../data/mangaluru-3d', /\.(json|geojson|csv|md)$/]]) for (const p of walk(join(HOME, d)).filter((p) => re.test(p) && !p.startsWith(DIR))) { const t = readFileSync(p, 'utf8').toLowerCase(); for (const [id, n] of NAMES) if (t.includes(n)) bad.push(`${p.slice(HOME.length + 1)}: holds the real name of ${id}. It may stand in src/real-names only`); }
console.log(bad.length ? 'WRONG:\n  ' + bad.join('\n  ') : `names ok: ${files.length} real name${files.length === 1 ? '' : 's'} on boards, each with a building and a dated picture, none in the dataset; ${BOARDS.size - files.length} boards that could have one show general words`); process.exit(bad.length ? 1 : 0);
