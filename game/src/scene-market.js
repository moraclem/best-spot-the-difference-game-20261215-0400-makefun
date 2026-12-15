// scene-market.js — Set 2, "Market Morning". Stalls, a clock tower,
// bunting overhead, and produce crates in 600 x 540 panel space.

import {
  fillRect, roundedRect, circle, ellipse, triangle, polygon, line,
  verticalGradient, radialGlow, softShadow, cloud, birdSilhouette,
  windowPane, textLabel, clockFace, stripedAwning, buntingString,
  catSilhouette, priceTag,
} from './shapes.js';

function drawBackdrop(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 540, [
    [0, '#a8d3f0'], [0.4, '#d9ecf7'], [0.72, '#f6e8c8'], [1, '#e8d3a8'],
  ]);
  radialGlow(ctx, 84, 70, 90, 'rgba(255,232,160,0.9)', 'rgba(255,232,160,0)');
  circle(ctx, 84, 70, 26, '#ffe9a8');
  cloud(ctx, 470, 56, 0.85, 'rgba(255,255,255,0.92)');
  cloud(ctx, 150, 96, 0.6, 'rgba(255,255,255,0.8)');
  birdSilhouette(ctx, 392, 84, 10, '#4a5a74');
  birdSilhouette(ctx, 424, 102, 8, '#4a5a74');
  fillRect(ctx, 0, 452, 600, 88, '#d9bd8f');
  for (let i = 0; i < 26; i++) {
    ellipse(ctx, (i * 97) % 600, 470 + ((i * 41) % 58), 26, 6, 'rgba(160,125,80,0.35)');
  }
  polygon(ctx, [[0, 452], [600, 452], [600, 466], [0, 466]], '#c8a878');
}

function drawClockTower(ctx, v) {
  fillRect(ctx, 262, 60, 76, 240, '#e3d3b8');
  fillRect(ctx, 262, 60, 14, 240, '#d3bf9e');
  for (let i = 0; i < 6; i++) fillRect(ctx, 262, 150 + i * 26, 76, 3, 'rgba(150,125,90,0.4)');
  triangle(ctx, 252, 62, 348, 62, 300, 8, '#8a5a6e');
  circle(ctx, 300, 16, 6, '#f2c14e');
  const hour = v.has('clock') ? (4.15 / 12) * Math.PI * 2 : (9.0 / 12) * Math.PI * 2;
  const minute = v.has('clock') ? (10 / 60) * Math.PI * 2 : 0;
  clockFace(ctx, 300, 92, 27, hour, minute);
  windowPane(ctx, 288, 150, 24, 40, false, '#7a6a52');
  roundedRect(ctx, 284, 252, 32, 48, 14, '#6e5136');
  fillRect(ctx, 214, 210, 48, 90, '#dcc7a8');
  triangle(ctx, 208, 212, 268, 212, 238, 176, '#a85751');
  windowPane(ctx, 226, 232, 18, 24, true, '#7a6a52');
  fillRect(ctx, 340, 222, 44, 78, '#e8dcc3');
  triangle(ctx, 334, 224, 390, 224, 362, 190, '#5d7a68');
  windowPane(ctx, 352, 242, 18, 24, false, '#7a6a52');
}

function drawStall(ctx, x, y, w, awningA, awningB, counter) {
  fillRect(ctx, x, y, 8, 150, '#6e5136');
  fillRect(ctx, x + w - 8, y, 8, 150, '#6e5136');
  stripedAwning(ctx, x - 12, y - 34, w + 24, 34, awningA, awningB, 8);
  fillRect(ctx, x - 6, y + 96, w + 12, 16, '#8a6a4a');
  fillRect(ctx, x, y + 112, w, 44, counter);
  for (let i = 0; i < 5; i++) fillRect(ctx, x + 8 + i * (w / 5), y + 118, 4, 32, 'rgba(0,0,0,0.16)');
}

function drawCrate(ctx, x, y, fruitColor, leafColor) {
  roundedRect(ctx, x - 34, y - 22, 68, 34, 3, '#a67c52');
  line(ctx, x - 34, y - 10, x + 34, y - 10, 'rgba(80,55,30,0.55)', 3);
  for (let i = 0; i < 6; i++) {
    const fx = x - 24 + (i % 3) * 24;
    const fy = y - 26 - Math.floor(i / 3) * 13;
    circle(ctx, fx, fy, 10, fruitColor);
    ellipse(ctx, fx + 4, fy - 9, 5, 3, leafColor, -0.5);
  }
}

function drawBalloons(ctx, v) {
  const bunch = v.has('balloons')
    ? [[492, 128, '#e4572e'], [528, 116, '#2a9d8f'], [540, 152, '#f2c14e']]
    : [[488, 138, '#e4572e'], [516, 112, '#7d5a80'], [542, 132, '#2a9d8f'], [524, 162, '#f2c14e']];
  for (const [bx, by, color] of bunch) {
    line(ctx, bx, by + 22, 512, 232, 'rgba(60,55,80,0.6)', 1.6);
    ellipse(ctx, bx, by, 19, 23, color);
    ellipse(ctx, bx - 6, by - 8, 6, 9, 'rgba(255,255,255,0.45)');
    triangle(ctx, bx - 4, by + 22, bx + 4, by + 22, bx, by + 28, color);
  }
  fillRect(ctx, 506, 232, 12, 26, '#5d6472');
}

function drawForeground(ctx, v) {
  drawCrate(ctx, 118, 420, v.has('apples') ? '#8fce62' : '#d64545', '#3e7d44');
  drawCrate(ctx, 196, 436, '#f2843c', '#3e7d44');
  drawCrate(ctx, 74, 452, '#f2c14e', '#7a9a3e');
  roundedRect(ctx, 392, 414, 58, 44, 4, '#9a6b42');
  for (let i = 0; i < 4; i++) ellipse(ctx, 402 + i * 13, 412, 9, 13, '#7fb069');
  for (let i = 0; i < 3; i++) {
    roundedRect(ctx, 462 + i * 4, 428 - i * 20, 34, 20, 6, ['#c94f4f', '#e8dcc3', '#5d7a9e'][i]);
  }
  const catColor = v.has('cat') ? '#e8873a' : '#33302e';
  softShadow(ctx, 306, 484, 34, 7);
  catSilhouette(ctx, 306, 464, 1.25, catColor, true);
  if (v.has('cat')) {
    line(ctx, 292, 452, 296, 462, '#b85f1e', 3);
    line(ctx, 304, 450, 308, 460, '#b85f1e', 3);
  }
  const pigeonAt = (px, py, flip) => {
    ellipse(ctx, px, py, 14, 9, '#9aa5b5');
    circle(ctx, px + 12 * flip, py - 8, 6.5, '#7d8aa0');
    triangle(ctx, px + 17 * flip, py - 8, px + 24 * flip, py - 6, px + 17 * flip, py - 4, '#f2a541');
    polygon(ctx, [[px - 12 * flip, py - 2], [px - 26 * flip, py - 8], [px - 24 * flip, py + 3]], '#6e7c92');
    line(ctx, px - 2, py + 8, px - 2, py + 14, '#c94f6e', 2);
    line(ctx, px + 4, py + 8, px + 4, py + 14, '#c94f6e', 2);
  };
  pigeonAt(168, 500, 1);
  pigeonAt(244, 508, -1);
  if (!v.has('pigeons')) pigeonAt(206, 492, 1);
  for (let i = 0; i < 7; i++) circle(ctx, 196 + i * 5, 516 + (i % 2) * 4, 2.2, '#b89a68');
}

function drawParasolAndLantern(ctx, v) {
  line(ctx, 540, 452, 540, 356, '#6e5136', 5);
  const stripes = v.has('parasol') ? ['#2a9d8f', '#f7f2e4'] : ['#e4572e', '#f7f2e4'];
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    polygon(ctx, [
      [540, 392],
      [540 + Math.cos(a1) * 58, 392 + Math.sin(a1) * 40],
      [540 + Math.cos(a2) * 58, 392 + Math.sin(a2) * 40],
    ], stripes[i % 2]);
  }
  circle(ctx, 540, 350, 5, '#f2c14e');
  line(ctx, 486, 252, 486, 292, '#4a4038', 3);
  const lit = !v.has('lantern');
  if (lit) radialGlow(ctx, 486, 312, 44, 'rgba(255,214,120,0.65)', 'rgba(255,214,120,0)');
  roundedRect(ctx, 472, 292, 28, 40, 8, lit ? '#ffd97a' : '#8b93a7');
  fillRect(ctx, 468, 288, 36, 7, '#4a4038');
  fillRect(ctx, 468, 330, 36, 7, '#4a4038');
  line(ctx, 486, 292, 486, 332, 'rgba(74,64,56,0.7)', 2.4);
}

export function drawMarketScene(ctx, variant) {
  drawBackdrop(ctx, variant);
  drawClockTower(ctx, variant);
  const buntingColors = variant.has('bunting')
    ? ['#2a9d8f', '#f2c14e', '#7d5a80', '#e4572e']
    : ['#e4572e', '#f2c14e', '#2a9d8f', '#7d5a80'];
  buntingString(ctx, 30, 128, 300, 148, 34, buntingColors, 9);
  buntingString(ctx, 300, 148, 574, 124, 34, buntingColors, 9);
  drawBalloons(ctx, variant);
  drawStall(ctx, 56, 252, 184, '#c94f4f', '#f7f2e4', '#7a4a3a');
  roundedRect(ctx, 88, 196, 120, 40, 6, '#31556e');
  roundedRect(ctx, 93, 201, 110, 30, 4, '#f7f2e4');
  textLabel(ctx, variant.has('sign') ? 'LEMONS' : 'MELONS', 148, 217, 25, '#31556e');
  for (let i = 0; i < 4; i++) ellipse(ctx, 84 + i * 44, 338, 19, 15, i % 2 ? '#5d8a4e' : '#6fa35c');
  for (let i = 0; i < 4; i++) line(ctx, 84 + i * 44 - 12, 330, 84 + i * 44 + 12, 346, 'rgba(40,80,40,0.5)', 2.4);
  const awningA = variant.has('awning') ? '#3e6fb0' : '#c94f4f';
  drawStall(ctx, 356, 240, 184, awningA, '#f7f2e4', '#31556e');
  for (let i = 0; i < 5; i++) {
    roundedRect(ctx, 376 + i * 34, 306, 24, 34, 5, ['#e8b4b8', '#f2c14e', '#a8d3f0', '#b5d99c', '#e8dcc3'][i]);
    fillRect(ctx, 376 + i * 34, 306, 24, 8, '#6e5136');
  }
  priceTag(ctx, 118, 356, '3');
  priceTag(ctx, 448, 356, '5');
  drawParasolAndLantern(ctx, variant);
  drawForeground(ctx, variant);
}
