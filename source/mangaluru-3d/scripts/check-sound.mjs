// Measures every made sound: level, peak, standing offset, the seam of loops, and where its energy lies. Run: node scripts/check-sound.mjs
import { all, RATE, ENGINES, busSounds } from '../src/sound/make.js';
import assert from 'node:assert/strict';
import { busBrake, conductorCue, squealGain } from '../src/sound/index.js';

const bus = {};
const cues = speeds => speeds.map(v => conductorCue(bus, v)).filter(Boolean);
assert.deepEqual(cues([0, 0.1, 0, 0.5, 5, 0.2, 0, 0, 0.15, 0]), ['depart', 'stop']);
assert.deepEqual(cues([-1, -2, 0, 0.6, 0.01, 0.5]), ['depart', 'stop', 'depart']);

// A jolt alone, light pressure, reverse and waiting at a stop must stay quiet.
const driver = {};
const brake = (t, v, pedal, a) => busBrake(driver, { v, brake: pedal, a }, t);
assert.equal(brake(0, 10, 0, -9), 0);
assert.equal(brake(0.1, 10, 0.45, -3), 0);
assert.equal(brake(0.2, -2, 1, -4), 0);
assert.equal(brake(0.3, 0, 1, 0), 0);
const squeal = (v, pedal = 1) => squealGain(driver, { v, brake: pedal });
assert.equal(squeal(5), 0);
assert.ok(brake(1, 12, 1, -5) > 0);
assert.ok(squeal(2) > squeal(12) && squeal(12) > 0);
assert.ok(squeal(5, 0.5) < squeal(5));
assert.equal(squeal(0), 0);
assert.equal(squeal(-2), 0);
assert.equal(brake(2.1, 6, 1, -5), 0, 'held pedal repeated');
brake(2.2, 6, 0, 0);
assert.equal(squeal(6), 0);
assert.ok(brake(2.3, 6, 1, -5) > 0);
brake(2.4, 6, 0, 0);
assert.equal(brake(2.5, 6, 1, -5), 0, 'rapid taps overlapped');
const band = (x, a, b) => { let s = 0, t = 0; const N = 8192; for (let o = 0; o + N <= Math.max(N, Math.min(x.length, N * 4)); o += N) { const v = new Float32Array(N); for (let i = 0; i < N; i++) v[i] = (x[o + i] || 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)); for (let f = 40; f < 14000; f *= 1.06) { let c = 0, d = 0; const w = 2 * Math.PI * f / RATE; for (let i = 0; i < N; i++) { c += v[i] * Math.cos(w * i); d += v[i] * Math.sin(w * i); } const p = (c * c + d * d) * f; t += p; if (f >= a && f < b) s += p; } } return s / (t || 1); };
function* sounds() {
  yield* all();
  yield* busSounds();
}
let bad = 0, bytes = 0; const T0 = performance.now(); for (const [name, x, loop] of sounds()) {
  let m = 0, p = 0, s = 0, d = 0; for (let i = 0; i < x.length; i++) { m += x[i]; p = Math.max(p, Math.abs(x[i])); s += x[i] ** 2; if (i) d += Math.abs(x[i] - x[i - 1]); if (!Number.isFinite(x[i])) bad++; } m /= x.length; d /= x.length; bytes += x.length * 4; const seam = Math.abs(x[0] - x[x.length - 1]) / d, wrong = [p > 0.97 && 'too loud', Math.abs(m) > 0.004 && 'offset', loop && seam > 9 && 'click at the seam', !loop && Math.abs(x[x.length - 1]) > 0.02 && 'cut off'].filter(Boolean); bad += wrong.length;
  if (!/-[1-9]$/.test(name) || wrong.length) console.log(name.padEnd(15), (x.length / RATE).toFixed(2).padStart(6), 's  rms', Math.sqrt(s / x.length).toFixed(3), 'peak', p.toFixed(2), 'low/mid/high', [[40, 250], [250, 2000], [2000, 14000]].map(([a, b]) => Math.round(band(x, a, b) * 100) + '%').join(' '), loop ? 'seam ' + seam.toFixed(1) : '', ...wrong);
}
// does each engine really beat at its own rate? Strongest repeat within the first half second against cylinders x turns / 120
for (const k in ENGINES) { const E = ENGINES[k], { engine } = await import('../src/sound/make.js'), x = engine(k), want = E.at / 120 * E.cyl; let best = [0, 0]; for (let L = Math.round(RATE / want * 0.7); L < RATE / want * 1.4; L++) { let c = 0; for (let i = 0; i < 24000; i++) c += x[i] * x[i + L]; if (c > best[0]) best = [c, L]; } const got = RATE / best[1]; console.log(`${k}: ${got.toFixed(1)} beats a second, meant ${want.toFixed(1)}`); if (Math.abs(got / want - 1) > 0.08) { bad++; console.log('  wrong beat'); } }
console.log(`${(bytes / 1e6).toFixed(1)} MB held, ${bad ? bad + ' faults' : 'sound ok'}`); process.exit(bad ? 1 : 0); void T0;
