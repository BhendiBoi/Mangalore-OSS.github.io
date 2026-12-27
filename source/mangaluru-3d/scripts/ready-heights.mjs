import { terrainHeight, groundHeight } from '../src/terrain.js';
import { farHeight } from '../src/far.js';
import { TILE, TILES } from '../src/route/ground.js';
import { readHeights } from '../src/ready/heights.js';
import { pack } from './ready-binary.mjs';
import assert from 'node:assert/strict';

export function heights(asset) {
  const dist = (t, e, n) => Math.hypot(t.e0 + TILE / 2 - e, t.n0 + TILE / 2 - n);
  const start = t => dist(t, 300, 73) < 200;
  // Tiles that only streets closed to phones asked for (Car Street Cross Road and Temple Square in the old town,
  // Jail Road past its bend): nobody on a phone comes near them, so they do not make its file bigger.
  const closed = t => t.e0 < -640 || (t.i === 0 && t.j === 3);
  for (const first of [true, false]) {
    const grids = {};
    if (first) grids.far = Float32Array.from({ length: 161 ** 2 }, (_, i) =>
      farHeight(i % 161 * 10 - 800, Math.floor(i / 161) * 10 - 800));
    // LampMap samples the same ground every four metres, including its border.
    if (first) grids.lamps = Float32Array.from({ length: 255 * 225 }, (_, i) =>
      groundHeight(-590 + i % 255 * 4, 210 - Math.floor(i / 255) * 4));
    for (const t of TILES) {
      if (start(t) !== first || (!first && (t.n0 < -880 || t.n0 > 240 || closed(t)))) continue;
      const w = TILE + 11;
      grids[t.i + ',' + t.j] = Float32Array.from({ length: w*w }, (_, i) =>
        terrainHeight(t.e0 - 5 + i % w, t.n0 + TILE + 5 - Math.floor(i / w)));
    }
    const bytes = pack(array => {
      const out = {};
      for (const [name, samples] of Object.entries(grids)) {
        const a = new Uint32Array(samples.buffer), n = a.length, w = name === 'lamps' ? 255 : Math.sqrt(n), planes = new Uint8Array(4*n);
        for (let i = 0; i < n; i++) {
          const up = i >= w, left = i % w !== 0;
          const d = a[i] - (up ? a[i-w] : 0) - (left ? a[i-1] : 0) + (up && left ? a[i-w-1] : 0);
          for (let j = 0; j < 4; j++) planes[i+j*n] = d >>> (8*j);
        }
        out[name] = [w, array(planes)];
      }
      return out;
    });
    const check = readHeights(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    assert.deepEqual(check, grids);
    console.log(Object.keys(check).length, 'height grids, exact');
    asset(first ? 'heights' : 'heights-road', bytes);
  }
}
