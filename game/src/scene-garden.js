// scene-garden.js — Set 3, "Garden Tea Party". A laden table under a
// parasol, hedges, sunflowers, and a cat supervising from the grass.

import {
  fillRect, roundedRect, circle, ellipse, triangle, polygon, line,
  verticalGradient, radialGlow, softShadow, cloud, birdSilhouette,
  roundTree, flowerPatch, catSilhouette, textLabel,
} from './shapes.js';

function drawBackdrop(ctx) {
  verticalGradient(ctx, 0, 0, 600, 300, [
    [0, '#8ec9ee'], [0.6, '#cdeaf7'], [1, '#eaf6e3'],
  ]);
  radialGlow(ctx, 540, 62, 84, 'rgba(255,236,170,0.9)', 'rgba(255,236,170,0)');
  circle(ctx, 540, 62, 25, '#ffe9a8');
  cloud(ctx, 120, 54, 0.9, 'rgba(255,255,255,0.94)');
  cloud(ctx, 356, 44, 0.7, 'rgba(255,255,255,0.88)');
  birdSilhouette(ctx, 262, 84, 9, '#4a5a74');
  birdSilhouette(ctx, 292, 98, 7, '#4a5a74');
  verticalGradient(ctx, 0, 300, 600, 240, [
    [0, '#8fce62'], [0.5, '#74b84e'], [1, '#5da03e'],
  ]);
  for (let i = 0; i < 40; i++) {
    const gx = (i * 71) % 596 + 2;
    const gy = 330 + ((i * 53) % 196);
    line(ctx, gx, gy, gx - 3, gy - 9, 'rgba(46,110,46,0.5)', 2);
    line(ctx, gx + 4, gy, gx + 7, gy - 8, 'rgba(46,110,46,0.4)', 2);
  }
  ellipse(ctx, 300, 486, 220, 40, 'rgba(255,255,240,0.28)');
}

function drawHedgeAndFence(ctx, v) {
  for (let i = 0; i < 8; i++) {
    circle(ctx, 30 + i * 78, 318, 40, i % 2 ? '#4e8a44' : '#589a4c');
  }
  fillRect(ctx, 0, 318, 600, 26, '#4e8a44');
  for (let i = 0; i < 30; i++) {
    circle(ctx, (i * 67) % 600, 300 + ((i * 29) % 34), 5, i % 3 ? '#6fae5c' : '#e8b4d8');
  }
  for (let i = 0; i < 14; i++) {
    const fx = 18 + i * 44;
    if (v.has('fence') && fx > 452 && fx < 520) continue;
    polygon(ctx, [[fx - 9, 470], [fx + 9, 470], [fx + 9, 414], [fx, 402], [fx - 9, 414]], '#f2ead8');
    fillRect(ctx, fx - 9, 440, 18, 4, 'rgba(150,130,100,0.5)');
  }
  fillRect(ctx, 0, 428, 600, 7, '#e3d6bc');
  fillRect(ctx, 0, 456, 600, 7, '#e3d6bc');
}

function drawTreesAndBirdhouse(ctx, v) {
  roundTree(ctx, 158, 300, 62, '#6e5136', '#5da03e', '#4e8a44');
  if (!v.has('apples')) {
    const spots = [[118, 150], [152, 132], [188, 152], [132, 186], [176, 190], [156, 168], [204, 178], [106, 182]];
    for (const [ax, ay] of spots) {
      circle(ctx, ax, ay, 8, '#d64545');
      ellipse(ctx, ax + 4, ay - 8, 5, 3, '#3e7d44', -0.5);
    }
  }
  roundTree(ctx, 540, 286, 44, '#6e5136', '#6fae5c', '#589a4c');
  fillRect(ctx, 84, 238, 8, 96, '#6e5136');
  roundedRect(ctx, 62, 196, 52, 46, 4, '#e8b4b8');
  triangle(ctx, 54, 198, 122, 198, 88, 168, v.has('birdhouse') ? '#3e6fb0' : '#c94f4f');
  circle(ctx, 88, 216, 11, '#4a3527');
  line(ctx, 76, 234, 100, 234, '#6e5136', 4);
  ellipse(ctx, 88, 208, 7, 6, '#f2c14e');
  circle(ctx, 93, 202, 4.5, '#f2c14e');
  triangle(ctx, 97, 201, 104, 203, 97, 206, '#e4572e');
}

function drawSunflowers(ctx, v) {
  const stems = v.has('sunflowers') ? [496, 526, 560] : [486, 512, 538, 564];
  for (const sx of stems) {
    line(ctx, sx, 420, sx, 330, '#3e7d44', 5);
    ellipse(ctx, sx - 13, 378, 13, 6, '#4e9a4c', -0.6);
    ellipse(ctx, sx + 13, 396, 13, 6, '#4e9a4c', 0.6);
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2;
      ellipse(ctx, sx + Math.cos(a) * 17, 316 + Math.sin(a) * 17, 9, 5.5, '#f7b731', a);
    }
    circle(ctx, sx, 316, 13, '#6e4a2a');
    for (let s = 0; s < 7; s++) circle(ctx, sx - 7 + (s % 3) * 7, 310 + Math.floor(s / 3) * 7, 1.8, '#4a3018');
  }
}

function drawParasol(ctx, v) {
  line(ctx, 428, 440, 428, 238, '#8a6a4a', 6);
  const stripes = v.has('parasol') ? ['#7d5a80', '#f7f2e4'] : ['#e88bb0', '#f7f2e4'];
  for (let i = 0; i < 8; i++) {
    const a1 = Math.PI + (i / 8) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 8) * Math.PI;
    polygon(ctx, [
      [428, 282],
      [428 + Math.cos(a1) * 104, 282 + Math.sin(a1) * 62],
      [428 + Math.cos(a2) * 104, 282 + Math.sin(a2) * 62],
    ], stripes[i % 2]);
  }
  circle(ctx, 428, 216, 6, '#f2c14e');
  for (let i = 0; i < 8; i++) {
    const a = Math.PI + ((i + 0.5) / 8) * Math.PI;
    circle(ctx, 428 + Math.cos(a) * 104, 282 + Math.sin(a) * 62, 7, stripes[i % 2]);
  }
}

function drawTable(ctx, v) {
  softShadow(ctx, 308, 472, 150, 16);
  polygon(ctx, [[196, 392], [420, 392], [448, 452], [168, 452]], '#fdfaf2');
  polygon(ctx, [[196, 392], [420, 392], [428, 412], [188, 412]], '#f3e9d2');
  for (let i = 0; i < 6; i++) {
    line(ctx, 216 + i * 36, 398, 206 + i * 38, 448, 'rgba(200,180,150,0.55)', 3);
  }
  fillRect(ctx, 214, 452, 10, 34, '#8a6a4a');
  fillRect(ctx, 392, 452, 10, 34, '#8a6a4a');
  const teapotColor = v.has('teapot') ? '#3e8fb0' : '#e88bb0';
  ellipse(ctx, 298, 368, 27, 21, teapotColor);
  ellipse(ctx, 298, 380, 27, 9, 'rgba(0,0,0,0.12)');
  circle(ctx, 298, 346, 7, teapotColor);
  circle(ctx, 298, 341, 3.6, '#f2c14e');
  polygon(ctx, [[324, 360], [346, 348], [348, 358], [326, 372]], teapotColor);
  ctx.beginPath();
  ctx.arc(268, 366, 13, Math.PI * 0.55, Math.PI * 1.5);
  ctx.strokeStyle = teapotColor;
  ctx.lineWidth = 6;
  ctx.stroke();
  for (let i = 0; i < 3; i++) circle(ctx, 286 + i * 12, 366, 3.4, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 366, 386, 34, 8, '#e8dcc3');
  roundedRect(ctx, 340, 352, 52, 32, 5, '#fdf3e0');
  roundedRect(ctx, 340, 352, 52, 13, 5, '#e88bb0');
  for (let i = 0; i < 5; i++) ellipse(ctx, 346 + i * 11, 366, 6, 8, '#e88bb0');
  const cherries = v.has('cake') ? [[352, 348], [380, 348]] : [[350, 348], [366, 344], [382, 348]];
  for (const [cx, cy] of cherries) {
    circle(ctx, cx, cy, 6.5, '#c92a42');
    ellipse(ctx, cx - 2, cy - 2, 2.2, 1.6, 'rgba(255,255,255,0.8)');
  }
  const cupAt = (cx, cy) => {
    ellipse(ctx, cx, cy + 12, 17, 4.5, '#e8dcc3');
    polygon(ctx, [[cx - 13, cy - 8], [cx + 13, cy - 8], [cx + 9, cy + 10], [cx - 9, cy + 10]], '#fdfaf2');
    ellipse(ctx, cx, cy - 8, 13, 4, '#b5763a');
    ctx.beginPath();
    ctx.arc(cx + 15, cy, 6, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = '#fdfaf2';
    ctx.lineWidth = 3.4;
    ctx.stroke();
  };
  cupAt(218, 388);
  cupAt(262, 398);
  if (!v.has('cups')) cupAt(238, 374);
  roundedRect(ctx, 404, 398, 30, 24, 4, '#a8d3f0');
  textLabel(ctx, 'TEA', 419, 411, 13, '#31556e');
  for (const chairX of [176, 446]) {
    fillRect(ctx, chairX - 24, 404, 48, 10, '#8a6a4a');
    fillRect(ctx, chairX - 24, 356, 9, 52, '#8a6a4a');
    fillRect(ctx, chairX + 15, 356, 9, 52, '#8a6a4a');
    fillRect(ctx, chairX - 24, 364, 48, 8, '#a67c52');
    fillRect(ctx, chairX - 24, 384, 48, 8, '#a67c52');
    fillRect(ctx, chairX - 20, 414, 8, 44, '#6e5136');
    fillRect(ctx, chairX + 12, 414, 8, 44, '#6e5136');
  }
}

function drawCrittersAndProps(ctx, v) {
  const wing = v.has('butterfly') ? '#7d5a80' : '#f2843c';
  ellipse(ctx, 440, 168, 13, 9, wing, -0.6);
  ellipse(ctx, 464, 168, 13, 9, wing, 0.6);
  ellipse(ctx, 442, 184, 10, 7, wing, 0.5);
  ellipse(ctx, 462, 184, 10, 7, wing, -0.5);
  ellipse(ctx, 452, 176, 4, 13, '#33302e');
  line(ctx, 450, 164, 442, 152, '#33302e', 2);
  line(ctx, 454, 164, 462, 152, '#33302e', 2);
  circle(ctx, 442, 152, 2.6, '#33302e');
  circle(ctx, 462, 152, 2.6, '#33302e');
  softShadow(ctx, 332, 482, 36, 7);
  catSilhouette(ctx, 332, 462, 1.3, '#e8e3d5', !v.has('cat'));
  circle(ctx, 352, 450, 2.2, '#33302e');
  if (!v.has('watering-can')) {
    polygon(ctx, [[128, 452], [168, 452], [162, 492], [134, 492]], '#5d9e8a');
    ellipse(ctx, 148, 452, 20, 6, '#4a8570');
    polygon(ctx, [[130, 460], [104, 440], [110, 432], [134, 448]], '#5d9e8a');
    circle(ctx, 106, 436, 8, '#4a8570');
    ctx.beginPath();
    ctx.arc(172, 468, 14, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = '#5d9e8a';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) ellipse(ctx, 404 + i * 34, 522 - (i % 2) * 8, 15, 6, 'rgba(230,222,200,0.75)');
  for (const [bx, by] of [[352, 300], [372, 286]]) {
    ellipse(ctx, bx, by, 7, 5.5, '#f7d154');
    line(ctx, bx - 2, by - 5, bx - 2, by + 5, '#33302e', 2.6);
    line(ctx, bx + 3, by - 5, bx + 3, by + 5, '#33302e', 2.6);
    ellipse(ctx, bx, by - 8, 6, 3.4, 'rgba(255,255,255,0.8)', -0.4);
  }
  flowerPatch(ctx, 104, 506, 9, v.has('flowers') ? '#9b7ede' : '#e88bb0', '#f7d154', 110);
  flowerPatch(ctx, 516, 500, 7, '#f2843c', '#fdf3e0', 90);
  flowerPatch(ctx, 250, 516, 6, '#fdfaf2', '#f7d154', 80);
}

export function drawGardenScene(ctx, variant) {
  drawBackdrop(ctx);
  drawHedgeAndFence(ctx, variant);
  drawTreesAndBirdhouse(ctx, variant);
  drawSunflowers(ctx, variant);
  drawParasol(ctx, variant);
  drawTable(ctx, variant);
  drawCrittersAndProps(ctx, variant);
}
