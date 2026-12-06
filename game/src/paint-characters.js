import { ellipse, linear, polygon, shape, stroke } from './paint-tools.js';

export function drawWren(g, player, tick) {
  const stride = player.moving ? Math.sin(tick * .42) : 0;
  g.save();
  g.translate(player.x, player.y);
  ellipse(g, 2, 2, 36, 6, '#192631a8');
  g.scale(player.facing, 1);
  for (const [x, phase] of [[-12, -1], [10, 1]]) {
    const step = stride * 8 * phase;
    stroke(g, '#3c3e48', 10, [[x, -26], [x + step * .5, -12], [x + step, -3]]);
    shape(g, '#292b36', p => { p.moveTo(x + step - 5, -11); p.lineTo(x + step + 6, -11); p.quadraticCurveTo(x + step + 21, -4, x + step + 13, 0); p.lineTo(x + step - 5, 0); p.closePath(); }, '#534650');
  }
  g.translate(0, -Math.abs(stride) * 3);
  const yellow = linear(g, -39, -58, 35, -40, [[0, '#9c5c42'], [.32, '#d59051'], [.66, '#e6ad60'], [1, '#f9ce7b']]);
  shape(g, yellow, p => {
    p.moveTo(-17, -82); p.quadraticCurveTo(2, -91, 16, -78);
    p.bezierCurveTo(22, -66, 24, -51, 39, -24); p.quadraticCurveTo(9, -12, -34, -23);
    p.bezierCurveTo(-24, -44, -32, -64, -17, -82);
  }, '#46383d', 2);
  shape(g, null, p => { p.moveTo(16, -76); p.quadraticCurveTo(23, -49, 38, -25); }, '#ffe0a2', 2.1);
  stroke(g, '#97594294', 2, [[-13, -73], [-9, -48], [-16, -23]]);
  stroke(g, '#93594199', 1.5, [[4, -66], [8, -48], [17, -26]]);
  stroke(g, '#f7cc7884', 2, [[-16, -55], [-15, -47], [-23, -30]]);
  shape(g, '#76494c', p => { p.moveTo(-12, -84); p.quadraticCurveTo(4, -78, 19, -83); p.lineTo(15, -73); p.lineTo(-9, -77); p.closePath(); });
  shape(g, '#c18450', p => { p.moveTo(-17, -78); p.quadraticCurveTo(-40, -78, -46, -62); p.lineTo(-40, -52); p.quadraticCurveTo(-30, -55, -19, -62); }, '#6c4843', 1.6);
  ellipse(g, -45, -59, 6, 5, '#e9ae86');
  ellipse(g, 3, -95, 20, 24, '#dda15e', .24, '#62474a');
  shape(g, '#f0b68b', p => { p.moveTo(8, -111); p.quadraticCurveTo(21, -110, 21, -97); p.lineTo(25, -93); p.lineTo(20, -91); p.quadraticCurveTo(19, -81, 5, -84); p.lineTo(2, -103); p.closePath(); });
  shape(g, '#4e3b40', p => { p.moveTo(-10, -105); p.quadraticCurveTo(0, -118, 18, -110); p.quadraticCurveTo(14, -104, 6, -103); p.lineTo(7, -89); p.lineTo(-2, -85); p.closePath(); });
  ellipse(g, 17, -99, 1.5, 1.2, '#322d36');
  shape(g, '#e6ab63', p => { p.moveTo(17, -111); p.quadraticCurveTo(-8, -127, -17, -102); p.quadraticCurveTo(-21, -85, -6, -81); p.lineTo(4, -87); p.quadraticCurveTo(-3, -105, 17, -111); }, '#6c4c48', 1.2);
  stroke(g, '#f8d48d', 1.6, [[-15, -98], [-12, -108], [-5, -115], [6, -115]]);
  shape(g, null, p => { p.moveTo(-38, -147); p.lineTo(-47, -58); p.quadraticCurveTo(-50, -47, -57, -53); p.quadraticCurveTo(-61, -58, -57, -63); }, '#292a37', 3.7);
  const cloth = linear(g, -105, -142, 34, -152, [[0, '#303444'], [.4, '#464350'], [.67, '#292b3a'], [1, '#353340']]);
  shape(g, cloth, p => {
    p.moveTo(-110, -137); p.bezierCurveTo(-82, -177, -61, -186, -38, -187);
    p.bezierCurveTo(-12, -187, 10, -174, 35, -147); p.quadraticCurveTo(13, -154, -2, -140);
    p.quadraticCurveTo(-21, -148, -38, -135); p.quadraticCurveTo(-59, -144, -73, -134);
    p.quadraticCurveTo(-91, -141, -110, -137);
  }, '#2a2936', 2.1);
  for (const [edge, bend] of [[-73, -65], [-38, -39], [-2, -19]]) {
    shape(g, null, p => { p.moveTo(-38, -185); p.quadraticCurveTo(bend, -169, edge, -139); }, '#b279686a', 1.4);
  }
  shape(g, null, p => { p.moveTo(-62, -181); p.bezierCurveTo(-34, -192, -5, -184, 30, -151); }, '#e9bb91', 2);
  ellipse(g, -38, -187, 2.8, 3.5, '#9c786a');
  g.restore();
}

export function drawCorwick(g, x = 976, y = 509, tick = 0) {
  g.save();
  g.translate(x, y);
  ellipse(g, 1, 3, 43, 8, '#29313c99');
  for (const [a, b] of [[-12, -19], [17, 21]]) {
    stroke(g, '#343544', 13, [[a, -49], [a + 4, -23], [b, -3]]);
    shape(g, '#292d38', p => { p.moveTo(b - 6, -11); p.lineTo(b + 7, -10); p.lineTo(b + 9, 0); p.lineTo(b - 22, 1); p.quadraticCurveTo(b - 24, -6, b - 6, -11); }, '#544753');
  }
  const coat = linear(g, -43, -123, 46, -111, [[0, '#b2a289'], [.16, '#707579'], [.41, '#485b66'], [.8, '#31414f'], [1, '#334652']]);
  g.translate(0, Math.sin(tick / 51) * 1.15);
  shape(g, coat, p => {
    p.moveTo(-25, -144); p.bezierCurveTo(-2, -157, 23, -135, 32, -111);
    p.bezierCurveTo(32, -85, 30, -63, 44, -39); p.quadraticCurveTo(9, -26, -40, -38);
    p.quadraticCurveTo(-29, -75, -35, -111); p.quadraticCurveTo(-37, -129, -25, -144);
  }, '#2b3442', 2.2);
  shape(g, null, p => { p.moveTo(-25, -143); p.quadraticCurveTo(-42, -132, -33, -102); p.quadraticCurveTo(-28, -74, -38, -42); }, '#d9b58b', 1.75);
  polygon(g, '#34424e', [[-21, -139], [-10, -114], [-25, -118], [-20, -100], [-31, -89], [-31, -125]], '#6b7373');
  shape(g, null, p => { p.moveTo(-13, -110); p.bezierCurveTo(-8, -86, -18, -62, -16, -38); }, '#8a8b82', 1.1);
  for (let i = 0; i < 3; i++) ellipse(g, -11, -88 + i * 13, 1.8, 2.5, '#b19879');
  shape(g, '#506471', p => { p.moveTo(8, -132); p.bezierCurveTo(27, -128, 24, -91, 11, -81); p.quadraticCurveTo(-2, -81, -16, -90); p.lineTo(-7, -100); p.lineTo(7, -98); p.closePath(); }, '#3b4c59', 1.5);
  shape(g, '#c79e81', p => { p.moveTo(-34, -182); p.quadraticCurveTo(-5, -186, -4, -160); p.lineTo(-14, -145); p.quadraticCurveTo(-26, -145, -32, -153); p.lineTo(-42, -153); p.lineTo(-46, -158); p.lineTo(-39, -162); p.closePath(); });
  shape(g, '#aaabad', p => { p.moveTo(-8, -167); p.lineTo(-18, -147); p.lineTo(-32, -141); p.lineTo(-44, -148); p.lineTo(-34, -152); p.lineTo(-25, -159); p.lineTo(-18, -158); p.closePath(); }, '#666e78');
  stroke(g, '#5a4449', 1.7, [[-41, -164], [-36, -166], [-30, -165]]);
  const felt = linear(g, -49, -202, 10, -173, [[0, '#70616a'], [.45, '#504853'], [1, '#393a48']]);
  shape(g, felt, p => { p.moveTo(-48, -179); p.lineTo(-43, -201); p.quadraticCurveTo(-35, -207, -25, -200); p.quadraticCurveTo(-17, -205, -6, -197); p.lineTo(8, -175); p.closePath(); }, '#383742', 2);
  shape(g, '#423a49', p => { p.moveTo(-68, -177); p.quadraticCurveTo(-28, -187, 29, -175); p.quadraticCurveTo(37, -167, 7, -167); p.quadraticCurveTo(-42, -171, -68, -171); p.closePath(); }, '#292d39', 1.65);
  stroke(g, '#daa481bf', 1.6, [[-67, -176], [-43, -180], [-17, -181], [9, -177]]);
  stroke(g, '#3c313e', 5.1, [[-51, -6], [-36, -177]]);
  stroke(g, '#dfad80', 1.3, [[-52, -9], [-37, -176]]);
  shape(g, null, p => { p.moveTo(-36, -174); p.quadraticCurveTo(-29, -198, -49, -190); p.lineTo(-53, -178); }, '#4b3c46', 3.3);
  ellipse(g, -43, -92, 7, 5, '#c5977c', .31, '#654d53');
  g.restore();
}

export function drawPell(g, x, y, tick, flight = 0) {
  g.save();
  g.translate(x, y);
  if (flight) g.rotate(-.11);
  const bob = Math.sin(tick / 36) * 1.4;
  for (const dx of [-8, 7]) {
    stroke(g, '#ca8e6c', 2.2, [[dx, -15], [dx + 2, -2], [dx + 11, 0]]);
    stroke(g, '#ecad77', 1.4, [[dx + 2, -2], [dx - 3, 0]]);
  }
  g.translate(0, bob);
  polygon(g, '#4b5265', [[-16, -30], [-51, -34], [-42, -26], [-52, -22], [-6, -20]], '#756d79');
  const feathers = linear(g, -16, -53, -6, -13, [[0, '#fff0ce'], [.43, '#d9d4c7'], [1, '#8b9aaa']]);
  shape(g, feathers, p => {
    p.moveTo(-34, -26); p.quadraticCurveTo(-13, -47, 1, -42); p.quadraticCurveTo(0, -69, 19, -65);
    p.bezierCurveTo(42, -65, 31, -41, 33, -35); p.bezierCurveTo(37, -9, -11, -6, -34, -26);
  }, '#827e86', 1.4);
  if (flight) {
    const wing = Math.sin(tick * .58) * 23;
    shape(g, '#b9bdc1', p => { p.moveTo(-13, -29); p.quadraticCurveTo(-37, -58 - wing, -79, -44 - wing); p.quadraticCurveTo(-81, -33 - wing, -57, -20 - wing); p.lineTo(-22, -20); p.closePath(); }, '#5d6578', 2);
  } else {
    shape(g, '#929ba8', p => { p.moveTo(-29, -31); p.quadraticCurveTo(-10, -46, 16, -33); p.quadraticCurveTo(9, -19, -13, -21); p.closePath(); }, '#737d8c');
    for (let i = 0; i < 6; i++) stroke(g, '#e0dbd168', 1, [[-25 + i * 4, -32], [-13 + i * 4, -28], [-8 + i * 3, -25]]);
  }
  polygon(g, '#df9d61', [[30, -53], [47, -50], [54, -44], [32, -44]], '#895f59', 1.2);
  stroke(g, '#ac6855', 1, [[34, -47], [50, -45]]);
  ellipse(g, 24, -54, 4.4, 4.8, '#392e42', -.38);
  ellipse(g, 25, -55, 1.3, 1.3, '#f5bf80');
  stroke(g, '#fce6be', 1.3, [[7, -61], [14, -65], [24, -64], [29, -61]]);
  g.restore();
}
