import * as THREE from 'three';
import { squares, buildRoute } from '../src/route/build.js';
import { coplanar, solids } from '../src/zfix.js';
import { measurePieces } from '../src/fine.js';
import { pack } from './ready-binary.mjs';
import { signature, finishStreet, readStreets } from '../src/ready/streets.js';
import assert from 'node:assert/strict';

export function streets(asset) {
  // Signs and leaves are still drawn by Chrome. Here only their dimensions
  // matter. The reader checks the solid inputs before using any moves.
  const ctx = new Proxy({}, { get: (_, k) => k === 'measureText' ? () => ({ width: 10 }) :
    k === 'getImageData' || k === 'createImageData' ? (a,b,w,h) => ({data: new Uint8ClampedArray(4*(w||a)*(h||b))}) :
    k === 'canvas' ? {} : String(k).startsWith('create') ? () => ({ addColorStop() {} }) : () => {} });
  globalThis.document = { createElement: () => ({ getContext: () => ctx, style: {} }) };
  const M = new Proxy({}, { get: (t, k) => t[k] ??= new THREE.MeshStandardMaterial() });
  const scene = new THREE.Group(), near = (q, e, n) => Math.hypot(q.e-e, q.n-n);
  const all = squares();
  for (const [file, left] of [
    ['streets', all.filter(q => near(q,300,73)<200)],
    ['streets-road', all.filter(q => near(q,300,73)>=200 && (near(q,0,0)<200 || near(q,-320.5,-536)<200))]
  ]) {
    const expected = {};
    const bytes = pack(array => {
      const out = {};
      for (const q of buildRoute(scene, M, { left: new Set(left), strings: new Set(), off: q => near(q, 300, 73) })) {
        if (!q) continue;
        scene.remove(q.root);
        if (!q.square) continue;
        const name = q.square.i + '_' + q.square.j, list = solids(q.root);
        const input = signature(list), original = list.map(({ geo, mesh }) =>
          mesh ? mesh.position.toArray() : geo.attributes.position.array.slice());
        for (let k = 0; k < 3; k++) if (!coplanar(list).moved) break;
        const rows = [], finished = [], widths = [];
        list.forEach(({ geo, pieces }, i) => {
          if (pieces?.length >= 12 && geo.index.count >= 100 * pieces.length && geo.userData.pieces && (file !== 'streets' || near(q,300,73)<125)) {
            const D = new Float32Array(pieces.length * 5);
            measurePieces(geo.attributes.position.array, geo.index.array, [...pieces, geo.index.count], D);
            widths.push([i, array(D)]);
          }
        });
        list.forEach(({ geo, mesh }, i) => {
          if (mesh) {
            finished[i] = mesh.position.toArray();
            rows.push([i, null, finished[i]]);
            mesh.position.fromArray(original[i]);
            mesh.updateMatrixWorld();
            return;
          }
          const p = geo.attributes.position.array, a = new Uint32Array(p.buffer, p.byteOffset, p.length);
          const old = new Uint32Array(original[i].buffer), gaps = [], offsets = [];
          let last = 0;
          for (let j = 0; j < a.length; j++) if (a[j] !== old[j]) {
            gaps.push(j-last);
            offsets.push(a[j]-old[j]);
            last = j;
          }
          if (gaps.length) rows.push([i, Uint32Array.from(gaps), Uint32Array.from(offsets)]);
          finished[i] = p.slice();
          p.set(original[i]);
        });
        expected[name] = { input, rows, widths: widths.length };
        assert(finishStreet(list, { input, rows }), name);
        list.forEach(({geo, mesh}, i) =>
          assert.deepEqual(mesh ? mesh.position.toArray() : geo.attributes.position.array, finished[i], name));
        out[name] = { input, widths, rows: rows.map(([i, gaps, offsets]) => gaps ?
          [i, array(gaps), array(offsets)] : [i, null, offsets]) };
      }
      console.log(file, Object.keys(out).length, 'squares');
      return out;
    });
    const decoded = readStreets(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    for (const [name, patch] of Object.entries(expected)) {
      assert.equal(decoded[name].input, patch.input);
      assert.deepEqual(decoded[name].rows, patch.rows);
      assert.equal(decoded[name].widths.length, patch.widths);
    }
    asset(file, bytes);
  }
}

import { farBlocks, farTrees } from '../src/far.js';
import { getSeed } from '../src/textures.js';
export function town(asset) {
  asset('town', pack(array => {
    const trees = farTrees(), groups = {};
    for (const [k, list] of Object.entries(trees)) {
      // These four numbers go directly to the Float32 instance matrix.
      // Tint is multiplied first, so keep its full precision.
      groups[k] = [array(Float32Array.from(list.flatMap(t => [t.e, t.n, t.h, t.s]))),
        array(Float64Array.from(list, t => t.c))];
    }
    return { blocks: array(Int32Array.from(farBlocks())), seed: getSeed(), groups };
  }));
}
