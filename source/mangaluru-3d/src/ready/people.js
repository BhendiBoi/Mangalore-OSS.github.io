// The lines people walk on, out of a file. Made by scripts/ready-people.mjs, used by planSteps in src/people/join.js.
import { unpack } from './binary.js';
import { road } from '../route/roads.js';

/** Tenths of a millimetre, as differences from point to point: small numbers pack well. */
export const PART = 10000, SIDE = 0.15;
export function restorePeople(bytes) {
  const { data, array } = unpack(bytes), P = array(data.points), W = array(data.wide), rows = (L, n, at) => L.map(([id, side, foot, count]) => { const pts = []; let e = 0, h = 0, s = 0; for (let i = 0; i < count; i++) { e += P[at.p++]; h += P[at.p++]; s += P[at.p++]; pts.push([e / PART, h / PART, s / PART]); } return { R: road(id), side, foot, pts }; }), at = { p: 0 };
  const lines = rows(data.lines, 3, at), raw = rows(data.raw, 3, at); let w = 0; for (const l of lines) l.beside = l.pts.map(() => { const q = [-W[w] * SIDE, W[w + 1] * SIDE]; w += 2; return q; });
  return { lines, raw };
}
