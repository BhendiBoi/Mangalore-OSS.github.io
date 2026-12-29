import * as THREE from 'three';
import { RICH, LEAN } from '../../lean.js';
import { rr, setSeed, pick } from '../../surfaces.js';
import { verge } from './verge.js';
import { groundHeight } from '../../terrain.js';
import { paving, bush as cardBush } from '../../route/shape.js';
import { xy, posts, special, drives, driveRise } from './street.js';
import { spot, bar, iron, dark, local, washing, bloom, damp, wash } from './details.js';

// Beside the walker every leaf has a shape (src/flora/blades.js): leafy shoots all round a dark
// core for the bushes. Further levels of detail keep the flat cards.
function bush(P, e, y, n, r, o = {}) {
  if (!RICH.on) return cardBush(P, e, y, n, r, o);
  const { h = r, N = 26, size = .5, tone = 1 } = o, shoots = [], core = [], s = Math.max(.34, Math.min(.62, size * 1.05)), count = Math.round(Math.min(N, 90) * .42 + r * h * 22);
  for (let i = 0; i < count; i++) {
    const a = rr(0, 6.283), up = rr(-.25, 1), q = Math.sqrt(1 - Math.max(0, up) ** 2) * rr(.62, 1.04), v = new THREE.Vector3(Math.cos(a) * q, up, Math.sin(a) * q), c = tone * rr(.95, 1.5) * (.72 + .34 * Math.max(0, up));
    const p = { x: e + v.x * r, y: y + Math.max(s * .2, h * (.42 + .56 * v.y)), z: -n + v.z * r, n: v.clone().add(new THREE.Vector3(0, .45, 0)).normalize() };
    if (i % 6) shoots.push({ ...p, s: s * rr(.95, 1.45), c }); else core.push({ x: e + v.x * r * .45, y: y + h * .4, z: -n + v.z * r * .45, n: p.n, s: Math.min(1, r * 1.1), c: tone * .4 });
  }
  if (o.kind === 'broad') for (const p of shoots) { p.s *= 1.3; p.c *= .8; }
  P.cards('tree-leafy~solid', shoots); P.cards('vine', core);
}
function cable(k, A, B, drop, r = .016) {
  k.frame();
  const M = A.map((v, i) => (v + B[i]) / 2);
  M[1] -= drop; bar(k, [A, M, B], r, '#232121');
}
function cabinet(k, w, h, color, doors, y = .2, raised = false) {
  if (raised) {
    // The thin splayed legs and cream surround are clear beside the van.
    for (const sign of [-1, 1]) {
      bar(k, [[sign * .54 * w, -.14, .02], [sign * .38 * w, y + h * .72, .03]], .045, '#92836a');
      bar(k, [[sign * .29 * w, -.19, -.3], [sign * .29 * w, y, -.3]], .033, iron);
      k.box('metal', sign * .49 * w - .1, y + h * .67, -.54, .2, .38, .63, '#c6bead');
    }
    bar(k, [[-.68, .14, -.04], [.68, .14, -.04]], .036, '#6d533f');
  } else k.box('conc', -.54 * w, -.35, -.51, w * 1.08, .35 + y, .63, '#736956');
  k.box('metal', -w / 2, y, -.48, w, h, .55, color);
  k.box('metal', -w / 2 - .07, y + h, -.55, w + .14, .086, .75, '#b8bab1', [.055, 0, 0]);
  for (let j = 0; j < doors; j++) {
    const x = w * (j / doors - .5), width = w / doors;
    k.box('metal', x + .02, y + .021, .068, width - .04, h - .044, .036, color);
    wash(k, x + .02, y + .021, .1045, width - .04, h - .044, color, { foot: y, top: y + h, mildew: .5, splash: .8, fade: .5, reach: .5, soot: '#4b4a42', mud: '#79634b', seed: j + w * 7 });
    for (let i = 0; i < 5; i++) k.box('metal', x + width * .26, y + h - .12 - i * .041, .104, width * .48, .016, .02, '#65645e');
    k.box('metal', x + width - .1, y + h * .41, .106, .036, .168, .061, '#574b38');
  }
  k.box('paint', raised ? .195 : -.093, y + .54 * h, .123, .186, .145, .01, '#d9c690');
  if (raised) {
    k.box('paint', -.49, y + .72, .121, .225, .147, .017, '#d6d3c9');
    k.box('paint', -.5, y + 1.16, .132, .264, .046, .013, '#e8e2d4');
    damp(k, .1, y + .82, .111, .55, .81, '#684731', .92);
  }
}
function transformer(k) {
  spot(k, 11.77, -7.39, true);
  k.box('algae', -1.32, -.67, -1.9, 2.67, 2.26, 3.13, '#756b47');
  wash(k, -1.32, -.6, 1.231, 2.67, 2.19, '#5d583f', { foot: -.4, mildew: .8, splash: 1.1, reach: 2, soot: '#2c2b20', green: '#4d5a2c', seed: 211 });
  k.box('paint', -.72, .54, 1.235, .26, .53, .021, '#d4a539');
  for (const z of [0, -1.73]) {
    k.box('conc', -.128, -.5, z - .136, .256, 8.88, .272, '#8a857a');
    for (const y of [5.14, 6.37, 7.72]) {
      k.box('metal', -1.38, y, z - .063, 2.76, .079, .127, '#534e41');
      for (const x of [-1.12, 0, 1.12]) {
        bar(k, [[x, y + .07, z], [x, y + .36, z]], .05, dark);
        for (const t of [.13, .22, .31]) bar(k, [[x, y + t, z], [x, y + t + .037, z]], .097, dark);
      }
    }
  }
  for (const x of [-1.21, 0, 1.21]) {
    bar(k, [[x, 2.34, -.49], [x - .27, 4.65, -.58], [x, 5.55, .08], [x, 6.73, -.31], [x, 8.06, 0], [x, 7.98, -1.72]], .023, dark);
    bar(k, [[x, 5.14, .06], [x, 5.14, -1.76]], .05, iron);
  }
  k.box('metal', -1.09, 1.59, -1.48, 2.18, .98, 1.94, '#596142');
  for (let j = 0; j < 26; j++) k.box('metal', -1 + j * .08, 1.69, .44, .03, .76, .42, '#435439');
  k.box('metal', -1.18, 2.57, -1.55, 2.36, .106, 2.22, '#808268');
  for (const x of [-.84, -.32, .24, .81]) bar(k, [[x, 2.65, -.9], [x, 3.02, -.9]], .097, '#604734');
  spot(k, 15.91, -7.93, true); cabinet(k, 3.05, 1.95, '#747d7d', 4, .36);
  spot(k, 18.18, -6.31, true); cabinet(k, 1.44, 1.43, '#b1b19b', 3, .49);
}
function power(k) {
  const tips = [];
  for (const [j, { at: [e, n], H, lamp }] of posts.entries()) {
    const h = groundHeight(e, n), lean = j === 3 ? -.38 : .08;
    k.frame(e, h, n, -104.5 * Math.PI / 180);
    k.tube('conc', [[0, -.38, 0], [lean, H, 0]], .159, '#766f60', 8, .092);
    const tipsHere = [];
    for (const y of [H - .39, H - 1.56]) {
      k.box('metal', lean - .037, y, -.88, .082, .09, 1.76, '#574f41');
      for (const z of [-.77, .77]) {
        bar(k, [[lean, y + .08, z], [lean, y + .31, z]], .057, dark);
        tipsHere.push(new THREE.Vector3(lean, y + .31, z).applyMatrix4(k.m).toArray());
      }
    }
    for (let i = 0; i < 5; i++) {
      const y = 4.39 + i * .133;
      k.box('metal', lean / 2 - .19, y, -.175, .38, .042, .35, '#413b34');
      tipsHere.push(new THREE.Vector3(lean / 2 - .16, y, .13).applyMatrix4(k.m).toArray());
    }
    if (lamp) {
      bar(k, [[lean * .47, 3.94, .08], [lean * .5, 4.31, .23], [lean / 2, 4.63, 1.17]], .046, iron);
      if (j === 4 || j === 6) {
        // The last two have deep oval housings, with a dark opening on
        // the nearer one in t32 and an intact white diffuser in t37.
        k.box('metal', lean / 2 - .112, 4.53, .42, .224, .128, .59, '#8e897e', [-.18, 0, 0]);
        for (const [y, w, h, color] of [[4.653, .191, .086, '#9d9a8d'], [4.57, .167, .099, j === 4 ? '#474037' : '#f2eee2']]) {
          const g = new THREE.SphereGeometry(1, 16, 8);
          g.scale(w, h, w * 1.74); g.rotateX(-.18); g.translate(lean / 2, y, 1.091);
          k.add('paint', g, color);
        }
      } else {
        k.box('metal', lean / 2 - .076, 4.59, .48, .152, .103, 1.23, '#868378', [-.18, 0, 0]);
        bar(k, [[lean / 2, 4.45, .55], [lean / 2, 4.644, 1.63]], .041, '#dfdbce');
      }
    }
    if (j === 6) {
      // Ribbed cable joint below the last lamp. Fine ties rather than
      // the large free loops on the two poles by the central drive.
      const p = y => [.04, y, .201];
      bar(k, [p(3.21), p(3.77)], .082, '#393733');
      for (let i = 0; i < 13; i++) bar(k, [p(3.23 + i * .041), p(3.253 + i * .041)], .104, '#242329');
      for (const y of [2.26, 2.4, 3.17, 3.94, 4.11, 4.18, 4.46, 4.62]) {
        const g = new THREE.TorusGeometry(.144, .012, 4, 10);
        g.rotateX(1.48 + .26 * Math.sin(17 * y)); g.translate(.049, y, 0); k.add('metal', g, '#948a77');
      }
      bar(k, [p(3.23), [.06, 3.08, .27], [.15, 2.43, .14], [.17, 2.07, -.15], [.11, 2.62, -.18], [.07, 4.14, -.13]], .024, dark);
      bar(k, [[.02, 4.89, .22], [-.23, 4.38, .11], [-.17, 4.08, .31], [-.06, 3.91, .21], p(3.77)], .013, dark);
    }
    if (j === 1 || j === 2) for (let i = 0; i < 6; i++) {
      const g = new THREE.TorusGeometry((j === 2 ? .54 : .24) + .014 * i, .015, 5, 27);
      g.scale(1, j === 2 ? 1.48 : 1, 1); g.translate(.06 * Math.sin(i), j === 2 ? 4.21 : 4.01, .193 + .026 * i); k.add('dark', g, '#1a1b1b');
    }
    if (j === 5) {
      k.box('paint', -.29, 1.16, .15, .59, .65, .04, '#e1c74a');
      for (let i = 0; i < 6; i++) k.box('paint', -.25, 1.23 + i * .09, .191, .45, .024, .012, i % 2 ? '#373634' : '#954122');
    }
    tips.push(tipsHere);
  }
  for (let j = 1; j < tips.length; j++) tips[j].forEach((q, i) => cable(k, tips[j - 1][i], q, (j === 2 ? .086 : .39) + (i % 3) * .039, i < 4 ? .009 : .0095));
  for (let j = 0; j < 3; j++) {
    const [e, n] = xy(11 + j * .82, -7.3);
    cable(k, [e, groundHeight(e, n) + 7.94, -n], tips[0][j], .36);
    const [x, z] = xy(0, 4 + j * .17);
    cable(k, [x, groundHeight(x, z) + 4.22 + j * .16, -z], tips[0][j + 4], .22, .008);
  }
}
// The branch ends are part of the individuals in t15 and t33. On the
// tower the growth hangs below the main crown and threads both cross ties.
function sprays(k, P, points, count, size, kind = 'broad', tone = 1) {
  const b = points.at(-1), a = points.at(-2), list = [];
  k.tube('bark', points, size * .099, '#b4a07f', 5, size * .018);
  // Individual hanging twigs. Longer shoots end in a loose tuft. Keep
  // gaps between them so the support and the bare wood remain visible.
  for (let i = 0; i < count; i++) {
    const f = (i + .4) / count, p = a.map((v, j) => v * (1 - f) + b[j] * f);
    const reach = size * rr(.64, 1.64), angle = i * 2.4 + rr(-.54,.54);
    const q = [p[0] + Math.cos(angle)*reach, p[1] - rr(.43,1.43)*size, p[2] + Math.sin(angle)*reach];
    const m = p.map((v,j) => (v+q[j])*.5);
    m[1] += .36 * size;
    k.tube('bark', [p, m, q], .009, '#b8a47a', 3, .003, 3);
    const n = i%3 ? 3 : 5;
    for (let j = 0; j < n; j++) {
      const t = (j+.3) / n;
      const v = new THREE.Vector3(...m).lerp(new THREE.Vector3(...q),t).applyMatrix4(k.m);
      list.push({ x:v.x, y:v.y - t*size*.29, z:v.z, rx:rr(-.48,.5), ry:angle+j*2.39,
        rz:rr(-.61,.61), s:size * rr(1.05,1.59), c:tone * rr(.94,1.53),
        ...(RICH.on ? { n: new THREE.Vector3(Math.cos(angle), .55, Math.sin(angle)).normalize() } : {}) });
    }
  }
  P.cards(RICH.on && kind.startsWith('tree-') ? `${kind}~solid` : kind, list);
}
function lowGrowth(k, P) {
  setSeed(77106);
  spot(k, 46.13, -6.76, true);
  for (const [j, path] of [
    [[3.48, 1.6, -.35], [3.19, 3.42, .17], [3.56, 4.12, .38], [4.1, 2.71, .91]],
    [[3.45, 2.2, -.24], [3.58, 3.54, .02], [2.78, 2.95, .53], [3.61, 1.24, .82]],
    [[3.6, 4.17, .15], [2.79, 3.64, .31], [1.73, 2.99, .61], [.15, 2.65, .67]],
    [[3.19, 3.74, .22], [2.91, 4.98, .36], [1.28, 5.84, .39], [.14, 4.26, .83]],
    [[3.4, 5.52, -.29], [2.83, 5.97, .43], [2.49, 5.55, .91], [1.33, 4.34, .71]],
    [[3.69, 3.11, -.09], [4.31, 3.51, .36], [4.75, 2.92, .57], [6.11, 2.1, .95]],
    [[3.53, 5.68, -.3], [4.28, 4.33, .29], [4.64, 4.22, .58], [4.09, 2.89, 1.16]],
  ].entries()) sprays(k, P, path, j === 6 ? 16 : 11, j < 5 ? .33 : .41, 'tree-peepal', 1.31);
  // The illuminated outer runners cross the lower right post, t15.
  for (let i = 0; i < 6; i++) {
    const x = 2.98 + .24*i, h = 2.63 + i*.43;
    sprays(k, P, [[3.36,h+.21,.06],[x+.28,h+.48,.53],[x+rr(-.44,.52),h-.67,1.09]], 6,.32,'tree-peepal',1.62);
  }
  // Overhanging leaves in pl135r just above the short path into the yard.
  spot(k, 91.15, -11.01, true);
  for (const [x, y, z] of [[4.52, 5.31, 7.08], [3.19, 5.65, 5.56], [-1.31, 7.58, 6.46], [7.6, 6.84, 1.76]]) {
    for (let i = 0; i < 4; i++) {
      const t = i * 1.59, u = Math.cos(t), v = Math.sin(t);
      sprays(k, P, [[x, y, z], [x + u * .83, y - .27, z + v], [x + u * 1.38, y - .58, z + v * 1.47], [x + u * 2.14, y - rr(1.02, 1.86), z + v * 2.19]], 10, .61, 'tree-peepal', 1.31);
    }
  }
  // Thin new shoots in front of the fused roots and the lower left fork, t33.
  const foot = [-.67,1.5,.75];
  for (const [x,y,z] of [[-1.57,2.38,.93],[-.82,2.67,.88],[-.51,3.11,1.08]]) {
    sprays(k,P,[foot,[-.76,2.24,.81],[x,y,z]],5,.29,'tree-peepal',1.68);
  }
  for (const [x,y,z] of [[-1.76,5.21,1.69],[-2.32,6.1,2.26],[1.14,4.32,1.73],[3.78,4.94,1.12]]) {
    sprays(k,P,[[x,y,z],[x-.59,y+.11,z+.48],[x-.89,y-.46,z+.94]],9,.52,'tree-peepal',1.56);
  }
  // Three cut stubs beside the last cable pole in t37.
  spot(k, 118.9, 4.68);
  for (const [x, y, z] of [[-.49, 3.82, -.26], [.56, 4.82, -.11], [.41, 5.43, .22]]) {
    k.tube('bark', [[0, y - .69, 0], [x, y, z]], .124, '#766451', 7, .092);
  }
  // Old vine over a narrow trunk against the southern flats, t35.
  spot(k, 97.88, 5.12);
  for (let i = 0; i < 14; i++) {
    const x = rr(-.44, .44);
    k.tube('bark', [[x * .54, 4.15, .12], [x, 2.58, .26], [x + rr(-.14, .14), 1.21, .29], [x + .27, rr(.04, .84), .42]], .014, '#746040', 4, .006);
  }
  // Low side growth on the mango trunk and the two green fruits in t34.
  spot(k, 105.65, 5.38);
  for (const [x, h, z] of [[-1.6, 2.76, .38], [1.35, 3.5, 1.18], [-.72, 4.72, .9]]) {
    sprays(k, P, [[0, h - 1.13, 0], [.48 * x, h - .11, z * .68], [x, h, z]], 8, .42, 'tree-mangofull', .95);
  }
  for (const [x, h, z] of [[1.82, 6.33, 1.63], [.75, 6.02, 1.22]]) {
    sprays(k, P, [[0, h - .66, 0], [.71 * x, h + .79, z * .68], [x - .062, h + .55, z]], 4, .36, 'tree-mangofull', .92);
    bar(k, [[x - .062, h + .55, z], [x, h, z]], .006, '#65603a');
    const g = new THREE.SphereGeometry(.073, 8, 6); g.scale(.89, 1.31, 1); g.translate(x, h, z); k.add('paint', g, '#73913d');
  }
}
// On the short entrance bank sample the slope under each spray.
function bank(P, s) {
  if (s > 5) return P;
  return { cards(kind, leaves) {
    for (const leaf of leaves) leaf.y = Math.max(leaf.y, groundHeight(leaf.x,-leaf.z) + .084);
    P.cards(kind, leaves);
  } };
}
// The grass is continuous in pl060l, knee-high beside the cabinet in
// pl105l, and worn away under the sheds. Each band follows that view.
function vergeGrowth(k, P) {
  setSeed(11894);
  const blades = [], runners = [], sod = [], weeds = [], flat = [];
  for (const [a,b,u,v,density,size] of [
    [.12, 3.2,-6.8,-5.7,18,.31], [8.44,26.4,.99,5.87,36,.38], [10.54,20.7,-6.94,-3.52,36,.36],
    [13.1,18.3,3.8,5.34,8,.64], [21,25,2.1,5.6,12,.48], [29.8,34.4,-4.7,-3.55,27,.39],
    [31,39,1.29,3.79,22,.29], [37,49,-5.61,-3.22,24,.34], [43.84,46.73,-5.68,-3.52,20,.43], [38,42.1,-7.6,-5.64,6,.19], [49.1,52.74,1.83,6.51,25,.49],
    [51.6,52.72,1.61,4.16,11,.83], [51.8,53.01,-6.91,-3.29,22,.39], [56,61,1.91,5.32,18,.41],
    [56.93,58.4,-5.2,-3.34,20,.36], [65.3,81.1,-6.84,-6.15,16,.21], [69.03,77.9,1.88,5.7,26,.36],
    [94,105.6,2.42,4.95,19,.35], [104.6,107.84,6.83,24.62,13,.44], [115.72,117.92,3.96,7.07,15,.31],
  ]) {
    if (RICH.on) { // closed grass in clumps of uneven height, low weeds between, thinner towards the lane
      const area = (b-a) * (v-u), n0 = area * Math.min(46, 14 + density * .95), inner = u > 0 ? u : v;
      for (let i = 0; i < n0; i++) {
        const s = rr(a - .15, b + .15), q = rr(Math.min(u, v) - .12, Math.max(u, v) + .12), [e,n] = xy(s,q);
        if (Math.hypot(s-11.36,q-4.45) < .4) continue;
        const patch = .5 + .5 * Math.sin(s * 1.31 + 2.1 * Math.sin(q * 1.7)) * Math.cos(q * 1.9 - s * .43), edge = Math.min(1, .35 + Math.abs(q - inner) * .8);
        if (rr(0, 1) > .58 + .7 * patch * edge) continue;
        const w = size * rr(.62, 1.15) * (.42 + .62 * patch) * edge * 1.12, y = groundHeight(e,n);
        sod.push({ x:e, y, z:-n, s:w, w:rr(.9,1.5), ry:rr(0,6.28), rx:rr(-.16,.16), rz:rr(-.16,.16), c:rr(.88,1.34) * (.8 + .34 * patch) });
        if (i % 41 === 0) weeds.push({ x:e, y, z:-n, s:size * rr(.55, 1.05), ry:rr(0,6.28), c:rr(.7,1.15) });
        if (i % 7 === 0) { const [E,N] = xy(s + rr(-.5,.5), inner + (inner > 0 ? -1 : 1) * rr(-.3, .42)); flat.push({ x:E, y:groundHeight(E,N), z:-N, s:rr(.13,.3), ry:rr(0,6.28), c:rr(.75,1.2) }); }
      }
      continue;
    }
    const count = (b-a) * (v-u) * density * (LEAN.on ? .23 : RICH.on ? 1 : .55);
    for (let i = 0; i < count; i++) {
      const s = rr(a,b), q = rr(u,v), [e,n] = xy(s,q);
      if (Math.hypot(s-11.36,q-4.45) < .35) continue;
      const growth = .69 + .22 * Math.sin(s * 2.73 + q * .81) + .21 * Math.cos(q * 3.28 - s);
      const h = groundHeight(e,n), w = size * rr(.82, 1.26) * (.39 + .72*growth);
      const angle = rr(0, 6.28), tone = rr(1.34, 1.91);
      for (let j = 0; j < 2; j++) blades.push({ x:e, y:h + w*.42, z:-n, s:w, w:rr(1.52,2.21),
        ry: angle + j*1.52, rx: rr(-.44,.44), rz: rr(-.23,.23), c: tone });
      if (i % 5 === 0) runners.push({ x:e, y:h + w * .26, z:-n, s:w * 1.03, c:tone * 1.24, rx: -1.32, ry:angle });
    }
  }
  if (RICH.on) {
    // Seedlings, creepers and single tufts in the bare soil, thickest along the foot of the walls and round the posts.
    // Bands [from, to, offset, spread, number]: pl060l, pl090r, pl105r, pl120r, pl135r, pl150f, pl150l, pl165f.
    for (const [a,b,u,w,count] of [[-2.3,10.2,-7.9,.5,70],[10.5,21,-9.4,.4,60],[8.2,21.4,6.3,.4,90],[21.5,37,-4.15,.65,330],[30.8,52,5.9,.5,70],[34,52,-9.4,.8,90],[52,64,-6.2,1.2,130],[64.6,85,-6.6,.5,190],[64.6,85,-4.2,1.6,130],
      [56.4,78,6.5,.4,90],[84,106,6.2,.6,150],[86,107,4.2,1.7,260],[115.6,133,3.6,.9,170],[95,112,-3.35,.25,46],[113,117,-6.4,.8,30]]) for (let i = 0; i < count; i++) {
      const [e,n] = xy(rr(a,b), u + w * rr(-1,1)), y = groundHeight(e,n), t = rr(0,1), c = rr(.72,1.2);
      if (t < .4) sod.push({ x:e, y, z:-n, s:rr(.12,.38), w:rr(.9,1.4), ry:rr(0,6.28), c });
      else (t < .7 ? weeds : flat).push({ x:e, y, z:-n, s:t < .7 ? rr(.18,.52) : rr(.12,.34), ry:rr(0,6.28), c });
    }
    P.cards('sod', sod); P.cards('weed', weeds); P.cards('seedling', flat);
  }
  P.cards('wildgrass', blades);
  P.cards('vine', runners);
  // Trailing vegetation through the shelter posts, around both banana
  // groups and below the water tower. Keep a gap across the drives.
  for (const [s,u,r,h,N] of [[.9,-6.14,1.19,.67,77],[20.44,5.1,1.24,.95,137],[21.52,4.91,1.22,1.28,122],
    [23.38,4.26,1.5,1.11,119],[32.6,-4.19,.76,.35,62],[34.13,-4.22,1.12,.38,67],[42.15,-5.2,.98,.58,74],
    [51.93,4.61,.91,1.07,53],[56.63,5.92,1.04,.92,52],[56.87,13.68,1.29,1.4,97],[56.91,9.78,.91,1.16,76],[56.73,7.88,.86,1.07,67],[52.3,18.42,1.35,2.29,156],[76.5,4.6,1.27,1.14,92],
    [80.83,-6.04,1.17,.82,67],[97,4.81,1.01,1.11,84],[100.8,4.61,1.42,.98,78]]) {
    const [e,n] = xy(s,u);
    bush(bank(P,s),e,groundHeight(e,n),n,r,{ h, size: r*.54, N, kind:'vine', tone:1.19 });
  }
  // pl090r. A crumpled patch of blue peeps through the ground cover.
  spot(k, 46.25, -4.74, true);
  for (const [x,y,z,size] of [[0,.05,0,.2],[.2,.06,-.18,.17],[-.35,.032,.24,.14],[.42,.05,.1,.13],[-.55,.04,-.1,.1],[.1,.05,.34,.12],[.7,.04,-.2,.08]]) {
    const g = new THREE.IcosahedronGeometry(size,1);
    const p = g.attributes.position;
    for (let i=0; i<p.count; i++) {
      const [u,v,w] = [p.getX(i),p.getY(i),p.getZ(i)];
      p.setY(i, v*.24 + .04*Math.sin(32*u + 19*w) * Math.sin(17*w));
    }
    g.computeVertexNormals(); g.translate(x,y,z); k.add('paint',g,'#3670a8');
  }
  // t13. Orange, olive and yellow tips between the two green crowns.
  spot(k, 34.58, 4.67);
  for (let j = 0; j < 9; j++) {
    const x = rr(-.61,.61), y = rr(.81,1.66), z = rr(-.36,.41);
    bar(k, [[0,0,0],[x*.36,y*.63,z*.48],[x,y,z]], .014, '#695a3b');
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, g = new THREE.OctahedronGeometry(1);
      g.scale(.048,.15,.014); g.rotateZ(.6 + i * .08); g.rotateY(a);
      g.translate(x - Math.cos(a)*.1, y + .14 - .034*i, z + Math.sin(a)*.1);
      k.add('paint', g, pick(i < 6 ? ['#bc7134','#d99736','#96602d','#c5a741'] : ['#768334','#415a2d','#774125']));
    }
  }
}
function garden(k, P) {
  for (const t of special) {
    const { e, n, H, W, key, form } = t;
    if (form === 'fan') {
      P.palm(e, n, H - W * .91, [.25, -.21], W, 23, 'fan');
    } else if (form === 'fronds') {
      // Only a feather outline is resolved here, with no crop of nuts.
      const lean = key === 'gatepalm' ? [-.63, 1.44] : key === 'short' ? [1.01, .93] : [.55, .66];
      P.palm(e, n, H - W * .67, lean, W, key === 'short' ? 24 : 22, 'feather');
    } else if (form === 'banana') {
      // The growing points of each clump share one record: two tall ones and, in pl060l, three younger shoots around them.
      P.plant('banana', e, n, H, { W, lean: [-.39, .03] });
      P.plant('banana', e + .38, n - .62, H * .91, { W: W * .81, lean: [-.28, -.41] });
      if (RICH.on && key === 'banana') for (const [x, y, h, w, l] of [[-.85, .55, .78, .92, [-.5, .3]], [.75, .7, .66, .85, [.42, .4]], [-.5, -1.05, .84, .95, [-.55, -.35]]]) P.plant('banana', e + x, n + y, H * h, { W: W * w, lean: l });
    }
  }
  vergeGrowth(k, P);
  setSeed(11894);
  for (const [s, u, r, count] of [[.18,-5.96,.79,24],[2.12,-6.61,.62,9],[113.51,-4.89,.14,5],[121.7,3.14,.59,12],[128.4,2.52,.62,12],[98,4.85,.54,16],[55.49,5.65,.46,7],[56.76,11.86,.52,8],[53.72,-9.86,.66,9], [22.9,4.41,.63,14],[25.7,3.8,.61,6],[35.96,4.52,.83,6],[48.52,5.02,.65,9],[51.53,5.03,.31,13],[50.12,3.98,.26,7],[56.63,6.91,.54,9],[43.34,-5.22,.47,7],[53.59,-4.47,.24,7],[52,-5.61,.71,5],[59,4.81,.49,9],[70.53,4.73,.63,5],[78,6.61,.48,5],[103.72,4.06,.63,12],[117.1,4.84,.5,4],[57.82,-7.11,.61,10],[58.11,-9.41,.7,9],[52.26,-6.84,.67,7]]) {
    for (let i = 0; i < count; i++) {
      const [e,n] = xy(s + rr(-1.19,1.19), u + rr(-.63, .63)), w = r * rr(.61, 1.24);
      bush(bank(P,s), e, groundHeight(e,n), n, w, { h: w * rr(.71, 1.76), size: w * rr(.63, 1.07),
        kind: i % 3 ? 'broad' : 'vine', N: 24, tone: rr(.83, 1.51) });
    }
  }
}
// The narrow bicycle tucked in among the two-wheelers in pl135l.
function cycle(k) {
  spot(k, 78.42, 7.75);
  local(k, 0, 0, 0, 1.46, () => {
    const paint = '#4b4d48';
    for (const x of [-.54, .54]) {
      const g = new THREE.TorusGeometry(.314, .022, 5, 28);
      g.translate(x, .35, 0); k.add('metal', g, '#262622');
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI / 9, u = .31 * Math.cos(a), v = .31 * Math.sin(a);
        bar(k, [[x - u, .35 - v, 0], [x + u, .35 + v, 0]], .004, '#8e8f8c');
      }
    }
    const hub = [-.02, .32, 0], post = [-.16, .86, 0], handle = [.38, .85, 0];
    for (const [a, b] of [[hub, post], [post, handle], [handle, hub], [post, [-.54, .35, 0]], [[-.54, .35, 0], hub], [[.54, .35, 0], handle], [handle, [.32, 1.06, 0]]]) bar(k, [a, b], .019, paint);
    bar(k, [[.32, 1.06, -.26], [.32, 1.06, .26]], .016, iron);
    k.box('paint', -.29, .859, -.068, .245, .044, .136, dark);
  });
}
export function frontage(k, P) {
  verge(k); cycle(k); setSeed(11891); transformer(k); power(k); garden(k, P); lowGrowth(k, P);
  for (const [s, u, w] of [[24.8, 4.05, 1.37], [49.78, 5.15, 1.4], [117.69, 4.46, 1.46]]) {
    spot(k, s, u); cabinet(k, w, 1.31, '#9a9e97', 2, .28, s > 115);
  }
  spot(k, 58.22, 5.61);
  for (const x of [-.46, .46]) k.box('conc', x, -.18, -.07, .14, 1.34, .18, '#b29a76');
  for (const x of [-.68, .01]) {
    k.box('metal', x, .67, -.15, .674, .59, .32, '#c6bca2');
    k.box('metal', x + .073, .74, .17, .53, .45, .02, '#8b372e');
  }
  spot(k, 115.38, 3.41);
  k.box('conc', -.26, -.25, -1.01, .52, .87, 1.52, '#bdac8c');
  bloom(k, 0, .071, .526, .46, .39, '#403b25', '#a7a075');
  k.box('conc', .25, -.16, -.72, 2.36, .29, .21, '#907f68');
  for (const x of [3.65, 4.55]) k.box('conc', x, -.07, -.78, .54, .17, .45, '#a39987');
  spot(k, 107.8, 6.03);
  k.box('conc', -.22, -.26, -19.67, .22, .39, 19.67, '#756b57');
  k.box('conc', -.06, -.06, -19.7, .095, .24, 19.73, '#695b46');
  spot(k, 106.63, 8.7);
  for (const z of [0, -12.56]) bar(k, [[0, -.26, z], [0, 1.59, z]], .03, '#816342');
  local(k, 0, 0, 0, Math.PI / 2, () => washing(k, 0, 1.58, 0, 12.56, ['#857887','#ddd9ca','#366471','#bd7a90','#875866','#c6c8c0','#fcf2e4','#ae8486','#5b4653','#919390','#c35f48','#d38d85','#796d8d','#532c3f']));
  // The paths into the flats are narrowest and dirtiest at the mouths.
  // Colour the vertices of the real paving so the edges collect more sand
  // than the middle, even where that mesh covers the terrain texture.
  setSeed(59917);
  for (const [a,b,u,v,mat,color] of drives) {
    const g = paving(k, mat, [xy(a,u), xy(a,v)], [xy(b,u),xy(b,v)], driveRise, color, 14.5, RICH.on ? .21 : .41);
    const {position, color: tint} = g.attributes, base = new THREE.Color(color);
    const sand = new THREE.Color(mat === 'conc' ? '#75614c' : '#927457');
    const [e,n] = xy(a,u), [E,N] = xy(b,u);
    for (let i=0; i<position.count; i++) {
      const dx = position.getX(i)-e, dn = -position.getZ(i)-n;
      const across = (dx*(E-e) + dn*(N-n)) / (b-a);
      const into = (dx*(N-n) - dn*(E-e)) / (b-a);
      const margin = Math.min(across,b-a-across) + .13*Math.sin(5.2*into+a);
      const wet = .17*Math.sin(1.34*into+across) + rr(-.16,.19);
      const mix = Math.max(0, Math.min(1, .84 - margin*1.35 + wet + .18*Math.max(0,1-into/4)));
      const c = base.clone().lerp(sand,mix).multiplyScalar(rr(.8,1.06));
      tint.setXYZ(i,c.r,c.g,c.b);
    }
  }
}
