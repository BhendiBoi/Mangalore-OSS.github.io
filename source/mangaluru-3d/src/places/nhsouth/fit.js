import { word as board } from '../../route/parts.js';

/** Where a text is cut into two lines: at two spaces if there are any, otherwise where the lines are as equal as possible; null if it is one word or a list with wide gaps. */
const cut = (t) => { const gaps = [...t.matchAll(/ +/g)].map((m) => [m.index, m[0].length]), wide = gaps.filter((g) => g[1] > 1); if (!gaps.length || wide.length > 1 || wide[0]?.[1] > 2) return null; const at = wide[0] || gaps.sort((a, b) => Math.abs(t.length / 2 - a[0]) - Math.abs(t.length / 2 - b[0]))[0]; return at[0] > 0 ? [t.slice(0, at[0]), t.slice(at[0] + at[1]), at[1] > 1] : null; };
/** A board, the same as word in parts.js. Long words that would come out small on one line stand on two. */
export const word = (S, k, x, y, z, w, h, t, o = {}) => {
  const two = o.word2 || typeof t !== 'string' ? null : cut(t), size = (n, q, r) => Math.min(h * q, w * r / (n * 0.66)), long = two && t.length > 14;
  if (long && (two[2] || Math.min(size(two[0].length, 0.43, 0.94), size(two[1].length, 0.35, 0.94)) > 1.2 * size(t.length, 0.86, 0.97))) board(S, k, x, y, z, w, h, two[0], { ...o, word2: two[1], split: two[2] ? 0.6 : 0.53 });
  else board(S, k, x, y, z, w, h, t, o);
};
