import { hotspotAt, HOTSPOTS } from './scene-layout.js';
import { ITEMS, slotAt } from './inventory.js';
import { drawItem } from './paint-items.js';
import { box, ellipse, polygon, shape, stroke } from './paint-tools.js';

export function resolveHover(state, { x, y }) {
  const id = hotspotAt(x, y);
  const item = state.inv[slotAt(x, y)];
  if (item) return { verb: 'hand', label: item === 'letter' ? 'Read Gran’s letter' : `Select ${ITEMS[item].name.toLowerCase()}` };
  if (!id) return { verb: y < 600 ? 'walk' : 'hand', label: '' };
  const spot = HOTSPOTS[id];
  if (state.selected) return { id, verb: 'item', label: `Use ${ITEMS[state.selected].name.toLowerCase()} on ${spot.name}` };
  const verb = id === 'corwick' || id === 'pell' ? 'talk' : id === 'ferry' || id === 'notice' ? 'look' : 'hand';
  return { id, verb, label: `${spot.verb} ${spot.name}` };
}

export function drawCursor(g, pointer, hover, item) {
  if (pointer.x < 0) return;
  g.save();
  g.translate(pointer.x, pointer.y);
  if (hover.verb === 'item') {
    ellipse(g, 0, 0, 21, 21, '#152631e8', 0, '#edc387');
    drawItem(g, item, 0, 0, .62);
  } else if (hover.verb === 'talk') {
    box(g, -11, -10, 23, 16, '#f8dfb7', '#352d3d', 5);
    polygon(g, '#f8dfb7', [[-5, 3], [-7, 10], [3, 4]]);
    for (const x of [-5, 0, 5]) ellipse(g, x, -2, 1.15, 1.15, '#403945');
  } else if (hover.verb === 'look') {
    shape(g, '#f8dfb7', p => { p.moveTo(-12, 0); p.quadraticCurveTo(0, -15, 12, 0); p.quadraticCurveTo(0, 13, -12, 0); }, '#26323c', 1.8);
    ellipse(g, 0, 0, 3.8, 3.8, '#424454');
  } else if (hover.verb === 'walk') {
    ellipse(g, -4, -4, 3.8, 6.5, '#f5d4a3', .35, '#28343e');
    ellipse(g, 5, 6, 3.8, 6.4, '#f5d4a3', .35, '#28343e');
  } else {
    polygon(g, '#f8dfb7', [[-5, -10], [10, 1], [3, 3], [5, 10], [0, 11], [-2, 4], [-6, 8]], '#34313e', 1.5);
  }
  g.restore();
}

export function drawHoverLabel(g, pointer, hover, speech) {
  if (!hover.label) return;
  g.font = '600 16px system-ui';
  const width = g.measureText(hover.label).width + 24;
  const x = Math.min(1260 - width, Math.max(20, pointer.x + 14));
  let y = pointer.y > 500 ? pointer.y - 40 : pointer.y + 14;
  if (speech) {
    const [sx, sy, sw, sh] = speech;
    if (x < sx + sw && x + width > sx && y < sy + sh && y + 31 > sy) y = sy >= 40 ? sy - 39 : sy + sh + 17;
  }
  box(g, x, y, width, 31, '#172630fa', '#e4b981', 4);
  g.fillStyle = '#ffebc8';
  g.fillText(hover.label, x + 12, y + 21);
}

export function drawHotspotMarks(g, hover, reveal) {
  for (const [id, spot] of Object.entries(HOTSPOTS)) {
    const active = id === hover.id;
    if (!reveal && !active && !['pell', 'notice', 'bell'].includes(id)) continue;
    const [x, y] = spot.mark;
    if (active) {
      const [rx, ry, w, h] = spot.rect;
      g.save();
      g.shadowBlur = 18;
      g.shadowColor = '#ffbe74';
      for (const [dx, dy] of [[0, 0], [w, 0], [0, h], [w, h]]) {
        const px = rx + dx, py = ry + dy;
        stroke(g, '#ffd194', 1.8, [[px, py + (dy ? -13 : 13)], [px, py], [px + (dx ? -13 : 13), py]]);
      }
      g.restore();
    }
    if (active && !reveal) continue;
    g.font = '600 13px system-ui';
    const w = Math.max(57, g.measureText(spot.name).width + 29);
    box(g, x - w / 2, y - 16, w, 25, '#202d39e8', '#e3bb865e', 4);
    polygon(g, '#e6b47c', [[x - w / 2 + 10, y - 7], [x - w / 2 + 14, y - 3], [x - w / 2 + 10, y + 1], [x - w / 2 + 6, y - 3]]);
    g.fillStyle = '#fff0cd';
    g.fillText(spot.name, x - w / 2 + 21, y + 1);
  }
}
