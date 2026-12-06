import { farewellText, lines } from './story-lines.js';

export function corwickReply(state) {
  const { flags } = state;
  let reply;
  if (!flags.namedPell && flags.readLetter && flags.readNotice) {
    flags.namedPell = true;
    reply = lines.named;
  } else if (flags.bell === 'rung' && !flags.namedPell) reply = lines.stranger;
  else if (flags.bell === 'mended') reply = lines.mended;
  else if (state.inv.includes('clapper')) reply = lines.clapper;
  else if (flags.namedPell) reply = lines.wait;
  else if (state.talks === 0) reply = lines.gruff;
  else if (state.talks === 1 && flags.triedEmptyBell) reply = lines.emptyWarning;
  else reply = lines.impatient;
  state.talks = Math.min(3, state.talks + 1);
  const result = [reply];
  for (const [key, line] of [['pokedPell', lines.jab], ['litLamp', lines.thanks]]) {
    if (flags[key] !== 1) continue;
    flags[key] = 2;
    result.push(line);
  }
  return result;
}

export function farewellLine(flags) {
  return { speaker: 'Corwick', text: farewellText(flags) };
}

export function rememberedDeeds(flags) {
  const deeds = ['You knew Pell’s name'];
  if (flags.litLamp) deeds.push('You trimmed his lamp');
  if (flags.pokedPell) deeds.push('You prodded Pell');
  return deeds;
}
