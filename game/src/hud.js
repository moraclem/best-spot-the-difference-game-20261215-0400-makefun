// Heads-up display: the big "how many left" counter in the middle, score and
// streak on the left, the countdown and its pressure bar on the right.

import { VIEW_W, VIEW_H } from './render-panels.js';

function pill(ctx, x, y, w, h, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
}

function text(ctx, value, x, y, size, colour, align = 'center', weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawHud(ctx, game, now) {
  const remaining = game.diffs.length - game.foundCount;
  const lowTime = game.timeLeft <= 20 && game.mode === 'playing';
  const pulse = lowTime ? 1 + Math.sin(now / 130) * 0.05 : 1;

  // Title + level, top-left.
  text(ctx, 'TWINLIGHT ATLAS', 26, 26, 25, '#ffe9a3', 'left', 900);
  text(ctx, `Set ${game.levelIndex + 1} of 6 · ${game.level.name}`, 26, 52, 17, '#cfc4ee', 'left', 700);

  // Score, streak, hints under the title, clear of the time bar below.
  pill(ctx, 24, 66, 308, 26, 'rgba(255,255,255,0.10)');
  text(ctx, `Score ${game.score}`, 40, 80, 16, '#ffffff', 'left');
  text(ctx, game.streak > 1 ? `Streak ×${game.streak}` : 'Streak —', 170, 80, 16, '#ffd166', 'left');
  text(ctx, `Hints ${'●'.repeat(game.hints)}${'○'.repeat(Math.max(0, 3 - game.hints))}`, 262, 80, 14, '#8be9c8', 'left');

  // The counter the whole game turns on, dead centre and huge.
  const cw = 252, ch = 74, cx = VIEW_W / 2 - cw / 2, cy = 12;
  ctx.save();
  ctx.translate(VIEW_W / 2, cy + ch / 2); ctx.scale(pulse, pulse); ctx.translate(-VIEW_W / 2, -(cy + ch / 2));
  pill(ctx, cx, cy, cw, ch, remaining === 0 ? '#2ee66b' : '#ffd166');
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(24,16,38,0.9)';
  ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, ch / 2); ctx.stroke();
  text(ctx, remaining === 0 ? 'ALL FOUND!' : `${remaining} LEFT`, VIEW_W / 2, cy + 30, 40, '#241536', 'center', 900);
  text(ctx, `${game.foundCount} of ${game.diffs.length} differences ringed`, VIEW_W / 2, cy + 59, 15, '#4a3566', 'center', 800);
  ctx.restore();

  // Countdown, top-right.
  text(ctx, formatClock(game.timeLeft), VIEW_W - 26, 34, 40, lowTime ? '#ff6b6b' : '#ffffff', 'right', 900);
  text(ctx, game.muted ? 'muted · M' : 'H hint · P pause · R restart · M mute', VIEW_W - 26, 66, 15, '#cfc4ee', 'right', 700);

  // Time pressure bar across the top of the panels.
  const frac = Math.max(0, Math.min(1, game.timeLeft / game.timeTotal));
  pill(ctx, 24, 96, VIEW_W - 48, 13, 'rgba(255,255,255,0.14)');
  const barColour = frac > 0.45 ? '#2ee66b' : frac > 0.2 ? '#ffd166' : '#ff4757';
  if (frac > 0) pill(ctx, 24, 96, Math.max(13, (VIEW_W - 48) * frac), 13, barColour);

  // Found pips along the bottom edge.
  const pipY = VIEW_H - 20, totalW = game.diffs.length * 30;
  game.diffs.forEach((d, i) => {
    const x = VIEW_W / 2 - totalW / 2 + i * 30 + 15;
    ctx.beginPath(); ctx.arc(x, pipY, 11, 0, 7);
    ctx.fillStyle = d.found ? '#2ee66b' : 'rgba(255,255,255,0.16)';
    ctx.fill();
    text(ctx, String(i + 1), x, pipY + 0.5, 12, d.found ? '#0c2b16' : '#cfc4ee', 'center', 900);
  });
  text(ctx, 'Click a difference in either picture', 26, pipY, 16, '#cfc4ee', 'left', 700);
  text(ctx, 'Wrong click: −5s', VIEW_W - 26, pipY, 16, '#ff9aa5', 'right', 700);

  // Floating score popups.
  for (const pop of game.popups) {
    const age = (now - pop.at) / 1100;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    text(ctx, pop.label, pop.x, pop.y - age * 46, 24, pop.colour, 'center', 900);
    ctx.globalAlpha = 1;
  }
}

export function drawOverlay(ctx, game) {
  ctx.fillStyle = 'rgba(16,10,30,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const cardW = 620, cardH = 330, x = VIEW_W / 2 - cardW / 2, y = VIEW_H / 2 - cardH / 2;
  ctx.beginPath(); ctx.roundRect(x, y, cardW, cardH, 26);
  ctx.fillStyle = '#241536'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ffd166'; ctx.stroke();

  const lines = game.overlay;
  text(ctx, lines.title, VIEW_W / 2, y + 66, 44, '#ffe9a3', 'center', 900);
  lines.body.forEach((line, i) => text(ctx, line, VIEW_W / 2, y + 122 + i * 30, 20, '#efe9ff', 'center', 650));
  pill(ctx, VIEW_W / 2 - 170, y + cardH - 78, 340, 54, '#2ee66b');
  text(ctx, lines.action, VIEW_W / 2, y + cardH - 50, 23, '#0c2b16', 'center', 900);
}
