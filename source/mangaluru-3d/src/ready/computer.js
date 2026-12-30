// What a computer would have to work out first, worked out beforehand: the traffic (scripts/ready-traffic.mjs) the lines people walk on (scripts/ready-people.mjs), and the far town with what fills the squares (scripts/ready-town.mjs).
// The development server never uses these files, so whoever changes a street sees the change at once. A published page asks whether they belong to its
// streets, and works everything out by itself if they do not.
import { roads, RAISED } from '../route/roads.js';
import { OPEN } from '../route/fence.js';
import { BUILDINGS } from '../places/index.js';
import { unpack } from './binary.js';
import { restoreTraffic } from './traffic.js';
import { readTown } from './streets.js';
import { restorePeople } from './people.js';

const FILES = { traffic: new URL('./computer/traffic.bin', import.meta.url), people: new URL('./computer/people.bin', import.meta.url), town: new URL('./computer/town.bin', import.meta.url) }, pending = new Map();
/** A few letters that change with every road, opening and house. */
export function streetsKey() {
  let h = 2166136261; const add = (v) => { const s = String(v); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); };
  for (const R of [...roads, ...RAISED]) add(`${R.id}|${R.length.toFixed(2)}|${R.left}|${R.right}|${R.line[0].map((v) => (+v).toFixed(1))}`);
  for (const o of OPEN) add(`${o.id}|${o.from}|${o.to}|${o.shut}`); for (const b of BUILDINGS) add(`${b.id}|${b.p[0].map((v) => (+v).toFixed(1))}`); return (h >>> 0).toString(36);
}
const on = () => !!import.meta.env?.PROD && typeof DecompressionStream === 'function';
/** Begins to fetch. Call early: the line is idle while the first streets are being built. */
export function ask(name) {
  if (!on()) return Promise.resolve(null);
  if (!pending.has(name)) pending.set(name, (async () => { try { const r = await fetch(FILES[name], { signal: AbortSignal.timeout(20000) }); return r.ok ? await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : null; } catch { return null; } })());
  return pending.get(name);
}
async function take(name, make) { const bytes = await ask(name); pending.delete(name); if (!bytes) return null; try { return unpack(bytes).data.key === streetsKey() ? make(bytes) : (console.warn(`${name}: made for other streets, worked out anew`), null); } catch (e) { console.warn(`${name}: ${e.message}, worked out anew`); return null; } }
export const readyTraffic = () => take('traffic', restoreTraffic);
/** Blocks and guessed trees of the far town, and what is counted for the squares: {blocks, trees, seed, squares}. */
export const readyTown = () => take('town', (bytes) => ({ ...readTown(bytes), squares: unpack(bytes).data.squares }));
export const readyPeople = () => take('people', restorePeople);
