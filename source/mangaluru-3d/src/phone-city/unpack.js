// The bake writes one byte plane at a time, low bytes first. Work in a
// worker and transfer the final typed arrays to WebGL without a copy.
import { read } from './format.js';

// Most leaves and small repeated details have one uniform scale. The
// baker tries a rotation and size, then checks the restored matrix against
// every box that uses it. Shears and non-uniform scales keep the old format.
export function compose(a,j,x,y,z,w,s){
  const k=2*s/(x*x+y*y+z*z+w*w);
  a[j]=s-k*(y*y+z*z); a[j+1]=k*(x*y+z*w); a[j+2]=k*(x*z-y*w);
  a[j+4]=k*(x*y-z*w); a[j+5]=s-k*(x*x+z*z); a[j+6]=k*(y*z+x*w);
  a[j+8]=k*(x*z+y*w); a[j+9]=k*(y*z-x*w); a[j+10]=s-k*(x*x+y*y);
}

export function unpack(buffer){
  const piece=read(buffer),{data,get}=piece;
  for(const [ref,stride] of data.planes||[]){
    const a=get(ref),n=a.length/stride,step=a.BYTES_PER_ELEMENT;
    const bytes=new Uint8Array(a.buffer,a.byteOffset,a.byteLength).slice();
    for(let k=0;k<stride;k++){
      let prev=0;
      for(let j=0,i=k;j<n;j++,i+=stride){
        let v=bytes[k*n+j] | bytes[(stride+k)*n+j]<<8;
        if(step===4)v|=bytes[(2*stride+k)*n+j]<<16 | bytes[(3*stride+k)*n+j]<<24;
        prev+=(v>>>1)^-(v&1);
        a[i]=prev;
      }
    }
  }
  for(const [ref,at,scale] of data.rotations||[]){
    const a=get(ref),n=a.length/16,bytes=new Uint8Array(buffer,a.byteOffset,25*n).slice();
    const v=new Float64Array(11);
    for(let i=0;i<n;i++){
      for(let k=0;k<11;k++){
        const j=k*n+i;
        v[k]=at[k]+scale[k]*(bytes[j]|bytes[j+11*n]<<8|(k>=8?bytes[j+14*n]<<16:0));
      }
      const j=i*16;
      compose(a,j,v[0],v[1],v[2],v[3],v[4]);
      a[j+3]=v[5];a[j+7]=v[6];a[j+11]=v[7];
      a[j+12]=v[8];a[j+13]=v[9];a[j+14]=v[10];a[j+15]=1;
    }
  }
  for(const [ref,at,scale] of data.transforms||[]){
    const a=get(ref),count=a.length/16;
    const values=new Uint8Array(a.buffer,a.byteOffset,count*33).slice();
    for(let j=0;j<count;j++){
      for(let k=0;k<15;k++){
        const i=k*count+j;
        const value=values[i] | values[i+15*count]<<8 | (k>=12?values[i+18*count]<<16:0);
        a[j*16+k]=at[k]+value*scale[k];
      }
      a[j*16+15]=1;
    }
  }
  return piece;
}
