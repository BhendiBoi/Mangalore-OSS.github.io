import { PRESETS } from '../quality.js';

// Use the lighter drawing settings without switching the world to phone-only streets.
export const drivingDetail = { ...PRESETS.phone, preset: 'custom', base: 'phone', sharp: 0.8, shadow: 0 };

// The normal quality check waits for all streets to finish loading. During a race
// use a short window of visible frames so a slow machine can recover while building.
export function racePace(q) {
  let seconds = 0, frames = 0;
  return (dt, active) => {
    if (!active || q.own || q.base === 'phone' || dt <= 0 || dt > 1) {
      seconds = frames = 0;
      return null;
    }
    seconds += dt;
    frames++;
    if (seconds < 2 || frames < 5) return null;
    const fps = frames / seconds;
    seconds = frames = 0;
    if (fps < 18) return drivingDetail;
    if (fps < 27 && q.base === 'full') return { ...PRESETS.balanced, preset: 'balanced' };
    return null;
  };
}
