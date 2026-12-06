import { mulberry32 } from './seeded-rng.js';
import { ellipse, glow, linear, polygon, shape, stroke } from './paint-tools.js';

function paintSky(g, rng) {
  g.fillStyle = linear(g, 360, 0, 590, 490, [[0, '#152a42'], [.27, '#424762'], [.55, '#89737b'], [.77, '#c18c7f'], [1, '#739294']]);
  g.fillRect(0, 0, 1280, 480);
  g.fillStyle = glow(g, 820, 225, 475, '#ffbd82', 'transparent', '#df936caa');
  g.fillRect(250, 0, 1030, 470);

  g.save();
  g.filter = 'blur(11px)';
  for (let i = 0; i < 74; i++) {
    const y = 38 + rng() * 307;
    ellipse(g, rng() * 1510 - 115, y, 26 + rng() * 210, 2 + rng() * 11,
      y < 135 ? '#172e4937' : ['#fed1a037', '#58455d37', '#ffe1b52e'][i % 3], -.028);
  }
  g.restore();

  const sun = linear(g, 820, 158, 820, 307, [[0, '#fff3c3'], [.49, '#ffe0a2'], [1, '#f29a70']]);
  ellipse(g, 820, 222, 67, 67, sun);
  g.save();
  shape(g, null, p => p.arc(820, 222, 67, 0, Math.PI * 2));
  g.clip();
  for (let i = 0; i < 38; i++) {
    const y = 158 + rng() * 138;
    stroke(g, ['#ffeec786', '#f193754f', '#ffebbb70'][i % 3], .4 + rng() * 2, [[745 + rng() * 60, y], [860 + rng() * 34, y]]);
  }
  g.restore();

  for (let i = 0; i < 12; i++) {
    const x = 460 + rng() * 156, y = 119 + rng() * 76, size = 3 + rng() * 7;
    shape(g, null, p => {
      p.moveTo(x - size, y - size * .3);
      p.quadraticCurveTo(x - 3, y - 3, x, y + 2);
      p.quadraticCurveTo(x + 4, y - 3, x + size, y - size * .5);
    }, '#383747ba', 1.15);
  }
}

function paintHeadland(g, rng, left, right, base, color, peaks) {
  const ridge = [];
  for (let x = left; x <= right; x += 3) {
    let height = 0;
    for (const [center, width, rise] of peaks) height += Math.max(0, 1 - Math.abs(x - center) / width) ** .6 * rise;
    ridge.push([x, base - height - rng() * 4 - 3 * Math.sin(x * .116)]);
  }
  polygon(g, color, [...ridge, [right, base + 27], [left, base + 27]]);
  for (const [x, y] of ridge) {
    if (rng() > .48) continue;
    const h = 2 + rng() * 15;
    polygon(g, color, [[x - h * .24, y + 2], [x + rng() * 3, y - h], [x + h * .25, y + 2]]);
  }
}

function paintIsland(g, rng) {
  paintHeadland(g, rng, -30, 735, 382, '#566974', [[90, 220, 53], [242, 180, 35], [410, 121, 41], [560, 123, 21]]);
  paintHeadland(g, rng, -35, 535, 406, '#384f5c', [[47, 187, 104], [174, 155, 49], [332, 147, 47], [444, 98, 20]]);
  paintHeadland(g, rng, 925, 1310, 386, '#526773', [[1219, 191, 66], [1114, 96, 28]]);
  polygon(g, '#a7a198', [[326, 367], [344, 363], [354, 368], [354, 376], [325, 376]]);
  polygon(g, '#3d505b', [[322, 368], [331, 359], [347, 359], [357, 368]]);
  g.fillStyle = '#edb976';
  g.fillRect(342, 371, 4, 4);
}

function paintWater(g, rng) {
  g.fillStyle = linear(g, 0, 372, 0, 604, [[0, '#9b9f96'], [.19, '#608786'], [.51, '#416b71'], [1, '#1a414c']]);
  g.fillRect(0, 382, 1280, 218);
  g.fillStyle = glow(g, 824, 381, 305, '#fac99388', 'transparent', '#e1a37b52');
  g.fillRect(475, 382, 660, 210);
  for (let i = 0; i < 3200; i++) {
    const d = rng() ** 1.72, y = 383 + d * 217, x = rng() * 1380 - 50;
    const color = Math.abs(x - 818) < 42 + 210 * d && i % 3 ? '#f9c39079' : ['#233d5290', '#b0c7b35c', '#3c636f', '#74969570'][i % 4];
    const length = 2 + rng() * (12 + 57 * d);
    polygon(g, color, [[x, y], [x + length * .56, y - (.2 + d * 1.5)], [x + length, y], [x + length * .22, y + (.3 + d * 1.5)]]);
  }
}

function paintDock(g, rng) {
  const horizon = 474;
  const leftAt = y => 93 - (y - horizon) * 1.85;
  const rightAt = y => 1045 + (y - horizon) * 1.85;
  g.save();
  shape(g, null, p => {
    p.moveTo(leftAt(horizon), horizon);
    p.lineTo(rightAt(horizon), horizon + 1);
    p.lineTo(rightAt(603), 603);
    p.lineTo(leftAt(603), 603);
    p.closePath();
  });
  g.clip();
  g.fillStyle = linear(g, 0, 474, 0, 603, [[0, '#795a54'], [.36, '#5b4849'], [1, '#262c38']]);
  g.fillRect(0, 470, 1280, 140);
  for (const [i, y] of [475, 481, 489, 498, 510, 524, 540, 559, 579, 602].entries()) {
    const pitch = 71 + i * 22;
    if (i % 2) polygon(g, '#1c273132', [[0, y], [1280, y + 2], [1280, y + 11], [0, y + 9]]);
    stroke(g, '#192730d9', 1 + i * .23, [[0, y], [1280, y + 2]]);
    stroke(g, '#e8a67e5b', .7 + i * .09, [[0, y + 2], [1280, y + 3]]);
    for (let x = i % 2 ? 60 : 10; x < 1300; x += pitch) {
      stroke(g, '#352c32', 1.4, [[x, y + 1], [x + (x - 640) * .025, y + 5 + i * 1.7]]);
      ellipse(g, x + 5, y + 5, 1.1, .8, '#c1a287');
    }
  }
  for (let i = 0; i < 510; i++) {
    const y = 476 + rng() * 125, x = rng() * 1280;
    stroke(g, i % 3 ? '#f1ba8831' : '#151f3095', .35 + rng(), [[x, y], [x + rng() * 25, y - rng() * 2], [x + 25 + rng() * 63, y + 1]]);
  }
  g.restore();
}

export function paintBackdrop(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 600;
  const g = canvas.getContext('2d');
  const rng = mulberry32(seed);
  paintSky(g, rng);
  paintIsland(g, rng);
  paintWater(g, rng);
  paintDock(g, rng);
  for (let i = 0; i < 21500; i++) {
    const x = rng() * 1280, y = rng() * 600;
    stroke(g, i % 2 ? '#ffe5bd17' : '#1f263c16', .35 + rng() * .9, [[x, y], [x + 1 + rng() * 10, y + rng() * .7]]);
  }
  return canvas;
}

export function createFogBrushes() {
  return ['#e5d7be5f', '#a8cfc25a'].map(color => {
    const brush = document.createElement('canvas');
    brush.width = 480;
    brush.height = 96;
    const g = brush.getContext('2d');
    g.filter = 'blur(10px)';
    ellipse(g, 240, 48, 208, 13, color);
    return brush;
  });
}

export function paintFog(g, brushes, tick, clearing) {
  g.save();
  g.globalAlpha = 1 - .72 * clearing;
  const mist = linear(g, 0, 327, 0, 462, [[0, 'transparent'], [.34, '#b4b9ae47'], [.46, '#cad0b89c'], [.62, '#a1bdb291'], [1, 'transparent']]);
  g.fillStyle = mist;
  g.fillRect(0, 327, 1280, 135);
  for (let i = 0; i < 12; i++) {
    const x = (235 * i + Math.sin(tick / 220 + i * .36) * 58) % 1600 - 160;
    const y = 343 + i % 5 * 24;
    const w = 366 + i % 4 * 84, h = 60 + i % 3 * 18;
    g.drawImage(brushes[i % 2], x + (i % 2 ? -1 : 1) * clearing * 280 - w / 2, y - h / 2, w, h);
  }
  g.restore();
}

export function paintSeaGlints(g, tick, seed) {
  const rng = mulberry32(seed ^ 1931);
  for (let i = 0; i < 55; i++) {
    const x = 480 + rng() * 630, y = 388 + rng() * 84;
    const amount = (1 + Math.sin(tick * .034 + rng() * 64)) * .3;
    g.globalAlpha = amount;
    stroke(g, '#ffe0aa', .6, [[x, y], [x + 6 + rng() * 14, y]]);
  }
  g.globalAlpha = 1;
}
