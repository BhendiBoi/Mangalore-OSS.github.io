// Lamplight for open streets that no other light map reaches. Each part of the city has a light map of its own (src/main.js, mgroad.light.js, hampan.light.js, statebank.*.light.js); a street in a gap between them lay dark under burning lamps, as Car Street Cross Road did.
// Nobody has to enter a street here: every open road is asked whether the map that shines there also reaches it, and what is left over gets a map of its own, neighbours together. Made the first time somebody is there after dark. For computers.
import { LampMap, SHINING } from '../lampmap.js';
import { LAMPLIGHT, AIR } from '../reveal.js';
import { OPEN } from '../route/fence.js';
import { road } from '../route/roads.js';
import { areaAt } from './mgroad.light.js';

const MAIN = [-590, 420, -680, 210], HAMPAN = [-660, -40, -1290, -420], MARKET = [-960, -430, -1680, -880], MAIDAN = [-1000, -380, -2230, -950], WIDE = 100, STEP = 35, CELL = 1.5;
const inside = (B, e, n, m) => e > B[0] + m && e < B[1] - m && n > B[2] + m && n < B[3] - m;
const within = (B) => (b) => b.p.some((p) => inside(B, p[0], p[1], 0));
/** Does the light map that shines where somebody stands at this point also hold the point? The conditions are those of the files named above. */
export function reached(e, n) {
  if (e < MAIDAN[1] - 40 && n < (e < -585 ? -1351 : -1130)) return inside(MAIDAN, e, n, 12);
  if (n < -900 && e < -585) return inside(MARKET, e, n, 12);
  if (n < -560 && n > HAMPAN[2] - 60 && e > HAMPAN[0] - 60 && e < HAMPAN[1] + 40) return inside(HAMPAN, e, n, 12);
  const A = areaAt(e, n); return inside(A ? A.box : MAIN, e, n, 12);
}
/** What no map reaches, as boxes [e0, e1, n0, n1] round the points themselves. */
export const GAPS = []; for (const o of OPEN) {
  const R = road(o.id), D = []; if (!R) continue; for (let q = o.from || 0, z = Math.min(R.length, o.to ?? R.length); ; q = Math.min(z, q + 8)) { const [e, n] = R.at(q); if (!reached(e, n)) D.push([e, n]); if (q >= z) break; }
  if (D.length < 3) continue; /* the last metres of a side road */ const e = D.map((q) => q[0]), n = D.map((q) => q[1]), B = [Math.min(...e), Math.max(...e), Math.min(...n), Math.max(...n)], near = GAPS.find((q) => B[0] - WIDE < q[1] && B[1] + WIDE > q[0] && B[2] - WIDE < q[3] && B[3] + WIDE > q[2]);
  if (near) for (const k of [0, 1, 2, 3]) near[k] = Math[k % 2 ? 'max' : 'min'](near[k], B[k]); else GAPS.push(B);
}
/** o: {heads(): every lamp, camera, bg, ground, walls, roofs: the bridges, as in lampmap.js}. before() goes ahead of all other light maps and gives back what they had shown, after() behind them: so none of them notices that this one lay on top. */
export function gapLight({ heads, camera, bg, ground, walls, roofs = [] }) {
  const maps = GAPS.map((b) => ({ b, box: [b[0] - WIDE, b[1] + WIDE, b[2] - WIDE, b[3] + WIDE], map: null, ready: false, seen: -1, busy: false })), theirs = { tex: null, box: LAMPLIGHT.box.value.clone() }; let on = null, wait = 0;
  const keep = () => { theirs.tex = LAMPLIGHT.map.value; theirs.box.copy(LAMPLIGHT.box.value); }, back = () => { LAMPLIGHT.map.value = theirs.tex; LAMPLIGHT.box.value.copy(theirs.box); };
  const here = (a, m) => { const e = camera.position.x, n = -camera.position.z; return inside(a.b, e, n, -STEP + m); };
  return {
    before() { if (on) back(); },
    after() {
      if (wait-- <= 0) {
        wait = 20; const a = maps.find((q) => here(q, q === on ? -8 : 0));
        if (a && !a.map && AIR.night.value > 0.02) { keep(); const B = a.box; a.map = new LampMap({ box: B, ground, walls: walls.filter(within(B)), roofs: roofs.filter(within(B)), cell: CELL }); back(); }
        const k = SHINING.length * 1000 + heads().length; if (a?.map && k !== a.seen && !a.busy) { a.seen = k; a.busy = true; bg[a.ready ? 'add' : 'first']('lamplight gap', a.map.add(heads()), { /* the first time before everything else that waits, or the road stays black until the last house far away stands */ end: () => { a.busy = false; a.ready = true; } }); }
        on = a?.ready ? a : null; // only once its lamps are in it
      }
      if (on) { keep(); const m = on.map; LAMPLIGHT.map.value = m.tex; LAMPLIGHT.box.value.set(m.e0, -m.n1, 1 / (m.W * m.cell), 1 / (m.H * m.cell)); }
    },
  };
}
