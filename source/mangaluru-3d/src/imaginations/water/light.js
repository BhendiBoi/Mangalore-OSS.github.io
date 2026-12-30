// The light in the house that was worked out beforehand (scripts/water-light.mjs), as pictures the shaders read: from which side how much of the sky arrives by day and how much of the lamps by night.
import * as THREE from 'three';
import { TURN, DECK } from './site.js';
import { UP, TOP, CEIL, ROOF } from './plan.js';
import { ROOMS as G, FLOORS as F, layerGLSL } from './lightgrid.js';
const f = (v) => (v < 0 ? `(${v.toFixed(4)})` : v.toFixed(4)), blank = () => { const t = new THREE.Data3DTexture(new Uint8Array([120, 120, 120, 255]), 1, 1, 1); t.needsUpdate = true; return t; };
/** How far the warm light in the house and in the boats is up, 0 to 1. */
/** How much of the sun's disc stands in the sky, 0..1: with it goes its image in the panes. */
export const DISC = { value: 1 };
export const GLOW = { value: 0 };
export const LIGHT = { uGlow: GLOW, uRoomA: { value: blank() }, uRoomB: { value: blank() }, uRoomC: { value: blank() }, uFloor: { value: null } };
async function pixels(name) { const img = new Image(); img.src = name; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; }
/** Fetches the two pictures. Without them the house has one even light. */
export async function loadLight() {
  const [R, L] = await Promise.all([pixels(new URL('./light-rooms.png', import.meta.url).href), pixels(new URL('./light-floors.png', import.meta.url).href)]), n = G.nx * G.nz * G.ny, T = [0, 1, 2].map(() => new Uint8Array(n * 4));
  // twelve numbers for each point, dealt out to three pictures: sky from the four sides; sky and lamps from below and above; lamps from the four sides
  const to = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2], [2, 3], [1, 2], [1, 3]]; for (let k = 0; k < 12; k++) { const [t, c] = to[k], from = Math.floor(k / 3) * n; for (let i = 0; i < n; i++) T[t][i * 4 + c] = R[(from + i) * 4 + k % 3]; }
  ['uRoomA', 'uRoomB', 'uRoomC'].forEach((u, i) => { const t = new THREE.Data3DTexture(T[i], G.nx, G.nz, G.ny); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; LIGHT[u].value = t; });
  const d = new Uint8Array(L.length), m = F.nx * F.nz; for (let i = 0; i < m * 2; i++) { d[i * 4] = L[i * 4]; d[i * 4 + 1] = L[i * 4 + 1]; d[i * 4 + 2] = L[i * 4 + 2]; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, F.nx, F.nz * 2); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; LIGHT.uFloor.value = t;
}
const s = Math.sin(TURN), c = Math.cos(TURN);
/** stat(p): a place in the station's axes. houseLight(p, N): x how much of the sky arrives (1: open ground), y how much of the lamps, both already made ready for the eye (which gets used to a room; ceilings a little more, for they are what makes a low room light), z how far this counts (0: outside the house). */
export const HALL = `uniform float uGlow; uniform mediump sampler3D uRoomA, uRoomB, uRoomC; uniform sampler2D uFloor;
  vec2 stat(vec3 p){ return vec2(${f(-s)}*p.x+${f(c)}*p.z, ${f(-c)}*p.x-${f(s)}*p.z); }
  ${layerGLSL(f)}
  vec3 houseLight(vec3 p, vec3 N){ vec2 a=stat(p); float y=p.y-${f(DECK)}; float o=max(max(${f(ROOF[0] - 1.4)}-a.x,a.x-${f(ROOF[1] + 0.6)}),max(${f(ROOF[2] - 0.4)}-a.y,a.y-${f(ROOF[3] + 0.9)})); if(o>0.||y<-1.) return vec3(1.,0.,0.); vec3 n=vec3(dot(N,vec3(${f(-s)},0.,${f(c)})),N.y,dot(N,vec3(${f(-c)},0.,${f(-s)}))); vec2 e=vec2(1.,0.);
    float lv=y>${f(TOP - 0.3)}?2.:y>${f(UP - 0.1)}?1.:0., fy=y-(lv>1.5?${f(TOP)}:lv>.5?${f(UP)}:0.);
    if(y<${f(CEIL + 0.12)}){ vec3 q=vec3((a+n.xz*.34-vec2(${f(G.x)},${f(G.z)}))/${f(G.step)}, layerOf(clamp(y+n.y*.1,0.,${f(CEIL)}))); q=(q+.5)/vec3(${f(G.nx)},${f(G.nz)},${f(G.ny)}); vec4 A=texture(uRoomA,q), B=texture(uRoomB,q), C=texture(uRoomC,q); A*=A; B*=B; C*=C; vec3 w=n*n; e=1.5*vec2((n.x<0.?A.x:A.y)*w.x+(n.z<0.?A.z:A.w)*w.z+(n.y<0.?B.x:B.y)*w.y, (n.x<0.?C.x:C.y)*w.x+(n.z<0.?C.z:C.w)*w.z+(n.y<0.?B.z:B.w)*w.y); }
    float k=smoothstep(.75,.95,n.y)*(1.-smoothstep(.035,.09,abs(fy))); if(k>0.){ vec2 u=(a-vec2(${f(F.x)},${f(F.z)}))/${f(F.step)}; u=clamp(u,vec2(.5),vec2(${f(F.nx - 0.5)},${f(F.nz - 0.5)})); u.x/=${f(F.nx)}; vec3 D=texture2D(uFloor,vec2(u.x,u.y/${f(F.nz * 2)})).rgb, L=texture2D(uFloor,vec2(u.x,u.y/${f(F.nz * 2)}+.5)).rgb; vec2 g=lv<.5?vec2(D.r,L.r):lv<1.5?vec2(D.g,L.g):vec2(D.b,L.b); e=mix(e,g*g*1.5,k); }
    float edge=smoothstep(0.,1.,-o); return vec3(min(1.35,pow(max(e.x,0.),.5)*1.22)*(1.+.22*smoothstep(-.6,-.95,n.y)), (1.-exp(-e.y*6.))*edge, edge); }`;
