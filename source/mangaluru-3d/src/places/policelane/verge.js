// The ground shows most clearly on either side of the blurred car. The bands
// and heaps are placed by view. The distribution of individual leaves,
// stones, bits of paper and blades within those patches is illustrative.
import * as THREE from 'three';
import { rr, pick, setSeed } from '../../surfaces.js';
import { groundHeight, terrainHeight } from '../../terrain.js';
import { xy, vergeLine, drives, driveRise } from './street.js';
import { bar, spot, damp, bloom, wash } from './details.js';
import { RICH } from '../../lean.js';

const litter = ['#a89f8a', '#7d6c5e', '#b4b09a', '#475786', '#6d757d', '#8d4a3b', '#6f6857', '#978d82'];
const mould = ['#4a3422', '#5c4026', '#6a4a2c', '#7a5a33', '#3f2f22', '#54432c', '#80643a', '#46382a', '#665239'];
const leaves = ['#785438', '#806339', '#a18340', '#a69752', '#7b7643', '#5a5636', '#805a47', '#503d2c'];
// Small folded shapes, lit individually, in a single mesh. Ground level
// is sampled at the centre of each one, including on the entrance slope.
function scatter(k) {
  const pos = [], colors = [], id = [], color = new THREE.Color();
  function flake(e, y, n, length, width, fold, a, paint) {
    const start = pos.length / 3, x = Math.cos(a), z = Math.sin(a);
    color.set(paint).multiplyScalar(rr(.67, 1.18));
    for (const [u, v, h] of [[-1, -.16, 0], [-.17, 1, .2], [1, .26, .07], [.18, -1, 0], [0, 0, 1]]) {
      pos.push(e + length * x * u - width * z * v, y + h * fold, -n + length * z * u + width * x * v);
      colors.push(color.r, color.g, color.b);
    }
    for (let j = 0; j < 4; j++) id.push(start + j, start + (j + 1) % 4, start + 4);
  }
  for (const [s, t, u, v, count, rubbish] of [
    [-3.4, 3.3, -4.5, 6.3, 940, .02], [1.01, 5.61, 6.2, 17.1, 580, .01],
    [-1.51, 2.66, -7.93, -3.58, 790, .16], [2, 11.6, -5.23, -3.22, 370, .05],
    [5.43, 18.36, 1.64, 5.61, 460, .01], [21, 37, -5.57, -3.24, 305, .06],
    [37.44, 51.49, -8, -3.05, 675, .03], [51.6, 57, 1.46, 5.14, 228, .04],
    [31, 42, 1.05, 4.77, 401, .025], [49, 52.75, 1.19, 5.56, 184, .045],
    [56, 69, 1.53, 5.1, 347, .025], [57, 85.1, -6.68, -2.57, 980, .04], [85, 100, -6.63, -2.34, 533, .07],
    [91, 108.36, 1.49, 6.87, 407, .01], [112.6, 116.8, -6.76, -3.43, 154, .06],
  ]) {
    for (let i = 0; i < count * (RICH.on ? 1 : .68); i++) {
      const a = rr(s,t), b = rr(u,v), [e,n] = xy(a,b);
      const raised = drives.some(([i,j,m,l]) => a >= i && a <= j && b >= m && b <= l);
      const y = raised ? terrainHeight(e,n) + driveRise : groundHeight(e,n), scrap = rr(0, 1) < rubbish, L = .014 + .073 * rr(0, 1) ** 1.55;
      flake(e, y + rr(.007, .019), n, L, L * (scrap ? .82 : .39), L * (scrap ? .49 : .19), rr(0, 6.28), pick(scrap ? litter : leaves));
    }
  }
  // Whole leaves, curled and mostly brown, lie everywhere under the crowns (pl120r, pl150l), with twigs and a few scraps.
  if (RICH.on) for (const [s,t,u,v,count] of [[-2.2,3,-7.6,-3.6,420],[36.6,52,-10.5,-3,2600],[52,64.5,-8,-2.8,1500],[64.6,85.6,-6.8,-2.6,4600],[84,107.5,2.2,6.9,3800],[7.6,26,1.6,6.6,700],[31,52,1.5,6.4,900],[56,78,1.7,6.4,1100],[115.6,130,2,4.6,900],[86,94.5,-6.8,-2.8,700]])
    for (let i = 0; i < count; i++) {
      const [e,n] = xy(rr(s,t), rr(u,v)), L = rr(.035,.085), green = i % 23 === 0, scrap = i % 71 === 0;
      flake(e, groundHeight(e,n) + rr(.008,.03), n, L * (i % 5 ? .8 : 1.15), L * rr(.3,.46), L * rr(.15,.55), rr(0,6.28), scrap ? pick(litter) : green ? '#747a3a' : pick(mould));
    }
  // Concentrations in the broken margins, pl075f and pl105l.
  for (const [s,t,u] of drives) for (const side of [-1,1]) {
    for (let i = 0; i < (RICH.on ? 264 : 98); i++) {
      const v = u + 10*rr(0,1)**1.5, shift = rr(.01,.73)**1.7;
      const [e,n] = xy(side < 0 ? s+shift : t-shift,v), l = rr(.009,.049);
      flake(e,terrainHeight(e,n)+driveRise+.007,n,l,l*rr(.35,.91),l*.38,rr(0,6.28),pick(leaves));
    }
  }
  // The old leaf carpet trails out past the posts. Small dark
  // fragments dominate, with occasional larger intact ochre leaves.
  for (const [s,t,u,v,count] of [[36.8,46.53,-9.6,-5.1,1990],[77.12,85.2,-6.5,-3.18,1600],
    [45.7,51.32,-8.23,-4.92,490],[86.6,94.45,-6.83,-4.05,456]]) {
    for (let j = 0; j < count*(RICH.on ? 1 : .35); j++) {
      const [e,n] = xy(rr(s,t),rr(u,v)), l = rr(.013,.079);
      flake(e, groundHeight(e,n)+.009, n, l, l*rr(.19,.57), l*.22, rr(0,6.28), pick(leaves));
    }
  }
  // The concrete has mostly fine grit, larger stones and windrows of
  // brown leaves at the sides. The scruffy margins thin out at the centre.
  const grit = ['#907352', '#b69b76', '#755443', '#a18056', '#c2a883', '#654936'];
  for (let j = 1; j < vergeLine.length; j++) {
    const [s,u] = vergeLine[j-1], [t,v] = vergeLine[j];
    for (const side of [-1, 1]) for (let i = 0; i < (t-s) * (RICH.on ? 43 : 15); i++) {
      const f = rr(0, 1), a = s + f * (t-s), edge = 2.26 + .21 * Math.sin(a * 1.91 + side);
      const shift = rr(-1, 1) ** 3 * (i % 7 ? .91 : 2.13);
      const [e,n] = xy(a, u + (v-u)*f + side*(edge + shift)), leaf = shift > -.46 && i % 8 === 0;
      const size = leaf ? rr(.032, .086) : rr(.006, .026);
      flake(e, groundHeight(e,n) + .012, n, size, size * (leaf ? .37 : .76), size * (leaf ? .17 : .44), rr(0, 6.28), pick(leaf ? leaves : grit));
    }
  }
  // The heap beside the steps in pl135r has a continuous, dark core.
  // Place the top layer on that same surface, including its uneven rim.
  const heap = (q, a) => {
    const r = q * (1 + .076*Math.cos(5*a) + .043*Math.sin(9*a));
    const [e,n] = xy(83 - 1.59*r*Math.sin(a), -5.26 + 1.34*r*Math.cos(a));
    const rise = .31*(1-q*q) + q*(1-q)*(.18*Math.sin(a*4) + .16*Math.cos(9*a+q*7));
    return [e, groundHeight(e,n) + rise + .005, -n];
  };
  const core = new THREE.BufferGeometry(), vertices = heap(0,0), indices = [];
  const rings = 10, slices = 42;
  for (let i = 1; i <= rings; i++) {
    for (let j = 0; j < slices; j++) {
      const current = 1 + slices*(i-1) + j, next = 1 + slices*(i-1) + (j+1)%slices;
      vertices.push(...heap(i/rings, 2*Math.PI*j/slices));
      if (i === 1) indices.push(0,current,next);
      else indices.push(current-slices,current,next, current-slices,next,next-slices);
    }
  }
  core.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
  core.setIndex(indices); core.computeVertexNormals(); k.frame(); k.add('paint',core,'#463627');
  const rot = ['#463d2c','#655749','#554331','#77604c','#302e27','#a18a69','#6f654b'];
  for (let i = 0; i < (RICH.on ? 1330 : 680); i++) {
    const q = Math.sqrt(rr(0,1)), [e,y,z] = heap(q, rr(0,6.28));
    const L = rr(.015,.086), scrap = i % 23 === 0;
    flake(e, y + rr(.002,.012), -z, L, L*rr(.29, .83), L*rr(.19,.62), rr(0,6.28), pick(scrap ? litter : rot));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(id); g.computeVertexNormals(); k.frame(); k.add('paint', g);
  spot(k, 82.11, -5.27, true);
  for (const [x, z] of [[-.19, -.04], [.59, .24]]) {
    const sack = new THREE.DodecahedronGeometry(.35, 1);
    sack.scale(1.48, .36, .78); sack.rotateY(.6 + x); sack.translate(x, .216, z); k.add('plaster', sack, '#302d29');
  }
  k.box('conc', -2.29, -.16, -.84, 1.05, .58, .69, '#877665');
}
// Dead palm leaf lying diagonally beside the gate, pl045b and pl045r.
function fallen(k) {
  spot(k, 1.81, -6.15, true);
  const h = groundHeight(...xy(1.81, -6.15));
  const contact = (x, z, y) => [x, groundHeight(...xy(1.81 - x, -6.15 + z)) - h + y, z];
  for (let i = 0; i < 2; i++) {
    const b = i * .38;
    bar(k, [contact(0, b, .058), contact(1.21, b + .46, .127), contact(2.67, b + .68, .065)], .029, '#8e7348');
    for (let j = 1; j < 35; j++) for (const sign of [-1, 1]) {
      const t = j / 35, x = t * 2.64, z = b + .72 * t ** .71, w = Math.sin(t * Math.PI) * sign;
      bar(k, [contact(x, z, .058 + .069 * Math.sin(t * Math.PI)), contact(x + .19, z + w * .27, .066), contact(x + .52, z + w * rr(.35, .63), .021)], .014, pick(leaves));
    }
  }
}
function oldWall(k, s, end, u, h) {
  spot(k, end, u, true);
  const W = end - s;
  k.box(RICH.on ? 'conc' : 'algae', 0, -.34, .114, W, h + .33, .037, RICH.on ? '#766e5a' : '#c5bca4');
  wash(k, 0, -.3, .151, W, h + .29, '#5e5746', { blotch: .8, top: h, foot: 0, mildew: 1.7, splash: 1.1, reach: h * .75, soot: '#36362a', green: '#4c552f', seed: s + 200 });
  k.box('conc', -.01, h - .075, -.145, W + .02, .106, .32, '#4b4e31');
  for (let x = .06; x < W; x += 2.54) {
    k.box('conc', x, -.29, .145, .085, h + .32, .059, '#877e6c');
    damp(k, x, h - .041, .156, Math.min(2.5, W-x), h * .64, '#3f4230', RICH.on ? .5 : 1.26);
  }
  // pl135r and pl045r. A broken dark cap, pale areas in the middle,
  // moss coming up at the base. The cap runs through the panel joints.
  for (let x = 0; x < W - .12;) {
    const w = Math.min(W-x, rr(.52, 1.86)), d = rr(.16, .63) * Math.min(h,1.62);
    bloom(k, x+w/2, h-d*.51, rr(.17,.18), w, d, '#333426', '#69694b');
    bloom(k, x+w/2, .085, rr(.17,.18), w, rr(.18,.68), '#4a452e', '#7d7951');
    x += w * .81;
  }
}
export function verge(k) {
  setSeed(62193);
  scatter(k); fallen(k);
  oldWall(k, -2.39, 10.36, -8.18, 3.2);
  oldWall(k, 10.36, 21, -9.85, 3.17);
  oldWall(k, 64.53, 85.04, -6.96, 1.39);
  spot(k, 10.36, -8.18, true);
  k.box('algae', -.096, -.45, -1.67, .2, 3.64, 1.67, '#726e5b');
  // Narrow slabs below the pale wall and through the gap to the yard.
  for (const [s, u, r] of [[1.89, 4.76, .35], [11.36, 4.45, .34]]) {
    spot(k, s, u);
    const lid = new THREE.CylinderGeometry(r, r, .068, 30);
    lid.translate(0, .013, 0); k.add('conc', lid, '#827565');
    const rim = new THREE.TorusGeometry(r - .014, .014, 5, 28);
    rim.rotateX(Math.PI / 2); rim.translate(0, .046, 0); k.add('metal', rim, '#6d6659');
  }
}
