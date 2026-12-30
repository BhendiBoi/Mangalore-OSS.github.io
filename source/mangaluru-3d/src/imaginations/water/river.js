// The river: one still level that the tide lifts, waves from the wind, rings of rain, the wake of the boats, and a mirror picture of all that stands by it.
// Colour: brown green in the rains, blue green in the dry months (seen in the pictures named in site.js: brown in August 2022, green in November 2017). How deep it is, is estimated.
import * as THREE from 'three';
import { AIR, clock } from '../../reveal.js';
import { rnd, setSeed } from '../../textures.js';
import { GLOW } from './light.js';
import { ground, TURN, DECK, px } from './site.js';
import { HOUSE, ROOF, UP, CEIL, TOP } from './plan.js';
import { BOAT, wayAt, timeAt, paceAt, LENGTH, SAIL, STOP } from './sail.js';

/** Slopes and height of a patch of small waves that fits to itself on all sides. */
function ripples(N) {
  setSeed(911); const W = []; for (let i = 0; i < 46; i++) { const k = 2 + Math.floor(rnd() ** 1.7 * 22), a = (rnd() - 0.5) * 2.9 + 0.5, x = Math.round(Math.cos(a) * k), y = Math.round(Math.sin(a) * k), l = Math.hypot(x, y) || 1; W.push([x, y, 1 / l ** 1.25, rnd() * 6.283]); }
  const T = Array.from({ length: N }, (_, i) => i / N * Math.PI * 2), sx = new Float32Array(N * N), sy = new Float32Array(N * N), h = new Float32Array(N * N); let m = 0, top = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let a = 0, b = 0, c = 0; for (const [x, y, A, p] of W) { const q = x * T[i] + y * T[j] + p, co = Math.cos(q); a += A * x * co; b += A * y * co; c += A * Math.sin(q); } const k = j * N + i; sx[k] = a; sy[k] = b; h[k] = c; m = Math.max(m, Math.abs(a), Math.abs(b)); top = Math.max(top, Math.abs(c)); }
  const d = new Uint8Array(N * N * 4); for (let k = 0; k < N * N; k++) { d[k * 4] = 127.5 + 127.5 * sx[k] / m; d[k * 4 + 1] = 127.5 + 127.5 * sy[k] / m; d[k * 4 + 2] = 127.5 + 127.5 * h[k] / top; d[k * 4 + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
/** How deep the bed lies, over the part of the river one sees well. */
const BED = { e: -430, n: -520, w: 900, h: 1150 };
function bed(N) { const d = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[j * N + i] = Math.max(0, Math.min(255, -ground(BED.e + (i + 0.5) / N * BED.w, BED.n + (j + 0.5) / N * BED.h) * 60 + 60)); const t = new THREE.DataTexture(d, N, N, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }

// ---- wakes: drawn from above into one picture that covers the whole way of the boats
const A0 = px(236, 790), A1 = px(716, 22), WAKE = { e: A0[0], n: A0[1], w: A1[0] - A0[0], h: A1[1] - A0[1] };
function wakes(quality) {
  const per = quality ? 4.6 : 2.2, rt = new THREE.WebGLRenderTarget(Math.round(WAKE.w * per), Math.round(WAKE.h * per), { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }), scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(WAKE.e, WAKE.e + WAKE.w, WAKE.n + WAKE.h, WAKE.n, -1, 1), J = 120, K = 7; // points along, points across
  const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uTime: clock.uTime },
    vertexShader: 'attribute vec4 a; varying vec4 v; void main(){ v=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    // v: metres behind the bow, metres to the side, speed the boat had there, seconds since then
    fragmentShader: `varying vec4 v; uniform float uTime; void main(){ float d=v.x, x=abs(v.y), s=v.z, age=v.w, A=smoothstep(.7,4.6,s); if(A<.002) discard;
      float lam=max(.8,.6406*s*s), arm=d*.35+1.1, w=1.5+d*.055, off=(x-arm)/w, kd=6.2832/(lam*.36);
      float far=exp(-age/26.)*(1.-smoothstep(150.,205.,d));
      float div=exp(-off*off)*cos(kd*(d*.42-x*.9))/(1.+d*.022);
      float div2=exp(-pow((x-arm*.72-1.)/(w*1.3),2.))*cos(kd*1.35*(d*.5-x*.86)+1.)*.5/(1.+d*.03);
      float tr=.55*cos(6.2832*d/lam)*exp(-pow(x/(arm*.8+1.),2.))*smoothstep(6.,26.,d)*exp(-d/70.);
      float h=A*(.085*div+.05*div2+.05*tr)*far*smoothstep(0.,2.5,d);
      float st=d-26., f=0.; if(st>-1.){ float wd=.62+st*.03; f=(exp(-pow((x-2.76)/wd,2.))*.86+.34*exp(-pow(x/(2.4+st*.03),2.)))*exp(-max(st,0.)/27.)*exp(-age/11.); h+=A*.02*sin(st*2.3+x*3.1)*exp(-st/12.)*exp(-pow((x-2.76)/1.2,2.)); }
      f+=1.1*exp(-pow((x-(2.76+min(.72,d*.13)+d*.012))/(.2+d*.02),2.))*smoothstep(.2,1.4,d)*exp(-d/10.); f+=.4*exp(-pow((x-(2.76-min(.62,d*.12)))/(.16+d*.02),2.))*smoothstep(.2,1.4,d)*exp(-d/8.);
      f+=.35*exp(-pow((x-arm)/(.5+d*.02),2.))*smoothstep(1.5,5.,d)*exp(-d/14.);
      gl_FragColor=vec4(h, f*A, A*.55*exp(-pow(x/(3.6+max(st,0.)*.05),2.))*step(0.,st)*exp(-age/38.), 1.); }` });
  const boats = [0, 1].map(() => { const g = new THREE.BufferGeometry(), id = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(J * 3 * K), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('a', new THREE.BufferAttribute(new Float32Array(J * 4 * K), 4).setUsage(THREE.DynamicDrawUsage)); for (let i = 0; i < J - 1; i++) for (let k = 0; k < K - 1; k++) { const a = i * K + k, b = a + K; id.push(a, a + 1, b, a + 1, b + 1, b); } g.setIndex(id); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; scene.add(m); return m; });
  return { rt, update(renderer, Q) {
    Q.forEach((q, b) => { const g = boats[b].geometry, P = g.attributes.position.array, A = g.attributes.a.array, moored = q.T < STOP.go, s0 = moored ? LENGTH : q.s, L = BOAT.L, t0 = moored ? SAIL + q.T : q.T - STOP.go; let n = 0;
      // along the hull the line is the hull itself; behind it, the track of the middle between the two sterns, which swing out in a turn
      const stern = (s) => { const p = s >= s0 ? q : wayAt(s); return [p.e - Math.sin(p.h) * L / 2, p.n - Math.cos(p.h) * L / 2]; };
      for (let i = 0; i < J; i++) { const d = i < 30 ? i : 30 + (i - 30) * 2, by = d <= L, at = by ? s0 : s0 - (d - L); if (at < 0.5) break; let e, m, h = q.h; if (by) { e = q.e + Math.sin(h) * (L / 2 - d); m = q.n + Math.cos(h) * (L / 2 - d); } else { [e, m] = stern(at); const f = stern(Math.min(s0, at + 1)), r = stern(Math.max(0, at - 1)); const w = Math.atan2(f[0] - r[0], f[1] - r[1]), k = Math.min(1, (d - L) / 14); h = q.h + Math.atan2(Math.sin(w - q.h), Math.cos(w - q.h)) * k; }
        const W = 7 + d * 0.52, c = Math.cos(h), z = Math.sin(h), v = by ? q.v : paceAt(at), age = by ? 0 : Math.max(0, t0 - timeAt(at)); for (const x of [-W, -6, -2.8, 0, 2.8, 6, W]) { P.set([e + c * x, m - z * x, 0], n * 3); A.set([d, x, by ? q.v : Math.min(v, 5.2), age], n * 4); n++; } }
      g.setDrawRange(0, Math.max(0, n / K - 1) * 6 * (K - 1)); g.attributes.position.needsUpdate = g.attributes.a.needsUpdate = true; });
    const was = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(was); renderer.setClearColor(cc, ca); } };
}

export function buildRiver(scene, { sun, sky, quality }) {
  const N = quality ? 512 : 256, wake = wakes(quality), mirror = quality ? new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 0 }) : null; if (mirror) { mirror.texture.generateMipmaps = false; }
  const U = { ...{ tN: { value: ripples(N) }, tBed: { value: bed(256) }, tWake: { value: wake.rt.texture }, tMirror: { value: mirror?.texture || null }, uMirrorM: { value: new THREE.Matrix4() }, uBed: { value: new THREE.Vector4(BED.e, BED.n, 1 / BED.w, 1 / BED.h) }, uWk: { value: new THREE.Vector4(WAKE.e, WAKE.n, 1 / WAKE.w, 1 / WAKE.h) }, uWp: { value: new THREE.Vector2(1 / wake.rt.width, 1 / wake.rt.height) }, uSun: { value: new THREE.Vector3() }, uSunC: { value: new THREE.Vector3() }, uFog: { value: new THREE.Color() }, uFogD: { value: 0 }, uZen: { value: new THREE.Vector3() }, uSeason: { value: 0 } }, uTime: clock.uTime, uRain: AIR.rain, uNight: AIR.night, uDay: AIR.day, uHazeD: AIR.hazeD, uHazeC: AIR.hazeC, uGlow: GLOW, uFlash: AIR.flash };
  const mat = new THREE.ShaderMaterial({ uniforms: U, defines: mirror ? { MIRROR: '' } : {}, vertexShader: `varying vec3 vW; varying vec4 vM; uniform mat4 uMirrorM; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vM=uMirrorM*w; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vW; varying vec4 vM; uniform sampler2D tN,tBed,tWake,tMirror; uniform vec4 uBed,uWk; uniform vec2 uWp; uniform vec3 uSun,uSunC,uFog,uZen,uHazeD,uHazeC; uniform float uTime,uRain,uNight,uDay,uFogD,uSeason,uGlow,uFlash;
      float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
      vec2 rings(vec2 p, float t){ vec2 o=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(k==0?1.35:2.1)+float(k)*17.3, c=floor(q); for(int i=-1;i<2;i++) for(int j=-1;j<2;j++){ vec2 g=c+vec2(i,j); float r=h1(g+3.1), T=t*(.85+.4*r)+r*9., s=floor(T), a=fract(T); if(h1(g+s*7.7)>uRain*.9) continue; vec2 at=g+vec2(h1(g+s*1.7),h1(g+s*2.9+5.)); vec2 d=q-at; float l=length(d), R=a*1.05, w=exp(-pow((l-R)*13.,2.))*(1.-a)*(1.-a); o+=d/max(l,.001)*w*sin((l-R)*34.); } } return o; }
      vec3 skyAt(vec3 r){ float y=max(r.y,0.); vec3 c=mix(uFog,uZen,smoothstep(0.,.75,sqrt(y))); return c+uHazeC*pow(max(dot(r,uHazeD),0.),6.)*.8; }
      vec4 station(vec3 p, vec3 r){ // the house as a plain picture, for phones that draw no mirror: two level planes, glass between them
        vec2 X=vec2(${(-Math.sin(TURN)).toFixed(4)},${Math.cos(TURN).toFixed(4)}), Z=vec2(${(-Math.cos(TURN)).toFixed(4)},${(-Math.sin(TURN)).toFixed(4)}); float z=dot(p.xz,Z), dz=dot(r.xz,Z), t=(${(ROOF[3]).toFixed(2)}-z)/dz; if(t<0.) return vec4(0.); vec3 q=p+r*t; float x=dot(q.xz,X), y=q.y-${DECK.toFixed(2)}; vec2 so=vec2(.35+.03*t,.3+.045*t); /* the further the way of the light, the softer the picture; waves draw it out most in height */
        #define BAND(v,a,b,s) (smoothstep((a)-s,(a)+s,v)*(1.-smoothstep((b)-s,(b)+s,v)))
        float body=BAND(x,${HOUSE.x0.toFixed(1)},${HOUSE.x1.toFixed(1)},so.x)*BAND(y,0.,${CEIL.toFixed(2)},so.y), plane=BAND(x,${ROOF[0].toFixed(1)},${ROOF[1].toFixed(1)},so.x)*BAND(y,${CEIL.toFixed(2)},${TOP.toFixed(2)},so.y); plane=max(plane,BAND(x,15.,${ROOF[1].toFixed(1)},so.x)*BAND(y,${HOUSE.low.toFixed(2)},${UP.toFixed(2)},so.y)); vec3 day=mix(vec3(.16,.17,.15),vec3(.42,.37,.29),plane)*uFog*1.5, lit=vec3(1.,.62,.30)*mix(.62,.3,plane)*(.35+.65*smoothstep(8.,17.,x))*(.45+1.1*n2(vec2(x*.8,y*.45+3.)));  /* the garden is darker than the hall, and posts, people and lamps break the light up */ return vec4(mix(day,lit,uGlow*.85),max(body*.8,plane)); }
      void main(){
        vec3 toE=cameraPosition-vW; float D=length(toE); vec3 V=toE/D; vec2 p=vW.xz; float near=exp(-D/55.), mid=exp(-D/260.);
        float bedD=texture2D(tBed,(vec2(p.x,-p.y)-uBed.xy)*uBed.zw).r*4.25-1., deep=clamp(bedD+vW.y,0.,3.); vec2 bk=(vec2(p.x,-p.y)-uBed.xy)*uBed.zw; if(bk.x<0.||bk.y<0.||bk.x>1.||bk.y>1.) deep=3.;
        float gust=smoothstep(.28,.78,n2(p*.017+uTime*vec2(.05,.012))*.62+n2(p*.06-uTime*vec2(.07,.02))*.38), wind=mix(.32,1.,gust)*mix(.35,1.,smoothstep(.1,1.6,deep));
        vec2 s=(texture2D(tN,p*.043+uTime*vec2(.013,.006)).xy-.5)*.55*mix(.35,1.,mid); s+=(texture2D(tN,p*.121+vec2(.37,.11)-uTime*vec2(.021,-.017)).yx-.5)*.42*mix(.12,1.,mid); s+=(texture2D(tN,p*.37+vec2(.7,.2)+uTime*vec2(.05,.043)).xy-.5)*.40*near; s*=wind*(.30+.22*uRain);
        vec2 wu=(vec2(p.x,-p.y)-uWk.xy)*uWk.zw; vec4 wk=vec4(0.); if(wu.x>.002&&wu.y>.002&&wu.x<.998&&wu.y<.998){ wk=texture2D(tWake,wu); float st=1.4; float hx=texture2D(tWake,wu+vec2(uWp.x*st,0.)).r-texture2D(tWake,wu-vec2(uWp.x*st,0.)).r, hy=texture2D(tWake,wu+vec2(0.,uWp.y*st)).r-texture2D(tWake,wu-vec2(0.,uWp.y*st)).r; vec2 gr=vec2(hx/(2.*st*uWp.x/uWk.z),-hy/(2.*st*uWp.y/uWk.w)); s*=1.-.45*min(1.,wk.b); s+=gr*1.5; }
        if(uRain>.03&&D<70.) s+=rings(p,uTime)*.55*(1.-smoothstep(35.,70.,D));
        vec3 N=normalize(vec3(-s.x,1.,-s.y)); float cv=max(dot(N,V),.02); vec3 R=reflect(-V,N); R.y=abs(R.y);
        float F=.02+.98*pow(1.-cv,5.); F=mix(F,F*.72+.03,smoothstep(80.,600.,D)); // seen flat, many small waves show their steeper sides
        vec3 sky=skyAt(R); 
        #ifdef MIRROR
          vec2 mu=vM.xy/vM.w; vec2 off=(viewMatrix*vec4(s.x,0.,s.y,0.)).xy*vec2(1.,1.)*min(1.,9./D+.10)*.85; off.y=abs(off.y)*.35+(s.y*V.z+s.x*V.x)*-.55*min(1.,7./D+.06); mu+=vec2(off.x,off.y)*vec2(.62,.8); vec3 a=texture2D(tMirror,abs(1.-abs(1.-mu))).rgb; float bl=.004+.012*min(1.,D/140.); a+=texture2D(tMirror,abs(1.-abs(1.-mu-vec2(0.,bl)))).rgb+texture2D(tMirror,abs(1.-abs(1.-mu+vec2(0.,bl)))).rgb; a/=3.; sky=min(a,vec3(6.));
        #else
          vec4 q=vec4(0.); for(int i=0;i<3;i++){ vec3 r=reflect(-V,normalize(vec3(-s.x*(.45+.3*float(i)),1.,-s.y*(.45+.3*float(i))))); r.y=abs(r.y); vec4 a=station(vW,r); q+=vec4(a.rgb*a.a,a.a)/3.; } q.rgb/=max(q.a,.001); sky=mix(sky,q.rgb,q.a);
        #endif
        vec3 amb=uFog*.85+uZen*.25, sunl=uSunC*max(uSun.y,0.)/3.1416; 
        vec3 dry=mix(vec3(.115,.128,.080),vec3(.046,.082,.062),smoothstep(.1,2.4,deep)), wet=mix(vec3(.21,.165,.088),vec3(.118,.100,.050),smoothstep(.1,2.4,deep)); vec3 al=mix(dry,wet,uSeason); al*=.9+.25*n2(p*.05+4.); vec3 body=al*(amb*.9+sunl*.8);
        { vec2 X=vec2(${(-Math.sin(TURN)).toFixed(4)},${Math.cos(TURN).toFixed(4)}), Z=vec2(${(-Math.cos(TURN)).toFixed(4)},${(-Math.sin(TURN)).toFixed(4)}); vec2 q=vec2(dot(p,X),dot(p,Z)); float in1=smoothstep(-1.5,1.5,q.x)*(1.-smoothstep(${(ROOF[1] - 1.5).toFixed(1)},${(ROOF[1] + 1.5).toFixed(1)},q.x)); float un=in1*(1.-smoothstep(${(HOUSE.z1 - 1).toFixed(1)},${(HOUSE.z1 + 2.5).toFixed(1)},q.y))*smoothstep(-3.,0.,q.y); body*=1.-.72*un; sky*=1.-.35*un; float gl=in1*exp(-pow((q.y-${(ROOF[3] + 1).toFixed(1)})/4.2,2.)); body+=al*vec3(1.,.62,.32)*uGlow*gl*1.3; }
        vec3 c=mix(body,sky,F);
        { vec3 H=normalize(V+uSun); float nh=max(dot(N,H),0.), rough=mix(.05,.13,1.-near)+.05*uRain, a2=rough*rough, dd=nh*nh*(a2-1.)+1., spec=a2/(3.1416*dd*dd)*(.02+.98*pow(1.-max(dot(V,H),0.),5.))/max(4.*max(cv,uSun.y),.12); spec=1.6*spec/(1.6+spec); /* the glitter stays a path of light: a camera would not let it burn out the people before it */ c+=uSunC*spec*step(0.,uSun.y)*(1.-uRain*.95); }
        { float fo=wk.g, t=0.; if(fo>.01||deep<.2){ vec2 fq=p+vec2(n2(p*1.7+uTime*.11),n2(p*1.7+7.3-uTime*.09))*.34; float pop=mix(.5,n2(mat2(.6,-.8,.8,.6)*fq*17.),exp(-D/16.)); t=n2(fq*1.9)*.30+n2(mat2(.8,.6,-.6,.8)*fq*4.7+uTime*.06)*.30+n2(mat2(.6,-.8,.8,.6)*fq*9.7)*.22+pop*.18; } float k=smoothstep(.66-.52*min(1.,fo),.84-.46*min(1.,fo),t)*min(1.,fo*1.5); vec3 fc=vec3(.78,.80,.76)*(amb*.8+sunl*.9); c=mix(c,fc,k*.8); c=mix(c,al*1.9*(amb+sunl),wk.b*.16); float lap=(1.-smoothstep(.0,.16,deep))*smoothstep(.45,.75,t); c=mix(c,fc*.8,lap*.35); }
        c+=vec3(.5,.55,.65)*uFlash*F;
        float dd=D*uFogD; vec3 hf=1.-exp(-(dd*dd*vec3(.9,1.,1.16)+D*.00055*uDay*vec3(.7,1.,1.45))); c=mix(c,uFog+uHazeC*pow(max(dot(-V,uHazeD),0.),5.),hf);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2), mat); plane.name = 'river'; plane.frustumCulled = false; plane.renderOrder = -1; scene.add(plane);
  // the mirror: the same scene, seen from below the water by a camera turned over at the water's level
  const eye = new THREE.PerspectiveCamera(), clip = new THREE.Vector4(), P = new THREE.Plane(), q4 = new THREE.Vector4(), bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), size = new THREE.Vector2(), look = new THREE.Vector3(), at = new THREE.Vector3(), up = new THREE.Vector3();
  function reflect(renderer, camera, hidden) {
    const y = plane.position.y; renderer.getDrawingBufferSize(size).multiplyScalar(quality === 2 ? 0.75 : 0.5).floor(); if (mirror.width !== size.x || mirror.height !== size.y) mirror.setSize(size.x, size.y);
    camera.getWorldPosition(at); if (at.y < y + 0.02) return; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.near = camera.near; eye.far = camera.far; eye.position.set(at.x, 2 * y - at.y, at.z); camera.getWorldDirection(look); look.y = -look.y; up.set(0, 1, 0).applyQuaternion(camera.quaternion); up.y = -up.y; eye.up.copy(up); eye.lookAt(look.add(eye.position)); eye.updateMatrixWorld(); eye.projectionMatrix.copy(camera.projectionMatrix); 
    U.uMirrorM.value.copy(bias).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    P.set(new THREE.Vector3(0, 1, 0), -y + 0.015).applyMatrix4(eye.matrixWorldInverse); clip.set(P.normal.x, P.normal.y, P.normal.z, P.constant); const M = eye.projectionMatrix.elements; q4.set((Math.sign(clip.x) + M[8]) / M[0], (Math.sign(clip.y) + M[9]) / M[5], -1, (1 + M[10]) / M[14]); clip.multiplyScalar(2 / clip.dot(q4)); M[2] = clip.x; M[6] = clip.y; M[10] = clip.z + 1; M[14] = clip.w;
    const was = renderer.getRenderTarget(), sh = renderer.shadowMap.autoUpdate, off = hidden.filter((o) => o.visible); for (const o of off) o.visible = false; plane.visible = false; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(mirror); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(was); renderer.shadowMap.autoUpdate = sh; plane.visible = true; for (const o of off) o.visible = true;
  }
  return { plane, mat, wake, tide(h) { plane.position.y = h; },
    /** Q: where both boats are now. hidden: what the mirror leaves out. */
    update(renderer, camera, Q, hidden = [], season = 0) { const S = sky.material.uniforms; U.uSun.value.copy(sun.userData.dir || U.uSun.value); U.uSunC.value.set(sun.color.r, sun.color.g, sun.color.b).multiplyScalar(sun.intensity); U.uFog.value.copy(scene.fog.color); U.uFogD.value = scene.fog.density; U.uZen.value.copy(S.zen.value).lerp(S.grey.value, S.ovc.value); U.uSeason.value = season; wake.update(renderer, Q); if (mirror) reflect(renderer, camera, hidden); } };
}
