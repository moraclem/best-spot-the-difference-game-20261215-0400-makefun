// game.js — Twin Peeks, a spot-the-difference hunt. Owns the game state
// and the frame loop: two cached scene renders, numbered rings on finds,
// a synced magnifier, streak scoring, hints, and five rising sets.

import { SETS, setByIndex, PANEL_W, PANEL_H } from './sets.js';
import { drawHarborScene } from './scene-harbor.js';
import { drawMarketScene } from './scene-market.js';
import { drawGardenScene } from './scene-garden.js';
import { drawStationScene } from './scene-station.js';
import { drawObservatoryScene } from './scene-observatory.js';
import {
  LAYOUT, BUTTONS, drawTimerBar, drawTopHud, drawBottomBar,
  drawPanelFrames, drawTitleScreen, titleCardAt, drawResultOverlay,
  resultButtonHit, drawPauseOverlay,
} from './hud.js';
import { drawLensOnPanel, drawLensTag } from './magnifier.js';
import { attachInput } from './input.js';
import {
  wakeAudio, playFindChime, playMissBuzz, playHintSparkle, playLensHum,
  playTick, playCompleteFanfare, playFailTone, playClick, playSetStart,
} from './audio.js';
import { circle, ringStroke, line, textLabel } from './shapes.js';

const SCENE_PAINTERS = {
  harbor: drawHarborScene,
  market: drawMarketScene,
  garden: drawGardenScene,
  station: drawStationScene,
  observatory: drawObservatoryScene,
};

const LENS_HOLD_MS = 220;
const MISS_PENALTY_SECONDS = 5;
const HINT_COST = 150;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const state = {
  screen: 'playing',
  setIndex: 0,
  set: SETS[0],
  found: new Set(),
  foundOrder: [],
  secondsLeft: SETS[0].seconds,
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  hintsLeft: SETS[0].hints,
  hintsUsed: 0,
  message: 'Find every difference between the two pictures!',
  progress: [0, 0, 0, 0, 0],
  stars: 0,
  frozen: false,
};

const pointer = { x: 640, y: 398, down: false, downAt: 0, downX: 0, downY: 0, lensShown: false };
const crosshair = { x: 300, y: 270, active: false };
let lensKeyHeld = false;
let forcedLens = null;
let hintPulse = null;
let shakeUntil = 0;
let missFlash = null;
let particles = [];
let confetti = [];
let ringPops = new Map();
let lastTickSecond = -1;
let sceneCache = { left: null, right: null, setId: null };

function renderSceneToCanvas(set, variant) {
  const off = document.createElement('canvas');
  off.width = PANEL_W;
  off.height = PANEL_H;
  SCENE_PAINTERS[set.id](off.getContext('2d'), variant);
  return off;
}

function refreshSceneCache() {
  if (sceneCache.setId === state.set.id) return;
  const allIds = new Set(state.set.diffs.map((d) => d.id));
  sceneCache = {
    left: renderSceneToCanvas(state.set, new Set()),
    right: renderSceneToCanvas(state.set, allIds),
    setId: state.set.id,
  };
}

function startSet(index, keepScore = false) {
  state.setIndex = index;
  state.set = setByIndex(index);
  state.found = new Set();
  state.foundOrder = [];
  state.secondsLeft = state.set.seconds;
  state.streak = 0;
  state.misses = 0;
  state.hintsLeft = state.set.hints;
  state.hintsUsed = 0;
  if (!keepScore) state.score = 0;
  state.message = state.set.blurb;
  state.screen = 'playing';
  hintPulse = null;
  missFlash = null;
  particles = [];
  confetti = [];
  ringPops = new Map();
  refreshSceneCache();
  playSetStart();
}

function remainingDiffs() {
  return state.set.diffs.filter((d) => !state.found.has(d.id));
}

function burstParticles(sceneX, sceneY, colors) {
  // Scenes render once into offscreen canvases; per-frame work is two
  // blits plus overlays, and particle counts stay capped for a steady 60fps.
  if (particles.length > 220) particles.splice(0, particles.length - 220);
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 150;
    particles.push({
      x: sceneX, y: sceneY,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 40,
      life: 0.65 + Math.random() * 0.3, age: 0,
      color: colors[i % colors.length], size: 3 + Math.random() * 4,
    });
  }
}

function launchConfetti() {
  const colors = ['#f7b731', '#e4572e', '#2a9d8f', '#7d5a80', '#4ade80', '#f2c14e'];
  for (let i = 0; i < 160; i++) {
    confetti.push({
      x: Math.random() * LAYOUT.width,
      y: -30 - Math.random() * 260,
      vx: -40 + Math.random() * 80,
      vy: 130 + Math.random() * 170,
      spin: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
      w: 7 + Math.random() * 7, h: 4 + Math.random() * 5,
    });
  }
}

function markAt(sceneX, sceneY) {
  if (state.screen !== 'playing') return;
  const hit = remainingDiffs().find((d) => {
    const dx = d.x - sceneX;
    const dy = d.y - sceneY;
    return dx * dx + dy * dy <= (d.r + 16) * (d.r + 16);
  });
  if (hit) {
    state.found.add(hit.id);
    state.foundOrder.push(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.message = `${hit.label}  (+${gained})`;
    ringPops.set(hit.id, performance.now());
    burstParticles(hit.x, hit.y, ['#4ade80', '#ffd97a', '#ffffff', '#2a9d8f']);
    playFindChime(state.streak);
    if (remainingDiffs().length === 0) completeSet();
  } else {
    state.misses += 1;
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - MISS_PENALTY_SECONDS);
    state.message = `Nothing there — minus ${MISS_PENALTY_SECONDS} seconds!`;
    shakeUntil = performance.now() + 340;
    missFlash = { x: sceneX, y: sceneY, until: performance.now() + 520 };
    playMissBuzz();
    if (state.secondsLeft <= 0) failSet();
  }
}

function completeSet() {
  state.screen = 'complete';
  const timeBonus = Math.floor(state.secondsLeft) * 10;
  state.score += timeBonus;
  const clean = state.misses === 0 && state.hintsUsed === 0;
  state.stars = clean && state.secondsLeft > state.set.seconds * 0.35 ? 3
    : state.misses <= 3 && state.hintsUsed <= 1 ? 2 : 1;
  state.progress[state.setIndex] = Math.max(state.progress[state.setIndex], state.stars);
  state.message = `All found! Time bonus +${timeBonus}`;
  launchConfetti();
  playCompleteFanfare();
}

function failSet() {
  state.screen = 'failed';
  state.message = 'Out of time — the grey rings reveal the rest.';
  playFailTone();
}

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const left = remainingDiffs();
  if (!left.length) return;
  const target = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_COST);
  hintPulse = { x: target.x, y: target.y, startedAt: performance.now() };
  state.message = `Hint: watch the pulsing ring (−${HINT_COST})`;
  playHintSparkle();
}

function panelSpotAt(x, y) {
  if (y < LAYOUT.panelY || y > LAYOUT.panelY + LAYOUT.panelH) return null;
  if (x >= LAYOUT.panelLeftX && x <= LAYOUT.panelLeftX + PANEL_W) {
    return { x: x - LAYOUT.panelLeftX, y: y - LAYOUT.panelY };
  }
  if (x >= LAYOUT.panelRightX && x <= LAYOUT.panelRightX + PANEL_W) {
    return { x: x - LAYOUT.panelRightX, y: y - LAYOUT.panelY };
  }
  return null;
}

function buttonAt(x, y) {
  for (const [key, btn] of Object.entries(BUTTONS)) {
    if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) return key;
  }
  return null;
}

function pressButton(key) {
  playClick();
  if (key === 'hint') useHint();
  else if (key === 'pause' && (state.screen === 'playing' || state.screen === 'paused')) {
    state.screen = state.screen === 'playing' ? 'paused' : 'playing';
  } else if (key === 'restart') startSet(state.setIndex);
  else if (key === 'sets') state.screen = 'title';
}

function handlePress(x, y, now) {
  wakeAudio();
  pointer.down = true;
  pointer.downAt = now;
  pointer.downX = x;
  pointer.downY = y;
  pointer.lensShown = false;
  pointer.x = x;
  pointer.y = y;
}

function handleRelease(x, y, now) {
  const wasDown = pointer.down;
  pointer.down = false;
  if (!wasDown) return;
  if (state.screen === 'title') {
    const card = titleCardAt(x, y);
    if (card >= 0) { playClick(); startSet(card); }
    return;
  }
  if (state.screen === 'complete' || state.screen === 'failed') {
    if (resultButtonHit(x, y)) {
      playClick();
      if (state.screen === 'complete' && state.setIndex < SETS.length - 1) {
        startSet(state.setIndex + 1, true);
      } else if (state.screen === 'complete') {
        state.screen = 'title';
      } else {
        startSet(state.setIndex);
      }
    }
    return;
  }
  const btn = buttonAt(x, y);
  if (btn) { pressButton(btn); return; }
  if (state.screen !== 'playing') return;
  if (pointer.lensShown) return;
  const spot = panelSpotAt(x, y);
  if (spot) markAt(spot.x, spot.y);
}

function handleKey(action, step) {
  wakeAudio();
  if (action === 'left') { crosshair.x = Math.max(8, crosshair.x - step); crosshair.active = true; }
  else if (action === 'right') { crosshair.x = Math.min(PANEL_W - 8, crosshair.x + step); crosshair.active = true; }
  else if (action === 'up') { crosshair.y = Math.max(8, crosshair.y - step); crosshair.active = true; }
  else if (action === 'down') { crosshair.y = Math.min(PANEL_H - 8, crosshair.y + step); crosshair.active = true; }
  else if (action === 'mark') markAt(crosshair.x, crosshair.y);
  else if (action === 'hint') useHint();
  else if (action === 'pause') pressButton('pause');
  else if (action === 'restart') pressButton('restart');
  else if (action === 'sets') state.screen = 'title';
}

function lensSpot(now) {
  if (forcedLens) return forcedLens;
  if (state.screen !== 'playing') return null;
  if (lensKeyHeld) return { x: crosshair.x, y: crosshair.y };
  if (pointer.down && now - pointer.downAt >= LENS_HOLD_MS) {
    const spot = panelSpotAt(pointer.x, pointer.y);
    if (spot) {
      if (!pointer.lensShown) { pointer.lensShown = true; playLensHum(); }
      return spot;
    }
  }
  return null;
}

function drawFoundRings(now) {
  state.foundOrder.forEach((id, i) => {
    const d = state.set.diffs.find((item) => item.id === id);
    const popAge = now - (ringPops.get(id) || 0);
    const popScale = popAge < 380 ? 1 + 0.55 * (1 - popAge / 380) ** 2 : 1;
    for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
      const cx = px + d.x;
      const cy = LAYOUT.panelY + d.y;
      ringStroke(ctx, cx, cy, d.r * popScale + 4, 'rgba(13,21,38,0.85)', 9);
      ringStroke(ctx, cx, cy, d.r * popScale + 4, '#4ade80', 5.5);
      circle(ctx, cx, cy - d.r * popScale - 6, 15, '#14532d');
      circle(ctx, cx, cy - d.r * popScale - 6, 13, '#4ade80');
      textLabel(ctx, String(i + 1), cx, cy - d.r * popScale - 5, 17, '#0d2b18');
    }
  });
  if (state.screen === 'failed') {
    for (const d of remainingDiffs()) {
      for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
        ringStroke(ctx, px + d.x, LAYOUT.panelY + d.y, d.r + 4, 'rgba(200,210,230,0.9)', 4);
      }
    }
  }
}

function drawEffects(now, dt) {
  if (hintPulse) {
    const age = (now - hintPulse.startedAt) / 1000;
    if (age > 2.6) hintPulse = null;
    else {
      const radius = 96 - 44 * Math.min(1, age / 2.2) + Math.sin(age * 9) * 7;
      for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
        ringStroke(ctx, px + hintPulse.x, LAYOUT.panelY + hintPulse.y, radius, 'rgba(247,183,49,0.95)', 6);
        ringStroke(ctx, px + hintPulse.x, LAYOUT.panelY + hintPulse.y, radius + 12, 'rgba(247,183,49,0.4)', 4);
      }
    }
  }
  if (missFlash && now < missFlash.until) {
    for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
      const cx = px + missFlash.x;
      const cy = LAYOUT.panelY + missFlash.y;
      line(ctx, cx - 16, cy - 16, cx + 16, cy + 16, '#ff5a4e', 7);
      line(ctx, cx + 16, cy - 16, cx - 16, cy + 16, '#ff5a4e', 7);
    }
  }
  particles = particles.filter((p) => (p.age += dt) < p.life);
  for (const p of particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    ctx.globalAlpha = 1 - p.age / p.life;
    for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
      circle(ctx, px + p.x, LAYOUT.panelY + p.y, p.size, p.color);
    }
  }
  ctx.globalAlpha = 1;
  for (const c of confetti) {
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.spin += dt * 6;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.spin);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctx.restore();
  }
  confetti = confetti.filter((c) => c.y < LAYOUT.height + 30);
}

function drawCrosshair() {
  if (!crosshair.active || state.screen !== 'playing') return;
  for (const px of [LAYOUT.panelLeftX, LAYOUT.panelRightX]) {
    const cx = px + crosshair.x;
    const cy = LAYOUT.panelY + crosshair.y;
    ringStroke(ctx, cx, cy, 17, 'rgba(13,21,38,0.8)', 6);
    ringStroke(ctx, cx, cy, 17, '#ffd97a', 3.4);
    line(ctx, cx - 26, cy, cx - 10, cy, '#ffd97a', 3.4);
    line(ctx, cx + 10, cy, cx + 26, cy, '#ffd97a', 3.4);
    line(ctx, cx, cy - 26, cx, cy - 10, '#ffd97a', 3.4);
    line(ctx, cx, cy + 10, cx, cy + 26, '#ffd97a', 3.4);
  }
}

function render(now, dt) {
  refreshSceneCache();
  ctx.fillStyle = '#1d2b4f';
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  const fraction = state.secondsLeft / state.set.seconds;
  drawTimerBar(ctx, fraction, state.secondsLeft <= 30 && state.screen === 'playing', now);
  const view = {
    set: state.set, setIndex: state.setIndex,
    left: remainingDiffs().length, total: state.set.diffs.length,
    foundCount: state.found.size, secondsLeft: state.secondsLeft,
    score: state.score, streak: state.streak,
    hintsLeft: state.hintsLeft, message: state.message,
  };
  drawTopHud(ctx, view);
  ctx.save();
  if (now < shakeUntil) {
    const wobble = (shakeUntil - now) / 340;
    ctx.translate(Math.sin(now / 16) * 7 * wobble, Math.cos(now / 19) * 4 * wobble);
  }
  drawPanelFrames(ctx);
  ctx.drawImage(sceneCache.left, LAYOUT.panelLeftX, LAYOUT.panelY);
  ctx.drawImage(sceneCache.right, LAYOUT.panelRightX, LAYOUT.panelY);
  drawFoundRings(now);
  drawEffects(now, dt);
  drawCrosshair();
  const spot = lensSpot(now);
  if (spot) {
    drawLensOnPanel(ctx, sceneCache.left, LAYOUT.panelLeftX, LAYOUT.panelY, spot.x, spot.y);
    drawLensOnPanel(ctx, sceneCache.right, LAYOUT.panelRightX, LAYOUT.panelY, spot.x, spot.y);
    drawLensTag(ctx, 640, 150);
  }
  ctx.restore();
  drawBottomBar(ctx, view);
  if (state.screen === 'title') drawTitleScreen(ctx, SETS, state.progress);
  else if (state.screen === 'paused') drawPauseOverlay(ctx);
  else if (state.screen === 'complete' || state.screen === 'failed') {
    drawResultOverlay(ctx, {
      won: state.screen === 'complete', stars: state.stars,
      setName: state.set.name, secondsLeft: state.secondsLeft,
      left: remainingDiffs().length, score: state.score,
      hasNext: state.setIndex < SETS.length - 1,
    });
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.screen === 'playing' && !state.frozen) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole <= 10 && whole > 0 && whole !== lastTickSecond) {
      lastTickSecond = whole;
      playTick();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      failSet();
    }
  }
  render(now, state.frozen ? 0 : dt);
  requestAnimationFrame(frame);
}

function applyDemoParams() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('set') && !params.has('screen')) return;
  const setIndex = Math.max(0, Math.min(SETS.length - 1, Number(params.get('set') || 0)));
  startSet(setIndex);
  state.frozen = true;
  const foundCount = Math.max(0, Math.min(state.set.diffs.length, Number(params.get('found') || 0)));
  for (let i = 0; i < foundCount; i++) {
    const d = state.set.diffs[i];
    state.found.add(d.id);
    state.foundOrder.push(d.id);
    ringPops.set(d.id, performance.now() - 1000);
  }
  state.streak = Number(params.get('streak') || 0);
  state.score = Number(params.get('score') || foundCount * 125);
  if (params.has('left')) state.secondsLeft = Number(params.get('left'));
  if (params.has('hints')) state.hintsLeft = Number(params.get('hints'));
  if (params.has('lens')) {
    const [lx, ly] = params.get('lens').split(',').map(Number);
    forcedLens = { x: lx, y: ly };
    state.message = 'Magnifier up: compare both pictures at once!';
  }
  if (params.get('screen') === 'complete') {
    state.screen = 'complete';
    state.stars = 3;
    launchConfetti();
  } else if (params.get('screen') === 'title') {
    state.screen = 'title';
  }
}

attachInput(canvas, {
  onPress: handlePress,
  onMove: (x, y) => { pointer.x = x; pointer.y = y; },
  onRelease: handleRelease,
  onLeave: () => { pointer.down = false; },
  onKey: handleKey,
  onLensKey: (held) => { lensKeyHeld = held; if (held) crosshair.active = true; },
});

startSet(0);
applyDemoParams();
requestAnimationFrame(frame);

// Exposed for automated play-testing of the marking logic.
window.__twinPeeks = { state, markAt, useHint, startSet };
