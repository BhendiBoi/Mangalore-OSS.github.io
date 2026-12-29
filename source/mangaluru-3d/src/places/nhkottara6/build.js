// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';

export function nhkc52(k, S, b, h, P) {
  house(k, S, b, h, 'darkglass', '#6c7174', '');
  edge(k, S, P, 'nhkottara6', 0);
}
export function nhkc53(k, S, b, h, P) {
  house(k, S, b, h, 'glass', '#9caeb2', '');
}
export function nhkc54(k, S, b, h, P) {
  house(k, S, b, h, 'gallery', '#999484', '');
}
export function nhkc55(k, S, b, h, P) {
  house(k, S, b, h, 'sign', '#c7b698', 'Cooling');
}
export function nhkc56(k, S, b, h, P) {
  house(k, S, b, h, 'shop', '#dedbc8', 'Supplies');
  edge(k, S, P, 'nhkottara6', 1);
}
export function nhkc57(k, S, b, h, P) {
  house(k, S, b, h, 'slab', '#d7b283', '');
}
export function nhkc58(k, S, b, h, P) {
  house(k, S, b, h, 'whiteglass', '#e7e4dc', 'Showroom');
}
export function nhkc59(k, S, b, h, P) {
  house(k, S, b, h, 'longglass', '#dfded5', 'Showroom');
}
export function nhkc60(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#de9e90', '');
}
