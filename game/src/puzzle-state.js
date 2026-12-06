import { corwickReply, farewellLine } from './npc-memory.js';
import { lines, lookAround } from './story-lines.js';

export function newGameState() {
  return {
    inv: ['umbrella', 'letter'], selected: null, talks: 0, won: false,
    flags: {
      readLetter: false, readNotice: false, namedPell: false, eelDone: false,
      pellPaid: false, bell: 'empty', pokedPell: 0, litLamp: 0, triedEmptyBell: false,
    },
  };
}

export function applyAction(state, target, item = null, verb = 'use') {
  const { flags, inv } = state;
  if (state.won) return [];
  if (item && !inv.includes(item)) return [lines.wrong];
  if (target === 'letter') {
    flags.readLetter = true;
    return [lines.letter];
  }
  if (target === 'notice') {
    flags.readNotice = true;
    return [lines.notice];
  }
  if (verb === 'look') return [lookAround(target, flags)];
  switch (target) {
    case 'corwick':
      if (item === 'letter') flags.readLetter = true;
      return !item || item === 'letter' ? corwickReply(state) : [lines.wrong];
    case 'lantern':
      if (item) return [lines.wrong];
      if (flags.litLamp) return [lines.steady];
      flags.litLamp = 1;
      return [lines.trim];
    case 'eelpot':
      if (flags.eelDone) return [lines.emptyPot];
      if (item !== 'umbrella') return [item ? lines.wrong : lines.needHook];
      flags.eelDone = true;
      inv.push('sprat');
      return [lines.hook];
    case 'pell':
      if (item === 'umbrella') {
        flags.pokedPell ||= 1;
        return [lines.poke];
      }
      if (item !== 'sprat') return [item ? lines.wrong : lines.gull];
      flags.pellPaid = true;
      inv.splice(inv.indexOf('sprat'), 1);
      inv.push('clapper');
      return [lines.trade];
    case 'bell':
      if (item === 'clapper') {
        inv.splice(inv.indexOf('clapper'), 1);
        flags.bell = 'mended';
        return [lines.hang];
      }
      if (item) return [lines.wrong];
      if (flags.bell === 'empty') {
        flags.triedEmptyBell = true;
        return [lines.thunk];
      }
      flags.bell = 'rung';
      state.won = flags.namedPell;
      return [lines.ring, state.won ? farewellLine(flags) : lines.stranger];
    case 'ferry': return [lines.ferry];
    default: return [lines.wrong];
  }
}
