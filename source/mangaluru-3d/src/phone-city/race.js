import { Race, clockText } from '../game/race/rules.js';
import { icon } from '../ui/icons.js';
import '../game/race/race.css';

// The guide is sampled every two metres, starting 36 m before the line.
// The opening and the full street use the same origin.
export function phoneRace({play,world,view,screen,refresh,cancel}) {
  const {marks}=world, start=marks[0], finish=marks.at(-1), key='court-phone-auto-1';
  const at=s=>{
    const g=play.route?.guide||world.guide;
    const x=Math.max(0,Math.min(g.length-1,(s-start.s+36)/2)), i=Math.floor(x);
    const a=g[i],b=g[i+1]||a;
    return [a[0]+(b[0]-a[0])*(x-i),a[1]+(b[1]-a[1])*(x-i)];
  };
  const course={start,finish,marks,P:{at}};
  const el=document.createElement('div');
  el.className='race';el.hidden=true;
  el.innerHTML=`<div class="race-top"><p class="race-t" role="timer"></p>
    <p class="race-n"><i aria-hidden="true">${icon('go')}</i><span></span></p></div>
    <p class="race-big" role="status"></p>
    <div class="race-end" hidden><p>City Centre</p><p class="race-r"></p><p class="race-s"></p>
    <div><button aria-label="Try again">${icon('replay')}</button>
    <button aria-label="Leave the race">${icon('close')}</button></div></div>`;
  document.body.append(el);
  const $=s=>el.querySelector(s), big=$('.race-big'), time=$('.race-t'), end=$('.race-end'), top=$('.race-top');
  let best,remaining=0,waiting=false;
  try {
    const b=JSON.parse(localStorage.getItem(key));
    if(b?.time>0&&Array.isArray(b.splits))best=b;
  }catch{/* Storage is optional. */}
  function say(text,style='',seconds=1.2){
    big.textContent=text;big.className='race-big on '+style;remaining=seconds;
  }
  const atHome=()=>['2_0','1_0'].every(k=>view.has(k)||view.has('far-'+k));
  function home(racing,left){
    cancel();play.reset();view.reset();
    play.racing=racing;
    play.race=racing?new Race(course,best):null;
    el.hidden=!racing;top.hidden=false;end.hidden=true;
    el.className='race waiting';
    time.textContent=clockText(0);
    if(racing){
      const r=play.race;
      if(left!==undefined)r.left=left;
      say(String(Math.max(1,Math.min(3,Math.ceil(r.left)))),'',r.left+.1);
      if(!r.left)tick(0);
    }
    // Far from Bunts the streamer has already released the starting tiles.
    waiting=!atHome();
    if(waiting){
      screen.hidden=false;
      screen.querySelector('button').hidden=true;
      screen.querySelector('.pct').hidden=true;
      screen.querySelector('[role=status]').textContent='Returning to Bunts Hostel…';
    }
    refresh();
  }
  function leave(){
    cancel();play.racing=false;play.race=null;el.hidden=true;play.openRoads?.();refresh();
  }
  function back(){
    const r=play.race;
    if(!r){
      cancel();
      if(play.recover()){view.reset();refresh();}
      return;
    }
    if(r.state!=='run')return;
    const s=Math.max(start.s-4,r.s-4),[e,n]=at(s),[x,y]=at(s+2);
    cancel();play.reset();Object.assign(play.me,{e,n,h:Math.atan2(x-e,y-n)});
    view.reset();refresh();say('Back on the road','small');
  }
  end.querySelector('button').onclick=()=>home(true);
  end.querySelector('button:last-child').onclick=leave;
  function tick(dt){
    if(waiting){
      if(!atHome())return;
      waiting=false;screen.hidden=true;refresh();
    }
    const r=play.race;
    if(!r||r.state==='done')return;
    const event=r.update(dt,play.me);
    if(remaining>0&&(remaining-=dt)<=0)big.classList.remove('on');
    if(event==='count')say(String(Math.ceil(r.left)));
    if(event==='go'){el.classList.remove('waiting');say('GO','go',.9);}
    if(event==='mark'){
      const d=r.gap;
      say(d===null?clockText(r.t):(d<0?'−':'+')+Math.abs(d).toFixed(1),'small '+(d===null?'':d<0?'good':'late'),1.8);
    }
    if(event==='finish'){
      cancel();play.me.v=0;top.hidden=true;big.classList.remove('on');end.hidden=false;
      $('.race-r').textContent=clockText(r.t);
      $('.race-s').textContent=r.record?'Your best by auto':'Best '+clockText(best.time);
      if(r.record){
        best={time:r.t,splits:r.splits};
        try { localStorage.setItem(key,JSON.stringify(best)); }catch{/* Keep this session's time. */}
      }
      return;
    }
    const t=clockText(r.t);
    if(t===time.textContent&&!event)return;
    time.textContent=t;
    $('.race-n span').textContent=r.off>14?'Back to the road':r.todo.name+', '+Math.round(r.far/10)*10+' m';
    const [e,n]=at(Math.min(finish.s,r.s+22));
    $('.race-n i').style.transform='rotate('+(Math.atan2(e-play.me.e,n-play.me.n)-play.me.h)+'rad)';
  }
  return {tick,back,begin:left=>home(true,left),toggle:()=>play.racing?leave():home(true),best:()=>best&&clockText(best.time),
    get paused(){return waiting||!!play.race&&play.race.state!=='run';}};
}
