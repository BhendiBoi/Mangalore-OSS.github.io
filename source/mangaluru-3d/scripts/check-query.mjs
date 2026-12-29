// Do the ready questions (src/query/questions.js) count right? Every one is asked once, and the important numbers are counted again here in another way, straight from the files.
//   node scripts/check-query.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openCity } from './query.mjs';
import { QUESTIONS, answer } from '../src/query/questions.js';
import { KINDS } from '../src/query/species.js';
import { LOOK } from '../src/map3d/trees.js';
const HOME = join(dirname(fileURLToPath(import.meta.url)), '..'), DIR = [join(HOME, 'dataset/layers'), join(HOME, '../../data/mangaluru-3d/layers')].find(existsSync), bad = [], city = await openCity({ scene: false });
const raw = (l) => JSON.parse(readFileSync(join(DIR, `${l}.geojson`), 'utf8')).features.filter((f) => f.properties.status !== 'removed'), same = (what, a, b) => { if (a !== b) bad.push(`${what}: the library says ${a}, counted again it is ${b}`); };
const STREET = 'KS Rao Road'; for (const [k, q] of Object.entries(QUESTIONS)) try { const a = answer(city, k, q.needs === 'road' ? { road: STREET } : {}); if (!a.rows.length) bad.push(`${k}: no answer at all`); if (a.rows.some((r) => r.length !== a.head.length)) bad.push(`${k}: a row does not fit its head`); if (a.rows.flat().some((v) => v === undefined || Number.isNaN(v) || /undefined|NaN/.test(String(v)))) bad.push(`${k}: an empty value in the answer`); } catch (e) { bad.push(`${k}: ${e.message}`); }
// the same numbers, counted another way
const rows = (k, o) => answer(city, k, o).rows, T = raw('street-things'), sum = (L, k) => Math.round(L.reduce((s, f) => s + (f.properties[k] || 0), 0));
same('trees', city.from('trees').count(), raw('trees').length); same('trees with the property species', city.from('trees').where({ species_from: 'tag' }).count(), raw('trees').filter((f) => f.properties.species).length);
same('street lights', rows('lamps').reduce((s, r) => s + r[1], 0), raw('street-lights').length);
same('narrow footpaths', rows('narrow-footpaths', { under: 1 }).length, T.filter((f) => f.properties.kind === 'footpath-width' && f.properties.clear_m < 1).length);
same('footpath of concrete, metres', rows('footpaths').find((r) => r[0] === 'concrete')?.[2], sum(raw('footpaths').filter((f) => f.properties.material === 'concrete'), 'length_m'));
same('tangles', rows('tangles').reduce((s, r) => s + r[1], 0), T.filter((f) => f.properties.wires === 'tangle').length);
same('bad drains', rows('bad-drains').length, T.filter(({ properties: p }) => p.kind === 'drain' && (p.form === 'open' || p.condition === 'broken' || p.condition === 'blocked')).length);
same('walls of laterite, metres', rows('walls').find((r) => r[0] === 'wall, laterite')?.[2], sum(raw('walls').filter((f) => f.properties.material === 'laterite' && f.properties.kind === 'wall'), 'length_m'));
// trees along one street, and the gaps between its lamps, by brute force: a point every half metre along the road
const R = Math.PI / 180, m = (a, b) => Math.hypot((a[0] - b[0]) * 111320 * Math.cos(12.88 * R), (a[1] - b[1]) * 110620), dense = (f) => { const P = f.geometry.coordinates, o = []; for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil(m(P[i - 1], P[i]) * 2)); for (let k = 0; k < n; k++) o.push([0, 1].map((j) => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * k / n)); } o.push(P.at(-1)); return o; };
{ const own = raw('roads').filter((f) => f.properties.road === STREET).map((f) => ({ d: dense(f), w: Math.max(f.properties.width_left_m || 0, f.properties.width_right_m || 0, f.properties.width_m / 2) + 12 })), n = raw('trees').filter((t) => own.some((r) => r.d.some((q) => m(q, t.geometry.coordinates) <= r.w))).length, got = city.within({ road: STREET }).from('trees').count(); if (Math.abs(n - got) > Math.max(1, n * 0.02)) bad.push(`trees along ${STREET}: the library says ${got}, counted again it is ${n}`); }
{ const L = raw('street-lights').map((f) => f.geometry.coordinates), far = (f) => { let best = 0, run = 0; const D = dense(f); D.forEach((q, i) => { if (i) run += m(D[i - 1], q); if (L.some((l) => m(l, q) <= 25)) run = 0; best = Math.max(best, run); }); return best; }, top = rows('lamp-gaps')[0], longest = Math.max(...raw('roads').filter((f) => f.properties.kind === 'road').map(far)); if (Math.abs(longest - top[0]) > 11) bad.push(`longest gap between lamps: the library says ${top[0]} m, counted again it is ${Math.round(longest)} m`); }
{ const used = [...new Set(raw('trees').map((f) => f.properties.species).filter(Boolean))], names = KINDS.map((k) => k[0]); for (const s of used) if (!names.includes(s)) bad.push(`src/query/species.js: "${s}" of the dataset is missing in the list`); for (const s of names) if (!LOOK[s]) bad.push(`src/map3d/trees.js: ${s} has no colour and icon`); }
{ const twice = KINDS.map((k) => k[0]).filter((k, i, L) => L.indexOf(k) !== i); if (twice.length) bad.push(`src/query/species.js: twice in the list: ${twice}`); }
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log(`${Object.keys(QUESTIONS).length} questions answered; the numbers counted again agree`);
