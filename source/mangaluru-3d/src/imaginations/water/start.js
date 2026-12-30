// The imagined water metro at Sultan Battery, a small world of its own (?imagine=water). It is loaded only when somebody asks for it, and the city is not loaded behind it.
// IMAGINED: the station, the boats and the people. Real: the place round it (place.js). Where all numbers come from: site.js and docs/water-metro/STATE.md.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { CopyShader } from 'three/addons/shaders/CopyShader.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { clock, AIR, place as lay } from '../../reveal.js';
import { makeSky, buildEnv, skyOf } from '../../env.js';
import { LEAN, RICH, settleAll } from '../../lean.js';
import { setAniso } from '../../textures.js';
import { warm } from '../../handover.js';
import { load, save, guess, PRESETS } from '../../quality.js';
import { createUI, mapData, loader } from '../../ui/index.js';
import { materials } from './look.js';
import { GLOW, DISC, loadLight } from './light.js';
import { buildStation } from './station.js';
import { plantBoat, buildBoat, poseBoat } from './boat.js';
import { buildScreen } from './screen.js';
import { buildPlace, buildFerry, height } from './place.js';
import { buildRiver } from './river.js';
import { buildRain } from './rain.js';
import { buildFolk, wayOf } from './folk.js';
import { buildWalk } from './walk.js';
import { YAW, toWorld, tideAt, NEAR, FAR, WAY, SQUARE, globe, DECK } from './site.js';
import { ROOF, UP, outline } from './plan.js';
import { boatAt, STOP, ROUND, WAY_POINTS } from './sail.js';

const params = new URLSearchParams(location.search), wait = () => new Promise((r) => setTimeout(r, 0));
const PAGE = 'Water metro, imagined: Sultan Battery, Mangaluru';
/** Draws the scene and keeps its depth for the shade in corners. A point that is no number is made black, or the glow would spread it over the whole picture. */
class ScenePass extends Pass {
  constructor(scene, camera) { super(); Object.assign(this, { scene, camera }); this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.q = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: this.rt.texture } }, vertexShader: CopyShader.vertexShader, fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c=texture2D(t,vUv); if(any(isnan(c))||any(isinf(c))) c=vec4(0.,0.,0.,1.); gl_FragColor=vec4(clamp(c.rgb,0.,60.),1.); }', depthTest: false, depthWrite: false })); }
  setSize(w, h) { this.rt.setSize(w, h); }
  render(r, write) { r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, this.camera); r.setRenderTarget(this.renderToScreen ? null : write); this.q.render(r); }
}
async function start() {
  document.title = PAGE; const screen = loader({ place: 'Water metro at Sultan Battery, imagined', kind: 'water' }), say = async (v, t) => { screen.set(v, t); await wait(); };
  try { await build(say); screen.done(); } catch (e) { console.error(e); screen.fail('This place could not be opened. Reload the page to try again'); }
}
async function build(say) {
  await say(0.08, 'Finding the river');
  const ask = [['600 40px Poppins', 'A'], ['500 40px Poppins', 'A'], ['400 40px "Noto Sans Kannada"', 'ಜಲ'], ['700 40px "Noto Sans Kannada"', 'ಮ']]; await Promise.race([Promise.allSettled(ask.map(([f, t]) => document.fonts.load(f, t))), new Promise((r) => setTimeout(r, 4000))]);
  const canvas = document.createElement('canvas'); document.body.prepend(canvas); canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: LEAN.on, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.info.autoReset = false; if (LEAN.on) LEAN.gl = renderer; setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  const Q = { ...load(renderer, ['phone', 'balanced', 'full'].includes(params.get('detail')) ? params.get('detail') : undefined) }; if (LEAN.on) Object.assign(Q, PRESETS.phone, { preset: 'phone' }); else if (!PRESETS[Q.preset]) Object.assign(Q, PRESETS.balanced, { preset: 'balanced' }); const quality = Q.preset === 'full' ? 2 : Q.preset === 'balanced' ? 1 : 0; RICH.on = quality === 2;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.12, 3200); scene.fog = new THREE.FogExp2('#c9d3d6', 0.0013); clock.uT.value = 1e3; scene.add(camera);
  const sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(LEAN.on ? 1024 : quality === 2 ? 4096 : 2048); Object.assign(sun.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 1, far: 420 }); sun.shadow.bias = -0.0003; sun.shadow.normalBias = LEAN.on ? 0.09 : 0.045; scene.add(sun, sun.target); const sky = makeSky(); scene.add(sky); if (LEAN.on) sky.material.fragmentShader = sky.material.fragmentShader.replace(/\}\s*$/, '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'); // a phone draws straight to the screen: here the sky has to do itself what the last pass does elsewhere
  await say(0.14, 'Mixing clay, stone and timber'); const M = await materials(); await Promise.all([M.ready, loadLight()]);
  await say(0.3, 'Laying the bank and the square'); const place = buildPlace(scene, M, quality);
  await say(0.5, 'Setting glass, ash and tiles'); const hall = new THREE.Group(); hall.rotation.y = YAW; scene.add(hall); hall.updateMatrixWorld(true); const station = buildStation(hall, scene, M, quality);
  await say(0.62, 'Building two boats'); const first = buildBoat(M, quality), boats = [first, first.clone(true)]; boats[1].userData = { boat: first.userData.boat }; for (const b of boats) { scene.add(b); plantBoat(b, M, quality); b.userData.away = wayOf(0, 1); b.userData.screen = buildScreen(quality === 0); b.add(lay(b.userData.screen.face, 'always', { cast: false })); }
  const ferry = buildFerry(M); scene.add(ferry); const old = place.ferryAt; ferry.rotation.y = -old.h;
  await say(0.7, 'Filling the river'); const river = buildRiver(scene, { sun, sky, quality }), rain = buildRain(scene, boats, quality);
  let time = +(params.get('t') || 130) /* a boat lies at the berth when the first look passes, and nobody stands in its way through the garden */, tide = 0; const pose = () => { const q = [0, 1].map((b) => boatAt(time, b)); q.forEach((v, b) => { boats[b].userData.q = v; poseBoat(boats[b], v, tide); boats[b].userData.screen.set(v, time); boats[b].updateMatrixWorld(true); }); return q; }; let P = pose();
  await say(0.78, 'Letting people in'); const folk = params.get('people') === '0' ? null : await buildFolk(scene, { station, boats, quality }); if (folk) station.play.people(folk.people);
  const env = buildEnv({ scene, camera, renderer, sun, sky, height: (e, n) => Math.max(0, height(e, n)), lamps: [], fleet: { movers: [] }, boards: () => station.signs.map((m) => ({ m, k: m.userData.quiet ? 0.12 : 0.55 })), capture: () => {} });
  const walk = buildWalk({ camera, boats, station, seats: first.userData.boat.seats }); { const [e, n] = toWorld(-9.5, -15.4); walk.stand(e, n, wayOf(1, 0.75)); }

  // ---- what stands on the screen
  const back = () => { const h = params.get('home'); location.assign(location.pathname + (h ? '?' + h : '')); }, reopen = (more) => { const u = new URL(location); for (const k in more) more[k] === null ? u.searchParams.delete(k) : u.searchParams.set(k, more[k]); u.searchParams.set('hour', env.st.hour.toFixed(2)); u.searchParams.set('sky', env.st.sky.toFixed(2)); location.replace(u); };
  let shadowAge = 0, held = false; const air = (v, now) => { env.set(v, now); shadowAge = 0; if (v.hour !== undefined) level(); };
  const level = () => { tide = tideAt(env.st.hour); river.tide(tide); station.tide(tide); ferry.position.set(old.e, tide + 0.02, -old.n); };
  const bay = [...NEAR, ...FAR.slice().reverse()], roofMap = [toWorld(ROOF[0], ROOF[2]), toWorld(ROOF[1], ROOF[2]), toWorld(ROOF[1], ROOF[3]), toWorld(ROOF[0], ROOF[3])];
  const ui = createUI({ surface: canvas, state: { settings: ['detail', 'controls', 'about'], air: true, improve: { water: true }, modes: ['walk', 'look'], quality: Q, presets: LEAN.on ? ['phone'] : ['phone', 'balanced', 'full'], knobs: [], longTram: false, map: { ...mapData({ water: [bay] }), main: [{ p: WAY, w: 3 }], areas: [SQUARE], built: [roofMap], side: [{ p: [...WAY_POINTS, WAY_POINTS[0]], w: 0.8 }] },
    credits: 'The station, the boats and the people are imagined. This is our own idea, not the design of any authority. A real water metro for Mangaluru has only been studied so far. The place round it follows pictures from 2016 to 2025; heights are estimated.' },
    actions: { setWeather: (s) => air({ sky: s }), setDrift: (d) => air({ drift: d }), setHour: (h) => air({ hour: h }, false), setMode: (m) => walk.setMode(m), nextView: () => { const v = walk.next(); ui.hint({ walk: 'On foot. Walk down the gangway and step on board while the doors are open', river: 'From the river', lane: 'From the lane', garden: 'The garden between the two houses', branches: 'Among the branches', roof: 'The garden on the roof' }[v] || '', 3600); }, setPreset: (k) => { save({ ...Q, ...PRESETS[k], preset: k, own: true }); reopen({ detail: k }); }, setImprove: (v) => { if (!v.water || v.cycle || v.foot || (v.tram && v.tram !== 'none') || (v.metro && v.metro !== 'none')) back(); }, setWater: (on) => { if (!on) back(); }, cover: (on) => { held = on; } } });
  { const m = document.createElement('p'); m.textContent = 'Imagined'; m.setAttribute('aria-label', 'Imagined. Not real and not a plan of any authority'); m.style.cssText = (innerWidth < 560 ? 'position:fixed;left:128px;' /* between the round map and the buttons */ : 'position:fixed;left:50%;transform:translateX(-50%);') + 'top:max(26px,calc(env(safe-area-inset-top) + 12px));margin:0;font:500 12px/1 Poppins,sans-serif;letter-spacing:.02em;color:hsla(0,0%,100%,.82);text-shadow:0 0 6px hsla(210,30%,8%,.55);pointer-events:none;z-index:3'; document.body.append(m); }
  for (const [d, on] of [['keydown', 1], ['keyup', 0]]) addEventListener(d, (ev) => { if (ev.metaKey || ev.ctrlKey || /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return; if (on) { if (!ev.repeat || /Key[EQ]/.test(ev.code)) station.play.key(ev.code, walk); walk.keys.add(ev.code); if (ev.code === 'KeyC' && !ev.repeat) ui.el.querySelector('[aria-label="View"]')?.click(); if (/Arrow|Space/.test(ev.code)) ev.preventDefault(); } else walk.keys.delete(ev.code); }); addEventListener('blur', () => walk.keys.clear());

  // a tap or a click on something one can do: before the controls take it for the way to walk
  { let at = null; const ray = new THREE.Raycaster(), p = new THREE.Vector2(); canvas.addEventListener('pointerdown', (ev) => { at = [ev.clientX, ev.clientY, performance.now()]; }, true); canvas.addEventListener('pointerup', (ev) => { if (!at || ev.button > 0 || walk.mode !== 'walk' || walk.flying || Math.hypot(ev.clientX - at[0], ev.clientY - at[1]) > 8 || performance.now() - at[2] > 450) return; ray.setFromCamera(p.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2), camera); if (station.play.tap(ray.ray.origin, ray.ray.direction, walk)) ui.controls.cancel(); }, true); }

  // ---- drawing
  await say(0.9, 'Lighting it'); const post = !LEAN.on, composer = post ? new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType })) : null, bloom = post ? new UnrealBloomPass(new THREE.Vector2(4, 4), 0.16, 0.6, 1.7) : null; let ao = null;
  if (post) { const first = new ScenePass(scene, camera); composer.addPass(first); if (quality === 2 && params.get('ao') !== '0') { ao = new GTAOPass(scene, camera, 4, 4); ao.setGBuffer(first.rt.depthTexture, undefined); ao.updateGtaoMaterial({ radius: 0.8, distanceExponent: 1.4, thickness: 1.1, scale: 1.1, samples: 12 }); ao.blendIntensity = 0.85; composer.addPass(ao); } composer.addPass(bloom); composer.addPass(new OutputPass()); }
  const resize = () => { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, LEAN.on ? 1.5 : quality === 2 ? 2 : 1.25)); renderer.setSize(w, h, false); composer?.setPixelRatio(renderer.getPixelRatio()); composer?.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }; addEventListener('resize', resize); resize();
  air({ hour: params.has('hour') ? +params.get('hour') : 18.85, sky: params.has('sky') ? +params.get('sky') : params.has('rain') ? skyOf(+params.get('rain')) : 0 }, true); level(); settleAll(scene); if (LEAN.on) scene.traverse((o) => { if (o.isMesh && (/^(under|seats|flower|young|deck|floor)/.test(o.name) || /^(mossy|soil|pebble|soft|weave|cane|paint|gloss|rope|brass|terrazzo|cabin.*|in .*)$/.test([o.material].flat()[0].userData?.key || '') || ([o.material].flat()[0].userData?.layer === 'trees' && [o.material].flat()[0].userData.macro === 0.4))) o.castShadow = false; }); // a phone has only the large shadows
  renderer.shadowMap.autoUpdate = false;
  const hidden = []; scene.traverse((o) => { if (/^(seats|under|twigs|flower|young)/.test(o.name) || (o.isMesh && /^(soft|weave|cane|rope|trunk|mossy|soil|pebble|paint|seed|carved)$/.test([o.material].flat()[0].userData?.key || ''))) hidden.push(o); }); /* the mirror in the river does without them */ hidden.push(rain.mesh);
  const focus = new THREE.Vector3(), eye = new THREE.Vector3(), v3 = new THREE.Vector3(), stats = { fps: 0, frames: 0 }; let last = performance.now() / 1000, acc = 0, n = 0;
  const lights = () => { const k = Math.max(0, AIR.night.value); GLOW.value = Math.max(k, AIR.dim.value * 0.55, 0.15); DISC.value = sky.material.uniforms.disc.value; renderer.toneMappingExposure = env.st.exposure * (1 + 0.1 * k); };
  function step(dt) {
    clock.uTime.value += dt; time += dt; P = pose(); const c = ui.controls.read(dt); walk.update(dt, c, tide, P, camera.aspect); camera.updateMatrixWorld(); camera.getWorldPosition(eye); camera.getWorldDirection(v3); focus.set(eye.x, 0, eye.z).addScaledVector(v3.setY(0).normalize(), 30); { const [e, m] = toWorld(20, 8); const near = Math.hypot(e - eye.x, -m - eye.z); if (near < 95) focus.lerp(v3.set(e, 0, -m), 0.8 * (1 - Math.max(0, near - 55) / 40 > 0 ? Math.min(1, 1 - Math.max(0, near - 55) / 40) : 0)); }
    env.update(dt, focus); lights(); station.hold(Math.max(P[0].hold, P[1].hold)); station.play.update(time, dt, { hour: env.st.hour, walk, camera }); folk?.update(time, dt, camera, tide, P); rain.update(camera); if (river.plane && walk.me) { const s = Math.min(1, AIR.wet.value * 1.1); season += (s - season) * Math.min(1, dt / 6); }
    ui.update({ mode: walk.mode, view: 'in', hour: env.st.hour, sky: env.st.sky, e: eye.x, n: -eye.z, heading: walk.mode === 'look' && walk.me.free ? walk.me.free.h : walk.me.h, speed: walk.me.v, fps: stats.fps, fov: camera.fov }, dt);
  }
  let season = Math.min(1, AIR.wet.value * 1.1);
  function draw() { renderer.info.reset(); if (LEAN.on) { renderer.shadowMap.needsUpdate = shadowAge < 1; shadowAge++; } else { renderer.shadowMap.needsUpdate = shadowAge < 3 || shadowAge % 2 === 0; shadowAge++; } /* new shadows in every second picture */ river.update(renderer, camera, P, hidden, season); if (composer) composer.render(); else { renderer.setRenderTarget(null); renderer.render(scene, camera); } stats.tris = renderer.info.render.triangles; stats.calls = renderer.info.render.calls; }
  const loop = (ms) => { requestAnimationFrame(loop); if (LEAN.on && ms / 1000 - last < 0.026) return; const now = ms / 1000, real = now - last, dt = Math.min(0.05, real); last = now; acc += real; if (++n === 30) { stats.fps = Math.round(30 / acc); n = 0; acc = 0; } if (held || still) return; step(dt); draw(); }; let still = params.has('still');
  if (composer) { /* everything is made ready for the picture it is really drawn into, side by side and a few things at a time (src/handover.js); without it the page stood still for many seconds */
    let t0 = performance.now(), k = 0; const B = { turn: async () => { if (++k % 12 === 0) await say(Math.min(0.97, 0.9 + k / 4000), 'Lighting it'); else await wait(); t0 = performance.now(); }, full: () => performance.now() - t0 > 30 }, o = { B, renderer, scene, camera, target: composer.passes[0].rt, passes: composer.passes, known: new WeakSet(), curtain: true };
    step(0); await warm(o); step(0.016); await warm(o); shadowAge = 0;
  } else { step(0.016); await renderer.compileAsync(scene, camera).catch(() => {}); }
  await say(0.95, 'Lighting it'); draw();
  // the first look: in the evening from the river into the house and up among the branches; after it one walks
  if (params.has('view')) walk.see(params.get('view')); else if (!still) walk.open(() => ui.hint('Imagined, not a plan of any authority. The stair leads down through the garden to the gangway; step on board while the doors are open', 7000));
  window.__water = { THREE, scene, camera, renderer, env, walk, station, boats, river, folk, stats, ui, STOP, ROUND, globe, outline, /** for pictures: stop the clock, set it, draw one picture */ hold(on = true) { still = on; }, at(t) { time = t; }, get time() { return time; }, step, draw, air, toWorld, wayOf, size: (w, h) => { renderer.setPixelRatio(1); renderer.setSize(w, h, false); composer?.setPixelRatio(1); composer?.setSize(w, h); camera.aspect = w / h; }, memory() { let bytes = 0; const seen = new Set(), tex = new Set(); scene.traverse((o) => { const g = o.geometry; if (g && !seen.has(g)) { seen.add(g); for (const k in g.attributes) bytes += g.attributes[k].array.byteLength; if (g.index) bytes += g.index.array.byteLength; } if (o.instanceMatrix) bytes += o.instanceMatrix.array.byteLength; for (const m of [o.material].flat()) if (m) for (const k in m) if (m[k]?.isTexture) tex.add(m[k].source); }); return { shapes: bytes, textures: tex.size }; } };
  walk.say = (t) => ui.hint(t, 3600); requestAnimationFrame(loop); if (new URLSearchParams(location.search).get('detail') === null && !Q.own) void guess;
}
start();
