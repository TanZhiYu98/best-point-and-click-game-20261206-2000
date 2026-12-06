const optimal = [
  ['letter'], ['notice'], ['corwick'], ['eelpot', 'umbrella'],
  ['pell', 'sprat'], ['bell', 'clapper'], ['bell'],
];

export function installTestHooks(game, shot) {
  window.render_game_to_text = () => JSON.stringify(game.snapshot());
  window.advanceTime = ms => game.advance(ms);
  if (!['start', 'play', 'mid', 'end'].includes(shot)) return;
  if (shot === 'play') {
    game.begin();
    const introduction = game.act('corwick');
    game.act('letter');
    game.act('notice');
    game.poseAt('corwick');
    game.say(introduction, true);
    game.hoverAt(977, 326);
  } else if (shot === 'mid' || shot === 'end') {
    game.begin();
    for (const action of (shot === 'mid' ? optimal.slice(0, 5) : optimal)) game.act(...action);
    if (shot === 'mid') {
      game.poseAt('lantern');
      game.say(game.act('corwick'), true);
      game.select(2);
      game.hoverAt(770, 140);
    }
  }
  game.advance(shot === 'end' ? 4400 : 1500);
}
