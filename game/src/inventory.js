import { contains } from './scene-layout.js';

export const ITEMS = {
  umbrella: { name: 'Umbrella', look: 'Gran’s black umbrella. The old crook handle is still good and strong.' },
  letter: { name: 'Gran’s letter', look: 'Gran’s last letter, folded soft at the edges.' },
  sprat: { name: 'Silver sprat', look: 'A little fish the color of a new silver penny.' },
  clapper: { name: 'Brass clapper', look: 'It’s heavy for its size, and warm from Pell’s nest.' },
};

export function slotRect(i) {
  return [260 + 100 * i, 612, 88, 88];
}

export function slotAt(x, y) {
  return Array.from({ length: 6 }, (_, i) => i).find(i => contains(slotRect(i), x, y));
}

export function selectSlot(state, index) {
  const item = state.inv[index];
  if (!item) return null;
  state.selected = state.selected === item ? null : item;
  return state.selected;
}
