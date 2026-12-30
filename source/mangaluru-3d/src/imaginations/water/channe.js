// Channe mane, the Tulu board game, as numbers: a wooden board with two rows of seven hollows, four seeds in each, 56 in all, and a larger hollow at each end for what is won.
// Sources, read on 29 December 2026: https://mangaloreheritage.com/bunt-traditions/chennemane-game/ (5 July 2021: rectangular board of no fixed size, 56 seeds, some forty ways to play) and https://en.wikipedia.org/wiki/Ali_Guli_Mane (sowing on from the next hollow; when that one is empty, winning what lies in the one after it and in the one opposite; a second sowing after a first win).
// Chosen by us, as neither page says it: everybody sows from the near row, against the clock, and a board on which somebody cannot move is laid out anew.
/** Hollows 0 to 6 belong to player 0, 7 to 13 to player 1, counted in the direction of sowing; 14 and 15 are the large ones. */
export const fresh = () => ({ h: Array.from({ length: 16 }, (_, i) => (i < 14 ? 4 : 0)), turn: 0, second: false }), opposite = (i) => 13 - i, owner = (i) => (i < 7 ? 0 : 1);
export const moves = (B) => [0, 1, 2, 3, 4, 5, 6].map((i) => i + 7 * B.turn).filter((i) => B.h[i] > 0);
/** Sows from hollow i. Changes the board and gives back what the hand does, step by step: ['take', hollow], ['drop', hollow], ['win', hollow, large one]. */
export function sow(B, i) {
  const S = [], h = B.h, mine = 14 + B.turn; let at = i, n = 0, won = 0;
  for (;;) { let hand = h[at]; h[at] = 0; S.push(['take', at]); while (hand > 0) { at = (at + 1) % 14; h[at]++; hand--; n++; S.push(['drop', at]); } const next = (at + 1) % 14; if (h[next] > 0 && n < 160) { at = next; continue; } const k = (next + 1) % 14; for (const q of [k, opposite(k)]) if (h[next] === 0 && h[q] > 0) { won += h[q]; h[mine] += h[q]; h[q] = 0; S.push(['win', q, mine]); } break; }
  if (won && !B.second && moves(B).length) B.second = true; else { B.second = false; B.turn = 1 - B.turn; } return { steps: S, won };
}
/** What somebody with some practice would choose: the hollow that wins most; among equals the one a number 0 to 1 points at. */
export function choose(B, luck = 0) { let best = -1, L = []; for (const i of moves(B)) { const w = sow({ h: B.h.slice(), turn: B.turn, second: true }, i).won; if (w > best) { best = w; L = [i]; } else if (w === best) L.push(i); } return L[Math.floor(luck * 0.999 * L.length)]; }
