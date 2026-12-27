import { unpack } from './binary.js';

// Solid channels cost one byte. Colour stores red and blue relative to
// green. Restore modulo 256 before handing the result to ImageData.
export function readTextures(bytes) {
  const { data, array } = unpack(bytes), out = {};
  for (const [name, [length, layers]] of Object.entries(data)) {
    const q = out[name] = {};
    for (const [k, channels] of Object.entries(layers)) {
      const a = q[k] = new Uint8ClampedArray(length);
      for (const c of [1, 0, 2, 3]) {
        const ref = channels[c], plane = typeof ref === 'number' ? null : array(ref);
        const relative = k === 'map' && (c === 0 || c === 2);
        for (let i = 0; i < length; i += 4)
          a[i+c] = ((plane ? plane[i/4] : ref) + (relative ? a[i+1] : 0)) & 255;
      }
    }
  }
  return out;
}
