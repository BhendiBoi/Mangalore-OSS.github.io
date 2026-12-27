// The light of the old page at its own hour, taken from src/env.js itself:
// sun, haze, exposure, what the sky sends to a surface, and its picture.
// Bake only. The phone gets some numbers and one small image.
import * as T from 'three';
import { makeSky, buildEnv } from '../src/env.js';
import { AIR } from '../src/reveal.js';
import { canvas } from '../src/textures.js';

// Nine numbers a colour for the light on a surface from all sides, divided
// by pi. This is what the fully blurred environment map gives in three.js.
const basis=([x,y,z])=>[.282095,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)];
const cosine=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25], folded=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];

export async function daylight(expected) {
  const renderer=new T.WebGLRenderer(), scene=new T.Scene(), camera=new T.PerspectiveCamera();
  const sun=new T.DirectionalLight(), sky=makeSky();
  scene.fog=new T.FogExp2(0,0);scene.add(sky);
  const env=buildEnv({scene,camera,renderer,sun,sky,height:()=>0,lamps:[],boards:()=>[],capture(){},
    fleet:{movers:[]}});
  env.set({hour:15.4,sky:0},true);
  const dir=sun.userData.dir;
  if(dir.distanceTo(new T.Vector3(...expected))>1e-4)throw Error('Another sun');
  const u=sky.material.uniforms, view=new T.Scene();
  view.add(sky);
  const read=(w,h,cam)=>{
    const target=new T.WebGLRenderTarget(w,h,{type:T.FloatType});
    renderer.setRenderTarget(target);renderer.render(view,cam);
    const a=new Float32Array(4*w*h);
    renderer.readRenderTargetPixels(target,0,0,w,h,a);
    renderer.setRenderTarget(null);target.dispose();
    return a;
  };
  u.env.value=1;
  const sums=Array.from({length:9},()=>[0,0,0]), N=96;
  let whole=0;
  for(const [to,up] of [[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]]){
    const cam=new T.PerspectiveCamera(90,1,.1,10);
    cam.up.set(...up);cam.lookAt(...to);cam.updateMatrixWorld();
    const a=read(N,N,cam), d=new T.Vector3();
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){
      const x=(i+.5)/N*2-1,y=(j+.5)/N*2-1,w=4/(N*N*(x*x+y*y+1)**1.5);
      d.set(x,y,-1).normalize().transformDirection(cam.matrixWorld);
      const b=basis(d.toArray());
      whole+=w;
      for(let k=0;k<9;k++)for(let c=0;c<3;c++)sums[k][c]+=w*b[k]*a[4*(j*N+i)+c];
    }
  }
  if(Math.abs(whole-4*Math.PI)>.05)throw Error('Sky not covered');
  u.env.value=0;
  const gain=scene.environmentIntensity, exposure=renderer.toneMappingExposure/.6;
  const round=a=>a.map(x=>+x.toPrecision(5));
  const shine=sun.color.clone().multiplyScalar(sun.intensity*exposure/Math.PI).toArray();
  const light={
    sun:round(shine),
    sky:sums.flatMap((a,k)=>round(a.map(x=>x*cosine[k]*folded[k]*gain*exposure))),
    fog:round(scene.fog.color.toArray().map(x=>x*exposure)), dense:scene.fog.density,
    glow:round(AIR.hazeC.value.toArray().map(x=>x*exposure)), day:AIR.day.value, gain, exposure,
  };
  // The dome unrolled: east to west across, height squared up the side, so
  // most rows lie low where a driver looks. Drawn with the old page's curve.
  const W=2048,H=320,dome=new T.ShaderMaterial({uniforms:u,depthTest:false,
    vertexShader:'varying vec2 q; void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:sky.material.fragmentShader.replace('varying vec3 d;','varying vec2 q; vec3 d;')
      .replace('void main(){','void main(){ float up_=q.y*q.y, flat_=sqrt(1.-up_*up_), turn_=6.2831853*q.x; d=vec3(sin(turn_)*flat_,up_,-cos(turn_)*flat_); ')});
  view.remove(sky);view.add(new T.Mesh(new T.PlaneGeometry(2,2),dome));
  view.children[0].frustumCulled=false;
  const a=read(W,H,camera), c=canvas(W,H), ctx=c.getContext('2d'), image=ctx.createImageData(W,H);
  const fit=x=>(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);
  const srgb=x=>255*Math.min(1,Math.max(0,x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055));
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const at=4*((H-1-j)*W+i), [r,g,b]=[0,1,2].map(k=>a[at+k]*exposure), to=4*(j*W+i);
    const x=fit(.59719*r+.35458*g+.04823*b),y=fit(.076*r+.90834*g+.01566*b),z=fit(.0284*r+.13383*g+.83777*b);
    image.data.set([srgb(1.60475*x-.53108*y-.07367*z),srgb(-.10208*x+1.10813*y-.00605*z),srgb(-.00327*x-.07276*y+1.07602*z),255],to);
  }
  ctx.putImageData(image,0,0);
  const blob=await new Promise(done=>c.toBlob(done,'image/webp',.9));
  renderer.dispose();
  return {light,picture:new Uint8Array(await blob.arrayBuffer())};
}
