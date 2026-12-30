// Rain: thin streaks round the eye. Under the roofs of the station and of the boats none falls.
import * as THREE from 'three';
import { AIR, clock } from '../../reveal.js';
import { setSeed, rnd } from '../../textures.js';
import { TURN, DECK } from './site.js';
import { ROOF, TOP } from './plan.js';

export function buildRain(scene, boats, quality) {
  setSeed(77); const N = quality === 0 ? 1100 : quality === 2 ? 9000 : 5000, a = new Float32Array(N * 4), g = new THREE.InstancedBufferGeometry(); for (let i = 0; i < N * 4; i++) a[i] = rnd(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
  const U = { uTime: clock.uTime, uRain: AIR.rain, uEye: { value: new THREE.Vector3() }, uB: { value: boats.map(() => new THREE.Matrix4()) }, uFog: { value: new THREE.Color() }, uGlow: AIR.night }, m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U,
    vertexShader: `attribute vec4 a; uniform float uTime,uRain; uniform vec3 uEye; uniform mat4 uB[2]; varying float vA; varying vec2 vQ;
      void main(){ vec3 box=vec3(44.,17.,44.); float sp=8.2+2.6*a.w; vec3 p=vec3(a.x*box.x, a.y*box.y-uTime*sp, a.z*box.z); p.x+=.09*uTime*sp; vec3 o=uEye-box*.5; o.y=uEye.y-7.; p=o+mod(p-o,box);
        vec2 s=vec2(${(-Math.sin(TURN)).toFixed(4)}*p.x+${Math.cos(TURN).toFixed(4)}*p.z, ${(-Math.cos(TURN)).toFixed(4)}*p.x-${Math.sin(TURN).toFixed(4)}*p.z);
        bool dry=s.x>${ROOF[0].toFixed(2)}&&s.x<${ROOF[1].toFixed(2)}&&s.y>${ROOF[2].toFixed(2)}&&s.y<${ROOF[3].toFixed(2)}&&p.y<${(DECK + TOP).toFixed(2)};
        for(int i=0;i<2;i++){ vec3 q=(uB[i]*vec4(p,1.)).xyz; if(abs(q.x)<3.6&&q.z>-9.2&&q.z<11.5&&q.y<3.15&&q.y>-.2) dry=true; }
        float on=step(a.w*.97+.02*a.x,uRain)*(dry?0.:1.); vec3 v=normalize(cameraPosition-p), dir=normalize(vec3(-.09,1.,0.)), r=normalize(cross(dir,v)); float d=distance(cameraPosition,p); float len=.34+.3*a.x; p+=dir*position.y*len+r*position.x*(.0022+.0009*d)*on; vA=on*smoothstep(.5,1.6,d)*(1.-smoothstep(15.,22.,d)); vQ=vec2(position.x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(on<.5) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: 'uniform vec3 uFog; uniform float uGlow; varying float vA; varying vec2 vQ; void main(){ float k=(1.-vQ.x*vQ.x)*smoothstep(0.,.25,vQ.y)*smoothstep(1.,.6,vQ.y); gl_FragColor=vec4(uFog*1.25+vec3(.10,.09,.075)*uGlow, vA*k*.34);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 9; mesh.name = 'rain'; scene.add(mesh);
  return { mesh, update(camera) { mesh.visible = AIR.rain.value > 0.03; if (!mesh.visible) return; camera.getWorldPosition(U.uEye.value); boats.forEach((b, i) => U.uB.value[i].copy(b.matrixWorld).invert()); U.uFog.value.copy(scene.fog.color); } };
}
