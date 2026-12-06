import { ITEMS, slotRect } from './inventory.js';
import { drawItem } from './paint-items.js';
import { box, ellipse, glow, linear, polygon, stroke } from './paint-tools.js';

export function drawPlayHeading(g) {
  g.fillStyle = glow(g, 45, 40, 265, '#181f32c7', 'transparent', '#181f3261');
  g.fillRect(0, 0, 320, 310);
  g.fillStyle = '#ffedcb';
  g.font = 'bold 36px Georgia';
  g.fillText('Fogbell Landing', 42, 64);
  stroke(g, '#e5ae7d', 1.25, [[44, 82], [102, 82]]);
  g.fillStyle = '#f0dfc7';
  g.font = '15px system-ui';
  g.fillText('Catch the last crossing before nightfall', 44, 108);
}

export function drawInventoryStrip(g, state, muted, flight, tick) {
  g.fillStyle = linear(g, 0, 600, 0, 720, [[0, '#26343d'], [.15, '#202b34'], [1, '#151f29']]);
  g.fillRect(0, 600, 1280, 120);
  stroke(g, '#e5b17a', 1, [[0, 600.5], [1280, 600.5]]);
  stroke(g, '#bd98745e', 1, [[34, 700.5], [224, 700.5], [224, 620.5]]);
  g.fillStyle = '#f8e8ce';
  g.font = 'bold 26px Georgia';
  g.fillText('Wren’s satchel', 38, 653);
  g.fillStyle = '#c9c3b7';
  g.font = '14px system-ui';
  g.fillText('Select an item to use it', 39, 679);
  for (let i = 0; i < 6; i++) {
    const [x, y, w, h] = slotRect(i);
    const id = state.inv[i];
    const active = id && state.selected === id;
    const panel = active ? '#56483f' : id ? '#303840' : '#1b2630';
    box(g, x, y, w, h, panel, active ? '#ffd496' : id ? '#a67e65' : '#66707865', 5);
    if (id) {
      ellipse(g, x + 44, y + 48, 24, 5, '#141e2b8c');
      if (!flight || flight.id !== id || tick - flight.tick >= 18) drawItem(g, id, x + 44, y + 38);
      g.fillStyle = '#f8e6cb';
      g.font = '600 13px system-ui';
      g.textAlign = 'center';
      g.fillText(ITEMS[id].name, x + 44, y + 73);
      g.textAlign = 'left';
    } else {
      polygon(g, '#7788945e', [[x + 44, y + 39], [x + 49, y + 44], [x + 44, y + 49], [x + 39, y + 44]]);
    }
    g.font = '12px system-ui';
    g.fillStyle = id ? '#d4bd9b' : '#8795a0';
    g.fillText(i + 1, x + 8, y + 16);
  }
  g.fillStyle = '#eac397';
  g.font = '600 14px system-ui';
  g.fillText('TAB', 883, 641);
  g.fillText('RIGHT CLICK', 883, 666);
  g.fillText('M', 883, 691);
  g.fillStyle = '#d4d8d3';
  g.font = '15px system-ui';
  g.fillText('Reveal hotspots', 999, 641);
  g.fillText('Look closer', 999, 666);
  g.fillText(muted ? 'Sound off' : 'Sound on', 999, 691);
  if (flight && tick - flight.tick < 18) {
    const index = state.inv.indexOf(flight.id);
    if (index < 0) return;
    const [x, y] = slotRect(index);
    const t = (tick - flight.tick) / 18;
    drawItem(g, flight.id, flight.x + (x + 44 - flight.x) * t, flight.y + (y + 38 - flight.y) * t - Math.sin(t * Math.PI) * 70);
  }
}

export function wrapText(g, text, maxWidth) {
  const rows = [''];
  for (const word of text.split(' ')) {
    const row = rows.at(-1);
    const joined = row ? `${row} ${word}` : word;
    if (row && g.measureText(joined).width > maxWidth) rows.push(word);
    else rows[rows.length - 1] = joined;
  }
  return rows;
}

export function drawCaptionBar(g, line) {
  if (!line) return;
  g.font = '17px system-ui';
  const text = line.visible;
  const w = Math.max(280, g.measureText(line.text).width + 142);
  const x = (1280 - w) / 2;
  box(g, x, 566, w, 34, '#172631f2', '#c79a746e', 3);
  g.fillStyle = '#edbb84';
  g.font = '600 14px system-ui';
  g.fillText(line.speaker, x + 15, 588);
  g.fillStyle = '#f4e7d5';
  g.font = '17px system-ui';
  g.fillText(text, x + 91, 588);
}

export function speechRect(line, player, paid) {
  if (!line) return null;
  if (line.speaker === 'Corwick') return [879, 196, 356, 103];
  if (line.speaker === 'Pell') return paid ? [902, 41, 199, 80] : [211, 167, 174, 80];
  if (player.x > 790) return [884, 56, 370, 104];
  return [Math.max(26, Math.min(260, player.x - 175)), 126, 383, 104];
}

export function drawSpeechBubble(g, line, player, paid) {
  const rect = speechRect(line, player, paid);
  if (!rect) return;
  const [x, y, w, h] = rect;
  const anchor = line.speaker === 'Corwick' ? 74 : line.speaker === 'Pell' ? 28 : Math.max(22, Math.min(w - 22, player.x - x));
  const ink = line.speaker === 'Wren' ? '#e9bb7d' : line.speaker === 'Pell' ? '#cdd4c3' : '#f2ca99';
  const bg = '#202b38f7';
  const rule = '#d4ac858f';
  polygon(g, bg, [[x + anchor - 12, y + h - 1], [x + anchor + 4, y + h + 13], [x + anchor + 16, y + h - 1]], rule);
  box(g, x, y, w, h, bg, rule, 6);
  stroke(g, bg, 2, [[x + anchor - 11, y + h], [x + anchor + 15, y + h]]);
  g.fillStyle = ink;
  g.font = '600 14px system-ui';
  g.fillText(line.speaker, x + 17, y + 25);
  g.font = '20px Georgia';
  const rows = wrapText(g, line.text, w - 33);
  let visible = line.visible.length;
  g.fillStyle = '#fff0d6';
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    g.fillText(row.slice(0, Math.max(0, visible)), x + 17, y + 51 + i * 21);
    visible -= row.length + 1;
  }
}
