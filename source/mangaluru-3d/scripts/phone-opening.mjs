// Separate the first view from the sides and rear without re-quantising.
// Each triangle or instance occurs once. Both parts sample the same sheets.
import { read, writer } from '../src/phone-city/format.js';
export function split(bytes,spawn,sight) {
  const {data,get}=read(bytes.buffer);
  sight.add({data,get});
  const front=writer(),rest=writer(), a=[],b=[];
  const {e,n,h}=spawn, x=Math.sin(h), y=Math.cos(h);
  // A generous margin around the portrait camera for steering and shadows.
  function outside(E,Z,pad=0) {
    const de=E-e,dn=-Z-n,d=de*x+dn*y,side=de*y-dn*x;
    const r=8+pad+.36*d;
    return (d < -10-pad ? 1:0) | (side > r ? 2:0) | (side < -r ? 4:0);
  }
  function copy(w,list,g,poses) {
    const o={...g};
    for(const k of ['p','n','c','uv','i'])if(g[k])o[k]=w.put(get(g[k]));
    if(poses)o.instances=w.put(new Float32Array(poses));
    list.push(o);
  }
  for(const g of data.groups) {
    if(g.instances) {
      const poses=get(g.instances), early=[],late=[];
      for(let j=0;j<poses.length;j+=16){
        const pos=sight.point(poses[j+12],poses[j+13],poses[j+14]);
        const pad=g.mode==='cut'?3:7;
        const list=outside(poses[j+12],poses[j+14],pad)||sight.hidden(pos,pos,pos,pad)?late:early;
        list.push(...poses.subarray(j,j+16));
      }
      if(early.length)copy(front,a,g,early);
      if(late.length)copy(rest,b,g,late);
      continue;
    }
    const p=get(g.p),idx=get(g.i), flags=new Uint8Array(p.length/3);
    const early=[],late=[], v=sight.vertices(g,p);
    for(let i=0;i<flags.length;i++)flags[i]=outside(g.origin[0]+p[3*i]*g.scale[0],g.origin[2]+p[3*i+2]*g.scale[2]);
    for(let i=0;i<idx.length;i+=3) {
      const j=idx[i],k=idx[i+1],l=idx[i+2];
      ((flags[j]&flags[k]&flags[l])||sight.hidden(v[j],v[k],v[l])?late:early).push(j,k,l);
    }
    function sub(w,list,indices){
      if(!indices.length)return;
      if(indices.length===idx.length)return copy(w,list,g);
      const old=[], ids=new Int32Array(flags.length).fill(-1);
      const remapped=indices.map(i=>{
        if(ids[i]===-1){ids[i]=old.length;old.push(i);}
        return ids[i];
      });
      const o={...g,i:w.put(old.length<65536?Uint16Array.from(remapped):Uint32Array.from(remapped))};
      for(const k of ['p','n','c','uv'])if(g[k]){
        const v=get(g[k]),size=k==='uv'?2:3,out=new v.constructor(size*old.length);
        for(let i=0;i<old.length;i++)for(let j=0;j<size;j++)out[i*size+j]=v[old[i]*size+j];
        o[k]=w.put(out);
      }
      list.push(o);
    }
    sub(front,a,early); sub(rest,b,late);
  }
  const triangles=groups=>groups.reduce((s,g)=>s+g.i[2]/3*(g.instances?g.instances[2]/16:1),0);
  if(triangles(a)+triangles(b)!==data.triangles)throw Error('Incomplete square');
  const images=data.images.map(ref=>front.put(get(ref)));
  return [front.finish({images,groups:a,triangles:triangles(a),error:data.error,vehicles:data.vehicles}),
    rest.finish({images:[],groups:b,triangles:triangles(b),error:data.error})];
}
