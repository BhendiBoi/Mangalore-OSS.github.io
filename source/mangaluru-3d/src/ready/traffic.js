import { unpack } from './binary.js';
import { Traffic, Path, makePaths, knowWays, boxOf, MOST } from '../traffic.js';
import { SHELTER } from '../people/cross.js';

export function obstacles(parked) {
  return [...parked.map(p => ({ ...boxOf(p.e, p.n, p.h, p.L, p.W), of: p })), SHELTER];
}

// Keep object identity. A car in another driver's list of neighbours must
// be the very same object the simulation moves on the next tick.
export function restoreTraffic(bytes) {
  const { data: { parked, extra, lanes, state, active }, array } = unpack(bytes);
  // The computer's file (scripts/ready-traffic.mjs) carries the lines of the lanes too, the phone's leaves them out.
  const own = !!lanes[0]?.p, paths = own ? Object.fromEntries(lanes.map(l => [l.name, Object.create(Path.prototype)])) : makePaths(), boxes = obstacles(parked), still = boxes.concat(extra);
  if (state.all.length !== MOST || lanes.length !== Object.keys(paths).length) throw Error('different fleet');
  for (const lane of lanes) {
    const P = paths[lane.name];
    if (own) {
      const q = array(lane.p); lane.p = Array.from({ length: q.length / 2 }, (_, i) => [q[i * 2], q[i * 2 + 1]]);
      lane.limit = Array.from(array(lane.limit));
    } else if (P.L !== lane.L) throw Error('different path');
    for (const k of ['edgeL', 'edgeR', 'roomL', 'roomR', 'sweepL', 'sweepR']) lane[k] = array(lane[k]);
    lane.still = lane.still.map(row => row.map(i => still[i]));
    Object.assign(P, lane);
  }
  for (const c of state.all) {
    c.P = paths[c.path];
    if (c.nb) c.nb = c.nb.map(i => state.all[i]);
  }
  const far = v => v === 'Infinity' ? Infinity : v === '-Infinity' ? -Infinity : v; // JSON has no word for these
  for (const g of state.give) { g.P = paths[g.P]; g.stop = far(g.stop); g.end = far(g.end); g.spot = g.spot.map(far); }
  if (own) knowWays(paths);
  const T = Object.assign(Object.create(Traffic.prototype), state, { paths, still, cars: active.map(i => state.all[i]) });
  return { parked, boxes, T };
}
