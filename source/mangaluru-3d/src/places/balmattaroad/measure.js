// Pure numbers: no picture library in here, because the list of places reads it.
/** A line for the street's own measure: at(s, t) metres along it and to the right of it, run and way (compass). */
export function measure(MID) {
  const SUM = MID.reduce((o, p, i) => (o.push(i ? o[i - 1] + Math.hypot(p[0] - MID[i - 1][0], p[1] - MID[i - 1][1]) : 0), o), []);
  const at = (s, t = 0) => { const k = SUM.findIndex((x, j) => j && x >= s), i = k < 1 ? MID.length - 1 : k, [a, b] = [MID[i - 1], MID[i]], L = SUM[i] - SUM[i - 1], x = (b[0] - a[0]) / L, y = (b[1] - a[1]) / L, u = s - SUM[i - 1]; return [+(a[0] + x * u + y * t).toFixed(2), +(a[1] + y * u - x * t).toFixed(2)]; };
  const run = (s0, s1, t, step = 5) => { const r = [at(s0, t)]; for (let s = s0 + step; s < s1 - 1; s += step) r.push(at(s, t)); r.push(at(s1, t)); return r; };
  const way = (s) => { const a = at(Math.max(0, s - 1)), b = at(s + 1); return (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 360) % 360; };
  return { at, run, way }; }
