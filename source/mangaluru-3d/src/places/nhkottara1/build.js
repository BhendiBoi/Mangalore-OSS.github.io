// Each front uses its surveyed outline and floor heights. Unseen sides are estimated.
import { house, edge } from '../nhkottara1/details.js';
export { bank } from './bank.js';
export function nhkc1(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#dfbc95', '');
  edge(k, S, P, 'nhkottara1', 0);
}
export function nhkc2(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#bf9679', '');
}
export function nhkc3(k, S, b, h, P) {
  house(k, S, b, h, 'terrace', '#eee3ce', '');
}
export function nhkc4(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#eed4a5', '');
}
export function nhkc5(k, S, b, h, P) {
  house(k, S, b, h, 'terrace', '#e1e4dc', '');
}
export function nhkc6(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#d5a581', '');
  edge(k, S, P, 'nhkottara1', 1);
}
export function nhkc7(k, S, b, h, P) {
  house(k, S, b, h, 'tile', '#cab495', '');
}
export function nhkc8(k, S, b, h, P) {
  house(k, S, b, h, 'slab', '#e9e9dc', '');
}
export function nhkc9(k, S, b, h, P) {
  house(k, S, b, h, 'flats', '#d6c4b8', '');
}
export function nhkc10(k, S, b, h, P) {
  house(k, S, b, h, 'shed', '#cc967a', '');
}
