// Prepare the memory near the field, once per page load.
import { MEMORIES } from '../content/index.js';
import { at } from './field.js';

export const MEMORY = MEMORIES.find((m) => m.id === 'play-kadri-kambala');
const [E, N] = at(57, -1);
export const metresAway = (e, n) => Math.hypot(e - E, n - N);
export function kambalaGate({ open }) {
  let memory = null, loading = false;
  return {
    get memory() { return memory; },
    get holds() { return !!memory?.holds; },
    wall(e, n) { return memory && memory.state !== 'done' ? memory.wall(e, n) : 0; },
    update(dt, me) {
      if (memory) {
        if (memory.state !== 'done') memory.update(dt);
        return;
      }
      if (loading || !me || metresAway(me.e, me.n) >= MEMORY.prepare_within_m) return;
      loading = true;
      open().then(m => { memory = m; }, e => console.warn('kambala', e));
    },
  };
}
