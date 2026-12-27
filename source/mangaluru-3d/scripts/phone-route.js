// The longer leg is baked separately, so a route export cannot invalidate
// the measured opening or add anything to its critical download.
import * as T from 'three';
import { groundHeight } from '../src/terrain.js';
import { TILES, TILE, tileSteps } from '../src/route/ground.js';
import { room } from '../src/route/fence.js';
import { squares, CELL } from '../src/route/build.js';
import { AREA, groundSteps } from '../src/ground.js';
import { wallSteps } from '../src/walls.js';
import { buildingSteps } from '../src/buildings.js';
import { plantSteps } from '../src/plants.js';
import { streetSteps } from '../src/street.js';
import { LEAN } from '../src/lean.js';
import { readHeights } from '../src/ready/heights.js';
import { piece } from './phone-city-pack.js';

const name=t=>t.i+'_'+t.j;
const opening=t=>t.i>=2&&t.i<=4&&t.j>=0&&t.j<=1;
export function routePlan(C,initial,points) {
  const guide=[];
  for(let d=-36;d<=C.length+40;d+=2){
    const s=C.start.s+d;
    guide.push([...C.P.at(s).slice(0,2),C.P.heading(s)]);
  }
  function nearest(e,n,r=0){
    let best=Infinity,at;
    for(const p of points||guide){
      const x=Math.max(0,Math.abs(e-p[0])-r),y=Math.max(0,Math.abs(n-p[1])-r),d=x*x+y*y;
      if(d<best){best=d;at=p;}
    }
    return {d:Math.sqrt(best),at};
  }
  const along=(tiles,size,reach)=>tiles.map(t=>{
    const e=(t.i+.5)*size,n=(t.j+.5)*size;
    return {t,e,n,r:size/2,d:nearest(e,n,size/2).d,at:nearest(e,n).at};
  }).filter(a=>a.d<=reach).sort((a,b)=>guide.indexOf(a.at)-guide.indexOf(b.at));
  const streets=along(squares(),CELL,155).filter(a=>!initial.includes(name(a.t)));
  const ground=along(TILES,TILE,50).filter(a=>!opening(a.t));
  const near=streets.filter(a=>a.d<=35);
  const names=near.map(a=>name(a.t));
  const places=[];
  for(const a of streets)places.push([name(a.t),a.e,a.n,a.r,a.d<=35?'street':'far']);
  for(const a of ground)places.push(['floor-'+name(a.t),a.e,a.n,a.r,'floor']);
  places.push(['crossing',-26,-12,86,'floor'],['junction',-26,-12,86,'model']);
  return {ground,guide,names,places,nearest,near,marks:C.marks};
}

export async function* floors({load,plan,S,shared,road}){
  const heights={...readHeights(await load('heights')),...readHeights(await load('heights-road'))};
  const scene=new T.Scene();
  for(const {t} of plan.ground){
    for(const _ of tileSteps(scene,S,t,LEAN.part,heights[t.i+','+t.j]))void _;
    const m=scene.children.pop();
    if(!m){
      // A tile wholly inside AREA is covered by the continuous crossing.
      plan.places=plan.places.filter(([key])=>key!=='floor-'+name(t));
      continue;
    }
    const file=piece(shared,1024);
    road(m,t,file);
    yield ['floor-'+name(t),await file.save()];
  }
  if(plan.extra)return;
  for(const _ of groundSteps(scene,S))void _;
  const cross=piece(shared);
  road(scene.children.pop(),{...AREA,size:AREA.e1-AREA.e0},cross);
  yield ['crossing',await cross.save()];
}
export function junction(mats){
  const root=new T.Group();
  for(const steps of [wallSteps,buildingSteps,plantSteps,streetSteps])
    for(const _ of steps(root,mats))void _;
  return root;
}

export async function routeData(plan,parked,grid,extra) {
  const file=piece(extra), cells=[];
  // Half-metre samples in the same 32 m cells as the collision map.
  const keys=new Set();
  for(const [e,n] of plan.points||plan.guide)for(let i=Math.floor((e-23)/32);i<=Math.floor((e+23)/32);i++)
    for(let j=Math.floor((n-23)/32);j<=Math.floor((n+23)/32);j++)keys.add(i+','+j);
  for(const key of keys){
    if(plan.covered?.has(key))continue;
    const [i,j]=key.split(',').map(Number), heights=new Int16Array(65*65),closed=new Uint8Array(65*65);
    for(let y=0;y<65;y++)for(let x=0;x<65;x++){
      const e=i*32+x/2,n=j*32+y/2;
      heights[y*65+x]=Math.round(1000*groundHeight(e,n));
      closed[y*65+x]=room(e,n,'auto')<0;
    }
    const block=grid.tiles.get(key);
    cells.push([i,j,file.put(heights),file.put(closed),block?file.put(block):null]);
  }
  return file.save({cells,guide:plan.guide,marks:plan.marks,places:plan.places,areas:plan.areas,
    parked:parked.map(({e,n,h,L,W})=>[e,n,h,L,W])},extra);
}
