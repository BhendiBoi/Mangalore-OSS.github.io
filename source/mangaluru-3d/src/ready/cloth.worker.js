import { sheetPixels } from '../people/paint.js';

onmessage = ({ data: size }) => {
  const q = sheetPixels(size);
  postMessage(q, [q.C.buffer, q.M.buffer, q.N.buffer]);
};
