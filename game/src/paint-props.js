import { box, ellipse, glow, linear, polygon, shape, stroke } from './paint-tools.js';

function timber(g, x, y, w, h, slant = 0) {
  const tone = linear(g, x, y, x + w, y, [[0, '#262932'], [.3, '#513d40'], [.8, '#49343a'], [1, '#b48061']]);
  polygon(g, tone, [[x, y], [x + w, y - 2], [x + w + slant, y + h], [x + slant, y + h]], '#272835', 1.5);
  for (let i = 0; i < 5; i++) {
    const n = x + w * (.19 + i * .14), length = h * (.34 + (i * 13 % 4) * .13);
    stroke(g, i % 2 ? '#eebd8c45' : '#271e2f7d', .8, [[n, y + i * 7], [n + slant * .35 + 1, y + length * .43], [n + slant * .7, y + length]]);
  }
}

function ironNail(g, x, y) {
  ellipse(g, x, y, 3, 2.7, '#252834', -.3, '#ddab7970');
}

export function drawBell(g, flags, tick, ringing) {
  ellipse(g, 822, 479, 98, 10, '#1a253662');
  timber(g, 730, 136, 27, 340, -13);
  timber(g, 897, 136, 24, 340, 8);
  polygon(g, '#583d40', [[744, 256], [787, 147], [807, 143], [754, 287]], '#272632', 2);
  polygon(g, '#50383b', [[906, 259], [854, 149], [838, 147], [896, 286]], '#282735', 2);
  stroke(g, '#d7a171aa', 1.3, [[748, 255], [789, 151], [802, 148]]);
  stroke(g, '#dd9e6b86', 1.2, [[857, 151], [903, 249]]);
  polygon(g, '#4e393f', [[694, 140], [737, 114], [825, 98], [905, 115], [942, 138], [906, 153], [741, 155]], '#262735', 2);
  polygon(g, '#77504e', [[694, 140], [737, 114], [825, 98], [905, 115], [942, 138], [824, 126]], '#b57b69', 1.2);
  for (let i = 0; i < 19; i++) {
    const x = 705 + i * 12, peak = 101 + Math.abs(x - 824) * .31;
    stroke(g, i % 2 ? '#e5ab745e' : '#392a418e', 1.1, [[x + (x - 824) * -.13, peak], [x, 126 + Math.abs(x - 824) * .102]]);
  }
  for (const x of [744, 905]) for (const y of [147, 267, 455]) ironNail(g, x, y);
  g.save();
  g.translate(821, 153);
  if (ringing) g.rotate(Math.sin(ringing * .19) * Math.max(0, 1 - ringing / 145) * .18);
  stroke(g, '#352c32', 6, [[0, -7], [0, 35]]);
  const bronze = linear(g, -55, 54, 57, 84, [[0, '#442f37'], [.25, '#885646'], [.49, '#be825c'], [.64, '#785044'], [.86, '#452e38'], [1, '#e5ae73']]);
  if (flags.bell !== 'empty') {
    stroke(g, '#2d2630', 5, [[0, 91], [3, 126]]);
    ellipse(g, 3, 127, 9, 7, '#704638', .12, '#f2b77a');
  }
  shape(g, bronze, p => {
    p.moveTo(-60, 110); p.bezierCurveTo(-34, 93, -37, 43, -21, 38);
    p.bezierCurveTo(-11, 34, -8, 30, 0, 28); p.bezierCurveTo(9, 30, 17, 33, 23, 39);
    p.bezierCurveTo(40, 52, 30, 89, 56, 106); p.quadraticCurveTo(14, 123, -60, 110);
  }, '#382733', 2);
  shape(g, null, p => { p.moveTo(18, 40); p.bezierCurveTo(35, 57, 26, 88, 48, 104); }, '#f8c185', 2);
  shape(g, null, p => { p.moveTo(-51, 103); p.quadraticCurveTo(1, 111, 49, 101); }, '#edb27a9c', 2.4);
  ellipse(g, -1, 111, 56, 7, '#352835', -.033, '#aa725c');
  ellipse(g, -2, 112, 45, 3.5, '#241f2c', -.033);
  if (flags.bell !== 'empty') ellipse(g, 2, 116, 6, 4, '#c79261');
  g.restore();
  const pull = ringing ? Math.sin(tick * .18) * 4 : 0;
  shape(g, null, p => { p.moveTo(838, 268); p.bezierCurveTo(827, 329, 864 + pull, 370, 844 + pull, 423); p.bezierCurveTo(831 + pull, 438, 831 + pull, 412, 844 + pull, 415); }, '#443642', 3);
  shape(g, null, p => { p.moveTo(840, 268); p.bezierCurveTo(829, 329, 866 + pull, 370, 846 + pull, 422); }, '#f0bd8991', 1);
}

export function drawLantern(g, flags, tick, flicker) {
  timber(g, 677, 231, 16, 250, -4);
  shape(g, null, p => { p.moveTo(685, 257); p.lineTo(685, 207); p.quadraticCurveTo(684, 183, 702, 188); p.quadraticCurveTo(720, 192, 706, 205); }, '#41323a', 6);
  stroke(g, '#dd9e67', 1.2, [[687, 235], [687, 205], [693, 191], [704, 190]]);
  const light = (flags.litLamp ? .95 : .71) + .06 * Math.sin(tick * .29 + flicker);
  g.fillStyle = glow(g, 706, 237, 91 * light, '#ffcc83c7', 'transparent', '#f3a95a55');
  g.fillRect(613, 145, 187, 183);
  polygon(g, '#342d39', [[686, 222], [699, 209], [712, 209], [724, 222]]);
  polygon(g, '#ffbd70', [[688, 224], [722, 224], [717, 252], [694, 252]], '#513337', 3);
  ellipse(g, 705, 237, 6, 10 + light * 3, '#fff2b5');
  stroke(g, '#603e3b', 2.5, [[699, 224], [699, 250]]);
  stroke(g, '#603e3b', 2.5, [[714, 225], [711, 250]]);
  polygon(g, '#392c39', [[690, 250], [720, 250], [714, 259], [697, 259]]);
  ellipse(g, 683, 476, 21, 5, '#392d3b');
}

export function drawNotice(g) {
  timber(g, 424, 332, 15, 155, -3);
  polygon(g, '#543c43', [[378, 325], [478, 311], [490, 411], [389, 425]], '#332c38', 3);
  g.save();
  g.translate(436, 370);
  g.rotate(-.124);
  polygon(g, '#dcb78a', [[-43, -39], [39, -43], [43, 39], [36, 35], [26, 42], [-41, 40]], '#b8946e', 1);
  stroke(g, '#9a735b', .8, [[-35, -32], [34, -34], [36, 30], [-34, 33], [-35, -32]]);
  g.fillStyle = '#4b4142';
  g.font = 'bold 13px Georgia';
  g.textAlign = 'center';
  g.fillText('TIDE NOTICE', 0, -17);
  g.font = 'bold 22px Georgia';
  g.fillText('PELL', 0, 7);
  stroke(g, '#654d48', 1, [[-23, 15], [24, 15]]);
  stroke(g, '#654d48', 1, [[-19, 22], [21, 22]]);
  ironNail(g, 0, -35);
  g.restore();
}

export function drawEelPot(g, flags) {
  shape(g, null, p => { p.moveTo(606, 511); p.bezierCurveTo(615, 474, 563, 480, 565, 497); p.bezierCurveTo(570, 514, 646, 494, 618, 467); }, '#c7a487', 2.4);
  ellipse(g, 565, 477, 46, 14, '#26323b', -.12);
  if (!flags.eelDone) {
    const weave = linear(g, 528, 456, 594, 494, [[0, '#ae815e'], [.48, '#66514a'], [1, '#302e38']]);
    shape(g, weave, p => { p.moveTo(526, 466); p.bezierCurveTo(529, 447, 597, 447, 604, 465); p.lineTo(592, 488); p.quadraticCurveTo(561, 505, 533, 485); p.closePath(); }, '#382e38', 2);
    for (let i = 0; i < 11; i++) stroke(g, '#d8ab756b', 1.5, [[531 + i * 6.4, 460], [539 + i * 5, 486 + Math.sin(i * .31) * 5]]);
    for (let i = 0; i < 6; i++) ellipse(g, 565, 462 + i * 4, 38 - i, 7, 'transparent', -.045, '#372d39a1');
    ellipse(g, 565, 456, 35, 9, '#554a48', 0, '#c19b72');
    ellipse(g, 566, 457, 23, 4, '#262e37');
  } else {
    ellipse(g, 565, 475, 33, 7, '#344a55', -.11, '#a3a897');
    ellipse(g, 566, 474, 20, 4, '#4a6570', -.11, '#82999b');
  }
}

export function drawNest(g, paid) {
  timber(g, 162, 360, 33, 134, -5);
  ellipse(g, 178, 360, 21, 7, '#947261', -.09, '#cca284');
  for (let i = 0; i < 36; i++) {
    const x = 161 + i * 17 % 35, y = 343 + i * 11 % 21;
    shape(g, null, p => { p.moveTo(x - 36 + i % 11, y - i % 8); p.quadraticCurveTo(x, y + 12, x + 24 + i % 17, y - i % 7); }, ['#433645', '#987258', '#cf9c6e', '#715047'][i % 4], 1.5);
  }
  if (!paid) {
    stroke(g, '#aa744a', 5, [[190, 352], [200, 342], [204, 336]]);
    ellipse(g, 202, 339, 8, 4, '#f7c479', -.43, '#ffe0a2');
  }
}

export function drawFerry(g, clearing, tick) {
  g.save();
  g.translate(1140 + clearing * 25, 451 - clearing * 44 + Math.sin(tick / 51) * 2);
  g.scale(1 - clearing * .28, 1 - clearing * .28);
  g.translate(-1140, -451);
  ellipse(g, 1140, 459, 121, 12, '#233b4a96');
  shape(g, null, p => { p.moveTo(1016, 461); p.bezierCurveTo(1080, 473, 1169, 463, 1270, 450); }, '#b1c3ad8f', 2);
  stroke(g, '#433842', 5, [[1152, 320], [1139, 435]]);
  stroke(g, '#c19a80', 1.2, [[1154, 320], [1141, 433]]);
  const sail = linear(g, 1136, 332, 1209, 409, [[0, '#efd0a6'], [.55, '#af8d82'], [1, '#867780']]);
  shape(g, sail, p => { p.moveTo(1157, 331); p.quadraticCurveTo(1166, 368, 1228, 418); p.quadraticCurveTo(1196, 410, 1143, 415); p.quadraticCurveTo(1159, 382, 1157, 331); }, '#62515b', 1.3);
  shape(g, null, p => { p.moveTo(1158, 348); p.quadraticCurveTo(1192, 402, 1215, 413); }, '#f6d3a781', 1.5);
  polygon(g, '#b79c8b', [[1173, 383], [1190, 380], [1202, 398], [1180, 397]], '#837077');
  stroke(g, '#584954', 1, [[1180, 388], [1187, 386], [1194, 390]]);
  stroke(g, '#c5a88b99', 1, [[1150, 326], [1076, 431], [1218, 423], [1150, 326]]);
  const hull = linear(g, 1090, 419, 1090, 473, [[0, '#668271'], [.43, '#3a655e'], [1, '#203c4f']]);
  shape(g, hull, p => { p.moveTo(1030, 430); p.quadraticCurveTo(1111, 449, 1259, 416); p.quadraticCurveTo(1246, 459, 1196, 470); p.quadraticCurveTo(1065, 478, 1043, 453); p.closePath(); }, '#263745', 2.5);
  shape(g, null, p => { p.moveTo(1035, 436); p.quadraticCurveTo(1126, 455, 1252, 424); }, '#d7aa76', 2.7);
  shape(g, null, p => { p.moveTo(1051, 451); p.quadraticCurveTo(1104, 473, 1238, 443); }, '#88a39785', 1.5);
  g.fillStyle = '#e5c297';
  g.font = 'italic bold 14px Georgia';
  g.fillText('Moth', 1191, 452);
  if (clearing < .08) shape(g, null, p => { p.moveTo(1041, 439); p.quadraticCurveTo(1036, 478, 1021, 479); }, '#55424a', 2.7);
  g.restore();
}

export function drawForeground(g) {
  for (const [x, y, lean] of [[19, 472, -12], [1245, 512, 11]]) {
    timber(g, x, y, 40, 179, lean);
    ellipse(g, x + 20, y, 21, 8, '#8e695d', -.11, '#ca8d6a86');
    ellipse(g, x + 19, y + 1, 12, 4, '#715757', -.11, '#ad816768');
    for (let j = 0; j < 5; j++) ellipse(g, x + 19, y + 37 + j * 3, 23, 5, 'transparent', -.09, j % 2 ? '#b2876c' : '#473d45');
  }
  for (const [x, y, sign] of [[28, 524, 1], [1256, 562, -1]]) {
    for (const [offset, width, color] of [[0, 9, '#413341'], [-2, 2, '#bc9274'], [2, 1, '#8d6c60']]) {
      shape(g, null, p => { p.moveTo(x, y + offset); p.quadraticCurveTo(x + sign * 20, y + 51 + offset, x - sign * 62, y + 87 + offset); }, color, width);
    }
  }
}
