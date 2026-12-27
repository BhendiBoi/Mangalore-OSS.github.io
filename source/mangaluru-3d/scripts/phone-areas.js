// Only the exporter imports the street records. Sample all open lanes,
// including the short spurs past the race's guide and both closed ends.
import { OPEN, beyond } from '../src/route/fence.js';
import { road } from '../src/route/roads.js';
import { VIEWS } from '../src/site.js';
import { PLACES } from '../src/places/index.js';

export function neighbourhoods(){
  const views={}, anchors=[], points=[], returns=[];
  for(const [id,v] of Object.entries(Object.assign({},VIEWS,...PLACES.map(p=>p.views)))){
    if(!beyond(v.e,v.n))views[id]=[v.e,v.n,v.heading*Math.PI/180,v.label];
  }
  for(const o of OPEN){
    const R=road(o.id), a=o.from||0, b=o.to??R.length;
    const steps=Math.ceil((b-a)/4);
    for(let i=0;i<=steps;i++){
      const [e,n,,h]=R.at(a+(b-a)*i/steps);
      points.push([e,n,h]);
      // Reset several metres before a closed end, facing back into town.
      const from=o.shut?.includes('from')?a+14:-Infinity;
      const to=o.shut?.includes('to')?b-14:Infinity;
      const s=a+(b-a)*i/steps;
      if(s>=from+1&&s<=to-1){
        const away=s<from+14?1:s>to-14?-1:0;
        returns.push([+e.toFixed(3),+n.toFixed(3),+h.toFixed(4),away]);
      }
      if(i%8===0||i===steps)anchors.push([+e.toFixed(2),+n.toFixed(2)]);
    }
  }
  return {views,anchors,points,returns};
}
