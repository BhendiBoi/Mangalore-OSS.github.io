// Pick a prepared neighbourhood, but keep the exact requested pose.
// Heading is in radians for at= and already converted in the view index.
export function opening({views,anchors,places,files},q){
  const at=q.get('at')?.split('_'), id=q.get('view')??q.get('place')??'entrance';
  const spot=at?at.slice(0,3).map(Number):Object.hasOwn(views,id)&&views[id];
  if(at?.length>4||!spot||spot.length<3||!spot.slice(0,3).every(Number.isFinite)||at?.slice(0,3).includes(''))return null;
  const [e,n,h,label='Mangaluru']=spot, kind=at?.[3]||'look';
  const player='player-'+(kind==='look'?'auto':kind);
  if(!files[player])return null;
  const distance=([x,y])=>Math.hypot(x-e,y-n);
  const nearest=anchors.reduce((a,b)=>distance(a)<distance(b)?a:b);
  if(distance(nearest)>120)return null;
  const keys=['day','surfaces',nearest[2],player], x=Math.sin(h), y=Math.cos(h);
  const jobs=[];
  for(const [name,E,N,r,type] of places){
    const dx=E-e,dy=N-n;
    const d=Math.hypot(Math.max(0,Math.abs(dx)-r),Math.max(0,Math.abs(dy)-r));
    const ahead=dx*x+dy*y,side=Math.abs(dx*y-dy*x);
    const visible=ahead>-r*1.42&&side<r*1.42+Math.max(0,ahead)*.55;
    if(files['bars-'+name]&&d<55)keys.push('bars-'+name);
    if(d>32&&(!visible||d>140))continue;
    const ground=type==='floor',model=type==='model';
    const key=ground?name:model?'trees-junction':'far-'+name;
    if(!files[key])continue;
    jobs.push([d+(ground?-55:model?-30:0)+(visible?0:18),key,d]);
  }
  let bytes=keys.reduce((s,k)=>s+files[k][0],0);
  for(const [,k,d] of jobs.sort((a,b)=>a[0]-b[0])){
    if(bytes+files[k][0]>2750000&&d>10)continue;
    keys.push(k);bytes+=files[k][0];
  }
  // Aim down the street, including when standing just across a tile edge.
  // The hand-built Court Road crossing replaces the ordinary grid there.
  let front;
  for(const d of [22,12,0]){
    const E=e+x*d,N=n+y*d;
    const square=Math.floor(E/120)+'_'+Math.floor(N/120);
    const inside=E>=-112&&E<60&&N>=-98&&N<74;
    if(inside&&keys.includes('trees-junction')){front='junction';break;}
    if(files[square]){front=square;break;}
  }
  // The ITI gate is part of the Court Road hall model, even though
  // it stands inside the hand-built junction. Test the line of sight.
  const gateEast=-60.35-e,gateNorth=-33.65-n;
  const depth=gateEast*x+gateNorth*y;
  if(depth>0&&depth<24&&Math.abs(gateEast*y-gateNorth*x)<4&&files['-1_-1'])front='-1_-1';
  // Gate 6 and the board by AJ Grand belong to the shop across the
  // grid boundary. The primary school and its trees are in the next file.
  const gate=front==='0_-1'&&e>=65&&e<=135&&n>=-4&&n<=15;
  return {e,n,h,kind,label,keys,places,front:gate?'0_0':front,second:gate?front:null,named:!at};
}
