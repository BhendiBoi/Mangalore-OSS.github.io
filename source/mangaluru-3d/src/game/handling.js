// How a vehicle that you drive speeds up, climbs, brakes, turns and rubs along things. Only numbers, no drawing: scripts/check-handling.mjs drives it.
//
// Pull comes from engine power, weight and gears, so a loaded auto labours up Court Road by itself and a small car hardly notices the hill.
// Looked up on 2026-12-22:
//   auto: Bajaj RE 4S CNG, 6.55 kW, 4 forward gears, 63 km/h: https://cdn.globalbajaj.com/Brands/RE/RE4S-CNG
//         398 kg empty: https://trucks.cardekho.com/en/trucks/bajaj/compact-4s/specifications (other pages say 348 to 403 kg)
//   car:  Maruti K10C engine, 49 kW: https://marutisuzuki.com/engage/technology/next-generation-powersystem/k10-series.html ; Alto K10 740 to 790 kg empty
//   bus:  Tata LPO 1512 city bus chassis, 135 hp, 16.2 t when full: https://www.trucksbuses.com/buses/chassis/inter-city/tata-lpo-1512-tc-bsiv/specifications (a listing, not Tata's own page)
//         Here about three quarters full, 13 t. No bus was seen on Court Road in Street View; you may still take one up there.
// Looked up on 2026-12-24 (read in search results, the pages themselves were not opened):
//   truck: small lorry, 74.5 kW, 4995 kg when full: https://trucks.tractorjunction.com/en/tata-truck/407-gold-sfc-rj-3305hdlb/specifications ; https://www.drivespark.com/trucks/tata/407-gold-sfc/ . Here nearly full
//   ape:   goods three-wheeler, 599 cc diesel of 9.4 hp, 5 gears, 60 km/h, 432 to 479 kg empty: https://www.timesdrive.in/piaggio/ape-xtra-ldx/specification . Here with 250 kg of goods
//   ace:   mini lorry, 30 hp, 5 gears, 865 kg empty, turning circle 8.6 m, 70 km/h: https://trucksbuses.com/scv/pickups-and-mini-trucks/tata-ace-gold-petrol-cab/specifications
//   bike:  motorbike of 100 cc, 5.9 kW, 4 gears, 112 kg, 87 km/h: https://www.autocarindia.com/bikes/hero-motocorp/splendor-plus/specifications
//   scooter: 110 cc, 5.7 kW, no gears to change, 106 kg, 85 km/h: https://www.zigwheels.com/honda-bikes/activa-6g/specifications
// ESTIMATED: how fast each gear goes, how long a change takes, losses, drag, grip in bends. No source found for the gear ratios.
import { VEHICLE_NUMBERS } from './content/index.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), damp = (k, dt) => 1 - Math.exp(-k * dt), G = 9.81;

/** L, W, wb: metres. kg: with the people in it. watts: at the wheels. gears: m/s at full revs in each gear. shift: seconds without pull. max: m/s in town.
 *  two: on two wheels, it leans. smooth: a scooter's belt instead of gears.
 *  side: sideways pull in a bend, m/s2 (an auto on three wheels tips early). ax: how far the middle between the axles lies ahead of the middle of the vehicle. quick: how fast the bars or the wheel come round, full turns a second. */
export const VEHICLES = VEHICLE_NUMBERS; // the numbers: src/game/content/vehicles.json
/** Newtons at the wheels at full gas in gear g. Weak at very low revs, strongest a little above the middle, fading at the top. */
export const pull = (S, g, v) => { const top = S.gears[g], x = Math.max(0.3, v / top); return x > 1.04 ? 0 : (S.watts / 0.865 / top) * (1 - 1.1 * (x - 0.65) ** 2); };
/** Newtons that hold it back: rolling, air and the hill (slope = rise over run). */
export const drag = (S, v, slope) => S.kg * G * (0.015 * Math.sign(v) + slope / Math.hypot(1, slope)) + 0.6 * S.area * v * Math.abs(v);

/** me: {e, n, h, v, steer, roll}; adds gear, revs, shifting, gas, turn, slope. i: {x, y, stop}, x right, y gas.
 *  w: height(e, n); hit(from, to, dir): would it touch something; box(e, n, h); steep(e0, n0, e1, n1); most(e, n, de, dn): fastest allowed there; guide(e, n): the way the road goes, or null; climb(): how much of a climb counts here, 0 to 1. */
export function drive(me, i, dt, S, w) {
  const n = Math.max(1, Math.ceil(dt / 0.018)), v0 = me.v; let knock = 0; for (let k = 0; k < n; k++) knock = Math.max(knock, step(me, i, dt / n, S, w)); me.a = dt > 0 ? clamp((me.v - v0) / dt, -9, 6) : 0; /* a frame in which no time passed */ return knock;
}
const smooth = x => x * x * (3 - 2 * x);
function step(me, i, dt, S, w) {
  const f = [Math.sin(me.h), Math.cos(me.h)]; me.gear ??= 0; me.gas ??= 0; me.turn ??= 0; me.shifting ??= 0; me.slope ??= 0;
  const rise = (w.height(me.e + f[0] * 2, me.n + f[1] * 2) - w.height(me.e - f[0] * 2, me.n - f[1] * 2)) / 4; me.slope += (clamp(rise, -0.25, 0.25) - me.slope) * damp(5, dt);
  // ---- gas, gears, brakes
  // Keep braking through zero until release. The touch pedal sends neutral during its reverse delay.
  let v = me.v;
  me.brakingToStop = i.y < 0 && (v > 0 || !!me.brakingToStop);
  const go = i.y > 0 && v > -0.3, reverse = i.y < 0 && !me.brakingToStop && !i.stop;
  const brake = i.stop ? 1 : me.brakingToStop ? -i.y : i.y > 0 && v <= -0.3 ? 1 : 0;
  const target = go && !brake ? i.y : 0;
  me.gas += (target - me.gas) * damp(target > me.gas ? S.motion.throttle : 17, dt);
  if (me.gas < 0.001 && !target) me.gas = 0;
  const climb = me.slope > 0 && w.climb ? me.slope * w.climb() : me.slope;
  me.shifting = Math.max(0, me.shifting - dt);
  if (v < 0.4) {
    me.gear = me.shifting = 0;
  } else if (!me.shifting) {
    const g = me.gear, back = drag(S, v, climb);
    const lower = S.gears[g - 1], higher = S.gears[g + 1];
    // Take a lower gear before losing momentum uphill. Leave room below the upshift point.
    const uphill = climb > 0.02 && target > 0.5 && pull(S, g, v) * target < back + 0.08 * S.kg;
    const kick = S.kick && me.gas > 0.85 && v < lower * 0.74 && pull(S, g - 1, v) > pull(S, g, v) * 1.2;
    if (lower && v < lower * 0.86 && (uphill || kick || v < S.gears[g] * 0.4)) {
      me.gear--;
    } else if (higher && v > S.gears[g] * 0.9 &&
        (pull(S, g + 1, v) * target > back + 0.12 * S.kg || v > S.gears[g] * 1.03)) {
      me.gear++;
    }
    if (me.gear !== g) {
      me.shiftFrom = g;
      me.shifting = S.smooth ? 0 : S.shift * (g > me.gear ? 0.75 : 1);
    }
  }
  // Blend wheel force and revs through the shift, with a brief dip in drive at the midpoint.
  let force = Math.min(S.grip, pull(S, me.gear, v) / S.kg);
  me.revs = clamp(Math.abs(v) / S.gears[me.gear], 0.12, 1);
  if (me.shifting > 0) {
    const from = me.shiftFrom, left = me.shifting / (S.shift * (from > me.gear ? 0.75 : 1));
    const weight = smooth(left);
    force += (Math.min(S.grip, pull(S, from, v) / S.kg) - force) * weight;
    force *= 1 - 1.6 * weight * (1 - weight);
    me.revs += (clamp(v / S.gears[from], 0.12, 1) - me.revs) * weight;
  }
  if (S.smooth) me.revs = Math.abs(v) < 0.4 && me.gas < 0.1 ? 0.12 : clamp(0.38 + 0.34 * me.gas + 0.28 * Math.abs(v) / S.max, 0.12, 1);
  me.brake = brake;
  let a = 0;
  if (!go && !reverse && Math.abs(v) < 0.25) v = 0;
  else {
    if (reverse) a = v > -2.6 ? 1.7 * i.y : 0;
    else if (!brake) {
      const limit = smooth(clamp((1 - v / S.max) / 0.07, 0, 1));
      if (go) a = force * me.gas * limit;
      else {
        const overrun = 0.36 + 0.65 * me.revs + (S.smooth ? 0 : 0.24 / (me.gear + 1));
        // Let the last bit of torque decay on lift-off. Braking cuts drive immediately.
        const residual = v > 0 ? force * me.gas * limit : 0;
        a = residual - Math.sign(v) * overrun * (1 - me.gas);
      }
    }
    if (!reverse) a -= drag(S, v, climb) / S.kg;
    if (brake) a -= Math.sign(v) * S.brake * brake;
    let q = v + a * dt; if ((brake || !go) && !reverse && Math.sign(q) !== Math.sign(v)) q = 0; if (go && v >= 0 && q < 0) q = 0; v = q;
  }
  if (v) { const d = Math.sign(v), c = w.most ? w.most(me.e, me.n, f[0] * d, f[1] * d) : 1e9; if (Math.abs(v) > c) v = d * c; }
  // ---- steering: the bars come round quickly but not at once, and the faster it goes the less they turn, so a bend never asks for more than the tyres or three wheels can give
  // Return quickly, without treating the first input from centre as a reversal.
  const rate = S.quick * (Math.abs(i.x) < 0.05 || i.x * me.turn < 0 ? 1.7 : 1);
  me.turn += clamp(i.x - me.turn, -rate * dt, rate * dt);
  const speed = Math.abs(v), fast = smooth(clamp((speed - 3) / 7, 0, 1));
  // A loaded front axle has less lateral grip left while braking.
  const demand = fast * (0.14 * brake + 0.16 * clamp(w.wet || 0, 0, 1));
  me.gripLoss = (me.gripLoss || 0) + (demand - (me.gripLoss || 0)) * damp(demand ? 9 : 4, dt);
  const lock = Math.min(S.lock, Math.atan((S.side * (1 - me.gripLoss) * S.wb) / Math.max(1, v * v)));
  // Keep parking linear and full lock available. Ease small corrections above 4 m/s.
  const ease = 0.23 * clamp((v - 4) / 8, 0, 1);
  const turn = me.turn * (1 - ease * (1 - Math.abs(me.turn)));
  const push = S.two ? 0.045 : S.three ? 0.09 : S.kg > 3000 ? 0.12 : 0.075;
  me.steer = turn * lock * (1 - fast * push * turn * turn);
  const wb = S.wb / 2 - (S.ax || 0); let ds = ((me.v + v) / 2) * dt, h = me.h + (ds * Math.tan(me.steer)) / S.wb;
  const released = Math.abs(i.x) < 0.05 && Math.abs(me.turn) < 0.1;
  me.handsOff = released && v > 3 ? Math.min(1, (me.handsOff || 0) + dt) : 0;
  if (w.guide && me.handsOff > 0.18 && w.assist !== 0) {
    const r = w.guide(me.e, me.n), d = r == null ? 1 : wrap(r - me.h);
    const strength = smooth((me.handsOff - 0.18) / 0.82) * clamp((v - 3) / 6, 0, 1);
    if (Math.abs(d) < 0.38) h += d * damp(0.9 * strength * (w.assist ?? 1), dt);
  }
  const put = (h1, side = 0, k = 1) => { const re = me.e - f[0] * wb + f[0] * ds * k, rn = me.n - f[1] * wb + f[1] * ds * k; return { e: re + Math.sin(h1) * wb + f[1] * side, n: rn + Math.cos(h1) * wb - f[0] * side, h: h1 }; };
  const from = w.box(me.e, me.n, me.h), free = (p) => !w.hit(from, w.box(p.e, p.n, p.h), Math.sign(ds) || 1) && !w.steep(me.e, me.n, p.e, p.n), take = (p, travel = ds) => { me.e = p.e; me.n = p.n; me.h = p.h; me.roll = (me.roll || 0) + travel; };
  if (!ds) { me.scrapeSide = 0; me.v = v; return 0; }
  const p0 = put(h);
  if (free(p0)) { take(p0); me.scrapeSide = 0; me.v = v; return 0; }
  // ---- it touches something: rub along it instead of stopping dead. The smallest nudge that gets it past wins; the bigger the nudge, the more speed it costs
  // Try the last successful side first, but always test the new box. A larger
  // correction costs more speed. Limit lateral travel when crawling or at high FPS.
  const first = me.scrapeSide || (me.turn > 0.05 ? -1 : 1);
  const scale = Math.min(60 * dt, Math.abs(ds) * 24);
  for (let k = 1; k <= 4; k++) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const side = attempt ? -first : first;
      const nudge = side * k * scale;
      const travel = ds * (1 - 0.045 * k);
      const p = put(me.h + 0.014 * nudge * Math.sign(ds), 0.016 * nudge, travel / ds);
      if (!free(p)) continue;
      take(p, travel);
      me.scrapeSide = side;
      const cost = (0.45 + 0.33 * k * k) * dt * (1 + Math.abs(v) * 0.25);
      me.v = v * Math.max(0, 1 - cost);
      me.touch ||= { rub: true, v };
      if (Math.abs(v) <= 3 || me.rub) return 0;
      me.rub = 1;
      return 0.4 * k * Math.abs(v);
    }
  }
  me.scrapeSide = 0;
  const was = Math.abs(v); me.touch = { v }; me.v = was > 2 ? -v * 0.1 : 0; me.gas *= 0.3; return was;
}
