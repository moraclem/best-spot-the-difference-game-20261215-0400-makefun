// shapes.js — painter's toolbox: soft outlined shapes and reusable props.
// Every scene is drawn from these so both panels share one illustrated style:
// warm fills, a darker ink outline, and a soft contact shadow under big objects.

export const INK = 'rgba(46,32,54,0.55)';

export function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, colour, outline = true) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
  if (outline) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke(); }
}

export function disc(ctx, x, y, r, colour, outline = true) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
  if (outline) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke(); }
}

export function ellipse(ctx, x, y, rx, ry, colour, outline = false) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
  if (outline) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke(); }
}

export function poly(ctx, points, colour, outline = true) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  if (outline) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke(); }
}

export function softShadow(ctx, x, y, rx, ry) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
  g.addColorStop(0, 'rgba(30,18,40,0.34)');
  g.addColorStop(1, 'rgba(30,18,40,0)');
  ctx.save();
  ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y);
  ctx.beginPath(); ctx.arc(x, y, rx, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}

export function glowDisc(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(0.55, colour.replace(/[\d.]+\)$/, '0.18)'));
  g.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill();
}

export function label(ctx, text, x, y, size, colour, align = 'center', weight = 800) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// A string of festoon bulbs sagging between two points.
export function festoonLights(ctx, x1, y1, x2, y2, sag, bulbs, palette, flipAt = -1, flipColour = '#7ee0d2') {
  ctx.strokeStyle = 'rgba(40,28,50,0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const colour = i === flipAt ? flipColour : palette[i % palette.length];
    glowDisc(ctx, bx, by + 9, 17, 'rgba(255,206,110,0.55)');
    ctx.strokeStyle = 'rgba(40,28,50,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 5); ctx.stroke();
    disc(ctx, bx, by + 11, 6.5, colour);
    disc(ctx, bx - 2, by + 8.5, 2, 'rgba(255,255,255,0.85)', false);
  }
}

// Triangular bunting flags along a sagging cord.
export function buntingFlags(ctx, x1, y1, x2, y2, sag, flags, palette, flipAt = -1, flipColour = '#ffffff') {
  ctx.strokeStyle = 'rgba(40,28,50,0.7)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t0 = i / flags, t1 = (i + 0.82) / flags, tm = (t0 + t1) / 2;
    const pt = (t) => [
      (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2,
      (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2,
    ];
    const [ax, ay] = pt(t0), [bx, by] = pt(t1), [mx, my] = pt(tm);
    poly(ctx, [[ax, ay], [bx, by], [mx, my + 30]], i === flipAt ? flipColour : palette[i % palette.length]);
  }
}

// A potted plant: terracotta pot, layered leaves, optional flowers.
export function pottedPlant(ctx, x, y, scale, potColour, leafColour, flowerColour = null) {
  softShadow(ctx, x, y + 4, 34 * scale, 9 * scale);
  for (let i = -3; i <= 3; i++) {
    const lean = i * 0.32;
    const tipX = x + Math.sin(lean) * 52 * scale;
    const tipY = y - 34 * scale - Math.cos(lean) * 44 * scale;
    ctx.strokeStyle = leafColour; ctx.lineWidth = 5 * scale; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 26 * scale);
    ctx.quadraticCurveTo(x + Math.sin(lean) * 26 * scale, y - 52 * scale, tipX, tipY);
    ctx.stroke();
    ellipse(ctx, tipX, tipY, 13 * scale, 7 * scale, leafColour, true);
    if (flowerColour && i % 2 === 0) disc(ctx, tipX, tipY - 4 * scale, 6 * scale, flowerColour);
  }
  poly(ctx, [[x - 24 * scale, y - 30 * scale], [x + 24 * scale, y - 30 * scale],
             [x + 17 * scale, y], [x - 17 * scale, y]], potColour);
  fillRound(ctx, x - 27 * scale, y - 38 * scale, 54 * scale, 12 * scale, 5 * scale, potColour);
}

// A glass jar with contents and a lid, for shelves and stalls.
export function shelfJar(ctx, x, y, w, h, contents, lidColour) {
  fillRound(ctx, x, y, w, h, 7, 'rgba(214,236,240,0.55)');
  fillRound(ctx, x + 3, y + h * 0.34, w - 6, h * 0.62, 5, contents, false);
  for (let i = 0; i < 4; i++) {
    disc(ctx, x + w * (0.28 + 0.16 * i), y + h * (0.52 + (i % 2) * 0.2), w * 0.11, 'rgba(255,255,255,0.35)', false);
  }
  fillRound(ctx, x - 2, y - 9, w + 4, 12, 4, lidColour);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(x + 5, y + 6, 5, h - 14);
}

// A row of leaning books with varied heights and spine bands.
export function bookRow(ctx, x, y, count, palette, skipAt = -1) {
  let cx = x;
  for (let i = 0; i < count; i++) {
    const w = 17 + ((i * 7) % 9);
    const h = 52 + ((i * 13) % 22);
    if (i !== skipAt) {
      const lean = i === count - 1 ? 7 : 0;
      ctx.save(); ctx.translate(cx + w / 2, y); ctx.rotate(lean * Math.PI / 180);
      fillRound(ctx, -w / 2, -h, w, h, 3, palette[i % palette.length]);
      ctx.fillStyle = 'rgba(255,240,210,0.85)';
      ctx.fillRect(-w / 2 + 3, -h + 9, w - 6, 5);
      ctx.fillRect(-w / 2 + 3, -16, w - 6, 5);
      ctx.restore();
    }
    cx += w + 3;
  }
  return cx;
}

// A seated cat with ears, tail curl, stripes and a face. Colour is the variant knob.
export function seatedCat(ctx, x, y, scale, fur, stripe, collar = null) {
  softShadow(ctx, x, y + 6 * scale, 46 * scale, 11 * scale);
  ctx.strokeStyle = fur; ctx.lineWidth = 13 * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 26 * scale, y - 8 * scale);
  ctx.quadraticCurveTo(x + 58 * scale, y - 4 * scale, x + 52 * scale, y - 38 * scale);
  ctx.stroke();
  ctx.strokeStyle = stripe; ctx.lineWidth = 5 * scale;
  ctx.beginPath(); ctx.moveTo(x + 54 * scale, y - 26 * scale); ctx.lineTo(x + 50 * scale, y - 40 * scale); ctx.stroke();
  ellipse(ctx, x, y - 30 * scale, 33 * scale, 36 * scale, fur, true);
  ellipse(ctx, x, y - 22 * scale, 19 * scale, 26 * scale, 'rgba(255,246,230,0.9)');
  poly(ctx, [[x - 26 * scale, y - 86 * scale], [x - 30 * scale, y - 112 * scale], [x - 6 * scale, y - 96 * scale]], fur);
  poly(ctx, [[x + 26 * scale, y - 86 * scale], [x + 30 * scale, y - 112 * scale], [x + 6 * scale, y - 96 * scale]], fur);
  poly(ctx, [[x - 23 * scale, y - 92 * scale], [x - 25 * scale, y - 104 * scale], [x - 13 * scale, y - 95 * scale]], '#f2a7b8', false);
  poly(ctx, [[x + 23 * scale, y - 92 * scale], [x + 25 * scale, y - 104 * scale], [x + 13 * scale, y - 95 * scale]], '#f2a7b8', false);
  disc(ctx, x, y - 78 * scale, 29 * scale, fur);
  ctx.strokeStyle = stripe; ctx.lineWidth = 4 * scale; ctx.lineCap = 'round';
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath(); ctx.moveTo(x + dx * scale, y - 104 * scale); ctx.lineTo(x + dx * scale, y - 94 * scale); ctx.stroke();
  }
  disc(ctx, x - 11 * scale, y - 80 * scale, 3.6 * scale, '#2e2036', false);
  disc(ctx, x + 11 * scale, y - 80 * scale, 3.6 * scale, '#2e2036', false);
  poly(ctx, [[x - 4 * scale, y - 70 * scale], [x + 4 * scale, y - 70 * scale], [x, y - 65 * scale]], '#e56b8c', false);
  ctx.strokeStyle = 'rgba(46,32,54,0.65)'; ctx.lineWidth = 2 * scale;
  for (const s of [-1, 1]) for (const dy of [-4, 3]) {
    ctx.beginPath(); ctx.moveTo(x + s * 16 * scale, y + (dy - 68) * scale);
    ctx.lineTo(x + s * 34 * scale, y + (dy - 71) * scale); ctx.stroke();
  }
  if (collar) {
    ctx.strokeStyle = collar; ctx.lineWidth = 7 * scale;
    ctx.beginPath(); ctx.arc(x, y - 56 * scale, 24 * scale, 0.25, Math.PI - 0.25); ctx.stroke();
    disc(ctx, x, y - 34 * scale, 6 * scale, '#ffd166');
  }
  ellipse(ctx, x - 20 * scale, y - 4 * scale, 13 * scale, 7 * scale, fur, true);
  ellipse(ctx, x + 20 * scale, y - 4 * scale, 13 * scale, 7 * scale, fur, true);
}

// A friendly standing person: head, hair or hat, body, arms. Poses via armLift.
export function standingPerson(ctx, x, y, scale, opts) {
  const { skin = '#f2c29b', hair = '#5a3a2e', top = '#3f7f8c', bottom = '#44506e',
          hat = null, armLift = 0, apron = null, scarf = null } = opts;
  softShadow(ctx, x, y + 5 * scale, 40 * scale, 10 * scale);
  fillRound(ctx, x - 17 * scale, y - 74 * scale, 15 * scale, 74 * scale, 6 * scale, bottom);
  fillRound(ctx, x + 3 * scale, y - 74 * scale, 15 * scale, 74 * scale, 6 * scale, bottom);
  ellipse(ctx, x - 11 * scale, y - 2 * scale, 13 * scale, 6 * scale, '#3a2b3f', true);
  ellipse(ctx, x + 12 * scale, y - 2 * scale, 13 * scale, 6 * scale, '#3a2b3f', true);
  poly(ctx, [[x - 27 * scale, y - 72 * scale], [x + 27 * scale, y - 72 * scale],
             [x + 22 * scale, y - 138 * scale], [x - 22 * scale, y - 138 * scale]], top);
  if (apron) {
    poly(ctx, [[x - 19 * scale, y - 76 * scale], [x + 19 * scale, y - 76 * scale],
               [x + 15 * scale, y - 130 * scale], [x - 15 * scale, y - 130 * scale]], apron);
    ctx.strokeStyle = 'rgba(120,90,70,0.6)'; ctx.lineWidth = 2.5 * scale;
    ctx.beginPath(); ctx.moveTo(x - 18 * scale, y - 102 * scale); ctx.lineTo(x + 18 * scale, y - 102 * scale); ctx.stroke();
  }
  ctx.strokeStyle = top; ctx.lineWidth = 15 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 22 * scale, y - 130 * scale);
  ctx.quadraticCurveTo(x - 40 * scale, y - 104 * scale, x - 34 * scale, y - 78 * scale); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 22 * scale, y - 130 * scale);
  ctx.quadraticCurveTo(x + (40 + armLift * 6) * scale, y - (104 + armLift * 26) * scale,
                       x + (36 + armLift * 8) * scale, y - (78 + armLift * 52) * scale); ctx.stroke();
  disc(ctx, x - 34 * scale, y - 74 * scale, 8 * scale, skin);
  disc(ctx, x + (36 + armLift * 8) * scale, y - (74 + armLift * 52) * scale, 8 * scale, skin);
  disc(ctx, x, y - 162 * scale, 25 * scale, skin);
  ctx.beginPath(); ctx.arc(x, y - 168 * scale, 25 * scale, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(x, y - 196 * scale, x - 25 * scale, y - 168 * scale);
  ctx.fillStyle = hair; ctx.fill();
  disc(ctx, x - 9 * scale, y - 162 * scale, 3 * scale, '#2e2036', false);
  disc(ctx, x + 9 * scale, y - 162 * scale, 3 * scale, '#2e2036', false);
  ctx.strokeStyle = '#8a4b3a'; ctx.lineWidth = 2.6 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - 152 * scale, 8 * scale, 0.25, Math.PI - 0.25); ctx.stroke();
  ellipse(ctx, x - 16 * scale, y - 152 * scale, 6 * scale, 4 * scale, 'rgba(240,140,140,0.55)');
  ellipse(ctx, x + 16 * scale, y - 152 * scale, 6 * scale, 4 * scale, 'rgba(240,140,140,0.55)');
  if (scarf) {
    fillRound(ctx, x - 20 * scale, y - 142 * scale, 40 * scale, 15 * scale, 7 * scale, scarf);
    fillRound(ctx, x + 6 * scale, y - 132 * scale, 13 * scale, 34 * scale, 5 * scale, scarf);
  }
  if (hat === 'chef') {
    fillRound(ctx, x - 21 * scale, y - 196 * scale, 42 * scale, 20 * scale, 6 * scale, '#fff7ea');
    disc(ctx, x - 14 * scale, y - 198 * scale, 15 * scale, '#fff7ea');
    disc(ctx, x + 14 * scale, y - 198 * scale, 15 * scale, '#fff7ea');
    disc(ctx, x, y - 208 * scale, 17 * scale, '#fff7ea');
  } else if (hat === 'cap') {
    ctx.beginPath(); ctx.arc(x, y - 172 * scale, 26 * scale, Math.PI, 0);
    ctx.fillStyle = '#c94f4f'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ellipse(ctx, x + 26 * scale, y - 172 * scale, 17 * scale, 6 * scale, '#a83e3e', true);
  } else if (hat === 'sun') {
    ellipse(ctx, x, y - 178 * scale, 40 * scale, 10 * scale, '#f2d38a', true);
    ctx.beginPath(); ctx.arc(x, y - 178 * scale, 22 * scale, Math.PI, 0);
    ctx.fillStyle = '#f6dd9e'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#d96c4f'; ctx.fillRect(x - 22 * scale, y - 186 * scale, 44 * scale, 8 * scale);
  }
}

// A round wall clock; hourAngle/minuteAngle in radians from twelve, clockwise.
export function wallClock(ctx, x, y, r, hourAngle, minuteAngle, face = '#fff6e3', rim = '#7a4a35') {
  softShadow(ctx, x + 4, y + 6, r, r * 0.9);
  disc(ctx, x, y, r, rim);
  disc(ctx, x, y, r * 0.84, face);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    const big = i % 3 === 0;
    disc(ctx, x + Math.sin(a) * r * 0.68, y - Math.cos(a) * r * 0.68, big ? 3.4 : 2, '#6b4a3a', false);
  }
  ctx.strokeStyle = '#3a2b3f'; ctx.lineCap = 'round';
  ctx.lineWidth = r * 0.11;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(hourAngle) * r * 0.46, y - Math.cos(hourAngle) * r * 0.46); ctx.stroke();
  ctx.lineWidth = r * 0.07;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(minuteAngle) * r * 0.68, y - Math.cos(minuteAngle) * r * 0.68); ctx.stroke();
  disc(ctx, x, y, r * 0.1, '#c94f4f', false);
}

// A hanging pendant lamp with a warm glow; shade colour is a variant knob.
export function pendantLamp(ctx, x, cordTop, shadeY, shadeColour, lit = true) {
  ctx.strokeStyle = 'rgba(40,28,50,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, cordTop); ctx.lineTo(x, shadeY); ctx.stroke();
  if (lit) glowDisc(ctx, x, shadeY + 30, 62, 'rgba(255,208,120,0.5)');
  poly(ctx, [[x - 34, shadeY + 30], [x + 34, shadeY + 30], [x + 15, shadeY], [x - 15, shadeY]], shadeColour);
  disc(ctx, x, shadeY + 34, 10, lit ? '#ffe9b0' : '#9a93a8');
}

// A framed window with mullions; lit windows glow amber, dark ones show night blue.
export function framedWindow(ctx, x, y, w, h, lit, frame = '#6e4630', curtain = null) {
  fillRound(ctx, x - 7, y - 7, w + 14, h + 14, 8, frame);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  if (lit) { g.addColorStop(0, '#ffe3a1'); g.addColorStop(1, '#ffb45e'); }
  else { g.addColorStop(0, '#2c3a63'); g.addColorStop(1, '#1c2747'); }
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (!lit) {
    for (let i = 0; i < 9; i++) {
      disc(ctx, x + 12 + ((i * 37) % (w - 24)), y + 14 + ((i * 53) % (h - 40)), 2.2, 'rgba(255,244,200,0.9)', false);
    }
    disc(ctx, x + w - 30, y + 34, 13, '#f6ead0', false);
    disc(ctx, x + w - 23, y + 29, 11, '#2c3a63', false);
  } else {
    ctx.fillStyle = 'rgba(160,90,40,0.35)';
    ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
    disc(ctx, x + w * 0.3, y + h * 0.42, 15, 'rgba(120,70,40,0.5)', false);
    fillRound(ctx, x + w * 0.58, y + h * 0.3, 26, 34, 4, 'rgba(120,70,40,0.45)', false);
  }
  if (curtain) {
    poly(ctx, [[x, y], [x + w * 0.3, y], [x + w * 0.16, y + h * 0.72], [x, y + h]], curtain);
    poly(ctx, [[x + w, y], [x + w * 0.7, y], [x + w * 0.84, y + h * 0.72], [x + w, y + h]], curtain);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x + 6 + i * 9, y + 12 + i * 26, 4, 16);
      ctx.fillRect(x + w - 10 - i * 9, y + 12 + i * 26, 4, 16);
    }
  }
  ctx.strokeStyle = frame; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  fillRound(ctx, x - 12, y + h + 5, w + 24, 11, 4, frame);
}

// A conifer with layered branches and an optional snow cap.
export function pineTree(ctx, x, groundY, h, green, snow = false, trunk = '#5d4030') {
  softShadow(ctx, x, groundY + 4, h * 0.34, h * 0.07);
  fillRound(ctx, x - h * 0.045, groundY - h * 0.2, h * 0.09, h * 0.2, 4, trunk);
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const wHalf = h * (0.34 - t * 0.2);
    const baseY = groundY - h * (0.14 + t * 0.62);
    const tipY = baseY - h * 0.34;
    poly(ctx, [[x - wHalf, baseY], [x + wHalf, baseY], [x, tipY]], green);
    if (snow) {
      poly(ctx, [[x - wHalf * 0.55, baseY - h * 0.15], [x + wHalf * 0.55, baseY - h * 0.15], [x, tipY]],
        'rgba(244,248,255,0.92)', false);
    }
  }
}

// A round-canopy tree with fruit dots.
export function roundTree(ctx, x, groundY, h, leaf, fruit = null) {
  softShadow(ctx, x, groundY + 4, h * 0.36, h * 0.07);
  ctx.strokeStyle = '#6b4a33'; ctx.lineWidth = h * 0.07; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, groundY);
  ctx.quadraticCurveTo(x + h * 0.04, groundY - h * 0.34, x - h * 0.02, groundY - h * 0.52); ctx.stroke();
  ctx.lineWidth = h * 0.045;
  ctx.beginPath(); ctx.moveTo(x, groundY - h * 0.36);
  ctx.quadraticCurveTo(x - h * 0.2, groundY - h * 0.5, x - h * 0.3, groundY - h * 0.66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, groundY - h * 0.4);
  ctx.quadraticCurveTo(x + h * 0.22, groundY - h * 0.52, x + h * 0.3, groundY - h * 0.7); ctx.stroke();
  const blobs = [[0, -0.78, 0.34], [-0.3, -0.66, 0.26], [0.3, -0.7, 0.27], [-0.14, -0.56, 0.24], [0.16, -0.54, 0.23]];
  for (const [dx, dy, r] of blobs) disc(ctx, x + dx * h, groundY + dy * h, r * h, leaf);
  if (fruit) {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, rr = h * (0.16 + (i % 3) * 0.09);
      disc(ctx, x + Math.cos(a) * rr * 1.25, groundY - h * 0.7 + Math.sin(a) * rr, h * 0.035, fruit);
    }
  }
}

// Scattered ground texture: pebbles, tufts or sparkles inside a band.
export function groundSpeckle(ctx, x, y, w, h, count, colour, seed = 7) {
  ctx.fillStyle = colour;
  let s = seed * 2654435761 % 4294967296;
  const next = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < count; i++) {
    const px = x + next() * w, py = y + next() * h, r = 2 + next() * 4;
    ctx.beginPath(); ctx.ellipse(px, py, r, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
}
