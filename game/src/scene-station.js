// scene-station.js — Set 4, "Night Station". A steam train at the
// platform under a crescent moon, lamps lit, luggage waiting.

import {
  fillRect, roundedRect, circle, ellipse, triangle, polygon, line,
  verticalGradient, radialGlow, softShadow, windowPane, textLabel,
  clockFace, lampPost, catSilhouette, starShape,
} from './shapes.js';

function drawNightSky(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 340, [
    [0, '#1c2748'], [0.55, '#2e3d66'], [1, '#4a4a72'],
  ]);
  for (let i = 0; i < 70; i++) {
    const sx = (i * 89) % 596 + 2;
    const sy = (i * 47) % 210 + 6;
    circle(ctx, sx, sy, i % 5 === 0 ? 2.2 : 1.3, i % 4 ? 'rgba(255,255,255,0.8)' : 'rgba(255,232,170,0.9)');
  }
  if (!v.has('star')) {
    starShape(ctx, 150, 66, 13, '#ffe9a8');
    radialGlow(ctx, 150, 66, 34, 'rgba(255,233,168,0.55)', 'rgba(255,233,168,0)');
  }
  radialGlow(ctx, 516, 70, 70, 'rgba(240,240,210,0.4)', 'rgba(240,240,210,0)');
  circle(ctx, 516, 70, 27, '#f4ecd2');
  if (!v.has('moon')) circle(ctx, 532, 60, 23, '#232f52');
  circle(ctx, 506, 80, 4, 'rgba(190,180,150,0.6)');
  circle(ctx, 520, 58, 3, 'rgba(190,180,150,0.5)');
  polygon(ctx, [[0, 300], [110, 252], [240, 288], [400, 246], [600, 292], [600, 340], [0, 340]], '#2a3352');
}

function drawStationBuilding(ctx, v) {
  fillRect(ctx, 196, 84, 208, 190, '#5d4a5e');
  fillRect(ctx, 196, 84, 208, 14, '#4a3a4c');
  polygon(ctx, [[182, 86], [418, 86], [392, 52], [208, 52]], '#3c3049');
  for (let i = 0; i < 7; i++) fillRect(ctx, 196 + i * 30, 84, 3, 190, 'rgba(0,0,0,0.14)');
  const hour = v.has('clock') ? (11.55 / 12) * Math.PI * 2 : (8.4 / 12) * Math.PI * 2;
  const minute = v.has('clock') ? (33 / 60) * Math.PI * 2 : (24 / 60) * Math.PI * 2;
  radialGlow(ctx, 300, 108, 46, 'rgba(255,240,200,0.35)', 'rgba(255,240,200,0)');
  clockFace(ctx, 300, 108, 26, hour, minute);
  roundedRect(ctx, 196, 146, 208, 44, 6, '#f2e8d5');
  textLabel(ctx, v.has('sign') ? 'PLATFORM 5' : 'PLATFORM 2', 300, 169, 30, '#3c3049');
  windowPane(ctx, 222, 214, 30, 42, true, '#3c3049');
  windowPane(ctx, 348, 214, 30, 42, true, '#3c3049');
  roundedRect(ctx, 282, 212, 36, 62, 16, '#3c3049');
  windowPane(ctx, 290, 222, 20, 26, true, '#2c2438');
  polygon(ctx, [[150, 274], [450, 274], [478, 300], [122, 300]], '#8a5a6e');
  for (let i = 0; i < 10; i++) {
    const rx = 150 + i * 33;
    line(ctx, rx, 274, rx - 3, 300, 'rgba(60,40,55,0.55)', 3);
  }
  fillRect(ctx, 158, 300, 8, 66, '#4a3a4c');
  fillRect(ctx, 434, 300, 8, 66, '#4a3a4c');
}

function drawSignalAndPoster(ctx, v) {
  fillRect(ctx, 80, 196, 8, 150, '#39415a');
  roundedRect(ctx, 66, 162, 36, 68, 9, '#232a42');
  const green = v.has('signal');
  circle(ctx, 84, 182, 10, green ? '#3a2a2a' : '#ff5a4e');
  if (!green) radialGlow(ctx, 84, 182, 30, 'rgba(255,90,78,0.55)', 'rgba(255,90,78,0)');
  circle(ctx, 84, 212, 10, green ? '#4ade80' : '#22331f');
  if (green) radialGlow(ctx, 84, 212, 30, 'rgba(74,222,128,0.55)', 'rgba(74,222,128,0)');
  roundedRect(ctx, 92, 254, 72, 92, 4, '#f2e8d5');
  roundedRect(ctx, 98, 260, 60, 58, 3, '#7fb2e5');
  if (v.has('poster')) {
    circle(ctx, 140, 282, 13, '#f4ecd2');
    circle(ctx, 148, 276, 11, '#7fb2e5');
  } else {
    circle(ctx, 128, 284, 15, '#f7b731');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, 128 + Math.cos(a) * 19, 284 + Math.sin(a) * 19, 128 + Math.cos(a) * 25, 284 + Math.sin(a) * 25, '#f7b731', 3);
    }
  }
  polygon(ctx, [[98, 318], [122, 296], [142, 310], [158, 298], [158, 318]], '#4e8a44');
  textLabel(ctx, 'VISIT', 128, 332, 17, '#3c3049');
  fillRect(ctx, 88, 346, 80, 8, '#4a3a4c');
}

function drawTrain(ctx, v) {
  const puffs = v.has('steam')
    ? [[428, 214, 17], [452, 192, 21], [486, 172, 25]]
    : [[424, 220, 15], [446, 198, 20], [476, 176, 24], [512, 158, 27]];
  for (const [px, py, pr] of puffs) {
    circle(ctx, px, py, pr, 'rgba(238,240,248,0.92)');
    circle(ctx, px - pr * 0.5, py + 5, pr * 0.66, 'rgba(220,226,240,0.9)');
  }
  roundedRect(ctx, 196, 262, 356, 118, 16, '#37506b');
  roundedRect(ctx, 196, 262, 356, 26, 13, '#2c405a');
  fillRect(ctx, 196, 338, 356, 16, v.has('stripe') ? '#e4572e' : '#f2c14e');
  for (let i = 0; i < 6; i++) {
    const wx = 222 + i * 54;
    const lit = !(v.has('window') && i === 3);
    windowPane(ctx, wx, 288, 34, 40, lit, '#22334a');
    if (lit && i % 2 === 0) circle(ctx, wx + 17, 312, 7, 'rgba(90,70,60,0.85)');
  }
  roundedRect(ctx, 500, 240, 52, 140, 10, '#2c405a');
  windowPane(ctx, 512, 258, 28, 34, true, '#1e2c40');
  fillRect(ctx, 516, 216, 20, 28, '#22334a');
  ellipse(ctx, 526, 216, 13, 5, '#39415a');
  circle(ctx, 556, 356, 11, '#ffe9a8');
  radialGlow(ctx, 556, 356, 30, 'rgba(255,233,168,0.55)', 'rgba(255,233,168,0)');
  for (const wx of [240, 320, 420, 510]) {
    circle(ctx, wx, 392, 19, '#232a42');
    circle(ctx, wx, 392, 8, '#5d6a86');
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI;
      line(ctx, wx - Math.cos(a) * 16, 392 - Math.sin(a) * 16, wx + Math.cos(a) * 16, 392 + Math.sin(a) * 16, '#5d6a86', 3);
    }
  }
  fillRect(ctx, 0, 408, 600, 10, '#39415a');
  for (let i = 0; i < 16; i++) fillRect(ctx, 8 + i * 38, 418, 22, 7, '#4a4038');
  line(ctx, 0, 412, 600, 412, 'rgba(200,210,230,0.7)', 2.4);
}

function drawPlatform(ctx, v) {
  verticalGradient(ctx, 0, 426, 600, 114, [
    [0, '#6e6478'], [1, '#554c63'],
  ]);
  for (let i = 0; i < 12; i++) line(ctx, i * 54, 426, i * 54 - 18, 540, 'rgba(0,0,0,0.18)', 3);
  fillRect(ctx, 0, 426, 600, 8, '#f2c14e');
  for (let i = 0; i < 20; i++) fillRect(ctx, i * 32, 426, 16, 8, '#3c3049');
  lampPost(ctx, 540, 420, 74, !v.has('lamp'));
  lampPost(ctx, 44, 428, 66, true);
  if (!v.has('basket')) {
    line(ctx, 196, 300, 196, 316, '#4a3a4c', 3);
    polygon(ctx, [[176, 322], [216, 322], [206, 346], [186, 346]], '#8a5a3a');
    for (let i = 0; i < 6; i++) {
      circle(ctx, 182 + i * 6, 318 - (i % 2) * 5, 7, i % 2 ? '#e88bb0' : '#c94f6e');
    }
    ellipse(ctx, 196, 310, 16, 7, '#4e8a44');
  }
  const suitcase = (x, y, w, h, color) => {
    roundedRect(ctx, x - w / 2, y - h, w, h, 7, color);
    fillRect(ctx, x - w / 2, y - h * 0.55, w, 6, 'rgba(0,0,0,0.25)');
    fillRect(ctx, x - 14, y - h - 10, 28, 10, 'rgba(0,0,0,0.3)');
    roundedRect(ctx, x - 9, y - h * 0.8, 18, 13, 2, '#f2e8d5');
  };
  suitcase(470, 486, 66, 52, v.has('suitcase') ? '#2a9d8f' : '#b23a48');
  suitcase(140, 492, 56, 44, '#7a5a3a');
  if (!v.has('luggage')) suitcase(140, 448, 44, 34, '#5d7a9e');
  roundedRect(ctx, 196, 466, 40, 30, 8, '#8a5a6e');
  line(ctx, 206, 466, 206, 452, '#6e4658', 4);
  line(ctx, 226, 466, 226, 452, '#6e4658', 4);
  for (const bx of [262, 370]) fillRect(ctx, bx, 478, 10, 30, '#4a3a4c');
  fillRect(ctx, 252, 462, 140, 10, '#8a6a4a');
  fillRect(ctx, 252, 440, 140, 9, '#8a6a4a');
  fillRect(ctx, 252, 424, 140, 9, '#8a6a4a');
  fillRect(ctx, 256, 424, 9, 44, '#6e5136');
  fillRect(ctx, 379, 424, 9, 44, '#6e5136');
  if (!v.has('bench-cat')) {
    catSilhouette(ctx, 316, 450, 1.05, '#2e2a33', true);
    circle(ctx, 333, 440, 2, '#ffe9a8');
  }
  softShadow(ctx, 316, 512, 90, 9);
}

export function drawStationScene(ctx, variant) {
  drawNightSky(ctx, variant);
  drawStationBuilding(ctx, variant);
  drawSignalAndPoster(ctx, variant);
  drawTrain(ctx, variant);
  drawPlatform(ctx, variant);
}
