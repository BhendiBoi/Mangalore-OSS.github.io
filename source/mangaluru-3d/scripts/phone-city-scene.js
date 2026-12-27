import { players } from './phone-players.js';
// Run only in the baking page. Keep the four opening squares in race order.
import * as T from 'three';
import { squares, buildRoute, CELL } from '../src/route/build.js';
import { TILES, TILE, tileSteps } from '../src/route/ground.js';
import { room } from '../src/route/fence.js';
import { Fine } from '../src/fine.js';
import { LEAN, trim } from '../src/lean.js';
import { PRESETS } from '../src/quality.js';
import { solids, coplanar } from '../src/zfix.js';
import { mixOne } from '../src/mixer.js';
import { canvas } from '../src/textures.js';
import { groundHeight } from '../src/terrain.js';
import { leafMaterial } from '../src/plantkit.js';
import { phonePeople } from './phone-people.js';
import { phoneTraffic } from './phone-traffic.js';
import { buildFleet } from '../src/fleet.js';
import { restoreTraffic } from '../src/ready/traffic.js';
import { readHeights } from '../src/ready/heights.js';
import { heroAuto } from '../src/vehicle/cabin.js';
import { VEHICLES } from '../src/game/handling.js';
import { Obstacles } from '../src/game/play.js';
import { raceMarkers, markTurns } from '../src/game/race/index.js';
import { course, wrongWays } from '../src/game/race/course.js';
import { sunAt } from '../src/env.js';
import walls from '../src/places/walls.data.js';
import { routePlan, floors, junction, routeData } from './phone-route.js';
import { piece, sheet } from './phone-city-pack.js';
import { LOOKS } from './phone-looks.js';
import { daylight } from './phone-light.js';
import { courseMap } from './phone-map.js';
import { neighbourhoods } from './phone-areas.js';
import { town } from './phone-town.js';

const first=['2_0','1_0','2_1','3_0'];
const id=q=>q.i+'_'+q.j;
const x0=192,y0=16,width=160,height=112;

const surfaces={conc:'plaster',clad:'plaster',wood:'bark'};
function evenness(image){
  const c=canvas(16),x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(image,0,0,16,16);
  const d=x.getImageData(0,0,16,16).data;
  let sum=0;
  for(let i=1;i<d.length;i+=4)sum+=d[i];
  return sum/256/255;
}
const A=VEHICLES.auto;
function world(P,start,parked,grid,file) {
  // Half metre height samples, the same spacing as lean.easy. Retain the
  // original 20 cm wall cells. The phone fence also closes this first leg.
  const w=width*2+1,h=height*2+1, values=new Int16Array(w*h), closed=new Uint8Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const e=x0+i/2,n=y0+j/2;
    values[j*w+i]=Math.round(groundHeight(e,n)*1000);
    closed[j*w+i]=room(e,n,'auto')<0;
  }
  const blocks=[];
  for(const [key,a] of grid.tiles){
    const [i,j]=key.split(',').map(Number);
    if(i*32>=x0+width || j*32>=y0+height || (i+1)*32<=x0 || (j+1)*32<=y0)continue;
    blocks.push([i,j,file.put(a)]);
  }
  const guide=[];
  for(let s=start.s-36;s<start.s+155;s+=2)guide.push([...P.at(s).slice(0,2),P.heading(s)]);
  const s=start.s-3-A.L/2,[e,n]=P.at(s);
  const sun=sunAt(15.4), az=sun.az*Math.PI/180, el=sun.el*Math.PI/180;
  return {x0,y0,w,h,heights:file.put(values),closed:file.put(closed),blocks,guide,
    spawn:{e,n,h:P.heading(s)},parked:parked.map(({e,n,h,L,W})=>[e,n,h,L,W]),
    sun:[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)]};
}

function road(m,t,file) {
  // Read the same road mask, tyre marks and hand-painted details that feed water.js.
  const sh={uniforms:{},vertexShader:'',fragmentShader:''};
  m.material.userData.patch(sh);
  const {tSplat,tDecal}=sh.uniforms, N=384, image=canvas(N), ctx=image.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(tSplat.value.image,0,0,N,N);
  // Retain the material weights in RGB. Decals have a separate patch of the sheet.
  const mask=file.local.add(image), decal=file.local.add(tDecal.value.image);
  // The tile mask can use world coordinates. Save the original road's
  // along/across measurements as UVs for the slab joints instead.
  const g=m.geometry;
  g.setAttribute('uv',g.attributes.run);
  const zebras=sh.uniforms.uZeb.value.filter(z=>z.y>z.x).map(z=>z.toArray().map(x=>Math.round(x*1000)/1000));
  file.mesh(m,{picture:mask,ground:[t.e0,t.n0,t.size||TILE],decal,zebras:zebras.length?zebras:undefined});
}

export async function* bake(load,route=false,preview,city) {
  if(!LEAN.on)throw Error('Use ?detail=phone');
  LEAN.still=true;
  if(city?.player){
    yield* players(neighbourhoods().points,city.player);
    return;
  }
  const shared=sheet(2048), S={}, maps={};
  for(const name of ['concrete','asphalt','soil','verge','cobble','plaster','paver','bark','rubble','coursed','laterite','tile','sheet','flag','chequer','algae']){
    const s=S[name]=mixOne(name);
    maps[name]=shared.add(s.map.image,Math.min(1,256/s.map.image.width));
    maps[name][0]=-1-maps[name][0];
  }
  const mats=new Proxy({}, {get:(obj,key)=>{
    if(obj[key])return obj[key];
    const [macro,streak,roughness,metalness]=LOOKS[key]||[0,0,1,0], own=S[surfaces[key]||key];
    // The pictures of roughness are nearly even. One number does.
    const m=obj[key]=new T.MeshStandardMaterial({vertexColors:true,metalness,roughness:own?roughness*evenness(own.roughnessMap.image):roughness});
    m.userData={macro,streak};
    return m;
  }});
  // The hand-built junction copies the palette with object spread.
  for(const key of [...Object.keys(maps),...Object.keys(surfaces),'paint','metal','dark','acp','panel','glass','lit'])void mats[key];
  const prepared=restoreTraffic(await load('traffic')), C=course(prepared.T.paths), grid=new Obstacles(groundHeight);
  await grid.load(walls,new T.Group());
  if(!route){
    yield ['traffic',await phoneTraffic(prepared.T,C,shared)];
    yield ['people',await phonePeople(prepared,grid,C)];
  }
  const area=city&&neighbourhoods();
  const plan=route&&routePlan(C,first,area?.points);
  if(city){
    // Reuse every available square. Bake only additions to the route.
    plan.extra=true;
    plan.points=area.points;
    plan.areas={views:area.views,anchors:area.anchors,returns:area.returns};
    // Keep the police boards visible while the street is still light.
    // The full square already contains them at exactly these positions.
    const barriers=new Set(squares().map(q=>({...q,todo:q.todo.filter(([k])=>k==='barrier')})).filter(q=>q.todo.length));
    for(const result of buildRoute(new T.Scene(),mats,{left:barriers})){
      if(!result?.square)continue;
      const file=piece(shared,512);
      result.root.updateMatrixWorld(true);
      result.root.traverseVisible(m=>{if(m.isMesh)file.mesh(m);});
      yield ['bars-'+id(result.square),await file.save()];
    }
    plan.covered=new Set(city.cells);
    plan.ground=plan.ground.filter(a=>!city.files.includes('floor-'+id(a.t)));
    plan.names=plan.names.filter(k=>!city.files.includes(k));
  }
  const names=route?plan.names:first;
  const extra=sheet(2048);
  // Page zero is already occupied by the opening's shared materials.
  const pictures=route?{add(...args){const [i,...rest]=extra.add(...args);return [i+(city?3:1),...rest];}}:shared;
  const parked=prepared.parked.filter(p=>names.includes(Math.floor(p.e/CELL)+'_'+Math.floor(p.n/CELL)) && (route?plan.nearest(p.e,p.n).d<50:Math.hypot(p.e-300,p.n-73)<110));
  prepared.parked=parked;
  // No moving herds in this first piece. Reuse the game's seating, tints,
  // paint, welding and distance cuts for the parked ones.
  prepared.T.all=[]; prepared.T.cars=[];
  const fleet=buildFleet(new T.Scene(),{prepared,height:groundHeight});

  const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,392/665,.05,800);
  const fine=new Fine(camera), Q=PRESETS.phone;
  const look=([e,n,h])=>{
    camera.position.set(e-Math.sin(h)*6,groundHeight(e,n)+2.8,-n+Math.cos(h)*6);
    camera.updateMatrixWorld();
  };
  if(route){
    yield* floors({load,plan,S,shared,road});
  }else{
    const base=piece(shared), data=world(C.P,C.start,parked,grid,base);
    data.map=courseMap(C);
    data.marks=C.marks;
    const ways=wrongWays(C);
    data.bars=ways.flatMap(g=>g.bars.map(b=>[b.e,b.n,b.yaw,.5,b.w+.3]));
    look([data.spawn.e,data.spawn.n,data.spawn.h]);
    const cabin=piece(shared);
    const hero=heroAuto(),{wheels,axle}=hero.userData;
    // Park the wiper and hide the dry windscreen's rain layer before
    // flattening the material. Its original shader is transparent when dry.
    hero.userData.cabin.update({v:0,steer:0});
    hero.updateMatrixWorld(true);
    data.eye=hero.userData.cabin.seats.front.eye.slice();
    data.eye[2]-=A.L/2;
    const {self,whole}=hero.userData.cabin;
    self.visible=true;
    const inside=new Set();
    hero.userData.cabin.group.traverseVisible(m=>inside.add(m));
    hero.traverseVisible(m=>{
      if(!m.isMesh)return;
      const w=wheels.find(w=>w.spin.children.includes(m));
      (inside.has(m)?cabin:base).mesh(m,{driver:m===self?'in':m===whole?'out':undefined,wheel:w && {front:w.front,r:w.r,at:w.steer.position.toArray()}});
    });
    const heights=readHeights(await load('heights'));
    for(const t of TILES)if(t.i>=2&&t.i<=4&&t.j>=0&&t.j<=1) {
      for(const _ of tileSteps(scene,S,t,LEAN.part,heights[t.i+','+t.j]))void _;
      const m=scene.children.pop(); if(m)road(m,t,base);
    }
    const sky=await daylight(data.sun);
    yield ['drive',await base.save({world:data,axle,maps,light:sky.light,sky:base.put(sky.picture)})];

    yield ['cabin',await cabin.save()];
    const signs=new T.Group(), race=piece(shared,768);
    raceMarkers(C,signs,groundHeight);
    markTurns(C,signs,ways,groundHeight);
    signs.updateMatrixWorld(true);
    signs.traverseVisible(m=>{if(m.isMesh)race.mesh(m);});
    yield ['race',await race.save()];

    // Fill the view beyond the first six tiles in the loading picture.
    // These are already in the route download. Only the baker needs them here.
    if(preview){
      const roadAhead=piece(shared);
      const rest=readHeights(await load('heights-road'));
      for(const t of TILES)if((t.i===1&&t.j===0)||(t.i>=0&&t.i<=3&&t.j===-1)){
        const key=t.i+','+t.j;
        for(const _ of tileSteps(scene,S,t,LEAN.part,heights[key]||rest[key]))void _;
        const m=scene.children.pop();if(m)road(m,t,roadAhead);
      }
      preview(await roadAhead.save());
    }
  }
  if(!route)yield ['far-town',await town(load)];
  const left=new Set(squares().filter(q=>names.includes(id(q))));
  const wires=[];
  function* results(){
    if(route&&!city)yield {root:junction(mats)};
    yield* buildRoute(scene,mats,{left,strings:new Set(),off:q=>names.indexOf(id(q))});
  }
  for(const r of results()){
    if(!r)continue;
    if(r.strings){ wires.push(r.root); continue; }
    const root=r.root,name=r.square?id(r.square):'junction', file=piece(pictures,2048,.002,!r.square);
    if(route)look(r.square?plan.near.find(a=>id(a.t)===name).at:plan.nearest(0,0).at);
    const list=solids(root);
    for(let i=0;i<3 && coplanar(list).moved;i++) { /* same three passes as main */ }
    if(wires.length)root.add(...wires.splice(0));
    trim(root); fine.add(root); fine.set(Q.thin,665); fine.update();
    root.traverse(m=>{
      if(!m.isMesh)return;
      if(m.userData.leaves)m.count=Math.round(m.userData.leaves*Q.leaves);
      const key=m.userData.mat, surface=surfaces[key]||key, picture=maps[surface];
      if(picture){
        const map=S[surface].map.clone();
        const repeat=surface==='tile' ? .5 : 1/S[surface].metres;
        map.repeat.set(repeat,surface==='laterite' ? .5 : repeat);
        m.material.map=map;
      }
      file.mesh(m,{picture,repeat:!!picture});
    });
    let vehicles=0;
    if(r.square)for(const herd of fleet.herds.list) {
      for(const step of herd.steps) {
        const poses=herd.items.filter(({p,m})=>{
          if(!p||Math.floor(p.e/CELL)!==r.square.i||Math.floor(p.n/CELL)!==r.square.j)return false;
          const d=Math.hypot(m.elements[12]-camera.position.x,m.elements[14]-camera.position.z);
          return (herd.steps.find(s=>s.to>d)||herd.steps.at(-1))===step;
        });
        if(!poses.length)continue;
        vehicles+=poses.length;
        for(const inst of step.I){
          const m=new T.Mesh(inst.geometry,inst.material);
          m.castShadow=!m.material.transparent;
          file.mesh(m,{poses});
        }
      }
    }
    yield [name,await file.save({vehicles})];
    fine.drop(root); scene.remove(root);
  }
  if(route){
    yield [city?'extensions':'route',await routeData(plan,parked,grid,extra)];
    return;
  }
  const leaves={};
  for(const kind of ['palm','broad','banyan','fine','grass','dry','root','flower','vine','banana']){
    const [page,...region]=shared.add(leafMaterial(kind).map.image,.35);
    leaves[kind]=[-1-page,...region];
  }
  yield ['surfaces',await piece(shared).save({leaves},shared)];
}
