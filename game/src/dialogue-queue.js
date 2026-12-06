import { LINE_BASE_MS, LINE_MIN_MS, READ_CPS, TYPE_CPS } from './game-config.js';

export function lineDurationMs(text) {
  return Math.max(LINE_MIN_MS, LINE_BASE_MS + text.length * 1000 / READ_CPS);
}

export function sayLines(dialogue, lines, complete = false) {
  dialogue.lines = [...lines];
  dialogue.elapsed = 0;
  dialogue.complete = complete;
}

export function advanceDialogue(dialogue, skip = false) {
  if (!dialogue.lines.length) return;
  const [line] = dialogue.lines;
  if (!skip && !dialogue.complete && dialogue.elapsed * TYPE_CPS / 1000 < line.text.length) {
    dialogue.complete = true;
    return;
  }
  dialogue.lines.shift();
  dialogue.elapsed = 0;
  dialogue.complete = false;
}

export function updateDialogue(dialogue, dt) {
  if (!dialogue.lines.length) return;
  dialogue.elapsed += dt;
  if (dialogue.elapsed >= lineDurationMs(dialogue.lines[0].text)) advanceDialogue(dialogue, true);
}

export function visibleLine(dialogue) {
  const line = dialogue.lines[0];
  if (!line) return null;
  const length = Math.floor(dialogue.elapsed * TYPE_CPS / 1000);
  return { ...line, visible: dialogue.complete ? line.text : line.text.slice(0, length) };
}
