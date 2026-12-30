// The far town of the computer version and what fills its squares, worked out beforehand: which plain blocks stand, every guessed tree, the barricades at
// closed roads, trees of the woods. It held the page up for about three seconds. After any change to roads or houses:  node scripts/ready-town.mjs     Only look:  --check
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { pack } from './ready-binary.mjs';
globalThis.location = { search: '' }; globalThis.matchMedia = () => ({ matches: false });
const FILE = 'src/ready/computer/town.bin', check = process.argv.includes('--check');
const { farBlocks, farTrees } = await import('../src/far.js'), { getSeed } = await import('../src/textures.js'), { countSquares, squares, giveSquares } = await import('../src/route/build.js'), { streetsKey } = await import('../src/ready/computer.js'), { readTown } = await import('../src/ready/streets.js'), { unpack } = await import('../src/ready/binary.js');
const trees = farTrees(), seed = getSeed(), blocks = farBlocks(), S = countSquares(), plain = JSON.parse(JSON.stringify(S));
const data = pack((array) => { const groups = {}; for (const [k, L] of Object.entries(trees)) groups[k] = [array(Float32Array.from(L.flatMap((t) => [t.e, t.n, t.h, t.s]))), array(Float64Array.from(L, (t) => t.c))]; return { key: streetsKey(), blocks: array(Int32Array.from(blocks)), seed, groups, squares: plain }; }), packed = gzipSync(data, { level: 9 });
if (check && (!existsSync(FILE) || !gunzipSync(readFileSync(FILE)).equals(data))) { console.error(FILE + ' is out of date. Run node scripts/ready-town.mjs'); process.exit(1); }
// The same squares, with the same things in the same order, whether counted or read.
const say = (L) => JSON.stringify(L.map((q) => [q.i, q.j, q.todo.map(([t, o]) => (t === 'edge' ? [t, o[0].id, o[1], o[2]] : t === 'pole' ? [t, o.place.id, o.i] : [t, o.id ?? null, o.e ?? null, o.n ?? null, o.kind ?? null, o.s ?? null, o.q ?? null, o.draw?.name ?? null, o.w ?? null, o.yaw ?? null]))]));
const bytes = data.buffer.slice(data.byteOffset, data.byteOffset + data.length), counted = say(squares()), after = getSeed(), fresh = await import('../src/route/build.js?again'); fresh.giveSquares(unpack(bytes).data.squares); assert.equal(say(fresh.squares()), counted); assert.equal(getSeed(), after); void giveSquares;
const T = readTown(bytes); assert.deepEqual([...T.blocks], blocks); for (const k in trees) assert.equal(T.trees[k].length, trees[k].length);
if (!check) writeFileSync(FILE, packed);
console.log(`${blocks.length} blocks, ${Object.values(trees).reduce((s, L) => s + L.length, 0)} guessed trees, ${S.woods.length} in woods, ${S.fences.length} barricades; ${(data.length / 1e6).toFixed(2)} MB, packed ${(packed.length / 1e6).toFixed(2)} MB; squares the same as counted${check ? '; up to date' : ''}`);
