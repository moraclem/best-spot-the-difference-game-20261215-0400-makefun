// scene-greenhouse.js — Set 3: the Fern & Fig greenhouse at midday.
// Glass ribs over tiered shelves of pots, a sunflower by the door, a monstera
// taking over the corner, the gardener mid-rounds and a cat asleep on the bench.

import {
  INK, fillRound, disc, ellipse, poly, softShadow, glowDisc, label,
  verticalGradient, festoonLights, pottedPlant, shelfJar, seatedCat,
  standingPerson, groundSpeckle,
} from './shapes.js';

export const GREENHOUSE_DEFAULTS = {
  signWord: 'FERN & FIG',
  ventOpen: false,
  butterflyPresent: true,
  sunflowerPetals: '#f2c14e',
  wateringCan: '#2e8b8b',
  gardenerHat: 'sun',
  catFur: '#5a5a6e',
  catStripe: '#3d3d4e',
  monsteraPot: '#b45a3c',
  bulbFlipAt: -1,
  hoseColour: '#4f9d69',
  pumpkinPresent: true,
  birdPresent: true,
};

function paintGlassHouse(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 560,
    [[0, '#cfe8d8'], [0.45, '#e6f2dc'], [1, '#f2ecd4']]);
  // Blurred garden shapes beyond the glass.
  for (const [x, y, r, c] of [[70, 150, 74, '#9cc48e'], [210, 96, 58, '#a9cd97'],
      [420, 110, 66, '#93bd84'], [548, 190, 70, '#a9cd97'], [120, 300, 62, '#8ab87e'],
      [500, 330, 66, '#9cc48e'], [310, 210, 52, '#b5d6a4']]) {
    disc(ctx, x, y, r, c, false);
  }
  glowDisc(ctx, 120, 70, 130, 'rgba(255,240,180,0.65)');
  disc(ctx, 96, 58, 30, '#ffeeb8', false);
  // Arched ribs and pane grid.
  ctx.strokeStyle = 'rgba(74,110,92,0.65)'; ctx.lineWidth = 7;
  for (const cx of [60, 190, 320, 450, 560]) {
    ctx.beginPath(); ctx.moveTo(cx - 130, 560);
    ctx.quadraticCurveTo(cx - 60, 60, cx + 130, 30); ctx.stroke();
  }
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(74,110,92,0.45)';
  for (const y of [110, 210, 320, 430]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(300, y - 34, 600, y); ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.moveTo(i * 75, 0); ctx.lineTo(i * 75 - 26, 560); ctx.stroke();
  }
  // Roof vent panel, top right — propped open or shut.
  ctx.save();
  ctx.translate(452, 66);
  if (v.ventOpen) ctx.rotate(-0.42);
  fillRound(ctx, -58, -34, 116, 68, 8, v.ventOpen ? 'rgba(170,216,238,0.95)' : 'rgba(196,228,214,0.92)');
  ctx.strokeStyle = 'rgba(74,110,92,0.8)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 34);
  ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.restore();
  if (v.ventOpen) {
    ctx.strokeStyle = '#5a7d6a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(498, 96); ctx.lineTo(528, 44); ctx.stroke();
    label(ctx, '∿ ∿', 520, 118, 20, 'rgba(90,140,160,0.8)');
  }
  // Stone floor with mossy joints.
  verticalGradient(ctx, 0, 472, 600, 88, [[0, '#c9b18c'], [1, '#b39a72']]);
  ctx.strokeStyle = 'rgba(120,100,70,0.55)'; ctx.lineWidth = 3.5;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(i * 96 - 20, 472); ctx.lineTo(i * 96 - 52, 560); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 514); ctx.lineTo(600, 514); ctx.stroke();
  groundSpeckle(ctx, 4, 478, 592, 76, 60, 'rgba(110,150,90,0.5)', 53);
}

function paintSignAndLights(ctx, v) {
  festoonLights(ctx, 26, 84, 574, 84, 26, 9,
    ['#ffd166', '#f28bb4', '#7ee0d2', '#ffb45e'], v.bulbFlipAt, '#b388ff');
  softShadow(ctx, 300, 76, 150, 13);
  fillRound(ctx, 176, 16, 248, 56, 14, '#3f6b4f');
  fillRound(ctx, 185, 23, 230, 42, 10, '#4f8262', false);
  label(ctx, v.signWord, 300, 45, 31, '#f2ecd4');
  label(ctx, '❀', 206, 46, 22, '#ffd166');
  label(ctx, '❀', 394, 46, 22, '#ffd166');
  // Hanging planters trailing from the ribs.
  for (const [hx, hy, pot] of [[104, 150, '#b45a3c'], [496, 146, '#2e6f8e']]) {
    ctx.strokeStyle = 'rgba(74,90,70,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(hx, 78); ctx.lineTo(hx, hy - 22); ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = '#4f8262'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hx + i * 9, hy - 16);
      ctx.quadraticCurveTo(hx + i * 17, hy + 22, hx + i * 13, hy + 44 + Math.abs(i) * -6);
      ctx.stroke();
      ellipse(ctx, hx + i * 13, hy + 42 - Math.abs(i) * 6, 9, 5.5, '#5a9d6e', true);
      ellipse(ctx, hx + i * 16, hy + 16, 10, 6, '#6fae7e', true);
    }
    poly(ctx, [[hx - 27, hy - 24], [hx + 27, hy - 24], [hx + 19, hy + 8], [hx - 19, hy + 8]], pot);
    ellipse(ctx, hx, hy - 26, 30, 10, '#5a9d6e', true);
  }
}

function paintShelfTiers(ctx) {
  // Left tiered bench of pots.
  for (const [sy, x0, x1] of [[268, 18, 216], [356, 14, 232], [444, 10, 248]]) {
    softShadow(ctx, (x0 + x1) / 2, sy + 12, (x1 - x0) / 2, 9);
    fillRound(ctx, x0, sy, x1 - x0, 13, 5, '#8a6a4a');
    fillRound(ctx, x0 + 8, sy + 13, 11, 34, 4, '#6e5240');
    fillRound(ctx, x1 - 19, sy + 13, 11, 34, 4, '#6e5240');
  }
  pottedPlant(ctx, 52, 268, 0.72, '#b45a3c', '#4f8262', '#f28bb4');
  pottedPlant(ctx, 122, 268, 0.8, '#2e6f8e', '#3f7d4f', '#ffd166');
  pottedPlant(ctx, 188, 268, 0.66, '#e9b44c', '#5a9d6e', null);
  pottedPlant(ctx, 48, 356, 0.86, '#7a4a8c', '#4f8262', '#e05656');
  shelfJar(ctx, 96, 298, 34, 58, '#a8c686', '#b45a3c');
  pottedPlant(ctx, 168, 356, 0.78, '#b45a3c', '#3f7d4f', '#f6dd9e');
  pottedPlant(ctx, 214, 356, 0.6, '#2e8b8b', '#5a9d6e', '#f28bb4');
  // Right tiers, mirrored abundance.
  for (const [sy, x0, x1] of [[268, 404, 586], [356, 392, 590]]) {
    softShadow(ctx, (x0 + x1) / 2, sy + 12, (x1 - x0) / 2, 9);
    fillRound(ctx, x0, sy, x1 - x0, 13, 5, '#8a6a4a');
    fillRound(ctx, x0 + 8, sy + 13, 11, 34, 4, '#6e5240');
    fillRound(ctx, x1 - 19, sy + 13, 11, 34, 4, '#6e5240');
  }
  pottedPlant(ctx, 438, 268, 0.7, '#e05656', '#4f8262', '#ffd166');
  pottedPlant(ctx, 508, 268, 0.82, '#b45a3c', '#3f7d4f', '#f28bb4');
  pottedPlant(ctx, 566, 268, 0.62, '#2e6f8e', '#5a9d6e', null);
  shelfJar(ctx, 404, 300, 32, 56, '#e9b44c', '#3f6b4f');
  pottedPlant(ctx, 482, 356, 0.74, '#7a4a8c', '#4f8262', '#e05656');
  pottedPlant(ctx, 550, 356, 0.84, '#b45a3c', '#3f7d4f', '#ffd166');
  // Seed packet rack on the middle bench.
  fillRound(ctx, 238, 318, 96, 40, 6, '#a8744a');
  const packetColours = ['#e05656', '#f2c14e', '#5a9d6e', '#5a8fb4', '#f28bb4'];
  packetColours.forEach((c, i) => {
    ctx.save(); ctx.translate(252 + i * 18, 330); ctx.rotate((i - 2) * 0.07);
    fillRound(ctx, -9, -24, 18, 34, 3, c);
    disc(ctx, 0, -12, 5.5, '#fff6e3', false);
    label(ctx, '❀', 0, -11, 10, c);
    ctx.restore();
  });
  label(ctx, 'SEEDS', 286, 348, 13, '#fff6e3');
}

function paintSunflower(ctx, v) {
  softShadow(ctx, 300, 452, 40, 9);
  ctx.strokeStyle = '#4f8262'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(300, 448);
  ctx.quadraticCurveTo(292, 330, 300, 226); ctx.stroke();
  for (const [lx, ly, dir] of [[292, 380, -1], [296, 316, 1], [294, 262, -1]]) {
    ellipse(ctx, lx + dir * 30, ly, 34, 15, '#5a9d6e', true);
    ctx.strokeStyle = '#3f7d4f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + dir * 58, ly - 4); ctx.stroke();
  }
  // Petal ring around a seeded face.
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI / 7;
    const px = 300 + Math.cos(a) * 44, py = 196 + Math.sin(a) * 44;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a);
    ellipse(ctx, 12, 0, 22, 10, v.sunflowerPetals, true);
    ctx.restore();
  }
  disc(ctx, 300, 196, 36, '#7a4a26');
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4, r = 8 + (i % 4) * 7;
    disc(ctx, 300 + Math.cos(a) * r, 196 + Math.sin(a) * r, 3.4, '#5d3a1e', false);
  }
  disc(ctx, 288, 190, 3.6, '#2e2036', false);
  disc(ctx, 312, 190, 3.6, '#2e2036', false);
  ctx.strokeStyle = '#3a2413'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(300, 200, 11, 0.3, Math.PI - 0.3); ctx.stroke();
  poly(ctx, [[268, 448], [332, 448], [320, 492], [280, 492]], '#2e6f8e');
  fillRound(ctx, 262, 438, 76, 15, 6, '#2e6f8e');
}

function paintMonstera(ctx, v) {
  softShadow(ctx, 540, 540, 58, 13);
  const leaves = [[540, 398, 50, -0.4], [494, 430, 42, -0.9], [578, 420, 44, 0.7],
                  [514, 360, 40, -0.2], [566, 358, 38, 0.45], [540, 452, 38, 0.1]];
  ctx.strokeStyle = '#3f7d4f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const [lx, ly] of leaves) {
    ctx.beginPath(); ctx.moveTo(540, 500);
    ctx.quadraticCurveTo((540 + lx) / 2, (500 + ly) / 2 + 16, lx, ly + 16); ctx.stroke();
  }
  for (const [lx, ly, r, rot] of leaves) {
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot);
    ellipse(ctx, 0, 0, r * 0.72, r, '#3f8c57', true);
    ctx.strokeStyle = '#2e6b42'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.lineTo(0, -r * 0.9); ctx.stroke();
    for (const s of [-1, 1]) for (const dy of [-0.45, -0.1, 0.28]) {
      ctx.beginPath(); ctx.moveTo(0, dy * r);
      ctx.lineTo(s * r * 0.55, dy * r - r * 0.22); ctx.stroke();
    }
    ctx.restore();
  }
  poly(ctx, [[496, 492], [584, 492], [570, 544], [510, 544]], v.monsteraPot);
  fillRound(ctx, 488, 480, 104, 17, 7, v.monsteraPot);
  ctx.fillStyle = 'rgba(255,240,210,0.8)';
  for (let i = 0; i < 5; i++) disc(ctx, 514 + i * 14, 518, 4, 'rgba(255,240,210,0.8)', false);
}

function paintBenchAndCat(ctx, v) {
  // Potting bench across the middle foreground.
  softShadow(ctx, 252, 506, 170, 16);
  fillRound(ctx, 96, 452, 316, 16, 6, '#a8744a');
  fillRound(ctx, 110, 468, 14, 40, 5, '#8a6a4a');
  fillRound(ctx, 384, 468, 14, 40, 5, '#8a6a4a');
  fillRound(ctx, 104, 492, 300, 11, 5, '#96754f');
  // Cushion with the sleeping cat.
  fillRound(ctx, 150, 424, 150, 32, 15, '#c95d7d');
  ctx.fillStyle = 'rgba(255,240,210,0.6)';
  for (let i = 0; i < 6; i++) disc(ctx, 172 + i * 22, 440, 4.5, 'rgba(255,240,210,0.6)', false);
  seatedCat(ctx, 226, 434, 0.58, v.catFur, v.catStripe, '#e05656');
  label(ctx, 'z', 272, 356, 26, 'rgba(90,110,150,0.85)');
  label(ctx, 'z', 290, 336, 34, 'rgba(90,110,150,0.65)');
  // Small pots and a trowel on the bench.
  pottedPlant(ctx, 120, 452, 0.55, '#b45a3c', '#4f8262', '#e05656');
  pottedPlant(ctx, 330, 452, 0.5, '#2e6f8e', '#5a9d6e', '#ffd166');
  ctx.save(); ctx.translate(362, 444); ctx.rotate(0.5);
  fillRound(ctx, -6, -34, 12, 26, 5, '#b07a45');
  poly(ctx, [[-11, -8], [11, -8], [4, 16], [-4, 16]], '#9fb6c4');
  ctx.restore();
  // Terracotta stack under the bench.
  for (let i = 0; i < 3; i++) {
    poly(ctx, [[132 + i * 4, 478 - i * 13], [176 - i * 4, 478 - i * 13],
               [168 - i * 4, 504 - i * 13], [140 + i * 4, 504 - i * 13]], '#c06a44');
  }
  shelfJar(ctx, 330, 452, 30, 48, '#d9a05a', '#3f6b4f');
}

function paintWateringCanAndHose(ctx, v) {
  // Watering can on the bench end, spout showering a sprout tray.
  softShadow(ctx, 452, 456, 46, 9);
  ctx.strokeStyle = v.wateringCan; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(430, 430); ctx.lineTo(388, 398); ctx.stroke();
  ellipse(ctx, 384, 394, 15, 10, v.wateringCan, true);
  ctx.strokeStyle = 'rgba(110,180,220,0.85)'; ctx.lineWidth = 3.5;
  for (const dx of [-14, -5, 5, 14]) {
    ctx.beginPath(); ctx.moveTo(384 + dx, 402);
    ctx.quadraticCurveTo(384 + dx * 1.5, 424, 384 + dx * 1.7, 442); ctx.stroke();
  }
  fillRound(ctx, 424, 402, 58, 52, 12, v.wateringCan);
  ctx.strokeStyle = v.wateringCan; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(453, 404, 24, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(482, 414);
  ctx.quadraticCurveTo(508, 428, 484, 448); ctx.stroke();
  disc(ctx, 453, 428, 13, 'rgba(255,246,227,0.9)', false);
  label(ctx, '❀', 453, 429, 17, v.wateringCan);
  fillRound(ctx, 344, 442, 84, 14, 5, '#6e5240');
  for (let i = 0; i < 5; i++) {
    const sx = 356 + i * 16;
    ctx.strokeStyle = '#4f9d69'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx, 442); ctx.lineTo(sx, 430); ctx.stroke();
    ellipse(ctx, sx - 6, 428, 7, 4, '#5a9d6e', true);
    ellipse(ctx, sx + 6, 428, 7, 4, '#6fae7e', true);
  }
  // Coiled hose with a brass nozzle, foreground left.
  softShadow(ctx, 76, 540, 58, 12);
  ctx.strokeStyle = v.hoseColour; ctx.lineCap = 'round';
  for (const [r, w] of [[44, 13], [31, 12], [19, 11]]) {
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.arc(76, 508, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(76, 508, 44, Math.PI * 1.1, Math.PI * 1.55); ctx.stroke();
  ctx.strokeStyle = v.hoseColour; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(112, 532); ctx.quadraticCurveTo(150, 546, 176, 534); ctx.stroke();
  poly(ctx, [[172, 524], [198, 530], [196, 544], [170, 542]], '#c98a2e');
}

function paintPumpkinCrate(ctx, v) {
  softShadow(ctx, 286, 546, 78, 13);
  fillRound(ctx, 222, 500, 130, 46, 7, '#a8744a');
  ctx.strokeStyle = 'rgba(90,60,35,0.6)'; ctx.lineWidth = 4;
  for (const y of [514, 530]) {
    ctx.beginPath(); ctx.moveTo(226, y); ctx.lineTo(348, y); ctx.stroke();
  }
  for (const x of [240, 286, 332]) {
    ctx.beginPath(); ctx.moveTo(x, 502); ctx.lineTo(x, 544); ctx.stroke();
  }
  // Squash and gourds in the crate either way; the big pumpkin is the knob.
  ellipse(ctx, 252, 496, 24, 18, '#e9b44c', true);
  ellipse(ctx, 330, 498, 20, 15, '#7fae5a', true);
  if (v.pumpkinPresent) {
    ellipse(ctx, 290, 484, 40, 31, '#e07f2e', true);
    ctx.strokeStyle = '#b85f1e'; ctx.lineWidth = 4;
    for (const dx of [-24, -12, 12, 24]) {
      ctx.beginPath(); ctx.moveTo(290 + dx, 458);
      ctx.quadraticCurveTo(290 + dx * 1.25, 484, 290 + dx, 510); ctx.stroke();
    }
    fillRound(ctx, 283, 444, 14, 18, 5, '#4f7d3a');
    ellipse(ctx, 272, 472, 13, 8, 'rgba(255,220,170,0.55)');
  } else {
    ellipse(ctx, 290, 494, 30, 17, '#a8c686', true);
    ellipse(ctx, 290, 488, 18, 11, '#c4dc9e');
  }
}

function paintBirdAndButterfly(ctx, v) {
  // Perch stand top right with a round robin.
  fillRound(ctx, 556, 150, 8, 118, 4, '#6e5240');
  ctx.strokeStyle = '#6e5240'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(528, 154); ctx.lineTo(584, 154); ctx.stroke();
  if (v.birdPresent) {
    softShadow(ctx, 556, 158, 24, 6);
    ellipse(ctx, 556, 128, 24, 27, '#7a8fb4', true);
    ellipse(ctx, 556, 138, 16, 19, '#f2e3ce');
    ellipse(ctx, 556, 132, 13, 15, '#e05656');
    disc(ctx, 556, 102, 17, '#8aa3c4');
    disc(ctx, 550, 100, 3.2, '#2e2036', false);
    disc(ctx, 562, 100, 3.2, '#2e2036', false);
    poly(ctx, [[550, 108], [562, 108], [556, 117]], '#e8913f', false);
    ellipse(ctx, 534, 128, 9, 19, '#5a7396', true);
    ellipse(ctx, 578, 128, 9, 19, '#5a7396', true);
    poly(ctx, [[546, 152], [566, 152], [572, 178], [540, 178]], '#5a7396');
    ctx.strokeStyle = '#e8913f'; ctx.lineWidth = 4;
    for (const dx of [-8, 8]) {
      ctx.beginPath(); ctx.moveTo(556 + dx, 152); ctx.lineTo(556 + dx, 160); ctx.stroke();
    }
  }
  if (v.butterflyPresent) {
    const bx = 196, by = 196;
    glowDisc(ctx, bx, by, 44, 'rgba(255,220,160,0.4)');
    for (const s of [-1, 1]) {
      ellipse(ctx, bx + s * 20, by - 12, 21, 14, '#b388ff', true);
      ellipse(ctx, bx + s * 16, by + 13, 16, 11, '#8e6fe8', true);
      disc(ctx, bx + s * 22, by - 13, 5.5, '#ffd166', false);
      disc(ctx, bx + s * 15, by + 13, 4, '#f28bb4', false);
    }
    ellipse(ctx, bx, by, 6, 20, '#3a2b4f', true);
    disc(ctx, bx, by - 22, 7, '#3a2b4f');
    ctx.strokeStyle = '#3a2b4f'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(bx, by - 27);
      ctx.quadraticCurveTo(bx + s * 12, by - 40, bx + s * 18, by - 38); ctx.stroke();
      disc(ctx, bx + s * 19, by - 38, 3.4, '#f28bb4', false);
    }
    ctx.strokeStyle = 'rgba(120,100,170,0.55)'; ctx.lineWidth = 3;
    ctx.setLineDash([2, 7]);
    ctx.beginPath(); ctx.moveTo(bx - 66, by + 52);
    ctx.quadraticCurveTo(bx - 30, by + 10, bx - 8, by + 16); ctx.stroke();
    ctx.setLineDash([]);
  }
}

export function paintGreenhouse(ctx, v) {
  paintGlassHouse(ctx, v);
  paintShelfTiers(ctx);
  paintSunflower(ctx, v);
  paintSignAndLights(ctx, v);
  // The gardener with a hand fork, between bench and monstera.
  standingPerson(ctx, 378, 548, 0.96, {
    skin: '#f2c29b', hair: '#a8542e', top: '#e9b44c', bottom: '#3f6b4f',
    hat: v.gardenerHat, apron: '#5a8262', armLift: 0.35,
  });
  paintBenchAndCat(ctx, v);
  paintWateringCanAndHose(ctx, v);
  paintPumpkinCrate(ctx, v);
  paintMonstera(ctx, v);
  paintBirdAndButterfly(ctx, v);
  glowDisc(ctx, 300, 260, 320, 'rgba(255,244,190,0.10)');
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, 597, 557);
}
