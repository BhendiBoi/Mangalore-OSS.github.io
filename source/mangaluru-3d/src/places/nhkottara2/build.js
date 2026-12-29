// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';

export function nhkc11(k, S, b, h, P) {
  house(k, S, b, h, 'shop', '#b9a78a', 'Supplies');
  edge(k, S, P, 'nhkottara2', 0);
}
export function nhkc12(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#cf947e', '');
}
export function nhkc13(k, S, b, h, P) {
  house(k, S, b, h, 'portal', '#555858', '');
}
export function nhkc14(k, S, b, h, P) {
  house(k, S, b, h, 'hall', '#dbd2c2', '');
}
export function nhkc15(k, S, b, h, P) {
  house(k, S, b, h, 'arch', '#e3e3da', '');
}
export function nhkc16(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#c99472', '');
  edge(k, S, P, 'nhkottara2', 1);
}
export function nhkc17(k, S, b, h, P) {
  house(k, S, b, h, 'show', '#6a5651', 'Interiors');
}
export function nhkc18(k, S, b, h, P) {
  house(k, S, b, h, 'shed', '#994b36', 'Workshop');
}
export function nhkc19(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#d0ac72', '');
}
export function nhkc20(k, S, b, h, P) {
  house(k, S, b, h, 'shed', '#c3a57d', '');
}
