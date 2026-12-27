// Loaded by the entry point, while the fonts and main program are in flight.
import files from './phone/files.js';
const pending = new Map();
export function request(name) {
  if (!pending.has(name)) pending.set(name, (async () => {
    try {
      const [url, integrity] = files[name];
      const r = await fetch(url, { integrity, signal: AbortSignal.timeout(12000) });
      return r.ok ? await r.arrayBuffer() : null;
    } catch { return null; }
  })());
  return pending.get(name);
}
export function start() {
  request('traffic');
  request('vehicles');
  request('town');
  request('streets');
  request('heights');
  request('textures');
}
