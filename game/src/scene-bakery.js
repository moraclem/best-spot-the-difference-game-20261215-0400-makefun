// scene-bakery.js — Set 1: the Morning Crumb bakery at dawn.
// A warm interior that fills the panel: sign, window, menu board, shelves of
// jars, a baker behind a laden counter, and the shop cat in the foreground.
// Variant knobs (v.*) are the differences; defaults paint the left picture.

import {
  INK, fillRound, disc, ellipse, poly, softShadow, glowDisc, label,
  verticalGradient, festoonLights, buntingFlags, pottedPlant, shelfJar,
  bookRow, seatedCat, standingPerson, wallClock, pendantLamp, framedWindow,
} from './shapes.js';

export const BAKERY_DEFAULTS = {
  signWord: 'MORNING CRUMB',
  windowLit: true,
  clockHour: 1.15,          // about 2:10 — the bakers start early
  clockMinute: 1.05,
  cakeFrosting: '#f28bb4',
  mugPresent: true,
  bakerHat: 'chef',
  catFur: '#e8913f',
  catStripe: '#b85f22',
  lampShade: '#2e8b8b',
};

function paintWallpaper(ctx) {
  verticalGradient(ctx, 0, 0, 600, 560, [[0, '#f7dfba'], [0.55, '#f3cf9f'], [1, '#e8b982']]);
  ctx.fillStyle = 'rgba(190,120,70,0.16)';
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 13; col++) {
      const x = 26 + col * 47 + (row % 2) * 23;
      const y = 30 + row * 52;
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Wainscot rail and panels along the lower wall.
  ctx.fillStyle = '#c97e4e';
  ctx.fillRect(0, 452, 600, 10);
  ctx.fillStyle = '#d99a63';
  ctx.fillRect(0, 462, 600, 44);
  ctx.strokeStyle = 'rgba(120,70,40,0.45)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) ctx.strokeRect(18 + i * 98, 470, 80, 30);
}

function paintCheckerFloor(ctx) {
  const top = 506;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 10; col++) {
      ctx.fillStyle = (row + col) % 2 ? '#8a5a44' : '#f0dcc0';
      const y = top + row * 27;
      ctx.beginPath();
      ctx.moveTo(col * 64 - row * 8, y);
      ctx.lineTo(col * 64 + 64 - row * 8, y);
      ctx.lineTo(col * 64 + 56 - row * 8, y + 27);
      ctx.lineTo(col * 64 - 8 - row * 8, y + 27);
      ctx.closePath(); ctx.fill();
    }
  }
  ellipse(ctx, 292, 532, 196, 24, 'rgba(165,62,72,0.85)');
  ellipse(ctx, 292, 532, 168, 18, 'rgba(214,120,110,0.9)');
  ellipse(ctx, 292, 532, 120, 12, 'rgba(240,190,150,0.9)');
}

function paintMenuBoard(ctx) {
  fillRound(ctx, 190, 116, 98, 132, 8, '#5d4030');
  fillRound(ctx, 198, 124, 82, 116, 5, '#33473f', false);
  label(ctx, 'TODAY', 239, 140, 17, '#ffe9b0');
  ctx.strokeStyle = 'rgba(255,240,210,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(210, 152); ctx.lineTo(268, 152); ctx.stroke();
  const rows = ['sourdough 6', 'cardamom 4', 'plum tart 5', 'rye loaf 5', 'cocoa bun 3'];
  rows.forEach((row, i) => label(ctx, row, 239, 168 + i * 17, 12.5, '#e8f0e4', 'center', 600));
}

function paintShelves(ctx) {
  const jarContents = ['#d96c4f', '#e9b44c', '#7fae5a', '#b45a7d', '#5a8fb4'];
  for (const shelfY of [196, 276]) {
    softShadow(ctx, 508, shelfY + 12, 82, 10);
    fillRound(ctx, 428, shelfY, 160, 12, 4, '#7a4a35');
    poly(ctx, [[442, shelfY + 12], [458, shelfY + 12], [442, shelfY + 30]], '#5d4030');
    poly(ctx, [[542, shelfY + 12], [558, shelfY + 12], [558, shelfY + 30]], '#5d4030');
  }
  shelfJar(ctx, 438, 138, 34, 58, jarContents[0], '#a83e3e');
  shelfJar(ctx, 480, 146, 30, 50, jarContents[1], '#2e8b8b');
  shelfJar(ctx, 518, 134, 36, 62, jarContents[2], '#7a4a35');
  bookRow(ctx, 438, 276, 4, ['#a83e3e', '#2e6f8e', '#e9b44c', '#5a7d4f']);
  shelfJar(ctx, 528, 222, 32, 54, jarContents[3], '#44506e');
  shelfJar(ctx, 564, 232, 26, 44, jarContents[4], '#a83e3e');
}

function paintSign(ctx, v) {
  softShadow(ctx, 300, 92, 180, 16);
  fillRound(ctx, 128, 14, 344, 68, 16, '#6e4630');
  fillRound(ctx, 138, 22, 324, 52, 11, '#8a5a3a', false);
  disc(ctx, 164, 48, 17, '#f2c14e');
  disc(ctx, 436, 48, 17, '#f2c14e');
  label(ctx, '✿', 164, 49, 20, '#8a5a3a');
  label(ctx, '✿', 436, 49, 20, '#8a5a3a');
  label(ctx, v.signWord, 300, 49, 33, '#ffe9b0');
}

function paintCakeStand(ctx, v) {
  softShadow(ctx, 112, 398, 62, 11);
  fillRound(ctx, 104, 372, 16, 24, 5, '#9fb6c4');
  ellipse(ctx, 112, 398, 40, 8, '#b9cdd9', true);
  ellipse(ctx, 112, 374, 58, 11, '#d7e6ee', true);
  // Three sponge layers under a thick cap of frosting.
  fillRound(ctx, 64, 344, 96, 30, 9, '#f6ddae');
  fillRound(ctx, 72, 318, 80, 28, 9, '#f9e8c4');
  fillRound(ctx, 64, 330, 96, 20, 9, v.cakeFrosting);
  for (let i = 0; i < 6; i++) {
    ellipse(ctx, 76 + i * 15, 352 + (i % 2) * 5, 7, 10, v.cakeFrosting);
  }
  for (let i = 0; i < 5; i++) {
    disc(ctx, 82 + i * 16, 320, 7, '#c22f4e');
    ctx.strokeStyle = '#4f7d3a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(82 + i * 16, 314); ctx.quadraticCurveTo(86 + i * 16, 306, 92 + i * 16, 306); ctx.stroke();
  }
}

function paintCounterTop(ctx, v) {
  // Croissant basket with a checked cloth.
  softShadow(ctx, 312, 400, 58, 10);
  poly(ctx, [[262, 366], [362, 366], [348, 400], [276, 400]], '#b07a45');
  ctx.strokeStyle = 'rgba(90,55,30,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(268 + i * 6, 376 + i * 7); ctx.lineTo(356 - i * 6, 376 + i * 7); ctx.stroke();
  }
  poly(ctx, [[262, 366], [362, 366], [352, 382], [272, 382]], '#f4e3ce');
  ctx.fillStyle = 'rgba(201,79,79,0.65)';
  for (let i = 0; i < 5; i++) ctx.fillRect(272 + i * 18, 366, 8, 15);
  for (const [cx, cy, rot] of [[288, 358, -0.5], [316, 350, 0.15], [342, 360, 0.6]]) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    ellipse(ctx, 0, 0, 24, 12, '#e0a458', true);
    ctx.strokeStyle = '#b07a35'; ctx.lineWidth = 3;
    for (const dx of [-12, 0, 12]) {
      ctx.beginPath(); ctx.moveTo(dx, -10); ctx.quadraticCurveTo(dx + 4, 0, dx, 10); ctx.stroke();
    }
    ctx.restore();
  }
  // Bread loaves on a board, right of the baker.
  softShadow(ctx, 492, 402, 66, 10);
  fillRound(ctx, 432, 390, 122, 13, 6, '#8a5a3a');
  for (const [lx, ly, w] of [[462, 372, 62], [516, 366, 70], [490, 344, 66]]) {
    ellipse(ctx, lx, ly, w / 2, 19, '#d99a55', true);
    ctx.strokeStyle = '#a86f35'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    for (const dx of [-16, 0, 16]) {
      ctx.beginPath(); ctx.moveTo(lx + dx - 6, ly - 12); ctx.lineTo(lx + dx + 6, ly - 4); ctx.stroke();
    }
  }
  // Cookie jar and a small till.
  shelfJar(ctx, 556, 336, 36, 62, '#c98a4b', '#a83e3e');
  fillRound(ctx, 24, 356, 52, 44, 7, '#44506e');
  fillRound(ctx, 32, 336, 36, 26, 5, '#5a6a8c');
  label(ctx, '6.00', 50, 349, 14, '#b8f0c8');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    disc(ctx, 34 + c * 11, 370 + r * 10, 3.6, '#e8eef4', false);
  }
  if (v.mugPresent) {
    softShadow(ctx, 218, 402, 34, 8);
    ctx.strokeStyle = '#c94f4f'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(244, 378, 14, -1.2, 1.2); ctx.stroke();
    fillRound(ctx, 192, 356, 48, 46, 9, '#e05656');
    ellipse(ctx, 216, 358, 22, 6, '#6b4226');
    disc(ctx, 216, 380, 11, '#ffe9b0', false);
    label(ctx, '✿', 216, 381, 15, '#c94f4f');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const dx of [-9, 7]) {
      ctx.beginPath(); ctx.moveTo(216 + dx, 346);
      ctx.quadraticCurveTo(210 + dx, 334, 218 + dx, 324); ctx.stroke();
    }
  } else {
    // A folded cloth where the mug would stand, so the counter still reads full.
    fillRound(ctx, 190, 386, 56, 15, 6, '#7fa8b8');
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillRect(196, 390, 44, 3); ctx.fillRect(196, 395, 44, 3);
  }
}

function paintCounterFront(ctx) {
  fillRound(ctx, 18, 402, 564, 108, 10, '#9c6242');
  fillRound(ctx, 12, 392, 576, 18, 8, '#c98a5a');
  for (let i = 0; i < 5; i++) {
    fillRound(ctx, 36 + i * 112, 424, 92, 66, 8, '#a86f49');
    ctx.strokeStyle = 'rgba(90,55,30,0.5)'; ctx.lineWidth = 3;
    roundedPanelStroke(ctx, 46 + i * 112, 433, 72, 48);
  }
  label(ctx, 'FRESH  ·  WARM  ·  DAILY', 300, 416, 15, 'rgba(255,233,176,0.85)');
}

function roundedPanelStroke(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x + 8, y); ctx.lineTo(x + w - 8, y); ctx.quadraticCurveTo(x + w, y, x + w, y + 8);
  ctx.lineTo(x + w, y + h - 8); ctx.quadraticCurveTo(x + w, y + h, x + w - 8, y + h);
  ctx.lineTo(x + 8, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - 8);
  ctx.lineTo(x, y + 8); ctx.quadraticCurveTo(x, y, x + 8, y);
  ctx.stroke();
}

// Hanging pans, a rolling pin and a framed poster fill the mid-wall so no
// stretch of the bakery reads as empty backdrop.
function paintWallExtras(ctx) {
  ctx.strokeStyle = '#7a4a35'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(196, 272); ctx.lineTo(330, 272); ctx.stroke();
  for (const [px, r, colour] of [[222, 21, '#9fb6c4'], [268, 25, '#c9744a'], [314, 20, '#7d8aa0']]) {
    ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px, 272); ctx.lineTo(px, 288); ctx.stroke();
    disc(ctx, px, 288 + r, r, colour);
    disc(ctx, px, 288 + r, r * 0.68, 'rgba(255,246,227,0.35)', false);
    disc(ctx, px - r * 0.3, 288 + r * 0.7, r * 0.18, 'rgba(255,255,255,0.7)', false);
  }
  ctx.save(); ctx.translate(196, 344); ctx.rotate(0.16);
  fillRound(ctx, -44, -11, 88, 22, 11, '#e2bc85');
  fillRound(ctx, -62, -6, 20, 12, 6, '#b07a45');
  fillRound(ctx, 42, -6, 20, 12, 6, '#b07a45');
  ctx.restore();
  // Framed poster of a rising sun over wheat, right wall under the shelves.
  fillRound(ctx, 452, 322, 112, 82, 8, '#6e4630');
  fillRound(ctx, 460, 330, 96, 66, 5, '#f7e3bc', false);
  disc(ctx, 508, 362, 19, '#f2a541', false);
  ctx.strokeStyle = '#c98a2e'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (const dx of [-34, -20, 20, 34]) {
    ctx.beginPath(); ctx.moveTo(508 + dx, 392);
    ctx.quadraticCurveTo(508 + dx * 1.15, 372, 508 + dx, 354); ctx.stroke();
    ellipse(ctx, 508 + dx, 352, 6, 9, '#e9b44c', true);
  }
  label(ctx, 'BAKED AT DAWN', 508, 340, 11, '#8a5a3a');
}

export function paintBakery(ctx, v) {
  paintWallpaper(ctx);
  paintCheckerFloor(ctx);
  framedWindow(ctx, 34, 124, 126, 176, v.windowLit, '#6e4630', '#c94f4f');
  pottedPlant(ctx, 97, 322, 0.62, '#b45a3c', '#4f7d3a', '#f28bb4');
  paintMenuBoard(ctx);
  paintShelves(ctx);
  paintWallExtras(ctx);
  wallClock(ctx, 352, 172, 42, v.clockHour, v.clockMinute);
  paintSign(ctx, v);
  buntingFlags(ctx, 176, 92, 424, 92, 20, 8,
    ['#e05656', '#f2c14e', '#2e8b8b', '#f28bb4', '#7fae5a']);
  pendantLamp(ctx, 62, 0, 52, v.lampShade);
  pendantLamp(ctx, 540, 0, 52, '#c94f4f');
  festoonLights(ctx, 8, 330, 180, 306, 16, 6, ['#ffd166', '#f28bb4', '#7ee0d2']);
  // The baker, waist behind the counter, waving a fresh tray hand.
  standingPerson(ctx, 386, 492, 1.02, {
    skin: '#c98a5e', hair: '#3a2b3f', top: '#f4e3ce', bottom: '#44506e',
    hat: v.bakerHat, apron: '#2e8b8b', armLift: 1,
  });
  paintCounterFront(ctx);
  paintCakeStand(ctx, v);
  paintCounterTop(ctx, v);
  // Foreground: the shop cat on the rug and a plant by the counter end.
  seatedCat(ctx, 508, 552, 0.66, v.catFur, v.catStripe, '#2e8b8b');
  pottedPlant(ctx, 66, 552, 0.85, '#2e6f8e', '#4f7d3a', '#ffd166');
  glowDisc(ctx, 300, 240, 300, 'rgba(255,214,140,0.13)');
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, 597, 557);
}
