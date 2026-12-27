// Exercise the URL planner over the same phone roads as the regular game.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { unpack } from '../src/phone-city/unpack.js';
import { opening } from '../src/phone-city/opening.js';

globalThis.location={search:'?detail=phone'};
globalThis.matchMedia=()=>({matches:true});
const {OPEN,room}=await import('../src/route/fence.js');
const {road}=await import('../src/route/roads.js');
const {neighbourhoods}=await import('./phone-areas.js');
const read=k=>readFileSync(new URL('../film-out/phone-city/'+k,import.meta.url));
const json=k=>JSON.parse(read(k+'.json'));
const city=json('city'), prior={...json('bunts'),...json('court')};
const {views,files,anchors}=city;
assert.deepEqual(views,neighbourhoods().views);
let added=read('city.json').length,storage=0;
for(const [k,[size,hash]] of Object.entries(files)){
  const body=read(k+'.pcz');
  assert.equal(body.length,size,k);
  assert.equal('sha256-'+createHash('sha256').update(body).digest('base64'),hash,k);
  if(!prior[k])added+=size;
  storage+=size;
}
const grids=new Map();
for(const [,,k] of anchors){
  const piece=unpack(Uint8Array.from(gunzipSync(read(k+'.pcz'))).buffer);
  grids.set(k,new Set(piece.data.cells.map(([i,j])=>i+'_'+j)));
}
let samples=0,peak=0,worst;
function check(query,e,n,h){
  const pose=opening(city,new URLSearchParams(query));
  assert(pose,query);
  assert.deepEqual([pose.e,pose.n,pose.h],[e,n,h]);
  const {keys}=pose;
  const tile=size=>Math.floor(e/size)+'_'+Math.floor(n/size);
  assert(grids.get(keys[2]).has(tile(32)),query+' grid '+tile(32));
  const inside=e>=-112&&e<60&&n>=-98&&n<74;
  const bunts=e>=160&&e<400&&n>=0&&n<160;
  const ground=inside?'crossing':bunts?'floor-bunts':'floor-'+tile(80);
  assert(keys.includes(ground),query+' '+ground);
  assert.equal(keys.length,new Set(keys).size);
  const bytes=keys.reduce((s,k)=>s+files[k][0],0);
  if(bytes>peak){peak=bytes;worst=query;}
  samples++;
}
for(const [id,[e,n,h]] of Object.entries(views))check('view='+id,e,n,h);
for(const o of OPEN){
  const R=road(o.id);
  for(let s=o.from||0;s<(o.to??R.length);s+=2){
    for(const d of [0,-R.left-6,R.right+6]){
      const [e,n,,heading]=R.at(s,d);
      if(room(e,n,'auto')<0)continue;
      for(const h of [heading,heading+Math.PI])check('at='+[e,n,h,'auto'].join('_'),e,n,h);
    }
  }
}
for(const query of ['at=bad','at=0_0_NaN','at=0_9999_0','view=unknown','view=constructor'])
  assert.equal(opening(city,new URLSearchParams(query)),null);
console.log({samples,views:Object.keys(views).length,areas:anchors.map(([,,k])=>files[k][0]),added,storage,peak,worst});

// No race flag, no closed traffic lanes. Test each real phone road end
// with the prepared mask, then recover to a nearby clear road.
const {driver}=await import('../src/phone-city/drive.js');
const {traffic}=await import('../src/phone-city/traffic.js');
const part=k=>unpack(Uint8Array.from(gunzipSync(read(k+'.pcz'))).buffer);
const play=driver(part('day'));
play.extend(part('route'));play.extend(part('extensions'));play.returns=city.returns;
let ends=0;
for(const o of OPEN)for(const side of o.shut||[]){
  const R=road(o.id),end=side==='to'?o.to:o.from,sign=side==='to'?1:-1;
  const [e,n,,angle]=R.at(end-19*sign,-2.4*sign);
  play.place({e,n,h:angle+(sign<0?Math.PI:0)});
  for(let i=0;i<240;i++)play.step({x:0,y:1},1/30);
  const a=play.me;
  assert(room(a.e,a.n,'auto')>=-.4,o.id+' crossed fence');
  assert(Math.hypot(a.e-e,a.n-n)>8,o.id+' did not approach the end');
  assert(Math.abs(a.v)<.1,o.id+' did not stop');
  const before=[a.e,a.n];
  assert(play.recover(),o.id+' trapped');
  assert(Math.hypot(a.e-before[0],a.n-before[1])<40,o.id+' reset too far');
  assert(room(a.e,a.n,'auto')>1,o.id+' unsafe reset');
  ends++;
}
const flow=traffic(part('traffic'),play);
assert(!flow.T.closed);
play.racing=true;flow.step(0);
assert(flow.T.closed.size>0);
play.racing=false;flow.step(0);
assert(!flow.T.closed);
console.log({ends,openLanes:Object.keys(flow.T.paths).length});

// Only the selected player's exterior is in the opening. The vehicle's
// own footprint, steering and road-end mask apply before traffic arrives.
for(const kind of ['car','bus','auto','truck','ace','ape','bike','scooter','walk']){
  const q=new URLSearchParams('at=300_73_-1.99_'+kind);
  const start=opening(city,q),key='player-'+kind;
  assert.deepEqual(start.keys.filter(k=>/^(player-|cabin|passengers-)/.test(k)),[key]);
  const body=part(key);
  assert(body.data.groups.length&&body.data.error<.002);
  assert(files[key][0]<500000);
  if(['bike','scooter'].includes(kind)){
    const rider=body.data.groups.find(g=>g.driver==='out');
    assert(new Set(body.get(rider.c)).size>3,kind+' rider colours');
  }
  play.select(kind,body);
  play.place(start);
  for(let i=0;i<60;i++)play.step({x:0,y:1},1/30);
  assert(Math.hypot(play.me.e-start.e,play.me.n-start.n)>1,kind);
  assert(room(play.me.e,play.me.n,kind)>0,kind);
  flow.step(0);
  assert.equal(flow.T.guests[0].l,play.size.L/2);
  if(kind==='walk'){
    assert.equal(body.data.frames,16);
    play.step({x:0,y:0,stop:true},1/30);
    assert(play.me.lift>0);
  }
  for(const [id,ref] of body.data.masks||[]){
    const i=Math.round(id/65536),j=id-i*65536,a=body.get(ref);
    for(let k=0;k<a.length;k+=137)assert.equal(a[k],+(room(i*32+(k%65)/2,j*32+Math.floor(k/65)/2,kind)<0),kind);
  }
}
console.log('Eight vehicles and walking passed');

// Record the actual first requests and the point at which the light
// substitute disappears. Suppress the recurring drive loop in this test.
const {follow}=await import('../src/phone-city/route.js');
async function firstDetail(id,damaged=false){
  const local=opening(city,new URLSearchParams('view='+id));
  const stats={fallback:[]},requests=[],shown=new Set(local.keys.map(k=>k==='trees-junction'?'far-junction':k));
  const first=local.front;
  assert(files[first],id);
  if(id==='iti')assert.equal(first,'-1_-1');
  if(id==='school')assert.deepEqual([first,local.second],['0_0','0_-1']);
  await follow({local,files,stats,play:{extend(){}},refresh(){},
    async fetchPiece(k){
      requests.push(k);
      if(damaged&&k===first)throw Error('damaged');
      return {data:{groups:[]}};
    },
    put:k=>shown.add(k),finishSquare:k=>shown.add(k),
    view:{drop:k=>shown.delete(k),has:k=>shown.has(k)},
    unavailable:e=>{throw e;}
  });
  assert.equal(requests[0],first,id);
  if(damaged){
    assert(!stats.frontInstalled&&shown.has('far-'+first),id);
  }else{
    assert(stats.frontInstalled&&shown.has(first)&&!shown.has('far-'+first),id);
    if(local.second)assert(shown.has(local.second));
    if(files['rest-'+first])assert(shown.has('rest-'+first));
  }
}
const timer=globalThis.setInterval;
try{
  globalThis.document={hidden:true};
  globalThis.setInterval=()=>{};
  for(const id of Object.keys(views))await firstDetail(id);
  for(const id of ['manorama','entrance','buntswest'])await firstDetail(id,true);
}finally{
  globalThis.setInterval=timer;
  delete globalThis.document;
}
console.log('Forward detail and damaged squares passed');
