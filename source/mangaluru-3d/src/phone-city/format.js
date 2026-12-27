// The directory names views into the response. No vertex loop on the phone.
const types = { Int16Array, Int8Array, Uint8Array, Uint16Array, Uint32Array, Float32Array };
const align = n => Math.ceil(n / 4) * 4;
export function writer() {
  const blocks = [], bySize = new Map();
  let size = 0;
  function put(a) {
    // Different paint colours often share a whole vehicle or wheel mesh.
    // Reuse a directory entry only for an exact byte-for-byte match.
    const bytes = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
    const candidates = bySize.get(bytes.length) || [];
    for (const b of candidates) {
      if (b.field[0] === a.constructor.name && bytes.every((v, i) => v === b.bytes[i])) return b.field;
    }
    const field = [a.constructor.name, size, a.length];
    candidates.push({ bytes, field });
    bySize.set(bytes.length, candidates);
    blocks.push(bytes);
    size += align(a.byteLength);
    return field;
  }
  function finish(data) {
    const header = new TextEncoder().encode(JSON.stringify({ version: 1, size, ...data }));
    let pos = align(4 + header.length);
    const bytes = new Uint8Array(pos + size);
    new DataView(bytes.buffer).setUint32(0, header.length, true);
    bytes.set(header, 4);
    for (const b of blocks) { bytes.set(b, pos); pos += align(b.length); }
    return bytes;
  }
  return { put, finish };
}

export function read(buffer) {
  const n = new DataView(buffer).getUint32(0, true), start = align(4 + n);
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, n)));
  if (data.version !== 1 || data.size !== buffer.byteLength - start) throw Error('Wrong phone city file');
  const get = ([type, offset, count]) => new types[type](buffer, start + offset, count);
  return { data, get };
}
