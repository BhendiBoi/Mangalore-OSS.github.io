// Run after bake-phone-city.mjs. No browser, phone or server needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { unpack as read } from '../src/phone-city/unpack.js';
import { Race } from '../src/game/race/rules.js';
import { people } from '../src/phone-city/people.js';
import { traffic as movingTraffic } from '../src/phone-city/traffic.js';
import { driver } from '../src/phone-city/drive.js';
import { unpack } from '../src/ready/binary.js';
import { boxOf, overlap } from '../src/traffic.js';

const dir=new URL('../film-out/phone-city/',import.meta.url);
const file=name=>readFileSync(new URL(name,dir));
const files=JSON.parse(file('bunts.json'));
const full=process.argv.includes('--route');
if(full){
  for(const [key,value] of Object.entries(JSON.parse(file('court.json')))){
    if(files[key])assert.deepEqual(value,files[key],key);
    files[key]=value;
  }
}
const bytes=buffer=>buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength);
const required=['2_0','1_0','2_1','3_0'];
const opening=['drive','surfaces','2_0','1_0','far-0_0','far-1_-1','race'];
for(const name of [...opening,'far-town','cabin','rest-2_0','rest-1_0',...required,...required.map(k=>'far-'+k)])assert(files[name],name);
assert.equal(file('bunts.webp').toString('ascii',8,12),'WEBP');
const modes=new Set(), sheets=new Map(), slots=[];
let start,route,moving,walkers,parked=0,routeParked=0,error=0,triangles=0,all=0;
for(const [name,[length,hash]] of Object.entries(files)){
  const body=file(name+'.pcz');
  assert.equal(length,body.length,name);
  assert.equal(hash,'sha256-'+createHash('sha256').update(body).digest('base64'),name);
  const piece=read(bytes(gunzipSync(body))),{data,get}=piece;
  if(name==='drive'){
    start=piece;
    assert.equal(data.light.sky.length,27);
    assert(data.light.sky.every(Number.isFinite)&&data.light.sky[0]>0);
    assert.deepEqual(data.images.at(-1),data.sky);
  }
  if(name==='far-town'){
    assert(data.error<=.03);
    assert(data.groups.some(g=>g.mode==='facade'&&g.tag));
  }
  if(name==='route')route=piece;
  if(name==='people'){
    walkers=piece;
    assert(data.models.filter(q=>q.outfit==='churidar').length>data.models.length/2);
    assert.equal(data.groups.length,data.models.length*data.frames);
    assert(data.paths.every(p=>p.length>1&&p.flat().every(Number.isFinite)));
  }
  if(name==='traffic'){
    moving=piece;
    for(const c of data.cars)assert(data.groups.some(g=>g.actor===c.kind),c.kind);
    for(const lane of data.lanes){
      assert.equal(get(lane.points).length,2*get(lane.limit).length);
      assert(lane.still.every(row=>row.every(i=>Number.isInteger(i)&&data.still[i])));
    }
  }
  const backup=/^far-(floor-|junction$|crossing$)/.test(name)||required.some(id=>name==='far-'+id);
  if(!backup)all+=length;
  if(required.includes(name))parked+=data.vehicles;
  else if(data.vehicles)routeParked+=data.vehicles;
  if(!name.startsWith('far-')){
    assert(data.error<=.002,name);
    error=Math.max(error,data.error);
    triangles+=data.triangles;
  }
  sheets.set(name,data.images.length);
  if(name!=='surfaces')assert(data.images.length<=2,name);
  for(const image of data.images)assert.equal(Buffer.from(get(image)).toString('ascii',8,12),'WEBP');
  let drawn=0;
  for(const g of data.groups){
    modes.add(g.mode);
    const p=get(g.p),c=get(g.c),idx=get(g.i);
    assert(p instanceof Int16Array && c instanceof Uint8Array && c.length===p.length,name);
    if(g.n)assert(get(g.n) instanceof Int8Array&&get(g.n).length===p.length,name);
    if(g.uv)assert.equal(get(g.uv).length,p.length/3*2,name);
    assert(idx instanceof Uint16Array||idx instanceof Uint32Array,name);
    assert.equal(idx.length%3,0,name);
    for(const i of idx)assert(i*3<p.length,name+' index');
    if(g.leaves)for(const [key,n] of [['centre',3],['turn',4],['size',1],['shade',1]])
      assert.equal(get(g.leaves[key]).length,n*g.leaves.count,name);
    drawn+=idx.length/3*(g.instances?get(g.instances).length/16:(g.leaves?.count??1));
    for(const r of [g.picture,g.decal])if(r)slots.push([name,r[0]]);
  }
  if(!name.startsWith('far-'))assert.equal(drawn,data.triangles,name);
}
for(const [name,i] of slots)assert(i<0?-1-i<sheets.get('surfaces')+(sheets.get('route')||0):i<sheets.get(name.replace('rest-','')),name+' sheet');
assert(modes.size<=8);
const world=start.data.world, traffic=unpack(bytes(readFileSync(new URL('../src/ready/phone/traffic.bin',import.meta.url))));
const expected=traffic.data.parked.filter(p=>required.includes(Math.floor(p.e/120)+'_'+Math.floor(p.n/120))&&Math.hypot(p.e-300,p.n-73)<110);
assert.deepEqual(world.parked,expected.map(({e,n,h,L,W})=>[e,n,h,L,W]));
assert.equal(parked,expected.length);
const boxes=world.parked.map(p=>boxOf(...p));
boxes.forEach((b,i)=>assert(!boxes.slice(0,i).some(q=>overlap(q,b))));
const turn=x=>{
  const play=driver(start), {me}=play;
  for(let i=0;i<120;i++)play.step({x:i<75?0:x,y:1},1/30);
  assert(me.v>0 && me.e<world.spawn.e-7);
  const angle=me.h-world.spawn.h;
  play.reset();
  assert.equal(me.v,0); assert.equal(me.e,world.spawn.e);
  return angle;
};
assert(turn(-1)<-.15 && turn(1)>.15);
const play=driver(start);
for(let i=0;i<600;i++)play.step({x:0,y:1},1/30);
assert(play.me.e>world.x0&&play.me.e<world.x0+15 && play.me.v===0,'opening limit');
console.log({openingBytes:opening.reduce((s,n)=>s+files[n][0],0),allBytes:all,triangles,parked,maxLocalErrorMM:error*1000,modes:[...modes]});

if(full){
  const {guide,marks,cells,places,parked:more}=route.data;
  for(const [id,,,,kind] of places){
    if(kind!=='far')assert(files[id],id);
    assert(files['far-'+id],id+' needs a fallback');
  }
  for(const [,,heights,closed,block] of cells){
    assert.equal(route.get(heights).length,65*65);
    assert.equal(route.get(closed).length,65*65);
    if(block)assert.equal(route.get(block).length,160*160);
  }
  const near=new Set(places.filter(p=>p[4]==='street').map(p=>p[0]));
  const expectedRoute=traffic.data.parked.filter(p=>
    near.has(Math.floor(p.e/120)+'_'+Math.floor(p.n/120))&&
    guide.some(([e,n])=>(e-p.e)**2+(n-p.n)**2<50**2));
  assert.deepEqual(more,expectedRoute.map(({e,n,h,L,W})=>[e,n,h,L,W]));
  assert.equal(routeParked,more.length);
  const allBoxes=boxes.concat(more.map(p=>boxOf(...p)));
  allBoxes.forEach((b,i)=>assert(!allBoxes.slice(0,i).some(q=>overlap(q,b))));
  play.reset();
  play.extend(route);
  assert.deepEqual(world.marks,marks);
  assert(world.bars.length>0);
  play.racing=true;
  const race=new Race({start:marks[0],finish:marks.at(-1),marks,P:{
    at(s){return guide[Math.min(guide.length-1,Math.round((s-marks[0].s+36)/2))];}
  }});
  assert.equal(race.update(3.6,play.me),'go');
  const length=marks.at(-1).s-marks[0].s;
  let next=0,steps=0;
  while(steps++<60*200&&race.state!=='done'){
    const input=pilot(play), mark=marks[next];
    if(mark&&Math.hypot(play.me.e-mark.e,play.me.n-mark.n)<1)next++;
    assert(input.d<3,'left the road at '+input.distance);
    play.step(input,1/60);
    race.update(1/60,play.me);
  }
  assert.equal(race.state,'done','missed '+race.todo.name);
  assert.equal(race.splits.length,marks.length-1);
  assert(next>=marks.length-1);
  console.log({length,seconds:steps/60,parked:more.length,cells:cells.length,guide:guide.length});

  // Keep the empty-road test above. Then drive among the real queued cars.
  play.reset();
  const flow=play.traffic=movingTraffic(moving,play), {T}=flow;
  play.people=people(walkers,play);
  let waiting=0,peak=0,frames=0,onFoot=0;
  while(frames++<30*200&&pilot(play).distance<length){
    play.step(pilot(play),1/30);
    flow.step(1/30);
    play.people.step(1/30);
    onFoot=Math.max(onFoot,play.people.boxes.length);
    for(const b of play.people.boxes){
      assert(!play.wall(b.e,b.n));
      assert(!allBoxes.some(o=>overlap(o,b)));
      assert(!overlap(T.guests[0],b));
    }
    const near=T.cars.filter(c=>!c.out);
    peak=Math.max(peak,near.length);
    for(const c of near){
      assert(!T.closed.has(c.P));
      assert(!near.some(o=>o!==c&&overlap(c.box,o.box)),'traffic overlap');
      assert(!T.still.some(b=>overlap(c.box,b)),'parked overlap');
      assert(!T.guests.some(b=>overlap(c.box,b)),'driver overlap');
      if(c.v<.5&&T.give.some(g=>g.P===c.P&&Math.abs(c.s+c.L/2-g.stop)<6))waiting++;
    }
  }
  assert(pilot(play).distance>=length&&peak>1&&waiting>0,'traffic drive');
  assert(onFoot>0&&onFoot<12,'nearby walkers');
  console.log({frames,peak,waiting,onFoot});
  play.racing=false;
  flow.step(1/30);
  assert(!T.closed);
}

// Feed only steering and pedals. The driver still checks every wall, vehicle
// and incline, so a gap in the baked collision grid can stop this test.
function pilot(play){
 const g=play.route.guide,m=play.me;
 let index=0,d=Infinity;
 for(let j=0;j<g.length;j++){const v=(g[j][0]-m.e)**2+(g[j][1]-m.n)**2;if(v<d){d=v;index=j;}}
 const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)), ahead=i=>g[Math.min(g.length-1,index+i)];
 const [e,n]=ahead(3),dir=wrap(Math.atan2(e-m.e,n-m.n)-m.h),lock=Math.min(.62,Math.atan(8.6/Math.max(1,m.v*m.v)));
 const clamp=x=>Math.max(-1,Math.min(1,x));
 const x=clamp(Math.atan(4*Math.sin(dir)/Math.max(2,Math.hypot(e-m.e,n-m.n)))/lock);
 let speed=12;
 for(let j=0;j<=10;j+=2){
  const turn=Math.abs(wrap(ahead(j+3)[2]-ahead(j)[2]));
  speed=Math.min(speed,Math.sqrt(17/Math.max(.01,turn)+j*10));
 }
 const y=clamp((speed-m.v)*1.3);
 return {x,y,index,d:Math.sqrt(d),distance:index*2-36};
}
