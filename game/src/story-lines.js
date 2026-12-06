const wren = text => ({ speaker: 'Wren', text });
const corwick = text => ({ speaker: 'Corwick', text });

export const lines = {
  letter: wren('Gran wrote, “Corwick owes me a crossing. Say the gull’s name and he’ll know you’re mine.”'),
  notice: wren('“Mind Pell. For the eel pot, hook the line up from the edge.” So the gull has a name.'),
  gruff: corwick('No bell, no crossing. The fog keeps any boat that leaves unrung.'),
  emptyWarning: corwick('Clanking an empty bell won’t fool the fog, girl.'),
  impatient: corwick('I don’t talk to strangers twice. Thrice is pushing it.'),
  named: corwick('Pell? Only Maren knew that name. You’re her granddaughter. Pell trades silver for brass.'),
  jab: corwick('I saw that umbrella jab. Pell remembers faces. So do I.'),
  thanks: corwick('You trimmed my lamp. Maren used to do that.'),
  wait: corwick('Silver for brass, girl. The eels have silver to spare.'),
  clapper: corwick('That’s my clapper! Hang it on the bell and ring her slow.'),
  mended: corwick('She’s whole again. Three strokes, slow, and we cast off.'),
  stranger: corwick('Bell’s rung, but I don’t carry strangers. Who sent you?'),
  gull: { speaker: 'Pell', text: 'KRAAK!' },
  poke: { speaker: 'Pell', text: 'KRAAK! KRAAK!' },
  trade: wren('One silver sprat for one brass clapper. Pell accepts, then takes the high perch.'),
  hook: wren('Gran’s crooked handle caught the line. And there’s a silver sprat in the pot!'),
  needHook: wren('The line’s just below the edge. I need something with a hook.'),
  emptyPot: wren('Only ripples left in the pot.'),
  trim: wren('Gran always trimmed the wick before a crossing. There, steady now.'),
  steady: wren('The wick is burning clean and bright.'),
  hang: wren('The brass clapper fits. I can ring the bell now.'),
  thunk: wren('A dull clunk. The bell has lost its tongue.'),
  ring: wren('One. Two. Three. The fog is drawing back.'),
  ferry: wren('The Moth. Green hull, patched sail, room for one more.'),
  wrong: wren('Gran always said, “Think, then poke.” That won’t help here.'),
};

export function lookAround(id, flags) {
  const description = {
    pell: flags.pellPaid ? 'An empty nest. Pell is up on the bell frame, digesting his fee.' : 'A one-eyed gull. Something brass glints in his nest.',
    eelpot: flags.eelDone ? lines.emptyPot.text : 'The eel pot’s line snapped. The loose end trails just below the edge.',
    bell: flags.bell === 'empty' ? 'A broad bronze bell with an empty socket for a clapper.' : 'The brass clapper hangs free. Three strokes should carry across the water.',
    lantern: flags.litLamp ? lines.steady.text : 'The wick gutters in the wind. It needs trimming.',
    corwick: 'Corwick watches the crossing from beneath the brim of his hat.',
  };
  if (id === 'ferry') return lines.ferry;
  return wren(description[id] ?? lines.wrong.text);
}

export function farewellText(flags) {
  if (flags.pokedPell && flags.litLamp) return 'You’ve Maren’s hands and none of her patience. Aboard, Wren.';
  if (flags.litLamp) return 'Maren always left a light for me. I’ll take you across, Wren.';
  if (flags.pokedPell) return 'Keep that umbrella tucked in. Pell and I forgive you. Aboard, Wren.';
  return 'For Maren’s girl, the crossing is free. Aboard, Wren.';
}
