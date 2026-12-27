// Take collision and height cells from both exports. Each starting area
// covers the distance to the next centre plus room to drive while loading.
import { readFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { unpack } from '../src/phone-city/unpack.js';
import { compress } from './phone-compress.mjs';
import { writer } from '../src/phone-city/format.js';

export function starts(dir,stage,areas,save){
  const read=(folder,key)=>unpack(Uint8Array.from(gunzipSync(readFileSync(folder+key+'.pcz'))).buffer);
  const road=read(dir,'route'), extra=read(stage,'extensions');
  const centres=[];
  for(const [e,n] of areas.anchors){
    if(centres.some(([x,y])=>Math.hypot(x-e,y-n)<86))continue;
    const key='area-'+centres.length, {put,finish}=writer(), cells=[];
    for(const {data,get} of [road,extra]){
      for(const [i,j,...refs] of data.cells){
        if(Math.hypot(32*i+16-e,32*j+16-n)>205)continue;
        cells.push([i,j,...refs.map(r=>r&&put(get(r)))]);
      }
    }
    const parked=[...road.data.parked,...extra.data.parked].filter(([x,y])=>Math.hypot(e-x,n-y)<205);
    save(key,gzipSync(finish({cells,parked,groups:[],images:[]}),{level:9}));
    centres.push([e,n,key]);
  }
  areas.anchors=centres;
}

// The race bundles its first six slabs with the auto. Elsewhere only the
// vehicle and the sky belong in the first request. Reuse its packed arrays.
export function separate(dir,save){
  const read=key=>unpack(Uint8Array.from(gunzipSync(readFileSync(dir+key+'.pcz'))).buffer);
  const drive=read('drive'), {data,get}=drive;
  function copy(w,g,read){
    const o={...g};
    for(const k of ['p','n','c','i','uv','tag','instances'])if(g[k])o[k]=w.put(read(g[k]));
    return o;
  }
  function finish(key,w,groups,images,more={}){
    const triangles=groups.reduce((n,g)=>n+g.i[2]/3*(g.instances?g.instances[2]/16:1),0);
    save(key,gzipSync(compress(w.finish({groups,images,triangles,error:data.error,...more})),{level:9}));
  }
  const base=writer(), sky=base.put(get(data.sky));
  const {sun,eye,map,marks,guide,parked,spawn,bars}=data.world;
  finish('day',base,[],[sky],{sky,light:data.light,maps:data.maps,axle:data.axle,
    world:{sun,eye,map,marks,guide,parked,spawn,bars,blocks:[]}});
  for(const floor of [false,true]){
    const w=writer(),groups=data.groups.filter(g=>(g.mode==='ground')===floor).map(g=>copy(w,g,get));
    finish(floor?'floor-bunts':'player-auto',w,groups,[w.put(get(data.images[0]))],floor?{}:{axle:data.axle,eye});
  }
  // The damage fallback has naked trunks. Use the same leaf poses as
  // the detailed junction with a reduced density until it arrives.
  const solid=read('far-junction'), detail=read('junction'), w=writer();
  const leaf=read('surfaces').data.leaves.broad;
  const groups=solid.data.groups.map(g=>copy(w,g,solid.get));
  for(const g of detail.data.groups){
    if(!g.instances||g.mode!=='cut')continue;
    const poses=detail.get(g.instances), a=[];
    for(let i=0;i<poses.length;i+=16*4)a.push(...poses.subarray(i,i+16));
    const o=copy(w,{...g,instances:null,picture:leaf},detail.get);
    groups.push({...o,instances:w.put(new Float32Array(a))});
  }
  finish('trees-junction',w,groups,[]);
}
