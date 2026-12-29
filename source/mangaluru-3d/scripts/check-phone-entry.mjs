// Run the actual first HTML script. A regular start should request no city files.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const source=html.match(/<script>\s*(\(function phoneEntry[\s\S]*?)<\/script>/)[1];
const boot=Function('location','matchMedia','document','window','Image','fetch','Worker',
  'WebGL2RenderingContext','DecompressionStream','OffscreenCanvas',source);
const {views,files}=JSON.parse(readFileSync(new URL('../film-out/phone-city/city.json',import.meta.url)));
function check(search,fast,phone=true,decoder=true){
  const window={}, requests=[],pictures=[],classes=[];
  class Image{set src(url){pictures.push(url.split('/').pop());}}
  const fetch=async url=>{requests.push(url.split('/').pop());return {json:()=>files};};
  boot({search},()=>({matches:phone}),{documentElement:{classList:{add:k=>classes.push(k)}}},
    window,Image,fetch,Object,Object,decoder?Object:undefined,Object);
  assert.equal(!!window.cityOpening,fast,search);
  const desk=!phone&&!(search.includes('fast')&&search.includes('detail=phone'));
  assert.deepEqual(classes,fast?desk?['city','desk']:['city']:[],search);
  if(fast)assert.equal(window.cityOpening.desk,desk,search);
  const race=new URLSearchParams(search).has('race');
  assert.deepEqual(requests,fast?[race?'bunts.json':'city.json']:[],search);
  assert(pictures.length<=Number(fast),search);
  return pictures[0];
}
// A computer opens on the ready-made street too: at City Centre, or where the address says when the street reaches there.
for(const q of ['?race','?detail=phone','?detail=full','?race&fast','?slow','?hold','?desk','?at=-24_1650_0_car','?view=unknown'])check(q,false,false);
for(const q of ['','?view=bunts','?at=-327_-590_0_auto'])check(q,true,false);
check('',false,false,false);
check('?detail=phone&fast',true,false);
check('?race',false,true,false);
for(const q of ['slow','slow&fast','race&slow','now','bake','desk','detail=full','rain=1',
  'race=bus','race=walk','race=car','race=any','race&route=hill','route=court','race&at=0_0_1',
  'view=unknown','place=constructor','view=bunts&place=iti','view=iti&view=lane','at=0_0_0_ride',
  'at=1__0','at=0_0_Infinity','at=0_1000_0','at=0_0_0_auto_bad'])check('?'+q,false);
for(const q of ['','?fast','?detail=phone'])assert.equal(check(q,true),'view-default.webp');
for(const q of ['?race','?race=auto&route=court','?race&fast'])assert.equal(check(q,true),'bunts.webp');
for(const id of Object.keys(views)){
  for(const key of ['view','place'])assert.equal(check('?'+key+'='+id,true),'view-'+id+'.webp');
  check('?at='+views[id].slice(0,3).join('_'),true);
}
for(const key of Object.keys(files).filter(k=>k.startsWith('player-'))){
  assert.equal(check('?at=-327_-590_0_'+key.slice(7),true),undefined);
}
console.log('Phone entry, desktop, preview, fallback, views and player links passed.');
