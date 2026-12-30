// The traffic of the computer version, worked out beforehand: where everything parks, how wide each lane is, and everybody already spread out.
// Doing this in the browser held the page up for 9 to 13 seconds. Run from the repository root with Node 26 after any change to roads, lanes,
// parked vehicles or houses at the road:  node scripts/ready-traffic.mjs     Only look whether it is up to date:  --check
// The development server does not use the file, so whoever changes a street sees the change at once.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { pack } from './ready-binary.mjs';
globalThis.location = { search: '' }; globalThis.matchMedia = () => ({ matches: false });
const FILE = 'src/ready/computer/traffic.bin', check = process.argv.includes('--check');
const { EDGE } = await import('../src/site.js'), { Traffic, parking, crowdFleet, MOST, busy, FLEET, AROUND, overlap } = await import('../src/traffic.js'), { restoreTraffic, obstacles } = await import('../src/ready/traffic.js'), { streetsKey } = await import('../src/ready/computer.js');
const parked = parking(EDGE), boxes = obstacles(parked), T = new Traffic(crowdFleet(MOST), boxes), b = busy('auto', 12);
T.jam = b.jam; T.fill(T.all, Math.min(MOST, Math.round(FLEET.length * b.k * AROUND)), true); for (let i = 0; i < 90; i++) T.step(1 / 30);

const far = (v) => (Number.isFinite(v) ? v : String(v));
function snapshot({ paths, still, cars, all, give, ...rest }, array) {
  const index = new Map(still.map((q, i) => [q, i]));
  const lanes = Object.values(paths).map(({ p, of, bx, limit, still: rows, ...lane }) => ({ ...lane, p: array(Float64Array.from(p.flat())), limit: array(Float64Array.from(limit)), still: rows.map((row) => row.map((q) => index.get(q))) }));
  for (const lane of lanes) for (const k in lane) if (lane[k] instanceof Float32Array) lane[k] = array(lane[k]);
  return { parked, extra: still.slice(boxes.length), lanes, state: { ...rest, give: give.map((g) => ({ ...g, P: g.P.name, stop: far(g.stop), end: far(g.end), spot: g.spot.map(far) })), all: all.map(({ P, nb, ...c }) => ({ ...c, nb: nb ? nb.map((o) => o.id) : nb })) }, active: cars.map((c) => c.id) };
}
const data = pack((array) => ({ key: streetsKey(), ...snapshot(T, array) })), packed = gzipSync(data, { level: 9 });
if (check) { if (!existsSync(FILE) || !gunzipSync(readFileSync(FILE)).equals(data)) { console.error(FILE + ' is out of date. Run node scripts/ready-traffic.mjs'); process.exit(1); } }
// What comes back has to be the same traffic, also half a minute later.
const copy = restoreTraffic(data.buffer.slice(data.byteOffset, data.byteOffset + data.length)); assert.equal(JSON.stringify(copy.parked), JSON.stringify(parked)); assert.equal(copy.T.still.length, T.still.length);
const stand = [...copy.boxes.slice(0, -1), ...copy.T.cars.filter((c) => !c.out).map((c) => c.box)]; let hits = 0; for (let i = 0; i < stand.length; i++) for (let j = 0; j < i; j++) if (Math.abs(stand[i].e - stand[j].e) < 20 && overlap(stand[i], stand[j])) { hits++; if (hits < 6) console.log('overlap', [stand[i], stand[j]].map((q) => `${q.of?.kind || 'driving'} ${q.e.toFixed(1)},${q.n.toFixed(1)}`).join(' with ')); }
for (let i = 0; i <= 900; i++) { if (i % 30 === 0) for (const c of T.all) for (const k of ['e', 'n', 'h', 'kind', 'out', 'v']) assert.equal(copy.T.all[c.id][k], c[k], `${k} of ${c.id} after ${i} steps`); T.step(1 / 30); copy.T.step(1 / 30); }
if (!check) writeFileSync(FILE, packed);
console.log(`${parked.length} parked, ${T.cars.length} on the road, ${hits} overlapping; ${(data.length / 1e6).toFixed(2)} MB, packed ${(packed.length / 1e6).toFixed(2)} MB; same as the original for 30 seconds${check ? '; up to date' : ''}`);
