// The remembered Kambala (src/game/kambala) without a picture: the trigger, the race, where people stand, the free line, the sounds.
// node scripts/check-kambala.mjs
import { kambalaGate, MEMORY } from '../src/game/kambala/when.js';
import { race, PACE } from '../src/game/kambala/race.js';
import { places } from '../src/game/kambala/folk.js';
import { all } from '../src/game/kambala/noise.js';
import { at, edge, uv, LANES, LINE, POND, START, FINISH, face } from '../src/game/kambala/field.js';

const bad = [], ok = (v, what) => { if (!v) bad.push(what); };
// A visit finishes once. Leaving the neighbourhood cannot bring the crowd back.
{
  const [e, n] = at(57, -1), close = { e, n }, far = { e: e + 300, n };
  let opens = 0, updates = 0;
  const open = async () => {
    opens++;
    return { state: 'ready', wall: () => 170, update() { updates++; this.state = 'done'; } };
  };
  for (const load of [1, 2]) {
    const gate = kambalaGate({ open });
    gate.update(1, far);
    ok(opens === load - 1, 'loaded too far away');
    gate.update(1, close);
    gate.update(1, close);
    await Promise.resolve();
    ok(gate.wall(e, n) === 170, 'missing crowd before the memory');
    for (const p of [close, far, close]) gate.update(1, p);
    ok(opens === load && updates === load && gate.wall(e, n) === 0, 'memory repeated or blocked the road');
  }
}
ok(MEMORY.phones === false, 'phones: it was never measured on one');
// ---- two hundred races with chances that can be repeated
let s = 7; const chance = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296), wins = [0, 0]; let least = 99, most = 0, gap = 0;
for (let k = 0; k < 200; k++) { const R = race(chance); let t = 0; for (; t < 40 && !R.over; t += 1 / 60) { const u = R.teams.map((q) => q.u); R.step(1 / 60); R.teams.forEach((q, i) => { ok(q.u <= u[i] + 1e-9, 'race: a pair ran backwards'); ok(q.v <= PACE.top * 1.06, 'race: too fast'); }); } ok(R.over, 'race: it never ended'); ok(R.teams.every((q) => Math.abs(q.u - PACE.stop) < 0.3), 'race: a pair did not come to rest at its place'); wins[R.winner]++; for (const q of R.teams) { least = Math.min(least, q.done); most = Math.max(most, q.done); } gap = Math.max(gap, Math.abs(R.teams[0].done - R.teams[1].done)); }
ok(wins[0] > 60 && wins[1] > 60, `race: one lane wins too often (${wins})`); ok(least > 9 && most < 12, `race: ${least.toFixed(1)} to ${most.toFixed(1)} s for ${START - FINISH} m`);
// ---- nobody stands in a lane in front of a pair, in the free line, or inside somebody else
const P = places(); for (const p of P) { const [u, v] = uv(...at(p.u, p.v)); ok(Math.abs(u - p.u) < 1e-3 && Math.abs(v - p.v) < 1e-3, 'field: at() and uv() do not fit together'); for (const l of LANES) ok(p.go || !(p.u < START - 2 && p.u > PACE.stop - 2.2 && Math.abs(p.v - l.v) < 1.6), `folk: somebody stands in the way at ${p.u.toFixed(1)}, ${p.v.toFixed(1)}`); ok(!(p.u > LINE.u0 && p.u < LINE.u1 && p.v > edge(p.u) + LINE.v0 - 0.25 && p.v < edge(p.u) + 0.2), `folk: somebody stands in the free line at ${p.u.toFixed(1)}, ${p.v.toFixed(1)}`); }
for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) { const d = Math.hypot(P[i].u - P[j].u, P[i].v - P[j].v); if (d < 0.38) bad.push(`folk: two stand ${d.toFixed(2)} m apart at ${P[i].u.toFixed(1)}, ${P[i].v.toFixed(1)}`); }
for (const p of P) ok(!(p.u > 14 && p.u < 87 && p.v < 0.9 && p.v > edge(p.u) - 0.2), `folk: somebody stands in the railing at ${p.u.toFixed(1)}, ${p.v.toFixed(1)}`);
ok(LINE.u1 < POND.u1 && LINE.v0 < 0, 'field: the line'); ok(Math.abs(face(50, 0, 60, 0) + 0.064) < 0.02, 'field: north along the track');
// ---- the sounds
let n = 0; for (const [name, x] of all()) { n++; let m = 0, q = 0; for (const v of x) { m = Math.max(m, Math.abs(v)); q += v * v; } const rms = Math.sqrt(q / x.length); ok(Number.isFinite(m) && m <= 1, `sound ${name}: peak ${m}`); ok(rms > 0.05 && rms < 0.25, `sound ${name}: loudness ${rms.toFixed(3)}`); }
if (bad.length) { console.log([...new Set(bad)].slice(0, 30).join('\n')); console.log(`\n${bad.length} things to mend`); process.exit(1); }
console.log(`${P.length} people (${P.filter((p) => p.now).length} of them on the road today), 200 races of ${least.toFixed(1)} to ${most.toFixed(1)} s, at most ${gap.toFixed(2)} s apart, lanes won ${wins.join(' : ')}, ${n} sounds: in order`); process.exit(0);
