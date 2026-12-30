// The pneumatic brake, passengers and conductor load on boarding a bus.
// It never starts by itself: browsers allow sound only after a touch, click or key, and that first touch also starts the making.
//
// createSound({few, prefs}) -> {update(state, dt), set({on, music}), horn(), chime(name), prefs}
//   few     true on phones: fewer voices and variants
//   state   {mode, kind: 'walk'|'car'|'auto'|'ride'|..., inside, v (m/s), a, brake (pedal 0..1), gait (steps x 0.5), e, n, x, y, z, right: [x, z] of the eye, movers: [{c: {e, n, v, a, kind, id, out}, hidden}], rain, wet, night, day, flash, jam, soil: bool, racing, film}
import { ENGINES, RATE } from './make.js';

const GROUP = { auto: 'auto', gas: 'auto', ape: 'goods', bike: 'bike', scooter: 'scooter', truck: 'lorry', ace: 'small' }, engineOf = (k) => GROUP[k] || (k.startsWith('bus') ? 'bus' : 'car'), HORN = { auto: 'auto', goods: 'auto', lorry: 'bus', small: 'car', bike: 'scooter', scooter: 'scooter', bus: 'bus', car: 'car' };
/** Where the gears change, m/s. Between two of them the engine climbs, at the change it drops. */
const GEARS = { car: [0, 4.2, 8, 12, 17], auto: [0, 3, 6, 9, 13], bike: [0, 4, 7.5, 11, 16], scooter: [0, 40], bus: [0, 3, 6, 9.5, 14], lorry: [0, 3.2, 6, 10, 15], goods: [0, 3.4, 6, 9, 13], small: [0, 3.5, 7, 11, 16] };
export function turns(k, v, gas = 0) { const E = ENGINES[k], G = GEARS[k]; v = Math.abs(v); if (v < 0.15) return E.idle * (1 + 0.25 * gas); if (k === 'scooter') return E.idle + (E.top - E.idle) * Math.min(1, 0.32 + v / 18) * (0.72 + 0.28 * gas); let g = 1; while (g < G.length - 1 && v > G[g]) g++; const u = Math.min(1, (v - G[g - 1]) / (G[g] - G[g - 1])), low = g === 1 ? E.idle * 1.1 : E.idle + (E.top - E.idle) * 0.24; return low + (E.top * 0.78 - low) * u * (0.85 + 0.15 * gas); }
const near = (p, v, dt, k) => p + (v - p) * (1 - Math.exp(-dt * k)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// One burst per firm application. Release the pedal to rearm, with hysteresis
// for touch input. Deceleration alone could be a hill, a gear change or a crash.
export function busBrake(state, s, now) {
  const pressure = s.brake || 0;
  if (pressure < 0.25) state.applied = false;
  if (state.applied || pressure < 0.72 || s.v < 3.5 || s.a > -3) return 0;
  state.applied = true;
  if (now < state.nextBurst) return 0;
  state.nextBurst = now + 1;
  return pressure * clamp(0.58 + s.v / 30, 0, 1);
}

// After a firm application the drum rings most clearly just before standstill.
export function squealGain(state, s) {
  if (!state.applied || s.v <= 0.25) return 0;
  const pressure = clamp((s.brake - 0.25) / 0.75, 0, 1);
  return pressure * Math.min(1, (s.v - 0.25) / 1.2) * (0.4 + 0.6 * clamp(1 - s.v / 13, 0, 1));
}

// Separate thresholds keep a crawling bus from retriggering the conductor.
export function conductorCue(bus, v) {
  if (v < -0.1) bus.movingForward = false;
  if (v >= 0.4 && !bus.movingForward) {
    bus.movingForward = true;
    return 'depart';
  }
  if (bus.movingForward && Math.abs(v) <= 0.05) {
    bus.movingForward = false;
    return 'stop';
  }
  return null;
}

export function createSound({ few = false, prefs = { on: true, music: true } } = {}) {
  const loading = new Set();
  // Mono bus clips including driver-supplied recordings. Each can load independently on a slow connection.
  async function loadBusClip(name, url) {
    if (B[name] || loading.has(name)) return;
    loading.add(name);
    try {
      const r = await fetch(url);
      if (!r.ok) return;
      B[name] = await ctx.decodeAudioData(await r.arrayBuffer());
    } catch {
      // Keep the other sounds running. A later boarding can retry.
    } finally {
      loading.delete(name);
    }
  }
  let ctx = null, W = null, out, fx, background, song, ready = false, t = 0; const B = {}, L = {}, V = [], tunes = {}, asked = new Set(); let playing = null, hero = null, foot = 0, stepAt = 0, last = -1, birdAt = 4, hornAt = 3, was = 0, boom = 0;
  function start() {
    if (ctx || !prefs.on) return; const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return; ctx = new AC({ latencyHint: 'interactive' }); const c = ctx.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; c.attack.value = 0.006; c.release.value = 0.22; c.connect(ctx.destination); out = ctx.createGain(); out.gain.value = 0; out.connect(c); out.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5); fx = ctx.createGain(); fx.connect(out); song = ctx.createGain(); song.gain.value = prefs.music ? 1 : 0; song.connect(out);
    W = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); W.onmessage = ({ data: d }) => { if (d.name) { const b = ctx.createBuffer(1, d.x.length, RATE); b.copyToChannel(d.x, 0); b.loops = d.loop; B[d.name] = b; } else if (d.end) { ready = true; begin(); } else if (d.music && !d.error) { const b = ctx.createBuffer(2, d.left.length, 32000); b.copyToChannel(d.left, 0); b.copyToChannel(d.right, 1); b.loops = d.loop; tunes[d.music] = b; } }; W.postMessage({ do: 'sounds', few });
  }
  /** A sound that goes on for ever; its loudness, pace and dullness are turned as needed. */
  function loop(name, to = fx, dull = 18000, pan = false, offset = Math.random()) { const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); s.buffer = B[name]; s.loop = true; g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = dull; s.connect(f).connect(g); let p = null; if (pan && ctx.createStereoPanner) { p = ctx.createStereoPanner(); g.connect(p).connect(to); } else g.connect(to); s.start(0, offset * B[name].duration); return { s, g, f, p, name, set(v, k = 0.08) { g.gain.setTargetAtTime(v, ctx.currentTime, k); }, pace(r) { s.playbackRate.setTargetAtTime(clamp(r, 0.2, 4), ctx.currentTime, 0.05); }, dull(h) { f.frequency.setTargetAtTime(h, ctx.currentTime, 0.1); }, stop(fade = 0.08) { g.gain.setTargetAtTime(0, ctx.currentTime, fade); s.stop(ctx.currentTime + 8 * fade); } }; }
  function once(name, { v = 1, rate = 1, pan = 0, dull = 0, to = fx } = {}) { const b = B[name]; if (!b || !ctx || ctx.state !== 'running') return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = v; let q = s; if (dull) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = dull; q.connect(f); q = f; } q.connect(g); if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p).connect(to); } else g.connect(to); s.start(); }
  function begin() {
    background = ctx.createGain();
    background.gain.value = 0.5;
    background.connect(fx);
    for (const n of ['rain-fall', 'rain-roof', 'road-dry', 'road-wet', 'town', 'crickets']) L[n] = loop(n, background);
  }
  /** Where a thing is for the ears: [loudness 0..1, left to right -1..1]. */
  const place = (s, e, n, size = 5) => { const x = e - s.x, z = -n - s.z, d = Math.hypot(x, z); return [size / (size + d) * clamp((95 - d) / 40, 0, 1), d > 0.5 ? 0.8 * (x * s.right[0] + z * s.right[1]) / d * Math.min(1, d / 4) : 0, d]; };
  function traffic(s, dt) { // the nearest vehicles get a voice each; the same vehicle keeps its voice while it stays among them
    const N = few ? 4 : 8, list = s.movers.filter((m) => !m.hidden && !m.c.out && !m.own).map((m) => [m.c, (m.c.e - s.x) ** 2 + (m.c.n + s.z) ** 2]).filter((q) => q[1] < 8100).sort((a, b) => a[1] - b[1]).slice(0, N).map((q) => q[0]);
    for (let i = V.length - 1; i >= 0; i--) if (!list.includes(V[i].c)) { V[i].l.stop(); V.splice(i, 1); }
    for (const c of list) { const k = engineOf(c.kind); let q = V.find((w) => w.c === c); if (!q) V.push((q = { c, k, l: loop('engine-' + k, background, 9000, true), d: 0, r: ENGINES[k].idle })); const [g, pan, d] = place(s, c.e, c.n), v0 = q.d ? (d - q.d) / Math.max(dt, 0.004) : 0; q.d = d; q.w = near(q.w || 0, clamp(v0, -20, 20), dt, 4); q.r = near(q.r, turns(k, c.v, c.a > 0.3 ? 1 : 0), dt, 6); q.l.pace(q.r / ENGINES[k].at * (1 - q.w / 343) * (0.96 + (c.id % 9) * 0.01)); q.l.set(g * ({ bus: 0.62, lorry: 0.58, small: 0.5, goods: 0.46, auto: 0.42, bike: 0.34, scooter: 0.26, car: 0.24 }[k]) * (s.inside ? 0.45 : 1) * (0.7 + 0.3 * Math.min(1, Math.abs(c.v) / 6))); q.l.dull((s.inside && s.kind === 'car' ? 900 : 6500) / (1 + d / 60)); if (q.l.p) q.l.p.pan.setTargetAtTime(pan, ctx.currentTime, 0.08); }
    // Horns: a habit more than a warning, many more in a jam and few late at night
    if ((hornAt -= dt * (0.35 + 1.4 * s.jam) * (1 - 0.6 * s.night)) < 0 && list.length) { hornAt = 1.5 + Math.random() * 7; const c = list[Math.floor(Math.random() * list.length)], k = engineOf(c.kind), [g, pan, d] = place(s, c.e, c.n, 9), n = Math.random() < 0.4 ? 2 : 1; for (let i = 0; i < n; i++) setTimeout(() => once('horn-' + HORN[k], { to: background, v: g * 0.5 * (s.inside ? 0.5 : 1), pan, rate: 0.95 + (c.id % 11) * 0.01, dull: (s.inside ? 2600 : 9000) / (1 + d / 50) }), i * 330); }
  }
  function silenceConductor() {
    if (!hero.voice) return;
    const { voice, gain } = hero.voice;
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.006);
    voice.stop(ctx.currentTime + 0.04);
    hero.voice = null;
  }
  function cabin(s) {
    if (B.passengers) {
      hero.passengers ??= loop('passengers', fx, 3900);
      hero.passengers.set((s.inside ? 0.31 : 0.13) * (hero.horn ? 0.5 : 1), 0.18);
    }
    if (!B.conductor) return;
    const cue = conductorCue(hero, s.v);
    if (s.v < -0.1) silenceConductor();
    if (!cue) return;
    // The first 4.2 seconds contain the whistle sequence with its natural
    // pauses. The rest is the complete departure call, played once.
    const whistleEnd = 4.2, stop = cue === 'stop';
    silenceConductor();
    const voice = ctx.createBufferSource(), gain = ctx.createGain();
    voice.buffer = B.conductor;
    voice.loop = stop;
    voice.loopEnd = whistleEnd;
    gain.gain.value = s.inside ? 0.58 : 0.32;
    voice.connect(gain).connect(fx);
    voice.start(ctx.currentTime, stop ? 0 : whistleEnd);
    hero.voice = { voice, gain };
  }
  function releaseHorn() {
    if (!hero?.horn) return;
    hero.horn.stop(0.025);
    hero.horn = null;
  }
  function own(s, dt) { // the vehicle you sit in
    const k = { car: 'car', auto: 'auto', ride: 'auto', bus: 'bus', truck: 'lorry', ape: 'goods', ace: 'small', bike: 'bike', scooter: 'scooter' }[s.kind];
    if (hero && hero.k !== k) {
      releaseHorn();
      hero.l.stop();
      hero.squeal?.stop(0.025);
      hero.reverse?.stop(0.015);
      hero.passengers?.stop();
      silenceConductor();
      hero = null;
    }
    if (!k) return;
    if (!hero) {
      hero = { k, l: loop('engine-' + k), r: ENGINES[k].idle, load: 0 };
      if (k === 'bus') {
        if (!B.busHorn) W.postMessage({ do: 'busSounds' });
        loadBusClip('busBrake', new URL('./bus-brake.wav', import.meta.url));
        loadBusClip('passengers', new URL('./bus-passengers.wav', import.meta.url));
        loadBusClip('conductor', new URL('./bus-conductor.wav', import.meta.url));
        hero.movingForward = s.v >= 0.4;
      }
    }
    const gas = s.gas !== undefined ? 0.3 + 0.7 * s.gas : s.a > 0.25 ? 1 : s.a < -0.6 ? 0 : 0.4, E = ENGINES[k]; hero.load = near(hero.load, gas, dt, 5); hero.r = near(hero.r, s.revs === undefined ? turns(k, s.v, gas) : E.idle + (E.top * 0.86 - E.idle) * Math.max(0, (s.revs - 0.12) / 0.88) * (0.88 + 0.12 * gas) + E.idle * 0.25 * gas, dt, 9); hero.l.pace(hero.r / ENGINES[k].at * (s.tone || 1));
    // Follow the gearbox's actual shift timer. A short muted knock and a
    // dip in engine level share the existing sound buffers.
    const shifting = s.shift > 0;
    if (shifting && !hero.shifting) once('thud', { v: 0.14, rate: 1.65, dull: 850 });
    hero.shifting = shifting;
    if (s.roadHit > 0.08 && t >= (hero.roadAt || 0)) {
      once('thud', { v: 0.19 * s.roadHit, rate: 1.25, dull: 700, to: background });
      hero.roadAt = t + 0.18;
    }
    const overrun = s.gas !== undefined && s.gas < 0.05 && s.v > 2 ? s.revs || 0 : 0;
    const level = shifting ? 0.68 : overrun ? 0.72 + 0.36 * overrun : 1;
    if (k === 'bus') {
      // Keep the diesel beat at idle. Opening the throttle brings out the injector clatter.
      const load = clamp((hero.load - 0.3) / 0.7, 0, 1);
      hero.l.set(level * (s.inside ? 0.35 : 0.42) * (0.8 + 0.52 * load));
      hero.l.dull(s.inside ? 1150 + 2050 * load + 1050 * overrun : 2900 + 4300 * load + 1200 * overrun);
      hero.inside = s.inside;
      if (s.v < -0.12 && B.busReverse) {
        hero.reverse ??= loop('busReverse', fx, 6500, false, 0);
        hero.reverse.set(s.inside ? 0.14 : 0.22, 0.008);
      } else if (hero.reverse && s.v >= -0.03) {
        hero.reverse.stop(0.015);
        hero.reverse = null;
      }
      const strength = busBrake(hero, s, t);
      if (strength && B.busBrake) once('busBrake', {
        v: strength * (s.inside ? 0.32 : 0.46), rate: 1.09 - strength * 0.12, dull: s.inside ? 4500 : 10000,
      });
      const gain = squealGain(hero, s);
      if (gain && B.busSqueal) {
        hero.squeal ??= loop('busSqueal');
        hero.squeal.set(gain * (s.inside ? 0.14 : 0.20), 0.025);
        hero.squeal.pace(0.983 + 0.012 * Math.min(1, s.v / 8) + 0.01 * s.brake);
        hero.squeal.dull(s.inside ? 5200 : 8500);
      } else if (hero.squeal) {
        hero.squeal.stop(0.025);
        hero.squeal = null;
      }
      cabin(s);
      return;
    }
    hero.l.set(level * (k === 'car' ? (s.inside ? 0.26 : 0.34) : 0.46) * (0.62 + 0.38 * hero.load)); hero.l.dull(k === 'car' && s.inside ? 520 + 700 * hero.load + 800 * overrun : 2200 + 5200 * hero.load + 1400 * overrun);
  }
  function steps(s) { // one footfall each time the figure puts a foot down
    if (s.kind !== 'walk') { last = -1; return; } const i = Math.floor(s.gait * 2 + 0.1); if (last < 0) last = i; if (i === last || s.v < 0.3) { last = i; return; } last = i; const g = s.wet > 0.45 ? 'wet' : s.soil ? 'soil' : 'hard'; let k; do k = Math.floor(Math.random() * 5); while (k === foot); foot = k; once(`step-${g}-${k}`, { v: (s.v > 2.4 ? 0.62 : 0.36) * (0.85 + Math.random() * 0.3), rate: 0.93 + Math.random() * 0.14, pan: i % 2 ? 0.12 : -0.12 });
  }
  function air(s, dt) {
    const roof = s.inside ? 1 : 0, v = Math.abs(s.v), drive = s.kind === 'walk' || !hero ? 0 : Math.min(1, v / 14); L['rain-fall'].set(s.rain ** 0.7 * (roof ? (s.kind === 'car' ? 0.2 : 0.4) : 0.66), 0.3); L['rain-fall'].dull(roof && s.kind === 'car' ? 1500 : 16000); L['rain-roof'].set(roof * s.rain ** 0.8 * (s.kind === 'car' ? 0.42 : 0.52), 0.3); L['road-dry'].set(drive ** 1.4 * 0.5 * (1 - 0.6 * s.wet), 0.15); L['road-wet'].set(drive * s.wet * (roof && s.kind === 'car' ? 0.22 : 0.5), 0.15); L['road-dry'].pace(0.7 + 0.5 * drive);
    L.town.set((0.3 + 0.2 * s.jam) * (1 - 0.45 * s.night) * (roof ? 0.5 : 1), 0.5); L.crickets.set(s.night * (1 - s.rain) * (roof && s.kind === 'car' ? 0.05 : 0.28) * (1 - 0.5 * s.jam), 0.8);
    if ((birdAt -= dt * s.day * (1 - s.rain)) < 0) { birdAt = 2.5 + Math.random() * 9; const b = Math.random() < 0.55 ? 'crow' : Math.random() < 0.55 ? 'chirp' : 'koel', n = b === 'crow' ? 1 + Math.floor(Math.random() * 3) : b === 'koel' ? 2 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 4), pan = Math.random() * 1.6 - 0.8, g = 0.05 + Math.random() * 0.13, i0 = Math.floor(Math.random() * (few ? 1 : 3)); for (let i = 0; i < n; i++) setTimeout(() => once(`bird-${b}-${i0}`, { to: background, v: g * (roof ? 0.4 : 1), pan, rate: (b === 'koel' ? 0.94 + i * 0.03 : 0.95 + Math.random() * 0.1), dull: 5200 }), i * (b === 'crow' ? 520 : b === 'koel' ? 900 : 260)); }
    if (s.flash > 0.25 && was <= 0.25 && t > boom) { boom = t + 7; setTimeout(() => once('thunder-' + (few ? 0 : Math.floor(Math.random() * 2)), { to: background, v: 0.55 + Math.random() * 0.35, rate: 0.85 + Math.random() * 0.25, dull: roof ? 900 : 0 }), 700 + Math.random() * 2600); } was = s.flash;
  }
  /** One tune at a time, fading over. Each is made the first time it is wanted. */
  function music(s) {
    const want = !prefs.music ? null : s.film ? 'day' : s.racing ? 'race' : s.rain > 0.2 ? 'rain' : s.night > 0.5 ? 'night' : 'day'; if (want && !asked.has(want)) { asked.add(want); W.postMessage({ do: 'music', name: want, rate: 32000 }); } if (playing && playing.name !== want && (!want || tunes[want])) { playing.g.gain.setTargetAtTime(0, ctx.currentTime, 1.1); playing.s.stop(ctx.currentTime + 6); playing = null; }
    if (!playing && want && tunes[want]) { const s2 = ctx.createBufferSource(), g = ctx.createGain(); s2.buffer = tunes[want]; s2.loop = tunes[want].loops; g.gain.value = 0; g.gain.setTargetAtTime(want === 'race' ? 0.74 : 0.64, ctx.currentTime, want === 'race' ? 0.4 : 1.6); s2.connect(g).connect(song); s2.start(); playing = { name: want, s: s2, g }; }
  }
  for (const k of ['pointerup', 'keydown', 'touchend']) addEventListener(k, () => { if (!prefs.on) return; start(); if (ctx?.state === 'suspended' && !document.hidden) ctx.resume(); }, { passive: true }); document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (prefs.on) ctx.resume(); });
  return {
    prefs, get ctx() { return ctx; }, get ready() { return ready; }, start, get voices() { return { hero: hero && { k: hero.k, turns: Math.round(hero.r) }, traffic: V.map((q) => [q.k, Math.round(q.d), Math.round(q.r)]), music: playing?.name || null, tunes: Object.keys(tunes), state: ctx?.state }; }, get out() { return out; },
    update(s, dt) { t += dt; if (!ready || !prefs.on || ctx.state !== 'running') return; traffic(s, dt); own(s, dt); steps(s); air(s, dt); music(s); },
    set(p) { Object.assign(prefs, p); if (!ctx) { if (prefs.on) start(); return; } out.gain.setTargetAtTime(prefs.on ? 0.9 : 0, ctx.currentTime, 0.12); song.gain.setTargetAtTime(prefs.music ? 1 : 0, ctx.currentTime, 0.3); if (prefs.on) ctx.resume(); else setTimeout(() => !prefs.on && ctx.suspend(), 700); },
    releaseHorn,
    horn(kind) {
      if (!prefs.on || !ready) return;
      if (kind === 'bus' && hero?.k === 'bus' && B.busHorn) {
        if (hero.horn) return;
        hero.horn = loop('busHorn', fx, hero.inside ? 3600 : 8000, false, 0);
        hero.horn.set(hero.inside ? 0.43 : 0.56, 0.003);
        return;
      }
      once('horn-' + ({ car: 'car', ace: 'car', bus: 'bus', truck: 'bus', bike: 'scooter', scooter: 'scooter' }[kind] || 'auto'), { v: 0.6, rate: kind === 'truck' ? 1.12 : 1 });
    },
    chime(n) { once('chime-' + n, { v: 0.6 }); }, /** One short sound by name (make.js). */ play(name, q) { if (ready && prefs.on) once(name, q); },
  };
}
