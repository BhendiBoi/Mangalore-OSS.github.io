// A length-prefixed JSON directory and aligned typed arrays. Arrays are
// views into the response, so reading a large mesh needs no second copy.
const types = { Float32Array, Float64Array, Uint8Array, Int8Array, Int32Array, Uint16Array, Uint32Array, Uint8ClampedArray };
const aligned = n => Math.ceil(n / 8) * 8;
export function unpack(buffer) {
  const size = new DataView(buffer).getUint32(0, true), start = aligned(4 + size);
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  const array = ([type, offset, length]) => new types[type](buffer, start + offset, length);
  return { data, array };
}
