import { surfaces, setPart } from '../src/surfaces.js';
import { LEAN } from '../src/lean.js';
import { readTextures } from '../src/ready/textures.js';
import { pack } from './ready-binary.mjs';
import assert from 'node:assert/strict';

export function textures(asset) {
  setPart(LEAN.mix);
  const pictures = {};
  const bytes = pack(array => {
    const out = {};
    for (const name of ['paver', 'sheet', 'bark']) {
      const q = pictures[name] = surfaces[name]();
      const layers = {};
      for (const [k, rgba] of Object.entries(q)) {
        const channels = [];
        for (let c = 0; c < 4; c++) {
          const plane = new Uint8Array(rgba.length / 4);
          for (let j = 0; j < plane.length; j++) {
            const i = j * 4;
            plane[j] = rgba[i+c] - (k === 'map' && (c === 0 || c === 2) ? rgba[i+1] : 0);
          }
          channels.push(plane.every(x => x === plane[0]) ? plane[0] : array(plane));
        }
        layers[k] = channels;
      }
      out[name] = [q.map.length, layers];
    }
    return out;
  });
  assert.deepEqual(readTextures(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)), pictures);
  asset('textures', bytes);
}
