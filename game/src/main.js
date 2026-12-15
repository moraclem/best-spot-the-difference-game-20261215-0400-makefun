// main.js — Twin Peeks game state and rendering.
// Two near-identical pictures side by side; click (or crosshair-mark) every
// difference before the timer drains. Four sets of rising difficulty, hints
// that ring the neighbourhood, streak scoring and a final rank title.

import { SETS, rightVariant } from './sets.js';
import { drawHud, drawBottomBar, BUTTONS, formatClock } from './hud.js';
import { attachInput } from './input.js';
import { readShotPose } from './shots.js';
import { fillRound, disc, label, roundedRect, glowDisc } from './shapes.js';
import {
  playFindChime, playWrongBuzz, playHintSparkle, playSetComplete,
  playFinalFanfare, playTimeWarning, toggleMute, isMuted,
} from './audio.js';

const PANEL_W = 600;
const PANEL_H = 560;
const PANEL_Y = 108;
const LEFT_X = 24;
const RIGHT_X = 656;
const WRONG_PENALTY_SECONDS = 5;
const HINTS_PER_SET = 3;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
document.getElementById('fallback').remove();

const state = {
  screen: 'title',           // title | playing | setComplete | timeUp | final
  paused: false,
  setIndex: 0,
  found: [],                 // difference indexes, in the order found
  foundAt: new Map(),
  timeLeft: 0,
  score: 0,
  scoreAtSetStart: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hints: HINTS_PER_SET,
  hintsUsed: 0,
  message: '',
  hintTarget: null,
  hintUntil: 0,
  wrongMark: null,
  shakeUntil: 0,
  particles: [],
  floaters: [],
  crosshair: { x: LEFT_X + 300, y: PANEL_Y + 280, visible: false },
  hover: null,
  lastTickSecond: -1,
  frozenClock: false,        // screenshot poses hold the timer still
  setBonus: 0,
};

const sceneCache = new Map();

function renderScenePanel(set, variant) {
  const off = document.createElement('canvas');
  off.width = PANEL_W;
  off.height = PANEL_H;
  set.paint(off.getContext('2d'), variant);
  return off;
}

function scenePanels(set) {
  if (!sceneCache.has(set.id)) {
    sceneCache.set(set.id, {
      left: renderScenePanel(set, { ...set.defaults }),
      right: renderScenePanel(set, rightVariant(set)),
    });
  }
  return sceneCache.get(set.id);
}

function currentSet() {
  return SETS[state.setIndex];
}

function startSet(index, keepScore) {
  state.setIndex = index;
  state.found = [];
  state.foundAt = new Map();
  state.timeLeft = currentSet().seconds;
  state.streak = 0;
  state.hints = HINTS_PER_SET;
  state.hintTarget = null;
  state.wrongMark = null;
  state.particles = [];
  state.floaters = [];
  state.paused = false;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = state.scoreAtSetStart;
  state.scoreAtSetStart = state.score;
  state.message = `Find ${currentSet().differences.length} differences in ${currentSet().place}.`;
  state.screen = 'playing';
}

function startGame() {
  state.score = 0;
  state.scoreAtSetStart = 0;
  state.mistakes = 0;
  state.bestStreak = 0;
  state.hintsUsed = 0;
  startSet(0, true);
}

function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= LEFT_X && x <= LEFT_X + PANEL_W) return { side: 'left', sx: x - LEFT_X, sy: y - PANEL_Y };
  if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) return { side: 'right', sx: x - RIGHT_X, sy: y - PANEL_Y };
  return null;
}

function burstParticles(stageX, stageY) {
  const colours = ['#ffd166', '#f28bb4', '#7ee0d2', '#fff6e3', '#ffb45e'];
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 60 + Math.random() * 170;
    state.particles.push({
      x: stageX, y: stageY,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 60,
      born: performance.now(), life: 620 + Math.random() * 320,
      r: 3 + Math.random() * 4.5, colour: colours[i % colours.length],
    });
  }
}

function addFloater(stageX, stageY, text, colour) {
  state.floaters.push({ x: stageX, y: stageY, text, colour, born: performance.now() });
}

function markDifference(sx, sy, side) {
  const set = currentSet();
  let best = null;
  let bestDist = Infinity;
  set.differences.forEach((diff, i) => {
    const dist = Math.hypot(sx - diff.x, sy - diff.y);
    if (dist <= diff.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  const originX = side === 'left' ? LEFT_X : RIGHT_X;
  if (best === null) {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    state.wrongMark = { x: originX + sx, y: PANEL_Y + sy, born: performance.now() };
    state.shakeUntil = performance.now() + 320;
    state.message = `Not there — minus ${WRONG_PENALTY_SECONDS} seconds. Keep looking!`;
    addFloater(originX + sx, PANEL_Y + sy - 26, `-${WRONG_PENALTY_SECONDS}s`, '#ff8a7a');
    playWrongBuzz();
    return;
  }
  if (state.found.includes(best)) {
    state.message = 'Already ringed — that one is in the bag.';
    return;
  }
  const diff = set.differences[best];
  state.found.push(best);
  state.foundAt.set(best, performance.now());
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const points = 100 + (state.streak - 1) * 25;
  state.score += points;
  const left = set.differences.length - state.found.length;
  state.message = left > 0
    ? `Found: ${diff.label} — ${left} to go!`
    : `Found: ${diff.label} — set complete!`;
  burstParticles(LEFT_X + diff.x, PANEL_Y + diff.y);
  burstParticles(RIGHT_X + diff.x, PANEL_Y + diff.y);
  addFloater(originX + diff.x, PANEL_Y + diff.y - diff.r - 14, `+${points}`, '#ffd166');
  playFindChime(state.streak - 1);
  if (state.hintTarget === best) state.hintTarget = null;
  if (left === 0) completeSet();
}

function completeSet() {
  state.setBonus = Math.ceil(state.timeLeft) * 5;
  state.score += state.setBonus;
  if (state.setIndex === SETS.length - 1) {
    state.screen = 'final';
    playFinalFanfare();
  } else {
    state.screen = 'setComplete';
    playSetComplete();
  }
}

function useHint() {
  if (state.screen !== 'playing' || state.paused) return;
  const set = currentSet();
  const remaining = set.differences
    .map((_, i) => i)
    .filter((i) => !state.found.includes(i));
  if (!remaining.length) return;
  if (state.hints <= 0) {
    state.message = 'No hints left this set — trust your eyes!';
    return;
  }
  state.hints -= 1;
  state.hintsUsed += 1;
  state.hintTarget = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = performance.now() + 2600;
  state.message = 'Hint: one difference hides inside the dashed ring…';
  playHintSparkle();
}

function advanceFromOverlay() {
  if (state.screen === 'title') startGame();
  else if (state.screen === 'setComplete') startSet(state.setIndex + 1, true);
  else if (state.screen === 'timeUp') startSet(state.setIndex, false);
  else if (state.screen === 'final') startGame();
}

function onPointer(x, y) {
  for (const button of BUTTONS) {
    if (x >= button.x && x <= button.x + button.w && y >= button.y && y <= button.y + button.h) {
      if (button.id === 'hint') useHint();
      else if (button.id === 'pause' && state.screen === 'playing') state.paused = !state.paused;
      else if (button.id === 'mute') toggleMute();
      return;
    }
  }
  if (state.screen !== 'playing') { advanceFromOverlay(); return; }
  if (state.paused) { state.paused = false; return; }
  const panel = panelAt(x, y);
  if (panel) markDifference(panel.sx, panel.sy, panel.side);
}

function onKey(action, shift) {
  if (action === 'mute') { toggleMute(); return; }
  if (state.screen !== 'playing') {
    if (action === 'mark') advanceFromOverlay();
    return;
  }
  if (action === 'pause') { state.paused = !state.paused; return; }
  if (action === 'hint') { useHint(); return; }
  if (action === 'restart') { startSet(state.setIndex, false); return; }
  const step = shift ? 52 : 20;
  const cross = state.crosshair;
  if (action === 'left') { cross.x -= step; cross.visible = true; }
  else if (action === 'right') { cross.x += step; cross.visible = true; }
  else if (action === 'up') { cross.y -= step; cross.visible = true; }
  else if (action === 'down') { cross.y += step; cross.visible = true; }
  else if (action === 'mark' && !state.paused) {
    const panel = panelAt(cross.x, cross.y);
    if (panel) markDifference(panel.sx, panel.sy, panel.side);
    return;
  }
  // Keep the crosshair inside a panel, hopping the centre gap.
  cross.y = Math.max(PANEL_Y + 14, Math.min(PANEL_Y + PANEL_H - 14, cross.y));
  if (cross.x > LEFT_X + PANEL_W && cross.x < RIGHT_X) {
    cross.x = action === 'left' ? LEFT_X + PANEL_W - 14 : RIGHT_X + 14;
  }
  cross.x = Math.max(LEFT_X + 14, Math.min(RIGHT_X + PANEL_W - 14, cross.x));
}

function easeOutBack(t) {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
}

function drawFoundRings(now) {
  const set = currentSet();
  state.found.forEach((diffIndex, order) => {
    const diff = set.differences[diffIndex];
    const age = now - (state.foundAt.get(diffIndex) || 0);
    const pop = age < 380 ? easeOutBack(Math.max(0, age / 380)) : 1;
    const radius = Math.max(30, diff.r * 0.84) * pop;
    for (const originX of [LEFT_X, RIGHT_X]) {
      const cx = originX + diff.x;
      const cy = PANEL_Y + diff.y;
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,246,227,0.95)'; ctx.lineWidth = 9; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#e83e6b'; ctx.lineWidth = 5; ctx.stroke();
      const badgeX = cx + radius * 0.72;
      const badgeY = cy - radius * 0.72;
      disc(ctx, badgeX, badgeY, 16, '#e83e6b');
      ctx.strokeStyle = '#fff6e3'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(badgeX, badgeY, 16, 0, Math.PI * 2); ctx.stroke();
      label(ctx, String(order + 1), badgeX, badgeY + 1, 19, '#fff6e3');
    }
  });
}

function drawHintRing(now) {
  if (state.hintTarget === null || now > state.hintUntil) return;
  const diff = currentSet().differences[state.hintTarget];
  const pulse = 104 + Math.sin(now / 180) * 12;
  for (const originX of [LEFT_X, RIGHT_X]) {
    ctx.save();
    ctx.setLineDash([14, 11]);
    ctx.lineDashOffset = -now / 28;
    ctx.beginPath();
    ctx.arc(originX + diff.x, PANEL_Y + diff.y, pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,209,102,0.95)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  }
}

function drawWrongMark(now) {
  if (!state.wrongMark) return;
  const age = now - state.wrongMark.born;
  if (age > 750) { state.wrongMark = null; return; }
  const { x, y } = state.wrongMark;
  const r = 20 * Math.min(1, age / 120 + 0.4);
  ctx.strokeStyle = `rgba(255,90,80,${1 - age / 750})`;
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
  ctx.stroke();
}

function drawParticlesAndFloaters(now, dt) {
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const p of state.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt;
    const fade = 1 - (now - p.born) / p.life;
    ctx.globalAlpha = Math.max(0, fade);
    disc(ctx, p.x, p.y, p.r, p.colour, false);
  }
  ctx.globalAlpha = 1;
  state.floaters = state.floaters.filter((f) => now - f.born < 1150);
  for (const f of state.floaters) {
    const age = (now - f.born) / 1150;
    ctx.globalAlpha = 1 - age * age;
    label(ctx, f.text, f.x, f.y - age * 46, 27, f.colour);
  }
  ctx.globalAlpha = 1;
}

function drawPanels(now) {
  const set = currentSet();
  const panels = scenePanels(set);
  const shaking = now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(now / 18) * 6 * ((state.shakeUntil - now) / 320) : 0;
  for (const [originX, image, tag] of [
    [LEFT_X, panels.left, 'ORIGINAL'],
    [RIGHT_X, panels.right, 'CHANGED'],
  ]) {
    ctx.save();
    ctx.translate(shakeX, 0);
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    fillRound(ctx, originX - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 14, '#fff6e3', false);
    ctx.shadowColor = 'transparent';
    ctx.drawImage(image, originX, PANEL_Y);
    fillRound(ctx, originX + 12, PANEL_Y + 12, 118, 30, 15, 'rgba(36,24,54,0.78)', false);
    label(ctx, tag, originX + 71, PANEL_Y + 28, 16, '#ffe9b0');
    ctx.restore();
  }
  // Centre divider with a magnifier medallion.
  ctx.fillStyle = 'rgba(255,209,102,0.5)';
  ctx.fillRect(638, PANEL_Y, 4, PANEL_H);
  disc(ctx, 640, PANEL_Y + PANEL_H / 2, 27, '#3a2b52');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(640, PANEL_Y + PANEL_H / 2, 27, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(634, PANEL_Y + PANEL_H / 2 - 5, 11, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffe9b0'; ctx.lineWidth = 4.5; ctx.stroke();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(642, PANEL_Y + PANEL_H / 2 + 3);
  ctx.lineTo(652, PANEL_Y + PANEL_H / 2 + 14);
  ctx.stroke();
}

// A soft magnifier ring follows the mouse inside either picture, so the
// player always sees exactly where a click will land.
function drawHoverRing() {
  if (!state.hover || state.screen !== 'playing' || state.paused) return;
  if (!panelAt(state.hover.x, state.hover.y)) return;
  const { x, y } = state.hover;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,246,227,0.85)'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(58,43,82,0.75)'; ctx.lineWidth = 2.5; ctx.stroke();
  disc(ctx, x, y, 2.6, 'rgba(58,43,82,0.8)', false);
}

function drawCrosshair() {
  if (!state.crosshair.visible || state.screen !== 'playing') return;
  const { x, y } = state.crosshair;
  glowDisc(ctx, x, y, 40, 'rgba(255,209,102,0.35)');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y);
  ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12);
  ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
  ctx.stroke();
  disc(ctx, x, y, 3.5, '#ffd166', false);
}

function overlayCard(width, height) {
  ctx.fillStyle = 'rgba(24,16,40,0.62)';
  ctx.fillRect(0, 96, 1280, 580);
  const x = 640 - width / 2;
  const y = 388 - height / 2;
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  fillRound(ctx, x, y, width, height, 26, '#fff6e3', false);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#e0a458'; ctx.lineWidth = 4;
  roundedRect(ctx, x, y, width, height, 26); ctx.stroke();
  return { x, y };
}

function drawTitle() {
  const { y } = overlayCard(660, 430);
  label(ctx, 'TWIN PEEKS', 640, y + 62, 58, '#7a2e3e');
  label(ctx, 'spot the difference', 640, y + 104, 24, '#8a6a4a', 'center', 600);
  label(ctx, 'Two pictures, nearly twins. Ring every change', 640, y + 152, 22, '#3a2b4f', 'center', 600);
  label(ctx, 'before the timer drains — a wrong click costs 5 seconds.', 640, y + 182, 22, '#3a2b4f', 'center', 600);
  const rows = SETS.map((set, i) =>
    `Set ${i + 1} · ${set.name} — ${set.differences.length} finds in ${formatClock(set.seconds)}`);
  rows.forEach((row, i) => label(ctx, row, 640, y + 228 + i * 32, 20, '#5a4660', 'center', 700));
  fillRound(ctx, 520, y + 356, 240, 54, 27, '#e05656', false);
  label(ctx, '▶  START HUNTING', 640, y + 384, 24, '#fff6e3');
}

function rankTitle() {
  if (state.mistakes === 0 && state.hintsUsed === 0) return 'Eagle-Eyed Legend';
  if (state.score >= 5200) return 'Master of Twin Peeks';
  if (state.score >= 4300) return 'Sharp-Eyed Sleuth';
  if (state.score >= 3400) return 'Keen Observer';
  return 'Curious Wanderer';
}

function drawOverlay() {
  if (state.screen === 'title') { drawTitle(); return; }
  if (state.paused && state.screen === 'playing') {
    const { y } = overlayCard(440, 220);
    label(ctx, 'PAUSED', 640, y + 66, 44, '#7a2e3e');
    label(ctx, 'The pictures are holding still.', 640, y + 112, 21, '#5a4660', 'center', 600);
    label(ctx, 'Click or press P to keep hunting', 640, y + 162, 20, '#8a6a4a', 'center', 700);
    return;
  }
  if (state.screen === 'setComplete') {
    const set = currentSet();
    const next = SETS[state.setIndex + 1];
    const { y } = overlayCard(600, 320);
    label(ctx, 'SET COMPLETE! 🎉', 640, y + 58, 42, '#3f7d4f');
    label(ctx, `Every difference in ${set.name} found.`, 640, y + 104, 22, '#3a2b4f', 'center', 600);
    label(ctx, `Time bonus +${state.setBonus} · Score ${state.score}`, 640, y + 146, 24, '#7a2e3e');
    label(ctx, `Next: ${next.name} — ${next.differences.length} finds, ${formatClock(next.seconds)} on the clock.`,
      640, y + 192, 20, '#5a4660', 'center', 600);
    fillRound(ctx, 520, y + 230, 240, 54, 27, '#e05656', false);
    label(ctx, '▶  NEXT SET', 640, y + 258, 24, '#fff6e3');
    return;
  }
  if (state.screen === 'timeUp') {
    const set = currentSet();
    const left = set.differences.length - state.found.length;
    const { y } = overlayCard(600, 320);
    label(ctx, "TIME'S UP! ⏰", 640, y + 58, 42, '#c94f4f');
    label(ctx, `${left} difference${left === 1 ? '' : 's'} still hiding in ${set.name}.`,
      640, y + 108, 22, '#3a2b4f', 'center', 600);
    label(ctx, 'The set restarts with a fresh clock — your earlier sets keep their score.',
      640, y + 148, 19, '#5a4660', 'center', 600);
    fillRound(ctx, 510, y + 196, 260, 54, 27, '#e05656', false);
    label(ctx, '↻  TRY AGAIN', 640, y + 224, 24, '#fff6e3');
    return;
  }
  if (state.screen === 'final') {
    const { y } = overlayCard(640, 400);
    label(ctx, '🏆 ALL SETS CLEARED!', 640, y + 56, 40, '#3f7d4f');
    label(ctx, rankTitle(), 640, y + 108, 34, '#7a2e3e');
    label(ctx, `Final score ${state.score}`, 640, y + 158, 30, '#3a2b4f');
    label(ctx, `Best streak ×${state.bestStreak} · Wrong clicks ${state.mistakes} · Hints used ${state.hintsUsed}`,
      640, y + 200, 20, '#5a4660', 'center', 600);
    label(ctx, '44 differences across a bakery, a cabin, a greenhouse and a night market.',
      640, y + 238, 19, '#5a4660', 'center', 600);
    fillRound(ctx, 510, y + 282, 260, 54, 27, '#e05656', false);
    label(ctx, '↻  PLAY AGAIN', 640, y + 310, 24, '#fff6e3');
  }
}

function hudView() {
  const set = currentSet();
  return {
    setName: set.name,
    place: set.place,
    setIndex: state.setIndex,
    setCount: SETS.length,
    left: set.differences.length - state.found.length,
    total: set.differences.length,
    foundCount: state.found.length,
    timeLeft: state.timeLeft,
    seconds: set.seconds,
    score: state.score,
    streak: state.streak,
    hints: state.hints,
    paused: state.paused,
    muted: isMuted(),
    message: state.message,
  };
}

let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  if (state.screen === 'playing' && !state.paused && !state.frozenClock) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole === 30 || (whole <= 10 && whole > 0)) playTimeWarning();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'timeUp';
      state.streak = 0;
      playWrongBuzz();
    }
  }

  ctx.fillStyle = '#241a38';
  ctx.fillRect(0, 0, 1280, 800);
  drawPanels(now);
  drawHintRing(now);
  drawFoundRings(now);
  drawWrongMark(now);
  drawParticlesAndFloaters(now, dt);
  drawHoverRing();
  drawCrosshair();
  const view = hudView();
  drawHud(ctx, view, now);
  drawBottomBar(ctx, view);
  drawOverlay();
  requestAnimationFrame(frame);
}

// Boot: a screenshot pose jumps straight into a mid-hunt set; otherwise the
// title card sits over the bakery pair.
const pose = readShotPose(window.location.search);
if (pose) {
  startSet(pose.setIndex, true);
  state.found = currentSet().differences.map((_, i) => i).slice(0, pose.found);
  const longAgo = performance.now() - 5000;
  for (const i of state.found) state.foundAt.set(i, longAgo);
  state.timeLeft = pose.timeLeft;
  state.score = pose.score;
  state.scoreAtSetStart = pose.score;
  state.streak = pose.streak;
  state.bestStreak = pose.streak;
  state.hints = pose.hints;
  state.message = pose.message;
  state.frozenClock = true;
} else {
  state.setIndex = 0;
  state.timeLeft = SETS[0].seconds;
  state.message = 'Find 8 differences in a bakery at dawn.';
  state.screen = 'title';
}

attachInput(canvas, {
  onPointer,
  onHover: (x, y) => { state.hover = { x, y }; },
  onKey,
});
canvas.focus();
requestAnimationFrame(frame);
