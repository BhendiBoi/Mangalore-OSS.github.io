export function pack(build) {
  const blocks = [];
  let at = 0;
  function array(a) {
    const ref = [a.constructor.name, at, a.length];
    const pad = (8 - a.byteLength % 8) % 8;
    blocks.push(Buffer.from(a.buffer, a.byteOffset, a.byteLength), Buffer.alloc(pad));
    at += a.byteLength + pad;
    return ref;
  }
  const header = Buffer.from(JSON.stringify(build(array)));
  const length = Buffer.alloc(4);
  length.writeUInt32LE(header.length);
  return Buffer.concat([length, header, Buffer.alloc((8 - (4 + header.length) % 8) % 8), ...blocks]);
}
