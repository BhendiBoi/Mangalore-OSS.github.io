// Which species is a tree? The answer can stand in three places: the property `species`, the words of its note, or the plant it is drawn as. This file reads all three and changes none.
/** Scientific name, everyday name, and the words by which a note names it. */
export const KINDS = [
  ['Cocos nucifera', 'Coconut palm', /coconut/i], ['Areca catechu', 'Areca palm', /\bareca/i], ['Roystonea regia', 'Royal palm', /royal palm/i], ['Dypsis lutescens', 'Golden cane palm', /cane palm/i], ['Cyrtostachys renda', 'Sealing-wax palm', /sealing-wax|lipstick palm/i], ['Hyophorbe lagenicaulis', 'Bottle palm', /bottle palm/i],
  ['Mangifera indica', 'Mango', /\bmangos?\b/i], ['Artocarpus heterophyllus', 'Jackfruit', /jackfruit/i], ['Artocarpus altilis', 'Breadfruit', /breadfruit/i], ['Terminalia catappa', 'Indian almond (badam)', /badam|indian almond/i], ['Samanea saman', 'Rain tree', /rain[- ]trees?/i], ['Monoon longifolium', 'Mast tree', /mast[- ]trees?|false ashoka/i],
  ['Delonix regia', 'Gulmohar', /gulmohar/i], ['Peltophorum pterocarpum', 'Copperpod', /copper ?pod/i], ['Ficus benghalensis', 'Banyan', /banyan/i], ['Ficus religiosa', 'Peepal', /peepal/i], ['Ficus', 'Fig, kind not settled', /(?!)/] /* only by the property: a note says which fig */, ['Tectona grandis', 'Teak', /\bteak/i], ['Azadirachta indica', 'Neem', /\bneem/i], ['Casuarina equisetifolia', 'Casuarina', /casuarina/i], ['Plumeria', 'Frangipani', /frangipani/i],
  ['Musa', 'Banana', /bananas?\b/i], ['Carica papaya', 'Papaya', /papaya/i], ['Bougainvillea', 'Bougainvillea', /bougainvill/i], ['Nerium oleander', 'Oleander', /oleander/i], ['Lagerstroemia speciosa', 'Queen’s crape myrtle', /lagerstroemia|crape myrtle/i], ['Cassia fistula', 'Golden shower', /cassia fistula|golden shower/i],
];
const COMMON = new Map(KINDS.map(([n, c]) => [n, c]));
export const commonName = (name) => COMMON.get(name) || name;
/** The note leaves it open, names two kinds, or speaks of the plants around the tree. */
const OPEN = /perhaps|not settled|\bor\b|and others|in the banana|over the bananas|bananas and shrubs|red stems/i, LIKELY = /probabl|\blike\b|-like|looks|likely|by its look/i;
/** Put there by the computer inside a green outline: no tree that somebody saw one by one. */
export const filledIn = (p) => p.seen === 'no' || /at random|even distance|by chance/i.test(p.note || '');

/** What a note says: { name, sure } or, if it leaves the kind open, { maybe: [names] }. Nothing at all: null. */
export function fromNote(note = '') {
  const t = note.replace(/;? ?species (not settled|open)$/, ''), behind = t.match(/^(.*?)\b(?:behind|beside|before) the (?:mango|bananas?)\b/i), own = behind && KINDS.some(([, , r]) => r.test(behind[1])) ? behind[1] : t, L = KINDS.filter(([, , r]) => r.test(own)).map(([n]) => n);
  if (!L.length) return null; return L.length > 1 || OPEN.test(own) ? { maybe: L } : { name: L[0], sure: LIKELY.test(own) ? 'likely' : 'named' };
}
/** The species of one tree and where the answer comes from. `drawn`: the plant it is drawn as, if that is known. sure: seen (a picture settles it), estimated, named (the note says so plainly), likely, drawn. */
export function speciesOf(p, drawn) {
  if (p.species) return { name: p.species, from: 'tag', sure: p.basis_species || 'estimated' };
  const n = fromNote(p.note); if (n?.name) return { ...n, from: 'note' }; if (drawn) return { name: drawn, from: '3d', sure: 'drawn' }; return n ? { name: null, maybe: n.maybe, from: 'note', sure: 'open' } : { name: null, from: null, sure: 'open' };
}
/** The plants that places draw, by position. The wide crown of the group `rain` is an outline, so it names no species. */
export function drawnPlants(places, ...tables) {
  const NAME = new Map(tables.flatMap((t) => Object.entries(t).filter(([, s]) => s?.name && !/not settled/.test(s.name)).map(([k, s]) => [k, s.name]))), at = new Map(), key = (e, n) => `${Math.round(e * 5)},${Math.round(n * 5)}`;
  for (const p of places) for (const t of [...(p.trees || []), ...(p.drawnTrees || [])]) { const s = NAME.get(t.plant || t.palm || (t.kind === 'rain' ? '' : t.kind)); if (s) at.set(key(t.e, t.n), s); }
  return ([e, n]) => { for (const a of [0, 0.1, -0.1]) for (const b of [0, 0.1, -0.1]) { const s = at.get(key(e + a, n + b)); if (s) return s; } return null; };
}
