// Twinlight Atlas — boot, game state, and the hunt itself: ring every
// difference between the two pictures before the lantern clock runs out.

import { buildScene, LEVELS } from './scenes.js';
import { makeDifferences, describeMutation } from './differences.js';
import { drawPanels, VIEW_W, VIEW_H, LEFT_X, RIGHT_X, PANEL_Y } from './render-panels.js';
import { drawHud, drawOverlay } from './hud.js';
import { attachInput } from './input.js';
import { makeAudio } from './audio-synth.js';
import { shotFromQuery, stageShot } from './shots.js';
import { makeRng } from './rng.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const audio = makeAudio();
const fxRng = makeRng(13579);

const game = {
  mode: 'title', // title | playing | paused | clear | over | won
  levelIndex: 0, seed: 20261215,
  level: LEVELS[0], scene: null, rightItems: [], diffs: [],
  foundCount: 0, score: 0, streak: 0, bestStreak: 0,
  timeLeft: 0, timeTotal: 1, hints: 3, hintReadyAt: 0, hint: null,
  misses: [], particles: [], popups: [],
  crosshair: { x: 300, y: 280, visible: false },
  shakeUntil: 0, lastTickSecond: -1, frozen: false, muted: false,
  overlay: { title: '', body: [], action: '' },
};

function announce(message) { status.textContent = message; }

function startLevel(levelIndex, seed) {
  game.levelIndex = levelIndex;
  game.seed = seed;
  game.scene = buildScene(levelIndex, seed);
  game.level = game.scene.level;
  const made = makeDifferences(game.scene, levelIndex, seed);
  game.rightItems = made.rightItems;
  game.diffs = made.diffs;
  game.foundCount = 0;
  game.streak = 0;
  game.hints = 3;
  game.hint = null;
  game.misses = []; game.particles = []; game.popups = [];
  game.timeTotal = game.level.seconds;
  game.timeLeft = game.level.seconds;
  game.mode = 'playing';
  announce(`${game.level.name}: find ${game.diffs.length} differences.`);
}

function showTitle() {
  game.mode = 'title';
  game.overlay = {
    title: 'TWINLIGHT ATLAS',
    body: [
      'Two pictures, almost twins. Ring every difference',
      'in either panel before the lantern clock runs out.',
      '6 sets · 10–15 differences each · wrong click −5s',
      'Click, or arrows + Enter. H for a hint.',
    ],
    action: '▶  START THE HUNT',
  };
}

function burst(side, x, y) {
  const colours = ['#2ee66b', '#ffd166', '#ffffff', '#8be9c8'];
  for (let i = 0; i < 22; i++) {
    const a = fxRng.range(0, Math.PI * 2), speed = fxRng.range(0.6, 2.4);
    game.particles.push({
      side, x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 0.7,
      r: fxRng.range(2.5, 5.5), colour: fxRng.pick(colours),
      at: performance.now(), life: fxRng.range(520, 860),
    });
  }
}

function ringDifference(diff, side, now) {
  diff.found = true;
  diff.foundAt = now;
  game.foundCount++;
  game.streak++;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const points = 100 + game.streak * 25 + Math.round(game.timeLeft);
  game.score += points;
  audio.find(game.streak);
  burst('left', diff.x, diff.y);
  burst('right', diff.rx, diff.ry);
  const px = (side === 'left' ? LEFT_X + diff.x : RIGHT_X + diff.rx);
  game.popups.push({ label: `+${points}`, x: px, y: PANEL_Y + diff.y - 34, colour: '#2ee66b', at: now });
  const left = game.diffs.length - game.foundCount;
  announce(`Found: it ${describeMutation(diff.kind)}. ${left} left.`);
  if (left === 0) finishLevel(now);
}

function finishLevel(now) {
  const bonus = Math.round(game.timeLeft) * 10;
  game.score += bonus;
  audio.levelClear();
  if (game.levelIndex >= LEVELS.length - 1) {
    game.mode = 'won';
    game.overlay = {
      title: 'ATLAS COMPLETE!',
      body: [
        `Every twin told apart. Final score ${game.score}.`,
        `Best streak ×${game.bestStreak}. Time bonus +${bonus}.`,
        'The lanterns are lit in all six places.',
      ],
      action: '↻  HUNT AGAIN',
    };
  } else {
    game.mode = 'clear';
    game.overlay = {
      title: `${game.level.name} — CLEAR!`,
      body: [
        `All ${game.diffs.length} differences ringed.`,
        `Time bonus +${bonus} · Score ${game.score}`,
        `Next: ${LEVELS[game.levelIndex + 1].name} — ${LEVELS[game.levelIndex + 1].diffs} differences, denser picture.`,
      ],
      action: '▶  NEXT SET',
    };
  }
  announce(game.overlay.title);
}

function timeUp() {
  game.mode = 'over';
  audio.gameOver();
  const left = game.diffs.length - game.foundCount;
  game.overlay = {
    title: 'THE LANTERN WENT OUT',
    body: [
      `${left} difference${left === 1 ? '' : 's'} still hiding in ${game.level.name}.`,
      `Score ${game.score} · best streak ×${game.bestStreak}`,
      'Hints pulse the right region — spend them early.',
    ],
    action: '↻  TRY THIS SET AGAIN',
  };
  announce(game.overlay.title);
}

function guess(side, x, y, now) {
  if (game.mode !== 'playing' || game.frozen) return;
  let best = null, bestDist = Infinity;
  for (const diff of game.diffs) {
    if (diff.found) continue;
    const cx = side === 'left' ? diff.x : diff.rx;
    const cy = side === 'left' ? diff.y : diff.ry;
    const dist = Math.hypot(x - cx, y - cy);
    if (dist < bestDist) { bestDist = dist; best = diff; }
  }
  if (best && bestDist <= best.radius) {
    ringDifference(best, side, now);
  } else {
    game.streak = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.misses.push({ side, x, y, at: now });
    game.shakeUntil = now + 260;
    audio.miss();
    const px = (side === 'left' ? LEFT_X : RIGHT_X) + x;
    game.popups.push({ label: '−5s', x: px, y: PANEL_Y + y - 26, colour: '#ff6b6b', at: now });
    announce('Not a difference. Minus five seconds.');
    if (game.timeLeft <= 0) timeUp();
  }
}

function useHint(now) {
  if (game.mode !== 'playing' || game.frozen) return;
  if (game.hints <= 0) { announce('No hints left in this set.'); return; }
  if (now < game.hintReadyAt) { announce('Hint is still recharging.'); return; }
  const hiding = game.diffs.filter((d) => !d.found);
  if (!hiding.length) return;
  const diff = hiding[Math.floor(fxRng.next() * hiding.length)];
  game.hints--;
  game.hintReadyAt = now + 6000;
  game.hint = { diff, until: now + 2600 };
  game.score = Math.max(0, game.score - 150);
  audio.hint();
  announce(`Hint: something ${describeMutation(diff.kind)} inside the gold ring.`);
}

function advance() {
  audio.unlock();
  if (game.mode === 'title') { game.score = 0; startLevel(0, (Date.now() % 900000) + 1000); }
  else if (game.mode === 'clear') startLevel(game.levelIndex + 1, game.seed + 101);
  else if (game.mode === 'over') startLevel(game.levelIndex, game.seed + 733);
  else if (game.mode === 'won') { game.score = 0; startLevel(0, (Date.now() % 900000) + 1000); }
  else if (game.mode === 'paused') game.mode = 'playing';
}

attachInput(canvas, {
  onHover(point, panel) {
    // The mouse leaves a faint mirrored marker on the twin panel.
    if (panel && game.mode === 'playing') {
      game.crosshair.x = panel.x; game.crosshair.y = panel.y;
      game.crosshair.visible = true;
    }
  },
  onPointer(point, panel) {
    audio.unlock();
    if (game.mode !== 'playing') { advance(); return; }
    if (panel) guess(panel.side, panel.x, panel.y, performance.now());
  },
  onKey(key, shift) {
    const now = performance.now();
    const step = shift ? 42 : 18;
    if (key === 'arrowleft') { game.crosshair.x = Math.max(8, game.crosshair.x - step); game.crosshair.visible = true; }
    else if (key === 'arrowright') { game.crosshair.x = Math.min(592, game.crosshair.x + step); game.crosshair.visible = true; }
    else if (key === 'arrowup') { game.crosshair.y = Math.max(8, game.crosshair.y - step); game.crosshair.visible = true; }
    else if (key === 'arrowdown') { game.crosshair.y = Math.min(552, game.crosshair.y + step); game.crosshair.visible = true; }
    else if (key === 'enter' || key === ' ') {
      audio.unlock();
      if (game.mode === 'playing') guess('left', game.crosshair.x, game.crosshair.y, now);
      else advance();
    }
    else if (key === 'h') useHint(now);
    else if (key === 'p' || key === 'escape') {
      if (game.mode === 'playing') game.mode = 'paused';
      else if (game.mode === 'paused') game.mode = 'playing';
    }
    else if (key === 'r') { if (game.mode === 'playing' || game.mode === 'paused') startLevel(game.levelIndex, game.seed + 733); }
    else if (key === 'm') { game.muted = audio.toggleMute(); }
    else if (key === 'f') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    }
  },
});

function resize() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = VIEW_W; canvas.height = VIEW_H;
  canvas.style.width = `${VIEW_W * scale}px`;
  canvas.style.height = `${VIEW_H * scale}px`;
  canvas.style.left = `${(window.innerWidth - VIEW_W * scale) / 2}px`;
  canvas.style.top = `${(window.innerHeight - VIEW_H * scale) / 2}px`;
}
window.addEventListener('resize', resize);
resize();

// Boot: a staged screenshot state, or the title over the first set.
const shot = shotFromQuery(window.location.search);
startLevel(shot ? shot.level : 0, shot ? shot.seed : 20261215);
if (shot) stageShot(game, shot, performance.now());
else showTitle();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (game.mode === 'playing' && !game.frozen) {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole !== game.lastTickSecond && whole > 0) { game.lastTickSecond = whole; audio.tick(); }
    if (game.timeLeft <= 0) { game.timeLeft = 0; timeUp(); }
  }
  game.misses = game.misses.filter((m) => now - m.at < 750);
  game.particles = game.particles.filter((p) => now - p.at < p.life);
  game.popups = game.popups.filter((p) => now - p.at < 1150);

  ctx.fillStyle = '#141021';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const glow = ctx.createRadialGradient(VIEW_W / 2, 90, 40, VIEW_W / 2, 90, 760);
  glow.addColorStop(0, 'rgba(255,209,102,0.16)');
  glow.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  ctx.save();
  if (now < game.shakeUntil) {
    const k = (game.shakeUntil - now) / 260;
    ctx.translate(Math.sin(now / 18) * 7 * k, Math.cos(now / 23) * 4 * k);
  }
  drawPanels(ctx, game, now);
  ctx.restore();
  drawHud(ctx, game, now);
  if (game.mode === 'paused') {
    game.overlay = { title: 'PAUSED', body: ['The lantern waits.'], action: '▶  KEEP HUNTING' };
    drawOverlay(ctx, game);
  } else if (game.mode !== 'playing') {
    drawOverlay(ctx, game);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
