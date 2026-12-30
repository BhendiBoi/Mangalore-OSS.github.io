// A smooth line through points, for branches, pipes and cables. The same as THREE.CatmullRomCurve3 (open, centripetal), to the last digit
// (scripts/check-bend.mjs), but what belongs to one stretch between two points is worked out once and kept. three.js works it out again for each
// of the 200 places at which it measures the length: a single tree took up to 0.3 s that way, and whoever drove past stood still for as long.
import * as THREE from 'three';

export class Bend extends THREE.CatmullRomCurve3 {
  /** Twelve numbers for each stretch: for x, y and z the four of c0 + c1 w + c2 w² + c3 w³. */
  parts() {
    const P = this.points, l = P.length, C = new Float64Array((l - 1) * 12), a = P[0].clone().sub(P[1]).add(P[0]), z = P[l - 1].clone().sub(P[l - 2]).add(P[l - 1]);
    for (let i = 0; i < l - 1; i++) {
      const p0 = i ? P[i - 1] : a, p1 = P[i], p2 = P[i + 1], p3 = i + 2 < l ? P[i + 2] : z;
      let d0 = Math.pow(p0.distanceToSquared(p1), 0.25), d1 = Math.pow(p1.distanceToSquared(p2), 0.25), d2 = Math.pow(p2.distanceToSquared(p3), 0.25); if (d1 < 1e-4) d1 = 1; if (d0 < 1e-4) d0 = d1; if (d2 < 1e-4) d2 = d1;
      let o = i * 12; for (const k of ['x', 'y', 'z']) { const x0 = p0[k], x1 = p1[k], x2 = p2[k], x3 = p3[k]; let t1 = (x1 - x0) / d0 - (x2 - x0) / (d0 + d1) + (x2 - x1) / d1, t2 = (x2 - x1) / d1 - (x3 - x1) / (d1 + d2) + (x3 - x2) / d2; t1 *= d1; t2 *= d1; C[o++] = x1; C[o++] = t1; C[o++] = -3 * x1 + 3 * x2 - 2 * t1 - t2; C[o++] = 2 * x1 - 2 * x2 + t1 + t2; }
    }
    return (this.C = C);
  }
  getPoint(t, to = new THREE.Vector3()) {
    const C = this.C || this.parts(), l = this.points.length, p = (l - 1) * t; let i = Math.floor(p), w = p - i; if (w === 0 && i === l - 1) { i = l - 2; w = 1; }
    const o = i * 12, q = w * w, c = q * w; to.x = C[o] + C[o + 1] * w + C[o + 2] * q + C[o + 3] * c; to.y = C[o + 4] + C[o + 5] * w + C[o + 6] * q + C[o + 7] * c; to.z = C[o + 8] + C[o + 9] * w + C[o + 10] * q + C[o + 11] * c; return to;
  }
  getLengths(n = this.arcLengthDivisions) {
    const K = this.cacheArcLengths; if (K && K.length === n + 1 && !this.needsUpdate) return K; this.needsUpdate = false;
    const L = new Float64Array(n + 1), a = new THREE.Vector3(), b = new THREE.Vector3(); let now = a, last = this.getPoint(0, b), sum = 0; for (let i = 1; i <= n; i++) { this.getPoint(i / n, now); sum += now.distanceTo(last); L[i] = sum; const q = last; last = now; now = q; }
    return (this.cacheArcLengths = L);
  }
}

const T = [], N = [], B = [], at = [], a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), vec = new THREE.Vector3(), turn = new THREE.Matrix4(), IDX = new Map(), UV = new Map();
const spare = (L, i) => (L[i] ||= new THREE.Vector3());
/** How the corners of a tube are joined, and the way round it: the same for all with as many rows and sides. */
const joined = (rows, seg) => { const k = rows * 100 + seg; let I = IDX.get(k); if (I) return I; I = new ((rows + 1) * (seg + 1) > 65535 ? Uint32Array : Uint16Array)(rows * seg * 6); let o = 0; for (let j = 1; j <= rows; j++) for (let i = 1; i <= seg; i++) { const a = (seg + 1) * (j - 1) + i - 1, b = (seg + 1) * j + i - 1, c = b + 1, d = a + 1; I[o++] = a; I[o++] = b; I[o++] = d; I[o++] = b; I[o++] = c; I[o++] = d; } IDX.set(k, I); return I; };
const round = (seg) => { let R = UV.get(seg); if (R) return R; R = []; for (let j = 0; j <= seg; j++) { const v = j / seg * Math.PI * 2; R.push([Math.sin(v), -Math.cos(v), Math.fround(j / seg)]); } UV.set(seg, R); return R; };
/** A tube along points, r metres thick where it begins and r2 where it ends. Corner for corner what THREE.TubeGeometry gives after its thickness and its picture are set, but written straight into its final lists. */
export function bar(pts, r, r2, rows, seg) {
  const K = new Bend(pts); K.parts(); const len = K.getLength();
  for (let i = 0; i <= rows; i++) { const t = K.getUtoTmapping(i / rows), lo = Math.max(0, t - 0.0001), hi = Math.min(1, t + 0.0001); K.getPoint(lo, a1); K.getPoint(hi, a2); spare(T, i).copy(a2).sub(a1).normalize(); K.getPoint(t, spare(at, i)); }
  { const q = T[0], x = Math.abs(q.x), y = Math.abs(q.y), z = Math.abs(q.z); let min = Number.MAX_VALUE; if (x <= min) { min = x; a1.set(1, 0, 0); } if (y <= min) { min = y; a1.set(0, 1, 0); } if (z <= min) a1.set(0, 0, 1); vec.crossVectors(q, a1).normalize(); spare(N, 0).crossVectors(q, vec); spare(B, 0).crossVectors(q, N[0]); }
  for (let i = 1; i <= rows; i++) { spare(N, i).copy(N[i - 1]); vec.crossVectors(T[i - 1], T[i]); if (vec.length() > Number.EPSILON) { vec.normalize(); N[i].applyMatrix4(turn.makeRotationAxis(vec, Math.acos(Math.min(1, Math.max(-1, T[i - 1].dot(T[i])))))); } spare(B, i).crossVectors(T[i], N[i]); }
  const n = (rows + 1) * (seg + 1), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), R = round(seg), wide = Math.max(0.3, r * 6), f = Math.fround; let o = 0, w = 0;
  for (let i = 0; i <= rows; i++) { const t = i / rows, q = r + (r2 - r) * t - 1, P = at[i], A = N[i], C = B[i]; for (let j = 0; j <= seg; j++) {
    const [s, c, v] = R[j]; a1.set(c * A.x + s * C.x, c * A.y + s * C.y, c * A.z + s * C.z).normalize(); const x = (nor[o] = a1.x, nor[o]), y = (nor[o + 1] = a1.y, nor[o + 1]), z = (nor[o + 2] = a1.z, nor[o + 2]);
    pos[o] = f(P.x + a1.x) + x * q; pos[o + 1] = f(P.y + a1.y) + y * q; pos[o + 2] = f(P.z + a1.z) + z * q; o += 3; uv[w++] = t * len; uv[w++] = v * wide; } }
  const g = new THREE.BufferGeometry(); g.type = 'TubeGeometry'; g.parameters = { tubularSegments: rows, radialSegments: seg, closed: false }; g.setIndex(new THREE.BufferAttribute(joined(rows, seg), 1)); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
