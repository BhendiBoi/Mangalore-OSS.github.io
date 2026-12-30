// Shared by the regular game and the streamed Court Road course.
export const clockText = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(1)}`; };

export class Race {
  /** best: {time, splits, trail: [[e, n, h], ...] every 0.25 s} or null */
  constructor(C, best = null) {
    this.C = C;
    this.best = best;
    // Cache the 75 m search window, retaining exact distances across respawns.
    this.samples = new Float64Array(128 * 3).fill(NaN);
    this.reset();
  }
  reset() { this.state = 'ready'; this.left = 3.6; this.t = 0; this.s = this.C.start.s; this.next = 1; this.splits = []; this.trail = []; this.kept = 0; this.off = 0; this.record = false; }
  /** Move on by dt with the vehicle at e, n, h. Returns what just happened: 'count', 'go', 'mark', 'finish' or ''. */
  update(dt, { e, n, h }) {
    if (this.state === 'ready') { const a = Math.ceil(this.left); this.left -= dt; if (this.left <= 0) { this.state = 'run'; return 'go'; } return Math.ceil(this.left) !== a && this.left < 3 ? 'count' : ''; }
    if (this.state !== 'run') return '';
    this.t += dt;
    const samples = this.samples;
    let best = 1e9, s = this.s;
    for (let x = Math.max(this.C.start.s - 20, this.s - 30); x < this.s + 45; x++) {
      const i = (Math.floor(x) & 127) * 3;
      if (samples[i] !== x) {
        const p = this.C.P.at(x);
        samples[i] = x;
        samples[i + 1] = p[0];
        samples[i + 2] = p[1];
      }
      const d = (samples[i + 1] - e) ** 2 + (samples[i + 2] - n) ** 2;
      if (d < best) { best = d; s = x; }
    }
    this.off = Math.sqrt(best); if (this.off < 16) this.s = s; if (this.t >= this.kept * 0.25) { this.kept++; this.trail.push([+e.toFixed(2), +n.toFixed(2), +h.toFixed(3)]); }
    const M = this.C.marks[this.next]; if (this.off < 16 && this.s >= M.s) { this.splits.push(this.t); this.next++; if (this.next >= this.C.marks.length) { this.state = 'done'; this.record = !this.best || this.t < this.best.time; if (this.record) this.best = { time: this.t, splits: this.splits, trail: this.trail }; return 'finish'; } return 'mark'; }
    return '';
  }
  /** Seconds ahead (below 0) or behind the best run at the last checkpoint passed. */
  get gap() { const i = this.splits.length - 1, b = this.best?.splits?.[i]; return i < 0 || b === undefined || this.record ? null : this.splits[i] - b; }
  get todo() { return this.C.marks[Math.min(this.next, this.C.marks.length - 1)]; }
  get far() { return Math.max(0, this.todo.s - this.s); }
  /** Where the best run was at this moment. */
  ghost() { const T = this.best?.trail; if (!T || this.state !== 'run' || this.record) return null; const f = this.t / 0.25, i = Math.floor(f), a = T[i], b = T[i + 1]; if (!a || !b) return null; const k = f - i; let d = b[2] - a[2]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return { e: a[0] + (b[0] - a[0]) * k, n: a[1] + (b[1] - a[1]) * k, h: a[2] + d * k }; }
}
