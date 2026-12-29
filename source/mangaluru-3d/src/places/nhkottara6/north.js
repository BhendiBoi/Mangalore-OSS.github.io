// North of the abutment. The pictures show the office fronts and roof edges.
// The floor divisions behind reflective glass and the side returns are estimates.
import { CylinderGeometry, SphereGeometry } from 'three';
import { side, glaze, word, slope } from '../../route/parts.js';
import { left } from '../anegundi1/kit.js';
import { others } from '../kuntikan1/kit.js';

export function northFront(k,S,L,d,H,gh,fh,fl,style,C,sign) {
  const cream='#e4dfd0', dark='#34383b', upright='#8b877e';
  k.box('plaster',0,-1.1,-d,L,H+1.1,d-2.42,C);
  glaze(k,.15,.1,L-.3,gh-.38,Math.round(L/1.82),2,{z:-2.32,glass:'#454846',frame:upright});
  for(let x=0;x<L;x+=4.77)k.box('conc',x,-.4,-.54,.41,gh+.5,.43,cream);
  k.box('conc',-.07,gh-.25,-2.62,L+.14,.26,2.77,C);
  if(style==='glass') {
    // Tall glazed curtain wall. The two outer strips are paler than the centre.
    const windows=(w)=>{
      const h=H-gh, rim=h/16;
      for(let j=0;j<4;j++) {
        const y=gh+[0,rim,7*rim,14*rim][j], rows=[1,6,7,2][j];
        glaze(k,0,y,w,rim*rows,Math.round(w/1.23),rows,
          {z:.13,glass:['#b4cbc9','#8bb7c8','#91b7c8','#c0d0d0'][j],frame:'#51686e',t:.043});
      }
      k.box('acp',-.04,gh-.22,.02,w+.08,.28,.13,'#b1b8b2');
    };
    k.box('plaster',0,gh,-2.45,L,H-gh,2.39,'#798f9c');
    windows(L); left(k,d,()=>windows(d)); side(k,L,()=>windows(d));
    k.box('conc',-.1,H,-d,L+.2,.13,d+.1,'#c6c9c4');
    for(let x=0;x<L;x+=2.46) {
      k.box('metal',x,-.4,3.8,.046,2.29,.046,dark);
      for(let j=0;j<17;j++)k.box('metal',x+j*.145,.01,3.8,.017,1.67,.022,dark);
      for(let y of [.15,1.54])k.box('metal',x,y,3.8,2.46,.037,.04,dark);
    }
    return;
  }
  others(k,L,d,Array.from({length:fl},(_,j)=>gh+.95+j*fh),{over:C});
  if(style==='sign'){
    k.box('plaster',0,gh,-2.61,L,H-gh,2.55,C);
    const panels=(w)=>{
      k.box('acp',0,gh-.92,.04,w,H-gh+1.55,.28,'#294f91');
      for(let j=0;j<3;j++)for(let i=0;i<2;i++){
        const w2=(w-.75)/2,h=(H-gh+.12)/3;
        k.box('acp',.37+i*w2,gh+.21+j*h,.33,w2-.02,h-.02,.055,(i+j)%2?'#73a5ae':'#ced0c1');
        if((i+j)%2)word(S,k,.4+i*w2,gh+.21+j*h,.42,w2-.14,h-.13,sign,{bg:'#518695',fg:'#e3e1cf'});
      }
      word(S,k,.1,gh-.84,.41,w-.2,.93,'Supplies',{bg:'#284777',fg:cream});
    };
    panels(L); side(k,L,()=>panels(d*.62));
  } else if(style==='gallery') {
    k.box('plaster',0,gh,-2.48,L,H-gh-fh,2.32,'#575656');
    for(let j=0;j<fl-1;j++){
      const y=gh+j*fh;
      glaze(k,.4,y+.03,L-.88,fh-.16,19,2,{z:.05,glass:'#79818c',frame:'#939393',t:.057});
      k.box('acp',.15,y-.24,.12,L-.3,.38,.16,'#cac5b4');
    }
    for(const x of [0,L*.73,L-.55])k.box('plaster',x,0,-.55,.57,H,.99,'#aaa28f');
    for(const x of [L*.3,L*.53])k.box('conc',x,H-fh,-.4,.4,fh,.4,C);
    for(let j=0;j<16;j++)k.box('acp',L*.74+j*.47,H-fh,.14,.12,fh,.39,'#52514b');
    word(S,k,L*.75,H-1.6,.59,L*.235,1.06,'Offices',{bg:'#4a4b51',fg:'#aab9cf'});
    k.box('conc',-.32,H,-d,L+.66,.41,d+.55,'#acaa99');
  } else if(style==='darkglass'){
    k.box('plaster',0,gh,-2.6,L,H-gh,2.51,C);
    glaze(k,.15,gh+.1,L*.74,H-gh-.41,6,fl,{z:.04,glass:'#455675',frame:'#55555d'});
    for(const x of [0,L*.74,L-.57])k.box('acp',x,.04,-.35,.59,H+.3,.84,cream);
    k.box('metal',L*.56,H+.14,-1.6,L*.43,1.28,.2,'#30363f');
    k.box('sheet',-.2,H,-d,L+.7,.27,d+.8,'#92958a');
  } else {
    const white=style==='whiteglass', rim=white?.94:.46;
    k.box('plaster',0,gh,-2.6,L,H-gh,2.42,C);
    for(let j=0;j<fl;j++) {
      const y=gh+fh*j;
      const row=w=>{
        glaze(k,.33,y+.35,w-.66,fh-1.35,Math.ceil(w/1.94),1,{z:.13,glass:white?'#5c7786':'#415660',frame:white?'#a6abad':'#4b5150'});
        k.box('acp',-.12,y+fh-1,.04,w+.24,1.3,.41,white?C:'#4f4a45');
        if(white)for(let x=0;x<w;x+=3.8)k.box('plaster',x,y,.15,.27,fh,.25,C);
      };
      row(L);if(white)side(k,L,()=>row(d));
    }
    for(const x of [0,L-rim])k.box('conc',x,0,-.4,rim,H+.45,.87,C);
    k.box('sheet',-1,H-.1,-d,L+2,.26,d+2.55,'#8e8879');
    word(S,k,0,gh-.8,.58,L,1.03,'Vehicles',{bg:'#354784',fg:cream});
    if(!white)word(S,k,0,H-fh-.45,.5,L,1.39,sign,{bg:cream,fg:'#495257'});
  }
}

export function aerial(k,H) {
  const corners=[[-.53,.53],[.53,.53],[.53,-.53],[-.53,-.53]];
  for(let j=0;j<4;j++){
    const [x,z]=corners[j],[a,b]=corners[(j+1)%4];
    k.tube('metal',[[x,0,z],[x*.5,H-1,z*.5]],.083,'#57595a',5,.049);
    for(let i=0;i<16;i++){
      const u=1-i/32;
      k.tube('metal',[[x*u,i*1.82,z*u],[a*(u-.03),i*1.82+1.82,b*(u-.03)]],.044,'#676760',4);
    }
    k.box('metal',x-.09,H-5,z-.13,.19,2.61,.26,'#959791');
  }
  k.box('metal',-.04,H-2,-.04,.08,2.22,.08,'#767972');
}

export function stall(k,kind) {
  const steel='#464444', blue='#4976ac';
  const wheel=(x,z,r)=> {
    for(const [w,t,c] of [[r,.14,'#302d29'],[r*.62,.164,'#6e6960'],[r*.25,.19,'#453f39']])
      k.add('metal',new CylinderGeometry(w,w,t,16).rotateX(Math.PI/2).translate(x,r,z),c);
  };
  if(kind==='grating'){
    k.box('dark',-.68,.01,-2.7,1.36,.018,5.4,'#423f36');
    for(let i=0;i<47;i++)k.box('metal',-.66,.03,-2.7+i*.115,1.32,.014,.025,'#786f5c');
  } else if(kind==='crane'){
    const yellow='#c77825';
    for(const x of [-2.4,-1.14,2.38])for(const z of [-1,1])wheel(x,z,.58);
    k.box('metal',-3.49,.62,-1.02,6.97,.61,2.04,'#3b3b38');
    k.box('paint',-3.45,1.23,-1.12,6.9,.45,2.24,yellow);
    k.box('paint',1.68,1.34,-1.09,1.78,1.65,2.18,yellow);
    k.box('glass',1.74,2.07,-1.11,1.74,.81,2.22,'#363e42');
    k.box('paint',-1.8,1.56,-.96,2.39,1.37,1.96,yellow);
    k.tube('paint',[[-1.41,2.4,0],[4.05,3.31,0]],.43,yellow,4,.27);
    for(let j=0;j<12;j++)k.box('dark',-3.54,.95,-1.09+j*.18,.08,.42,.09,'#2c2d2b');
    for(let i=0;i<8;i++) {
      k.box('dark',-3.1+i*.7,1.46,1.14,.28,.18,.04,'#2c2d2b');
      k.box('metal',-1+i*.49,2.37+i*.085,.13,.036,.43,.037,'#6a5a36');
    }
    k.box('glass',-1.66,2,.97,1.2,.69,.031,'#414849');
    k.box('metal',4.01,2.44,-.04,.054,.81,.062,steel);
  } else if(kind==='cart'){
    for(const z of [-.42,.42])wheel(0,z,.33);
    k.box('wood',-.9,.53,-.58,1.8,1.21,1.16,blue);
    k.box('sheet',-1,1.74,-.65,2,.08,1.3,steel);
    k.box('metal',-.91,.54,.58,1.82,.046,.054,steel);
  } else {
    const wood='#84634c';
    k.box('wood',-1.06,-.22,-.63,2.12,1.26,1.21,blue);
    for(const x of [-1.06,1.02])for(const z of [-.63,.58])k.box('wood',x,0,z,.069,2.12,.069,wood);
    slope(k,'sheet',-1.26,1.27,2.08,.88,2.22,-.74,.09,steel);
    for(let j=0;j<4;j++)for(let i=0;i<17;i++){
      const c=['#bcb05c','#9e5e31','#a84226','#90923a'][(j+Math.floor(i/5))%4];
      k.add('paint',new SphereGeometry(.061,6,4).translate(i*.118-.96,1.08+j*.061,.44-j*.16),c);
    }
    for(let j=0;j<14;j++)k.box('paint',j*.138-.94,1.65+.08*Math.sin(j),.52,.118,.41,.13,['#d5a74a','#b58f48','#a6712f'][j%3]);
    for(let i=0;i<4;i++)for(let j=0;j<3-i%2;j++){
      const x=-1.87-i*.54,y=j*.31;
      k.box('wood',x,y,-.4,.52,.29,.71,i%2?wood:'#b59570');
      for(const h of [.07,.19])k.box('wood',x,y+h,.32,.5,.041,.018,'#5d4734');
    }
  }
}
