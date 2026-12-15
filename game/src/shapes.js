// shapes.js — small canvas drawing primitives shared by every scene.
// Each helper takes the 2D context first and draws one clean flat shape,
// so scene files read like a list of placed objects instead of path math.

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundedRect(ctx, x, y, w, h, r, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ringStroke(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function radialGlow(ctx, x, y, r, inner, outer) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function softShadow(ctx, x, y, rx, ry) {
  ellipse(ctx, x, y, rx, ry, 'rgba(20,24,50,0.18)');
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 24 * scale, 13 * scale, color);
}

export function pineTree(ctx, x, y, h, trunk, leaves) {
  fillRect(ctx, x - 3, y - h * 0.18, 6, h * 0.18, trunk);
  triangle(ctx, x - h * 0.30, y - h * 0.14, x + h * 0.30, y - h * 0.14, x, y - h * 0.62, leaves);
  triangle(ctx, x - h * 0.24, y - h * 0.44, x + h * 0.24, y - h * 0.44, x, y - h * 0.86, leaves);
  triangle(ctx, x - h * 0.16, y - h * 0.70, x + h * 0.16, y - h * 0.70, x, y - h, leaves);
}

export function roundTree(ctx, x, y, r, trunk, leaves, darkLeaves) {
  fillRect(ctx, x - 4, y - r * 0.9, 8, r * 0.9, trunk);
  circle(ctx, x, y - r * 1.25, r, leaves);
  circle(ctx, x - r * 0.62, y - r * 0.95, r * 0.62, leaves);
  circle(ctx, x + r * 0.62, y - r * 0.95, r * 0.62, leaves);
  circle(ctx, x - r * 0.3, y - r * 1.45, r * 0.42, darkLeaves);
  circle(ctx, x + r * 0.38, y - r * 1.1, r * 0.36, darkLeaves);
}

export function birdSilhouette(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.7, x, y);
  ctx.quadraticCurveTo(x + size * 0.4, y - size * 0.7, x + size, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.18);
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function starShape(ctx, x, y, r, color, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function windowPane(ctx, x, y, w, h, lit, frame) {
  roundedRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  fillRect(ctx, x, y, w, h, lit ? '#ffd97a' : '#33415e');
  if (lit) fillRect(ctx, x, y, w, h * 0.4, 'rgba(255,255,255,0.25)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function stripedAwning(ctx, x, y, w, h, colorA, colorB, stripes) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    polygon(ctx, [
      [x + i * sw, y], [x + (i + 1) * sw, y],
      [x + (i + 1) * sw + 6, y + h], [x + i * sw + 6, y + h],
    ], i % 2 === 0 ? colorA : colorB);
  }
  for (let i = 0; i < stripes; i++) {
    circle(ctx, x + i * sw + sw / 2 + 6, y + h, sw / 2, i % 2 === 0 ? colorA : colorB);
  }
}

export function textLabel(ctx, text, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function clockFace(ctx, x, y, r, hourAngle, minuteAngle) {
  circle(ctx, x, y, r, '#fdf6e3');
  ringStroke(ctx, x, y, r, '#5b4a2f', 3);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, i % 3 === 0 ? 2.6 : 1.5, '#5b4a2f');
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#33302a', 4);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.75, y - Math.cos(minuteAngle) * r * 0.75, '#33302a', 3);
  circle(ctx, x, y, 3.5, '#b23a48');
}

export function lampPost(ctx, x, y, h, lit) {
  fillRect(ctx, x - 2.5, y - h, 5, h, '#2e3440');
  fillRect(ctx, x - 9, y - 4, 18, 5, '#2e3440');
  if (lit) radialGlow(ctx, x, y - h - 8, 42, 'rgba(255,214,120,0.55)', 'rgba(255,214,120,0)');
  circle(ctx, x, y - h - 8, 9, lit ? '#ffe3a3' : '#8b93a7');
  triangle(ctx, x - 13, y - h - 14, x + 13, y - h - 14, x, y - h - 26, '#2e3440');
}

export function catSilhouette(ctx, x, y, scale, color, tailUp = true) {
  ellipse(ctx, x, y, 16 * scale, 10 * scale, color);
  circle(ctx, x + 15 * scale, y - 8 * scale, 8 * scale, color);
  triangle(ctx, x + 9 * scale, y - 13 * scale, x + 13 * scale, y - 20 * scale, x + 15 * scale, y - 12 * scale, color);
  triangle(ctx, x + 17 * scale, y - 12 * scale, x + 21 * scale, y - 19 * scale, x + 22 * scale, y - 11 * scale, color);
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 15 * scale, y - 2 * scale);
    ctx.quadraticCurveTo(x - 26 * scale, y - 16 * scale, x - 20 * scale, y - 26 * scale);
  } else {
    ctx.moveTo(x - 15 * scale, y + 2 * scale);
    ctx.quadraticCurveTo(x - 28 * scale, y + 8 * scale, x - 34 * scale, y + 2 * scale);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.5 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
  fillRect(ctx, x - 11 * scale, y + 6 * scale, 4.5 * scale, 9 * scale, color);
  fillRect(ctx, x + 8 * scale, y + 6 * scale, 4.5 * scale, 9 * scale, color);
}

export function flowerPatch(ctx, x, y, count, petal, center, spread = 46) {
  for (let i = 0; i < count; i++) {
    const fx = x + ((i * 37) % spread) - spread / 2;
    const fy = y + ((i * 23) % 16) - 8;
    line(ctx, fx, fy + 8, fx, fy, '#3e7d44', 2);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 3.4, petal);
    }
    circle(ctx, fx, fy, 2.6, center);
  }
}

export function priceTag(ctx, x, y, text) {
  roundedRect(ctx, x - 17, y - 11, 34, 22, 4, '#fdf6e3');
  circle(ctx, x - 11, y, 2.6, '#c9a24e');
  textLabel(ctx, text, x + 3, y + 1, 14, '#7a4a3a');
}

export function buntingString(ctx, x1, y1, x2, y2, sag, colors, flags) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(40,36,60,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const mx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const my = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    triangle(ctx, mx - 9, my, mx + 9, my, mx, my + 17, colors[i % colors.length]);
  }
}
