// Only the vehicle being driven. No raycasts or extra road samples.
const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

// Follow the actual heading through a turn, with a small steering lead at speed.
// Looking around, looking back and reversing all fade the lead out.
export function chase(m, orbit, dt, yaw, back, calm) {
  const error = Math.atan2(Math.sin(m.h - orbit), Math.cos(m.h - orbit));
  const speed = clamp((m.v - 3) / 12, 0, 1);
  const forward = Math.max(0, 1 - Math.abs(yaw)) * (1 - back);
  const reverse = clamp(-m.v / 2, 0, 1);
  const turn = clamp((m.turn || 0) * 0.6 + error * 2, -1, 1);
  if (m.snap) m.lookSide = m.lookAhead = m.lookLift = m.lookPull = 0;
  const k = damp(6, dt);
  m.lookSide = mix(m.lookSide, turn * speed * forward * calm * 0.95, k);
  m.lookAhead = mix(m.lookAhead, (1.9 * speed - 3 * reverse) * forward * calm, k);
  m.lookLift = mix(m.lookLift, reverse * forward * calm, k);
  m.lookPull = mix(m.lookPull, clamp(m.a || 0, -6, 4) * 0.035 * calm * forward, k);
  return orbit + error * damp(4.2 + Math.min(5, Math.abs(error) * 12), dt);
}

function mix(value = 0, target, k) { return value + (target - value) * k; }

// Each contact stores travel relative to the road. An abrupt change in vertical
// wheel velocity compresses the spring, but a steady gradient produces no bob.
function contact() {
  return { height: 0, vertical: 0, travel: 0, rate: 0, dip: 0, offset: 0 };
}

function settle(wheel, height, target, profile, dt, reset) {
  if (reset || Math.abs(height - wheel.height) > 0.6) {
    wheel.travel = wheel.rate = wheel.vertical = wheel.dip = 0;
    wheel.height = height;
  }
  // A hard-mode pothole is a brief drop under just the tyre which hit it.
  height -= wheel.dip;
  if (dt > 0) {
    if (wheel.dip) wheel.dip = Math.max(0, wheel.dip - 0.72 * dt);
    const vertical = clamp((height - wheel.height) / dt, -3.5, 3.5);
    wheel.rate += wheel.vertical - vertical;
    wheel.vertical = vertical;
    const { response, damping, travel } = profile;
    // Substep the springs only, never the ground queries.
    const count = Math.max(1, Math.ceil(dt * 120)), h = dt / count;
    for (let i = 0; i < count; i++) {
      wheel.rate += response * (response * (target - wheel.travel) - 2 * damping * wheel.rate) * h;
      wheel.travel += h * wheel.rate;
      if (Math.abs(wheel.travel) > travel) {
        wheel.travel = Math.sign(wheel.travel) * travel;
        wheel.rate = 0;
      }
    }
    wheel.height = height;
  }
}

export function hitWheel(body, front, side, strength) {
  if (!body.contacts) return;
  const i = (front > 0 ? 0 : 2) + (side > 0 ? 1 : 0);
  body.contacts[i].dip = clamp(strength * 0.065, 0, 0.1);
}

// Left and right of the front axle, then left and right of the rear.
// A single wheel on an axle uses the left slot at the centreline.
export function suspension(body, m, S, ground, dt, calm, a, b, track, e = m.e, n = m.n) {
  const wheels = body.contacts ??= [contact(), contact(), contact(), contact()];
  const reset = body.driver !== m || m.resetMotion || body.profile !== S;
  body.driver = m;
  body.profile = S;
  m.resetMotion = false;
  const sin = Math.sin(m.h), cos = Math.cos(m.h), span = a - b;
  const lateral = clamp(m.v * m.v * Math.tan(m.steer) / S.wb, -7, 7);
  const pitch = clamp(m.a || 0, -7, 4) * S.motion.pitch;
  const bank = lateral * S.motion.roll;
  const single = S.two || S.three;
  m.tyres = wheels;
  m.roadHit = 0;
  for (let i = 0; i < 4; i++) {
    const front = i < 2, centre = front ? single : S.two;
    const wheel = wheels[i];
    wheel.active = !(centre && i % 2);
    if (!wheel.active) continue;
    const x = centre ? 0 : i % 2 ? track : -track, z = front ? a : b;
    wheel.e = e + sin * z + cos * x;
    wheel.n = n + cos * z - sin * x;
    wheel.side = Math.sign(x);
    const height = ground(wheel.e, wheel.n);
    const load = pitch * z + bank * x;
    const before = wheel.vertical;
    settle(wheel, height, load, S.motion, dt, reset);
    // A sudden wheel movement at a kerb or hump, ignoring steady climbs.
    if (!reset && dt > 0 && Math.abs(m.v) > 0.6) {
      const kick = Math.abs(wheel.vertical - before) * (S.two ? 1.25 : S.kg > 3000 ? 0.7 : 1);
      m.roadHit = Math.max(m.roadHit, clamp((kick - 0.42) * 0.45, 0, 1));
    }
  }
  const fl = wheels[0], fr = single ? fl : wheels[1], rl = wheels[2], rr = S.two ? rl : wheels[3];
  const front = (fl.height + fr.height) / 2, rear = (rl.height + rr.height) / 2;
  const left = (fl.travel + rl.travel) / 2, right = (fr.travel + rr.travel) / 2;
  const frontTravel = (fl.travel + fr.travel) / 2, rearTravel = (rl.travel + rr.travel) / 2;
  body.ground = (rear * a - front * b) / span + 0.012;
  body.grade = Math.atan2(front - rear, span);
  const cross = S.two ? 0 : (rr.height - rl.height + fr.height - fl.height) / (S.three ? 2 : 4);
  body.camber = Math.atan2(cross, track);
  // Preserve the diagonal difference that a single rigid plane cannot follow.
  const twist = single ? 0 : (fr.height - fl.height) / 2 - cross;
  fl.offset = rr.offset = -twist;
  fr.offset = rl.offset = twist;
  body.heave = (rearTravel * a - frontTravel * b) / span;
  body.pitch = Math.atan2(frontTravel - rearTravel, span);
  if (S.two) {
    body.lean = mix(reset ? 0 : body.lean, -Math.atan(lateral / 9.81), damp(S.motion.response * 0.55, dt));
  } else body.lean = Math.atan2(right - left, S.three ? track : 2 * track);
  // The rider's head follows the road, with less rotation than the body.
  body.headPitch = -body.pitch * (1 - 0.58 * calm);
  body.headRoll = -body.lean * (1 - (S.two ? 0.45 : 0.52) * calm);
}

export function wheelOffset(body, front, x) {
  return body.contacts[(front ? 0 : 2) + (x > 0.01 ? 1 : 0)].offset;
}
