// What stands behind the streets on the old page: the blocks of the town,
// trees, land and skyline of src/far.js, with the phone's own list of them.
import * as T from 'three';
import { PRESETS } from '../src/quality.js';
import { farSteps } from '../src/far.js';
import { readTown } from '../src/ready/streets.js';
import { readHeights } from '../src/ready/heights.js';
import { piece, sheet } from './phone-city-pack.js';

export async function town(load) {
  const scene=new T.Scene();
  for(const _ of farSteps(scene,readTown(await load('town')),readHeights(await load('heights')).far))void _;
  scene.updateMatrixWorld(true);
  // Same distant tree count as quality.apply. Only the distant backdrop
  // has a looser position bound, as its ground spans 1.6 km.
  const file=piece(sheet(2048),2048,.03);
  scene.traverse(m=>{
    if(!m.isMesh)return;
    if(m.name==='fartrees')m.count=Math.round(m.count*PRESETS.phone.distance);
    m.castShadow=false;
    file.mesh(m);
  });
  return file.save();
}
