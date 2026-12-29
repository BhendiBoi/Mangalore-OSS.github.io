// Names of real shops and buildings on boards. Every other board in the city is invented. How it works and how a name is taken down: README.md in this folder.
// One file for each name. Nothing here goes into the dataset. ?names=0 shows the city without them.
const ON = typeof location === 'undefined' || new URLSearchParams(location.search).get('names') !== '0';
const FILES = import.meta.env ? import.meta.glob('./*.json', { eager: true, import: 'default' }) : {}, REAL = new Map(Object.values(FILES).map((q) => [q.id, q.words]));
/** Words for a board: the real ones if there is a file with this id, otherwise the general ones given here. An empty word leaves its line out. */
export const words = (id, general) => ({ ...general, ...(ON && REAL.get(id)) });
