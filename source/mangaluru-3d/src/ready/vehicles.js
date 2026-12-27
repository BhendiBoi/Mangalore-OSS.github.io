import * as THREE from 'three';
import { expanded } from '../lean.js';
import { Atlas, glassOnly } from '../vehicle/hull.js';
import { unpack } from './binary.js';

// The colour and mask drawings use the same canvas operations as Atlas.
// Replay uses the installed fonts and the browser's own edge smoothing.
function picture(w, h, ops) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  function value(v) {
    if (v?.path) {
      const p = new Path2D();
      for (const [k, ...args] of v.path) p[k](...args);
      return p;
    }
    if (v?.gradient) {
      const [k, ...args] = v.gradient, g = x[k](...args);
      for (const stop of v.stops) g.addColorStop(...stop);
      return g;
    }
    return v;
  }
  for (const [k, ...args] of ops) {
    if (k === '=') x[args[0]] = value(args[1]);
    else x[k](...args.map(value));
  }
  return c;
}

const collections = [];
export function acceptVehicles(bytes) {
  if (!bytes) return;
  try {
    const { data: { meshes, drawings, models, fields }, array } = unpack(bytes);
    const painted = [], geometry = [], windows = new Map(), loaded = new Map();
    function atlas(i) {
      const { w, h, c, m } = drawings[i];
      return painted[i] ??= Object.assign(Object.create(Atlas.prototype), {
        w, h, c: picture(w, h, c), m: picture(w, h, m)
      });
    }
    const arrays = [];
    function field(i) {
      if (arrays[i]) return arrays[i];
      const [base, skip, ref, layout] = fields[i];
      let tail = array(ref);
      if (layout) {
        const words = new Uint32Array(tail.length / 4), step = Math.abs(layout);
        let at = 0;
        for (let b = 0; b < 4; b++) for (let c = 0; c < step; c++) {
          for (let j = c; j < words.length; j += step) words[j] |= tail[at++] << (8 * b);
        }
        if (layout < 0) for (let j = step; j < words.length; j++) words[j] += words[j - step];
        tail = new Float32Array(words.buffer);
      }
      if (!skip) return arrays[i] = tail;
      const a = new tail.constructor(skip + tail.length);
      a.set(field(base).subarray(0, skip));
      a.set(tail, skip);
      return arrays[i] = a;
    }
    function mesh(i) {
      if (i == null) return null;
      if (geometry[i]) return geometry[i];
      const { attributes, index, expand } = meshes[i], g = new THREE.BufferGeometry();
      for (const [k, ref, size, norm] of attributes) g.setAttribute(k, new THREE.BufferAttribute(field(ref), size, norm));
      if (index != null) {
        const a = field(index).slice();
        for (let j = 1; j < a.length; j++) a[j] += a[j - 1];
        g.setIndex(new THREE.BufferAttribute(a, 1));
      }
      return geometry[i] = expand && index != null ? expanded(g) : g;
    }
    collections.push(key => {
      const m = models[key];
      if (!m) return;
      if (loaded.has(key)) return loaded.get(key);
      const a = atlas(m.atlas);
      if (m.glass != null && !windows.has(m.atlas)) windows.set(m.atlas, glassOnly(mesh(m.glass), a));
      const crew = mesh(m.crew);
      if (crew) crew.setDrawRange(0, 0); // phone crew is already part of the body
      const model = { ...m, atlas: a, body: mesh(m.body), glass: windows.get(m.atlas), wheel: mesh(m.wheel),
        crew, layout: m.layout?.map(w => ({ ...w, geo: mesh(w.geo) })) };
      loaded.set(key, model);
      return model;
    });
  } catch { /* leave the stock builders in charge */ }
}
export function readyModel(key) {
  for (const get of collections) {
    try { const model = get(key); if (model) return model; } catch { return null; }
  }
}
