// The street-facing bays and side returns are based on nh0980 to nh1140.
// Dimensions behind the visible glass, the roof returns and the depth of the holes are estimates.
import { CylinderGeometry, Shape, ShapeGeometry } from 'three';
import { glaze, side, slope, word } from '../../route/parts.js';
import { plate } from '../../route/shape.js';
import { covered } from '../kuntikan1/kit.js';
import { along } from '../anegundi1/kit.js';

export function offices(k,S,L,d,H,gh,fh,fl,type,C,sign) {
  const cream='#e7e4d8', soot='#45413d', red='#903a3c', gold='#ba9571';
  const blue=type==='teal', bank=type==='red', sandstone=type==='office', shed=type==='tiles';
  const frame=bank?red:blue?'#50635d':soot;
  const height=i=>i?gh+fh*(i-1):0, open=type==='veranda', old=type==='old';
  const base=bank?cream:blue?'#a29e8f':sandstone?'#f5ebde':C;
  k.box('plaster',0,-1.2,-d,L,H+1.2,d-(blue||old?2.36:.44),base);
  if(shed){
    glaze(k,.35,.3,L-.7,H-.53,6,2,{z:-.15,glass:'#596365'});
    k.box('conc',-.2,gh-.38,-.3,L+.4,.39,1.36,cream);
    for(let x=0;x<L;x+=3.8) k.box('metal',x,0,.33,.13,H+1.5,.13,soot);
    slope(k,'sheet',-.6,L+.68,H+1.27,1.7,H+2.35,-d,.15,'#80705e');
    slope(k,'sheet',L*.48,L+2.5,3.98,7,4.35,.2,.11,'#786859');
    word(S,k,.72,gh-.52,.99,L-.84,.66,sign,{bg:cream,fg:'#553f37'});
    return;
  }
  for(let i=0;i<=fl;i++){
    const y=height(i), h=i?fh:gh;
    const inset=blue||old;
    const width=bank?L*.74:L;
    if(inset) k.box('conc',-.08,y-.17,-2.36,L+.16,.23,2.77,'#8e897e');
    const glass=bank?'#434549':blue?'#38535a':old?'#333330':sandstone?'#98968b':'#494444';
    const z=inset?(i?-.37:-2.1):-.12;
    const nw=Math.round(width/1.49);
    glaze(k,.21,y+(i?.59:.16),width-.42,i?h-(bank?1.66:1.04):h-.27,nw,i?1:2,{z,glass,frame});
    const bays=sandstone?5:old?4:blue?3:open?3:2;
    for(let j=0;j<=bays;j++){
      const w=j===bays?.3:sandstone&&j<2?.92:old?.21:.27;
      k.box('plaster',j*(width-.32)/bays,y,inset?-2.36:-.46,w,h,inset?2.83:.86,sandstone?gold:old?'#8f9086':base);
    }
    const relief=bank||blue||old||type==='yellow';
    const band=bank?'#cfcdca':blue?'#5c5b5e':old?'#827e71':sandstone?'#e4d5bd':C;
    k.box('acp',0,y+h-(relief?1:.53),-.51,L,relief?1:.53,1.12,band);
    if(bank && i){
      k.box('paint',.25,y+.46,.05,L*.74,.16,.22,red);
      k.box('acp',L*.62,y+.54,.11,L*.14,h-1.42,.64,red);
    }
    if(old){
      for(let j=0;j<47;j++){
        const x=(j*.618+i*.43)%1*L;
        k.box('paint',x,y+h-.91,.619,.06+.033*(j%6),.21+.075*(j%8),.025,j%2?'#55554c':'#a3a194');
      }
    }
    if((open||old)&&i){
      k.box('conc',0,y,-.4,L,.2,1.8,C);
      for(let x=.15;x<L;x+=.31)k.box('conc',x,y+.2,1.17,.085,.79,.09,base);
      k.box('conc',0,y+.98,1.11,L,.13,.22,base);
    }
  }
  side(k,L,()=>{
    for(let i=1;i<=fl;i++){
      const y=height(i);
      if(bank){
        k.box('paint',.52,y+.52,0,d-1,.17,.22,red);
        glaze(k,.52,y+.69,d-1,1.03,13,1,{z:.03,frame:soot});
        for(let x=1;x<d;x+=3.3)k.box('acp',x,y+.52,.16,.45,1.25,.12,red);
      }else for(let j=1;j<d-2;j+=4.4)glaze(k,j,y+1.12,1.75,1.16,2,1,{z:.06,frame});
    }
  });
  if(bank){
    k.box('acp',L*.73,gh-.84,-.35,L*.27,H-gh+1.37,1.25,C);
    word(S,k,.1,gh-1.06,1.04,L-.05,1.08,sign,{bg:'#295da3',fg:'#f0f3f0'});
    word(S,k,.42,gh+1.95,.77,L*.66,.86,'Offices',{bg:'#bfbeb1',fg:'#2b4a57'});
    for(let i=0;i<8;i++) k.box('paint',i*1.35,gh+.1,.676,.025,H-gh,.014,'#999a95');
  }
  if(type==='yellow'){
    for(let i=1;i<=fl;i++){
      k.box('plaster',L*.42,height(i),-.1,L*.2,fh,.51,C);
      k.box('paint',.21,height(i)+fh-.43,.633,L-.42,.09,.028,'#834237');
    }
    for(let x=1;x<L;x+=3.1)k.box('plaster',x,H,.12,.43,2.09,.46,C);
  }
  if(blue){
    for(let j=0;j<6;j++){
      const a=j*Math.PI/12;
      k.box('acp',L-2+1.62*Math.sin(a),gh,-1.55+1.6*Math.cos(a),.53,H-gh,.12,'#586165',[0,a,0]);
    }
    word(S,k,.5,gh-.76,.68,L*.56,.8,'Offices',{bg:'#2d6d6c',fg:cream});
    word(S,k,.24,H-2.14,.77,L*.62,1.55,'Interiors',{bg:'#4a858b',fg:cream});
  }
  if(sandstone){
    for(let i=0;i<fl;i++) {
      const y=gh+i*fh;
      k.box('plaster',L*.35,y-.03,.29,L*.65,.72,.54,'#ecdfce');
      k.box('plaster',L*.35,y+fh-.68,.29,L*.65,.21,.56,'#eee3d7');
    }
    k.box('plaster',.3,-.4,-.14,L-.68,gh,.22,'#efe9dc');
    glaze(k,L*.35,.32,L*.52,gh-.63,4,1,{z:.14,glass:'#71807d'});
    for(let x=0;x<L*.39;x+=L*.156)k.box('plaster',x,0,.23,1.06,H,.63,'#c89f7d');
    plate(k,'plaster',[[0,H],[L,H],[L,H+1.56]],-.3,.35,'#caaa88');
    k.box('plaster',L-.3,0,-.12,.4,gh,2.5,cream);
  }
  if(open||type==='yellow'){
    for(let x=.08;x<L;x+=3.3)k.box('metal',x,H,.14,.12,2.13,.12,soot);
    slope(k,'sheet',-.35,L+.5,H+2.05,1.4,H+2.45,-d,.12,'#8a493b');
  } else k.box('conc',-.25,H,-d,L+.5,.2,d+.6,old?'#6c685e':base);
  if(old) k.box('conc',L*.31,H,-6,L*.23,2.1,4,'#817865');
}

export function rail(k,r) {
  const white=r.map.note.startsWith('White'), c=white?'#ece7d9':'#6d6655';
  along(k,r.pts,white?2.1:2.9,(l,s,dy)=>{
    k.box('metal',0,-.14,-.035,.069,r.h+.19,.07,c);
    for(let i=1;i<=(white?7:2);i++) {
      const y=i*r.h/(white?7:2);
      k.tube('metal',[[0,y,0],[l,y+dy,0]],.022,c,6);
    }
  });
}

export function yard(k,kind,e,n,l,w) {
  if(kind==='cargo'){
    const c='#744733', tyres='#312d27';
    k.box('metal',-8,.77,-1.17,16,.25,2.34,'#3f403a');
    k.box('sheet',-8,1,-1.2,13.42,3.06,2.4,c);
    for(let i=0;i<58;i++)k.box('metal',-8+i*.23,1.06,1.2,.054,2.96,.026,'#693e2f');
    for(let y of [1.32,1.62])k.box('paint',-8,y,1.24,13.42,.086,.02,'#ceb7a1');
    k.box('metal',5.51,.64,-1.22,2.56,2.02,2.44,'#ccc6b8');
    k.box('glass',6.18,1.63,-1.27,1.92,.8,2.54,'#394346');
    for(const x of [-6.6,-5.34,4.4,6.96])for(const z of [-1,1]){
      k.add('metal',new CylinderGeometry(.56,.56,.45,22).rotateX(Math.PI/2).translate(x,.55,z),tyres);
      k.add('metal',new CylinderGeometry(.29,.29,.49,18).rotateX(Math.PI/2).translate(x,.55,z),'#6b6c66');
    }
  }
  if(kind==='bags')for(let i=0;i<6;i++)covered(k,e+.26*(i%3),n+.42*(i%2),i*.62,.44,.49,.38+.1*i,'#262724');
  if(kind==='mat'){
    k.box('conc',-10.4,.01,-1.9,20.8,.12,3.83,'#63865d');
    for(let j=0;j<109;j++)k.box('conc',-10.4+j*.19,.131,-1.9,.05,.024,3.81,'#87a174');
    for(let j=0;j<40;j++)k.box('conc',-10.4+j*.52,-.13,-2,.514,.34,.18,j%2?'#b79236':'#393835');
    k.box('conc',-10.59,-.13,-2,.22,.38,4.1,'#e1ddd1');
  }
  if(kind==='scar'||kind==='rut'){
    const wet=kind==='rut';
    for(let j=0;j<3;j++){
      const shape=new Shape();
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16, r=(1-.17*j)*(.5+.049*Math.sin(a*7)+.033*Math.cos(a*11));
        const x=(wet?6:l)*r*Math.cos(a),z=(wet?1.5:w)*r*Math.sin(a);
        if(i)shape.lineTo(x,z);else shape.moveTo(x,z);
      }
      shape.closePath();
      const mesh=new ShapeGeometry(shape).rotateX(-Math.PI/2).translate(0,.019+j*.004,.02*j);
      k.add(wet?'glass':'conc',mesh,wet?'#766957':['#534a3d','#2d2b29','#837466'][j]);
    }
  }
}
