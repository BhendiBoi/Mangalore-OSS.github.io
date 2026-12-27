import { Mesh } from 'three';
import { closed, wrongWays } from '../src/game/race/course.js';
import { lodVehicle, movingDress, still } from '../src/fleet.js';
import { piece } from './phone-city-pack.js';

// Save the traffic's own half-metre centre lines, widths, parked neighbours
// and yield zones. Only the small running part of Traffic goes to the phone.
export async function phoneTraffic(T,C,shared){
  const file=piece(shared,768), kinds=['auto','scooter','hatch'];
  const axles={};
  for(const kind of kinds){
    const g=lodVehicle(kind,movingDress(kind,{})), {solid,glass,crew}=still(g);
    const {mats,axle}=g.userData;
    axles[kind]=axle;
    file.mesh(new Mesh(solid,mats.body),{actor:kind});
    if(glass)file.mesh(new Mesh(glass,mats.glass),{actor:kind});
    if(crew){
      let mat;
      g.traverse(m=>{if(m.userData.crew)mat=m.material;});
      file.mesh(new Mesh(crew,mat),{actor:kind});
    }
  }
  const ids=new Map(T.still.map((b,i)=>[b,i]));
  const lanes=Object.values(T.paths).map(P=>({
    name:P.name,L:P.L,keep:P.keep,lights:P.lights,holds:P.holds,stops:P.stops,
    points:file.put(Uint32Array.from(P.p.flatMap(([e,n])=>[Math.round(e*1000),Math.round(n*1000)]))),
    roomL:file.put(Float32Array.from(P.roomL)),roomR:file.put(Float32Array.from(P.roomR)),
    limit:file.put(Float32Array.from(P.limit)),
    still:P.still.map(row=>row.map(b=>ids.get(b)))
  }));
  const cars=T.cars.filter(c=>kinds.includes(c.kind)).map(({nb,P,box,...c})=>c);
  const give=T.give.map(({P,...g})=>({...g,P:P.name}));
  return file.save({axles,lanes,cars,give,holdTable:T.holdTable,t:T.t,jam:T.jam,
    still:T.still.map(({e,n,c,s,l,w})=>({e,n,c,s,l,w})),
    closed:closed(wrongWays(C),T.paths,C.P)});
}
