import { TrafficRules, STEP, boxOf, overlap } from '../traffic-rules.js';
import { Matrix4, Euler } from 'three';

// Same path queries as Path, over interleaved millimetres. Keep all the
// lanes because leaving the race opens the side streets again.
class Lane {
  constructor(row,get,still){
    Object.assign(this,row);
    for(const k of ['points','roomL','roomR','limit'])this[k]=get(row[k]);
    this.still=row.still.map(list=>list.map(i=>still[i]));
  }
  at(s){
    const p=this.points,x=s/STEP,i=Math.max(0,Math.min(p.length/2-2,Math.floor(x))),t=x-i;
    const value=j=>((p[j]|0)*(1-t)+(p[j+2]|0)*t)*.001;
    return [value(i*2),value(i*2+1)];
  }
  heading(s){
    const a=this.at(s-.4),b=this.at(s+.4);
    return Math.atan2(b[0]-a[0],b[1]-a[1]);
  }
  nearest(e,n){
    const p=this.points;
    let d=Infinity,s=0;
    for(let i=0;i<p.length;i+=2){
      const q=((p[i]|0)*.001-e)**2+((p[i+1]|0)*.001-n)**2;
      if(q<d){d=q;s=i*.5*STEP;}
    }
    return {s,d:Math.sqrt(d)};
  }
}

export function traffic({data,get},play){
  const paths=Object.fromEntries(data.lanes.map(row=>[row.name,new Lane(row,get,data.still)]));
  const cars=data.cars.map(c=>({...c,P:paths[c.path],matrix:new Matrix4()}));
  const give=data.give.map(g=>({...g,P:paths[g.P]}));
  const closed=new Set(data.closed.map(k=>paths[k]));
  const T=Object.assign(new TrafficRules(),{paths,cars,give,guests:[],held:[],still:data.still,
    t:data.t,jam:data.jam,holdTable:data.holdTable,reach:170,spare:true});
  for(const c of cars)T.pose(c);
  const {me,height}=play;
  const poses=Object.fromEntries(Object.keys(data.axles).map(k=>[k,[]])),rot=new Euler();
  let racing;
  function step(dt){
    if(racing!==!!play.racing){
      const leaving=racing;
      racing=!!play.racing;
      T.closed=racing?closed:null;
      for(const c of cars)if((leaving||racing)&&closed.has(c.P)){
        c.out=true;c.wait=racing?1:1+c.id%17;c.away=false;
      }
    }
    T.eye=me;
    const {L,W}=play.size;
    const hero=boxOf(me.e,me.n,me.h,L,W);
    hero.v=me.v;T.guests[0]=hero;
    // Starting, retrying or returning to the road may put us into a queue.
    for(const c of cars)if(!c.out&&overlap(hero,c.box)){c.out=true;c.wait=7;}
    if(dt)T.step(dt);
    for(const group of Object.values(poses))group.length=0;
    for(const c of cars){
      if(c.out||Math.hypot(me.e-c.e,me.n-c.n)>98)continue;
      const {e,n,h}=c,fx=Math.sin(h),fy=Math.cos(h),axle=data.axles[c.kind];
      const a=-axle[0],b=-axle[1],w=c.W*.42;
      const front=height(e+fx*a,n+fy*a),rear=height(e+fx*b,n+fy*b);
      const roll=c.two?-Math.atan(c.v*c.v*Math.tan(c.steer)/c.wb/9.8):
        Math.atan2(height(e+fy*w,n-fx*w)-height(e-fy*w,n+fx*w),2*w);
      rot.set(Math.atan2(front-rear,a-b),-h,roll,'YXZ');
      c.matrix.makeRotationFromEuler(rot).setPosition(e,(front*-b+rear*a)/(a-b)+.012,-n);
      poses[c.kind].push(c.matrix);
    }
  }
  // Apply race closures before the first player collision query.
  step(0);
  return {step,T,poses,hit:b=>cars.some(c=>!c.out&&overlap(b,c.box))};
}
