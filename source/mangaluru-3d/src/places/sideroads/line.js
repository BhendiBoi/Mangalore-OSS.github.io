// What the roads that join NH 66 in Surathkal have in common: a measure of their own, and how marks, vehicles, boards and land are laid along them.
// s = metres along the road from NH 66 outwards, t = metres to the right of its middle as one goes outwards. The line itself stands in street.js of each road, in metres of the scene.
/** pts: corners of the road [e, n]. Gives place(s, t) -> [e, n] and compass(s) -> degrees. */
export function measure(pts) {
  const parts = pts.slice(1).map((q, i) => { const p = pts[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, l, u: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] }; }); parts.reduce((s, q) => (q.from = s, s + q.l), 0);
  const part = (s) => parts.find((q) => s <= q.from + q.l) || parts.at(-1), length = parts.reduce((s, q) => s + q.l, 0);
  return { length, place: (s, t) => { const { p, u, from } = part(s), d = s - from; return [p[0] + u[0] * d + u[1] * t, p[1] + u[1] * d - u[0] * t]; }, compass: (s) => { const { u } = part(s); return (Math.atan2(u[0], u[1]) * 180 / Math.PI + 360) % 360; } };
}
/** Marks of a place along NH 66 that lay over the whole stub of a side road end where the road itself begins. ways: [{ line, from }] of the side roads; from: metres at which each begins. */
export const upTo = (marks, ways) => ways.reduce((L, { line, from }) => {
  const { place, compass, length } = measure(line), [e0, n0] = place(from, 0), h = compass(from) * Math.PI / 180, past = ([e, n]) => (e - e0) * Math.sin(h) + (n - n0) * Math.cos(h), P = []; for (let s = from + 3; s < length; s += 3) for (const t of [-1.5, 0, 1.5]) P.push(place(s, t));
  const within = (p, [e, n]) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > n) !== (p[j][1] > n) && e < (p[j][0] - p[i][0]) * (n - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  return L.flatMap((m) => { if (m.k !== 'patch' || !P.some((q) => within(m.pts, q))) return [m];
    const pts = m.pts.flatMap((a, i) => { const b = m.pts[(i + 1) % m.pts.length], x = past(a), y = past(b), o = x <= 0 ? [a] : []; if ((x <= 0) !== (y <= 0)) { const u = x / (x - y); o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } return o; });
    return pts.length > 2 ? [{ ...m, pts }] : []; });
}, marks);
const round = ([e, n]) => [+e.toFixed(2), +n.toFixed(2)];
/** Things of a street, written in s and t, put on top of what place.json says.
 * behind: height of the land away from the road, that of NH 66 at its mouth. beyond: half the width of that land.
 * marks: [kind, [[s, t] ...], more].
 * vehicles: [kind, s, t, turn, colour]; turn 0 looks outwards. boards: [s0, t0, s1, t1, y, h, words, ground, letters, second words], left to right as one reads it.
 * hoardings: [s0, t0, s1, t1, lower edge, height, art]. signs: { building: [{ x, y, w, h, t, bg, fg }] } on the front of that house. tufts: [s0, s1, t0, t1, how many]. */
export function dress(p, { line, behind, flat = 34, beyond = 130, seed, marks = [], vehicles = [], boards = [], hoardings = [], signs = {}, tufts = [] }) {
  const { place, compass, length } = measure(line), own = new RegExp(`^${p.id}-\\d+$`), roads = p.roads.filter((R) => own.test(R.id));
  for (const R of p.roads) { R.holds = true; if (R.median) R.median.worn = true; } for (const R of roads) Object.assign(R, { flatL: flat, flatR: flat, blend: 30 });
  for (const b of p.buildings) if (signs[b.id]) b.signs = signs[b.id].map((s) => ({ unlit: true, bg2: s.bg, ...s }));
  const rnd = ((q) => () => ((q = Math.imul(q ^ (q >>> 15), 2246822519) + 0x6d2b79f5 | 0) >>> 0) / 4294967296)(seed), T = tufts.flatMap(([a, b, l, r, n]) => Array.from({ length: n }, () => { const [e, q] = round(place(a + (b - a) * rnd(), l + (r - l) * rnd())); return { e, n: q, s: +(0.2 + rnd() * 0.35).toFixed(2) }; }));
  /* The survey of heights ends 800 m from the middle of the city (see ../honnakatte/street.js). The places along NH 66 carry the land up to 240 m from it; one wide pad goes on from there, level with them; roads that hold their ground (src/terrain.js) lift or sink it beside them. */
  const pads = [{ p: [[190, -beyond], [190, beyond], [length + 260, beyond], [length + 260, -beyond]].map(([u, t]) => place(u, t)), h: behind }];
  return Object.assign(p, {
    seed, pads, tufts: T,
    marks: marks.map(([k, pts, o = {}]) => ({ k, pts: pts.map(([s, t]) => place(s, t)), ...o })),
    standing: vehicles.map(([k, s, t, turn, color]) => [k, ...round(place(s, t)), Math.round((compass(s) + turn + 720) % 360), ...(color ? [{ color }] : [])]),
    boards: boards.map(([s0, t0, s1, t1, y, h, word, bg, fg, word2]) => ({ a: round(place(s0, t0)), b: round(place(s1, t1)), y, h, art: 'word', word, bg, bg2: bg, fg, unlit: true, ...(word2 ? { word2 } : {}) })),
    hoardings: hoardings.map(([s0, t0, s1, t1, h0, h, art]) => ({ a: round(place(s0, t0)), b: round(place(s1, t1)), h0, h, art })),
  });
}
