import { unpack } from './binary.js';
import { Traffic, makePaths, boxOf, MOST } from '../traffic.js';
import { SHELTER } from '../people/cross.js';

export function obstacles(parked) {
  return [...parked.map(p => ({ ...boxOf(p.e, p.n, p.h, p.L, p.W), of: p })), SHELTER];
}

// Keep object identity. A car in another driver's list of neighbours must
// be the very same object the simulation moves on the next tick.
export function restoreTraffic(bytes) {
  const { data: { parked, extra, lanes, state, active }, array } = unpack(bytes);
  const paths = makePaths(), boxes = obstacles(parked), still = boxes.concat(extra);
  if (state.all.length !== MOST || lanes.length !== Object.keys(paths).length) throw Error('different fleet');
  for (const lane of lanes) {
    const P = paths[lane.name];
    if (P.L !== lane.L) throw Error('different path');
    for (const k of ['edgeL', 'edgeR', 'roomL', 'roomR', 'sweepL', 'sweepR']) lane[k] = array(lane[k]);
    lane.still = lane.still.map(row => row.map(i => still[i]));
    Object.assign(P, lane);
  }
  for (const c of state.all) {
    c.P = paths[c.path];
    if (c.nb) c.nb = c.nb.map(i => state.all[i]);
  }
  for (const g of state.give) g.P = paths[g.P];
  const T = Object.assign(Object.create(Traffic.prototype), state, { paths, still, cars: active.map(i => state.all[i]) });
  return { parked, boxes, T };
}
