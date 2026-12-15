// scene-observatory.js — Set 5, "Observatory Hill". A domed observatory
// and cottage on a pine hill, campfire below, fox in a scarf.

import {
  fillRect, roundedRect, circle, ellipse, triangle, polygon, line,
  verticalGradient, radialGlow, softShadow, windowPane, textLabel,
  pineTree, starShape, lampPost,
} from './shapes.js';

function drawSky(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 360, [
    [0, '#141d3d'], [0.6, '#24335e'], [1, '#3a4470'],
  ]);
  for (let i = 0; i < 90; i++) {
    const sx = (i * 67) % 596 + 2;
    const sy = (i * 41) % 250 + 5;
    circle(ctx, sx, sy, i % 6 === 0 ? 2.1 : 1.2, i % 4 ? 'rgba(255,255,255,0.85)' : 'rgba(255,232,170,0.9)');
  }
  const stars = [[92, 108], [118, 72], [150, 96], [176, 58], [196, 100]];
  const shown = v.has('constellation') ? stars.filter((_, i) => i !== 2) : stars;
  for (let i = 0; i < shown.length - 1; i++) {
    line(ctx, shown[i][0], shown[i][1], shown[i + 1][0], shown[i + 1][1], 'rgba(170,200,255,0.55)', 1.8);
  }
  for (const [sx, sy] of shown) starShape(ctx, sx, sy, 8, '#dbeafe');
  radialGlow(ctx, 512, 76, 76, 'rgba(240,240,210,0.42)', 'rgba(240,240,210,0)');
  circle(ctx, 512, 76, 29, '#f4ecd2');
  if (v.has('moon')) circle(ctx, 494, 66, 24, '#1a2547');
  else circle(ctx, 500, 84, 5, 'rgba(190,180,150,0.55)');
  circle(ctx, 524, 64, 4, 'rgba(190,180,150,0.5)');
  line(ctx, 252, 52, 306, 84, 'rgba(220,235,255,0.75)', 3);
  line(ctx, 262, 44, 306, 74, 'rgba(220,235,255,0.4)', 2);
  circle(ctx, 308, 85, 3.4, '#eaf4ff');
  const balloonColor = v.has('balloon') ? '#2a9d8f' : '#e4572e';
  ellipse(ctx, 420, 122, 24, 29, balloonColor);
  ellipse(ctx, 420, 122, 10, 29, 'rgba(255,255,255,0.35)');
  line(ctx, 406, 146, 414, 162, 'rgba(230,230,240,0.8)', 1.8);
  line(ctx, 434, 146, 426, 162, 'rgba(230,230,240,0.8)', 1.8);
  roundedRect(ctx, 411, 162, 18, 13, 3, '#8a6a4a');
}

function drawHill(ctx) {
  polygon(ctx, [[0, 540], [0, 380], [140, 318], [300, 288], [470, 322], [600, 384], [600, 540]], '#2e4a3e');
  polygon(ctx, [[0, 540], [0, 440], [200, 392], [420, 404], [600, 452], [600, 540]], '#27402f');
  polygon(ctx, [[268, 540], [300, 420], [330, 340], [356, 340], [344, 430], [352, 540]], '#8a7a5e');
  for (let i = 0; i < 8; i++) {
    ellipse(ctx, 306 + (i % 2) * 22, 368 + i * 22, 13, 5, 'rgba(60,50,38,0.4)');
  }
  for (let i = 0; i < 30; i++) {
    const gx = (i * 83) % 596 + 2;
    const gy = 420 + ((i * 47) % 110);
    line(ctx, gx, gy, gx - 3, gy - 10, 'rgba(90,160,110,0.55)', 2);
    line(ctx, gx + 5, gy, gx + 8, gy - 9, 'rgba(90,160,110,0.45)', 2);
  }
}

function drawObservatory(ctx, v) {
  fillRect(ctx, 238, 212, 124, 118, '#8b93a7');
  fillRect(ctx, 238, 212, 20, 118, '#79839b');
  for (let i = 0; i < 4; i++) fillRect(ctx, 238, 240 + i * 26, 124, 3, 'rgba(40,48,70,0.3)');
  ctx.beginPath();
  ctx.arc(300, 212, 68, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#c8d2e0';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(300, 212, 68, Math.PI, 0);
  ctx.strokeStyle = 'rgba(90,105,135,0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 1; i < 5; i++) {
    const a = Math.PI + (i / 5) * Math.PI;
    line(ctx, 300, 212, 300 + Math.cos(a) * 68, 212 + Math.sin(a) * 68, 'rgba(120,135,165,0.5)', 2.4);
  }
  if (!v.has('dome')) {
    polygon(ctx, [[288, 212], [312, 212], [306, 146], [294, 146]], '#1c2748');
    line(ctx, 300, 150, 338, 108, '#e8dcc3', 11);
    line(ctx, 330, 116, 344, 102, '#b23a48', 13);
  } else {
    polygon(ctx, [[288, 212], [312, 212], [309, 150], [291, 150]], '#aeb9cc');
    line(ctx, 300, 212, 300, 150, 'rgba(90,105,135,0.7)', 3);
  }
  circle(ctx, 300, 140, 6, '#f2c14e');
  windowPane(ctx, 262, 246, 24, 32, true, '#4a5570');
  windowPane(ctx, 316, 246, 24, 32, false, '#4a5570');
  roundedRect(ctx, 288, 284, 26, 46, 12, '#4a3a4c');
  circle(ctx, 308, 308, 3, '#f2c14e');
}

function drawCottageAndDish(ctx, v) {
  fillRect(ctx, 92, 292, 96, 70, '#e3d3b8');
  triangle(ctx, 82, 294, 198, 294, 140, 244, '#8a5a6e');
  fillRect(ctx, 164, 252, 16, 30, '#9a8a7a');
  circle(ctx, 176, 238, 9, 'rgba(238,240,248,0.85)');
  circle(ctx, 186, 224, 12, 'rgba(238,240,248,0.75)');
  windowPane(ctx, 126, 306, 28, 30, !v.has('cottage-window'), '#7a6a52');
  roundedRect(ctx, 162, 316, 22, 46, 10, '#6e5136');
  for (let i = 0; i < 5; i++) circle(ctx, 100 + i * 10, 368, 5, i % 2 ? '#e88bb0' : '#f2c14e');
  line(ctx, 516, 340, 516, 300, '#5d6a86', 7);
  ctx.beginPath();
  if (v.has('dish')) ctx.arc(516, 286, 30, Math.PI * 0.15, Math.PI * 1.05);
  else ctx.arc(516, 286, 30, Math.PI * 0.95, Math.PI * 1.85);
  ctx.strokeStyle = '#c8d2e0';
  ctx.lineWidth = 9;
  ctx.stroke();
  circle(ctx, 516, 286, 6, '#f2c14e');
  fillRect(ctx, 496, 340, 40, 8, '#4a5570');
}

function drawPinesAndOwl(ctx, v) {
  pineTree(ctx, 36, 420, 130, '#4a3527', '#1f4034');
  if (v.has('pine')) {
    pineTree(ctx, 64, 428, 86, '#4a3527', '#26503f');
    fillRect(ctx, 60, 336, 8, 14, '#6e5136');
  } else {
    pineTree(ctx, 64, 428, 118, '#4a3527', '#26503f');
  }
  pineTree(ctx, 572, 436, 124, '#4a3527', '#1f4034');
  pineTree(ctx, 540, 420, 92, '#4a3527', '#26503f');
  pineTree(ctx, 216, 372, 84, '#4a3527', '#26503f');
  line(ctx, 60, 214, 132, 202, '#4a3527', 8);
  line(ctx, 96, 208, 116, 188, '#4a3527', 5);
  ellipse(ctx, 96, 192, 15, 19, '#8a6a4a');
  ellipse(ctx, 96, 198, 10, 13, '#e3d3b8');
  const look = v.has('owl') ? 4 : 0;
  circle(ctx, 89, 182, 7, '#fdfaf2');
  circle(ctx, 103, 182, 7, '#fdfaf2');
  circle(ctx, 89 + look, 182, 3.4, '#26303e');
  circle(ctx, 103 + look, 182, 3.4, '#26303e');
  triangle(ctx, 92, 189, 100, 189, 96, 195, '#f2a541');
  triangle(ctx, 83, 172, 89, 160, 92, 173, '#8a6a4a');
  triangle(ctx, 100, 173, 103, 160, 109, 172, '#8a6a4a');
  line(ctx, 90, 210, 90, 216, '#f2a541', 3);
  line(ctx, 102, 210, 102, 216, '#f2a541', 3);
}

function drawTelescope(ctx, v) {
  const tilt = v.has('telescope') ? 0.5 : -0.62;
  const cx = 398;
  const cy = 262;
  line(ctx, cx, cy + 18, cx - 26, cy + 66, '#5d6a86', 6);
  line(ctx, cx, cy + 18, cx + 26, cy + 66, '#5d6a86', 6);
  line(ctx, cx, cy + 18, cx, cy + 68, '#4a5570', 6);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  roundedRect(ctx, -52, -13, 104, 26, 12, '#b23a48');
  roundedRect(ctx, 34, -16, 22, 32, 8, '#8a2a38');
  circle(ctx, 52, 0, 11, '#a8d3f0');
  roundedRect(ctx, -66, -7, 16, 14, 5, '#e8dcc3');
  fillRect(ctx, -10, -20, 34, 8, '#e8dcc3');
  ctx.restore();
  circle(ctx, cx, cy + 16, 9, '#39415a');
}

function drawCamp(ctx, v) {
  lampPost(ctx, 208, 430, 52, true);
  lampPost(ctx, 240, 446, 56, !v.has('lanterns'));
  lampPost(ctx, 276, 434, 50, true);
  polygon(ctx, [[428, 452], [478, 372], [528, 452]], '#e8873a');
  polygon(ctx, [[478, 372], [528, 452], [478, 452]], '#d9732e');
  if (v.has('tent')) {
    polygon(ctx, [[462, 452], [478, 402], [494, 452]], '#c25e22');
  } else {
    polygon(ctx, [[460, 452], [478, 400], [496, 452]], '#4a3018');
    radialGlow(ctx, 478, 436, 30, 'rgba(255,190,100,0.55)', 'rgba(255,190,100,0)');
  }
  line(ctx, 478, 372, 478, 356, '#6e5136', 3);
  polygon(ctx, [[478, 356], [500, 362], [478, 370]], '#2a9d8f');
  const flameH = v.has('campfire') ? 20 : 38;
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 322 + i * 15, 470, 10, 6, '#7d8595');
  }
  line(ctx, 330, 464, 374, 452, '#6e5136', 8);
  line(ctx, 374, 464, 330, 452, '#5d4630', 8);
  radialGlow(ctx, 352, 448, 52, 'rgba(255,170,80,0.55)', 'rgba(255,170,80,0)');
  polygon(ctx, [[336, 456], [352, 456 - flameH], [368, 456]], '#f2843c');
  polygon(ctx, [[343, 456], [352, 456 - flameH * 0.66], [361, 456]], '#f7d154');
  polygon(ctx, [[348, 456], [352, 456 - flameH * 0.36], [356, 456]], '#fdf3e0');
  for (let i = 0; i < 4; i++) circle(ctx, 340 + i * 8, 428 - i * 9, 2.4, 'rgba(255,200,120,0.9)');
  roundedRect(ctx, 392, 452, 44, 14, 6, '#6e5136');
  circle(ctx, 398, 459, 6, '#a67c52');
}

function drawFoxAndGround(ctx, v) {
  softShadow(ctx, 168, 486, 44, 8);
  ellipse(ctx, 168, 458, 30, 19, '#e8873a');
  ellipse(ctx, 168, 466, 22, 12, '#fdf3e0');
  circle(ctx, 196, 440, 16, '#e8873a');
  triangle(ctx, 184, 430, 188, 412, 196, 428, '#e8873a');
  triangle(ctx, 198, 428, 206, 412, 210, 430, '#e8873a');
  polygon(ctx, [[206, 446], [224, 452], [206, 458]], '#fdf3e0');
  circle(ctx, 222, 452, 3.4, '#26303e');
  circle(ctx, 200, 438, 2.8, '#26303e');
  const scarf = v.has('fox') ? '#2a9d8f' : '#b23a48';
  ctx.beginPath();
  ctx.arc(188, 452, 13, Math.PI * 0.1, Math.PI * 1.15);
  ctx.strokeStyle = scarf;
  ctx.lineWidth = 9;
  ctx.stroke();
  roundedRect(ctx, 172, 458, 11, 24, 5, scarf);
  polygon(ctx, [[140, 452], [104, 438], [108, 468], [140, 470]], '#e8873a');
  polygon(ctx, [[118, 444], [104, 438], [108, 468], [122, 466]], '#fdf3e0');
  fillRect(ctx, 146, 470, 8, 16, '#c96a28');
  fillRect(ctx, 182, 470, 8, 16, '#c96a28');
  const flies = v.has('fireflies')
    ? [[424, 476], [478, 496], [500, 470]]
    : [[420, 478], [446, 492], [470, 472], [492, 494], [508, 476], [436, 506]];
  for (const [fx, fy] of flies) {
    radialGlow(ctx, fx, fy, 13, 'rgba(255,240,150,0.75)', 'rgba(255,240,150,0)');
    circle(ctx, fx, fy, 2.8, '#fff3b0');
  }
  fillRect(ctx, 278, 470, 8, 52, '#6e5136');
  if (v.has('signpost')) {
    polygon(ctx, [[282, 462], [238, 462], [228, 474], [238, 486], [282, 486]], '#a67c52');
    textLabel(ctx, 'DOME', 258, 475, 14, '#4a3527');
  } else {
    polygon(ctx, [[282, 462], [326, 462], [336, 474], [326, 486], [282, 486]], '#a67c52');
    textLabel(ctx, 'DOME', 304, 475, 14, '#4a3527');
  }
  const shroom = (x, y, s) => {
    fillRect(ctx, x - 4 * s, y - 12 * s, 8 * s, 13 * s, '#f2ead8');
    ctx.beginPath();
    ctx.arc(x, y - 11 * s, 13 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#c94f4f';
    ctx.fill();
    circle(ctx, x - 5 * s, y - 17 * s, 2.4 * s, '#fdfaf2');
    circle(ctx, x + 4 * s, y - 20 * s, 2 * s, '#fdfaf2');
  };
  shroom(76, 512, 1);
  shroom(112, 518, 0.8);
  if (v.has('mushrooms')) shroom(94, 498, 0.9);
}

export function drawObservatoryScene(ctx, variant) {
  drawSky(ctx, variant);
  drawHill(ctx);
  drawObservatory(ctx, variant);
  drawCottageAndDish(ctx, variant);
  drawPinesAndOwl(ctx, variant);
  drawTelescope(ctx, variant);
  drawCamp(ctx, variant);
  drawFoxAndGround(ctx, variant);
}
