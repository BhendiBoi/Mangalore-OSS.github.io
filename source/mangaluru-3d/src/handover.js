// The last part of a start behind the ready-made street (src/behind.js): build what stands round the visitor, bring it to the graphics card in small
// portions, draw it once unseen and only then show it. Each portion is one that fits into a picture, so whoever drives in front notices nothing.
import * as THREE from 'three';

/** Everything one may see: shapes with their surface, the nearest first. */
function shown(scene, x, z) {
  const L = [], c = new THREE.Vector3(); scene.updateMatrixWorld();
  scene.traverseVisible((m) => { if (!(m.isMesh || m.isPoints || m.isLine || m.isSprite) || !m.material) return; const g = m.geometry; if (g && !g.boundingSphere) g.computeBoundingSphere(); c.copy(g?.boundingSphere?.center || c.set(0, 0, 0)).applyMatrix4(m.matrixWorld); L.push([Math.max(0, Math.hypot(c.x - x, c.z - z) - (g?.boundingSphere?.radius || 0)), m]); });
  return L.sort((a, b) => a[0] - b[0]).map((q) => q[1]);
}
/** One name for all things that need the same program on the graphics card. */
const sort = (m, s) => `${s.uuid}|${m.isInstancedMesh ? 1 : 0}${m.instanceColor ? 1 : 0}${m.isSkinnedMesh ? 1 : 0}${m.receiveShadow ? 1 : 0}|${Object.keys(m.geometry?.attributes || {}).join()}`;

/** Programs, shapes and pictures go to the graphics card, a few at a time. target: what the street is drawn into, because a program is made for one kind of target. */
export async function warm({ B, renderer, scene, camera, target, passes = [], known = new WeakSet(), curtain = false /* a loading picture hides everything: large portions, no waiting for the card */, extra = () => [] /* things that are hidden now and seen soon: the outside of the vehicle one sits in, drivers, people */ }) {
  const all = shown(scene, camera.position.x, camera.position.z); for (const r of extra()) if (r) { r.updateWorldMatrix(true, true); r.traverse((m) => { if (m.isMesh && m.material && m.geometry) all.push(m); }); }
  for (let i = all.length, been = new Set(); i--;) if (known.has(all[i]) || been.has(all[i])) all.splice(i, 1); else been.add(all[i]); const lights = []; scene.traverseVisible((o) => { if (o.isLight) lights.push(o); });
  const before = () => { const t = renderer.getRenderTarget(), a = renderer.shadowMap.autoUpdate, c = renderer.autoClear; return () => { renderer.setRenderTarget(t); renderer.shadowMap.autoUpdate = a; renderer.autoClear = c; }; };
  const kinds = new Map(); for (const m of all) for (const s of [m.material].flat()) if (s && !kinds.has(sort(m, s))) kinds.set(sort(m, s), m);
  const L = [...kinds.values()]; let i = 0, longest = 0;
  while (i < L.length) {
    await B.turn(); const back = before(); renderer.setRenderTarget(target);
    try { do { const some = L.slice(i, (i += 3)), t = performance.now(); renderer.compile({ traverseVisible() {}, traverse: (f) => some.forEach(f) }, camera, scene); longest = Math.max(longest, performance.now() - t); } while (i < L.length && !B.full()); } finally { back(); }
  }
  // what is done to the finished picture (shade in corners, colours): the last of it goes to the screen, the rest into pictures
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), end = passes.filter((p) => p.enabled !== false).at(-1); quad.geometry.deleteAttribute('normal'); /* as in the passes: another corner list would be another program */ for (const p of passes) { await B.turn(); const back = before(); try { for (const v of Object.values(p).flat()) { const m = v?.isShaderMaterial ? v : v?.material?.isShaderMaterial ? v.material : null; if (!m) continue; quad.material = m; renderer.setRenderTarget(p === end ? null : target); renderer.compile(quad, camera); } } finally { back(); } } quad.geometry.dispose();
  for (const end = performance.now() + 20000; performance.now() < end && !renderer.info.programs.every((p) => p.isReady());) await B.turn();
  // a tiny picture of the same kind, into which a few things at a time are drawn: that brings their corners and pictures over
  const small = new THREE.WebGLRenderTarget(16, 16, { type: target.texture.type, samples: target.samples, depthTexture: new THREE.DepthTexture(16, 16, target.depthTexture?.type) }), gl = renderer.getContext(), stage = new THREE.Scene(); stage.matrixWorldAutoUpdate = false; stage.fog = scene.fog; stage.environment = scene.environment;
  let n = curtain ? 80 : 4; const slow = curtain ? 90 : 9, fast = curtain ? 45 : 5, most = curtain ? 600 : 80; for (let k = 0; k < all.length;) {
    await B.turn(); const t = performance.now(), some = all.slice(k, (k += n)).filter((m) => m.parent), was = some.map((m) => [m.frustumCulled, m.children, m.visible, m.count]), back = before();
    stage.children = [...lights, ...some]; for (const m of some) { m.frustumCulled = false; m.visible = true; m.children = []; if (m.isInstancedMesh && !m.count) m.count = 1; known.add(m); }
    renderer.shadowMap.autoUpdate = true; /* the shadow of a thing has a program of its own */ renderer.setRenderTarget(small);
    try { renderer.render(stage, camera); } finally { back(); some.forEach((m, j) => { [m.frustumCulled, m.children, m.visible] = was[j]; if (m.isInstancedMesh) m.count = was[j][3]; }); stage.children = []; }
    const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), took = performance.now() - t; let late = 0; gl.flush(); while (!curtain && f && gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED) { late++; await B.turn(); } gl.deleteSync(f);
    longest = Math.max(longest, took); n = Math.max(1, Math.min(most, Math.round(took > slow || late > 2 ? n / 2 : took < fast ? n * 1.5 + 1 : n))); // waiting for the card is not work
  }
  small.dispose(); return { things: all.length, kinds: L.length, longest: Math.round(longest) };
}

/** o: {renderer, scene, camera, target, bg, height, keepNear(), stands(e, n), put(pose), step(dt), mirror(e, n): steps of a new reflection, settled(): plain blocks give way at once, show(pose)}. Ends when the full city is on screen. */
export async function handover(B, o) {
  const S = B.stats, now = () => performance.now(), t0 = now(); S.built = Math.round(t0); let near = 0;
  const follow = () => { const p = B.pose(); o.put(p); o.camera.position.set(p.e - Math.sin(p.heading) * 6, o.height(p.e, p.n) + 3, -(p.n - Math.cos(p.heading) * 6)); o.camera.rotation.set(0, -p.heading, 0, 'YXZ'); o.camera.updateMatrixWorld(); return p; };
  const known = new WeakSet();
  /** Until what one needs at the place stands. Whoever drives on and on gets the city with its far streets still plain. */
  const stand = async (patience) => { for (const t = now(); ;) { await B.turn(); const p = follow(); if (now() - near > 400) { near = now(); o.keepNear(); B.stands = o.stands(p.e, p.n); } const waited = now() - t; if (B.idle() && (B.stands >= 1 || (waited > patience && B.stands > 0.8) || waited > patience * 3)) return; if (o.bg.busy) do o.bg.tick(0, Math.max(1, B.part)); while (o.bg.busy && !B.full()); } };
  await stand(12000); S.stood = Math.round(now()); S.warm = await warm({ B, ...o, known }); S.warmed = Math.round(now());
  await stand(1500); S.again = await warm({ B, ...o, known });
  // The first real picture asks for programs that nothing above has met: mirrors, screens, shadows. So a part of the things is in it at a time, in no layer the rest.
  const draw = async () => { await B.turn(); follow(); const t = now(); o.step(0); (S.hidden ||= []).push(Math.round(now() - t)); };
  { const all = shown(o.scene, o.camera.position.x, o.camera.position.z), was = new Map(all.map((m) => [m, m.layers.mask])), parts = 30, name = new Map(all.map((m) => [m, sort(m, [m.material].flat()[0])])); all.sort((a, b) => (name.get(a) < name.get(b) ? -1 : 1)); const order = []; for (const m of all) { const i = order.length && name.get(order.at(-1).at(-1)) === name.get(m) ? order.length - 1 : order.push([]) - 1; order[i].push(m); }
    try { for (const m of all) m.layers.mask = 0; for (let i = 0; i < parts; i++) { const some = order.filter((_, k) => k % parts === i).flat(); for (const m of some) m.layers.mask = was.get(m); await draw(); for (const m of some) m.layers.mask = 0; } } finally { for (const [m, k] of was) m.layers.mask = k; } }
  { const p = B.pose(); for (const _ of o.mirror(p.e, p.n)) { void _; await B.turn(); } } // what paint and glass reflect
  o.settled(); /* no plain blocks where houses stand */ for (let i = 0; i < 3; i++) await draw();
  while (!B.idle()) await B.turn();
  const p = B.pose(); o.show(p); o.step(0.016); B.done(p);
}
