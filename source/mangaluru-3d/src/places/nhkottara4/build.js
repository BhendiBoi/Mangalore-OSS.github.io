// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';

export function nhkc32(k, S, b, h, P) {
  house(k, S, b, h, 'veranda', '#d7ac62', '');
  edge(k, S, P, 'nhkottara4', 0);
}
export function nhkc34(k, S, b, h, P) {
  house(k, S, b, h, 'shop', '#dfa531', 'Service');
}
export function nhkc35(k, S, b, h, P) {
  house(k, S, b, h, 'shed', '#ab906d', '');
}
export function nhkc36(k, S, b, h, P) {
  house(k, S, b, h, 'tiles', '#c4b8a7', 'Tiles');
}
export function nhkc37(k, S, b, h, P) {
  house(k, S, b, h, 'teal', '#8e989c', '');
}
export function nhkc38(k, S, b, h, P) {
  house(k, S, b, h, 'office', '#ceaa86', '');
  edge(k, S, P, 'nhkottara4', 1);
}
export function nhkc39(k, S, b, h, P) {
  house(k, S, b, h, 'yellow', '#dbb476', '');
}
export function nhkc40(k, S, b, h, P) {
  house(k, S, b, h, 'shop', '#d6c6b0', 'Service');
}
export function nhkc41(k, S, b, h, P) {
  house(k, S, b, h, 'red', '#55545a', 'Bank');
}
export function nhkc42(k, S, b, h, P) {
  house(k, S, b, h, 'shed', '#b49976', '');
}
