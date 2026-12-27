import assert from 'node:assert/strict';
import { acceptVehicles, readyModel } from '../src/ready/vehicles.js';
import { createHash } from 'node:crypto';
import { pack } from './ready-binary.mjs';
import { recordingCanvas } from './ready-draw.mjs';
import { gzipSync } from 'node:zlib';
import { weld } from '../src/lean.js';
import { movingDress, parkedDress } from '../src/fleet.js';
import { Q } from '../src/vehicle/hull.js';
import { make, assemble } from '../src/vehicle/index.js';

// Separate byte planes, optionally subtracting the preceding coordinate.
// Choose only when gzip actually benefits. Treat floats as bits throughout.
function storeTail(a, stride, array) {
  if (!(a instanceof Float32Array) || a.length < 200) return [array(a)];
  const words = new Uint32Array(a.buffer, a.byteOffset, a.length);
  let best = a, bytes = gzipSync(a).length, layout = 0;
  for (const step of new Set([1, stride])) for (const delta of [false, true]) {
    const planes = new Uint8Array(a.byteLength);
    let at = 0;
    for (let b = 0; b < 4; b++) for (let c = 0; c < step; c++) {
      for (let j = c; j < words.length; j += step) {
        const d = words[j] - (delta && j >= step ? words[j - step] : 0);
        planes[at++] = d >>> (8 * b);
      }
    }
    const size = gzipSync(planes).length;
    if (size < bytes) { best = planes; bytes = size; layout = delta ? -step : step; }
  }
  return [array(best), layout];
}

export function vehicles({ parked, T }, asset) {
  recordingCanvas();
  const jobs = new Map(), seen = {};
  function add(p, o, active) {
    const key = p.kind + JSON.stringify(o);
    if (!jobs.has(key)) jobs.set(key, { key, kind: p.kind, o, d: Infinity });
    const job = jobs.get(key);
    if (active) job.d = Math.min(job.d, Math.hypot(p.e - 300, p.n - 73));
  }
  for (const c of T.all) add(c, movingDress(c.kind, seen), T.cars.includes(c));
  for (const p of parked) add(p, p.two ? { color: '#ffffff' } : parkedDress(p), true);
  Q.k = 0.42;
  for (const start of [true, false]) {
    const list = [...jobs.values()].filter(j => (j.d <= 110) === start);
    console.log(list.length, 'vehicle variants');
    const bytes = pack(array => {
      const known = new Map(), drawings = [], meshes = [], models = {};
      // Several paint jobs share a body, with the crew appended at the end.
      // Keep the longest identical prefix of each attribute just once.
      const fields = [];
      function field(a, stride = 1) {
        const words = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
        let source = -1, length = 0;
        fields.forEach((f, i) => {
          if (a.constructor !== f.type) return;
          const other = f.words;
          if (other.length <= length || words.length <= length || other[length] !== words[length]) return;
          let n = 0;
          while (n < words.length && n < other.length && words[n] === other[n]) n++;
          if (n > Math.max(length, 128)) { source = i; length = n; }
        });
        const size = a.BYTES_PER_ELEMENT, skip = Math.floor(length / size);
        const ref = [source, skip, ...storeTail(a.subarray(skip), stride, array)];
        fields.push({ words, ref, type: a.constructor });
        return fields.length - 1;
      }
      function mesh(g) {
        if (!g) return null;
        const w = weld(g), attrs = Object.entries(w.attributes);
        const hash = createHash('sha256');
        for (const [, a] of attrs) hash.update(a.array);
        if (w.index) hash.update(w.index.array);
        const id = hash.digest('hex');
        if (!known.has(id)) known.set(id, meshes.push({
          attributes: attrs.map(([k,a]) => [k, field(a.array, a.itemSize), a.itemSize, a.normalized]),
          index: w.index && field(w.index.array.map((v, j, a) => v - (a[j - 1] || 0))), expand: !g.index
        }) - 1);
        return known.get(id);
      }
      for (const { key, kind, o } of list) {
        const { model: v, mats } = make(kind, o).userData;
        const { type, L, W, H, lamps, wb, track, r, two, three, atlas: a } = v;
        if (!known.has(a)) known.set(a, drawings.push({ w: a.w, h: a.h, c: a.c.ops, m: a.m.ops }) - 1);
        models[key] = { type, L, W, H, lamps, wb, track, r, two, three, atlas: known.get(a),
          color: '#' + mats.body.color.getHexString(), body: mesh(v.body), glass: mesh(v.glass),
          wheel: mesh(v.wheel), crew: mesh(v.crew), layout: v.layout?.map(w => ({ ...w, geo: mesh(w.geo) })) };
      }
      return { meshes, drawings, models, fields: fields.map(f => f.ref) };
    });
    acceptVehicles(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    const checked = new Set();
    for (const { key, kind, o } of list) {
      const original = make(kind, o).userData, v = original.model, model = readyModel(key);
      assert(model, key);
      const built = assemble(model, { color: model.color }).userData;
      assert.deepEqual(built.mats.body.color.toArray(), original.mats.body.color.toArray(), key + ' paint');
      assert.deepEqual(built.axle, original.axle, key + ' axles');
      assert.equal(built.wheels.length, original.wheels.length, key + ' wheel count');
      for (const [j, w] of built.wheels.entries()) {
        const old = original.wheels[j];
        assert.deepEqual(w.steer.position.toArray(), old.steer.position.toArray(), key + ' wheel placement');
        for (const [k, a] of Object.entries(old.spin.children[0].geometry.attributes))
          assert.deepEqual(w.spin.children[0].geometry.attributes[k].array, a.array, key + ' wheel ' + k);
      }
      for (const part of ['body', 'glass', 'wheel', 'crew']) if (v[part]) {
        for (const [k, a] of Object.entries(v[part].attributes))
          assert.deepEqual(model[part].attributes[k].array, a.array, key + ' ' + part + ' ' + k);
      }
      if (!checked.has(v.atlas)) {
        for (const layer of ['c', 'm']) assert.equal(JSON.stringify(model.atlas[layer].ops), JSON.stringify(v.atlas[layer].ops), key + ' ' + layer);
        checked.add(v.atlas);
      }
    }
    asset(start ? 'vehicles' : 'vehicles-road', bytes);
  }
  Q.k = 1;
}
