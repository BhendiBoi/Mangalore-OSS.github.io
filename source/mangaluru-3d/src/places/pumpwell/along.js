// Laying a place out along a road: s = metres along a line of points [e, n], r = metres to the left of it. Shared by the places at Pumpwell.
export function alongside(A) {
  const S = [0]; for (let i = 1; i < A.length; i++) S.push(S[i - 1] + Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]));
  const LENGTH = S.at(-1);
  const turn = A.map((_, i) => { const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  const on = (s) => { let i = 1; while (i < A.length - 1 && S[i] < s) i++; return [i, (s - S[i - 1]) / (S[i] - S[i - 1])]; };
  /** Direction of the line at s, evened out between its points: [to the east, to the north]. */
  const ahead = (s) => { const [i, t] = on(s), q = Math.max(0, Math.min(1, t)), v = [0, 1].map((k) => turn[i - 1][k] * (1 - q) + turn[i][k] * q), l = Math.hypot(...v); return [v[0] / l, v[1] / l]; };
  /** The point s along the line and r to the east of it. */
  const place = (s, r = 0) => { const [i, t] = on(s), [x, y] = ahead(s); return [A[i - 1][0] + (A[i][0] - A[i - 1][0]) * t - y * r, A[i - 1][1] + (A[i][1] - A[i - 1][1]) * t + x * r]; };
  /** The other way round: [s, r] of a point. */
  const near = (e, n) => { let b = [Infinity, 0, 0]; for (let i = 1; i < A.length; i++) { const p = A[i - 1], q = A[i], x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y), u = ((e - p[0]) * x + (n - p[1]) * y) / l, t = Math.max(i === 1 ? -200 : 0, Math.min(i === A.length - 1 ? 260 : l, u)), d = Math.hypot(p[0] + x * t / l - e, p[1] + y * t / l - n); if (d < b[0]) b = [d, S[i - 1] + t, (x * (n - p[1]) - y * (e - p[0])) / l]; } return [b[1], b[2]]; };
  return { LENGTH, ahead, place, near };
}
