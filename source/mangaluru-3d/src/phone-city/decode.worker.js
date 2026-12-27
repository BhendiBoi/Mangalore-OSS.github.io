import { unpack } from './unpack.js';

// Decode and verify the arrays away from touch handling. Transferring the
// restored buffer and bitmaps leaves no second copy in this worker.
self.onmessage=async({data:{id,stream,key}})=>{
  try{
    const buffer=await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const {data,get}=unpack(buffer);
    const bitmaps=await Promise.all(data.images.map(ref=>createImageBitmap(new Blob([get(ref)],{type:'image/webp'}))));
    {
      // A single bitmap upload of a full sheet can stall the driver.
      // Give WebGL plain rows it can accept over several frames.
      const rows=bitmaps.map((bitmap,i)=>{
        const {width,height}=bitmap;
        // Some sheets contain only one row of signs. Keep their original
        // UVs and skip the unused rows. Other pieces may use shared sheets.
        const shared=['extensions','route','surfaces','drive','1_0','2_0'].includes(key);
        let last=shared?height:0;
        for(const g of data.groups)for(const r of [g.picture,g.decal]){
          if(r&&r[0]===i)last=Math.max(last,Math.ceil(height*(r[2]+r[4]))+2);
        }
        const used=Math.min(height,last||height);
        const canvas=new OffscreenCanvas(width,used);
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(bitmap,0,0);
        bitmap.close();
        const pixels=ctx.getImageData(0,0,width,used).data;
        canvas.width=canvas.height=1;
        return {width,height,used,pixels:new Uint8Array(pixels.buffer)};
      });
      self.postMessage({id,buffer,bitmaps:rows},[buffer,...rows.map(r=>r.pixels.buffer)]);
    }
  }catch(error){self.postMessage({id,error:String(error)});}
};
