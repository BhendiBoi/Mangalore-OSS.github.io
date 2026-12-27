import { sheet } from '../people/paint.js';

// Use the same painter as the synchronous cache miss. A slow or missing
// worker leaves the regular first call to sheet() in charge.
export function paintCloth(size) {
  return new Promise(resolve => {
    const w = new Worker(new URL('./cloth.worker.js', import.meta.url), { type: 'module' });
    const timer = setTimeout(stop, 6000);
    function stop() { clearTimeout(timer); w.terminate(); resolve(); }
    w.onerror = stop;
    w.onmessage = ({ data }) => {
      try { sheet(size, data); } finally { stop(); }
    };
    w.postMessage(size);
  }).catch(() => {});
}
