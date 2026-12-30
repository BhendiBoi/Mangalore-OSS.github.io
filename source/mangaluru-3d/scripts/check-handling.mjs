// Drives every vehicle along the race with nothing but key presses, the way a person does, and reports what would feel wrong:
// too twitchy, stopping dead against a wall, not getting up Court Road, getting stuck. Also says how each one climbs.
// node scripts/check-handling.mjs
import { makePaths, boxOf } from '../src/traffic.js';
import { groundHeight as height } from '../src/terrain.js';
import { room } from '../src/route/fence.js';
import { course } from '../src/game/race/course.js';
import { drive, VEHICLES } from '../src/game/handling.js';
import { chase, hitWheel, suspension, wheelOffset } from '../src/game/motion.js';
import { begin, step, HOLDS } from '../src/game/spill.js';
const C = course(makePaths()), P = C.P, dt = 1 / 60, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), bad = [], kmh = (v) => (v * 3.6).toFixed(0);
const world = (S, wall) => ({ height, box: (e, n, h) => boxOf(e, n, h, S.L, S.W), hit: (a, b) => wall ? wall(b) : false, steep: () => false, most: () => 1e9, guide: (e, n) => { const q = P.nearest(e, n); return q.d < 8 ? P.heading(q.s) : null; } });
const flat = { ...world(VEHICLES.auto), height: () => 0, guide: null };
// Compare steering at matched speeds so braking itself cannot mask grip loss.
{
  const S = VEHICLES.car;
  const corner = (wet, stop, v = 14) => {
    const m = { e: 0, n: 0, h: 0, v, turn: 1 };
    for (let i = 0; i < 60; i++) {
      m.v = v;
      drive(m, { x: 1, y: 0, stop }, dt, S, { ...flat, wet });
    }
    return m.steer;
  };
  if (!(corner(0, false) > corner(1, false) && corner(1, false) > corner(1, true))) bad.push('cornering grip under braking and rain');
  if (Math.abs(corner(1, false, 1) - S.lock) > 1e-6) bad.push('parking lock in rain');
  for (const assist of [0, 1]) {
    const m = { e: 0, n: 0, h: 0, v: 10 };
    const w = { ...flat, assist, guide: () => 0.2 };
    for (let i = 0; i < 60; i++) {
      drive(m, { x: 0, y: 0 }, dt, S, w);
      if (i === 8 && m.h) bad.push('assistance engaged too early');
    }
    if (assist ? !(m.h > 0 && m.h < 0.2) : m.h !== 0) bad.push('steering assistance strength');
    drive(m, { x: 1, y: 0 }, dt, S, w);
    if (m.handsOff !== 0) bad.push('steering input did not cancel assistance');
  }
}
// The chase camera follows a bend without swinging around when backing up.
for (const fps of [30, 60, 120]) {
  const dt = 1 / fps;
  const cam = { h: 0.5, turn: 1, v: 15, a: 2 }, calm = { ...cam };
  let orbit = 0;
  for (let j = 0; j < fps; j++) {
    orbit = chase(cam, orbit, dt, 0, 0, 1);
    chase(calm, orbit, dt, 0, 0, 0.15);
  }
  if (!(orbit > 0.49 && orbit <= cam.h && cam.lookSide > 0 && cam.lookAhead > 1 && calm.lookSide < cam.lookSide * 0.2)) bad.push('chase camera turn');
  cam.v = -2;
  for (let j = 0; j < fps; j++) chase(cam, orbit, dt, 0, 0, 1);
  if (!(cam.lookLift > 0.9 && cam.lookAhead < -2.9 && cam.lookSide < 0.01)) bad.push('reverse visibility');
  for (const [name, S] of Object.entries(VEHICLES)) {
    const body = {}, driver = { e: 0, n: 0, h: 0, v: 6, a: -4, steer: 0.12 };
    const tick = ground => suspension(body, driver, S, ground, dt, 1, S.wb/2, -S.wb/2, S.W*0.4);
    let samples = 0;
    tick(() => { samples++; return 0; });
    if (samples !== (S.two ? 2 : S.three ? 3 : 4)) bad.push(name + ' wheel count');
    for (let j = 0; j < fps; j++) tick(flat.height);
    if (!(body.pitch < 0 && (S.two ? body.lean < 0 : body.lean > 0))) bad.push(name + ' wrong pitch or lean');
    driver.steer = driver.a = 0;
    for (let j = 0; j < 2 * fps; j++) tick(flat.height);
    tick((e, n) => n > 0 ? 0.05 : 0);
    if (!(body.pitch < 0 && body.heave < 0 && Math.abs(body.contacts[2].travel) < 0.001)) bad.push(name + ' front axle');
    tick(() => 0.05);
    if (!(body.contacts[2].travel < 0)) bad.push(name + ' rear axle');
    for (let j = 0; j < 2 * fps; j++) tick(() => 0.05);
    if (!(Math.hypot(body.pitch, body.lean, body.heave) < 0.001)) bad.push(name + ' did not settle');
    hitWheel(body, -1, S.two ? 0 : -1, 1);
    tick(() => 0.05);
    if (!(body.contacts[2].travel > 0 && Math.abs(body.contacts[0].travel) < 0.001)) bad.push(name + ' rear pothole');
    if (!S.two && !S.three && !(wheelOffset(body, false, -1) < 0 && wheelOffset(body, false, 1) > 0)) bad.push(name + ' wheel articulation');
    driver.resetMotion = true;
    tick(flat.height);
    if (body.heave !== 0 || body.contacts[2].dip !== 0) bad.push(name + ' suspension reset');
  }
  // Force a shallow scrape, then block all escape directions.
  const m = { e: 0, n: 0, h: 0, v: 7 };
  let probes = 0;
  const wall = { ...flat, hit: () => ++probes % 2 === 1 };
  for (let j = 0; j < fps / 10; j++) drive(m, { x: 0, y: 0 }, dt, VEHICLES.car, wall);
  if (Math.abs(m.h - 0.084) > 1e-6 || !(m.roll > 0.56 && m.roll < 0.66 && m.touch.rub)) bad.push('scrape at ' + fps);
  probes = 0;
  wall.hit = () => { probes++; return true; };
  drive(m, { x: 0, y: 0 }, 1 / 60, VEHICLES.car, wall);
  if (probes > 9 || m.touch.rub || m.v >= 0 || m.scrapeSide) bad.push('blocked impact');
}
// Launch, upshift, lift and brake with identical inputs at different frame rates.
for (const fps of [30, 60, 120]) {
  const car = { e: 0, n: 0, h: 0, v: 0 };
  const pedal = (y, stop = false) => drive(car, { x: 0, y, stop }, 1 / fps, VEHICLES.car, flat);
  let shifted = false;
  for (let frame = 0; frame < 4 * fps; frame++) {
    const prev = car.a || 0;
    pedal(1);
    if (car.shifting > 0) {
      shifted = true;
      if (!(car.a > 0)) bad.push('lost drive during car upshift');
    }
    if (!(Math.abs(car.a - prev) < 55 / fps)) bad.push('abrupt launch or shift at ' + fps);
  }
  if (!shifted) bad.push('car failed to upshift');
  pedal(0);
  if (!(car.gas > 0 && car.gas < 1 && car.a > 0)) bad.push('abrupt throttle release');
  pedal(1, true);
  if (!(car.a < -7)) bad.push('brake did not cut drive');
}
const coast = gear => {
  const car = { e: 0, n: 0, h: 0, v: 8, gear };
  drive(car, { x: 0, y: 0 }, dt, VEHICLES.car, flat);
  return car.a;
};
if (!(coast(0) < coast(1) && coast(1) < 0)) bad.push('engine braking should be stronger in first');
// A loaded bus in third at 4.6 m/s has enough revs for second on a steep climb.
for (const slope of [0, 0.1]) {
  const bus = { e: 0, n: 0, h: 0, v: 4.6, gear: 2, gas: 1, slope };
  drive(bus, { x: 0, y: 1 }, dt, VEHICLES.bus, { ...flat, height: (e, n) => n * slope });
  if (bus.gear !== (slope ? 1 : 2)) bad.push('bus grade selection');
}
// Repeat the same short steering input at different display rates, without race guidance.
function tap(fps, v, x) {
  const me = { e: 0, n: 0, h: 0, v };
  for (let j = 0; j < fps / 2; j++) drive(me, { x: j < fps / 10 ? x : 0, y: 0 }, 1 / fps, VEHICLES.car, flat);
  if (me.steer !== 0) bad.push('steering did not centre');
  return me.h * 180 / Math.PI;
}
const reference = tap(60, 12, 1);
for (const fps of [30, 60, 120]) {
  const angle = tap(fps, 12, 1);
  if (!(angle > 0.4 && angle < 0.6) || Math.abs(angle - reference) > 0.015 || Math.abs(angle + tap(fps, 12, -1)) > 1e-6)
    bad.push(`steering tap at ${fps} fps: ${angle} degrees`);
}
for (const [name, S] of Object.entries(VEHICLES)) {
  const me = { e: 0, n: 0, h: 0, v: 2 };
  for (let j = 0; j < 60; j++) drive(me, { x: 1, y: 0 }, dt, S, flat);
  if (me.steer !== S.lock) bad.push(name + ' lost parking lock');
}
// One press brakes to a standstill. A new press, or the touch pedal after its pause, reverses.
for (const [name, S] of Object.entries(VEHICLES)) for (const fps of [30, 60, 120]) {
  for (const slope of [0, -0.1, 0.1]) {
    const me = { e: 0, n: 0, h: 0, v: 10, steer: 0 };
    const road = { ...flat, height: (e, n) => n * slope };
    const press = (y, stop = false) => drive(me, { x: 0, y, stop }, 1 / fps, S, road);
    for (let frame = 0; frame < fps * 5; frame++) press(-1);
    if (me.v !== 0 || !me.brake) bad.push(`${name} at ${fps} fps, slope ${slope}: held brake failed to hold`);
    press(0, slope !== 0);
    press(-1);
    if (!(me.v < 0)) bad.push(`${name} at ${fps} fps, slope ${slope}: cannot reverse after release`);
  }
}
for (const [k, name] of [...Object.keys(VEHICLES).map((k) => [k, k]), ['car', 'car in the race'], ['bus', 'bus in the race']]) {
  const S = name === k ? VEHICLES[k] : VEHICLES[k].race, run = (slope, secs, v = 0, i = { x: 0, y: 1 }) => { const me = { e: 0, n: 0, h: 0, v, steer: 0 }, w = { ...flat, box: (e, n, h) => boxOf(e, n, h, S.L, S.W), height: (e, n) => n * slope }; let to30 = 0, shifts = 0, g = 0, side = 0; for (let t = 0; t < secs; t += dt) { drive(me, i, dt, S, w); if (!to30 && me.v > 8.33) to30 = t; if (me.gear !== g) { shifts++; g = me.gear; } side = Math.max(side, me.v * me.v * Math.tan(Math.abs(me.steer)) / S.wb); } return { me, to30, shifts, side }; };
  const f = run(0, 40), hill = run(0.11, 40), brake = run(0, 6, 10, { x: 0, y: -0, stop: true }), bend = run(0, 6, S.max * 0.8, { x: 1, y: 0.6 }), park = run(0.11, 5, 0, { x: 0, y: 0 });
  console.log(`${name}: 0 to 30 km/h in ${f.to30.toFixed(1)} s, flat ${kmh(f.me.v)} km/h; up 11 in 100: ${kmh(hill.me.v)} km/h in gear ${hill.me.gear + 1}, ${hill.shifts} gear changes; from 36 km/h stops in ${brake.me.n.toFixed(1)} m; hardest bend ${bend.side.toFixed(1)} m/s2`);
  if (bend.side > S.side * 1.06) bad.push(name + ' turns harder than it can'); if (park.me.v || Math.abs(park.me.n) > 0.01) bad.push(name + ' rolls away on the hill'); if (hill.me.v < 4) bad.push(name + ' does not get up the hill'); if (hill.shifts > 6) bad.push(name + ' hunts between gears'); if (k === 'auto' && hill.me.v > f.me.v * 0.7) bad.push('the auto does not notice the hill');
  // the whole race by keys: A or D fully down or not at all, decided every 0.12 s with a delay, as a hand does
  const s0 = C.start.s - 5, [e, n] = P.at(s0), me = { e, n, h: P.heading(s0), v: 0, steer: 0 }, w = world(S); let t = 0, keys = { x: 0, y: 1 }, next = null, far = 0, taps = 0, spin = 0, s = s0, slowest = 99, log = [];
  for (; t < 400 && s < C.finish.s; t += dt) { if (Math.round(t / dt) % 7 === 0) { if (next) { if (next.x && next.x !== keys.x) taps++; keys = next; } const q = P.nearest(me.e, me.n), at = Math.min(P.L - 1, q.s + 4 + me.v * 0.9), [te, tn] = P.at(at), d = wrap(Math.atan2(te - me.e, tn - me.n) - me.h), hs = [4, 10, 18, 26].map((x) => Math.abs(wrap(P.heading(Math.min(P.L - 1, q.s + x + 6)) - P.heading(Math.min(P.L - 1, q.s + x)))) / 6), safe = Math.sqrt((S.side * 0.75) / Math.max(0.004, ...hs)); next = { x: Math.abs(d) < 0.07 ? 0 : Math.sign(d), y: me.v > safe + 1 ? -0.8 : me.v > safe ? 0 : 1 }; s = q.s; far = Math.max(far, q.d); }
    const h0 = me.h; drive(me, keys, dt, S, w); spin = Math.max(spin, Math.abs(wrap(me.h - h0)) / dt); if (s > C.marks[1].s + 40 && s < C.marks[1].s + 200) slowest = Math.min(slowest, me.v); if (Math.floor(t / 10) > log.length - 1) log.push(kmh(me.v)); }
  console.log(`   race by keys: ${Math.floor(t / 60)}:${(t % 60).toFixed(1)}, at most ${far.toFixed(1)} m from the line, ${(taps / t * 60).toFixed(0)} steering taps a minute, slowest on the climb ${kmh(slowest)} km/h, turns at most ${(spin * 57.3).toFixed(0)} degrees a second; km/h every 10 s: ${log.join(' ')}`);
  if (s < C.finish.s) bad.push(name + ' does not finish'); if (far > ({ bus: 4, truck: 3.6 }[k] || 3.2)) bad.push(`${name} strays ${far.toFixed(1)} m`);
  // rubbing along a straight wall at 12 degrees must cost speed, not stop it
  for (const deg of [5, 12, 25]) { const m = { e: 0, n: 0, h: deg / 57.3, v: 7, steer: 0 }, at = 0.8 + Math.sin(deg / 57.3) * S.L / 2 + S.W / 2, W = { ...world(S, (b) => b.e + Math.abs(b.c * b.l) + Math.abs(b.s * b.w) > at), height: () => 0, guide: null }; let low = 99; for (let q = 0; q < 3; q += dt) { drive(m, { x: 0, y: 1 }, dt, S, W); low = Math.min(low, m.v); } console.log(`   into a wall at ${deg} degrees: slowest ${kmh(low)} km/h, after 3 s ${kmh(m.v)} km/h`); if (m.v < 2) bad.push(`${name} sticks to a wall at ${deg} degrees`); }
}
// falling off a two-wheeler: on open ground, beside a wall on either side and with no room at all the rider is back in a short while, the machine upright, and nobody lands inside a wall
for (const k of Object.keys(VEHICLES).filter((q) => VEHICLES[q].two)) { let longest = 0, runs = 0; for (const [place, hard] of [['open', () => false], ['wall ahead', (e, n) => n > 1.2], ['wall on the left', (e) => e < -0.5], ['wall on the right', (e) => e > 0.5], ['lane', (e, n) => Math.abs(e) > 0.5 || n > 1.2]]) for (const side of [-1, 1]) for (const v of [HOLDS, 9, 17, -2.6]) { let seed = 7; const me = { e: 0, n: 0, h: 0, v }, w = { height: () => 0, hard, taken: () => false }, q = begin(me, v, side, w, () => ((seed = (seed * 16807) % 2147483647) / 2147483647)); let t = 0, most = 0; while (me.spill && t < 30) { step(me, dt, w); t += dt; most = Math.max(most, Math.abs(q.tip || 0)); if (hard(q.x.e, q.x.n) && !hard(0, 0)) { bad.push(`${k}, ${place}: the rider is inside a wall`); break; } } runs++; longest = Math.max(longest, t); if (t > 11) bad.push(`${k}, ${place}: ${t.toFixed(1)} s on the ground`); if (Math.abs(q.tip) > 0.02 || most < 1.1) bad.push(`${k}, ${place}: does not lie down and stand up again`); if (me.e || me.n) bad.push(`${k} is not where it fell`); } console.log(`${k}: ${runs} falls, back on it after ${longest.toFixed(1)} s at most`); }
console.log(bad.length ? 'WRONG: ' + bad.join('; ') : 'handling ok'); process.exit(bad.length ? 1 : 0);
