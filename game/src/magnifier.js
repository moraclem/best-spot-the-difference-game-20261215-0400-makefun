// magnifier.js — the synced twin lens. Hold the mouse (or Space at the
// keyboard crosshair) and both pictures zoom the same spot at once, so a
// suspected difference can be compared pixel for pixel.

import { circle, ringStroke, textLabel, roundedRect } from './shapes.js';

export const LENS_RADIUS = 96;
export const LENS_ZOOM = 2.2;

export function drawLensOnPanel(ctx, sceneCanvas, panelX, panelY, spotX, spotY) {
  const cx = panelX + spotX;
  const cy = panelY + spotY;
  const view = (LENS_RADIUS * 2) / LENS_ZOOM;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, LENS_RADIUS, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#101830';
  ctx.fillRect(cx - LENS_RADIUS, cy - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2);
  ctx.drawImage(
    sceneCanvas,
    spotX - view / 2, spotY - view / 2, view, view,
    cx - LENS_RADIUS, cy - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2,
  );
  const sheen = ctx.createLinearGradient(cx - LENS_RADIUS, cy - LENS_RADIUS, cx + LENS_RADIUS, cy + LENS_RADIUS);
  sheen.addColorStop(0, 'rgba(255,255,255,0.20)');
  sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(20,30,70,0.12)');
  ctx.fillStyle = sheen;
  ctx.fillRect(cx - LENS_RADIUS, cy - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2);
  ctx.restore();
  ringStroke(ctx, cx, cy, LENS_RADIUS + 5, '#8a6a2f', 10);
  ringStroke(ctx, cx, cy, LENS_RADIUS + 10, '#c9a24e', 3);
  ctx.beginPath();
  ctx.arc(cx, cy, LENS_RADIUS + 5, Math.PI * 1.05, Math.PI * 1.55);
  ctx.strokeStyle = 'rgba(255,240,200,0.85)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ringStroke(ctx, cx, cy, LENS_RADIUS - 2, 'rgba(255,255,255,0.75)', 2.4);
  const hx = cx + Math.cos(Math.PI / 4) * (LENS_RADIUS + 8);
  const hy = cy + Math.sin(Math.PI / 4) * (LENS_RADIUS + 8);
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 34, hy + 34);
  ctx.strokeStyle = '#6e5136';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 34, hy + 34);
  ctx.strokeStyle = '#8a6a4a';
  ctx.lineWidth = 9;
  ctx.stroke();
  circle(ctx, cx, cy, 3, 'rgba(255,90,78,0.9)');
}

export function drawLensTag(ctx, x, y) {
  roundedRect(ctx, x - 86, y - 19, 172, 38, 19, 'rgba(16,24,48,0.88)');
  ringStroke(ctx, x - 62, y, 10, '#f2c14e', 3.4);
  line(ctx, x - 55, y + 7, x - 47, y + 15, '#f2c14e', 4);
  textLabel(ctx, 'MAGNIFIER ×2.2', x + 14, y + 1, 19, '#ffe9a8');
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}
