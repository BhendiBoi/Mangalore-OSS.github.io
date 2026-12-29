// Northbound entry. The deck model and its retaining walls follow the road data.
import { CylinderGeometry } from 'three';
import { DECKS } from '../../route/decks.js';
import { deck, span } from '../nhsouth/span.js';
import { along } from '../anegundi1/kit.js';
import { grass } from '../kuntikanfly1/kit.js';
import { kerb, plate, prism } from '../../route/shape.js';
import { glaze, side, slope, word } from '../../route/parts.js';
import { terrainHeight } from '../../terrain.js';
import { others } from '../kuntikan1/kit.js';

export function approach(k,o) {
  for (const id of o.deck||[]) {
    const D=deck(id), p=D?.parts.find(q=>q.R.id===id);
    if(!p) continue;
    span(k,id,{a:p.a,b:p.b,seed:8924,edge:'stripes',girders:4,lanes:2,cap:1.5,thick:1.9,
      face:['#686451','#645f50','#6c6654'],outer:['#797363','#756f60','#777162'],weathered:true,
      pierPaint:['#33749c','#b45b43','#50517e','#348392'],capc:'#3a8a5a',legc:['#b5863c','#3a7ab0','#a5584a','#6a8a3a']});
    if(p.bridge) bridgeDetails(k,D,p);
    if(!p.bridge){
      for(let s=p.a+1;s<p.b;s+=2.72){
        const [e,n,,yaw]=D.road.at(s,p.R.right+.5), low=terrainHeight(e,n), H=D.high(s,p.R.right)-low;
        k.frame(e,low,n,Math.PI/2-yaw);
        if(id==='nhkottara6-ramp' && Math.abs(s-p.a-18)<1.36) {
          // Worn rectangular patch below the tower, remnants of old paint.
          k.box('conc',-1.54,.48,-.082,3.18,1.66,.08,'#7f7561');
          k.box('paint',-1.39,.62,.004,2.93,1.38,.014,'#575045');
          for(let j=0;j<130;j++) {
            const x=-1.38+2.71*((j*.6137)%1),y=.63+1.23*((j*.3781)%1);
            k.box('paint',x,y,.021,.048+.029*(j%5),.05+.037*(j%4),.012,j%2?'#696350':'#484331');
          }
        }
        for(let y=.51;y<H-.44;y+=1.02){
          k.box('dark',-.057,y,-.092,.114,.11,.11,'#3b372f');
          k.box('paint',-.036,y-.28,-.064,.053,.29,.038,'#665f50');
        }
      }
    }
  }
  if(o.strip){
    const shift=r=>o.strip.map(([e,n])=>[e+.86*r,n+.51*r]);
    for(const r of [-.65,.65])kerb(k,shift(r),{h:.2,len:.62,colors:['#403936','#897b66']});
    along(k,o.strip,1.8,(l,s,dy)=>k.box('conc',0,-.12,-.57,l,.275,.97,'#757245'));
    grass(k,o.strip,{wide:1.3,H:.21,dry:.28,per:46,y:(e,n)=>terrainHeight(e,n)+.13});
  }
  for(const [a,b] of o.painted||[])kerb(k,[a,b],{w:.35,h:.25,len:.53,colors:['#39372e','#bc8927']});
}

// These painted heads and slanting supports are tied to the same pier
// centres and soffit as the collision model. Paint motifs are approximate.
function bridgeDetails(k,D,p) {
  const supports=DECKS.posts.filter(t=>t.D===D && t.s>p.a && t.s<p.b);
  for(const [i,t] of supports.entries()){
    const [e,n,,yaw]=D.road.at(t.s), y=terrainHeight(e,n), h=D.high(t.s)-D.depth(p)-y;
    const top=h-Math.min(1.5,h*.4);
    k.frame(e,y,n,-yaw);
    for(const d of [-1,1]){
      const x=d*(p.R.right-.28);
      for(const z of [-.64,.52]) {
        plate(k,'conc',[[x,h+.12],[x-d*1.04,h+.12],[x-d*.16,h+1.67],[x+d*.5,h+1.67]],z,z+.17,'#75746a');
        k.box('metal',d*4.29,h-.03,z-.17,.31,.25,.42,'#474741');
      }
      for(let j=0;j<4;j++) {
        const a=-.78+j*.4;
        plate(k,'paint',[[a,.12],[a+.31,.04],[a+.43,top*.63],[a+.11,top*.89]],
          d*.967-.014,d*.967+.014,['#558680','#926042','#9b8344','#61734b'][(i+j)%4]);
      }
    }
  }
}

export function terrace(k,S,L,d,H,gh,fh,fl,type,C,sign) {
  const cream='#eee6d4', charcoal='#323339', terra='#a44b34', blue='#70bdc7';
  if(type==='tower')return tower(k,L,d,H,gh,fh,fl,C);
  const stores=type==='retail'||type==='stripe';
  k.box('plaster',0,-1.15,-d,L,H+1.15,d-2.46,C);
  if(stores||type==='aqua') others(k,L,d,Array.from({length:fl},(_,i)=>gh+.87+i*fh),{over:C});
  glaze(k,.16,.09,L-.32,gh-.28,Math.ceil(L/2),1,{z:-2.31,glass:'#374040',frame:charcoal});
  for(let x=0;x<L;x+=3.8)k.box('conc',x,-.45,-.39,.33,gh+.5,.43,type==='black'?terra:C);
  k.box('conc',-.12,gh-.26,-2.5,L+.24,.27,2.89,C);
  if(stores){
    k.box('plaster',0,gh,-2.47,L,H-gh,2.49,C);
    const stripe=type==='stripe', count=stripe?7:9,w=L/count;
    for(let i=0;i<fl;i++) {
      const y=gh+i*fh;
      for(let j=0;j<count;j++){
        const x=j*w;
        glaze(k,x+w*(stripe?.13:.29),y+.69,w*(stripe?.74:.39),1.44,stripe?4:2,1,{z:.07,glass:'#383836',frame:stripe?'#d4cabe':'#674f45'});
        if(!stripe){
          k.box('plaster',x+.04,y,.03,.13,fh,.24,'#ae6944');
          k.box('plaster',x+w*.21,y+2.17,.03,w*.55,.08,.51,'#b49069');
        }
      }
      k.box('plaster',-.1,y+fh-.23,.01,L+.2,.19,.32,stripe?cream:'#b77353');
    }
    if(stripe){
      for(let j=0;j<44;j++) slope(k,'sheet',L*j/44,L*(j+1)/44,gh-.81,2.16,gh+.04,.03,.11,j%2?'#b4614a':'#d7c6ad');
      word(S,k,L*.26,gh+1.88,.5,L*.44,1.17,sign,{bg:'#5f3635',fg:cream});
    }else{
      for(let i=0;i<4;i++)word(S,k,i*L/4,gh-1.11,.58,L*.245,1.09,['Tyres','Service','Stores','Repairs'][i],{bg:['#c9bbaa','#98472e','#614c46','#58636b'][i],fg:cream});
    }
  } else if(type==='aqua'){
    k.box('plaster',0,gh,-2.47,L,H-gh,2.73,cream);
    k.box('plaster',0,gh-.54,.17,L,.84,.37,'#d0ac68');
    for(let j=0;j<4;j++){
      const x=.86+(L-1.75)*j/3;
      k.add('paint',new CylinderGeometry(.72,.72,3.54,16).translate(x,gh+1.83,.24),'#56b2b1');
      for(const y of [gh+.08,gh+3.1,gh+3.56])k.add('conc',new CylinderGeometry(.76,.76,.103,16).translate(x,y,.23),cream);
      if(j<3)glaze(k,x+1.13,gh+1,(L-1.75)/3-2.24,1.45,3,1,{z:.29,frame:'#d8d0b6'});
    }
    word(S,k,.45,gh-1.4,.51,L*.38,1.07,sign,{bg:'#874235',fg:cream});
  } else if(type==='mirror'){
    const w=L*.144;
    k.box('plaster',0,gh,-2.46,L,H-gh,2.45,C);
    for(const x of [0,L-w]) {
      k.box('conc',x,gh-.42,-.01,w,H-gh+.73,.76,'#ad8e71');
      k.box('conc',x+.5,gh-.31,.73,w-.97,H-gh+.68,.21,'#c7aa86');
    }
    glaze(k,w,gh+1.32,L-2*w,H-gh-2.39,14,18,{z:.13,frame:'#5b8382',glass:blue,t:.043});
    for(let i=0;i<5;i++)k.box('glass',w+.11+i*(L-w*2)/5,gh+1.38,.157,(L-w*2)/5-.22,1.94,.008,'#489396');
    plate(k,'conc',[[0,H-.73],[L*.48,H+1.22],[L,H-.73]],0,.8,'#c5aa87');
    word(S,k,w,gh+.17,.52,L-w*2,1.06,'Trade centre',{bg:'#b79b70',fg:'#504638'});
    word(S,k,0,gh-1.13,.53,L,1.14,sign,{bg:charcoal,fg:cream});
    for(let i=0;i<9;i++)for(let j=0;j<7;j++)k.box('paint',L-2.9+i*.32,j*.34,.02,.313,.335,.04,(i+j)%2?cream:charcoal);
  } else {
    k.box('dark',0,gh,-2.46,L,H-gh,2.42,'#17171a');
    for(let i=0;i<146;i++)k.box('metal',L*i/146,gh-.48,.16,.062,H-gh+.65,.28,i%3?'#3e3d40':'#2f3035');
    for(let i=0;i<4;i++)k.box('paint',i*(L-.77)/3,-.25,-1,.77,gh+.4,1.08,'#93382a');
    slope(k,'metal',-.11,L+.1,gh-.66,1.89,gh-.42,.21,.08,charcoal);
    for(let j=0;j<5;j++)k.box('metal',.1+j*(L-.2)/4,gh-.48,.43,.037,H-gh+.61,.07,'#212121');
    word(S,k,L*.32,H-1.21,.56,L*.37,1.24,sign,{bg:'#302e32',fg:'#d4634f'});
    for(const x of [.1,.73])word(S,k,x*L,gh+.53,.59,L*.17,1.19,'Dining',{bg:charcoal,fg:'#d77664'});
  }
  k.box('conc',-.16,H,-d,L+.32,.23,d+.25,C);
}

// The crown of the tallest rounded bay triangulates at 93 m. The inner
// court and rear wing are obscured. Stepped returns follow the side views.
function tower(k,L,d,H,gh,fh,fl,C){
  const white='#eeeae1', stone='#cbad8e';
  k.box('plaster',0,-1,-d,L,H-15,d-6.7,C);
  k.box('plaster',L*.25,0,-d,L*.67,H-2,d-3.1,white);
  // Regular rows of inset windows continue around the visible return.
  for(let i=1;i<fl-5;i++) {
    for(let j=0;j<4;j++) k.box('glass',-.11,gh+(i-1)*fh+1.01,-20+j*3.1,.14,1.21,1.86,'#57595a');
    k.box('conc',-.24,gh+(i-1)*fh,-21,.27,.15,13.8,'#ebe5d7');
  }
  k.box('plaster',L*.32,H-2,-d*.68,L*.46,3.16,d*.55,white);
  for(const [x,r,top] of [[4.2,3.85,fl-5],[L*.39,5.25,fl],[L*.81,5.2,fl-2]]){
    const h=gh+fh*top;
    k.box('plaster',x-r,-.45,-10,2*r,h+.45,7.63,stone);
    const arc=Array.from({length:15},(_,j)=>[x+r*Math.cos(j*Math.PI/14),-2.44+3.35*Math.sin(j*Math.PI/14)]);
    for(let i=0;i<=top;i++){
      const y=i?gh+(i-1)*fh:0;
      prism(k,'conc',arc,y,y+.23,white);
      const rim=arc.map(([u,z])=>[u,y+1.16,z]);
      k.tube('metal',rim,.044,'#a69b87',4,.044,14);
      for(let j=0;j<15;j+=2)k.box('metal',arc[j][0],y+.2,arc[j][1],.04,.97,.04,white);
      for(const dx of [-.76,-.22,.31])k.box('glass',x+dx*r,y+.27,-2.34,r*.43,1.98,.11,i%4?'#4e504f':'#696962');
      k.box('conc',x-r,y,-2.5,.4,fh,.67,C);
      k.box('conc',x+r-.43,y,-2.5,.43,fh,.67,C);
    }
    prism(k,'conc',arc,h-.2,h+.31,white);
    // Projecting roof lips and the rounded concrete brow of the tallest bay.
    if(top>=fl-2) {
      const lip=arc.map(([u,z])=>[x+(u-x)*1.14,z*1.14+.52]);
      prism(k,'conc',lip,h+.3,h+.62,white);
      k.tube('conc',lip.map(([u,z],j)=>[u,h+.75+1.18*Math.sin(j*Math.PI/14),z]),.29,white,8,.29,14);
      for(let j=0;j<15;j+=2)k.box('metal',lip[j][0],h+.49,lip[j][1],.112,.26+1.18*Math.sin(j*Math.PI/14),.12,'#b1aa9c');
    }
    k.box('plaster',x+r-.43,0,-4,.59,h+.49,2.3,C);
  }
  side(k,L,()=>{
    for(let i=1;i<fl-1;i++){
      for(let j=0;j<3;j++)k.box('glass',j*5+.42,gh+(i-1)*fh+1.08,-.13,2.6,.89,.16,'#515453');
    }
  });
  for(let i=0;i<8;i++)k.box('conc',L*.52+i*1.52,H-1.9,-4,.16,2.91,.16,white);
  k.box('conc',L*.52,H+.94,-4,10.94,.26,.24,white);
}

export function pots(k) {
  for(let j=0;j<5;j++){
    const x=-2.6+j*1.25;
    k.add('tile',new CylinderGeometry(.32,.23,.39,9).translate(x,.2,0),'#974838');
    for(let t=0;t<9;t++)k.tube('paint',[[x,.4,0],[x+.26*Math.cos(t),.67+.12*Math.sin(7*t),.21*Math.sin(t)]],.048,'#526232',4,.018);
  }
}
