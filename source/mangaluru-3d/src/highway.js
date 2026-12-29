// Traffic on NH 66 between the southern foot of Kuntikan flyover and Surathkal, both ways, over the flyovers and bridges. Computers only: the highway is closed on phones.
// The city has some 700 vehicles, and out here none of them is near. So the highway borrows a few dozen of them while somebody is there, and gives them back afterwards: nothing more to load, to draw or to remember, and the streets of the city keep their traffic as it was.
// The two ways are 12 km long, but only the piece round the viewer is driven on: whoever leaves it at one end comes in again at the other or behind, out of sight.
// Numbers: how many, how fast and which kinds are estimated by eye from the Street View pictures the places were built from; nobody counted.
import { Path, corners } from './traffic.js';
import { road } from './route/roads.js';
import { DECKS } from './route/decks.js';
import { groundHeight } from './terrain.js';

const run = (id, a, b) => { const o = []; for (let i = a; a < b ? i <= b : i >= b; i += a < b ? 1 : -1) o.push(`${id}-${i}`); return o; };
/** [pieces, along their line (1) or against it (-1), metres left of the middle as the driver sees it]; a string alone is a flyover or bridge. */
const OUT = 4.7, IN = 4.7;
const HILL = ['kuntikanfly3-1', 'kuntikanfly5-1', 'kuntikanfly6-1', 'nhkottara1-1', 'nhkottara2-1', 'nhkottara3-1', 'nhkottara4-1', 'nhkottara5-1']; // from the northern foot of Kuntikan flyover to Kottara
const NORTH = [[['kuntikanfly2-2', 'kuntikanfly2-1'], -1, OUT], 'NH 66, Kuntikan flyover, towards the north', [HILL, 1, OUT], [['nhkottara5-approach'], 1, 0], 'NH 66, Kottara flyover, towards the north', [[...run('fourthmile', 4, 1), ...run('kulursouth', 4, 1)], -1, OUT], [[...run('kulur', 4, 1), 'kulurbridge-3'], -1, 0], 'NH 66, second bridge over the river, towards the north', [['kulurbridge-2', 'kulurbridge-1', 'panamburyard-5', 'panamburyard-4'], -1, 0],
  [[...run('panamburyard', 3, 1), ...run('panamburgate', 4, 1), ...run('panamburport', 4, 1), ...run('panambursouth', 4, 1), ...run('panambur', 4, 1), ...run('baikampadysouth', 4, 1), ...run('thokurbridge', 8, 5)], -1, OUT], [['thokurbridge-4'], -1, 6.6], 'NH 66, bridge over the railway, towards the north', [['thokurbridge-3', 'thokurbridge-2'], -1, 6.4],
  [['thokurbridge-1', ...run('baikampady', 4, 1), ...run('gokulanagar', 4, 1)], -1, OUT], [[...run('honnakattesouth', 6, 1), ...run('honnakatte', 1, 3), ...run('honnakattenorth', 1, 2), ...run('hosabettu', 1, 7), ...run('regentpark', 1, 6), ...run('iddya', 1, 6), ...run('surathkal', 1, 4)], 1, IN],
  [[...run('surathkal', 5, 7), ...run('surathkalnorth', 1, 7), 'subhashitanagar-1'], 1, 0], [run('subhashitanagar', 2, 5), 1, IN]];
const SOUTHWARD = [[run('subhashitanagar', 5, 2), -1, IN], 'NH 66, Surathkal flyover', [[...run('surathkal', 4, 1), ...run('iddya', 6, 1), ...run('regentpark', 6, 1), ...run('hosabettu', 7, 1), ...run('honnakattenorth', 2, 1), ...run('honnakatte', 3, 1), ...run('honnakattesouth', 1, 6)], -1, IN], [[...run('gokulanagar', 1, 4), ...run('baikampady', 1, 4), 'thokurbridge-1'], 1, OUT],
  [['thokurbridge-2', 'thokurbridge-3'], 1, 6.4], 'NH 66, bridge over the railway, towards the south', [['thokurbridge-4'], 1, 6.6], [[...run('thokurbridge', 5, 8), ...run('baikampadysouth', 1, 4), ...run('panambur', 1, 4), ...run('panambursouth', 1, 4), ...run('panamburport', 1, 4), ...run('panamburgate', 1, 4), ...run('panamburyard', 1, 3)], 1, OUT],
  [['panamburyard-south1', 'panamburyard-south2', 'kulurbridge-south1', 'kulurbridge-south2'], 1, 0], 'NH 66, old bridge over the river, towards the south', [['kulurbridge-south3', 'kulurbridge-south4'], 1, 0], 'NH 66, Kulur flyover, towards the south', [[...run('kulursouth', 1, 4), ...run('fourthmile', 1, 4)], 1, OUT], [run('kottara', 1, 3), 1, 0], [['nhkottara6-slabs', 'nhkottara5-slabs', 'nhkottara5-east'], -1, 0], [[...HILL].reverse(), -1, IN], 'NH 66, Kuntikan flyover, towards the south', [['kuntikanfly2-1', 'kuntikanfly2-2'], 1, OUT]];

/** The highway lies north of this line, and so does everything that stands beside it. From a little south of it one sees the flyover. */
export const FROM = 2300; const SEEN = 1900;
/** Metres a vehicle keeps from the outer edge, where people walk, and from the divider or parapet. */
const SHOULDER = 1.7, KEEP = 0.45, SEAM = 6, CUT = 14;
function* way(name, list, still) {
  const pts = [], R = [], decks = [], seam = () => { for (let L = CUT; L > 0 && pts.length > 2;) { const a = pts.at(-1), b = pts.at(-2); L -= Math.hypot(a[0] - b[0], a[1] - b[1]); pts.pop(); R.pop(); } }; // from one carriageway to the next in a long curve, as one drives
  for (const q of list) {
    if (typeof q === 'string') { if (pts.length) seam(); const D = DECKS.all.find((d) => d.name === q); decks.push(D); for (let s = SEAM; s <= D.length - SEAM + 0.01; s += (D.length - 2 * SEAM) / Math.round((D.length - 2 * SEAM) / 8)) { const p = D.road.at(s); pts.push([p[0], p[1]]); R.push([p[0], p[1], D.part(s).R.left - KEEP - 0.2, D.part(s).R.right - KEEP - 0.2]); } continue; }
    const [ids, dir, off] = q; if (pts.length) seam(); let skip = pts.length ? CUT : 0; for (const id of ids) { const o = road(id), n = Math.max(1, Math.round((o.length - 6) / 8)); for (let i = 0; i <= n; i++) { const k = 3 + (o.length - 6) * i / n; if (k < skip) continue; const s = dir > 0 ? k : o.length - k, p = o.at(s, -dir * off), [wl, wr] = o.widthAt(s), out = dir > 0 ? wl : wr, inner = dir > 0 ? wr : wl, m = (o.median || o.planted)?.w || 0; pts.push([p[0], p[1]]); R.push([p[0], p[1], Math.max(1.4, out - off - SHOULDER), off ? off - m / 2 - KEEP : Math.max(1.4, inner - SHOULDER)]); } skip -= o.length; }
  }
  yield; let soft = new Path(name, pts).p; for (let t = 0; t < 2; t++) { const M = 36, X = [[0, 0]]; for (const q of soft) X.push([X.at(-1)[0] + q[0], X.at(-1)[1] + q[1]]); soft = soft.map((_, i) => { const m = Math.min(M, i, soft.length - 1 - i), a = X[i - m], b = X[i + m + 1], c = 2 * m + 1; return [(b[0] - a[0]) / c, (b[1] - a[1]) / c]; }); } // nobody jerks the wheel where a bridge begins: the mean over 18 m each way, twice. The bends of the highway itself are so wide that they move by centimetres
  yield; const P = new Path(name, soft.filter((_, i) => i % 12 === 0)), N = Math.ceil(P.L / 2) + 1, l = new Float32Array(N), r = new Float32Array(N); let k = 0; yield;
  for (let i = 0; i < N; i++) { const [e, n] = P.at(Math.min(P.L, i * 2)), d = (j) => (R[j][0] - e) ** 2 + (R[j][1] - n) ** 2; while (k < R.length - 1 && d(k + 1) <= d(k)) k++; l[i] = Math.min(3.4, ...[-2, -1, 0, 1, 2].map((j) => (R[k + j] || R[k])[2])); r[i] = Math.min(3.4, ...[-2, -1, 0, 1, 2].map((j) => (R[k + j] || R[k])[3])); }
  // what stands on the road or beside it
  P.still = Array.from({ length: Math.ceil(P.L / 10) + 1 }, () => []); P.decks = decks; const up = (P.upAt = new Float32Array(N)); for (let i = 0; i < N; i++) { if (i % 400 === 0) yield; const [e, n] = P.at(Math.min(P.L, i * 2)); for (const D of decks) { const q = D.near(e, n); if (q) up[i] = Math.max(0, D.high(q.s, q.r, q.line) - groundHeight(e, n)); } }
  let seen = 0; for (const b of still) { if (b.n < FROM) continue; if (seen++ % 60 === 0) yield; const q = P.nearest(b.e, b.n); if (q.d > 12) continue; const j = Math.floor(q.s / 10); if (up[Math.round(q.s / 2)] > 2 && !b.up) continue; for (let i = j - 1; i <= j + 1; i++) P.still[i]?.push(b);
    if (q.d < 9) for (const [x, y] of corners(b)) { const c = P.nearest(x, y); if (c.s < 0.5 || c.s > P.L - 0.5 || c.d > 6) continue; const [e, n] = P.at(c.s), h = P.heading(c.s), A = (x - e) * Math.cos(h) - (y - n) * Math.sin(h) < 0 ? l : r; for (let i = Math.floor(c.s / 2) - 1; i <= Math.ceil(c.s / 2) + 1; i++) if (i >= 0 && i < N) A[i] = Math.min(A[i], Math.max(0, c.d - 0.3)); } }
  const ease = (A) => { for (let i = 1; i < N; i++) A[i] = Math.min(A[i], A[i - 1] + 0.12); for (let i = N - 2; i >= 0; i--) A[i] = Math.min(A[i], A[i + 1] + 0.12); return A; };
  P.roomL = ease(l); P.roomR = ease(r); P.edgeL = P.roomL.map((v) => v + 1); P.edgeR = P.roomR.map((v) => v + 0.3); P.sweepL = new Float32Array(N).fill(1.3); P.sweepR = new Float32Array(N).fill(1.3);
  P.holds = []; P.lights = []; P.stops = []; P.up = (s) => { const x = Math.max(0, Math.min(N - 1.001, s / 2)), i = Math.floor(x); return up[i] + (up[i + 1] - up[i]) * (x - i); };
  /** Height of the road under a point of a vehicle on this way. */
  P.floor = (e, n, land) => { for (const D of decks) { const q = D.near(e, n); if (q) return D.high(q.s, q.r, q.line); } return land(e, n); };
  return P;
}

/** Which kinds come, in this order: more lorries and buses than in the town. */
const KINDS = ['hatch', 'truck', 'bike', 'suv', 'bus', 'scooter', 'sedan', 'bike', 'auto', 'ace', 'hatch', 'bigsuv', 'bike', 'truck', 'suv', 'tall', 'scooter', 'bus', 'sedan', 'auto', 'hatch', 'bike', 'mpv'], HEAVY = new Set(['truck', 'ace', 'gas', 'ape', 'auto']);
const MANY = 48, NEAR = 700, FASTER = 1.65;

export class Highway {
  constructor(T) { this.T = T; this.on = false; this.lent = []; this.ways = this.job = null; }
  /** The two ways are worked out when somebody first comes here, a few milliseconds in every picture. */
  *build() { const W = []; for (const [k, L] of [['nhn', NORTH], ['nhs', SOUTHWARD]]) { const P = yield* way(k, L, this.T.still); P.window = this; W.push(P); } this.ways = W; }
  /** Called for every picture, dt in seconds. */
  update(dt) { const E = this.T.eye; if (!E || E.n < SEEN && !this.on) return; if (!this.ways) { this.job ||= this.build(); const t = performance.now(); while (performance.now() - t < 4 && !this.job.next().done); return; } if ((this.since = (this.since ?? 1) + dt) > 0.6) { this.since = 0; this.look(); } }
  /** Is the viewer out here? Then borrow vehicles, else give them back. */
  look() { const E = this.T.eye, out = E.n > SEEN && this.ways.some((P) => P.nearest(E.e, E.n).d < (this.on ? NEAR + 100 : NEAR)); if (out && !this.on) this.borrow(); else if (!out && this.on) this.giveBack(); }
  borrow() {
    this.on = true; const { T } = this, W = this.ways, free = T.cars.filter((c) => !c.hero && (c.away || c.out)), n = Math.min(free.length, Math.round(MANY * Math.max(0.25, Math.min(1.25, T.cars.length / 700)))), used = new Set();
    for (let i = 0; i < n; i++) {
      const kind = KINDS[(i >> 1) % KINDS.length], c = free.find((q) => !used.has(q) && (q.kind === kind || (kind === 'bus' && q.kind.startsWith('bus')))) || free.find((q) => !used.has(q)); used.add(c); const P = W[i % 2], two = c.two;
      c.town = { P: c.P, lane: c.lane, home: c.home, v0: c.v0 }; c.P = P; c.home = c.lane = two ? -0.95 : c.L > 5 || HEAVY.has(c.kind) ? -0.9 : i % 5 < 3 ? 0.85 : -0.85; c.v0 *= c.kind === 'auto' ? 1.45 : FASTER; c.away = c.out = true; c.stop = null; c.last = undefined; c.nb = null; c.fresh = true; this.lent.push(c);
    }
  }
  giveBack() { this.on = false; for (const c of this.lent) { const q = c.town; Object.assign(c, { P: q.P, lane: q.lane, home: q.home, v0: q.v0, town: null, fresh: false, away: true, out: true, nb: null, v: 0, slant: 0, steer: 0 }); c.s = c.L + ((c.id * 97.3 + this.T.t * 31) % (c.P.L - 2 * c.L)); [c.e, c.n] = c.P.at(c.s); } this.lent = []; }
  /** Where the viewer is along a way, looked up once a step: {s, d}. */
  eye(P) { const { T } = this; if (P.seenAt !== T.no) { P.seenAt = T.no; P.seen = P.nearest(T.eye.e, T.eye.n); } return P.seen; }
  /** Somebody who is out of the picture comes in again: in front if he fell behind, behind if he drove off, anywhere at the start. */
  roam(c, dt, jump) {
    const { T } = this, P = c.P, { s: S, d } = this.eye(P), R = T.reach - 4; if (d > R) return; const half = Math.sqrt(R * R - d * d), any = jump || c.fresh; c.turn = (c.turn || 0) + 1;
    for (let k = 0; k < (any ? 10 : 1); k++) {
      const x = ((c.id * 0.618 + c.turn * 0.377 + k * 0.271) % 1) * 2 - 1, ahead = c.turn % 12 < 9 ? c.s < S : c.s >= S; let s = any ? S + x * half : ahead ? S + half - (c.turn % 5) * 3 : S - half + (c.turn % 5) * 3;
      if (s < c.L || s > P.L - c.L) { if (any) continue; s = c.L; const [e, n] = P.at(s); if ((e - T.eye.e) ** 2 + (n - T.eye.n) ** 2 < 130 ** 2) return; }
      const keep = c.s; c.s = s; c.slant = c.steer = 0; c.off = T.aim(c, s); T.pose(c); if (T.blocked(c, c.box, any ? 5 : 11, T.cars)) { c.s = keep; continue; }
      Object.assign(c, { away: false, out: false, fresh: false, nb: null, held: 0, idle: 0, creep: 0, back: 0, a: 0 }); T.nbt = 0; c.v = Math.min(c.v0 * 0.9, Math.sqrt(3 * Math.max(0, T.ahead(c).gap - 1.5))); return;
    }
  }
}
