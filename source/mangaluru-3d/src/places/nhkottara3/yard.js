// The workshop yard, stone racks and camera mast. Distances from road.json.
// The three shutter bays and stair tower can each be seen from two positions.
import { CylinderGeometry } from 'three';
import { glaze, slope, word } from '../../route/parts.js';
import { plate } from '../../route/shape.js';
import { others } from '../kuntikan1/kit.js';

export function industrial(k,S,L,d,H,gh,fh,fl,style,C,sign) {
  const white='#e7e5df', iron='#585953';
  k.box('plaster',0,-1.3,-d,L,H+1.3,d-.26,C);
  if(style==='tin'||style==='garage'){
    k.box('sheet',0,0,-.28,L,H,.3,C);
    if(style==='tin') {
      plate(k,'sheet',[[0,H],[L/2,H+1.15],[L,H]],-d,.03,C);
      for(let x=0;x<L;x+=.31) k.box('metal',x,.1,.035,.025,H-.1,.04,'#3b5f80');
      for(const x of [0,L/2]) slope(k,'sheet',x,x+L/2,H+.02,2,H+.16,-d,.1,iron);
      slope(k,'sheet',.43*L,1.05*L,3.8,3,4.4,0,.14,'#93938c');
    } else k.box('conc',-.14,H,-d,L+.28,.19,d+.55,'#8e8d86');
    k.box('metal',.12,0,.06,L*.46,gh-.28,.12,'#626e7a');
    for(let y=.12;y<gh-.25;y+=.17) k.box('metal',.12,y,.19,L*.46,.018,.02,'#485359');
    return;
  }
  others(k,L,d,Array.from({length:fl},(_,i)=>gh+i*fh+.86),{over:white});
  if(style==='blue'){
    const w=L/3;
    k.box('acp',0,gh,-.28,L,H-gh,.44,C);
    for(let j=0;j<3;j++){
      const x=w*j;
      k.box('metal',x,.02,-.1,w,gh,.1,'#c7ae70');
      for(let y=.12;y<gh;y+=.16) k.box('metal',x,y,.015,w,.023,.02,'#b49a62');
      k.box('paint',x+w*.27,1,.04,w*.46,.92,.035,'#d7c6a9');
      k.box('tile',x-.03,-.21,.05,.47,gh+.35,.2,'#9b5841');
      glaze(k,x+.21,gh+.8,w-.42,fh-.98,2,1,{z:.19,glass:'#58666c'});
      k.box('conc',x,gh+fh,.19,.16,fh*(fl-1)+.94,.37,'#a4a8ae');
      for(const i of [1,2]) glaze(k,x+.93,gh+i*fh+.65,w-1.86,1.67,2,1,{z:.29,glass:'#394044'});
      k.box('acp',x+.94,gh+fh+2.42,.29,w-1.88,fh-1.86,.11,'#627eac');
      k.box('conc',x+.76,H-1.36,.3,w-1.5,.1,.69,white);
    }
    k.box('conc',-.46,H+.71,-d-.48,L+.92,.25,d+1.8,'#beb6a6');
  } else if(style==='panels') {
    glaze(k,.36,.25,L-.8,gh-.59,9,1,{z:-.1,glass:'#393936',frame:'#554f49'});
    glaze(k,.36,gh+4.05,L*.81,H-gh-4.11,9,1,{z:-.1,glass:'#75a9c5',frame:'#65899d'});
    k.box('acp',0,gh-.47,0,L*.86,4.6,.6,'#87837b');
    k.box('acp',L*.82,0,-.12,L*.18,H+.45,.97,'#75746d');
    for(let i=1;i<12;i++)k.box('metal',L*i/12,gh-.45,.62,.019,4.54,.02,iron);
    for(let y=gh+.78;y<H;y+=1.34)k.box('metal',L*.82,y,.861,L*.18,.026,.03,iron);
    k.box('acp',-.24,H,-d,L+.48,.53,d+1.42,'#9e998c');
    word(S,k,.4,gh+.26,.74,L*.76,1.5,sign,{bg:'#68675e',fg:'#f5efdf'});
  } else {
    k.box('dark',0,0,-.3,L,H,.13,'#433c35');
    for(const y of [gh,gh+fh,H]){
      k.box('conc',0,y-.3,0,L,.32,1.85,white);
      for(let x=0;x<L;x+=3.8)k.box('metal',x,y-(y===gh?gh:fh),1.71,.12,y===gh?gh:fh,.12,iron);
    }
    for(let i=0;i<13;i++)for(let r=0;r<3;r++) {
      k.box('paint',6+i*1.22,gh+r*1.07,.15,1.18,1,1.1,['#324b89','#883732','#264e73','#427272'][(i*3+r)%4]);
    }
    k.box('conc',1.9,-1,-5,4.6,H+5.4,7.3,'#ccc9bb');
    k.box('conc',1.68,H+4.4,-5.22,5.04,.24,7.74,iron);
    k.box('metal',2.45,H+4.53,1.1,.07,2.1,.07,iron);
    k.tube('metal',[[.1,gh+fh,.1],[4,gh,2.46]],.19,'#537597',7);
  }
}

export function fittings(k,kind) {
  const grey='#73736e', dark='#343530', pale='#d3cdbf';
  if(kind==='camera'){
    k.box('conc',-.32,-.2,-.33,.64,.78,.66,'#838075');
    k.tube('metal',[[0,.44,0],[0,7.04,0]],.13,grey,10,.067);
    k.tube('metal',[[0,7,-4.66],[0,7,4.66]],.068,grey,8);
    k.box('metal',-.23,4.93,-.31,.45,.92,.62,'#abab9f');
    k.box('paint',-.17,3.1,-.38,.05,1.12,.76,'#c59f49');
    for(const z of [-4,-2.61,2.77,4.1]){
      const y=z>0?6.68:7.13;
      k.box('metal',-.07,6.8,z,.12,.55,.09,dark);
      k.box('metal',-.25,y,z-.09,.5,.16,.18,'#454640');
      k.tube('glass',[[.27,y+.08,z],[-.275,y+.08,z]],.061,'#1f2729',9);
    }
  } else if(kind==='disc'){
    for(const z of [-.21,.21]) k.box('metal',-.025,0,z,.053,2.76,.05,'#514532');
    k.add('metal',new CylinderGeometry(.398,.398,.065,32).rotateZ(Math.PI/2).translate(-.077,2.47,0),'#908671');
    k.box('metal',-.031,2.22,-.23,.04,.5,.46,dark);
  } else if(kind==='aerial'){
    k.tube('metal',[[0,-.1,0],[0,10.1,0]],.092,grey,8);
    for(const x of [-.34,.34]){
      k.box('metal',x,8.25,-.11,.24,1.42,.22,grey);
      k.tube('dark',[[x,8.45,0],[x-.03,7.72,.1],[0,7.55,0]],.032,dark,5);
    }
  } else if(kind==='transformer'){
    for(const y of [3.3,5.6,7.15]) k.box('metal',-1.41,y,-.4,2.82,.12,.74,grey);
    k.box('metal',-.76,3.38,-.46,1.52,1.12,.92,'#656556');
    for(let i=0;i<12;i++) k.box('metal',-.69+i*.12,3.46,-.62,.066,.98,1.23,'#46493e');
    for(const x of [-.57,0,.57]){
      k.tube('dark',[[x,4.43,0],[x,4.9,0],[x+.26,5.4,.15],[x+.24,7.25,.04]],.018,dark,5);
      for(let j=0;j<5;j++) k.box('metal',x-.09,4.53+.069*j,-.09,.18,.042,.18,'#50372a');
    }
  } else if(kind==='stones'){
    for(let i=0;i<12;i++){
      const x=i*.55-3.1;
      k.box('conc',x,0,.07*Math.cos(i),.52,1.24+.32*Math.sin(i),.21,['#645f53','#645d52','#41413a'][i%3],[.08,.04,.07]);
    }
  } else if(kind==='chair'){
    for(const x of [-.24,.21])for(const z of [-.25,.19])k.box('paint',x,0,z,.06,.47,.06,'#97382f');
    k.box('paint',-.24,.44,-.25,.52,.06,.52,'#b4322e');
    k.box('paint',-.24,.44,.2,.52,.53,.06,'#a83129');
    k.box('wood',-.8,0,.01,.46,.32,.49,'#b39969');
    for(const x of [.48,1.41]) {
      const ring=Array.from({length:25},(_,j)=>[x+.32*Math.cos(j*Math.PI/12),.34+.32*Math.sin(j*Math.PI/12),-.19]);
      k.tube('dark',ring,.022,dark,6);
      k.tube('metal',[[x,.34,-.19],[x-.13,.94,-.19]],.023,pale,6);
    }
    k.tube('metal',[[.48,.34,-.19],[.94,.33,-.19],[1.3,.81,-.19],[.94,.33,-.19],[.75,.83,-.19],[1.3,.81,-.19]],.022,'#683734',6);
  } else if(kind==='canopy'){
    for(const x of [-4,0,4]) {
      for(const dx of [-1.97,1.97])for(const z of [-3,3])k.box('metal',x+dx,-.1,z,.055,3.49,.055,pale);
      // Curved white fabric peaks, stretched between four posts.
      for(let j=0;j<8;j++){
        const a=j/8, b=(j+1)/8;
        const roof=t=>3.55+1.9*t*t;
        const g=new CylinderGeometry(1-b,1-a,roof(b)-roof(a),4,1,true)
          .rotateY(Math.PI/4).scale(2.94,1,4.35).translate(x,(roof(a)+roof(b))/2,0);
        k.add('sheet',g,'#c9bfa9');
      }
    }
  }
}
