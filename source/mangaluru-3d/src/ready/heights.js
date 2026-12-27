import { unpack } from './binary.js';

// Neighbouring samples usually have similar float bits. Undo the horizontal
// and vertical differences as integers so no rounding reaches the road.
export function readHeights(bytes) {
  const { data, array } = unpack(bytes), heights = {};
  for (const [name, [width, ref]] of Object.entries(data)) {
    const src = array(ref), n = width * (name === 'lamps' ? 225 : width);
    if (src.length !== n * 4) throw Error('different height grid');
    const words = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const d = src[i] | src[i+n] << 8 | src[i+2*n] << 16 | src[i+3*n] << 24;
      words[i] = d + (i % width ? words[i-1] : 0);
    }
    for (let i = width; i < n; i++) words[i] += words[i-width];
    heights[name] = new Float32Array(words.buffer);
  }
  return heights;
}
