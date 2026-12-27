// Record the two atlas drawings as vector pictures. Keep font choice,
// antialiasing and the glass test on the device that displays them.
export function recordingCanvas() {
  globalThis.Path2D = class {
    constructor() { this.path = []; }
  };
  for (const k of ['moveTo', 'lineTo', 'closePath', 'arc', 'ellipse', 'rect', 'quadraticCurveTo', 'bezierCurveTo'])
    Path2D.prototype[k] = function (...args) { this.path.push([k, ...args]); };
  globalThis.ImageData = class {};
  globalThis.document = { createElement() {
    const ops = [], canvas = { ops, width: 0, height: 0, getContext: () => ctx };
    const ctx = new Proxy({}, {
      get(t, k) {
        if (k === 'canvas') return canvas;
        // Select the entire shell. The real alpha test runs after replay.
        if (k === 'getImageData') return (_, __, w, h) => ({ data: new Uint8ClampedArray(w * h * 4).fill(128) });
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return (...args) => {
          const stops = [];
          return { gradient: [k, ...args], stops, addColorStop(...stop) { stops.push(stop); } };
        };
        return t[k] ?? ((...args) => {
          while (args.length && args.at(-1) === undefined) args.pop();
          ops.push([k, ...args]);
        });
      },
      set(t, k, v) { ops.push(['=', k, v]); t[k] = v; return true; }
    });
    return canvas;
  } };
}
