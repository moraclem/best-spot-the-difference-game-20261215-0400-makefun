// hud.js — the frame around the hunt: set name, the big LEFT counter, the
// draining timer bar, score, streak, hints and the three buttons. The timer
// bar and the counter are sized to read at a glance, even shrunk small.

import { fillRound, disc, label, roundedRect } from './shapes.js';

export const BUTTONS = [
  { id: 'hint', x: 1052, y: 18, w: 96, h: 56 },
  { id: 'pause', x: 1158, y: 18, w: 52, h: 56 },
  { id: 'mute', x: 1218, y: 18, w: 48, h: 56 },
];

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawButton(ctx, button, text, sub, active) {
  fillRound(ctx, button.x, button.y, button.w, button.h, 14,
    active ? '#ffd166' : 'rgba(255,246,227,0.14)');
  ctx.strokeStyle = active ? '#c98a2e' : 'rgba(255,233,176,0.5)';
  ctx.lineWidth = 2.5;
  roundedRect(ctx, button.x, button.y, button.w, button.h, 14);
  ctx.stroke();
  label(ctx, text, button.x + button.w / 2, button.y + (sub ? 22 : 29), 21,
    active ? '#5a3a14' : '#ffe9b0');
  if (sub) label(ctx, sub, button.x + button.w / 2, button.y + 43, 14,
    active ? '#7a5220' : '#cbbfe8', 'center', 700);
}

export function drawHud(ctx, view, nowMs) {
  // Backdrop band.
  const g = ctx.createLinearGradient(0, 0, 0, 96);
  g.addColorStop(0, '#3a2b52');
  g.addColorStop(1, '#2b1f42');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 96);
  ctx.fillStyle = 'rgba(255,209,102,0.85)';
  ctx.fillRect(0, 94, 1280, 3);

  // Game name and current set, left.
  label(ctx, 'TWIN PEEKS', 22, 30, 27, '#ffd166', 'left');
  label(ctx, 'spot the difference', 23, 56, 16, '#cbbfe8', 'left', 600);
  fillRound(ctx, 216, 16, 252, 62, 14, 'rgba(255,246,227,0.10)');
  label(ctx, view.setName, 342, 38, view.setName.length > 22 ? 17.5 : 21, '#fff6e3');
  label(ctx, `Set ${view.setIndex + 1} of ${view.setCount} · ${view.place}`,
    342, 63, 15, '#cbbfe8', 'center', 600);

  // The big counter: how many differences remain.
  const pulse = view.left <= 2 ? 1 + Math.sin(nowMs / 160) * 0.045 : 1;
  ctx.save();
  ctx.translate(580, 47);
  ctx.scale(pulse, pulse);
  fillRound(ctx, -92, -36, 184, 72, 18, view.left === 0 ? '#5a9d6e' : '#e05656');
  ctx.strokeStyle = 'rgba(255,246,227,0.75)'; ctx.lineWidth = 3;
  roundedRect(ctx, -92, -36, 184, 72, 18); ctx.stroke();
  label(ctx, `${view.left} LEFT`, 0, 2, 42, '#fff6e3');
  ctx.restore();

  // Timer: clock text plus a draining bar that reddens under pressure.
  const fraction = Math.max(0, Math.min(1, view.timeLeft / view.seconds));
  const urgent = view.timeLeft <= 30;
  const blink = urgent && Math.floor(nowMs / 320) % 2 === 0;
  label(ctx, '◷', 700, 34, 30, urgent ? '#ff8a7a' : '#ffe9b0', 'left');
  label(ctx, formatClock(view.timeLeft), 734, 35, 36,
    urgent ? (blink ? '#ff6b57' : '#ffb0a0') : '#fff6e3', 'left');
  fillRound(ctx, 700, 58, 168, 16, 8, 'rgba(255,246,227,0.16)', false);
  if (fraction > 0) {
    fillRound(ctx, 700, 58, Math.max(16, 168 * fraction), 16, 8,
      urgent ? '#ff6b57' : fraction < 0.45 ? '#ffb45e' : '#7ee0d2', false);
  }

  // Score and streak.
  label(ctx, 'SCORE', 896, 28, 15, '#cbbfe8', 'left', 700);
  label(ctx, String(view.score), 896, 56, 33, '#fff6e3', 'left');
  if (view.streak >= 2) {
    label(ctx, `🔥×${view.streak}`, 896, 84, 19, '#ffb45e', 'left');
  } else {
    label(ctx, 'streak —', 896, 84, 15, 'rgba(203,191,232,0.65)', 'left', 600);
  }

  // Hint / pause / sound buttons.
  drawButton(ctx, BUTTONS[0], 'HINT', `${view.hints} left`, view.hints > 0);
  drawButton(ctx, BUTTONS[1], view.paused ? '▶' : '❚❚', null, false);
  drawButton(ctx, BUTTONS[2], view.muted ? '✕♪' : '♪', null, false);
}

export function drawBottomBar(ctx, view) {
  const g = ctx.createLinearGradient(0, 676, 0, 800);
  g.addColorStop(0, '#2b1f42');
  g.addColorStop(1, '#211735');
  ctx.fillStyle = g;
  ctx.fillRect(0, 676, 1280, 124);
  ctx.fillStyle = 'rgba(255,209,102,0.85)';
  ctx.fillRect(0, 676, 1280, 3);

  // Find pips: one numbered slot per difference in this set.
  const total = view.total;
  const pipR = total > 12 ? 17 : 20;
  const gap = pipR * 2 + 9;
  const startX = 640 - (gap * (total - 1)) / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * gap;
    const found = i < view.foundCount;
    disc(ctx, x, 712, pipR, found ? '#5a9d6e' : 'rgba(255,246,227,0.13)');
    ctx.strokeStyle = found ? '#a8dcb4' : 'rgba(255,233,176,0.45)';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, 712, pipR, 0, Math.PI * 2); ctx.stroke();
    label(ctx, found ? '✓' : String(i + 1), x, 713, pipR, found ? '#fff6e3' : '#cbbfe8');
  }

  // The running commentary line and the controls reminder.
  label(ctx, view.message, 640, 756, 23, '#ffe9b0');
  label(ctx,
    'Click either picture · Arrows + Enter to mark · H hint · P pause · R restart set · M sound',
    640, 786, 16, 'rgba(203,191,232,0.85)', 'center', 600);
}
