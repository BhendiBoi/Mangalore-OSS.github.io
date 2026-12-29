// Median height and width follow the same record as the road. Irregular turf
// spills over the inside edge. No model or tint is shared with the older streets.
import { road } from '../../route/roads.js';
import { kerb } from '../../route/shape.js';
import { ribbon } from '../../route/props.js';
import { terrainHeight } from '../../terrain.js';
import { rr, pick } from '../../surfaces.js';
import { blades, litter, stems } from '../kuntikan1/kit.js';
import { slope } from '../../route/parts.js';

export function planted(k,P,p,r) {
  const R=road(r.id), m=R.median, a=m.from??0, b=m.to??R.length, w=m.w/2;
  for(const d of [-1,1]){
    const L=[];
    for(let s=a;s<b;s+=2.25)L.push(R.at(s,d*(w-.087)));
    L.push(R.at(b,d*(w-.087)));
    kerb(k,L,{h:m.h,w:.17,len:.57,tilt:true,colors:['#38352b','#786b52','#302d28','#86775f','#39362d','#716a56']});
  }
  ribbon(k,'conc',R,{a,b,l:.16-w,r:w-.16,lift:m.h-.012,step:.63,wob:.013,
    colorAt:()=>pick(['#626738','#596132','#616133','#68733b','#716940','#766b48'])});
  const bladesOfGrass=[];
  for(let s=a;s<b;s+=.022){
    const t=rr(.11-w,w-.11),[e,n]=R.at(s,t), low=terrainHeight(e,n)+m.h-.034;
    const c=pick(['#465222','#657433','#697a34','#666533','#4d5d24','#816f3d','#60682e']);
    const h=rr(.085,.24)*(.89+.3*Math.sin(s*.64)+.19*Math.sin(s*2.85));
    for(let j=0;j<7;j++){
      const angle=Math.PI*j/3.5;
      bladesOfGrass.push([e+rr(-.12,.12),low,-n+rr(-.12,.12),Math.sin(angle),rr(.48,1),Math.cos(angle),h*rr(.68,1.3),rr(.025,.049),c]);
    }
  }
  // The cut verge droops over the top of the paint in uneven lengths.
  for(const d of [-1,1]) for(let s=a+.06;s<b;s+=.046) {
    const [e,n]=R.at(s,d*(w-.12)), [u,v]=R.at(s,d*(w+.08));
    const y=terrainHeight(e,n)+m.h+.014;
    const length=.13+.072*Math.sin(s*.81)+.07*Math.sin(s*3.4);
    for(let j=0;j<4;j++) {
      const c=pick(['#3c471e','#5c6830','#717031','#465627','#67622c']);
      bladesOfGrass.push([e+rr(-.064,.064),y,-n+rr(-.064,.064),u-e,rr(-.105,.112),n-v,
        Math.max(.075,length+rr(.04,.18)),rr(.027,.058),c]);
    }
  }
  blades(k,bladesOfGrass);
  for(const t of p.mine.shrubs)if(R.near(t.e,t.n).d<w+.08)stems(k,P,t,m.h);
}

// Only the portions of roofs visible beyond the tree line. No information
// about the houses below can be read from these views. All dimensions estimated.
export function beyond(k,o) {
  for(const [e,n,y,w,c] of o.background||[]){
    k.frame(e,terrainHeight(e,n),n,2.077);
    k.box('plaster',-w/2,-.8,-3.6,w,y+.8,7.2,'#b1a28e');
    for(const z of [-4,4]) slope(k,'tile',-w/2-.4,w/2+.4,y,z,y+1.22,0,.12,c);
  }
  for(const [a,b] of o.grit||[]) litter(k,a,b,{wide:1.04,n:Math.ceil(.91*Math.hypot(b[0]-a[0],b[1]-a[1])),s:[.036,.19],tall:.46,c:['#877860','#ba9e7f','#78705c']});
}
