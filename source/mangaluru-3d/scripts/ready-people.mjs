// The lines people walk on along every open street, worked out beforehand from the walls, the lanes and what is parked. In the browser this took
// 14 seconds, spread over the first minutes: while somebody was already driving, and the pictures came unevenly for as long.
// Run from the repository root with Node 26 after ready-traffic.mjs:  node scripts/ready-people.mjs     Only look whether it is up to date:  --check
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { pack } from './ready-binary.mjs';
globalThis.location = { search: '' }; globalThis.matchMedia = () => ({ matches: false });
const FILE = 'src/ready/computer/people.bin', check = process.argv.includes('--check'), THREE = await import('three');
const { walkLines } = await import('../src/people/join.js'), { Obstacles } = await import('../src/game/play.js'), { groundHeight } = await import('../src/terrain.js'), { restoreTraffic } = await import('../src/ready/traffic.js'), { restorePeople, PART, SIDE } = await import('../src/ready/people.js'), { streetsKey } = await import('../src/ready/computer.js');
const q = gunzipSync(readFileSync('src/ready/computer/traffic.bin')), { T } = restoreTraffic(q.buffer.slice(q.byteOffset, q.byteOffset + q.length)), grid = new Obstacles(groundHeight);
for (const f of ['walls.data', 'walls.more', 'walls.west']) await grid.load((await import(`../src/places/${f}.js`)).default, new THREE.Group());
const steps = walkLines({ height: groundHeight, fleet: { T }, grid }); let r; do r = steps.next(); while (!r.done); const { raw, lines, crossed } = r.value;
const points = [], wide = [], rows = (L) => L.map((l) => { let was = [0, 0, 0]; for (const p of l.pts) { const now = p.map((v) => Math.round(v * PART)); points.push(...now.map((v, i) => v - was[i])); was = now; } return [l.R.id, l.side, l.foot, l.pts.length]; });
const data = pack((array) => { const a = rows(lines), b = rows(raw.filter((l) => crossed.has(l.R.id))); for (const l of lines) for (const [p, o] of l.beside) wide.push(Math.round(-p / SIDE), Math.round(o / SIDE)); return { key: streetsKey(), lines: a, raw: b, points: array(Int32Array.from(points)), wide: array(Uint8Array.from(wide)) }; });
if (check) { if (!existsSync(FILE) || !gunzipSync(readFileSync(FILE)).equals(data)) { console.error(FILE + ' is out of date. Run node scripts/ready-people.mjs'); process.exit(1); } } else writeFileSync(FILE, gzipSync(data, { level: 9 }));
const back = restorePeople(data.buffer.slice(data.byteOffset, data.byteOffset + data.length)); let worst = 0; back.lines.forEach((l, i) => l.pts.forEach((p, k) => { const o = lines[i].pts[k]; worst = Math.max(worst, Math.hypot(p[0] - o[0], p[1] - o[1])); if (l.beside[k].some((v, j) => Math.abs(v - lines[i].beside[k][j]) > 1e-6)) throw new Error('width differs'); })); if (back.lines.length !== lines.length || worst > 2e-4) throw new Error('not the same lines');
console.log(`${lines.length} lines, ${points.length / 3} points, ${(readFileSync(FILE).length / 1e6).toFixed(2)} MB${check ? '; up to date' : ''}`);
