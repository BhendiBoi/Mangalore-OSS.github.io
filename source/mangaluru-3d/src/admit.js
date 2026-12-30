// Before something new is shown while the visitor is already looking: its programs are made ready and it is drawn once into a tiny picture nobody sees,
// a few shapes at a time. Shown without that, the page stands still until the graphics card has everything. Computers only: a phone draws another way.
import * as THREE from 'three';
import { LEAN, forScene } from './lean.js';
import { WAIT } from './background.js';

/** One name for all shapes that need the same program and the same pictures. */
const kind = (m, s) => `${s.uuid}|${m.isInstancedMesh ? 1 : 0}${m.instanceColor ? 1 : 0}${m.isSkinnedMesh ? 1 : 0}${m.receiveShadow ? 1 : 0}${m.castShadow ? 1 : 0}|${Object.keys(m.geometry?.attributes || {}).join()}`;
const known = new Set(), done = new WeakSet(); let small = null; const stage = new THREE.Scene(); stage.matrixWorldAutoUpdate = false;

/** A job in steps (src/background.js). root may be out of the scene or hidden in it. */
export function* admit(root, { renderer, scene, camera }) {
  if (LEAN.on || !LEAN.target || !root) return;
  const all = [], fresh = new Map(); root.updateWorldMatrix(true, true);
  root.traverse((m) => { if (!(m.isMesh || m.isPoints || m.isLine || m.isSprite) || !m.material || !m.geometry || done.has(m)) return; all.push(m); for (const s of [m.material].flat()) { const k = s && kind(m, s); if (k && !known.has(k) && !fresh.has(k)) fresh.set(k, m); } });
  if (!all.length) return; yield null;
  // 1. the programs: asked for a few at a time, made by the browser on the side
  const L = [...fresh.values()], had = new Set(renderer.info.programs);
  for (let i = 0; i < L.length; i += 2) { const some = L.slice(i, i + 2); forScene(renderer, () => renderer.compile({ traverseVisible() {}, traverse: (f) => some.forEach(f) }, camera, scene)); yield null; }
  const made = renderer.info.programs.filter((p) => !had.has(p)); for (const end = performance.now() + 2500; performance.now() < end && !made.every((p) => p.isReady());) yield WAIT;
  for (const k of fresh.keys()) known.add(k);
  // 2. corners and pictures go over to the card, and what casts a shadow gets the program for that
  small ||= new THREE.WebGLRenderTarget(16, 16, { type: LEAN.target.texture.type, samples: LEAN.target.samples, depthTexture: new THREE.DepthTexture(16, 16, LEAN.target.depthTexture?.type) });
  const order = [...new Set([...L, ...all])]; let n = 1;
  for (let i = 0; i < order.length;) {
    const t = performance.now(), some = order.slice(i, (i += n)).filter((m) => m.parent || m === root), was = some.map((m) => [m.frustumCulled, m.children, m.visible, m.count]), lights = []; scene.traverseVisible((o) => { if (o.isLight) lights.push(o); });
    stage.fog = scene.fog; stage.environment = scene.environment; stage.environmentIntensity = scene.environmentIntensity; stage.children = [...lights, ...some]; for (const m of some) { m.frustumCulled = false; m.visible = true; m.children = []; if (m.isInstancedMesh) m.count = Math.min(Math.max(1, m.count), 4); done.add(m); }
    const before = renderer.getRenderTarget(); renderer.setRenderTarget(small);
    try { renderer.render(stage, camera); } finally { renderer.setRenderTarget(before); some.forEach((m, j) => { [m.frustumCulled, m.children, m.visible] = was[j]; if (m.isInstancedMesh) m.count = was[j][3]; }); stage.children = []; }
    const took = performance.now() - t; n = Math.max(1, Math.min(40, Math.round(took > 8 ? n / 2 : took < 4 ? n * 1.5 + 1 : n))); yield null;
  }
}
