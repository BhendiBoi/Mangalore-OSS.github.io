// Is the quick line of src/bend.js the same as the one of three.js, to the last digit? Tried on 3,000 lines through random points, short ones and doubled points too.
import * as THREE from 'three'; import { Bend, bar } from '../src/bend.js';
let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); let bad = 0, t0 = 0, t1 = 0;
/** Tubes as src/kit.js made them until 29 December 2026. */ const before = (pts, r, r2, steps, seg) => { const curve = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(curve, steps, 1, seg, false), P = g.attributes.position, N = g.attributes.normal, len = curve.getLength(), uv = g.attributes.uv; for (let i = 0; i < P.count; i++) { const t = Math.floor(i / (seg + 1)) / steps, q = r + (r2 - r) * t - 1; P.setXYZ(i, P.getX(i) + N.getX(i) * q, P.getY(i) + N.getY(i) * q, P.getZ(i) + N.getZ(i) * q); uv.setXY(i, t * len, uv.getY(i) * Math.max(0.3, r * 6)); } return g; };
for (let k = 0; k < 3000; k++) {
  const n = 2 + Math.floor(r() * 7), far = r() < 0.3 ? 2000 : 0, P = []; for (let i = 0; i < n; i++) P.push(i && r() < 0.05 ? P[i - 1].clone() : new THREE.Vector3(far + r() * 4, r() * 9, -far + r() * 4)); const seg = 1 + Math.floor(r() * 14), round = 3 + Math.floor(r() * 7), thick = 0.01 + r() * 0.4, thin = r() < 0.3 ? thick : thick * r();
  let t = performance.now(); const a = before(P, thick, thin, seg, round); t0 += performance.now() - t; t = performance.now(); const b = bar(P, thick, thin, seg, round); t1 += performance.now() - t;
  for (const q of ['position', 'normal', 'uv']) { const x = a.attributes[q].array, y = b.attributes[q].array; if (x.length !== y.length || x.some((v, i) => !Object.is(v, y[i]))) { bad++; break; } } if (a.index.array.constructor !== b.index.array.constructor || a.index.array.some((v, i) => v !== b.index.array[i])) bad++;
}
void Bend;
console.log(bad ? `FAIL: ${bad} of 3000 lines differ` : `PASS: 3000 lines, all the same. three.js ${Math.round(t0)} ms, here ${Math.round(t1)} ms`); if (bad) process.exitCode = 1;
