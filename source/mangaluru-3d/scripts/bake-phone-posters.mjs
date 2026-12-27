// One group per Chrome session. Render from existing files, one view at a time.
import { readFileSync, statfsSync, writeFileSync, renameSync } from 'node:fs';
import { createServer } from 'node:http';
import { hidden, root } from './hidden.mjs';

const dir=root+'film-out/phone-city/',tmp=root+'film-out/tmp/';
const {views,places,files}=JSON.parse(readFileSync(dir+'city.json'));
const ids=[...Object.keys(views),'default'];
const group=+process.argv[2],list=ids.slice(group*4,group*4+4);
if(!Number.isInteger(group)||group<0||!list.length)throw Error('Supply a group number from 0 to '+Math.floor((ids.length-1)/4));
function disk(min){
  const {bavail,bsize}=statfsSync('/');
  if(bavail*bsize<=min*1024**3)throw Error('Need more than '+min+' GiB free on the system disk');
}
function pieces(e,n,h){
  const keys=['day','surfaces','route','extensions','far-town'];
  for(const [name,x,y,r,type] of places){
    const dx=x-e,dy=y-n;
    const d=Math.hypot(Math.max(0,Math.abs(dx)-r),Math.max(0,Math.abs(dy)-r));
    if(d>185||d>12&&dx*Math.sin(h)+dy*Math.cos(h)<-r*1.42)continue;
    const key=type==='far'||d>90&&type!=='floor'?'far-'+name:name;
    if(files[key])keys.push(key);
    if(files['rest-'+key])keys.push('rest-'+key);
  }
  return [...new Set(keys)];
}
process.env.TMPDIR=tmp;
process.env.FLAGS=(process.env.FLAGS||'--use-angle=metal')+' --disable-gpu-shader-disk-cache';
disk(3);
const server=createServer((req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');
  const key=req.url.slice(1,-4);
  if(!req.url.endsWith('.pcz')||!Object.hasOwn(files,key)){res.writeHead(404);res.end();return;}
  res.end(readFileSync(dir+key+'.pcz'));
});
let browser;
try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port+'/';
  browser=await hidden({input:root+'scripts/phone-posters.html',ready:'!!window.picture'});
  await browser.cmd('Emulation.setDeviceMetricsOverride',{width:392,height:665,mobile:false,deviceScaleFactor:1});
  await browser.open('scripts/phone-posters.html');
  for(const id of list){
    disk(2);
    const [e,n,h]=views[id==='default'?'entrance':id];
    const args=[base,{e,n,h},pieces(e,n,h)];
    const bytes=Buffer.from(await browser.js('picture(...'+JSON.stringify(args)+')'),'base64');
    disk(2);
    if(bytes.length<3000||bytes.length>45000||bytes.toString('ascii',8,12)!=='WEBP')throw Error('Bad picture '+id);
    const name='view-'+id+'.webp';
    writeFileSync(tmp+name,bytes);renameSync(tmp+name,dir+name);
    console.log(id,bytes.length);
  }
}finally{
  await browser?.end();server.close();
}
