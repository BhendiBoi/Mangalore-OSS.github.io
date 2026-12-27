// The lanes of Railway Station Road for src/traffic.js: from Maidan Road, which runs one way to the south, left into it and down to the station, and back up and left again into Maidan Road. Nobody has to cross anybody.
// Seen: traffic both ways, close together (Street View, May 2025, from (-494.2, -1270.2) heading 288 and (-454.4, -1282.3) heading 290: eight vehicles on 80 m). Estimated: how many, where they come from and where they go on Maidan Road, and everything past the barricades (goeson.js), where they come and go out of sight round the bend.
import { by } from './statebank.maidan.data.js';
import { beside } from './goeson.js';

const DOWN = ['stationroad-1', 'stationroad-2', 'stationroad-3', 'stationroad-4', 'stationroad-5'], OFF = { 'stationroad-1': 2.5, 'stationroad-2': 2.4, 'stationroad-3': 2, 'stationroad-4': 2, 'stationroad-5': 2.1 };
/** lane, turn: of src/traffic.js; loop: the way round the ground (sbloop), south: the way that leaves Hamilton Circle to the south (sbdown). */
export function ways({ lane, turn, loop, south }) {
  const cut = (L, n) => L.findIndex(([e, y]) => y < n && e < -520 && e > -600), a = cut(loop, -1230), b = cut(south, -1289);
  return {
    srout: [...turn([...loop.slice(0, a), by(-1233, -2).slice(0, 2), by(-1243, -2.4).slice(0, 2)], lane('sb-station', 2.5, false, 25, 1)), ...DOWN.flatMap((id, i) => lane(id, OFF[id], false, i ? 1 : 2, 1)), ...beside('stationroad', 2.1, false, 4)],
    srin: [...turn([...beside('stationroad', -2.1, true, 4), ...[...DOWN].reverse().flatMap((id, i) => lane(id, OFF[id], true, 1, i === 4 ? 2 : 1)), ...lane('sb-station', 2.5, true, 1, 25)], [by(-1281, -3.4).slice(0, 2), by(-1289, -2.6).slice(0, 2), by(-1298, -1.4).slice(0, 2)]), ...south.slice(b).filter(([, n]) => n < -1306 || n > -1200)],
  };
}
/** As SHARE in statebank.stand.traffic.js. */
export const SHARE = { srout: ['small', 26], srin: ['small', 26] };
/** Those who drive down Maidan Road past the mouth. */
const PAST = ['sbloop', 'sbdown', 'sbbus2', 'sbbus3'];
/** `with` is filled up in src/traffic.js with those who come from Hampankatta. */
export const YIELD = [{ P: 'srin', with: PAST, at: by(-1284, -2).slice(0, 2), r: 13, merge: PAST }];
export const FORK = [[-535, -1238], ['srout'], PAST];
