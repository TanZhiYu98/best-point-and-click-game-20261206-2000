import { farewellText } from './story-lines.js';
import { rememberedDeeds } from './npc-memory.js';
import { box, linear, polygon, stroke } from './paint-tools.js';
import { wrapText } from './paint-hud.js';

export const SCREEN_BUTTON = [66, 486, 247, 54];

function chapterShade(g) {
  g.fillStyle = linear(g, 0, 0, 758, 72, [[0, '#182534fa'], [.49, '#202b38e8'], [.75, '#202a37a8'], [1, 'transparent']]);
  g.fillRect(0, 0, 880, 720);
}

function bottomRule(g, text) {
  g.fillStyle = '#17242e';
  g.fillRect(0, 600, 1280, 120);
  stroke(g, '#d4a577', 1, [[0, 600.5], [1280, 600.5]]);
  g.textAlign = 'center';
  g.fillStyle = '#dfd1bd';
  g.font = '16px system-ui';
  g.fillText(text, 640, 670);
  g.textAlign = 'left';
}

function drawButton(g, label, hot) {
  const [x, y, w, h] = SCREEN_BUTTON;
  box(g, x, y, w, h, hot ? '#ffe1ab' : '#f0c58b', '#ffddaa', 4);
  g.fillStyle = '#232c37';
  g.font = 'bold 20px Georgia';
  g.fillText(label, x + 21, y + 34);
  stroke(g, '#493b3c', 1.8, [[x + w - 45, y + 27], [x + w - 22, y + 27]]);
  stroke(g, '#493b3c', 1.8, [[x + w - 30, y + 20], [x + w - 22, y + 27], [x + w - 30, y + 34]]);
}

function ornament(g, y) {
  stroke(g, '#daa678', 1.4, [[66, y], [207, y]]);
  polygon(g, '#f4c48e', [[213, y], [218, y - 4], [223, y], [218, y + 4]]);
}

export function drawTitleScreen(g, hot) {
  chapterShade(g);
  ornament(g, 126);
  g.fillStyle = '#ffebc9';
  g.font = 'bold 104px Georgia';
  g.fillText('Fogbell', 60, 231);
  g.fillStyle = '#f6d2aa';
  g.font = 'italic 102px Georgia';
  g.fillText('Landing', 61, 323);
  g.fillStyle = '#f5e4ce';
  g.font = '23px Georgia';
  g.fillText('The last ferry waits for three strokes.', 67, 384);
  g.fillText('Tonight, the bell has lost its tongue.', 67, 416);
  drawButton(g, 'Go down to the pier', hot);
  bottomRule(g, 'Click to walk and act     •     Right click to look     •     Hold Tab to reveal hotspots');
}

export function drawResultsScreen(g, state, actions, hot) {
  chapterShade(g);
  ornament(g, 106);
  g.fillStyle = '#ffebc9';
  g.font = 'bold 76px Georgia';
  g.fillText('The Moth', 63, 190);
  g.fillStyle = '#f6d2aa';
  g.font = 'italic 75px Georgia';
  g.fillText('casts off', 65, 267);
  g.fillStyle = '#f5e4ce';
  g.font = '23px Georgia';
  const parting = wrapText(g, `“${farewellText(state.flags)}”`, 490);
  for (const [i, row] of parting.entries()) g.fillText(row, 67, 315 + 28 * i);
  g.fillStyle = '#ebbe90';
  g.font = '600 16px system-ui';
  g.fillText('Corwick remembers', 67, 381);
  g.fillStyle = '#e8e4d7';
  for (const [i, deed] of rememberedDeeds(state.flags).entries()) g.fillText(`◆  ${deed}`, 67, 407 + 23 * i);
  drawButton(g, 'Back to the pier', hot);
  const clues = Number(state.flags.readNotice) + Number(state.flags.readLetter);
  bottomRule(g, `${actions} actions     •     ${clues} of 2 clues found`);
}
