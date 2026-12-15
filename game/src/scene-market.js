// scene-market.js — Set 4: Lantern Row night market, the busiest hunt.
// Three stalls under striped awnings, festoon lanterns, a noodle vendor,
// a street musician, crates of fruit and the market cat supervising it all.

import {
  INK, fillRound, disc, ellipse, poly, softShadow, glowDisc, label,
  verticalGradient, festoonLights, buntingFlags, seatedCat,
  standingPerson, framedWindow, groundSpeckle, shelfJar,
} from './shapes.js';

export const MARKET_DEFAULTS = {
  signWord: 'NOODLE MOON',
  awningStripe: '#c94f4f',
  lanternFlipAt: -1,
  vendorHat: 'cap',
  catFur: '#e8e0d0',
  catStripe: '#b8a888',
  scooterColour: '#2e8b8b',
  priceTag: '12',
  bannerFlipAt: -1,
  moonBite: 1,
  upstairsLit: true,
  guitarColour: '#b07a45',
  fruitColour: '#e8913f',
  steamPresent: true,
  customerScarf: '#f2c14e',
};

function paintNightStreet(ctx, v) {
  verticalGradient(ctx, 0, 0, 600, 560,
    [[0, '#1d2447'], [0.4, '#33305e'], [0.68, '#5a3f66'], [1, '#7a4a5e']]);
  let s = 987654;
  const next = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < 60; i++) {
    disc(ctx, next() * 600, next() * 170, 1 + next() * 1.7,
      `rgba(255,244,210,${0.3 + next() * 0.65})`, false);
  }
  glowDisc(ctx, 64, 56, 52, 'rgba(246,234,208,0.38)');
  disc(ctx, 64, 56, 26, '#f6ead0');
  disc(ctx, 64 + 15 * v.moonBite, 48, 21, '#232a52', false);
  // Rooftop silhouettes with lit windows behind the stalls.
  const roofs = [[-10, 96, 150, 150], [128, 66, 170, 180], [318, 88, 150, 160], [452, 58, 160, 190]];
  for (const [x, y, w, h] of roofs) {
    ctx.fillStyle = '#2a2c52';
    ctx.fillRect(x, y, w, h);
    poly(ctx, [[x - 8, y], [x + w / 2, y - 34], [x + w + 8, y]], '#22244a', false);
  }
  for (let i = 0; i < 22; i++) {
    const wx = 18 + ((i * 83) % 560), wy = 84 + ((i * 47) % 110);
    ctx.fillStyle = i % 3 ? 'rgba(255,205,120,0.85)' : 'rgba(140,170,220,0.5)';
    ctx.fillRect(wx, wy, 15, 20);
    ctx.strokeStyle = 'rgba(20,22,48,0.8)'; ctx.lineWidth = 2;
    ctx.strokeRect(wx, wy, 15, 20);
  }
  // The upstairs window that matters, above the right stall.
  framedWindow(ctx, 492, 84, 66, 84, v.upstairsLit, '#3a3a66', '#7a4a8c');
  // Cobblestone street.
  verticalGradient(ctx, 0, 452, 600, 108, [[0, '#5a4660'], [1, '#42324e']]);
  ctx.strokeStyle = 'rgba(30,22,44,0.55)'; ctx.lineWidth = 3;
  for (let row = 0; row < 3; row++) {
    const y = 478 + row * 30;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const x = i * 72 + (row % 2) * 36;
      ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x - 10, y); ctx.stroke();
    }
  }
  groundSpeckle(ctx, 4, 458, 592, 96, 70, 'rgba(255,214,150,0.20)', 71);
  ellipse(ctx, 300, 506, 270, 40, 'rgba(255,190,110,0.13)');
}

function stripedAwning(ctx, x, y, w, stripeA, stripeB, scallop = true) {
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    poly(ctx, [[sx, y], [sx + w / stripes, y],
               [sx + w / stripes - 8, y + 52], [sx - 8, y + 52]],
      i % 2 ? stripeB : stripeA);
  }
  if (scallop) {
    for (let i = 0; i < stripes; i++) {
      const sx = x + (w / stripes) * (i + 0.5) - 8;
      ctx.beginPath(); ctx.arc(sx, y + 52, w / stripes / 2, 0, Math.PI);
      ctx.fillStyle = i % 2 ? stripeB : stripeA; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    }
  }
  fillRound(ctx, x - 6, y - 9, w + 12, 13, 6, '#5d4030');
}

function stallFrame(ctx, x, w, counterY) {
  fillRound(ctx, x, 196, 12, counterY - 196 + 66, 5, '#6e4630');
  fillRound(ctx, x + w - 12, 196, 12, counterY - 196 + 66, 5, '#6e4630');
  softShadow(ctx, x + w / 2, counterY + 74, w / 2 + 8, 15);
  fillRound(ctx, x - 4, counterY, w + 8, 72, 9, '#8a5a3a');
  fillRound(ctx, x - 10, counterY - 12, w + 20, 17, 7, '#b07a45');
  for (let i = 0; i < 3; i++) {
    fillRound(ctx, x + 14 + i * (w / 3), counterY + 16, w / 3 - 26, 42, 7, '#96684a');
  }
}

function paintFruitStall(ctx, v) {
  stallFrame(ctx, 16, 180, 392);
  ctx.fillStyle = 'rgba(46,32,54,0.45)';
  ctx.fillRect(28, 240, 156, 152);
  stripedAwning(ctx, 10, 188, 192, '#2e8b8b', '#f4e3ce');
  label(ctx, 'FRUIT', 106, 224, 21, '#ffe9b0');
  // Hanging scale and price cards.
  ctx.strokeStyle = '#c9a24e'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(52, 244); ctx.lineTo(52, 276); ctx.stroke();
  ellipse(ctx, 52, 284, 26, 9, '#c9a24e', true);
  disc(ctx, 42, 274, 10, v.fruitColour);
  disc(ctx, 60, 272, 10, v.fruitColour);
  disc(ctx, 51, 262, 10, v.fruitColour);
  // Tiered crates of fruit on the counter.
  const crate = (x, y, colour, leafy) => {
    fillRound(ctx, x, y, 76, 34, 6, '#a8744a');
    ctx.strokeStyle = 'rgba(90,60,35,0.6)'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(x + 3, y + 17); ctx.lineTo(x + 73, y + 17); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      disc(ctx, x + 14 + i * 17, y - 4, 11.5, colour);
      if (leafy) ellipse(ctx, x + 18 + i * 17, y - 15, 7, 4, '#5a9d6e', true);
    }
    for (let i = 0; i < 3; i++) disc(ctx, x + 22 + i * 17, y - 18, 11, colour);
  };
  crate(26, 348, v.fruitColour, true);
  crate(108, 348, '#c22f4e', true);
  crate(66, 306, '#a8c686', false);
  // Bananas and a melon stack beside the stall.
  ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(168, 300);
    ctx.quadraticCurveTo(146 + i * 13, 330, 152 + i * 13, 352); ctx.stroke();
  }
  ellipse(ctx, 44, 478, 30, 23, '#4f8262', true);
  ellipse(ctx, 92, 484, 26, 20, '#5a9d6e', true);
  ellipse(ctx, 66, 456, 27, 21, '#6fae7e', true);
  ctx.strokeStyle = 'rgba(30,70,45,0.6)'; ctx.lineWidth = 3.5;
  for (const [mx, my] of [[44, 478], [92, 484], [66, 456]]) {
    ctx.beginPath(); ctx.moveTo(mx - 12, my - 16);
    ctx.quadraticCurveTo(mx - 18, my, mx - 12, my + 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx + 12, my - 16);
    ctx.quadraticCurveTo(mx + 18, my, mx + 12, my + 16); ctx.stroke();
  }
}

function paintNoodleStall(ctx, v) {
  stallFrame(ctx, 212, 186, 392);
  ctx.fillStyle = 'rgba(52,34,52,0.5)';
  ctx.fillRect(224, 240, 162, 152);
  // Back shelf of jars and stacked bowls.
  fillRound(ctx, 230, 292, 150, 10, 4, '#7a4a35');
  shelfJar(ctx, 238, 240, 30, 52, '#c94f4f', '#5d4030');
  shelfJar(ctx, 276, 248, 26, 44, '#e9b44c', '#2e8b8b');
  shelfJar(ctx, 352, 240, 30, 52, '#7fae5a', '#5d4030');
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(330, 286 - i * 11, 17, 0.15, Math.PI - 0.15);
    ctx.fillStyle = ['#f4e3ce', '#7ee0d2', '#f28bb4'][i]; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  }
  stripedAwning(ctx, 206, 188, 198, v.awningStripe, '#f4e3ce');
  // The big sign above the awning.
  softShadow(ctx, 305, 176, 112, 12);
  fillRound(ctx, 206, 118, 198, 54, 14, '#7a2e3e');
  fillRound(ctx, 214, 125, 182, 40, 10, '#93394c', false);
  disc(ctx, 238, 145, 15, '#f4e3ce');
  ctx.beginPath(); ctx.arc(238, 142, 12, 0.2, Math.PI - 0.2);
  ctx.fillStyle = '#e9b44c'; ctx.fill();
  ctx.strokeStyle = '#f4e3ce'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(246, 132); ctx.lineTo(258, 120); ctx.stroke();
  label(ctx, v.signWord, 322, 146, 26, '#ffe9b0');
  // Vendor behind the counter, ladle raised.
  standingPerson(ctx, 262, 468, 0.92, {
    skin: '#c98a5e', hair: '#241a2e', top: '#2e6f8e', bottom: '#3a3a52',
    hat: v.vendorHat, apron: '#f4e3ce', armLift: 0.8,
  });
  // Steaming stock pot and noodle bowls on the counter.
  softShadow(ctx, 348, 392, 52, 10);
  fillRound(ctx, 312, 340, 74, 52, 12, '#8f9bb0');
  ellipse(ctx, 349, 342, 37, 11, '#b8c4d4', true);
  ellipse(ctx, 349, 341, 29, 8, '#e8a34e');
  for (let i = 0; i < 5; i++) disc(ctx, 330 + i * 10, 340, 4.5, '#7fae5a', false);
  ctx.strokeStyle = '#6d7a90'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(312, 358); ctx.quadraticCurveTo(296, 366, 310, 380); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(386, 358); ctx.quadraticCurveTo(402, 366, 388, 380); ctx.stroke();
  if (v.steamPresent) {
    ctx.strokeStyle = 'rgba(255,248,235,0.9)'; ctx.lineWidth = 6;
    for (const dx of [-20, 0, 20]) {
      ctx.beginPath(); ctx.moveTo(349 + dx, 330);
      ctx.bezierCurveTo(338 + dx, 310, 362 + dx, 298, 350 + dx, 276); ctx.stroke();
    }
  }
  for (const [bx, soup] of [[238, '#e8a34e'], [284, '#c96f5e']]) {
    ctx.beginPath(); ctx.arc(bx, 372, 24, 0.1, Math.PI - 0.1);
    ctx.fillStyle = '#f4e3ce'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ellipse(ctx, bx, 372, 23, 6.5, soup);
    ctx.strokeStyle = '#f6dd9e'; ctx.lineWidth = 3.5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(bx - 12 + i * 11, 370);
      ctx.quadraticCurveTo(bx - 6 + i * 11, 362, bx + i * 11, 370); ctx.stroke();
    }
  }
  // Hanging price board.
  ctx.strokeStyle = 'rgba(40,28,50,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(392, 244); ctx.lineTo(384, 266);
  ctx.moveTo(392, 244); ctx.lineTo(404, 266); ctx.stroke();
  fillRound(ctx, 368, 266, 52, 62, 8, '#33473f');
  label(ctx, 'BOWL', 394, 284, 14, '#e8f0e4');
  label(ctx, v.priceTag, 394, 310, 30, '#ffd166');
}

function paintLanternStall(ctx, v) {
  stallFrame(ctx, 412, 176, 392);
  ctx.fillStyle = 'rgba(46,32,54,0.45)';
  ctx.fillRect(424, 240, 152, 152);
  stripedAwning(ctx, 406, 188, '#7a4a8c', '#f4e3ce');
  label(ctx, 'LANTERNS', 500, 224, 20, '#ffe9b0');
  // Rows of glowing paper lanterns in the stall.
  const lantern = (x, y, r, colour) => {
    glowDisc(ctx, x, y, r * 2.1, 'rgba(255,206,110,0.45)');
    ctx.strokeStyle = 'rgba(40,28,50,0.8)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x, y - r - 14); ctx.lineTo(x, y - r + 2); ctx.stroke();
    ellipse(ctx, x, y, r * 0.82, r, colour, true);
    ctx.strokeStyle = 'rgba(90,40,40,0.4)'; ctx.lineWidth = 2.5;
    for (const t of [-0.45, 0, 0.45]) {
      ctx.beginPath(); ctx.ellipse(x, y, Math.abs(t) * r + 3, r * 0.96, 0, 0, Math.PI * 2); ctx.stroke();
    }
    fillRound(ctx, x - 8, y - r - 5, 16, 8, 3, '#c98a2e');
    ctx.strokeStyle = '#c94f4f'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y + r + 3); ctx.lineTo(x, y + r + 17); ctx.stroke();
  };
  lantern(448, 282, 27, '#e05656');
  lantern(502, 274, 31, '#f2c14e');
  lantern(552, 284, 25, '#7ee0d2');
  lantern(472, 340, 23, '#f28bb4');
  lantern(530, 344, 26, '#ffb45e');
  // Toy pinwheels in a bucket on the counter.
  poly(ctx, [[428, 356], [466, 356], [460, 392], [434, 392]], '#44506e');
  for (const [px, py, c] of [[438, 322, '#e05656'], [456, 314, '#2e8b8b'], [470, 328, '#f2c14e']]) {
    ctx.strokeStyle = '#c9b18c'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(447, 360); ctx.lineTo(px, py); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.5;
      poly(ctx, [[px, py], [px + Math.cos(a) * 17, py + Math.sin(a) * 17],
                 [px + Math.cos(a + 0.9) * 10, py + Math.sin(a + 0.9) * 10]], c);
    }
    disc(ctx, px, py, 4, '#fff6e3');
  }
}

function paintStreetLife(ctx, v) {
  // Customer with a shopping bag, foreground left-centre.
  standingPerson(ctx, 176, 552, 0.94, {
    skin: '#f2c29b', hair: '#7a4a2e', top: '#7a4a8c', bottom: '#33305e',
    scarf: v.customerScarf, armLift: 0.15,
  });
  fillRound(ctx, 128, 478, 44, 52, 7, '#e9b44c');
  ctx.strokeStyle = '#a8744a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(150, 480, 15, Math.PI, 0); ctx.stroke();
  disc(ctx, 150, 502, 13, '#f4e3ce', false);
  label(ctx, '✿', 150, 503, 17, '#c94f4f');
  ellipse(ctx, 140, 476, 11, 8, '#e8913f', true);
  ellipse(ctx, 162, 474, 11, 8, '#c22f4e', true);
  // Market cat on a crate, centre foreground.
  softShadow(ctx, 300, 540, 62, 12);
  fillRound(ctx, 256, 492, 90, 46, 7, '#a8744a');
  ctx.strokeStyle = 'rgba(90,60,35,0.6)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(260, 515); ctx.lineTo(342, 515); ctx.stroke();
  for (const x of [278, 324]) {
    ctx.beginPath(); ctx.moveTo(x, 495); ctx.lineTo(x, 535); ctx.stroke();
  }
  seatedCat(ctx, 301, 500, 0.62, v.catFur, v.catStripe, '#c94f4f');
  // Musician with a guitar, foreground right.
  standingPerson(ctx, 438, 552, 0.94, {
    skin: '#8a5a3f', hair: '#241a2e', top: '#2e8b8b', bottom: '#5a3a52',
    armLift: 0.45,
  });
  ctx.save(); ctx.translate(464, 472); ctx.rotate(-0.5);
  ellipse(ctx, 0, 16, 34, 30, v.guitarColour, true);
  ellipse(ctx, 6, -12, 25, 22, v.guitarColour, true);
  disc(ctx, 2, 2, 12, '#3a2413');
  disc(ctx, 2, 2, 15, 'rgba(0,0,0,0)');
  ctx.strokeStyle = 'rgba(255,240,210,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(2, 2, 15, 0, Math.PI * 2); ctx.stroke();
  fillRound(ctx, 12, -52, 13, 46, 5, '#6e4630');
  fillRound(ctx, 10, -68, 17, 20, 5, '#5d4030');
  ctx.strokeStyle = 'rgba(255,248,235,0.85)'; ctx.lineWidth = 1.8;
  for (const dx of [-4, 0, 4]) {
    ctx.beginPath(); ctx.moveTo(18 + dx, -64); ctx.lineTo(2 + dx, 34); ctx.stroke();
  }
  ctx.restore();
  label(ctx, '♪', 528, 392, 34, 'rgba(255,233,176,0.9)');
  label(ctx, '♫', 556, 362, 28, 'rgba(126,224,210,0.85)');
  // Parked scooter at the right edge, fully inside the panel.
  softShadow(ctx, 528, 542, 56, 11);
  disc(ctx, 498, 522, 19, '#2e2036');
  disc(ctx, 498, 522, 9, '#b8c4d4');
  disc(ctx, 562, 522, 19, '#2e2036');
  disc(ctx, 562, 522, 9, '#b8c4d4');
  poly(ctx, [[494, 522], [522, 470], [548, 470], [566, 522], [548, 522],
             [534, 492], [512, 492], [506, 522]], v.scooterColour);
  fillRound(ctx, 506, 452, 52, 17, 8, '#3a2b3f');
  ctx.strokeStyle = v.scooterColour; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(560, 518); ctx.lineTo(568, 448); ctx.stroke();
  ctx.strokeStyle = '#3a2b3f'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(568, 448); ctx.quadraticCurveTo(552, 436, 538, 442); ctx.stroke();
  glowDisc(ctx, 574, 462, 26, 'rgba(255,233,176,0.6)');
  disc(ctx, 572, 462, 10, '#ffe9b0');
  fillRound(ctx, 482, 486, 34, 26, 7, '#a8744a');
  ellipse(ctx, 499, 484, 15, 9, '#7fae5a', true);
}

export function paintMarket(ctx, v) {
  paintNightStreet(ctx, v);
  paintFruitStall(ctx, v);
  paintLanternStall(ctx, v);
  // Overhead strings cross the street; the noodle stall and its sign are
  // painted over their middle so the sign stays readable.
  buntingFlags(ctx, 6, 104, 300, 86, 18, 9,
    ['#e05656', '#f2c14e', '#2e8b8b', '#f28bb4'], v.bannerFlipAt, '#ffffff');
  buntingFlags(ctx, 300, 86, 594, 104, 18, 9,
    ['#f28bb4', '#2e8b8b', '#f2c14e', '#e05656']);
  festoonLights(ctx, 20, 140, 580, 140, 24, 11,
    ['#ffd166', '#ffb45e', '#f28bb4', '#7ee0d2'], v.lanternFlipAt, '#b388ff');
  paintNoodleStall(ctx, v);
  paintStreetLife(ctx, v);
  glowDisc(ctx, 300, 330, 330, 'rgba(255,190,110,0.10)');
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, 597, 557);
}
