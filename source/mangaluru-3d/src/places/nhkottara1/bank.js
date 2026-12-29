// Closed vegetation behind the identifiable trees. The depth of each belt is estimated.
// It fills the view only and adds no trees to the survey.
import { PLACES, BUILDINGS } from '../index.js';
import { around } from '../../route/roads.js';
import { inside } from '../kuntikan1/cover.js';
import { getSeed, setSeed } from '../../surfaces.js';

const draw = (P, { e, n, size, seed }) => {
  const previous = getSeed();
  setSeed(seed);
  const c = size, fork = 1.52*c;
  P.tree(e,n,{r:.14*c, fork, leaf:seed%3?'banyan':'fine', size:1.47, density:2.74,
    twigs:1, tone:.64+(seed%13)/54, bark:'#776747', lean:[.31,-.27],
    crown:[[0,4.35,0,3.98,3.64],[-1.85,7,1.3,3.43,3.17],[2,6.6,-.6,3.21,3.63],[.45,8.52,0,3.36,3.1]].map(p=>p.map(x=>x*c))});
  P.shrub(e+.4,n-.23,2.02*c,'vine',32,.68);
  setSeed(previous);
};
draw.kind = 'tree';
export const bank = () => {
  const shrubs = [];
  for(const p of PLACES.filter(q=>q.mine?.survey?.belts))
  for(const [a,b,height=1] of p.mine.survey.belts) {
    const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
    for(let d=1;d<length;d+=5.2) {
      const seed = Math.abs(Math.round(a[0]*171+d*163)), u=d/length;
      const e=a[0]+u*(b[0]-a[0])+1.3*Math.sin(seed), n=a[1]+u*(b[1]-a[1])+Math.cos(seed);
      if(around(e,n)[0]?.gap<3.6) continue;
      if(BUILDINGS.some(h=>Math.abs(h.p[0][0]-e)<75 && inside(h.p,e,n))) continue;
      if(p.trees.some(t=>Math.hypot(t.e-e,t.n-n)<2.4)) continue;
      shrubs.push({e,n,size:height*(.82+(seed%29)/66),seed,draw});
    }
  }
  return shrubs;
};
