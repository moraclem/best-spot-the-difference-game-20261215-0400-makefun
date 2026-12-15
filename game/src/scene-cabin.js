// scene-cabin.js — Set 2: a mountain cabin clearing at dusk.
// Layered pines and peaks behind a log cabin, porch lights, a woodpile,
// a sled, a fox in the snow and the cabin keeper coming home with a lantern.

import {
  INK, fillRound, disc, ellipse, poly, softShadow, glowDisc, label,
  verticalGradient, festoonLights, standingPerson, framedWindow,
  pineTree, groundSpeckle,
} from './shapes.js';

export const CABIN_DEFAULTS = {
  smokePuffs: true,
  doorColour: '#b03a3a',
  sideWindowLit: true,
  lanternColour: '#ffd166',
  owlPresent: true,
  sledColour: '#c94f4f',
  birdhouseColour: '#2e8b8b',
  scarfColour: '#e05656',
  wreathPresent: true,
  moonBite: 1,               // which side the crescent shadow eats
};

function paintDuskSky(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 560,
    [[0, '#2b3560'], [0.34, '#5a4a7d'], [0.58, '#c96f5e'], [0.72, '#e89a6a'], [1, '#e8b982']]);
  let s = 1234567;
  const next = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < 70; i++) {
    const y = next() * 210;
    disc(ctx, next() * 600, y, 1 + next() * 1.8,
      `rgba(255,244,210,${0.35 + next() * 0.6})`, false);
  }
  // Crescent moon, top right.
  glowDisc(ctx, 522, 66, 58, 'rgba(246,234,208,0.4)');
  disc(ctx, 522, 66, 30, '#f6ead0');
  disc(ctx, 522 + 17 * v.moonBite, 57, 25, '#333a66', false);
  disc(ctx, 508, 78, 5, 'rgba(200,180,150,0.6)', false);
  // Far peaks with snow caps.
  poly(ctx, [[-20, 330], [90, 170], [210, 330]], '#4a4470', false);
  poly(ctx, [[120, 330], [268, 138], [420, 330]], '#554e7d', false);
  poly(ctx, [[360, 330], [492, 186], [620, 330]], '#463f68', false);
  poly(ctx, [[240, 176], [268, 138], [298, 178], [282, 168], [268, 184], [254, 166]], '#eef2fb', false);
  poly(ctx, [[70, 202], [90, 170], [112, 204], [98, 194], [88, 208], [80, 194]], '#e6ecfa', false);
  poly(ctx, [[472, 214], [492, 186], [514, 216], [500, 206], [490, 220], [482, 206]], '#e6ecfa', false);
}

function paintForestAndSnow(ctx) {
  // Back row of pines, then the snowfield with drifts and footprints.
  const backPines = [[28, 356, 190], [86, 366, 150], [452, 360, 170], [512, 368, 140], [566, 358, 196]];
  for (const [x, y, h] of backPines) pineTree(ctx, x, y, h, '#2e4a52', true);
  verticalGradient(ctx, 0, 336, 600, 224, [[0, '#dfe8f6'], [0.4, '#eef2fb'], [1, '#fbfcfe']]);
  ellipse(ctx, 110, 392, 150, 30, 'rgba(190,205,235,0.55)');
  ellipse(ctx, 500, 420, 160, 34, 'rgba(190,205,235,0.5)');
  ellipse(ctx, 300, 528, 260, 44, 'rgba(205,218,242,0.45)');
  groundSpeckle(ctx, 6, 350, 588, 200, 90, 'rgba(170,190,225,0.5)', 31);
  // A trodden path from the porch to the foreground.
  poly(ctx, [[272, 452], [332, 452], [386, 560], [238, 560]], 'rgba(196,212,240,0.75)', false);
  ctx.fillStyle = 'rgba(150,170,210,0.65)';
  for (let i = 0; i < 7; i++) {
    const y = 466 + i * 14, spread = 12 + i * 3;
    ellipse(ctx, 302 - spread, y, 9, 4.5, 'rgba(150,170,210,0.65)');
    ellipse(ctx, 302 + spread, y + 7, 9, 4.5, 'rgba(150,170,210,0.65)');
  }
  // Split-rail fence behind the cabin yard.
  ctx.strokeStyle = '#6e4a33'; ctx.lineCap = 'round';
  for (const fy of [356, 378]) {
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-6, fy + 8); ctx.lineTo(150, fy - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(452, fy - 4); ctx.lineTo(606, fy + 8); ctx.stroke();
  }
  for (const fx of [18, 78, 138, 466, 526, 582]) {
    fillRound(ctx, fx - 5, 338, 11, 58, 4, '#7a543a');
    poly(ctx, [[fx - 8, 342], [fx + 8, 342], [fx, 330]], '#f2f5fc');
  }
}

function paintCabinBody(ctx, v) {
  softShadow(ctx, 300, 458, 190, 24);
  // Log walls.
  fillRound(ctx, 138, 252, 324, 198, 10, '#8a5a3a');
  for (let i = 0; i < 8; i++) {
    const y = 264 + i * 24;
    ctx.fillStyle = i % 2 ? 'rgba(255,220,180,0.14)' : 'rgba(70,40,20,0.16)';
    ctx.fillRect(142, y, 316, 11);
    disc(ctx, 148, y + 6, 7, '#a8744a');
    disc(ctx, 452, y + 6, 7, '#a8744a');
    disc(ctx, 148, y + 6, 3, '#7a4a35', false);
    disc(ctx, 452, y + 6, 3, '#7a4a35', false);
  }
  // Stone foundation.
  fillRound(ctx, 132, 438, 336, 24, 7, '#7d7f92');
  for (let i = 0; i < 9; i++) {
    ellipse(ctx, 158 + i * 37, 450, 17, 9, i % 2 ? '#8f91a5' : '#6d6f82', true);
  }
  // Gable and roof with a thick snow blanket.
  poly(ctx, [[138, 256], [300, 152], [462, 256]], '#7a4a35');
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = 'rgba(70,40,20,0.35)'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(168 + i * 8, 256 - i * 2);
    ctx.lineTo(300, 176 + i * 17);
    ctx.lineTo(432 - i * 8, 256 - i * 2);
    ctx.stroke();
  }
  poly(ctx, [[104, 268], [300, 132], [496, 268], [462, 268], [300, 162], [138, 268]], '#5d4030');
  poly(ctx, [[104, 268], [300, 132], [496, 268], [478, 252], [300, 140], [122, 252]], '#f4f7fd', false);
  for (const [x, y] of [[170, 224], [238, 182], [362, 182], [430, 224]]) {
    ellipse(ctx, x, y, 30, 10, 'rgba(255,255,255,0.95)');
  }
  // Chimney and its smoke curls.
  fillRound(ctx, 388, 128, 44, 84, 5, '#8a6a5e');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
    ctx.strokeStyle = 'rgba(80,55,45,0.5)'; ctx.lineWidth = 2.5;
    ctx.strokeRect(392 + c * 19 + (r % 2) * 6, 136 + r * 19, 17, 15);
  }
  fillRound(ctx, 382, 118, 56, 15, 5, '#6e5248');
  ellipse(ctx, 410, 118, 30, 8, '#f4f7fd');
  if (v.smokePuffs) {
    const puffs = [[414, 96, 15], [432, 74, 20], [458, 50, 26], [490, 30, 32]];
    for (const [x, y, r] of puffs) {
      disc(ctx, x, y, r, 'rgba(238,240,248,0.88)', false);
      disc(ctx, x - r * 0.4, y + r * 0.3, r * 0.62, 'rgba(220,226,240,0.8)', false);
    }
  }
  // Attic round window, always warm.
  disc(ctx, 300, 214, 27, '#6e4630');
  disc(ctx, 300, 214, 21, '#ffd98a');
  ctx.strokeStyle = '#6e4630'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(279, 214); ctx.lineTo(321, 214);
  ctx.moveTo(300, 193); ctx.lineTo(300, 235); ctx.stroke();
  disc(ctx, 300, 214, 5, '#6e4630', false);
}

function paintDoorAndWindows(ctx, v) {
  framedWindow(ctx, 162, 292, 82, 104, true, '#5d4030', '#b03a3a');
  framedWindow(ctx, 356, 292, 82, 104, v.sideWindowLit, '#5d4030', '#2e6f8e');
  // Flower boxes under the windows, snow-dusted.
  for (const bx of [156, 350]) {
    fillRound(ctx, bx, 408, 94, 20, 6, '#6e4630');
    ellipse(ctx, bx + 47, 408, 48, 8, '#f4f7fd');
    for (let i = 0; i < 5; i++) {
      disc(ctx, bx + 14 + i * 17, 402, 6, ['#e05656', '#f2c14e', '#f28bb4'][i % 3]);
    }
  }
  // The door, its step, wreath and brass knob.
  fillRound(ctx, 262, 286, 76, 164, 9, '#5d4030');
  fillRound(ctx, 270, 294, 60, 148, 7, v.doorColour);
  ctx.strokeStyle = 'rgba(60,30,30,0.4)'; ctx.lineWidth = 3.5;
  for (const dx of [285, 300, 315]) {
    ctx.beginPath(); ctx.moveTo(dx, 298); ctx.lineTo(dx, 438); ctx.stroke();
  }
  fillRound(ctx, 282, 306, 36, 44, 6, '#ffe3a1');
  ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(300, 306); ctx.lineTo(300, 350);
  ctx.moveTo(282, 328); ctx.lineTo(318, 328); ctx.stroke();
  disc(ctx, 320, 382, 6.5, '#f2c14e');
  fillRound(ctx, 254, 448, 92, 14, 5, '#7d7f92');
  ellipse(ctx, 300, 448, 48, 7, '#f4f7fd');
  if (v.wreathPresent) {
    ctx.strokeStyle = '#3f6b3a'; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.arc(300, 398, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#54854c'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(300, 398, 24, 0.4, 3.4); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + 0.3;
      disc(ctx, 300 + Math.cos(a) * 24, 398 + Math.sin(a) * 24, 4.6, '#e05656');
    }
    poly(ctx, [[300, 424], [284, 410], [286, 432]], '#e05656');
    poly(ctx, [[300, 424], [316, 410], [314, 432]], '#e05656');
  }
  // Icicles along both eaves, catching the porch light.
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const leftX = 118 + t * 168, leftY = 258 - t * 104;
    const rightX = 482 - t * 168, rightY = 258 - t * 104;
    const len = 14 + ((i * 7) % 16);
    poly(ctx, [[leftX - 4, leftY], [leftX + 4, leftY], [leftX, leftY + len]], 'rgba(220,238,252,0.92)', false);
    poly(ctx, [[rightX - 4, rightY], [rightX + 4, rightY], [rightX, rightY + len]], 'rgba(220,238,252,0.92)', false);
  }
  // Porch posts and festoon lights across the front.
  fillRound(ctx, 128, 268, 13, 182, 5, '#6e4630');
  fillRound(ctx, 459, 268, 13, 182, 5, '#6e4630');
  festoonLights(ctx, 134, 276, 300, 262, 15, 7, ['#ffd166', '#f28bb4', '#7ee0d2', '#ffb45e']);
  festoonLights(ctx, 300, 262, 466, 276, 15, 7, ['#7ee0d2', '#ffd166', '#f28bb4', '#ffb45e']);
}

function paintWoodpileAndTools(ctx, v) {
  softShadow(ctx, 516, 452, 72, 14);
  // Stacked firewood rounds against the right wall.
  const rows = [5, 5, 4, 4, 3];
  rows.forEach((count, r) => {
    for (let i = 0; i < count; i++) {
      const x = 478 + i * 27 + (r % 2) * 12;
      const y = 436 - r * 25;
      disc(ctx, x, y, 14.5, '#c99a63');
      disc(ctx, x, y, 9, '#e2bc85', false);
      disc(ctx, x, y, 4, '#c99a63', false);
    }
  });
  ellipse(ctx, 522, 332, 62, 12, '#f4f7fd');
  // Chopping stump with an axe resting in it.
  fillRound(ctx, 486, 462, 52, 40, 8, '#9c7248');
  ellipse(ctx, 512, 462, 27, 10, '#e2bc85', true);
  ellipse(ctx, 512, 462, 15, 5.5, '#c99a63');
  ctx.strokeStyle = '#b07a45'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(512, 458); ctx.lineTo(548, 404); ctx.stroke();
  poly(ctx, [[506, 442], [528, 450], [522, 472], [502, 462]], '#8f9bb0');
  // The birdhouse on its pole.
  fillRound(ctx, 540, 268, 9, 128, 4, '#6e4630');
  softShadow(ctx, 544, 400, 30, 8);
  fillRound(ctx, 516, 216, 58, 58, 7, v.birdhouseColour);
  poly(ctx, [[508, 220], [545, 190], [582, 220]], '#8a5a3a');
  ellipse(ctx, 545, 202, 26, 8, '#f4f7fd');
  disc(ctx, 545, 240, 13, '#2e2036');
  disc(ctx, 545, 240, 13, 'rgba(0,0,0,0)');
  fillRound(ctx, 532, 258, 26, 7, 3, '#6e4630');
  disc(ctx, 545, 238, 8, '#f2c14e');
  disc(ctx, 542, 236, 2.4, '#2e2036', false);
  poly(ctx, [[552, 238], [562, 241], [552, 245]], '#e8913f', false);
}

function paintSledAndFox(ctx, v) {
  // A wooden sled leaning in the foreground snow.
  softShadow(ctx, 118, 528, 86, 15);
  ctx.strokeStyle = '#6e4630'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(44, 522); ctx.lineTo(176, 522);
  ctx.quadraticCurveTo(202, 522, 200, 496); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(58, 536); ctx.lineTo(188, 536); ctx.stroke();
  for (const lx of [66, 104, 142, 172]) {
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(lx, 522); ctx.lineTo(lx - 4, 492); ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    fillRound(ctx, 48, 462 + i * 11, 138 - i * 6, 9, 4, i % 2 ? v.sledColour : '#d96c4f');
  }
  ellipse(ctx, 112, 460, 62, 9, '#f4f7fd');
  ctx.strokeStyle = '#a83e3e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(186, 500);
  ctx.quadraticCurveTo(222, 516, 238, 504); ctx.stroke();
  // A fox sitting by the path, tail wrapped round its paws.
  softShadow(ctx, 228, 540, 52, 11);
  ellipse(ctx, 258, 524, 40, 17, '#d96c33', true);
  ellipse(ctx, 282, 520, 17, 12, '#f6ead8');
  ellipse(ctx, 222, 500, 30, 36, '#e07f3f', true);
  ellipse(ctx, 222, 510, 17, 26, '#f6ead8');
  poly(ctx, [[200, 472], [196, 442], [218, 460]], '#e07f3f');
  poly(ctx, [[244, 472], [248, 442], [226, 460]], '#e07f3f');
  poly(ctx, [[203, 464], [201, 450], [213, 460]], '#5d4030', false);
  poly(ctx, [[241, 464], [243, 450], [231, 460]], '#5d4030', false);
  disc(ctx, 222, 474, 26, '#e8914a');
  ellipse(ctx, 222, 486, 15, 11, '#f6ead8');
  disc(ctx, 222, 482, 5, '#2e2036', false);
  disc(ctx, 211, 470, 3.4, '#2e2036', false);
  disc(ctx, 233, 470, 3.4, '#2e2036', false);
  ellipse(ctx, 204, 536, 12, 6, '#5d4030', true);
  ellipse(ctx, 238, 536, 12, 6, '#5d4030', true);
}

function paintOwlBranch(ctx, v) {
  // Big foreground pine at the left edge with a low branch.
  pineTree(ctx, 34, 470, 330, '#27504a', true);
  ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(30, 252);
  ctx.quadraticCurveTo(96, 232, 150, 240); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(104, 238); ctx.quadraticCurveTo(128, 220, 146, 222); ctx.stroke();
  for (const [x, y] of [[70, 238], [112, 230], [146, 234]]) {
    ellipse(ctx, x, y, 24, 9, '#2e5c50');
    ellipse(ctx, x, y - 6, 20, 6, '#f4f7fd');
  }
  if (v.owlPresent) {
    softShadow(ctx, 108, 246, 26, 7);
    ellipse(ctx, 108, 206, 27, 34, '#8a6a4e', true);
    ellipse(ctx, 108, 216, 18, 24, '#e8d3ae');
    poly(ctx, [[86, 184], [82, 162], [100, 176]], '#8a6a4e');
    poly(ctx, [[130, 184], [134, 162], [116, 176]], '#8a6a4e');
    disc(ctx, 97, 192, 11, '#f6ead8');
    disc(ctx, 119, 192, 11, '#f6ead8');
    disc(ctx, 97, 193, 5.5, '#2e2036', false);
    disc(ctx, 119, 193, 5.5, '#2e2036', false);
    disc(ctx, 99, 191, 1.8, '#ffffff', false);
    disc(ctx, 121, 191, 1.8, '#ffffff', false);
    poly(ctx, [[102, 202], [114, 202], [108, 211]], '#e8913f', false);
    ctx.strokeStyle = '#6e5240'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    for (const dy of [222, 232]) {
      ctx.beginPath(); ctx.moveTo(96, dy); ctx.quadraticCurveTo(108, dy + 6, 120, dy); ctx.stroke();
    }
    ellipse(ctx, 84, 210, 9, 22, '#75573f', true);
    ellipse(ctx, 132, 210, 9, 22, '#75573f', true);
    ctx.strokeStyle = '#e8913f'; ctx.lineWidth = 4;
    for (const dx of [-10, 10]) {
      ctx.beginPath(); ctx.moveTo(108 + dx, 238); ctx.lineTo(108 + dx, 246); ctx.stroke();
    }
  }
  pineTree(ctx, 580, 486, 300, '#27504a', true);
}

function paintKeeper(ctx, v) {
  // The keeper coming up the path, lantern swinging.
  standingPerson(ctx, 428, 552, 0.98, {
    skin: '#8a5a3f', hair: '#241a2e', top: '#3f6b8c', bottom: '#4a3a52',
    scarf: v.scarfColour, armLift: 0.55,
  });
  fillRound(ctx, 402, 356, 52, 17, 8, '#b03a3a');
  ellipse(ctx, 428, 356, 30, 8, '#f4f7fd');
  // Lantern in the raised hand.
  const lx = 428 + 44 * 0.98, ly = 552 - 108 * 0.98;
  glowDisc(ctx, lx, ly + 16, 54, 'rgba(255,208,120,0.55)');
  ctx.strokeStyle = '#3a2b3f'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(lx, ly - 2, 11, Math.PI, 0); ctx.stroke();
  fillRound(ctx, lx - 15, ly, 30, 38, 6, '#3a2b3f');
  fillRound(ctx, lx - 10, ly + 6, 20, 26, 5, v.lanternColour, false);
  disc(ctx, lx, ly + 19, 7, '#fff3cf', false);
  label(ctx, '✦', lx, ly + 20, 15, '#c98a2e');
}

export function paintCabin(ctx, v) {
  paintDuskSky(ctx, v);
  paintForestAndSnow(ctx);
  paintCabinBody(ctx, v);
  paintDoorAndWindows(ctx, v);
  paintWoodpileAndTools(ctx, v);
  paintOwlBranch(ctx, v);
  paintSledAndFox(ctx, v);
  paintKeeper(ctx, v);
  glowDisc(ctx, 300, 330, 320, 'rgba(255,190,120,0.10)');
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, 597, 557);
}
