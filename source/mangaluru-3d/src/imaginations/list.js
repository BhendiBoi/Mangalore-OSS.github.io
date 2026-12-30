// What can be imagined on top of the real city. One entry, one tile: add a line here and a picture in art.js.
//   size    'big' two by two, 'tall' one by two, 'wide' two by one, nothing: one by one
//   parts   the ways it can be, [value, words]; the first is what a press on the tile gives
//   far     needs the whole main road: not on a phone, which has a shorter stretch (for a part: a third value, true)
//   soon    not built yet, with idea: the public page where it is talked about
//   get(v)  the part that is on now, or null; set(part) what changes. v is the state {tram, cycle, foot, metro}
export const GROUPS = [['move', 'Getting around'], ['street', 'Streets'], ['nature', 'Nature'], ['feast', 'Festivals']];
export const IMAGINATIONS = [
  { id: 'tram', name: 'Tram', group: 'move', size: 'big', parts: [['one', 'One line'], ['two', 'Two lines'], ['reserved', 'Own lane'], ['long', 'State Bank to KSRTC', true]], get: (v) => (v.tram === 'none' ? null : v.tram), set: (p) => ({ tram: p || 'none' }) },
  { id: 'metro', name: 'Metro', group: 'move', size: 'tall', far: true, parts: [['up', 'On pillars'], ['down', 'Under the street']], get: (v) => (!v.metro || v.metro === 'none' ? null : v.metro), set: (p) => ({ metro: p || 'none' }), eyes: true },
  { id: 'water', name: 'Water metro', group: 'move', size: 'big', get: (v) => (v.water ? 'on' : null), set: (p) => ({ water: !!p }) }, // opens a small world of its own: src/imaginations/water
  { id: 'cycle', name: 'Cycle lanes', group: 'street', get: (v) => (v.cycle ? 'on' : null), set: (p) => ({ cycle: !!p }) },
  { id: 'foot', name: 'Wider footpaths', group: 'street', get: (v) => (v.foot ? 'on' : null), set: (p) => ({ foot: !!p }) },
  // Ideas nobody has built yet: drawn in outline only, and a press switches nothing on. When one is there, take `soon` and `idea` away and give it get and set.
  { id: 'kambla', name: 'Kambla at Kadri', group: 'feast', size: 'wide', soon: true, idea: 'https://github.com/Mangalore-OSS/Mangalore-OSS.github.io/issues/66#issuecomment-8126715832' },
  { id: 'dasara', name: 'Dasara lights', group: 'feast', soon: true, idea: 'https://github.com/Mangalore-OSS/Mangalore-OSS.github.io/issues/42' },
  { id: 'birds', name: 'Birds by the hour', group: 'nature', soon: true, idea: 'https://github.com/Mangalore-OSS/Mangalore-OSS.github.io/issues/66#issuecomment-8125960197' },
];
