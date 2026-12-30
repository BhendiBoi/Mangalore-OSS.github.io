// The first HTML selects one picture while the game code is still in flight.
// Keep the camera list and a rough centreline for road names in sync with
// the game. Run with --write after adding a view or opening another road.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
globalThis.location={search:'?detail=phone'};
globalThis.matchMedia=()=>({matches:true});
const {OPEN}=await import('../src/route/fence.js');
const {road}=await import('../src/route/roads.js');
const {neighbourhoods}=await import('./phone-areas.js');
const {views}=neighbourhoods();
const roads=OPEN.map(({id,from=0,to})=>{
  const r=road(id),length=(to??r.length)-from,count=Math.ceil(length/12),points=[];
  for(let i=0;i<=count;i++)points.push(...r.at(from+length*i/count).slice(0,2).map(Math.round));
  return [r.name,points];
});
const index=new URL('../index.html',import.meta.url),html=readFileSync(index,'utf8');
const start='/* phone views */',end='/* end phone views */';
const a=html.indexOf(start),b=html.indexOf(end);
assert(a>0&&b>a);
const updated=html.slice(0,a+start.length)+'\n    const views='+JSON.stringify(views)+
  ';\n    const roads='+JSON.stringify(roads)+';\n    '+html.slice(b);
if(process.argv.includes('--write'))writeFileSync(index,updated);
else {
  assert(html===updated,'Run node scripts/phone-poster-index.mjs --write');
  const select=Function('q','desk',html.slice(a,html.indexOf('/* end phone selection */'))+';return {id,label}');
  const pick=(query,desk=false)=>select(new URLSearchParams(query),desk); // desk: a computer, which opens at City Centre
  assert.equal(pick('').id,'default');
  assert.notEqual(pick('',true).id,'default');
  let total=0;
  for(const id of [...Object.keys(views),'default']){
    if(id!=='default'){
      assert.equal(pick('view='+id).id,id);
      assert.equal(pick('place='+id).id,id);
      assert.equal(pick('at='+views[id].slice(0,3).join('_')).id,id);
    }
    const p=readFileSync(new URL('../film-out/phone-city/view-'+id+'.webp',import.meta.url));
    assert.equal(p.toString('ascii',8,12),'WEBP');
    assert(p.length<=45000&&p.length>3000);
    total+=p.length;
  }
  assert.equal(pick('at=-315.6_-388.6_-1.57').id,null);
  assert.equal(pick('at=-315.6_-388.6_7.854').id,'manorama');
  assert.deepEqual(pick('at=-327_-590_0_auto'),{id:null,label:'KS Rao Road'});
  assert.equal(pick('view=constructor').id,null);
  console.log(Object.keys(views).length,'named views plus default,',total,'bytes');
}
