// Check large blades without a browser. In a viewer at (0,0) an accidental
// second translation of the reverse face looks exactly like the right one.
import assert from 'node:assert/strict';
import { Kit } from '../src/kit.js';
import { LEAN, RICH } from '../src/lean.js';
import { treeBed } from '../src/flora/tree.js';
import { palmBed } from '../src/flora/palm.js';
import { getSeed } from '../src/surfaces.js';

const e = -449.4, n = -1358.1, y = 3.2;
function blades(name, H, W) {
  const kit = new Kit({}), seed = getSeed(), lean = [.16, -.22];
  if (name === 'fan') palmBed(kit).add(name, e, y, n, H, { L: W, lean });
  else treeBed(kit).add(name, e, y, n, H, { W, lean });
  assert.equal(getSeed(), seed, name + ' moved the next plant');
  const [front, back] = kit.bins.paint.slice(-2);
  assert.deepEqual(front.attributes.position.array, back.attributes.position.array);
  assert.deepEqual(front.index.array, back.index.array.slice().reverse());
  for (const g of kit.bins.paint) {
    for (const a of Object.values(g.attributes)) assert(a.array.every(Number.isFinite), name);
    g.computeBoundingBox();
    const { min, max } = g.boundingBox;
    assert(min.x > e-W*1.5 && max.x < e+W*1.5 && min.z > -n-W*1.5 && max.z < -n+W*1.5, name);
    assert(min.y >= y-.3 && max.y < y+H+(name === 'fan' ? W+.5 : .4), name);
  }
  assert(front.boundingBox.max.y > y+H-.4, name);
  assert(front.boundingBox.max.x-front.boundingBox.min.x > W, name);
  return front.attributes.position.array;
}
for (const [kind, H, W] of [['papaya', 5.28, 1.13], ['banana', 4.52, 2.4], ['plume', 4.56, 1.63], ['fan', 18, 2.5]]) {
  const count = [];
  for (const level of ['full', 'normal', 'phone']) {
    RICH.on = level === 'full'; LEAN.on = level === 'phone';
    const a = blades(kind, H, W);
    assert.deepEqual(a, blades(kind, H, W), kind + ' changed on the second draw');
    count.push(a.length);
  }
  assert(count[2] < count[0], kind);
  console.log(kind, 'ok');
}
