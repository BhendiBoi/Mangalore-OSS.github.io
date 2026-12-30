// What the places at Pumpwell share when they put marks, vehicles and boards beside a road that is laid out with along.js.
export function tools({ place, ahead }) {
  const L = (r, a, b, d = 12) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / d)); return Array.from({ length: n + 1 }, (_, i) => place(a + (b - a) * i / n, r)); };
  const compass = (s) => { const [x, y] = ahead(s); return (Math.atan2(x, y) * 180 / Math.PI + 360) % 360; };
  /** A vehicle: kind, s, r, turn against the way to the south, colour. */
  const car = ([k, s, r, turn, c]) => { const [e, n] = place(s, r); return [k, +e.toFixed(2), +n.toFixed(2), Math.round((compass(s) + turn + 720) % 360), typeof c === 'number' ? { i: c } : { color: c }]; };
  /** A board that looks at the road: from s0 to s1 at r, y over the ground, h high. */
  const board = ([s0, s1, r, y, h, word, bg, fg, word2]) => ({ a: place(r < 0 ? s1 : s0, r), b: place(r < 0 ? s0 : s1, r), y, h, art: 'word', word, bg, bg2: bg, fg, unlit: true, ...(word2 ? { word2 } : {}) });
  const line = (r, a, b, o = {}) => ['paint', L(r, a, b, 8), { w: 0.14, a: 0.7, ...o }];
  const dashes = (r, a, b) => { const M = []; for (let s = a; s < b - 3; s += 9) M.push(['paint', L(r, s, s + 3, 2), { w: 0.12, a: 0.6 }]); return M; };
  const silt = (r, a, b, w, c) => ['silt', L(r, a, b), { w, c }];
  const joints = (r0, r1, a, b, d = 4.6) => { const M = []; for (let s = a; s < b; s += d) M.push(['joint', [place(s, r0), place(s, r1)], { w: 0.035 }]); return M; };
  return { L, car, board, line, dashes, silt, joints };
}
/** A thin grey coat over roads of asphalt at the height of the ground: the shared picture of asphalt is the sandy one of KRR Road, here the pictures show grey. It lies under every other mark. */
const coat = (R) => { const side = (w) => R.pts.map((p, i) => { const a = R.pts[Math.max(0, i - 1)], b = R.pts[Math.min(R.pts.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return [p[0] - y / l * w, p[1] + x / l * w]; }); return { k: 'patch', pts: [...side(R.left), ...side(-R.right).reverse()], c: 'rgba(76,78,82,.46)' }; };
/** After put() of ../anegundi1/street.js: a grey coat on the asphalt, a transformer between two poles that are recorded as such, fences take the colour written in place.json, and trees of the kind "rain" get their wide flat crowns. The species is not settled, so place.json does not name it. */
export function finish(P) {
  P.marks.unshift(...P.roads.filter((R) => R.surface === 'asphalt' && !R.level).map(coat));
  const of = P.poles.filter((p) => /^Pole of a transformer/.test(p.map.note || '')); for (let i = 1; i < of.length; i += 2) (P.transformers ||= []).push({ a: [of[i - 1][0], of[i - 1][1]], b: [of[i][0], of[i][1]], H: 7.8, map: { ...of[i - 1].map, note: 'Transformer on a shelf between two poles' } });
  for (const w of P.walls) if (w.fence) w.fence = w.color || '#6b6a66';
  for (const t of P.trees) if (t.kind === 'rain') Object.assign(t, { plant: 'rain', W: t.map.height_m * 0.52, thick: 1, slim: 1, tone: 1 });
  return P;
}
