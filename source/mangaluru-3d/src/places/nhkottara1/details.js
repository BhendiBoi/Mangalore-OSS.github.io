// May 2025, links and camera angles with each feature. Roof depths and details below sight lines estimated.
import { CylinderGeometry } from 'three';
import { northFront, stall, aerial } from '../nhkottara6/north.js';
import { approach, terrace, pots } from '../nhkottara5/south.js';
import { planted, beyond } from './verge.js';
import { offices, rail, yard } from '../nhkottara4/office.js';
import { industrial, fittings } from '../nhkottara3/yard.js';
import { PLACES } from '../index.js';
import { groundHeight } from '../../terrain.js';
import { setSeed, pick } from '../../surfaces.js';
import { along, pane } from '../anegundi1/kit.js';
import { covered, heap, board, front, gable, others, lampwires, wires } from '../kuntikan1/kit.js';
import { grass, pipes } from '../kuntikanfly1/kit.js';
import { plate, arch, trim, handrail } from '../../route/shape.js';
import { glaze, shop, slope, word } from '../../route/parts.js';

function guard(k, pts) {
  along(k, pts, 2.45, (l, s, dy) => {
    const grey = pick(['#afa893', '#9c9b8e', '#afa895']);
    k.box('metal', 0, -.2, -.09, .11, .96, .1, '#716957');
    for (const [y,z] of [[.45,.02],[.56,.07],[.67,.02]]) {
      k.tube('metal', [[0,y,z],[l,y+dy,z]], .063, grey, 6);
    }
    k.box('metal', .035, .54, .12, .04, .045, .032, '#55544f');
  });
}
function leaning(k, l) {
  k.frame(l.e, groundHeight(l.e,l.n), l.n, .51);
  k.tube('metal', [[0,.09,0],[.15,1,0],[1.75,8.85,-.35]], .115, '#767773', 9, .052);
  for (const d of [-1,1]) {
    k.tube('metal', [[1.75,8.83,-.35],[1.75+d*1.52,9.04,-.35]], .034, '#676b66', 7);
    k.box('metal', 1.52+d*1.52,8.97,-.48,.46,.085,.26,'#525755');
  }
}
export function edge(k, S, P, id, half) {
  const p = PLACES.find(q => q.id === id), o = p.mine.survey;
  setSeed(o.seed + half);
  if (!half) {
    for (const r of p.roads) if (r.median) planted(k,P,p,r);
    for (const t of p.mine.shortPalms) P.palm(t.e,t.n,t.H-.59,[.07,.05],t.map.crown_radius_m,36);
    for (const t of p.mine.pods) P.plant('copperpod',t.e,t.n,t.H,
      {W:t.W,fine:1,leaf:1.22,thick:1.49,tone:.84,pods:64,flower:0});
    beyond(k,o);
    if(o.deck) approach(k,o);
    const next = 'nhkottara' + (+id.at(-1)+1);
    if (p.lamps.length) lampwires(k, id, PLACES.find(q=>q.id===next)?.lamps.length ? next : null);
    for(const [i,t] of p.drawnPoles.entries()) {
      const [e,n]=t, H=t.map.height_m;
      k.frame(e,groundHeight(e,n),n,0);
      if (t.map.note.startsWith('Aerial on')) { aerial(k,H); continue; }
      if (id==='nhkottara3') {
        k.frame(e,groundHeight(e,n),n,2.077);
        fittings(k,t.map.note.startsWith('Camera')?'camera':'aerial');
        continue;
      }
      k.tube('metal', [[0,-.2,0],[.09,H,0]],.056,'#8a8b80',7);
      const loop=Array.from({length:34},(_,j)=>[.08+.21*Math.sin(j*.6),H-.16+.21*Math.cos(j*.6),j*.002]);
      k.tube('dark',loop,.019,'#262623',5);
      if(i && !p.drawnPoles[i-1].map.note.startsWith('Rusty post')) wires(k,[...p.drawnPoles[i-1],H],[e,n,H],2,.35);
    }
    for (const r of p.roads) if (r.median) grass(k, r.pts, {wide:1.84,per:12,H:.18,dry:.22,y:(e,n)=>groundHeight(e,n)+.14});
    if (id === 'nhkottara1') leaning(k, p.lamps[0]);
  } else {
    for (const r of p.mine.rails) {
      if (r.map.note.startsWith('W-beam')) guard(k,r.pts);
      else if (id==='nhkottara4') rail(k,r);
      else pipes(k,r.pts,{H:r.h});
    }
    for (const [kind,e,n,...args] of o.extras) roadsideDetail(k,kind,e,n,...args);
    for (const [pts,wide,H,dry] of o.grass) grass(k,pts,{wide,H,dry,per:17});
    for (const [e,n,a,w,h,y,t,c] of o.signs) board(k,S,e,n,a,w,h,y,t,{bg:c,fg:c==='#e0e1cd'?'#345278':'#fff9ec'});
  }
}

export function house(k, S, b, h, style, C, sign) {
  setSeed(9650 + Number(b.id.slice(4)));
  const [L,d] = front(k,b,h), {gh,fh,fl} = b, H = gh + fh*fl;
  if (['sign','gallery','glass','darkglass','whiteglass','longglass'].includes(style)) return northFront(k,S,L,d,H,gh,fh,fl,style,C,sign);
  if (['tower','aqua','mirror','black','stripe','retail'].includes(style)) return terrace(k,S,L,d,H,gh,fh,fl,style,C,sign);
  if (['veranda','tiles','office','teal','yellow','red','old'].includes(style)) return offices(k,S,L,d,H,gh,fh,fl,style,C,sign);
  if (['tin','garage','blue','panels','works'].includes(style)) return industrial(k,S,L,d,H,gh,fh,fl,style,C,sign);
  if (style==='portal') return entrance(k,L,d,H,C);
  if (style==='hall') return showroomHall(k,L,d,H,C);
  if (style==='arch') return archedFront(k,L,d,H,C);
  if (style==='show') return display(k,S,L,d,H,gh,fh,fl,C,sign);
  const roof = style === 'tile' || style === 'shed', deep = ['shop','shed'].includes(style) ? 2.6 : 0;
  const trim = style === 'tile' ? '#965043' : '#dbd6ca';
  k.box('plaster', 0,-1.45,-d,L,H+1.45,d-deep,C);
  const ys = Array.from({length:fl+1},(_,i)=> i ? gh+(i-1)*fh+.96 : .88);
  others(k,L,d,ys,{over:trim});
  const bays=Math.max(2,Math.round(L/3.5)), w=L/bays;
  for (const [i,y] of ys.entries()) {
    const deck = i && ['flats','slab'].includes(style);
    for(let j=0;j<bays;j++) {
      const x=j*w;
      if (style==='shop' && !i) {
        shop(k,x+.1,.12,w-.2,gh-1,j===1);
        k.box('conc',x,-.4,-.14,.16,gh+.4,.2,C);
        slope(k,'sheet',x,x+w,gh-1,2.1,gh-.65,0,.1,'#676065');
      } else if (style==='shed' && !i) {
        k.box('metal',x,0,-.16,.11,gh,.13,'#665b53');
        for(let u=0;u<5;u++) k.box('wood',x+.3,u*.27,-1.6,w*.6,.22,.85,'#9b7955');
      } else if(!i && j===1) k.box('wood',x+.4,0,.03,1.3,2.4,.14,'#5b402e');
      else pane(k,x+.45,y,w-.92,1.36,{over:deck?null:trim,bars:!i,glass:pick(['#424847','#333b39','#4e5554'])});
      if(deck && j%3!==2) {
        k.box('conc',x,y-1.02,0,w,.19,1.25,trim);
        k.box('plaster',x,y-.85,1.14,w,.69,.14,C);
        k.box('metal',x,y+.02,1.18,w,.05,.05,'#666764');
        k.box('conc',x,y-.85,1,.17,fh,.22,trim);
      }
    }
  }
  if (roof) gable(k,L,d,H,1.6,{mat:style==='tile'?'tile':'sheet',c:style==='tile'?'#ae644b':b.id==='nhkc10'?'#989790':'#8c4537',wall:C});
  else {
    k.box('conc',-.18,H,-d-.1,L+.36,.24,d+.34,trim);
    k.box('plaster',0,H+.23,-.16,L,.4,.16,C);
    if(style==='terrace'){
      for(const x of [.25,L/2,L-.25]) for(const z of [-.25,-d+.3]) k.box('metal',x,H,z,.08,1.9,.08,'#41494b');
      k.box('sheet',-.45,H+1.87,-d-.45,L+.9,.12,d+.9,b.id==='nhkc5'?'#658697':'#aa5747');
    }
  }
  if(sign) word(S,k,.25,gh-.94,.29,L-.5,.85,sign,{bg:'#355379',fg:'#fff9e8'});
}

function entrance(k, L, d, H, C) {
  // Charcoal rectangular portal. Recess for the gatekeeper on the left.
  for(const x of [0,L-.72]) k.box('acp',x,-.32,-1.7,.72,H+.32,1.7,C);
  k.box('acp',0,H-1.94,-1.7,L,1.94,1.7,C);
  k.box('paint',.25,H-1.89,.06,L-.5,.48,.06,'#cac5b4');
  k.box('conc',.25,-.2,-d,1.85,1.5,2.7,'#8e928f');
  glaze(k,.25,1.3,1.85,1.2,3,1,{z:2.7-d,glass:'#4d5e66'});
  k.box('sheet',0,2.54,-d-.15,2.38,.1,3.05,'#66534b');
}

function showroomHall(k,L,d,H,C) {
  k.box('conc',0,-1.2,-d,L,H+1.2,d-.4,C);
  const gableTop = [[0,H-.5],[0,H+1],[1.5,H+2],[L*.25,H+2],[L*.5,H+3.8],[L*.75,H+2],[L-1.5,H+2],[L,H+1],[L,H-.5]];
  plate(k,'plaster',gableTop,-.42,.09,C);
  k.tube('conc',gableTop.slice(1,-1).map(([x,y])=>[x,y,.17]),.1,'#b7b2a4',6);
  for(let i=0;i<3;i++) {
    const w=L/3;
    glaze(k,i*w+.24,1.54,w-.44,H-2.2,4,3,{z:-.21,glass:'#314944',frame:'#a1a39a'});
    k.box('conc',i*w,0,-.38,.3,H,.6,'#cac3b3');
  }
  k.box('conc',-.38,H-.61,-.3,L+.76,.48,1.1,'#a69b88');
  for(let j=0;j<68;j++) {
    const x=(j*.618%1)*L;
    k.box('paint',x,H-.52,.815,.025+j%5*.016,.15+j%7*.05,.02,'#8a806e');
  }
  k.box('conc',0,-.9,-.4,L,2.45,.65,'#bbb8ad');
  k.box('conc',L*.32,0,0,L*.36,1.55,3.3,'#b2ada3');
  for(let j=0;j<9;j++) k.box('conc',L*.38,0,3.3+j*.31,L*.24,1.55*(9-j)/9,.31,'#948d80');
  for(const side of [-1,1]){
    const x=side<0?L*.32:L*.68;
    plate(k,'conc',[[x,0],[x,1.55],[x+side*L*.32,0]],.12,3.3,'#b9b4a9');
    handrail(k,[[x,1.55,3.24],[x+side*L*.32,0,3.24]],.9);
  }
  handrail(k,[[L*.32,1.55,3.24],[L*.38,1.55,3.24]]);
  handrail(k,[[L*.62,1.55,3.24],[L*.68,1.55,3.24]]);
}

function archedFront(k,L,d,H,C) {
  const B='#345379';
  k.box('plaster',0,-1,-d,L,H+1,d,C);
  plate(k,'plaster',arch(0,0,L,H+4.4),.01,.17,C);
  trim(k,'paint',0,0,L,H+4.4,.2,.16,B);
  for(const x of [.09,.68]) {
    glaze(k,x*L,1,L*.22,4.4,3,2,{z:.23,frame:B});
    const p=Array.from({length:25},(_,j)=>[L*(x+.11)+.85*Math.cos(j*Math.PI/12),6.82+.85*Math.sin(j*Math.PI/12)]);
    plate(k,'glass',p,.2,.32,'#334958');
    k.tube('paint',p.map(([u,v])=>[u,v,.35]),.1,B,7);
  }
  plate(k,'glass',arch(.425*L,.1,L*.15,H+1.2),.2,.26,'#2d4258');
  trim(k,'paint',.425*L,.1,L*.15,H+1.2,.32,.11,B);
  slope(k,'sheet',L*.16,L*.84,2.65,2.9,3.8,.4,.14,'#5a82af');
}

function display(k,S,L,d,H,gh,fh,fl,C,sign) {
  const cream='#eae4d7', lip=fl>1?1.9:.7;
  k.box('plaster',0,-1.2,-d,L,H+1.2,d-.35,C);
  for(let i=0;i<=fl;i++){
    const y=i?gh+(i-1)*fh:0, h=i?fh:gh;
    glaze(k,.37,y+.22,L-.74,h-.36,Math.ceil(L/1.82),i?2:1,{z:-.21,glass:i?'#434f54':'#596568',frame:'#968985'});
    k.box('conc',.1,y-.16,-.21,L-.2,.32,.6,cream);
    k.box('plaster',0,y,-.4,.51,h,.87,C);
    if(i===1) k.box('acp',.3,y+.1,.19,L-.35,1.31,.18,cream);
  }
  k.box('sheet',-.6,H+.18,-d-.32,L+1.2,.19,d+lip,cream);
  word(S,k,.12,H-1.42,.39,L-.26,1.54,sign,{bg:fl===0?C:'#403b3a',fg:'#faf4db'});
}

function roadsideDetail(k,kind,e,n,...args) {
  k.frame(e,groundHeight(e,n),n,2.077);
  if (kind==='fruit' || kind==='cart') k.frame(e,groundHeight(e,n),n,-1.064);
  if (['fruit','cart','crane','grating'].includes(kind)) return stall(k,kind);
  if (kind==='pots'||kind==='plants') pots(k);
  yard(k,kind,e,n,...args);
  fittings(k,kind);
  if(kind==='cover') covered(k,e,n,2.08,3.8,1.58,1.75,'#336cbe');
  if(kind==='soil') heap(k,e,n,1.07,.43,'#92725a',{long:1.55,yaw:2.08});
  if(kind==='flower') for(let j=0;j<52;j++){
    const x=.4*Math.cos(j*2.4), z=.41*Math.sin(j*2.4);
    k.box('paint',x,1.12+.27*Math.sin(j*1.16),z,.065,.044,.061,j%3?'#d64535':'#ff7165');
  }
  if(kind==='tractor'){
    const blue='#284e91';
    for(const z of [-.76,.76]) for(const [x,r] of [[-.94,.63],[1,.38]]){
      const disk=(rad,t,c)=>k.add('metal',new CylinderGeometry(rad,rad,t*2,22).rotateX(Math.PI/2).translate(x,r,z),c);
      disk(r,.15,'#2d2925');disk(.56*r,.17,'#ccc9bb');disk(.16*r,.19,'#9b8973');
    }
    k.box('metal',-1.28,.44,-.45,2.71,.36,.91,'#333537');
    k.box('paint',-.03,.8,-.52,1.56,.62,1.04,blue);
    k.box('metal',-.83,.94,-.32,.45,.17,.64,'#362f29');
    k.box('metal',.12,1.3,-.37,.066,.98,.066,'#323436');
    for (const z of [-.59,.59]) k.box('metal',-1,1.1,z,.05,1.29,.05,'#514947');
    k.box('sheet',-1.5,2.32,-.87,1.89,.1,1.74,'#dfdfcd');
  }
}
