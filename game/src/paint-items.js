import { ellipse, linear, polygon, shape, stroke } from './paint-tools.js';

export function drawItem(g, id, x, y, scale = 1) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  if (id === 'umbrella') {
    g.rotate(.62);
    stroke(g, '#d3a975', 2.5, [[0, -25], [0, 17]]);
    shape(g, null, p => { p.moveTo(0, 16); p.bezierCurveTo(0, 31, 13, 27, 11, 20); }, '#d2a374', 3);
    shape(g, '#55586a', p => { p.moveTo(0, -25); p.bezierCurveTo(-5, -11, -14, -2, -6, 13); p.lineTo(6, 13); p.quadraticCurveTo(11, -2, 0, -25); }, '#9c8c8b', 1.3);
    shape(g, null, p => { p.moveTo(0, -22); p.quadraticCurveTo(-4, -7, -2, 12); }, '#a79999', 1.3);
    stroke(g, '#d3a079', 2, [[-7, 6], [7, 6]]);
  } else if (id === 'letter') {
    g.rotate(-.155);
    const paper = linear(g, -17, -17, 17, 16, [[0, '#ffe0a8'], [1, '#bf8e65']]);
    polygon(g, paper, [[-24, -15], [24, -16], [23, 15], [-22, 15]], '#6f544d', 1.2);
    stroke(g, '#986853', 1.2, [[-22, 14], [0, -2], [23, 14]]);
    polygon(g, '#e9bc86', [[-24, -15], [24, -16], [2, 4], [-3, 5]], '#a27558');
    ellipse(g, 0, 4, 5.5, 5, '#995354', 0, '#c37266');
    ellipse(g, 0, 4, 2.8, 2.5, '#b1655e');
  } else if (id === 'sprat') {
    polygon(g, '#8aadb0', [[-13, -2], [-26, -12], [-23, 10], [-10, 2]], '#577581');
    shape(g, '#c2d6d1', p => { p.moveTo(-17, 0); p.quadraticCurveTo(1, -17, 21, -4); p.quadraticCurveTo(27, 0, 20, 4); p.quadraticCurveTo(0, 12, -17, 0); }, '#697f87', 1.5);
    stroke(g, '#f4e6c5', 2, [[-10, 0], [3, -5], [17, -5]]);
    ellipse(g, 17, -2, 2.4, 2.4, '#3e4d60');
  } else if (id === 'clapper') {
    g.rotate(.55);
    ellipse(g, 0, -19, 5, 5.2, '#7c5d53', 0, '#e6b779');
    stroke(g, '#a8744f', 6.5, [[0, -15], [0, 14]]);
    stroke(g, '#f0c481', 2, [[2, -13], [2, 13]]);
    ellipse(g, 0, 15, 10, 7.3, '#ad784f', -.1, '#f2c281');
    ellipse(g, 3, 13, 4, 2, '#f5c988', -.2);
  }
  g.restore();
}
