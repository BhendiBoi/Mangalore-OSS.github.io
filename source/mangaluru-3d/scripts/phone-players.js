import { heroCar, heroBus } from '../src/vehicle/cabin.js';
import { plain, LARGE } from '../src/vehicle/insides.js';
import { VEHICLES } from '../src/game/handling.js';
import { room } from '../src/route/fence.js';
import { piece } from './phone-city-pack.js';
import { phonePeople } from './phone-people.js';

// A bike uses the same fence as an auto. Only pack masks that differ.
function fences(points){
  const cells=new Set(),cache=new Map();
  for(const [e,n] of points)for(let i=Math.floor((e-23)/32);i<=Math.floor((e+23)/32);i++)
    for(let j=Math.floor((n-23)/32);j<=Math.floor((n+23)/32);j++)cells.add(i+','+j);
  return (file,kind)=>{
    if(kind==='ace')kind='car';
    if(!['car','bus','truck','walk'].includes(kind))return;
    if(!cache.has(kind)){
      const masks=[];
      for(const key of cells){
        const [i,j]=key.split(',').map(Number),mask=new Uint8Array(65*65);
        for(let y=0;y<65;y++)for(let x=0;x<65;x++)mask[y*65+x]=room(i*32+x/2,j*32+y/2,kind)<0;
        masks.push([i*65536+j,mask]);
      }
      cache.set(kind,masks);
    }
    return cache.get(kind).map(([id,a])=>[id,file.put(a)]);
  };
}

export async function* players(points,kind){
  const masks=fences(points);
  if(kind==='walk'){
    yield ['player-walk',await phonePeople(null,null,null,masks)];
    return;
  }
  if(!['car','bus',...LARGE].includes(kind))throw Error('Unknown vehicle '+kind);
  {
    const hero=kind==='car'?heroCar():kind==='bus'?heroBus():plain(kind);
    const {wheels,axle,cabin}=hero.userData;
    const body=piece(null),inside=piece(null),interior=new Set();
    const passengers=kind==='bus'&&piece(null);
    cabin.update({v:0,steer:0,revs:0,gear:0});
    hero.updateMatrixWorld(true);
    const eye=cabin.seats.front.eye.slice();
    eye[2]-=VEHICLES[kind].L/2;
    cabin.self.visible=true;
    cabin.group.traverseVisible(m=>interior.add(m));
    hero.traverseVisible(m=>{
      if(!m.isMesh)return;
      if(passengers&&m.userData.crew){passengers.mesh(m);return;}
      const w=wheels.find(w=>w.spin.children.includes(m));
      (interior.has(m)?inside:body).mesh(m,{driver:m===cabin.self?'in':m===cabin.whole?'out':undefined,
        wheel:w&&{front:w.front,r:w.r,at:w.steer.position.toArray()}});
    });
    yield ['player-'+kind,await body.save({eye,axle,masks:masks(body,kind)})];
    if(!cabin.outside)yield ['cabin-'+kind,await inside.save()];
    if(passengers)yield ['passengers-bus',await passengers.save()];
  }
}
