// Take the same map as the full page, but keep only the neighbourhood of
// the course. No street, tree or building records enter the player bundle.
import { mapData } from '../src/ui/map.js';
import { PLACES } from '../src/places/index.js';
import { roads } from '../src/route/roads.js';
import { OPEN } from '../src/route/fence.js';
import { SHADE_TREES } from '../src/site.js';
import { TOWN } from '../src/data/town.js';

export function courseMap({P,start,finish,length}){
  const at=m=>[m.e,m.n];
  const d=mapData({places:PLACES,roads,open:OPEN,around:TOWN,trees:SHADE_TREES,
    start:at(start),finish:at(finish)});
  const line=[];
  for(let i=0;i<length+10;i+=10)line.push(P.at(start.s+i));
  const near=([e,n])=>line.some(([x,y])=>(e-x)**2+(n-y)**2<180**2);
  for(const key of ['built','town','areas'])d[key]=d[key].filter(p=>p.some(near));
  for(const key of ['route','side','main'])d[key]=d[key].filter(r=>r.p.some(near));
  d.trees=d.trees.filter(near);
  d.names=d.names.filter(n=>near([n.e,n.n]));
  return JSON.parse(JSON.stringify(d,(key,v)=>typeof v==='number'?Math.round(v*10)/10:v));
}
