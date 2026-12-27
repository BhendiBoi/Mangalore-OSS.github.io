import { unpack } from './binary.js';

// The page already has the source geometry to draw signs, plants and tagged
// parts. Store the finished solids as differences from that exact geometry.
// Check every input before changing even one vertex.
export function signature(list) {
  let h = 2166136261;
  const add = v => { h = Math.imul(h ^ v, 16777619); };
  for (const { geo, matrix, pieces } of list) {
    const p = geo.attributes.position.array;
    add(p.length);
    for (const v of new Uint32Array(p.buffer, p.byteOffset, p.length)) add(v);
    if (geo.index) for (const v of geo.index.array) add(v);
    if (pieces) for (const v of pieces) add(v);
    if (matrix) for (const v of matrix.elements) add(Math.round(v * 1e6));
  }
  return h;
}

export function readStreets(bytes) {
  const { data, array } = unpack(bytes);
  const patches = {};
  for (const [name, { input, rows, widths }] of Object.entries(data)) {
    patches[name] = { input, widths: widths.map(([i, ref]) => [i, array(ref)]), rows: rows.map(([i, gaps, offsets]) =>
      gaps ? [i, array(gaps), array(offsets)] : [i, null, offsets]) };
  }
  return patches;
}

export function finishStreet(list, patch) {
  if (!patch || signature(list) !== patch.input) return false;
  for (const [i, gaps, offsets] of patch.rows) {
    const { mesh, geo } = list[i];
    if (mesh) {
      mesh.position.fromArray(offsets);
      mesh.updateMatrixWorld();
    } else {
      const p = geo.attributes.position, words = new Uint32Array(p.array.buffer, p.array.byteOffset, p.array.length);
      let at = 0;
      for (let j = 0; j < gaps.length; j++) words[at += gaps[j]] += offsets[j];
      p.needsUpdate = true;
    }
  }
  for (const [i, D] of patch.widths || []) list[i].geo.userData.phoneWidths = D;
  return true;
}

export function readTown(bytes) {
  const { data: { blocks, seed, groups }, array } = unpack(bytes), trees = {};
  for (const [k, [positions, colors]] of Object.entries(groups)) {
    const p = array(positions);
    trees[k] = Array.from(array(colors), (c, i) => ({
      e: p[i * 4], n: p[i * 4 + 1], h: p[i * 4 + 2], s: p[i * 4 + 3], c
    }));
  }
  return { blocks: array(blocks), seed, trees };
}
