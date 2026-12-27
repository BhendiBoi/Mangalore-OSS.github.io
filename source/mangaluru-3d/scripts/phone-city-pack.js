// Offline only. Pack the finished draw range, including the phone's cut of
// the leaves and thin parts. Keep repeated shapes and their poses separate.
import * as T from 'three';
import { writer } from '../src/phone-city/format.js';
import { canvas } from '../src/textures.js';
import { look } from './phone-looks.js';

const byte = f => Math.round(Math.min(1, Math.max(0, f)) * 255);
const srgb = x => byte(x<=.0031308 ? 12.92*x : 1.055*Math.pow(x,1/2.4)-.055);
const linear = Array.from({length:256}, (_,i) => new T.Color().setRGB(i/255,0,0,T.SRGBColorSpace).r);
export function sheet(size) {
  const images = new Map(), pages = [];
  function add(image, scale = 1) {
    if (images.has(image)) return images.get(image);
    const k = Math.min(scale, (size-4)/image.width, (size-4)/image.height);
    const w = Math.max(1, Math.round(image.width*k)), h = Math.max(1, Math.round(image.height*k));
    let p = pages.at(-1);
    if (p && p.x+w+2>size) { p.x=2; p.y+=p.row+4; p.row=0; }
    if (!p || p.y+h+2>size) {
      p={x:2,y:2,row:0,c:canvas(size)};
      pages.push(p);
    }
    const ctx=p.c.getContext('2d');
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,p.x,p.y,w,h);
    const box=[pages.length-1, (p.x+.5)/size,(p.y+.5)/size,(w-1)/size,(h-1)/size];
    p.x+=w+4; p.row=Math.max(p.row,h); images.set(image,box);
    return box;
  }
  function fit(){
    if(pages.length<=2)return;
    const list=[...images].sort((a,b)=>b[1][4]-a[1][4]);
    for(let k=1;k>.2;k*=.9){
      const other=sheet(size);
      const boxes=list.map(([img,b])=>other.add(img,k*(b[3]*size+1)/img.width));
      if(other.pages.length>2)continue;
      list.forEach(([,b],i)=>b.splice(0,b.length,...boxes[i]));
      pages.splice(0,pages.length,...other.pages);
      return;
    }
  }
  return {add,pages,fit};
}

// Apply the vehicle paint mask here. Body and window draws share the alpha channel.
const paints = new WeakMap();
function painted(mat) {
  if (!mat.roughnessMap || !mat.metalnessMap) return mat.map.image;
  if (paints.has(mat)) return paints.get(mat);
  const image=mat.map.image, {width:w,height:h}=image, c=canvas(w,h), ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(mat.roughnessMap.image,0,0,w,h);
  const mask=ctx.getImageData(0,0,w,h).data, tint=mat.color.toArray();
  ctx.clearRect(0,0,w,h); ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,w,h), d=pixels.data;
  for(let i=0;i<d.length;i+=4) {
    const a=T.MathUtils.smoothstep(mask[i]/255,0,.4);
    // Lacquer has a full alpha. Rubber, cloth and plastic keep .82, still
    // well above the cut at .75, so the phone knows what may shine.
    if(d[i+3]===255)d[i+3]=209+Math.round(46*a);
    if(!mask[i])continue;
    for(let k=0;k<3;k++) d[i+k]=srgb(linear[d[i+k]]*(1-a+a*tint[k]));
  }
  ctx.putImageData(pixels,0,0); paints.set(mat,c); return c;
}

// The junction has hundreds of small sets of leaves. Draw identical
// leaves in the same 32 m cell together, retaining every matrix and tint.
// The compressor recomputes a conservative box around each combined set.
export function groupLeaves(groups,put){
  const cells=new Map(),out=[];
  for(const g of groups){
    if(!g.leaf||!g.instances){out.push(g);continue;}
    const {instances,...shape}=g;
    const key=JSON.stringify(shape)+':'+Math.floor(instances[12]/32)+':'+Math.floor(instances[14]/32);
    let cell=cells.get(key);
    if(!cell){
      cell={shape,arrays:[],length:0};
      cells.set(key,cell);out.push(shape);
    }
    cell.arrays.push(instances);
    cell.length+=instances.length;
  }
  for(const {arrays,length,shape} of cells.values()){
    const copies=new Float32Array(length);
    let start=0;
    for(const a of arrays){copies.set(a,start);start+=a.length;}
    shape.instances=put(copies);
  }
  return out;
}

export function piece(shared, size=2048, within=.002, batch=false) {
  const local=sheet(size), {put,finish}=writer(), groups=[];
  let error=0, triangles=0;
  function mesh(m,{actor, poses, wheel, driver, picture, decal, repeat=false, ground=false, zebras}={}) {
    const g=m.geometry, mat=m.material, {position:P,normal:N,color:C,uv:U}=g.attributes;
    const start=g.drawRange.start, length=Math.min(g.drawRange.count,(g.index||P).count-start);
    if (!length || !m.visible || m.isInstancedMesh && !m.count) return;
    if (m.isInstancedMesh) {
      poses=[];
      for(let i=0;i<m.count;i++) {
        const transform=new T.Matrix4(), tint=new T.Color();
        m.getMatrixAt(i,transform); if(m.instanceColor)m.getColorAt(i,tint);
        poses.push({m:transform.premultiply(m.matrixWorld),c:tint});
      }
    }
    const matrix=poses?new T.Matrix4():m.matrixWorld;
    const normal=new T.Matrix3().getNormalMatrix(matrix);
    const map=mat.map, vehicle=!!mat.metalnessMap && !!map;
    if(!picture && map?.image?.width>1 && U) {
      const foliage=mat.userData.foliage;
      // Parked vehicles occupy a small part of the frame. Preserve the
      // full lettering budget for street signs and the player's own auto.
      const pixels=vehicle&&(poses||actor)?65536:260000;
      const scale=foliage ? .35 : Math.min(1,Math.sqrt(pixels/(map.image.width*map.image.height)));
      picture=(foliage?shared:local).add(painted(mat),scale);
      if(foliage) picture=[-1-picture[0],...picture.slice(1)];
      repeat=map.wrapS===T.RepeatWrapping && !foliage;
    }
    const tint=vehicle?new T.Color():mat.color||new T.Color();
    const facade=mat.userData.key==='facade',card=mat.userData.key==='cardtree';
    const mode=ground?'ground':facade?'facade':mat.userData.key==='vglass'?'window':vehicle?'body':mat.transparent?'blend':mat.alphaTest?'cut':'solid';
    const old=[], index=[], remap=new Int32Array(P.count).fill(-1);
    for(let t=start;t<start+length;t++) {
      const i=g.index?g.index.getX(t):t;
      if(remap[i]===-1) { remap[i]=old.length; old.push(i); }
      index.push(remap[i]);
    }
    const count=old.length, box=new T.Box3(), v=new T.Vector3(), color=new T.Color();
    const xyz=new Float32Array(count*3), p=new Int16Array(count*3), n=new Int8Array(count*3), c=new Uint8Array(count*3);
    const uv=picture||facade?new Int16Array(count*2):null, tag=facade?new Uint8Array(count*2):null, coords=new Float32Array(count*2);
    let extent=1;
    old.forEach((i,j)=>{
      v.fromBufferAttribute(P,i).applyMatrix4(matrix); v.toArray(xyz,j*3); box.expandByPoint(v.fromArray(xyz,j*3));
      if(N) {
        v.fromBufferAttribute(N,i).applyNormalMatrix(normal);
        n.set([Math.round(v.x*127),Math.round(v.y*127),Math.round(v.z*127)],j*3);
      }
      color.copy(tint);
      if(C && mat.vertexColors) color.multiply(new T.Color().fromBufferAttribute(C,i));
      color.convertLinearToSRGB();
      c.set([byte(color.r),byte(color.g),byte(color.b)],j*3);
      // The people shader stores sRGB clothing and skin in ca, with
      // material flags in its fourth byte. Keep the three colour bytes.
      if(g.attributes.ca){
        const dye=g.attributes.ca.array;
        c.set(dye.subarray(4*i,4*i+3),3*j);
      }
      if(ground){
        const {way,edg}=g.attributes;
        c.set([byte(way.getZ(i)),byte(way.getW(i)/2),byte(.5+edg.getX(i)/40)],3*j);
      }
      if(tag)tag.set([byte(g.attributes.tag.getX(i)),byte(g.attributes.tag.getY(i))],2*j);
      if(uv) {
        const a=U.getX(i)*(map?.repeat.x??1), b=U.getY(i)*(map?.repeat.y??1);
        coords[2*j]=a; coords[2*j+1]=b; extent=Math.max(extent,Math.abs(a),Math.abs(b));
      }
    });
    const origin=box.getCenter(v).toArray(), scale=box.getSize(v).toArray().map(x=>(x||1)/65534);
    let worst=0;
    for(let i=0;i<count;i++) {
      let d=0;
      for(let k=0;k<3;k++) {
        const j=i*3+k, x=xyz[j]-origin[k];
        p[j]=Math.round(x/scale[k]); d+=(p[j]*scale[k]-x)**2;
      }
      worst=Math.max(worst,Math.sqrt(d));
    }
    if(worst>within && index.length>3){
      // Some cable runs reach well outside their square. Split only
      // between whole triangles and quantise each side in its own box.
      const k=scale.indexOf(Math.max(...scale)), halves=[[],[]];
      for(let j=0;j<index.length;j+=3){
        const centre=(xyz[index[j]*3+k]+xyz[index[j+1]*3+k]+xyz[index[j+2]*3+k])/3;
        halves[+(centre>origin[k])].push(old[index[j]],old[index[j+1]],old[index[j+2]]);
      }
      if(halves.every(h=>h.length)){
        for(const half of halves){
          const geometry=new T.BufferGeometry();
          geometry.attributes=g.attributes;geometry.setIndex(half);
          mesh({geometry,material:mat,visible:true,matrixWorld:matrix,castShadow:m.castShadow},
            {actor,poses,wheel,driver,picture,decal,repeat,ground,zebras});
        }
        return;
      }
    }
    if(worst>within)throw Error('Local error '+worst+' for '+m.userData?.mat+' '+count+' vertices, centre '+origin+', step '+scale);
    error=Math.max(error,worst);
    if(uv) for(let j=0;j<uv.length;j++)uv[j]=Math.round(32767*coords[j]/extent);
    const instances=poses && new Float32Array(poses.length*16);
    poses?.forEach(({m,c},i)=>{
      m.toArray(instances,i*16);
      // The unused bottom row holds the per-copy linear tint.
      const a=c?.toArray()||[1,1,1];
      for(let k=0;k<3;k++)instances[16*i+3+4*k]=a[k];
    });
    triangles+=index.length/3*(poses?.length??1);
    groups.push({actor,origin,scale,mode,picture,decal,tile:ground||undefined,repeat,extent,opacity:mat.opacity,cast:m.castShadow,side:mat.side,wheel,driver,
      look:look(mat),leaf:!!mat.userData.foliage||undefined,turn:card||undefined,glow:mat.userData.key==='ring'?mat.emissiveIntensity:undefined,zebras,tag:tag?put(tag):undefined,
      p:put(p),n:put(n),c:put(c),uv:uv&&put(uv),instances:instances&&(batch&&mat.userData.foliage?instances:put(instances)),
      i:put(count<65536?Uint16Array.from(index):Uint32Array.from(index))});
  }
  async function save(extra={},atlas=local) {
    if(atlas===local)atlas.fit();
    if(atlas===local && atlas.pages.length>2)throw Error('More than two local sheets');
    const images=[];
    for(const {c} of atlas.pages) {
      const sample=canvas(16);
      const x=sample.getContext('2d');
      x.drawImage(c,0,0,16,16);
      if(!x.getImageData(0,0,16,16).data.some(v=>v>0))throw Error('Blank phone city texture');
      const blob=await new Promise(resolve=>c.toBlob(resolve,'image/webp',.76));
      if(!blob || blob.type!=='image/webp') throw Error('WebP required');
      images.push(put(new Uint8Array(await blob.arrayBuffer())));
    }
    if(error>within) throw Error('Position error '+error+' m');
    if(extra.sky)images.push(extra.sky);
    return finish({groups:batch?groupLeaves(groups,put):groups,images,triangles,error,...extra});
  }
  return {mesh,local,put,save};
}
