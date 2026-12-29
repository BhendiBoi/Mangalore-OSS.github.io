// Where an open street goes on past its last barricades: PLACEHOLDERS, ESTIMATED through and through, except for their course, which follows the map (src/data/city.json, moved to where our own line ends; good to about 10 m).
// They are there so that nobody looks out on bare land and the traffic drives away on a road and out of sight round a bend, not over nothing. In no list of roads, houses, lamps or trees, so in no count and no data set: the place carries them as `side`, which only the ground (src/route/roads.js), the far town and the drawing (goeson.far.js) read.
// To put the real street in: build it as a place of its own and take its line out here. For computers.
import { LEAN } from '../lean.js';

const BASE = { surface: 'concrete', slab: true, grey: 0.42, verge: 0.6, flatL: 10, flatR: 10, blend: 40, foot: {}, basis: 'estimated', placeholder: true, goesOn: true };
export const GOES = {
  // Bejai Kavoor Road north of Kapikad towards Kuntikana, dead straight for 370 m; there the map turns it to the north-east. divider: half its width
  kapikadnorth: { id: 'on-kapikad', name: 'Bejai Kavoor Road, going on', pts: [[-354, 2105.5, 1.9], [-350.2, 2126, 1.9], [-346.5, 2160, 1.7], [-345, 2220, 1.3], [-344, 2300, 1], [-341.5, 2380, 0.8], [-334, 2440, 0.6], [-321, 2474, 0.5], [-295, 2498, 0.4], [-240, 2536, 0], [-150, 2597, -0.8]], left: 8, right: 7, divider: 0.7, walls: [2.4, 2.4], ...BASE },
  // George Fernandes Road past the junction by the unfinished house, on towards Bejai church. Its divider goes on after the junction; the heights are only eased towards the church
  georgefernandes: { id: 'on-georgefernandes', name: 'George Fernandes Road, going on', pts: [[-216, 1101.7, -10.1], [-198, 1100, -10.7], [-160, 1098.4, -11.4], [-100, 1098, -11.8], [-60, 1096.6, -11.6], [-20, 1093, -11], [20, 1085.6, -10], [60, 1077, -8.4], [110, 1066, -6]], left: 6.8, right: 7.6, divider: 0.3, walls: [2.4, 3], wallsFrom: [14, 5] /* clear of the shop and the transformer at the corner */, ...BASE },
  // Railway Station Road going on to Mangaluru Central; the map bends it to the north after 80 m
  stationroad: { id: 'on-station', name: 'Railway Station Road, going on', pts: [[-332.7, -1331.8, -1.18], [-318, -1337.4, -1.25], [-300, -1341.4, -1.3], [-281, -1341.6, -1.3], [-264, -1336.4, -1.2], [-250, -1325, -1.1], [-236, -1306, -0.8], [-215, -1277, 0], [-206, -1255, 0.8], [-206, -1215, 2]], left: 4.5, right: 4.5, walls: [1.4, 2.6], ...BASE },
};
/** The place with the road that goes on from it. */
export const goesOn = (p) => (LEAN.on || !GOES[p.id] ? p : { ...p, side: [...(p.side || []), GOES[p.id]] });
/** The line d metres to the left of the road as it is written (minus: to the right), from metre `from` on; for the lanes of the traffic. */
export function beside(id, d, back = false, from = 6) {
  const P = GOES[id].pts, o = []; let s = 0; P.forEach((q, i) => { if (i) s += Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]); if (s < from) return; const a = P[i - 1] || q, b = P[i + 1] || q, L = Math.hypot(b[0] - a[0], b[1] - a[1]); o.push([+(q[0] - (b[1] - a[1]) / L * d).toFixed(1), +(q[1] + (b[0] - a[0]) / L * d).toFixed(1)]); }); return back ? o.reverse() : o;
}
