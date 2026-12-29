// Who added the street one is on. Their names stand beside the credit of the open map at the bottom of the screen, and glow when one comes into their part.
// The names and the places come from the files of the contributors in this folder (`areas`), so a new file is enough. Where nobody is named, only the credit of the map stays.
import { around, RAISED } from '../route/roads.js';

const BY = new Map(); for (const q of Object.values(import.meta.glob('./by-*.json', { eager: true, import: 'default' }))) for (const a of q.areas || []) BY.set(a, [...(BY.get(a) || []), q.name || q.github]);
const REACH = 25, BOX = RAISED.filter((R) => BY.has(R.place)).map((R) => { const e = R.line.map((p) => p[0]), n = R.line.map((p) => p[1]); return [R, Math.min(...e), Math.max(...e), Math.min(...n), Math.max(...n)]; });
/** The names for a point, in metres: of every street one stands on (two where they cross), otherwise of the nearest one within `reach`. */
export function by(e, n, reach = REACH) {
  const L = around(e, n).filter((q) => q.gap <= reach && !(q.over > reach)); for (const [R, a, b, c, d] of BOX) if (e > a - reach && e < b + reach && n > c - reach && n < d + reach) { const q = R.near(e, n), gap = q.d - (q.r > 0 ? R.right : R.left); if (gap <= reach) L.push({ R, gap }); }
  L.sort((a, b) => a.gap - b.gap); const on = L.filter((q) => q.gap <= 0.5); return [...new Set((on.length ? on : L.slice(0, 1)).flatMap((q) => BY.get(q.R.place) || []))];
}
/** Writes the names into an element, a few times a second. Only a change that lasts for two looks counts, so that nothing flickers where streets meet. */
export function signature(el) {
  let shown = '', next = '', wait = 0; return (e, n, dt, reach) => { wait -= dt; if (wait > 0) return; wait = 0.35; const L = by(e, n, reach), k = L.join('\n'), same = k === next; next = k; if (!same || k === shown) return; shown = k; el.classList.remove('glow'); el.textContent = ''; if (!L.length) return;
    el.append('Added to the 3D map by '); L.forEach((t, i) => { const b = document.createElement('b'); b.textContent = t; if (i) el.append(i === L.length - 1 ? ' and ' : ', '); el.append(b); }); void el.offsetWidth; el.classList.add('glow'); };
}
