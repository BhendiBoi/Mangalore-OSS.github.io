// Bake only. Mark distant detail behind opaque walls for the next download.
// Test several eye positions along the opening drive. Require the whole
// projected box to be behind a wall in every view, with room at each edge.
// Never delay a nearby shadow caster. No geometry is thrown away.
const width=512, height=384, zoom=420;
function view(forward,side,eye) {
  const depth=new Float32Array(width*height).fill(Infinity);
  function wall(a,b,c) {
    const z=Math.max(a.d,b.d,c.d)-forward;
    if(Math.min(a.d,b.d,c.d)-forward<3)return;
    const ax=(a.r-side)*zoom/(a.d-forward)+width/2, ay=(a.y-eye)*zoom/(a.d-forward)+height/2;
    const bx=(b.r-side)*zoom/(b.d-forward)+width/2, by=(b.y-eye)*zoom/(b.d-forward)+height/2;
    const cx=(c.r-side)*zoom/(c.d-forward)+width/2, cy=(c.y-eye)*zoom/(c.d-forward)+height/2;
    const area=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
    if(area<2)return;
    const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(width-1,Math.max(ax,bx,cx));
    const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(height-1,Math.max(ay,by,cy));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      if((bx-ax)*(y-ay)<(by-ay)*(x-ax)||(cx-bx)*(y-by)<(cy-by)*(x-bx)||(ax-cx)*(y-cy)<(ay-cy)*(x-cx))continue;
      const i=y*width+x;
      depth[i]=Math.min(depth[i],z);
    }
  }
  function behind(a,b,c,pad) {
    const z=Math.min(a.d,b.d,c.d)-forward-pad;
    const ax=(a.r-side)*zoom/(a.d-forward),ay=(a.y-eye)*zoom/(a.d-forward);
    const bx=(b.r-side)*zoom/(b.d-forward),by=(b.y-eye)*zoom/(b.d-forward);
    const cx=(c.r-side)*zoom/(c.d-forward),cy=(c.y-eye)*zoom/(c.d-forward);
    const margin=1+pad*zoom*1.6/z;
    const x0=Math.floor(width/2+Math.min(ax,bx,cx)-margin),x1=Math.ceil(width/2+Math.max(ax,bx,cx)+margin);
    const y0=Math.floor(height/2+Math.min(ay,by,cy)-margin),y1=Math.ceil(height/2+Math.max(ay,by,cy)+margin);
    if(x0<0||y0<0||x1>=width||y1>=height)return false;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(depth[y*width+x]+3>=z)return false;
    return true;
  }
  return {wall,behind};
}

export function sight({e,n,h},eye) {
  const x=Math.sin(h),y=Math.cos(h);
  const screens=[view(-6,0,eye),view(0,-3,eye),view(0,3,eye),view(15,-4,eye),view(15,4,eye)];
  const point=(E,Y,Z)=>({r:(E-e)*y+(Z+n)*x,y:Y,d:(E-e)*x-(Z+n)*y});
  function vertices(g,p) {
    const result=[];
    for(let j=0;j<p.length;j+=3)result.push(point(g.origin[0]+p[j]*g.scale[0],g.origin[1]+p[j+1]*g.scale[1],g.origin[2]+p[j+2]*g.scale[2]));
    return result;
  }
  function add({data,get}) {
    for(const g of data.groups){
      if(g.mode!=='solid'||g.instances||g.side!==0)continue;
      const v=vertices(g,get(g.p)),idx=get(g.i);
      for(let j=0;j<idx.length;j+=3){
        const a=v[idx[j]],b=v[idx[j+1]],c=v[idx[j+2]];
        if(Math.max(a.d,b.d,c.d)<0)continue;
        for(const screen of screens)screen.wall(a,b,c);
      }
    }
  }
  function hidden(a,b,c,pad=0) {
    if(Math.min(a.d,b.d,c.d)-pad<54)return false;
    for(const s of screens)if(!s.behind(a,b,c,pad))return false;
    return true;
  }
  return {add,vertices,point,hidden};
}
