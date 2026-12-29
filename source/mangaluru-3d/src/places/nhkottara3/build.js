// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';

export function nhkc21(k, S, b, h, P) {
  house(k, S, b, h, 'slab', '#cfb998', '');
  edge(k, S, P, 'nhkottara3', 0);
}
export function nhkc22(k, S, b, h, P) {
  house(k, S, b, h, 'tin', '#477599', '');
}
export function nhkc23(k, S, b, h, P) {
  house(k, S, b, h, 'blue', '#d8d1df', '');
}
export function nhkc24(k, S, b, h, P) {
  house(k, S, b, h, 'panels', '#716f67', 'Furnishings');
}
export function nhkc25(k, S, b, h, P) {
  house(k, S, b, h, 'works', '#e4e0d1', '');
}
export function nhkc26(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#dfb681', '');
}
export function nhkc27(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#c89c70', '');
  edge(k, S, P, 'nhkottara3', 1);
}
export function nhkc28(k, S, b, h, P) {
  house(k, S, b, h, 'show', '#cfcfc3', 'Vehicles');
}
export function nhkc29(k, S, b, h, P) {
  house(k, S, b, h, 'slab', '#eee2ca', '');
}
export function nhkc30(k, S, b, h, P) {
  house(k, S, b, h, 'show', '#ad4434', 'Showroom');
}
export function nhkc31(k, S, b, h, P) {
  house(k, S, b, h, 'terrace', '#f0e2d5', '');
}
export function nhkc33(k, S, b, h, P) {
  house(k, S, b, h, 'garage', '#aaa89a', '');
}
