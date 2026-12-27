// Adapt the light files offline. Keep the packed positions and quaternions
// of distant leaves so they go straight into instanced vertex attributes.
import { read, SIZE, SHADE } from '../src/light.js';
import { frond } from '../src/plantkit.js';
import { writer, read as unpack } from '../src/phone-city/format.js';
import { PlaneGeometry } from 'three';
import { readFileSync } from 'node:fs';
export async function distance(path) {
  const url='data:application/octet-stream;base64,'+readFileSync(path).toString('base64');
  const {head,groups,cards,fronds}=await read(url);
  const {put,finish}=writer(), draws=[];
  const base={mode:'solid',side:0,opacity:1,extent:1};
  for(const g of groups)draws.push({...base,origin:head.at,scale:[head.size,head.size,head.size],
    p:put(g.p),c:put(g.c),n:g.n&&put(g.n),i:put(g.corners<65536?Uint16Array.from(g.i):g.i)});
  function leaves(g,a,count,kind) {
    if(!count)return;
    const {position,uv,normal}=g.attributes;
    const leaves={centre:put(a.p),turn:put(a.q),size:put(a.s),shade:put(a.c),count,kind,
      origin:head.at,units:[head.size,1/SIZE,1/SHADE]};
    draws.push({...base,side:2,mode:'cut',origin:[0,0,0],scale:[.0002,.0002,.0002],leaves,
      p:put(Int16Array.from(position.array,x=>Math.round(x*5000))),
      uv:put(Int16Array.from(uv.array,x=>Math.round(x*32767))),
      n:put(Int8Array.from(normal.array,x=>Math.round(x*127))),
      i:put(g.index.array),c:put(new Uint8Array(position.array.length).fill(255))});
  }
  for(const group of cards)leaves(new PlaneGeometry(),group,group.n,group.kind);
  leaves(frond(4.2,3),fronds,head.fronds,'palm');
  return finish({groups:draws,images:[],triangles:head.tris});
}

// Ground tiles and the hand-built junction have no street .bin. Keep a
// separate unpainted copy of their solid surfaces for damaged downloads.
export function backup(bytes){
  const {data,get}=unpack(bytes.buffer),{put,finish}=writer();
  const groups=[];
  let triangles=0;
  for(const g of data.groups){
    if(g.instances||!['solid','ground'].includes(g.mode))continue;
    const c=g.mode==='ground'?new Uint8Array(g.p[2]).fill(111):get(g.c);
    groups.push({origin:g.origin,scale:g.scale,side:g.side,mode:'solid',opacity:1,extent:1,
      p:put(get(g.p)),i:put(get(g.i)),c:put(c),n:g.n&&put(get(g.n))});
    triangles+=g.i[2]/3;
  }
  if(!triangles)throw Error('Missing solid fallback');
  return finish({groups,triangles,images:[],error:data.error});
}
