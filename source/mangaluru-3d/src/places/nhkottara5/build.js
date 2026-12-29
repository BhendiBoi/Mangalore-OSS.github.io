// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';

export function nhkc43(k, S, b, h, P) {
  house(k, S, b, h, 'old', '#8b8374', '');
  edge(k, S, P, 'nhkottara5', 0);
}
export function nhkc44(k, S, b, h, P) {
  house(k, S, b, h, 'retail', '#d8b287', 'Stores');
}
export function nhkc45(k, S, b, h, P) {
  house(k, S, b, h, 'aqua', '#ecdcaf', 'Repairs');
}
export function nhkc46(k, S, b, h, P) {
  house(k, S, b, h, 'stripe', '#ead8d1', 'Supplies');
}
export function nhkc47(k, S, b, h, P) {
  house(k, S, b, h, 'mirror', '#b29977', 'Two wheelers');
  edge(k, S, P, 'nhkottara5', 1);
}
export function nhkc48(k, S, b, h, P) {
  house(k, S, b, h, 'black', '#373839', 'Restaurant');
}
export function nhkc49(k, S, b, h, P) {
  house(k, S, b, h, 'shop', '#826e58', 'Stores');
}
export function nhkc50(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#dfdacf', 'Stores');
}
export function nhkc51(k, S, b, h, P) {
  house(k, S, b, h, 'tower', '#eee9df', '');
}
