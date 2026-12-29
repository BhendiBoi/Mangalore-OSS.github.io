// A thicket that somebody saw from the street is one wooded patch in the data set, not so many trees: the trees in it are set at random by the app and nobody counted them
// (the owner, 29 December 2026). Here is the outline drawn round them. The app goes on drawing the same trees.
const CELL = 2, OUT = 8, IN = 5; // metres: trees up to 2 x OUT apart belong together; what is left round the outermost trunk is OUT - IN = 3 m

export const RANDOM = /placed at random inside its outline/;

const disc = (r) => { const D = [], k = Math.ceil(r / CELL); for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) if (Math.hypot(i, j) * CELL <= r) D.push([i, j]); return D; };
/** Leaves out points of a ring that lie within `eps` metres of the line between their neighbours (Douglas and Peucker). */
function plain(P, eps) {
  if (P.length < 3) return P; const [a, b] = [P[0], P.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let far = 0, at = 0;
  for (let i = 1; i < P.length - 1; i++) { const p = P[i], d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L : Math.hypot(p[0] - a[0], p[1] - a[1]); if (d > far) { far = d; at = i; } }
  return far > eps ? [...plain(P.slice(0, at + 1), eps).slice(0, -1), ...plain(P.slice(at), eps)] : [a, b];
}
/** points: [[e, n, ...]]. Gives [{ ring: [[e, n] ...] counter-clockwise and not closed, inside: [index ...] }]; clearings inside a patch are not cut out. */
export function patches(points) {
  const key = (i, j) => i * 1e6 + j, cell = (v) => Math.round(v / CELL), big = new Set(), kept = new Set(), D = disc(OUT), R = disc(IN), of = new Map(), all = [];
  for (const [e, n] of points) for (const [i, j] of D) big.add(key(cell(e) + i, cell(n) + j));
  for (const k of big) { const j = ((k % 1e6) + 1.5e6) % 1e6 - 5e5, i = Math.round((k - j) / 1e6); if (R.every(([a, b]) => big.has(key(i + a, j + b)))) kept.add(key(i, j)); }
  const split = (k) => { const j = ((k % 1e6) + 1.5e6) % 1e6 - 5e5; return [Math.round((k - j) / 1e6), j]; }, SIDE = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const k of [...kept].sort((a, b) => a - b)) { if (of.has(k)) continue; const id = all.length, C = [k]; of.set(k, id); for (let q = 0; q < C.length; q++) { const [i, j] = split(C[q]); for (const [a, b] of SIDE) { const m = key(i + a, j + b); if (kept.has(m) && !of.has(m)) { of.set(m, id); C.push(m); } } } all.push({ cells: C, inside: [] }); }
  points.forEach(([e, n], x) => { const id = of.get(key(cell(e), cell(n))); if (id === undefined) throw new Error(`no patch round ${e}, ${n}`); all[id].inside.push(x); });
  return all.filter((a) => a.inside.length).map(({ cells, inside }) => {
    // the edge, side by side with the patch on its left; where two rings meet, the longest one is the outline
    const S = new Set(cells), next = new Map(), put = (a, b) => { const k = a.join(); (next.get(k) || next.set(k, []).get(k)).push(b); };
    for (const k of cells) { const [i, j] = split(k); if (!S.has(key(i, j - 1))) put([i, j], [i + 1, j]); if (!S.has(key(i + 1, j))) put([i + 1, j], [i + 1, j + 1]); if (!S.has(key(i, j + 1))) put([i + 1, j + 1], [i, j + 1]); if (!S.has(key(i - 1, j))) put([i, j + 1], [i, j]); }
    const rings = []; for (const [k0] of next) while (next.get(k0)?.length) { const P = [k0.split(',').map(Number)]; let k = k0, was = null; for (;;) { const N = next.get(k); if (!N?.length) break; const p = P.at(-1); /* at a corner where two cells only touch: turn left, so that a ring never crosses itself */ let c = 0; if (N.length > 1 && was) c = N.findIndex((q) => (p[0] - was[0]) * (q[1] - p[1]) - (p[1] - was[1]) * (q[0] - p[0]) > 0); const q = N.splice(Math.max(0, c), 1)[0]; was = p; P.push(q); k = q.join(); if (k === k0) break; } rings.push(P); }
    const area = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2, P = rings.sort((a, b) => area(b) - area(a))[0].slice(0, -1).map(([i, j]) => [(i - 0.5) * CELL, (j - 0.5) * CELL]);
    const half = P.length >> 1, ring = [...plain(P.slice(0, half + 1), 1.6).slice(0, -1), ...plain([...P.slice(half), P[0]], 1.6).slice(0, -1)]; return { ring: ring.length > 3 ? ring : P, inside };
  });
}
