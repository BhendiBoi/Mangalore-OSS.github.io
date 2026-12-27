// Lossless difference coding for packed geometry. Preserve the byte offsets
// so the worker can restore the same views in place before transfer.
import { read } from '../src/phone-city/format.js';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { unpack, compose } from '../src/phone-city/unpack.js';
import assert from 'node:assert/strict';

export function compress(bytes){
  const {data,get}=read(bytes.buffer);
  const planes=[],rotations=[],transforms=[],seen=new Set(),poses=new Map();
  const old=bytes.slice();
  function delta(ref,stride){
    if(!ref||seen.has(ref[1]))return;
    seen.add(ref[1]);
    const a=get(ref),n=a.length/stride,step=a.BYTES_PER_ELEMENT;
    const out=new Uint8Array(a.byteLength);
    for(let i=0;i<a.length;i++){
      const diff=a[i]-(i<stride?0:a[i-stride]),d=step===2?(diff<<16)>>16:diff,v=(d<<1)^(d>>31);
      for(let j=0;j<step;j++)out[(j*stride+i%stride)*n+Math.floor(i/stride)]=v>>>(8*j);
    }
    new Uint8Array(bytes.buffer,a.byteOffset,a.byteLength).set(out);
    planes.push([ref,stride]);
  }
  for(const lane of data.lanes||[])delta(lane.points,2);
  for(const g of data.groups){
    delta(g.i,1);delta(g.p,3);delta(g.uv,2);
    if(!g.instances)continue;
    const id=g.instances[1];
    if(!poses.has(id))poses.set(id,[]);
    poses.get(id).push(g);
  }
  // Many thousands of leaves use the same local geometry. Store the
  // matrices by column, keeping the full floats if the error bound fails.
  let worst=data.error;
  posesLoop: for(const list of poses.values()){
    const ref=list[0].instances,a=get(ref),count=a.length/16;
    // A single repeated mesh can stand anywhere in the square. Bound
    // all copies together so the phone can skip the ones behind its camera.
    for(const g of list){
      if(g.turn)continue;
      const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
      for(let j=0;j<a.length;j+=16)for(let k=0;k<3;k++){
        let at=a[j+12+k],r=.003;
        for(let l=0;l<3;l++){
          const v=a[j+4*l+k];
          at+=v*g.origin[l];r+=Math.abs(v)*g.scale[l]*32767;
        }
        min[k]=Math.min(min[k],at-r);max[k]=Math.max(max[k],at+r);
      }
      g.bounds=[...min.map(Math.floor),...max.map(Math.ceil)];
    }
    if(count<32)continue;
    const extent=[0,1,2].map(k=>Math.max(...list.map(g=>Math.abs(g.origin[k])+g.scale[k]*32767)));
    const lo=Array(15).fill(Infinity),hi=Array(15).fill(-Infinity);
    for(let i=0;i<a.length;i+=16)for(let k=0;k<15;k++){
      lo[k]=Math.min(lo[k],a[i+k]);
      hi[k]=Math.max(hi[k],a[i+k]);
    }
    // Local geometry is already quantised. Use its own half-step bound,
    // not the unrelated, much larger box enclosing a whole street.
    let radius=0;
    for(let i=0;i<count;i++){
      const j=i*16;
      const col=k=>Math.hypot(a[j+k],a[j+k+1],a[j+k+2]);
      for(const g of list)radius=Math.max(radius,(col(0)*g.scale[0]+col(4)*g.scale[1]+col(8)*g.scale[2])*.5);
    }
    if(count>=100){
      const m=new Matrix4(),q=new Quaternion(),p=new Vector3(),s=new Vector3();
      const raw=new Float64Array(count*11),min=Array(11).fill(Infinity),max=Array(11).fill(-Infinity);
      for(let i=0;i<count;i++){
        const j=i*16;
        m.fromArray(a,j).decompose(p,q,s);
        raw.set([q.x,q.y,q.z,q.w,s.x,a[j+3],a[j+7],a[j+11],p.x,p.y,p.z],i*11);
        for(let k=0;k<11;k++){
          min[k]=Math.min(min[k],raw[i*11+k]); max[k]=Math.max(max[k],raw[i*11+k]);
        }
      }
      const test=new Float32Array(16),v=new Float64Array(11);
      for(const bits of [10,12,14,16]){
        const steps=min.map((x,k)=>(max[k]-x)/(2**(k>=8?18:k>=5?16:bits)-1));
        const bytes=new Uint8Array(a.byteLength);
        let bound=0;
        for(let i=0;i<count;i++){
          for(let k=0;k<11;k++){
            const x=steps[k]?Math.round((raw[i*11+k]-min[k])/steps[k]):0,j=k*count+i;
            bytes[j]=x;bytes[j+11*count]=x>>>8;if(k>=8)bytes[j+14*count]=x>>>16;
            v[k]=min[k]+steps[k]*x;
          }
          compose(test,0,v[0],v[1],v[2],v[3],v[4]);
          test.set(v.subarray(8),12);
          const diff=k=>Math.abs(a[16*i+k]-test[k]);
          const error=k=>diff(12+k)+extent[0]*diff(k)+extent[1]*diff(k+4)+extent[2]*diff(k+8);
          bound=Math.max(bound,radius+Math.hypot(error(0),error(1),error(2)));
          if(!(bound<=.002))break;
        }
        if(!(bound<=.002))continue;
        worst=Math.max(worst,bound);
        rotations.push([ref,min,steps]);
        new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(bytes);
        continue posesLoop;
      }
    }
    // Give translations extra precision. Use fewer bits for rotation
    // only when the entire transformed box still fits within 2 mm.
    for(const bits of [11,12,13,14,16]){
      const scale=lo.map((x,k)=>(hi[k]-x)/(2**(k>=12?18:k%4===3?16:bits)-1));
      const values=new Uint32Array(15*count);
      let max=0;
      for(let i=0;i<count;i++){
        for(let k=0;k<15;k++)if(scale[k])values[k*count+i]=Math.round((a[i*16+k]-lo[k])/scale[k]);
        const diff=k=>Math.abs(a[i*16+k]-Math.fround(lo[k]+values[k*count+i]*scale[k]));
        const bound=k=>diff(12+k)+extent[0]*diff(k)+extent[1]*diff(k+4)+extent[2]*diff(k+8);
        max=Math.max(max,Math.hypot(bound(0),bound(1),bound(2)));
        if(max+radius>.002)break;
      }
      if(max+radius>.002)continue;
      worst=Math.max(worst,max+radius);
      transforms.push([ref,lo,scale]);
      a.fill(0);
      const packed=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
      for(let i=0;i<values.length;i++){
        packed[i]=values[i];
        packed[i+15*count]=values[i]>>>8;
        if(i>=12*count)packed[i+18*count]=values[i]>>>16;
      }
      break;
    }
  }
  const header=new TextEncoder().encode(JSON.stringify({...data,error:worst,planes,transforms,rotations}));
  const result=new Uint8Array(4+Math.ceil(header.length/4)*4+data.size);
  new DataView(result.buffer).setUint32(0,header.length,true);
  result.set(header,4);result.set(bytes.subarray(bytes.length-data.size),result.length-data.size);
  const original=read(old.buffer),check=unpack(result.slice().buffer);
  for(const [r] of planes)assert.deepEqual(check.get(r),original.get(r));
  return result;
}
