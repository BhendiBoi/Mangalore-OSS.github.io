import { Matrix4 } from 'three';
import { boxOf, overlap } from '../traffic-rules.js';

// Each short stretch has one walker. Its endpoints and the heights under
// both feet were checked offline. The running page only advances a stride.
export function people({data:{paths,models,frames}},play){
  const {T,poses}=play.traffic, groups=[];
  for(let i=0;i<models.length;i++)for(let j=0;j<frames;j++){
    const group=poses['walk-'+i+'-'+j]=[];
    groups.push(group);
  }
  const walks=paths.map((points,i)=>{
    const lengths=[0];
    for(let j=1;j<points.length;j++){
      const [x,y]=points[j-1],[e,n]=points[j];
      lengths.push(lengths.at(-1)+Math.hypot(x-e,y-n));
    }
    const model=i%models.length;
    return {points,lengths,model,matrix:new Matrix4(),distance:lengths.at(-1)*((i*.617+.36)%1),
      dir:i%3===0?-1:1,turn:0,phase:0};
  });
  const boxes=[];
  function step(dt){
    const me=play.me;
    for(const group of groups)group.length=0;
    boxes.length=0;
    T.guests.length=1; // keep the driver's box
    for(const w of walks){
      const {points,lengths,model,dir}=w, {speed,stride}=models[model];
      const mid=points[points.length>>1];
      if((mid[0]-me.e)**2+(mid[1]-me.n)**2>65*65){w.last=null;continue;}
      const end=lengths.at(-1);
      const next=w.turn?w.distance:Math.min(end,Math.max(0,w.distance+speed*dt*dir));
      let i=1;
      while(i<points.length-1&&lengths[i]<next)i++;
      const a=points[i-1],b=points[i],k=(next-lengths[i-1])/(lengths[i]-lengths[i-1]);
      const at=j=>a[j]+(b[j]-a[j])*k;
      const e=at(0),n=at(1);
      if((me.e-e)**2+(me.n-n)**2>48*48){w.last=null;continue;}
      const box=boxOf(e,n,0,.54,.54);
      box.person=true;
      // If the driver stops at the kerb, wait at the previous clear
      // position. A reset can move the car onto that position too.
      const blocked=b=>T.guests.some(q=>overlap(q,b))||play.traffic.hit(b);
      if(blocked(box)){
        if(w.last&&!blocked(w.last)){
          T.guests.push(w.last);boxes.push(w.last);
          groups[model*frames+Math.floor(w.phase*frames)].push(w.matrix);
        }
        continue;
      }
      w.last=box;
      T.guests.push(box);boxes.push(box);
      const h=Math.atan2(b[0]-a[0],b[1]-a[1])+(dir<0?Math.PI:0);
      w.matrix.makeRotationY(-h-w.turn*Math.PI).setPosition(e,at(2)+.012,-n);
      w.phase=(w.phase+Math.abs(next-w.distance)/stride)%1;
      groups[model*frames+Math.floor(w.phase*frames)].push(w.matrix);
      w.distance=next;
      if(w.turn||next===0||next===end){
        w.turn+=dt/.65;
        if(w.turn>=1){w.turn=0;w.dir=-dir;}
      }
    }
  }
  return {step,boxes,hit:b=>boxes.some(q=>overlap(b,q))};
}
