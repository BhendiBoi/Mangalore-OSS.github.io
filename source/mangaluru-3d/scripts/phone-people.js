// Bake poses on the same skeleton as the full game. Keep plain heads and
// the garment dyes. No skinning, cloth building or path search on the phone.
import { Mesh, BufferGeometry, BufferAttribute, MeshStandardMaterial, DoubleSide, Color } from 'three';
import { person, bend } from '../src/people/index.js';
import { buildBody } from '../src/people/body.js';
import { gait, habits, solve } from '../src/people/pose.js';
import { footpaths } from '../src/people/join.js';
import { around } from '../src/route/roads.js';
import { groundHeight } from '../src/terrain.js';
import { piece } from './phone-city-pack.js';

function walkers(fleet,grid,C){
  const roads=['krr-3','krr-2','krr-1','court-1','court-2','court-3','court-4','ksr-1','ksr-2'];
  const {G,lines}=footpaths(roads,groundHeight,fleet,grid);
  const paths=[];
  for(const {pts} of lines){
    let run=[];
    function save(){
      if(run.length>=6&&paths.every(q=>q.every(([x,y])=>run.every(([e,n])=>Math.hypot(x-e,y-n)>5))))paths.push(run);
      run=[];
    }
    for(const [e,n] of pts){
      const near=C.P.nearest(e,n);
      if(near.d>15||near.s<C.start.s-12||near.s>C.finish.s+20||G.look(e,n)||around(e,n)[0]?.gap<.29){save();continue;}
      const p=[e,n,groundHeight(e,n)].map(x=>Math.round(x*1000)/1000);
      if(run.length){
        const prev=run.at(-1);
        const clear=[.25,.5,.75].every(k=>around(e+(prev[0]-e)*k,n+(prev[1]-n)*k)[0]?.gap>=.28);
        if(!clear||run.length>=12||!G.line(prev,p)||!G.even(prev,p))save();
      }
      run.push(p);
    }
    save();
  }
  return paths;
}
export async function phonePeople(fleet,grid,C,masks){
  const file=piece(null),frames=16;
  const paths=masks?[]:walkers(fleet,grid,C);
  const models=(masks?[24]:[1,7,24,16]).map((seed,i)=>{
    const outfit=masks||i===2?'shirt':'churidar',f=outfit==='churidar';
    const rec=person(seed,{outfit,sex:f?'f':'m',group:f?'woman':'man'});
    const q=buildBody(rec,'mid',{nobag:true,nocarry:true}),r=habits(seed);
    const g=new BufferGeometry(),mat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide});
    const p=new Float32Array(3*q.n),n=new Float32Array(p.length),c=new Float32Array(p.length);
    for(let j=0;j<q.n;j++)new Color().setRGB(q.ca[4*j]/255,q.ca[4*j+1]/255,q.ca[4*j+2]/255).convertSRGBToLinear().toArray(c,3*j);
    for(const [name,array] of [['position',p],['normal',n],['color',c]])g.setAttribute(name,new BufferAttribute(array,3));
    g.setIndex(new BufferAttribute(q.index,1));
    const speed=masks?1.45:1.08+.08*i;
    let stride;
    for(let k=0;k<frames;k++){
      const pose=gait(q.J,k/frames,speed,r);
      stride=pose.stride;
      bend(q,solve(q.J,pose).m,p,n);
      file.mesh(new Mesh(g,mat),{actor:'walk-'+i+'-'+k});
    }
    return {outfit,speed,stride};
  });
  return file.save({paths,models,frames,...(masks?{masks:masks(file,'walk'),eye:[0,1.63,0],axle:[-.2,.2]}:{})});
}
