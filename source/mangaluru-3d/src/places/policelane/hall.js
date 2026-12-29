// West at pl135r, pl150r, pl165r. All faces here look east.
// Roof depth, concealed ends, lettering too small to read and colours in shade are estimates.
import * as THREE from 'three';
import { word, slope, win } from '../../route/parts.js';
import { plate } from '../../route/shape.js';
import { rr, pick } from '../../surfaces.js';
import { start, spot, bars, bar, chalk, rust, iron, damp, wash, bloom, local } from './details.js';
import { RICH } from '../../lean.js';

const ivory = '#e5d1a6', edge = '#984433', gold = '#c99e4c';
function baluster(k, x) {
  const pts = [[.074, .66], [.079, .73], [.056, .78], [.043, .84], [.054, 1.16], [.076, 1.24], [.069, 1.29], [.085, 1.34]].map(p => new THREE.Vector2(...p));
  const g = new THREE.LatheGeometry(pts, 8); g.translate(x, 0, 0); k.add('plaster', g, ivory);
}
function hoop(k, x, y, z, w, h, color, r = .016) {
  bar(k, [[x, y, z], [x + w * .12, y + h * .53, z], [x + w / 2, y + h, z], [x + w * .88, y + h * .53, z], [x + w, y, z]], r, color);
}
function wall(k) {
  spot(k, 112.9, -4.93, true);
  for (const [x, w, open] of [[0, 1.42], [2.77, 4.71], [13.12, 5.02, true]]) {
    k.box('conc', x, -.28, -.16, w, .54, .32, '#857966');
    k.box('plaster', x, .26, -.12, w, open ? .42 : 1.08, .24, ivory);
    damp(k, x, .24, .165, w, -.24, '#857d59', 1.5);
    for (let q = .29; q < w-.27; q += .66) bloom(k,x+q,.127,.175,.61,rr(.12,.29),'#68613e','#978d6d');
    if (open) for (let j = x + .21; j < x + w - .2; j += .239) baluster(k, j);
    for (const j of [x, x + w - .22]) {
      k.box('plaster', j, -.17, -.18, .22, 1.75, .36, ivory);
      k.box('conc', j - .045, 1.58, -.21, .31, .092, .42, edge);
    }
    k.box('conc', x - .012, 1.34, -.17, w + .024, .142, .34, edge);
  }
  for (const [x, W, h] of [[1.42, 1.35, 1.2], [7.48, 5.64, 1.32]]) {
    const color = x > 2 ? '#dfded2' : '#587861';
    bars(k, x, .05, 0, W, h - .18, color, .148, .36);
    if (x > 2) for (let j = 0; j < 19; j++) hoop(k, x + j * W / 19, h - .24, .038, W / 19, .23, color);
    else for (let j = 0; j < 5; j++) hoop(k, x + .12 + .12 * j, .42, .07, 1.11 - .24 * j, .46, '#b6804c');
  }
  for (const [x, w] of [[0, 1.4], [2.78, 4.65]]) {
    for (let i = .19; i + .16 < w; i += .37) bloom(k, x + i, .316, .136, .39, rr(.12, .23), '#776449', '#ceb696');
    damp(k, x, 1.332, .121, w, .19, '#948166');
  }
  // The return has four taps, a low tiled trough and a blue instruction plate.
  local(k, 0, 0, 0, -Math.PI / 2, () => {
    k.box('plaster', -3.69, -.13, -.09, 3.69, 1.59, .18, ivory);
    k.box('conc', -3.7, 1.46, -.15, 3.75, .088, .3, edge);
    k.box('conc', -3.61, -.11, .076, 3.57, .41, .67, '#d7c6a9');
    for (let x = -3.54; x < -.25; x += .43) k.box('plaster', x, .3, .094, .42, .91, .017, '#e5dfce');
    for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) {
      k.box('conc', -3.6 + i * .221, -.05 + j * .172, .747, .219, .172, .018, pick(['#9b7955', '#b38f6f', '#b08b61', '#b79b74']));
    }
    for (const x of [-3.23, -2.54, -1.79, -1.09]) damp(k, x - .13, .94, .104, .28, .71, '#938264');
    bar(k, [[-3.54, .44, .22], [-.36, .44, .22]], .024, '#736751');
    for (const x of [-3.23, -2.54, -1.79, -1.09]) {
      bar(k, [[x, .97, .119], [x, .97, .29], [x, .89, .325]], .028, '#958b6d');
      bar(k, [[x - .067, 1.043, .236], [x + .067, 1.043, .236]], .02, '#9d8b63');
    }
    k.box('paint', -.74, .78, .138, .52, .57, .02, '#28519e');
    for (let j = 0; j < 7; j++) k.box('paint', -.68, .84 + j * .069, .159, rr(.24, .41), .016, .012, chalk);
  });
}
// The exposed wood at the platform in t33 is fluted. Broad pale ridges
// cross darker creases, then narrow and disappear into the two main forks.
function ridge(k, path, r0, r1, phase) {
  const curve = new THREE.CatmullRomCurve3(path.map(q => new THREE.Vector3(...q)));
  const steps = RICH.on ? 28 : 13, sides = r0 > .2 ? 11 : 7;
  const g = new THREE.TubeGeometry(curve, steps, 1, sides, false);
  const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
  const colors = [], base = new THREE.Color('#a59880'), grey = new THREE.Color('#786f5a');
  const length = curve.getLength();
  for (let i = 0; i < pos.count; i++) {
    const t = Math.floor(i/(sides+1))/steps, a = 2*Math.PI*(i%(sides+1))/sides;
    const flute = Math.sin(3*a + 4*t + phase) + .42*Math.cos(5*a - 11*t);
    const knot = Math.cos(13*t+phase) * Math.sin(2*a+phase) + .41*Math.sin(29*t+phase);
    const r = (r0+(r1-r0)*t) * (1 + .132*flute + .086*knot);
    const v = new THREE.Vector3().fromBufferAttribute(pos,i).addScaledVector(new THREE.Vector3().fromBufferAttribute(nor,i),r-1);
    pos.setXYZ(i,v.x,v.y,v.z); uv.setXY(i,t*length,a*r0);
    const patch = Math.cos(7*a + Math.sin(31*t + phase))*Math.sin(61*t + phase);
    const c = base.clone().lerp(grey,.5+.31*Math.sin(phase+t*8))
      .multiplyScalar(1.09+.21*flute+.15*knot+.42*patch);
    colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  g.computeVertexNormals(); k.add('conc',g);
}
function platform(k) {
  spot(k, 91.15, -11.01, true);
  for (let i = 0; i < 6; i++) {
    const W = 4.93 - i * .088;
    k.box('plaster', -W / 2, i * .239 - .04, -W / 2, W, .239, W, i % 2 ? '#efebe0' : '#a6392c');
  }
  k.box('conc', -2.31, 1.394, -2.31, 4.62, .119, 4.62, '#884539');
  k.box('conc', -2.19, 1.513, -2.19, 4.38, .009, 4.38, '#715e47');
  for (let i = 0; i < 6; i++) k.box('conc', -.81, -.06, 2.45 + i * .253, 1.62, 1.4 - i * .228, .28, i % 2 ? '#c17858' : '#a94332');
  k.box('paint', -1.86, .85, 2.493, .83, .47, .041, '#26488e');
  for (let j = 0; j < 5; j++) k.box('paint', -1.81, .907 + j * .081, 2.534, rr(.47, .72), .02, .014, chalk);
  // The ridges cluster on one side of the foot and mostly run upwards.
  // Some disappear under the bark, a few turn out along the low forks.
  for (let i = 0; i < 19; i++) {
    const a = i*2.4 + rr(-.23,.29), bend = rr(-.58,.51);
    const v = (s,h,f) => [Math.cos(a+f)*s, h, Math.sin(a+f)*s];
    ridge(k, [v(rr(.49,.71),1.46,-bend), v(.47,rr(1.73,2.1),-.29*bend), v(.48,2.47,bend),
      v(.5,rr(2.67,3.01),.68*bend), v(.46,3.38,-.16*bend), v(.34,3.69,-bend), v(.12,4.2,-bend)],
      rr(.045,.126),.037,a);
  }
  for (const [j,path] of [
    [[-.3,1.48,.5],[-.06,2.01,.54],[-.14,2.34,.59],[-.43,2.94,.39],[-.37,3.68,.46],[-.8,4.41,.48]],
    [[-.15,1.48,.48],[.03,1.99,.53],[.33,2.64,.42],[.14,2.9,.56],[.19,3.12,.62],[1.04,4.19,1.59]],
    [[.47,1.49,.47],[.33,2.34,.39],[.11,2.64,.53],[-.27,3.04,.63],[-.42,3.48,.73],[-.54,3.92,.88]],
    [[-.46,2.32,.29],[-.33,2.7,.54],[-.08,2.96,.6],[.51,3.33,.79],[.73,3.75,.95]],
    [[.32,2.61,.46],[-.11,3.02,.58],[-.45,3.72,.72],[-.89,4.54,.56],[-1.76,5.21,1.69]],
  ].entries()) ridge(k, path, .073, .021, j*1.72);
  // Distinct low forks in t33. North is positive x, towards the lane is
  // positive z. The two limbs over the path run out almost horizontally.
  const wood = ['#a1977c', '#a89f89', '#827664', '#8e816b'];
  const forks = [
    [[.06, 2.81, .05], [.36, 3.8, .38], [1.73, 4.68, .69], [3.78, 4.94, 1.12], [5.35, 5.29, 1.43], [7.6, 6.84, 1.76]],
    [[-.18, 2.79, 0], [-.36, 4.15, -.17], [-.16, 5.49, .08], [-.63, 7.59, -.35], [-.71, 10.02, -.59]],
    [[0, 3.26, .12], [-.78, 4.46, .48], [-1.76, 5.21, 1.69], [-2.32, 6.1, 2.26], [-4.33, 6.99, 2.81]],
    [[.1, 2.58, .36], [.68, 3.64, .75], [1.14, 4.32, 1.73], [2.41, 5.2, 3.48], [3.19, 5.65, 5.56], [4.52, 5.31, 7.08]],
    [[-.11, 3.11, -.23], [.63, 4.12, -.51], [1.05, 5.82, -.77], [2.09, 6.95, -2.04], [3.72, 8.67, -3.09]],
    [[-.32, 2.81, .4], [-.51, 3.46, .74], [-.28, 4.56, 1.08], [-.54, 6.16, 3.61], [-1.31, 7.58, 6.46]],
  ];
  forks.forEach((B, j) => {
    ridge(k, B, .245 + (j%2)*.061, .055, j*1.73);
    for (let i = 1; i < B.length - 1; i++) {
      const [x, y, z] = B[i], side = i % 2 ? .67 : -.67;
      const spread = rr(.69,1.66);
      k.tube('conc', [B[i], [x + side*.66, y + .52, z + .39], [x + side*spread, y + 1.13, z + .48],
        [x + side*spread*1.76, y + rr(1.54,2.23), z + rr(.62,1.22)]], .082, wood[i % 4], 6, .009);
    }
  });
  spot(k, 94.69, -7.04, true);
  k.box('conc', 0, -.19, -.126, 8.19, .63, .26, '#686454');
  for (let i = 0; i <= 8; i++) k.box('metal', i * 1.02, .35, -.037, .046, .91, .068, iron);
  for (const y of [.5, 1.21]) bar(k, [[0, y, .014], [8.19, y, .014]], .024, iron);
  for (let j = 0; j < 16; j++) {
    const x = .019 + .51 * j;
    hoop(k, x, 1.21, 0, .48, -.22, '#bcbba5'); hoop(k, x, .51, 0, .48, .24, '#bcbba5');
    bar(k, [[x + .24, .74, 0], [x + .24, .99, 0]], .011, '#bcbba5');
  }
  for (let j = 0; j < 4; j++) k.box('conc', 2.65, -.18, .12 + j * .26, 1.56, .65 - j * .122, .27, '#944932');
  // Mossy cheek wall between the platform and the side path, pl135r.
  k.box('algae', 8.018, -.27, -7.76, .23, 1.31, 8.27, '#78674e');
  k.box('conc', 7.999, 1.04, -7.79, .276, .074, 8.31, '#686a32');
  for (let x = .19; x < 8; x += .41) bloom(k, x, .279, .143, .393, .279, '#575238', '#887e66');
  for (let j = 0; j < 3; j++) k.box('algae', 8.25, -.18, -.82 + .28 * j, 1.33, .71 - .179 * j, .28, '#a98e74');
  for (let i = 0; i < 10; i++) k.box('conc', 8.3, -.13, -.82 - i * .84, 1.26, .64, .828, pick(['#918672', '#857661', '#968777']));
  // The cracked approach slabs in pl135r end at different offsets.
  for (let j = 0; j < 4; j++) {
    const split = j === 1 || j === 3, x = 8.29 + rr(-.052,.052), z = .17 + j*.73;
    const w = split ? rr(.56,.84) : 1.22;
    k.box('conc', x, -.14, z, w, rr(.18,.21), .68, '#837360', [.007,rr(-.033,.033),.009]);
    if (split) k.box('conc', x+w+.041,-.14,z+.035,1.2-w,.183,.66,'#746a57',[-.021,.067,-.02]);
  }
}
export function hall(k, S, b, h) {
  const [L, D] = start(k, b, h, 5176), C = '#e5cfab';
  k.box('plaster', 0, -.67, -D, L, 4.82, D, C); wash(k, 0, -.4, 0, L, 4.55, C, { foot: 0, mildew: .55, splash: .85, reach: 1.4, seed: 101 });
  for (const [x, w] of [[.45, 2.21], [3.04, 2.64], [6.11, 2.15], [12.73, 3.98]]) {
    k.box('dark', x, .98, 0, w, 2.14, .06, '#211f20');
    bars(k, x, .99, .115, w, 2.09, '#928a7a', .172, .38);
    const n = Math.round(w / .53);
    for (let i = 0; i < n; i++) hoop(k, x + w * i / n, 2.8, .186, w / n, .29, '#b5ada2');
    k.box('plaster', x - .075, .83, 0, w + .15, .14, .24, '#c6b692');
  }
  const m = 10.44;
  k.box('metal', m - 1.93, 0, 0, 3.86, 3.32, .089, '#3c3830');
  for (let j = 0; j < 36; j++) k.box('metal', m - 1.91, .083 * j, .086, 3.82, .026, .035, '#565047');
  // The large, readable part of the fabric sign. No conjectural smaller wording.
  word(S, k, m - 2.28, 2.52, .32, 4.56, .96, 'ಮಂಟಪ', { bg: '#633928', fg: '#e5b35b', unlit: true });
  for (const x of [m - 1.44, m, m + 1.44]) hoop(k, x - .65, 2.56, .38, 1.3, -.71, '#ba7527', .045);
  for (const x of [0, 2.79, 5.82, 8.33, 12.44, L - .59]) k.box('plaster', x, -.4, .061, .31, 4.52, .41, '#dac5a0');
  plate(k, 'plaster', [[0, 4.15], [L, 4.15], [L - 5.1, 5.53], [7.23, 4.24]], -.19, .09, ivory);
  k.box('dark', L - 6.19, 4.94, .09, 2.11, .37, .04, '#242221');
  for (const [x, y, X, Y] of [[-.35, 4.13, L - 5.1, 5.62], [L - 5.1, 5.62, L + .52, 4.05]]) {
    const w = Math.hypot(X - x, Y - y);
    k.box('sheet', (x + X - w) / 2, (y + Y) / 2, -D - .42, w, .12, D + 1.04, '#836a54', [0, 0, Math.atan2(Y - y, X - x)]);
  }
  slope(k, 'sheet', -1.34, L + .36, 3.5, 1.66, 4.18, .05, .092, '#947a60');
  // The shallow red fascia breaks into moss at the joints. The under-edge
  // is corrugated, with small gaps between successive sheets (pl150r).
  for (let x = -1.32; x < L+.27; x += 1.04) {
    const w = Math.min(1.034,L+.35-x);
    slope(k,'sheet',x,x+w,3.51,1.71,3.91,1.48,.055,pick(['#99695a','#916758','#a97762']));
    for (let j = .035; j < w; j += .13) {
      bar(k, [[x+j,3.51,1.72],[x+j,3.91,1.495]],.022,'#846050');
    }
  }
  // Patchy moss runs across the ridges of the sheet, especially over
  // the last window beside the tree. Follow the actual angle of that edge.
  const fascia = k.m;
  k.m = fascia.clone().multiply(new THREE.Matrix4().makeTranslation(0,3.51,1.753))
    .multiply(new THREE.Matrix4().makeRotationX(-Math.atan2(.23,.4)));
  for (let x = -.96; x < L; x += rr(.34,.87)) {
    const w = Math.min(rr(.42,1.37),2*Math.min(x+1.31,L+.28-x));
    bloom(k,x,rr(.18,.29),rr(.001,.008),w,rr(.17,.34),'#50512e','#90775a');
  }
  k.m = fascia;
  if (RICH.on) for (let x = -1.32; x < 5.3; x += .23) bar(k, [[x, 3.49, 1.69], [x, 4.1, .05]], .028, '#93826d');
  for (let x = -.19; x < L + .29; x += 2.53) {
    bar(k, [[x, 3.52, 1.57], [x, 3.52, .24], [x, 3.99, .22]], .046, '#97846c');
    if (x < 12.71) bar(k, [[x, -.2, 1.6], [x, 3.6, 1.56]], .045, '#ada589');
  }
  slope(k, 'sheet', -1.52, 5.37, 5.01, 2.48, 6.07, -6.73, .087, '#766f60');
  for (const x of [-.65, 4.84]) bar(k, [[x, -.24, .24], [x, 5.1, .24]], .069, '#d7ccb7');
  for (const y of [3.51, 5.04]) bar(k, [[-1.24, y, .12], [-1.24, y, 1.69], [5.26, y, 1.69]], .043, '#857664');
  // Shade under the higher sheet and two purlins on its underside.
  for (const z of [-2.9, -.23]) bar(k, [[-1.52, 5.01 + (2.48 - z) * .115, z], [5.37, 5.01 + (2.48 - z) * .115, z]], .082, '#655851');
  // North return beyond the platform, with the same tall barred openings.
  local(k, L, 0, 0, Math.PI / 2, () => {
    for (const x of [.87, 4.58]) {
      k.box('dark', x, .94, 0, 2.98, 1.99, .053, '#272522');
      bars(k, x, .94, .065, 2.98, 1.99, '#615749', .153, .31);
      k.box('conc', x - .13, 3.02, 0, 3.24, .12, .57, '#a08c6b');
    }
    k.box('conc', 0, 3.87, 0, D, .22, .31, '#ba9978');
  });
  wall(k); platform(k);
}
function pot(k, x, y, z, scale) {
  const points = [[0, 0], [.21, 0], [.18, .06], [.235, .13], [.23, .25], [.16, .33], [.133, .4], [.18, .43], [.18, .46], [0, .46]];
  const g = new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r * scale, h * scale)), 16);
  g.translate(x, y, z); k.add('metal', g, gold);
}
function niche(k, x, y, z, size) {
  const r = .49 * size;
  k.box('dark', x - r, y, z, 2 * r, .57 * size, .04, '#59332a');
  const g = new THREE.CircleGeometry(r, 18, 0, Math.PI);
  g.translate(x, y + .56 * size, z + .04); k.add('dark', g, '#55362a');
  const points = Array.from({ length: 19 }, (_, j) => [x + r * Math.cos(j * Math.PI / 18), y + size * .56 + r * Math.sin(j * Math.PI / 18), z + .11]);
  bar(k, [[x + r, y, z + .11], ...points, [x - r, y, z + .11]], .083, edge);
  pot(k, x, y + .05, z + .135, 1.25 * size);
}
export function temple(k, S, b, h) {
  const [L, D] = start(k, b, h, 5177), C = '#f0d7aa', base = '#e1d5bc', m = 5.79;
  for (const [x, w] of [[0, m - 1.89], [m + 1.89, L - m - 1.89]]) {
    k.box('plaster', x, -.8, -D, w, 1.73, D + .24, base);
    k.box('plaster', x, .93, -D, w, 2.86, D, C); wash(k, x, .93, 0, w, 2.86, C, { foot: .5, mildew: .34, splash: .3, reach: 1, seed: x + 111 });
    k.box('paint', x, .87, .21, w, .15, .13, edge);
  }
  k.box('dark', m - 1.89, 0, -D, 3.78, 3.9, D - 2.6, '#2b211b');
  for (let i = 0; i < 5; i++) k.box('conc', m - 1.88, -.34, -.92 + i * .36, 3.76, 1.07 - i * .17, .36, '#a5866b');
  k.box('conc', m - 1.89, -.34, -2.6, 3.78, 1.07, 1.68, '#a5866b');
  for (const x of [.21, m - 2, m + 2, 13.8, L - .22]) {
    k.box('plaster', x - .135, .94, 0, .27, 2.78, .36, edge);
    for (const [y, w, H] of [[.94, .39, .19], [1.13, .33, .11], [3.23, .34, .15], [3.38, .45, .13], [3.51, .54, .14]]) k.box('plaster', x - w / 2, y, -.015, w, H, .49, '#923d2c');
  }
  // The two deep windows share a bay. A smaller window sits past the
  // red pilaster, below the step down in the cornice beside the taps.
  for (const [x, w, H] of [[1.14, 1.23, 1.41], [2.82, 1.23, 1.41], [8.98, 1.62, 1.61], [11.67, 1.62, 1.61], [15.46, 1.13, 1.24]]) {
    const bottom = x > 14 ? 1.71 : 1.65, top = bottom + H;
    win(k, x - w / 2, bottom, w, H, { frame: '#402e28', glass: '#626660', z: .07 });
    for (const s of [-1, 1]) {
      const t = x + s * (w / 2 + .082);
      k.box('plaster', t - .08, bottom - .1, .013, .16, H + .23, .26, '#deb979');
      for (const y of [bottom - .084, bottom, top - .19, top - .07, top + .05]) k.box('plaster', t - .121, y, .025, .242, .072, .3, ivory);
    }
    for (const y of [bottom - .18, bottom - .1, top + .12, top + .21]) k.box('plaster', x - w / 2 - .21, y, .015, w + .42, .067, .313, ivory);
    if (RICH.on) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const X = x - w / 2 + i * w / 4, Y = bottom + j * H / 3;
      bar(k, [[X, Y + H / 6, .172], [X + w / 8, Y, .172], [X + w / 4, Y + H / 6, .172], [X + w / 8, Y + H / 3, .172], [X, Y + H / 6, .172]], .008, '#625a4c');
    }
  }
  for (const [y, c] of [[3.31, edge], [3.4, ivory], [3.49, edge]]) k.box('plaster', 13.63, y, 0, L - 13.36, .098, .76, c);
  k.box('metal', 14.06, 1.58, .015, .42, .32, .052, '#383130');
  k.box('paint', 14.14, 1.64, .069, .26, .18, .012, '#847557');
  for (const [y, z, H, c] of [[3.65, .71, .1, edge], [3.75, .79, .085, ivory], [3.84, .82, .07, edge], [3.91, .77, .436, C], [4.35, .84, .11, edge], [4.46, .74, .08, '#ad6843'], [4.54, .6, .29, C], [4.83, .67, .083, rust]]) k.box('plaster', -.23, y, -D, L + .46, H, D + z, c);
  for (let x = -.16; x < L - .25; x += .59) {
    hoop(k, x, 4.295, .795, .55, -.29, '#f2d8a6', .056);
    if (RICH.on) hoop(k, x + .109, 4.303, .834, .33, -.16, '#f2d498', .044);
  }
  for (const x of [.32, 2.15, 3.8, 7.79, 9.24, 12.34, 13.79, 15.48, L - .26]) {
    k.box('plaster', x - .49, 4.91, -.06, .98, .13, .71, '#ddbf88');
    const g = new THREE.SphereGeometry(.41, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2);
    g.translate(x, 5.04, .24); k.add('plaster', g, '#dabb86'); pot(k, x, 5.42, .22, .39);
  }
  for (const x of [2.15, 11.1]) niche(k, x, 4.49, .705, .84);
  for (const x of [m - 1.87, m + 1.87]) {
    k.box('plaster', x - .62, 4.64, -.21, 1.24, .84, 1.19, ivory);
    k.box('plaster', x - .74, 5.43, -.31, 1.48, .116, 1.42, rust);
    const g = new THREE.SphereGeometry(.71, 16, 8); g.scale(1, .61, .85); g.translate(x, 5.86, .42); k.add('plaster', g, '#dfc18d');
    pot(k, x, 6.28, .42, .58);
  }
  hoop(k, m - 1.72, 5.06, .64, 3.44, 1.36, ivory, .29);
  for (let j = -4; j <= 4; j++) pot(k, m + j * .366, 6.48 - j * j * .062, .61, .61);
  niche(k, m, 4.63, .91, 1.41);
  k.box('metal', m - 2.46, 3.14, .68, 4.92, .58, .12, '#312d28');
  for (let j = 0; j < 2; j++) for (let x = m - 2.27; x < m + 2.25; x += .117) k.box('paint', x, 3.25 + .22 * j, .801, rr(.034, .096), rr(.037, .129), .016, '#caa464');
  k.box('paint', 9.73, .95, .53, 1.23, 1.43, .065, '#205046', [-.16, 0, 0]);
  k.box('conc', 7.69, -.12, .235, 6.4, .63, .61, '#d7c7af');
  damp(k, 7.71, .06, .847, 6.35, -.16, '#998771');
  damp(k, 14.21, .03, .241, 2.9, -.26, '#968068');
  k.box('dark', m - .84, .04, .98, 1.68, .019, .62, '#302d25');
}
