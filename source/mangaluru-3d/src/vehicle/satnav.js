// The map on the screen of a car. It shows the street one is really on, turned the way one drives: the same shapes as the round map in the corner (src/ui/map.js), which hands over its drawing here.
// Every cabin with such a screen calls `satnav(canvas context, texture)` once and the result in every update; only the cabin somebody sits in is updated, so only one is ever drawn.
/** paint(x, w, h, {k, y}): draws the map round the vehicle into a canvas, k = pixels for a metre, y = how far down the vehicle stands. where(): {e, n, h, name}. Both are set by src/main.js; without them the picture the cabin came with stays. */
export const NAV = { paint: null, where: null };
const EVERY = 180; // milliseconds between two pictures: a real one is no faster
export function satnav(x, t, { left = 0, metres = 150 } = {}) {
  let due = 0, last = ''; const { width: w, height: h } = x.canvas;
  return () => { const now = performance.now(); if (!NAV.paint || now < due) return; due = now + EVERY; const me = NAV.where?.(); if (!me) return; const key = `${me.e.toFixed(0)},${me.n.toFixed(0)},${me.h.toFixed(2)},${me.name}`; if (key === last) return; last = key;
    x.save(); x.beginPath(); x.rect(left * w, 0, (1 - left) * w, h); x.clip(); NAV.paint(x, w * (1 + left), h, { k: h / metres, y: 0.68, at: me });
    if (me.name) { const s = h * 0.1; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = 'hsla(210, 40%, 8%, .82)'; x.fillRect(left * w, h - s * 1.7, w, s * 1.7); x.font = `600 ${s}px Poppins, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'hsla(205, 30%, 92%, 1)'; x.fillText(me.name, (left + (1 - left) / 2) * w, h - s * 0.8, w * (1 - left) * 0.92); }
    x.restore(); t.needsUpdate = true; };
}
