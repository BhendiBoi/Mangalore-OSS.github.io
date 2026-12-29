import { tank, slope } from '../../route/parts.js';
import { plate } from '../../route/shape.js';
import { rr, pick } from '../../surfaces.js';
import { RICH } from '../../lean.js';
import { start, end, bars, bar, windowAt, pipe, shade, cloth, damp, wash, bloom, dark } from './details.js';

const old = '#bf996a', ochre = '#d7b986';
function barred(k, x, y, w, h, color = '#705744') {
  k.box('dark', x, y, 0, w, h, .046, '#2b2924');
  bars(k, x + .036, y + .021, .051, w - .072, h - .064, color, .114, .31);
  shade(k, x - .18, y + h + .09, 0, w + .36, old, true, .54);
}
// The long ochre wall changes from short vents to barred openings.
export function yellow(k, b, h) {
  const [L, D] = start(k, b, h, 5167);
  k.box('plaster', 0, -2, -D, L, 7.26, D, ochre); wash(k, 0, -.4, 0, L, 5.66, '#e2c186', { foot: 0, mildew: 1.05, splash: .8, reach: 2, seed: 91 });
  k.box('algae', -.05, 5.26, -D, L + .1, .32, D + .14, '#a18e76');
  damp(k, 0, 5.26, 0, L, 4.3, '#725e45', 1.3);
  for (const [i, x] of [1.32, 4.87, 8.44, 11.59, 14.66, 17.12].entries()) {
    barred(k, x, i < 2 ? 1.3 : 3.19, i < 2 ? 1.27 : 1.46, i < 2 ? 2.45 : .62);
    damp(k, x, 3.65, .025, 1.31, 2.91, '#6d533c');
  }
  for (const x of [L - 4.16, L - .54]) for (const z of [-2.4, -.92]) k.box('metal', x, 5.26, z, .1, 1.35, .1, '#4d4743');
  k.box('metal', L - 4.38, 6.61, -2.52, 4.07, .14, 1.86, '#564841');
  for (const x of [L - 3.27, L - 1.48]) tank(k, x, 6.75, -1.6, .69, 1.23);
  pipe(k, L - .34, 0, 5.48, '#ab6841');
}
function roof(k, W, D, eave, peak, color) {
  // Gable along the front. Sheet/tile planes extend beyond the end wall.
  const half = W * .5 + .52, a = Math.atan2(peak - eave, half), l = Math.hypot(half, peak - eave);
  for (const s of [-1, 1]) k.box('tile', W / 2 + s * half * .5 - l / 2, (peak + eave) / 2, -D - .53, l, .16, D + 1.23, color, [0, 0, -s * a]);
  bar(k, [[W / 2, peak + .12, -D - .54], [W / 2, peak + .12, .7]], .105, color);
}
export function gable(k, b, h) {
  const [L, D] = start(k, b, h, 5168), C = '#d5a688';
  k.box('plaster', 0, -1.46, -D, L, 5.78, D, C);
  plate(k, 'sheet', [[0, 4.01], [L, 4.01], [L, 4.36], [L / 2, 6.39], [0, 4.36]], -.31, .23, '#8e8175');
  for (let x = .12; x < L; x += .2) k.box('conc', x, 4.02, .223, .058, .29 + Math.min(x, L - x) * .445, .046, '#92867b');
  roof(k, L, D, 4.18, 6.4, '#a0553d');
  for (const x of [1.1, 5.31]) {
    barred(k, x, 1.45, 1.75, 1.82);
    k.box('wood', x, 1.43, .14, .78, 1.54, .08, '#7b4636');
  }
  end(k, b, h, false, width => { for (let x = 1; x < width - 1.4; x += 2.46) barred(k, x, 1.27, 1.34, 1.94); });
}
// pl090r. Slab on four square legs, empty space below, two levels of ties.
export function tower(k, b, h) {
  const [L, D] = start(k, b, h, 5169);
  for (const x of [0, L - .42]) for (const z of [-D, -.43]) {
    k.box('conc', x, -.41, z, .42, 5.59, .43, x === 0 ? '#a69e8c' : '#746d5c');
    if (z > -1) damp(k, x, 5.02, 0, .4, 4.93, '#464238', 3);
  }
  for (const y of [2.4, 4.77]) {
    for (const z of [-D, -.34]) k.box('algae', .42, y, z, L - .84, .39, .34, '#b2ab9a');
    for (const x of [.05, L - .4]) k.box('algae', x, y, -D + .43, .35, .39, D - .86, '#b5ad9b');
  }
  k.box('algae', -.045, 5.11, -D - .06, L + .09, 1.89, D + .13, '#988f83');
  damp(k, -.04, 7, .07, L, 1.98, '#534c41', 2);
  for (const [x, y, w, h] of [[.84, 6.42, 1.56, .96], [1.67, 5.71, .91, 1.17], [2.63, 6.23, .95, .63]]) bloom(k, x, y, .089, w, h, '#544c42', '#939180');
  for (const x of [0, L - .42]) for (const y of [.51, 2.27, 4.12]) bloom(k, x + .21, y, .018, .37, 1.44, '#5f5e4a', '#a29b84');
  for (const x of [.22, 1.11, 2.8]) bar(k, [[x, 7, -.1], [x, 7.22, -.12]], .014, '#675643');
  for (const [x, w, z] of [[.06, .53, .62], [.83, .91, .35], [1.76, 1.48, .74]]) slope(k, 'sheet', x, x + w, 2.79, z, 3.17, -1.2, .055, x > 1 ? '#b79855' : '#9d8a6e');
  // Offcuts of two different sheets are caught on the crossbeam, t15.
  for (const [a,b,z] of [[.06,.59,.62],[.83,1.74,.35],[1.76,3.24,.74]]) {
    for (let x = a+.041; x < b; x+=.091) {
      bar(k, [[x,2.839,z+.012],[x,3.219,-1.2]], .021, a > 1 ? '#c0945d' : '#9d8a6e');
    }
  }
  for (const x of [.13, 3.04]) bar(k, [[x, -.2, .18], [x + .08, 2.9, .18]], .023, '#ad9773');
  for (let j = 0; j < 5; j++) {
    const x = L - rr(.02, .56); k.tube('bark', [[L + .36, 0, -.36], [L - .1, 2.42, .15], [x, 4.41, .18], [x - rr(0, .93), 6.12, .21]], rr(.025, .049), '#716353', 5);
  }
}
export function yard(k, b, h, which) {
  const [L, D] = start(k, b, h, 5170 + which), low = which === 1, high = low ? 3.48 : 7.05;
  k.box('plaster', 0, -5, -D, L, high + 5, D, which === 2 ? '#d9c6a6' : '#debaa0');
  if (low) {
    slope(k, 'tile', -.51, L + .51, high - .14, .75, 4.64, -D * .5, .15, '#9d5940');
    slope(k, 'tile', -.51, L + .51, 4.64, -D * .5, high - .14, -D - .5, .15, '#975337');
  } else {
    k.box('conc', -.24, high, -D - .16, L + .48, .34, D + .59, '#9b8973');
    k.box('conc', 0, 3.46, 0, L, .21, .29, '#b39b81');
  }
  for (let x = 1; x < L - 1.4; x += which === 2 ? 3.55 : 3.1) for (const y of low ? [1.35] : [1, 4.39]) {
    if (which === 2) barred(k, x, y, 2.15, 1.24, '#534335');
    else windowAt(k, x, y, 0, 1.12, 1.26, { trim: '#873e30', nx: 2, grille: true });
  }
  if (which === 2) for (let i = 0; i < 19; i++) {
    const top = .09 + i * .184;
    k.box('conc', L, -.83, -i * .24, 1.57, top + .83, .24, '#6e3e32');
    k.box('conc', L, top, -i * .24, 1.58, .032, .277, '#ac8063');
  }
}
// Three separate silhouettes at the gate, from left to right in pl045r.
// a runs across the cover, b down it. The deep creases fan from the ties.
function cover(bay) {
  return (a, b, wave) => {
    const hem = Math.pow(b, 7), waist = Math.sin(Math.PI * b);
    const pinch = a + (.5 - a) * .46 * b + .06 * Math.sin(5.3*a + bay)*b;
    const groove = (.36 + .64 * Math.abs(2*a - 1)) * Math.sin(41*pinch + 2*Math.sin(14*a + b) + bay);
    const sag = Math.sin(14 * b - 4.7 * wave + bay) * waist * (.6 + .4 * Math.sin(a*7));
    if (bay === 1) return [
      -.29 * b + .2 * (.5 - a) * waist + .077 * groove * hem,
      -.23 * wave * (1 - b) + .11 * a * b - .08 * b * wave,
      .079 * groove + .034 * sag + .24 * wave * b + .31 * hem * wave,
    ];
    if (bay === 2) {
      const bulge = Math.min(1, wave * 1.53) * Math.min(1, 2.45 * b);
      return [
        -.12 * b + (.5 - a) * .22 * b + .04 * groove,
        -.48 * wave * (1 - b) + .035 * sag + .09 * a * b,
        .45 * bulge + .058 * sag + .048 * groove + .33 * hem * wave,
      ];
    }
    return [
      (.5 - a) * .23 * waist + .06 * groove * b,
      -.34 * wave * (1 - b) - .1 * wave * b + .16 * b * a,
      .067 * groove * (1 - wave) + .052 * sag + .16 * b - .32 * wave * waist,
    ];
  };
}
function cinched(a, b, wave) {
  const edge = Math.abs(a - .51);
  return [
    (1 - a) * .72 * b - a * .29 * b,
    -.13 * Math.abs(Math.sin(2 * Math.PI * a)) * (1 - b) - .093 * wave * b,
    .22 * wave + .038 * Math.sin(13 * b + 27 * edge * edge - 6 * wave) * Math.sin(Math.PI * b),
  ];
}
// Open sheet shelters. The ridges are actual profiles at the eaves.
// The two groups tied shut in blue are pl045r and pl105r.
export function sheet(k, b, h, i) {
  const [L, D] = start(k, b, h - .12, 5180 + i), H = b.gh, color = ['#7b6e61', '#b69b74', '#baac8f', '#9d5345', '#787774', '#484b4f', '#57534d', '#985247'][i];
  const pp = i === 3 ? [0, 3.61, 7.19, 11.94, L] : i === 1 ? [0, 3.09, 6.2, L] : i === 5 ? [0, L * .54, L] : [0, L];
  for (let j = 0; j < pp.length; j++) {
    const x = pp[j], c = pick(['#9b7955', '#746452', '#a8a397', '#85694e']);
    for (const z of [-.04, -D + .07]) bar(k, [[x + rr(-.16, .16), -.48, z], [x, H + (z < -1 ? .23 : 0), z]], .035, c);
    if (!j) continue;
    const start = pp[j - 1], C = i === 1 ? ['#766f5f', '#7b7468', '#d2bd85'][j - 1] : i === 3 ? ['#908270', '#7c99aa', color, '#a49683'][j - 1] : color;
    const z = i === 1 && j === 3 ? .77 : rr(.17, .31), y = H - (i === 1 && j === 3 ? .31 : .02);
    slope(k, 'sheet', start - .04, x + .035, y, z, H + .23, -D, .049, C);
    if (RICH.on) for (let a = start + .07; a < x; a += .155) bar(k, [[a, y + .056, z], [a, H + .292, -D]], .021, C);
    bar(k, [[start - .03, y - .048, -.02], [x, y - .048, -.02]], .048, c);
    if (i === 6) {
      // The rope gathers the top sheet inwards. A second flap hangs out
      // below it, with a much paler sunlit fold along the bottom (pl105r).
      cloth(k, .38, 1.36, .12, L - .72, 1.46, '#1766d7', .18, 7);
      cloth(k, .009, y - .021, .082, L - .018, y - 1.15, '#185cbd', .31, 8, cinched);
      bar(k, [[.29, 1.27, .27], [L / 2, 1.1, .34], [L - .26, 1.28, .27]], .014, '#625a44');
      for (const t of [.17, L - .18]) bar(k, [[t, .12, .06], [t, .92, .16], [t, y, .06]], .018, '#316dd4');
    }
    if (i === 1) {
      const edge = start + [.66, .19, .077][j - 1], width = [1.87, 2.32, 2.89][j - 1];
      cloth(k, edge, y - .17, .01, width, y - .18, ['#2165ad', '#4374bc', '#2d5a81'][j - 1], 0, j, cover(j));
      bar(k, [[start, y - .04, 0], [edge, y - .17, 0], [edge + width, y - .17, 0], [x, y - .06, 0]], .01, '#554c39');
    } else if (i === 2) cloth(k, start + .064, y - .08, .036, x - start - .135, y + .04, '#2864a2', .12, i + j);
  }
  if (i === 4) {
    // A fallen frond arches over this roof against the mast trunk, t14.
    const rib = t => [L-.29-1.82*t, H+.119+.64*Math.sin(t*Math.PI), -.91-.57*t];
    bar(k, Array.from({length:10}, (_,j) => rib(j/9)),.024,'#806846');
    for (let j = 1; j < 42; j++) for (const side of [-1,1]) {
      const t = j/42, a = rib(t), [x,y,z] = a, f = Math.sin(t*Math.PI);
      const dz = side*rr(.21,.56)*f;
      k.tube('paint', [a,[x-.16,y-.13*f,z+dz*.74],[x-.29,H+.14+rr(.01,.13)*f,z+dz]],
        .016, pick(['#785a40','#a5835a','#86664b','#655039']), 3,.004,3);
    }
  }
  if (i === 5) {
    // In pl090r the strut and scooter are in front of this blue sheet.
    cloth(k, L - 1.68, H - .36, -3.72, 1.64, H - .77, '#2366b1', .045);
    for (const z of [-.35, -1.87, -3.77]) bar(k, [[0, H - .047, z], [L, H - .047, z]], .048, '#59584c');
  }
  if (i === 3) {
    cloth(k, 2.93, H - .13, -2.87, 2.92, 1.64, '#4d6173', .08);
    cloth(k, 6.19, H - .13, -3.88, 2.26, 1.89, '#265988', .06);
  }
  if (i === 2 || i === 6) for (const x of [.02, L - .07]) {
    k.box('sheet', x, 1.23, -D, .05, H - 1.2, D, i === 2 ? '#bc954a' : '#756657');
    k.box('plaster', x, -.26, -D, .04, 1.49, D, '#235386');
  }
}
