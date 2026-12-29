// A computer opens on the ready-made street (src/phone-city), which is there in about a second. The full city (src/main.js) is built behind it,
// a few milliseconds in every picture, and takes over at the place where the player has got to by then.
// index.html decides who gets this. window.__behind is what src/main.js reads: without it, it starts by itself as ever.
const root = document.documentElement;

/** first: what src/phone-city/start.js hands over: {play, view, ui, canvas, idle(), stop(), stats}. wish: things asked for before they were there. */
export async function behind(first) {
  const { play, view, canvas, stats } = first;
  // Two drawings, one over the other. The full city looks for #view.
  const under = canvas.cloneNode(false); canvas.id = 'first-view'; canvas.before(under); root.classList.add('behind');
  // Keys belong to the street one sees. These listeners come after its own and before those of the full city, which then never hear of them.
  const held = new Map(), over = new AbortController(), how = { signal: over.signal };
  addEventListener('keydown', (ev) => { held.set(ev.code, ev.key); ev.stopImmediatePropagation(); }, how);
  addEventListener('keyup', (ev) => { held.delete(ev.code); ev.stopImmediatePropagation(); }, how);
  addEventListener('blur', () => held.clear(), how);
  // How long a picture takes on this screen: 16.7 ms, or 8.3 ms on a fast one. The city gets a part of that, less while somebody drives.
  let frame = 16.7, was = 0, begun = 0; const beat = (ms) => { if (over.signal.aborted) return; const d = ms - was; was = ms; if (d > 4 && d < 60) frame += (Math.max(8, Math.min(34, d)) - frame) * 0.05; requestAnimationFrame(beat); }; requestAnimationFrame(beat);
  const pipe = new MessageChannel(), queue = []; pipe.port1.onmessage = () => queue.shift()?.();
  const B = window.__behind = {
    stats: { from: Math.round(performance.now()) }, held, wish: {}, stands: 0,
    pose: () => ({ ...play.me, kind: play.kind, looking: !!play.looking, view: view.mode, heading: view.heading ?? play.me.h }),
    idle: () => first.idle(), canvas,
    /** Milliseconds of work for one picture. */
    get part() { return document.hidden ? 90 : frame * (Math.abs(play.me.v) > 1 ? 0.42 : 0.62); },
    /** Has this picture given enough? */ full: () => performance.now() - begun > B.part,
    /** Wait until the next picture has been drawn. A hidden page gets no pictures. */
    turn: () => new Promise((ok) => { let gone = false; const go = () => { if (gone) return; gone = true; queue.push(() => { begun = performance.now(); ok(); }); pipe.port2.postMessage(0); }; requestAnimationFrame(go); setTimeout(go, 120); }),
    /** The full city has drawn the same place: the street fades and goes for good. */
    done() {
      over.abort(); first.freeze(); B.stats.swap = Math.round(performance.now()); root.classList.remove('behind', 'city');
      canvas.style.cssText = 'transition:opacity .45s ease;opacity:0;pointer-events:none'; setTimeout(() => { first.stop(); canvas.remove(); }, 700);
    },
    /** It could not be built: the street stays as it is. */
    fail(error) { console.error(error); over.abort(); B.failed = true; under.remove(); canvas.id = 'view'; root.classList.remove('behind'); },
  };
  document.head.append(document.querySelector('#city-fonts').content);
  await B.turn(); const { lettering } = await import('./lettering.js'); await lettering();
  /* what the places are made of is read first, in portions of its own */ stats.behind = B.stats; try { for (const part of [() => import('./places/index.js'), () => import('./route/roads.js'), () => import('./traffic.js'), () => import('./route/build.js'), () => import('./main.js')]) { await B.turn(); await part(); } } catch (error) { B.fail(error); }
}
