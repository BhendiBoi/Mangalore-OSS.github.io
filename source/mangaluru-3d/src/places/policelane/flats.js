import { win, ac, tank } from '../../route/parts.js';
import { shade, windowAt, pipe, damp, bloom, wash, washing, cloth, start, end, bars, chalk, dark, rust } from './details.js';

const cream = '#eeeade', pink = '#e4bbae', leaf = '#42694e';
const drain = (k, x, h, z = 0) => {
  damp(k, x - .32, h, z, .62, h, '#6d624f', 1.45);
  pipe(k, x, z, h, '#a39980');
};
function door(k, x, y, z, c) {
  k.box('dark', x - .055, y, z, 1.06, 2.26, .055, dark);
  k.box('wood', x, y, z + .053, .95, 2.21, .051, c);
  for (const a of [.07, .51]) for (const t of [.09, 1.12]) k.box('wood', x + a, y + t, z + .1, .37, .96, .03, c);
  k.box('metal', x + .82, y + .91, z + .125, .049, .18, .045, chalk);
}
function stair(k, x, z, w, n, rise = .16) {
  for (let i = 0; i < n; i++) k.box('conc', x, -.24, z + i * .295, w, .24 + (n - i - 1) * rise, .295, i % 2 ? '#887e6d' : '#9a8f7e');
}
// pl045l / pl060l. Six short openings per floor, the pairs in the middle
// half a level apart. Pipe joints and blackened concrete follow the photographs.
export function peach(k, b, h) {
  const [L, D] = start(k, b, h, 5161), C = '#ffdbb9', H = 9.56, m = L / 2, w = m - 1.02;
  k.box('plaster', 0, -2.35, -D, L, H + 2.35, D - 1.32, C);
  k.box('plaster', w, -.35, -1.32, 2.04, H, .06, '#d1ac91'); wash(k, w, -.35, -1.26, 2.04, H, '#d9b598', { mildew: .8, seed: 9 });
  for (const offset of [0, L - w]) {
    const second = offset > 0;
    k.box('plaster', offset, -.7, -1.32, w, H + .7, 1.32, C);
    wash(k, offset, -.6, 0, w, H + .6, '#ffdcbc', { foot: .1, mildew: .74, splash: .95, reach: 1.7, seed: second ? 5 : 2 });
    k.box('plaster', offset - .03, -.63, -.14, w + .06, .73, .16, '#886344');
    for (let j = 0; j < 5; j++) bloom(k, offset + .55 + 1.18 * j, .18, .026 + j * .001, 1.49, .44 + .16 * (j % 2), '#534a2e', '#caa782');
    k.box('conc', offset - .55, H, -D - .5, w + 1.1, .17, D + 1.25, '#b8aa96');
    k.box('sheet', offset - .63, H + .17, -D - .59, w + 1.26, .061, D + 1.44, '#62605b');
    for (const y of [1.52, 4.65, 7.79]) {
      for (const [u, width] of [[2.3, .92], [3.53, .59], [4.93, .64]]) {
        const x = offset + (second ? w - u : u) - width * .5;
        win(k, x, y, width, .54, { frame: '#8f765d', nx: width < .7 ? 1 : 2, glass: '#383638' });
        if (width < .7) for (let j = 1; j < 5; j++) k.box('metal', x, y + .105 * j, .094, width, .049, .047, '#604e3c', [.28, 0, 0]);
      }
      for (const [x, a] of [[1.52, 2.43], [4.03, 1.7]]) shade(k, offset + (second ? w - x - a : x), y + .64, 0, a, '#94856b', true, .66);
    }
    const p = offset + (second ? w - 3.99 : 3.99);
    for (const v of [p, offset + (second ? w - .24 : .24)]) {
      damp(k, v - .2, 8.22, 0, .57, 8.13, '#664f3f', 2);
      pipe(k, v, 0, 9.44, '#c0ab8b', .063, second ? 1 : -1);
    }
    damp(k, offset, .035, .024, w, -.54, '#705d45');
    // Dark rims just above the sill and in the wet strips by the pipes.
    for (const y of [2.26, 5.39, 8.53]) {
      const x = offset + (second ? .52 : 1.55);
      damp(k, x, y, .031, 3.71, -.28, '#817454', 1.14);
    }
  }
  for (const [x, y, w, f] of [[.28, 5.34, 1.01, 4.7], [.79, 3.26, 1.12, 3.26], [8.14, 1.32, 1.44, 1.09], [10, 4.53, .55, 4.5]]) damp(k, x, y, .026, w, f, '#766456', 2.15);
  for (const [x, y, w, h] of [[.64, 1.42, 1.21, 2.7], [1.32, 3.87, 1.23, 1.82], [2.28, 2.54, 2.17, .99],
    [4.67, 2.35, 1.82, .76], [9.97, 3.48, .64, 4.12], [12.87, 5.29, 1.07, 1.95]]) bloom(k, x, y, .031, w, h, '#645a43', '#c8ae91');
  for (const y of [.82, 3.82, 6.61]) for (const x of [m - .92, m + .09]) win(k, x, y, .78, .97, { nx: 1, z: -1.26, frame: '#806656' });
  for (const y of [2.02, 4.98, 7.94]) shade(k, w, y, -1.27, 2.05, '#8e765d', true, .96);
  k.box('conc', w, 9.37, -D, 2.04, .2, D, '#847966');
  k.box('plaster', m - 1.24, 9.55, -8, 2.48, 1.77, 3.2, '#cba384');
  k.box('conc', m - 1.45, 11.32, -8.23, 2.9, .18, 3.65, '#868172');
  // North return seen from the entrance. Outer landings, washing, red stair bay.
  end(k, b, h, true, width => {
    const M = width / 2;
    k.box('plaster', M - 1.14, -1.4, 0, 2.28, 11.33, .54, '#a6513c');
    for (const y of [.14, 3.23, 6.41]) {
      for (const x of [1.24, width - 2.67]) windowAt(k, x, y + .99, 0, 1.19, 1.24, { hood: rust });
      for (const x of [3.27, M + 1.23]) {
        k.box('dark', x, y, 0, 3.04, 2.82, .05, '#4c372c');
        k.box('conc', x - .08, y, .04, 3.19, .14, 1.15, C);
        if (y > 1) k.box('plaster', x, y + .14, 1.07, 3.05, .86, .12, C);
        if (y === 3.23) washing(k, x, y + 2.31, .88, 3, ['#6c4a49', '#d2d3cc', '#4b5368']);
      }
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) k.box('dark', M - .92 + i * .33, y + 1.18 + j * .29, .536, .19, .19, .029, '#553027');
    }
    pipe(k, width - .42, 0, H, '#b49670');
  });
  end(k, b, h, false, width => { for (const y of [1, 4.1, 7.28]) for (const x of [2.4, 5.2, width - 4.2]) windowAt(k, x, y, 0, 1.16, 1.22, { hood: rust }); });
}
// pl075l / pl090l / pl105l. Central stair, very deep parapet, two
// neighbouring doors back under the slab. The balcony is open at the sides.
export function rose(k, b, h) {
  const [L, D] = start(k, b, h, 5162), m = L * .5, w = 3.68;
  k.box('plaster', 0, -.62, -D, L, 6.94, D - .63, pink);
  wash(k, w, -.6, -.63, L - 2 * w, 6.9, '#ffd6c7', { foot: -.1, mildew: .45, splash: .8, reach: 1, seed: 17 });
  for (const x of [0, L - w]) {
    k.box('plaster', x, -.46, -.63, w, 6.85, .63, pink); wash(k, x, -.46, 0, w, 6.8, '#ffd9ca', { foot: -.1, mildew: .42, reach: 1, seed: x + 3 });
    for (const y of [1.11, 4.12]) windowAt(k, x + 1.06, y, 0, 1.25, 1.29, { hood: rust });
    k.box('conc', x - .37, 6.32, -D - .26, w + .74, .83, D + .79, '#d6a498');
    wash(k, x - .37, 6.32, .53, w + .74, .83, '#f0d3c6', { blotch: .55, mildew: 1.5, splash: .2, reach: 1.6, soot: '#5d564c', seed: x + 13 });
    damp(k, x - .37, 7.14, .53, w + .74, .81, '#877464', 1.7);
    for (const u of [.31,1.58,2.77]) bloom(k, x+u, 6.84, .544, 1.18, .5, '#75675a', '#c09487');
  }
  for (const x of [w + .52, L - w - 2.03]) {
    for (const y of [1.03, 3.86]) windowAt(k, x, y, -.63, 1.54, 1.27, { nx: 3, hood: y > 3 ? rust : false });
  }
  k.box('plaster', w, 6.29, -D, L - 2 * w, .59, D, '#d1a396');
  damp(k, w, 6.88, 0, L - w * 2, .61);
  for (const s of [-1, 1]) {
    const x = m + s * 2.37 - .48;
    door(k, x, .34, -.63, '#714c35'); stair(k, x - .28, -.57, 1.53, 4);
    k.box('plaster', m + 1.31 * s - .16, -.38, -.63, .32, 3.1, 2.43, pink);
    win(k, x, 3.98, .94, 1.26, { frame: '#e5ddd0', z: -.63 });
    pipe(k, m + s * (m - w - .18), -.63, 6.32, '#93705c');
  }
  k.box('dark', m - 1.14, .3, -.63, 2.28, 2.51, .1, '#372921');
  stair(k, m - 1.45, 1.81, 2.9, 4);
  k.box('conc', m - 1.44, -.28, -.56, 2.88, .61, 2.39, '#a48c73');
  bars(k, m - 1.13, .33, 1.67, 2.26, 2.39, '#755a41', .205, .23);
  for (let i = 0; i < 2; i++) k.box('metal', m - 1.11 + 1.12 * i, .34, 1.725, 1.09, .62, .06, leaf);
  k.box('conc', m - 3.08, 2.6, -.63, 6.16, .15, 2.59, '#a87c70');
  k.box('plaster', m - 3.08, 2.75, 1.81, 6.16, 1.8, .15, '#daab9d');
  wash(k, m - 3.08, 2.75, 1.96, 6.16, 1.8, '#ffd8c9', { mildew: 1.35, splash: .15, reach: 1.5, soot: '#4b443b', seed: 21 });
  damp(k, m - 3.08, 4.55, 1.96, 6.16, 1.82, '#715447', 2.22);
  for (const x of [m - 2.72, m - 1.33, m + 1.71, m + 2.57]) bloom(k, x, 3.72, 1.968, .78, 1.64, '#645649', '#c69989');
  for (const v of [-3.08, 2.93]) k.box('plaster', m + v, 2.75, -.63, .15, 1.8, 2.44, pink);
  k.box('plaster', m - 1.22, 2.75, -.63, 2.44, 4.68, 1.36, '#b88574');
  k.box('dark', m - 1.1, 4.01, .73, 2.2, 1.71, .035, '#28443c');
  k.box('conc', m - 3.19, 5.64, -.64, 6.38, .16, 2.65, '#c79686');
  for (const [x, W, H, z] of [[-3.18, 1.62, 1.21, 2], [-1.56, 3.12, 1.58, 2.17], [1.56, 1.62, 1.21, 2]]) {
    k.box('plaster', m + x, 5.8, .16, W, H, z - .16, pink);
    wash(k, m + x, 5.8, z, W, H, '#f2d2c5', { mildew: 1.45, splash: .1, reach: 1.7, soot: '#564e45', seed: x + 31 });
    damp(k, m + x, 5.8 + H, z, W, H, '#775e54', 2.5);
    k.box('conc', m + x, 5.8 + H, .12, W, .083, z - .08, '#7b5748');
  }
  washing(k, m - 2.81, 5.21, 1.76, 2.56, ['#dad7cc', '#514041', '#c2b9ae', '#77838b']);
  ac(k, 1.88, 6.74, .58, .92);
  for (const north of [true, false]) end(k, b, h, north, width => {
    for (const y of [1.03, 4.11]) for (const x of [2.25, 5.3, 9.8]) windowAt(k, x, y, 0, 1.09, 1.25, { hood: rust, open: x === 5.3 && y > 3 });
    pipe(k, width * .49, 0, 6.31, '#ac907d');
    damp(k, 0, 7.15, .37, width, .84);
  });
}

// pl105l to pl165b. The main structural bays repeat. The two returns,
// number of windows and things hanging in the balconies differ.
export function whiteFlats(k, b, h, south) {
  const [L, D] = start(k, b, h, south ? 5164 : 5163), H = 9.54, base = '#c9b698', C = '#ebe9dc';
  const bays = [0, 3.64, 6.95, L - 6.95, L - 3.64, L], line = 3.72;
  function face(x, w, z) {
    k.box('plaster', x, -.55, -D, w, line + .55, D + z, base);
    k.box('plaster', x, line, -D, w, H - line, D + z, C);
    k.box('conc', x, -.5, z, w, .54, .03, '#988263');
    const o = { top: H, foot: 0, seed: x + (south ? 40 : 60), reach: 3.1 };
    wash(k, x, -.55, z, w, line + .55, '#dcc8a2', { ...o, mildew: .8, splash: 1, reach: 6 }); wash(k, x, line, z, w, H - line, '#f1efe4', { ...o, mildew: .5, splash: 0, soot: '#77746a' });
  }
  for (let i = 0; i < 5; i++) {
    const x = bays[i], W = bays[i + 1] - x, balcony = i === 1 || i === 3, mid = i === 2;
    const z = balcony ? -1.05 : mid ? 0 : .18, top = mid ? 9.91 : balcony ? 10.02 : 10.44;
    face(x, W, z);
    // Each bay ends at a different height. Keep the wash and the smaller
    // grey patches inside their own face, even on the two recessed bays.
    const cap = balcony ? .59 : .62, band = top - H;
    for (const q of [.27,.72]) bloom(k, x + q*W, top-band*.48, cap+.009, W*.48, band*.81, '#756f60', '#d2cdbd');
    if (!balcony) {
      for (let j = 0; j < 3; j++) {
        const y = .96 + j * 3.12;
        for (const u of mid ? [W * .25, W * .75] : [i === 0 ? W - 1.1 : 1.07]) {
          windowAt(k, x + u - .45, y, z, .92, 1.27, { hood: '#c4b8a0', moss: j === 0, grille: j === 0 });
        }
      }
      k.box('conc', x - (i ? 0 : .43), H, -D - .34, W + (mid ? 0 : .43), top - H, D + .96, mid ? '#d2cdbc' : '#d8d6ca');
      damp(k, x, top-.022, .62, W, top-H, '#928d7c', 1.76);
      if (!mid) {
        const j = i === 0 ? x + .08 : x + W - .56;
        damp(k, j, 9.5, z, .45, 9.3, '#918776', 1.73);
        damp(k, j - (i ? .84 : 0), .04, z, 1.18, -.56, '#76624c');
      }
    } else {
      const green = south && i === 1, front = .56, entry = south ? i === 3 : i === 1;
      for (let j = 0; j < 3; j++) {
        const y = j * 3.13;
        if (!j && !entry) windowAt(k, x + .89, 1.05, z, 1.45, 1.21, { hood: false, nx: 3 });
        else {
          k.box('dark', x + .27, y + .02, z, W - .54, 2.71, .04, '#34312c');
          door(k, x + .42, y + .06, z + .05, '#615043');
          win(k, x + 1.64, y + .96, 1.06, 1.16, { z: z + .045, frame: '#ada899' });
        }
        k.box('conc', x, y - .18, z, W, .2, front - z, '#bcb49a');
        if (j) {
          const A = j === 1 ? line - y : .01;
          if (j === 1) k.box('plaster', x, y, front - .15, W, A, .15, base);
          k.box('plaster', x, y + A, front - .15, W, 1.05 - A, .15, green && j === 1 ? '#d8e6d5' : C);
          for (const v of [x, x + W - .135]) k.box('plaster', v, y + .05, z, .135, 2.96, front - z - .15, green && j === 1 ? '#79ae93' : C);
          k.box('conc', x, y + 2.38, z, W, .64, front - z, '#d2ccb9');
          damp(k, x, y + 1.04, front, W, .96, '#988771', .62);
        }
      }
      k.box('plaster', x, 9.2, -D, W, top - 9.2, D + .59, '#d3cebc');
      damp(k, x, top-.026, .59, W, .75, '#918b7a', 1.71);
      if (green) {
        washing(k, x + .13, 5.34, .41, W - .26, ['#b2aba2', '#425363', '#e3ddd2', '#bbbdac', '#e1d5bc']);
        cloth(k, x + W - .87, 4.2, .65, .56, .78, '#cea494');
        washing(k, x + .45, 8.19, .43, 2.35, ['#69383e', '#e3dfd8', '#39394d']);
      } else if (!south && i === 3) {
        cloth(k, x + .12, 5.48, .54, W - .2, .58, '#2b5696', .32);
        cloth(k, x + 1.85, 5.13, .72, .87, 2.58, '#214a91', .28);
        washing(k, x + .08, 8.12, .48, 2.92, ['#cd7745', '#b6a879', '#f0d7b3']);
      } else washing(k, x + .16, south ? 2 : 8.14, .2, W - .32, ['#d3d0c8', '#654655', '#ba4241', '#635873']);
    }
  }
  for (const x of [3.53, 7.07, L - 7.09, L - 3.53]) drain(k, x, H, x === 3.53 || x === L - 3.53 ? .18 : 0);
  for (const x of [1.1, L - 1.17]) {
    bloom(k, x, 3, .204, 1.86, 1.07, '#a18e73', '#cdc3ad');
    bloom(k, x, .31, .213, 1.99, .84, '#846048', '#baa581');
  }
  if (!south) bloom(k, L - .54, 5.33, .216, .94, 6.72, '#544c41', '#b5ac92');
  // Raised stair head at the side. The three broad grey bands wrap round its corners.
  const around = (x, y, w, z) => {
    k.box('glass', x, y, z, w, 1.19, .052, '#687173');
    for (let i = 0; i <= 4; i++) k.box('metal', x + i * w / 4, y, z + .049, .055, 1.19, .04, ironGrey);
    k.box('conc', x - .08, y + 1.17, z, w + .18, .16, .21, '#908a7c');
  };
  const ironGrey = '#575953';
  for (const north of [true, false]) end(k, b, h, north, width => {
    const inner = north === south, m = width / 2, o = { top: H, foot: 0, seed: (north ? 71 : 83) + (south ? 4 : 0) };
    wash(k, 0, -.55, 0, width, line + .55, '#dcc8a2', { ...o, mildew: .8, splash: 1, reach: 6 }); wash(k, 0, line, 0, width, H - line, '#f1efe4', { ...o, mildew: .55, splash: 0, soot: '#77746a', reach: 3 });
    k.box('conc', 0, H - .11, -.07, width, .74, .46, '#d8d4c5');
    damp(k, .1, H + .63, .39, width - .2, .85, '#6d6659', 1.07);
    for (const y of [.96, 4.08, 7.2]) for (const x of [m - 6.73, m - 4.53, m + 3.35, m + 5.76]) {
      windowAt(k, x, y, 0, .91, 1.24, { hood: '#c9c0ab', grille: y < 1 });
    }
    if (inner) {
      k.box('plaster', m - 1.85, -.41, 0, 3.7, 11.84, 1.01, C);
      k.box('plaster', m - 1.87, -.38, 0, 3.74, 4.1, 1.05, base);
      k.box('dark', m - .86, 0, 1.05, 1.72, 2.43, .04, '#3a342d');
      for (const y of [2.77, 5.86, 8.95]) {
        around(m - 1.85, y, 3.7, 1.07);
        for (const s of [-1, 1]) k.box('glass', m + (s === 1 ? 1.87 : -1.93), y, 0, .06, 1.19, 1.09, '#5d6565');
      }
      k.box('conc', m - 2.08, 11.43, -2.63, 4.16, .25, 4.02, '#b9b6aa');
      if (!south) ac(k, 4.1, 2.41, .04, 1.06);
    }
    pipe(k, north ? width - .68 : .67, 0, 9.34, '#b3a995');
  });
}
// The blank wall and stilt floor seen from pl165. Open between columns.
export function high(k, b, h) {
  const [L, D] = start(k, b, h, 5165);
  for (const x of [0, 4.19, 8.3, 12.35, L - .54]) for (const z of [-D, -D / 2, -.55]) {
    k.box('conc', x, -.35, z, .54, 3.32, .55, '#dccdb5');
    for (let y = .07; y < 1.23; y += .34) k.box('paint', x - .017, y, z - .018, .574, .14, .59, '#54504a', [0, 0, -.2]);
  }
  // The wall facing the lane has two tall, almost blank bays and a
  // recessed stack of windows in the middle (pl165lu). The air conditioner
  // and sheltered openings on the north return show through the mango in t34.
  const cream = '#eee5d1';
  k.box('plaster', 0, 2.97, -D, L, 15.58, D - .64, cream);
  for (const [x, w] of [[0, 5.34], [10.26, L - 10.26]]) {
    k.box('plaster', x, 2.97, -.64, w, 15.58, .64, cream);
    k.box('conc', x - .31, 18.55, -D - .33, w + .62, .60, D + .86, '#ddd4bf');
  }
  k.box('conc', 5.65, 18.55, -D - .33, 4.3, .46, D + .28, '#e1d7c6');
  k.box('plaster', 5.77, 19.01, -5.42, 3.15, 1.91, 4.87, '#e5dcc9');
  k.box('conc', 5.51, 20.92, -5.68, 3.67, .17, 5.4, '#c2b9a7');
  for (let i = 0; i < 5; i++) {
    const y = 3.84 + i * 3.06;
    for (const x of [6.41, 7.72]) windowAt(k, x, y, -.64, 1.12, 1.44, { grille: true, hood: false });
    shade(k, 6.09, y + 1.55, -.64, 3.1, '#e2d9c8', false, .82);
    if (!i) windowAt(k, 11.39, y, 0, 1.29, 1.31, { grille: true });
  }
  end(k, b, h, true, width => {
    for (let i = 0; i < 5; i++) {
      const y = 3.84 + i * 3.06;
      for (const x of [2.28, 4.04, width - 4.48]) windowAt(k, x, y, 0, 1.12, 1.39, { hood: '#ded4be', grille: true });
      k.box('dark', 6.46, y - .42, .015, 2.79, 2.35, .036, '#484237');
      k.box('conc', 6.32, y - .66, 0, 3.07, .24, .93, '#d7ceb9');
      k.box('plaster', 6.41, y - .42, .73, 2.89, .93, .17, cream);
      for (const x of [6.37, 9.16]) k.box('plaster', x, y - .42, 0, .18, 2.83, .91, cream);
    }
    ac(k, width - 3.19, 3.77, .05, .86);
    pipe(k, 9.62, 0, 18.55, '#baa98e');
  });
}

// Beyond the two drives. The matching parapets, stair glazing and
// two-tone end walls show in the gaps, especially pl120l and pl165l.
// The hidden lengths between those fragments are estimates.
export function inner(k, b, h, south) {
  const [L, D] = start(k, b, h, south ? 5195 : 5194), H = south ? 10.36 : 10.22, C = '#e0dece';
  k.box('plaster', 0, -.62, -D, L, 4.12, D, '#c6b294');
  k.box('plaster', 0, 3.5, -D, L, H - 4.32, D, C);
  k.box('conc', -.42, H - .82, -D - .36, L + .84, .82, D + .94, '#b8b29f');
  damp(k, -.34, H, .58, L + .68, .84, '#696456');
  for (const [x, w] of [[.86, 1.07], [L - 4.76, 1.24], [L - 2.92, 1.09]]) {
    for (const y of [1.01, 4.21, 7.19]) windowAt(k, x, y, 0, w, 1.23, { hood: '#cbc2aa', grille: true });
  }
  for (const x of [.36, L - .47]) pipe(k, x, 0, H - .76, '#a09685');
  end(k, b, h, south, width => {
    for (const x of [1.43, 3.87, width - 5.19, width - 2.48]) {
      for (const y of [1.03, 4.18, 7.12]) windowAt(k, x, y, 0, 1.11, 1.29, { hood: '#c2b9a2', moss: true });
    }
    const a = width / 2 - 1.55;
    k.box('plaster', a, 0, 0, 3.1, H + .92, .91, C);
    k.box('conc', a - .16, H + .51, -.18, 3.42, .61, 1.42, '#aaa38f');
    for (const y of [2.78, 5.81, 8.86]) {
      k.box('glass', a + .04, y, .92, 3.02, 1.27, .066, '#687472');
      bars(k, a + .07, y, .987, 2.97, 1.27, '#50544e', .48, 1.32);
    }
    pipe(k, a - .19, 0, 9.84, '#958e7e');
  });
  end(k, b, h, !south, width => {
    for (const x of [1.38, 4.41, width - 4.19, width - 2.56]) {
      for (const y of [1.02, 4.09, 7.23]) windowAt(k, x, y, 0, .93, 1.19, { hood: '#c3b699' });
    }
    pipe(k, width - 5.23, 0, H - .81, '#9d8e74');
  });
  for (const x of south ? [3.39, 5.37] : [L - 3.76]) tank(k, x, H, -2.13, .52, .78);
}
