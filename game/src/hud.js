// hud.js — everything around the pictures: the giant remaining counter,
// draining timer bar, find pips, streak flame, buttons, and the title /
// pause / result screens. Sized to read at a glance shrunk to 768 wide.

import { fillRect, roundedRect, circle, ellipse, polygon, line, textLabel, starShape } from './shapes.js';

export const LAYOUT = {
  width: 1280,
  height: 800,
  panelY: 128,
  panelLeftX: 16,
  panelRightX: 664,
  panelW: 600,
  panelH: 540,
};

export const BUTTONS = {
  hint: { x: 742, y: 706, w: 168, h: 62, label: 'HINT' },
  pause: { x: 922, y: 706, w: 104, h: 62, label: 'PAUSE' },
  restart: { x: 1038, y: 706, w: 104, h: 62, label: 'RESTART' },
  sets: { x: 1154, y: 706, w: 104, h: 62, label: 'SETS' },
};

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawFlame(ctx, x, y, scale) {
  polygon(ctx, [
    [x, y - 26 * scale], [x + 13 * scale, y - 4 * scale], [x + 10 * scale, y + 14 * scale],
    [x - 10 * scale, y + 14 * scale], [x - 13 * scale, y - 4 * scale],
  ], '#f2843c');
  polygon(ctx, [
    [x, y - 12 * scale], [x + 7 * scale, y + 2 * scale], [x + 5 * scale, y + 13 * scale],
    [x - 5 * scale, y + 13 * scale], [x - 7 * scale, y + 2 * scale],
  ], '#f7d154');
}

export function drawTimerBar(ctx, fraction, urgent, nowMs) {
  fillRect(ctx, 0, 0, LAYOUT.width, 16, '#0d1526');
  const color = fraction > 0.45 ? '#4ade80' : fraction > 0.22 ? '#f7b731' : '#ff5a4e';
  const pulse = urgent ? 0.72 + 0.28 * Math.sin(nowMs / 130) : 1;
  ctx.globalAlpha = pulse;
  fillRect(ctx, 0, 0, LAYOUT.width * Math.max(0, fraction), 16, color);
  ctx.globalAlpha = 1;
  fillRect(ctx, 0, 16, LAYOUT.width, 3, 'rgba(255,255,255,0.14)');
}

export function drawTopHud(ctx, view) {
  const { set, setIndex, left, total, secondsLeft, score, streak } = view;
  textLabel(ctx, `SET ${setIndex + 1} OF 5`, 28, 42, 19, '#8fb3e8', 'left');
  textLabel(ctx, set.name.toUpperCase(), 28, 78, 37, '#ffffff', 'left');
  textLabel(ctx, `${set.difficulty} · ${total} differences`, 28, 104, 19, '#c9d9ee', 'left');
  roundedRect(ctx, 468, 28, 344, 84, 42, '#f7b731');
  roundedRect(ctx, 476, 35, 328, 70, 35, '#ffd97a');
  textLabel(ctx, `${left} LEFT`, 640, 72, 62, '#5b3a08');
  if (streak >= 2) {
    drawFlame(ctx, 888, 56, 1.05);
    textLabel(ctx, `STREAK ×${streak}`, 888, 96, 20, '#ffb26b');
  }
  const urgent = secondsLeft <= 30;
  textLabel(ctx, formatClock(secondsLeft), 1252, 62, 54, urgent ? '#ff7a6e' : '#ffffff', 'right');
  textLabel(ctx, `SCORE ${score}`, 1252, 102, 22, '#ffe9a8', 'right');
  textLabel(ctx, 'TIME', 1136, 62, 16, '#8fb3e8', 'right');
}

export function drawFindPips(ctx, foundCount, total) {
  textLabel(ctx, 'FOUND', 28, 700, 17, '#8fb3e8', 'left');
  const step = Math.min(40, 560 / Math.max(1, total - 1 || 1));
  for (let i = 0; i < total; i++) {
    const px = 46 + i * step;
    if (i < foundCount) {
      circle(ctx, px, 738, 16, '#4ade80');
      line(ctx, px - 7, 738, px - 2, 744, '#14532d', 4);
      line(ctx, px - 2, 744, px + 8, 731, '#14532d', 4);
    } else {
      circle(ctx, px, 738, 16, '#26355a');
      textLabel(ctx, '?', px, 739, 19, '#8fb3e8');
    }
  }
}

export function drawButtons(ctx, view) {
  for (const [key, btn] of Object.entries(BUTTONS)) {
    const disabled = key === 'hint' && view.hintsLeft <= 0;
    const fill = key === 'hint' ? (disabled ? '#3a4666' : '#2a9d8f') : '#26355a';
    roundedRect(ctx, btn.x, btn.y, btn.w, btn.h, 14, fill);
    roundedRect(ctx, btn.x, btn.y, btn.w, 8, 4, 'rgba(255,255,255,0.22)');
    const label = key === 'hint' ? `HINT ×${view.hintsLeft}` : btn.label;
    textLabel(ctx, label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, key === 'hint' ? 26 : 21,
      disabled ? '#7d8aa0' : '#ffffff');
  }
}

export function drawBottomBar(ctx, view) {
  drawFindPips(ctx, view.foundCount, view.total);
  textLabel(ctx, view.message, 640, 690, 20, '#ffe9a8');
  textLabel(ctx, 'Click a difference · hold mouse for magnifier · H hint · arrows + Enter', 640, 782, 18, '#8fb3e8');
  drawButtons(ctx, view);
}

export function drawPanelFrames(ctx) {
  for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
    roundedRect(ctx, px - 5, LAYOUT.panelY - 5, LAYOUT.panelW + 10, LAYOUT.panelH + 10, 14, '#0d1526');
    roundedRect(ctx, px - 5, LAYOUT.panelY - 5, LAYOUT.panelW + 10, 7, 3, 'rgba(255,255,255,0.18)');
  }
  circle(ctx, 640, 398, 25, '#f7b731');
  textLabel(ctx, 'VS', 640, 399, 22, '#5b3a08');
}

export function drawStars(ctx, cx, cy, earned, scale = 1) {
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * 74 * scale;
    const sy = cy - (i === 1 ? 14 : 0) * scale;
    starShape(ctx, sx, sy, (i === 1 ? 40 : 32) * scale, i < earned ? '#f7b731' : '#3a4666');
    if (i < earned) starShape(ctx, sx - 6 * scale, sy - 8 * scale, 12 * scale, 'rgba(255,255,255,0.55)');
  }
}

export function drawTitleScreen(ctx, sets, progress) {
  fillRect(ctx, 0, 0, LAYOUT.width, LAYOUT.height, 'rgba(13,21,38,0.72)');
  textLabel(ctx, 'TWIN PEEKS', 640, 104, 92, '#ffd97a');
  textLabel(ctx, 'SPOT THE DIFFERENCE', 640, 168, 40, '#ffffff');
  textLabel(ctx, 'Two pictures, a handful of sneaky changes, one draining clock.', 640, 212, 24, '#c9d9ee');
  textLabel(ctx, 'Hold the mouse to raise the magnifier on both pictures at once.', 640, 246, 24, '#c9d9ee');
  sets.forEach((set, i) => {
    const x = 70 + i * 232;
    const y = 300;
    roundedRect(ctx, x, y, 208, 300, 18, '#1d2b4f');
    roundedRect(ctx, x, y, 208, 12, 6, 'rgba(255,255,255,0.16)');
    textLabel(ctx, `SET ${i + 1}`, x + 104, y + 44, 20, '#8fb3e8');
    const words = set.name.split(' ');
    words.forEach((word, wi) => {
      textLabel(ctx, word.toUpperCase(), x + 104, y + 88 + wi * 36, 29, '#ffffff');
    });
    textLabel(ctx, set.difficulty, x + 104, y + 196, 21, '#ffb26b');
    textLabel(ctx, `${set.diffs.length} differences`, x + 104, y + 228, 21, '#c9d9ee');
    textLabel(ctx, formatClock(set.seconds), x + 104, y + 258, 21, '#c9d9ee');
    drawStars(ctx, x + 104, y + 282, progress[i] || 0, 0.42);
  });
  textLabel(ctx, 'Click a set to start hunting', 640, 668, 28, '#ffe9a8');
  textLabel(ctx, 'Wrong clicks cost 5 seconds · hints cost 150 points · streaks multiply finds', 640, 712, 21, '#8fb3e8');
}

export function titleCardAt(x, y) {
  if (y < 300 || y > 600) return -1;
  for (let i = 0; i < 5; i++) {
    const cx = 70 + i * 232;
    if (x >= cx && x <= cx + 208) return i;
  }
  return -1;
}

export function drawResultOverlay(ctx, view) {
  fillRect(ctx, 0, 0, LAYOUT.width, LAYOUT.height, 'rgba(13,21,38,0.62)');
  roundedRect(ctx, 390, 168, 500, 440, 26, '#1d2b4f');
  roundedRect(ctx, 390, 168, 500, 14, 7, 'rgba(255,255,255,0.16)');
  if (view.won) {
    textLabel(ctx, 'SET COMPLETE!', 640, 238, 52, '#ffd97a');
    drawStars(ctx, 640, 332, view.stars, 1);
    textLabel(ctx, `${view.setName} cleared with ${formatClock(view.secondsLeft)} to spare`, 640, 416, 25, '#ffffff');
  } else {
    textLabel(ctx, "TIME'S UP", 640, 238, 52, '#ff7a6e');
    textLabel(ctx, `${view.left} difference${view.left === 1 ? '' : 's'} stayed hidden`, 640, 316, 30, '#ffffff');
    textLabel(ctx, 'The grey rings show where they were hiding.', 640, 358, 23, '#c9d9ee');
    textLabel(ctx, view.setName, 640, 416, 25, '#ffb26b');
  }
  textLabel(ctx, `SCORE ${view.score}`, 640, 466, 38, '#ffe9a8');
  roundedRect(ctx, 470, 506, 340, 66, 16, '#2a9d8f');
  textLabel(ctx, view.won ? (view.hasNext ? 'NEXT SET →' : 'BACK TO SETS') : 'TRY AGAIN', 640, 540, 30, '#ffffff');
}

export function resultButtonHit(x, y) {
  return x >= 470 && x <= 810 && y >= 506 && y <= 572;
}

export function drawPauseOverlay(ctx) {
  fillRect(ctx, 0, 0, LAYOUT.width, LAYOUT.height, 'rgba(13,21,38,0.66)');
  textLabel(ctx, 'PAUSED', 640, 360, 84, '#ffffff');
  textLabel(ctx, 'Press P or click PAUSE to keep hunting', 640, 430, 27, '#c9d9ee');
  ellipse(ctx, 640, 292, 54, 10, 'rgba(255,217,122,0.35)');
}
