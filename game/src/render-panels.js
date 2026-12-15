// Panel renderer: paints the backdrop, both pictures, the rings on found
// differences (on BOTH panels), hint pulses, miss marks and particle bursts.

import { drawItem } from './painters.js';
import { PANEL_W, PANEL_H } from './scenes.js';
import { makeRng } from './rng.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 118;
export const LEFT_X = 24;
export const RIGHT_X = VIEW_W - 24 - PANEL_W;

// The backdrop never changes during a set, so it is painted once into an
// offscreen canvas and blitted — the per-frame cost is items and markers.
let backdropCache = { key: '', canvas: null };

function drawBackdrop(ctx, level, seed) {
  const key = `${level.id}:${seed}`;
  if (backdropCache.key !== key) {
    const off = document.createElement('canvas');
    off.width = PANEL_W; off.height = PANEL_H;
    backdrop(off.getContext('2d'), level, seed);
    backdropCache = { key, canvas: off };
  }
  ctx.drawImage(backdropCache.canvas, 0, 0);
}

function backdrop(ctx, level, seed) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, level.sky[0]);
  grad.addColorStop(0.55, level.sky[1]);
  grad.addColorStop(1, level.sky[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);

  const rng = makeRng(seed ^ 0x9e3779b9);
  const kind = level.backdrop;
  if (kind === 'harbor' || kind === 'alpine' || kind === 'market') {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(rng.range(4, 596), rng.range(4, 240), rng.range(0.8, 2.1), 0, 7); ctx.fill(); }
  }
  if (kind === 'harbor') {
    ctx.fillStyle = 'rgba(20,30,70,0.55)';
    ctx.beginPath(); ctx.moveTo(0, 250);
    for (let x = 0; x <= PANEL_W; x += 60) ctx.lineTo(x, 218 + Math.sin(x * 0.02 + seed) * 22);
    ctx.lineTo(PANEL_W, 300); ctx.lineTo(0, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = level.ground; ctx.fillRect(0, 330, PANEL_W, PANEL_H - 330);
    ctx.strokeStyle = 'rgba(160,225,255,0.5)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const x = rng.range(8, 560), y = rng.range(345, 548), w = rng.range(16, 42);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 6, x + w, y); ctx.stroke();
    }
    ctx.fillStyle = '#6d4c36'; ctx.fillRect(0, 252, PANEL_W, 86);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let x = 0; x < PANEL_W; x += 42) ctx.fillRect(x, 252, 3, 86);
  }
  if (kind === 'market') {
    for (let row = 0; row < 3; row++) {
      const y = 168 + row * 128;
      ctx.fillStyle = row % 2 ? '#8c3a5e' : '#a34a3a';
      for (let x = 0; x < PANEL_W; x += 60) {
        ctx.beginPath(); ctx.arc(x + 30, y, 32, 0, Math.PI); ctx.fill();
      }
      ctx.fillStyle = 'rgba(30,14,34,0.72)'; ctx.fillRect(0, y + 62, PANEL_W, 12);
    }
    ctx.fillStyle = level.ground; ctx.fillRect(0, 500, PANEL_W, 60);
  }
  if (kind === 'greenhouse') {
    ctx.strokeStyle = 'rgba(70,130,110,0.4)'; ctx.lineWidth = 3;
    for (let x = 0; x <= PANEL_W; x += 100) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, PANEL_H); ctx.stroke(); }
    for (let y = 0; y <= PANEL_H; y += 92) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PANEL_W, y); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(rng.range(60, 540), rng.range(30, 150), 70, 22, 0, 0, 7); ctx.fill(); }
    for (const y of [178, 266, 356, 444, 530]) {
      ctx.fillStyle = '#8a6544'; ctx.fillRect(0, y, PANEL_W, 11);
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, y + 11, PANEL_W, 4);
    }
  }
  if (kind === 'library') {
    for (let col = 0; col < 4; col++) {
      ctx.fillStyle = 'rgba(24,12,36,0.55)';
      ctx.fillRect(col * 150 + 4, 96, 142, 452);
      ctx.strokeStyle = '#8a6544'; ctx.lineWidth = 5;
      ctx.strokeRect(col * 150 + 4, 96, 142, 452);
    }
    for (const y of [184, 270, 356, 446, 532]) { ctx.fillStyle = '#8a6544'; ctx.fillRect(0, y, PANEL_W, 10); }
    const glow = ctx.createRadialGradient(300, 70, 10, 300, 70, 330);
    glow.addColorStop(0, 'rgba(255,214,140,0.4)'); glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  }
  if (kind === 'alpine') {
    ctx.fillStyle = '#5a7fa8';
    for (const [x, h] of [[-40, 190], [150, 250], [340, 205], [500, 265]]) {
      ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x + 130, 300 - h); ctx.lineTo(x + 260, 300); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(x + 98, 300 - h + 52); ctx.lineTo(x + 130, 300 - h); ctx.lineTo(x + 162, 300 - h + 52);
      ctx.lineTo(x + 142, 300 - h + 40); ctx.lineTo(x + 130, 300 - h + 54); ctx.lineTo(x + 116, 300 - h + 40);
      ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5a7fa8';
    }
    ctx.fillStyle = level.ground; ctx.fillRect(0, 300, PANEL_W, PANEL_H - 300);
    ctx.fillStyle = 'rgba(160,200,235,0.5)';
    for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.ellipse(rng.range(0, 600), rng.range(315, 552), rng.range(14, 44), 5, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 110; i++) { ctx.beginPath(); ctx.arc(rng.range(0, 600), rng.range(0, 540), rng.range(1, 2.6), 0, 7); ctx.fill(); }
  }
  if (kind === 'reef') {
    ctx.fillStyle = 'rgba(190,245,255,0.16)';
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 88;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 34, 0); ctx.lineTo(x + 92, PANEL_H); ctx.lineTo(x + 30, PANEL_H);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = level.ground;
    ctx.beginPath(); ctx.moveTo(0, 505);
    for (let x = 0; x <= PANEL_W; x += 50) ctx.quadraticCurveTo(x + 25, 488 + Math.sin(x) * 8, x + 50, 505);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,140,110,0.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const x = rng.range(8, 592), h = rng.range(36, 96);
      ctx.beginPath(); ctx.moveTo(x, 545);
      ctx.quadraticCurveTo(x + rng.range(-16, 16), 545 - h / 2, x + rng.range(-22, 22), 545 - h);
      ctx.stroke();
    }
  }
}

// The cream mount goes down BEFORE the picture; only the label sits on top.
function panelMount(ctx, x) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#fff8ea';
  ctx.beginPath(); ctx.roundRect(x - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 16); ctx.fill();
  ctx.restore();
}

function panelLabel(ctx, x, label) {
  ctx.fillStyle = 'rgba(24,16,38,0.88)';
  ctx.beginPath(); ctx.roundRect(x + 12, PANEL_Y + 10, 118, 30, 15); ctx.fill();
  ctx.fillStyle = '#ffe9a3';
  ctx.font = '800 16px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 71, PANEL_Y + 26);
}

function drawPanel(ctx, game, x, items, side, now) {
  panelMount(ctx, x);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 10); ctx.clip();
  ctx.translate(x, PANEL_Y);
  drawBackdrop(ctx, game.level, game.seed);
  for (const item of items) drawItem(ctx, item);

  // Hint pulse: a breathing ring around the region, never the exact spot.
  if (game.hint && now < game.hint.until) {
    const d = game.hint.diff;
    const hx = side === 'left' ? d.x : d.rx, hy = side === 'left' ? d.y : d.ry;
    const pulse = 52 + Math.sin(now / 160) * 10;
    ctx.beginPath(); ctx.arc(hx, hy, pulse, 0, 7);
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,209,102,0.95)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(hx, hy, pulse + 12, 0, 7);
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,209,102,0.45)'; ctx.stroke();
  }

  // Found rings on both panels, numbered so progress reads at a glance.
  for (const d of game.diffs) {
    if (!d.found) continue;
    const cx = side === 'left' ? d.x : d.rx, cy = side === 'left' ? d.y : d.ry;
    const age = Math.min(1, (now - d.foundAt) / 380);
    const pop = 1 + Math.sin(age * Math.PI) * 0.35;
    const r = d.radius * pop;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    ctx.lineWidth = 4; ctx.strokeStyle = '#2ee66b'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + r * 0.72, cy - r * 0.72, 13, 0, 7);
    ctx.fillStyle = '#2ee66b'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.fillStyle = '#0c2b16'; ctx.font = '900 15px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(d.id + 1), cx + r * 0.72, cy - r * 0.71);
  }

  // Miss marks fade where the wrong click landed.
  for (const miss of game.misses) {
    if (miss.side !== side) continue;
    const age = (now - miss.at) / 700;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    ctx.lineWidth = 6; ctx.strokeStyle = '#ff4757'; ctx.lineCap = 'round';
    const s = 17;
    ctx.beginPath();
    ctx.moveTo(miss.x - s, miss.y - s); ctx.lineTo(miss.x + s, miss.y + s);
    ctx.moveTo(miss.x + s, miss.y - s); ctx.lineTo(miss.x - s, miss.y + s);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Particle burst on a find.
  for (const p of game.particles) {
    if (p.side !== side) continue;
    const age = (now - p.at) / p.life;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * age * 60, p.y + p.vy * age * 60 + age * age * 42, p.r * (1 - age * 0.5), 0, 7);
    ctx.fillStyle = p.colour; ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  panelLabel(ctx, x, side === 'left' ? 'ORIGINAL' : 'THE TWIN');
}

export function drawPanels(ctx, game, now) {
  drawPanel(ctx, game, LEFT_X, game.scene.items, 'left', now);
  drawPanel(ctx, game, RIGHT_X, game.rightItems, 'right', now);

  // Keyboard crosshair, mirrored on the twin so keyboard play reads clearly.
  if (game.crosshair.visible && game.mode === 'playing') {
    for (const x of [LEFT_X, RIGHT_X]) {
      const cx = x + game.crosshair.x, cy = PANEL_Y + game.crosshair.y;
      ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 7);
      ctx.lineWidth = 3; ctx.strokeStyle = '#ffd166'; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 10, cy);
      ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 28, cy);
      ctx.moveTo(cx, cy - 28); ctx.lineTo(cx, cy - 10);
      ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 28);
      ctx.stroke();
    }
  }
}

export function panelAt(px, py) {
  if (py < PANEL_Y || py > PANEL_Y + PANEL_H) return null;
  if (px >= LEFT_X && px <= LEFT_X + PANEL_W) return { side: 'left', x: px - LEFT_X, y: py - PANEL_Y };
  if (px >= RIGHT_X && px <= RIGHT_X + PANEL_W) return { side: 'right', x: px - RIGHT_X, y: py - PANEL_Y };
  return null;
}
