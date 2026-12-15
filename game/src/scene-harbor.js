// scene-harbor.js — Set 1, "Harbor Dawn". Draws the whole panel in
// 600 x 540 space. The variant set names which differences are switched
// on (the right-hand picture); an empty set draws the original.

import {
  fillRect, roundedRect, circle, ellipse, triangle, polygon, line,
  verticalGradient, radialGlow, softShadow, cloud, birdSilhouette,
  windowPane, textLabel, lampPost,
} from './shapes.js';

function drawSky(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 320, [
    [0, '#7fb2e5'], [0.45, '#c9d9ee'], [0.78, '#f7d9b0'], [1, '#f9c489'],
  ]);
  radialGlow(ctx, 468, 168, 120, 'rgba(255,214,140,0.85)', 'rgba(255,214,140,0)');
  circle(ctx, 468, 168, 34, '#ffdf9e');
  circle(ctx, 468, 168, 27, '#ffeec2');
  cloud(ctx, 210, 62, 1.0, 'rgba(255,255,255,0.92)');
  cloud(ctx, 520, 54, 0.8, 'rgba(255,255,255,0.85)');
  cloud(ctx, 392, 118, 0.62, 'rgba(255,244,224,0.9)');
  cloud(ctx, 66, 150, 0.55, 'rgba(255,255,255,0.7)');
  const birds = v.has('birds')
    ? [[306, 84, 13], [348, 66, 11], [382, 92, 9]]
    : [[292, 90, 12], [322, 70, 14], [352, 88, 11], [378, 64, 10], [404, 84, 9]];
  for (const [bx, by, bs] of birds) birdSilhouette(ctx, bx, by, bs, '#3c4a63');
}

function drawFarShore(ctx) {
  polygon(ctx, [[0, 302], [120, 268], [250, 292], [380, 262], [600, 296], [600, 330], [0, 330]], '#8aa3b8');
  polygon(ctx, [[0, 316], [180, 290], [360, 310], [600, 300], [600, 336], [0, 336]], '#7490a8');
}

function drawSea(ctx) {
  verticalGradient(ctx, 0, 318, 600, 140, [
    [0, '#5d93b8'], [0.5, '#4a7fa8'], [1, '#38688f'],
  ]);
  for (let i = 0; i < 46; i++) {
    const wx = (i * 83) % 580 + 8;
    const wy = 330 + ((i * 37) % 112);
    const len = 14 + (i % 4) * 7;
    line(ctx, wx, wy, wx + len, wy, i % 3 === 0 ? 'rgba(255,220,160,0.55)' : 'rgba(255,255,255,0.35)', 2.4);
  }
  for (let i = 0; i < 9; i++) {
    const rx = 440 + (i % 3) * 26 - 20;
    const ry = 330 + i * 13;
    line(ctx, rx, ry, rx + 34 - i * 2, ry, 'rgba(255,205,120,0.65)', 3);
  }
}

function drawLighthouse(ctx, v) {
  polygon(ctx, [[34, 452], [66, 392], [104, 378], [150, 394], [178, 452]], '#5d6472');
  polygon(ctx, [[52, 452], [86, 404], [128, 410], [158, 452]], '#6e7684');
  ellipse(ctx, 70, 448, 34, 9, 'rgba(255,255,255,0.5)');
  ellipse(ctx, 150, 450, 30, 8, 'rgba(255,255,255,0.45)');
  const towerX = 104;
  const stripes = ['#e8e3d5', '#c94f4f', '#e8e3d5', '#c94f4f', '#e8e3d5'];
  for (let i = 0; i < 5; i++) {
    const topY = 128 + i * 52;
    const topW = 30 + i * 3.4;
    const botW = 30 + (i + 1) * 3.4;
    polygon(ctx, [
      [towerX - topW / 2, topY], [towerX + topW / 2, topY],
      [towerX + botW / 2, topY + 52], [towerX - botW / 2, topY + 52],
    ], stripes[i]);
  }
  windowPane(ctx, towerX - 7, 196, 14, 20, true, '#4a4038');
  windowPane(ctx, towerX - 7, 300, 14, 20, false, '#4a4038');
  roundedRect(ctx, towerX - 13, 356, 26, 34, 10, '#5b4632');
  fillRect(ctx, towerX - 26, 116, 52, 12, '#3c4a63');
  for (let i = 0; i < 6; i++) fillRect(ctx, towerX - 24 + i * 9, 104, 3, 13, '#3c4a63');
  const lit = !v.has('lamp');
  if (lit) radialGlow(ctx, towerX, 92, 66, 'rgba(255,226,150,0.8)', 'rgba(255,226,150,0)');
  roundedRect(ctx, towerX - 15, 76, 30, 32, 4, lit ? '#ffe9a8' : '#54617a');
  line(ctx, towerX, 76, towerX, 108, '#3c4a63', 3);
  triangle(ctx, towerX - 22, 78, towerX + 22, 78, towerX, 56, '#b23a48');
  line(ctx, towerX, 56, towerX, 38, '#3c4a63', 3);
  if (!v.has('flag')) {
    polygon(ctx, [[towerX, 38], [towerX + 34, 46], [towerX, 56]], '#e4572e');
  }
}

function drawSailboat(ctx, x, y, scale, sailColor, hullColor) {
  softShadow(ctx, x, y + 16 * scale, 44 * scale, 7 * scale);
  polygon(ctx, [[x - 42 * scale, y], [x + 42 * scale, y], [x + 30 * scale, y + 17 * scale], [x - 30 * scale, y + 17 * scale]], hullColor);
  fillRect(ctx, x - 42 * scale, y - 4 * scale, 84 * scale, 5 * scale, '#f2e8d5');
  line(ctx, x, y, x, y - 78 * scale, '#5b4632', 3.4 * scale);
  polygon(ctx, [[x + 3 * scale, y - 76 * scale], [x + 3 * scale, y - 6 * scale], [x + 38 * scale, y - 6 * scale]], sailColor);
  polygon(ctx, [[x - 3 * scale, y - 68 * scale], [x - 3 * scale, y - 6 * scale], [x - 30 * scale, y - 6 * scale]], '#f7f2e4');
  polygon(ctx, [[x, y - 78 * scale], [x + 16 * scale, y - 73 * scale], [x, y - 67 * scale]], '#2a9d8f');
}

function drawShoreHouses(ctx, v) {
  const houses = [
    { x: 470, y: 300, w: 58, h: 52, wall: '#e8dcc3', roof: '#a85751' },
    { x: 524, y: 286, w: 66, h: 66, wall: '#f0e6cf', roof: '#7d5a80' },
    { x: 566, y: 312, w: 46, h: 42, wall: '#dcc7a8', roof: '#5d7a68' },
  ];
  for (const house of houses) {
    fillRect(ctx, house.x - house.w / 2, house.y - house.h, house.w, house.h, house.wall);
    triangle(ctx, house.x - house.w / 2 - 7, house.y - house.h, house.x + house.w / 2 + 7, house.y - house.h, house.x, house.y - house.h - 30, house.roof);
  }
  windowPane(ctx, 458, 262, 15, 18, true, '#6b5744');
  windowPane(ctx, 484, 262, 15, 18, false, '#6b5744');
  windowPane(ctx, 516, 238, 16, 20, !v.has('window'), '#6b5744');
  windowPane(ctx, 540, 238, 16, 20, true, '#6b5744');
  windowPane(ctx, 516, 272, 16, 20, true, '#6b5744');
  roundedRect(ctx, 540, 278, 17, 30, 7, '#7a4a3a');
  windowPane(ctx, 558, 284, 13, 15, true, '#6b5744');
  for (let i = 0; i < 4; i++) circle(ctx, 452 + i * 9, 316, 4, i % 2 ? '#e88bb0' : '#f2c14e');
  fillRect(ctx, 430, 300, 170, 8, '#8a7358');
}

function drawDock(ctx, v) {
  polygon(ctx, [[0, 540], [0, 446], [600, 430], [600, 540]], '#8a6a4a');
  for (let i = 0; i < 9; i++) {
    const py = 452 + i * 11;
    line(ctx, 0, py, 600, py - 14, 'rgba(70,48,28,0.45)', 2.4);
  }
  for (let i = 0; i < 12; i++) {
    line(ctx, 24 + i * 50, 444, 6 + i * 50, 540, 'rgba(70,48,28,0.3)', 2);
  }
  for (const px of [40, 302, 566]) {
    fillRect(ctx, px - 7, 398, 14, 58, '#6e5136');
    ellipse(ctx, px, 398, 9, 4, '#8a6a4a');
  }
  line(ctx, 47, 412, 295, 424, 'rgba(240,230,205,0.8)', 3);
  line(ctx, 309, 424, 559, 410, 'rgba(240,230,205,0.8)', 3);
  lampPost(ctx, 66, 446, 64, true);
  lampPost(ctx, 556, 440, 60, false);
  const barrelAt = (bx, by) => {
    roundedRect(ctx, bx - 17, by - 40, 34, 42, 9, '#9a6b42');
    fillRect(ctx, bx - 17, by - 30, 34, 5, '#5d4630');
    fillRect(ctx, bx - 17, by - 12, 34, 5, '#5d4630');
    ellipse(ctx, bx, by - 40, 17, 5, '#b58556');
  };
  barrelAt(140, 486);
  barrelAt(212, 490);
  if (!v.has('barrels')) barrelAt(176, 474);
  roundedRect(ctx, 238, 470, 52, 40, 3, '#a67c52');
  line(ctx, 238, 470, 290, 510, 'rgba(80,55,30,0.6)', 3);
  line(ctx, 290, 470, 238, 510, 'rgba(80,55,30,0.6)', 3);
  roundedRect(ctx, 246, 438, 40, 32, 3, '#b98a5e');
  for (let i = 0; i < 5; i++) ellipse(ctx, 252 + i * 8, 440, 6, 4, '#c8d6dd');
  ellipse(ctx, 352, 502, 30, 9, '#cbb489');
  ellipse(ctx, 352, 502, 20, 6, '#b39a6d');
  ellipse(ctx, 352, 502, 10, 3.4, '#8a7350');
  circle(ctx, 402, 486, 13, '#e4572e');
  fillRect(ctx, 389, 482, 26, 7, '#f7f2e4');
  circle(ctx, 430, 496, 10, '#2a9d8f');
  fillRect(ctx, 420, 493, 20, 6, '#f7f2e4');
}

function drawSignAndGull(ctx, v) {
  fillRect(ctx, 464, 420, 8, 66, '#6e5136');
  roundedRect(ctx, 414, 398, 108, 42, 7, '#31556e');
  roundedRect(ctx, 419, 403, 98, 32, 5, '#f2e8d5');
  textLabel(ctx, v.has('sign') ? 'PIER 6' : 'PIER 9', 468, 420, 27, '#31556e');
  if (!v.has('gull')) {
    ellipse(ctx, 302, 388, 17, 11, '#f7f7f2');
    circle(ctx, 316, 378, 8.5, '#f7f7f2');
    triangle(ctx, 323, 376, 336, 380, 323, 384, '#f2a541');
    circle(ctx, 318, 376, 1.9, '#26303e');
    polygon(ctx, [[288, 384], [268, 392], [290, 394]], '#c9d2da');
    line(ctx, 300, 398, 300, 406, '#f2a541', 2.6);
    line(ctx, 307, 398, 307, 406, '#f2a541', 2.6);
  }
}

export function drawHarborScene(ctx, variant) {
  drawSky(ctx, variant);
  drawFarShore(ctx);
  drawSea(ctx);
  drawSailboat(ctx, 238, 356, 0.62, '#f7f2e4', '#7d5a80');
  drawSailboat(ctx, 396, 330, 0.95, variant.has('sail') ? '#f2843c' : '#fdfaf0', '#31556e');
  polygon(ctx, [[96, 420], [150, 420], [140, 436], [106, 436]], '#a85751');
  line(ctx, 123, 420, 123, 392, '#5b4632', 3);
  drawShoreHouses(ctx, variant);
  drawLighthouse(ctx, variant);
  drawDock(ctx, variant);
  drawSignAndGull(ctx, variant);
}
