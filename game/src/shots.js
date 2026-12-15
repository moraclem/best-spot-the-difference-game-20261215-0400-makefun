// Screenshot staging: ?shot=<name> freezes a mid-hunt moment — some rings on,
// several differences still hiding, counter and timer mid-flight — so the
// screenshots show the real game at its most readable.

export const SHOT_STATES = {
  // Cover: the harbor mid-hunt — five ringed, five still hiding.
  cover: { level: 0, seed: 20261215, found: 5, timeLeft: 96, score: 1450, streak: 3, hints: 2 },
  market: { level: 1, seed: 424242, found: 4, timeLeft: 118, score: 2600, streak: 2, hints: 3 },
  library: { level: 3, seed: 777001, found: 7, timeLeft: 64, score: 5900, streak: 5, hints: 1 },
  reef: { level: 5, seed: 909090, found: 11, timeLeft: 38, score: 11200, streak: 6, hints: 1 },
};

export function shotFromQuery(search) {
  const name = new URLSearchParams(search).get('shot');
  return name && SHOT_STATES[name] ? { name, ...SHOT_STATES[name] } : null;
}

export function stageShot(game, shot, now) {
  game.diffs.forEach((diff, i) => {
    diff.found = i < shot.found;
    diff.foundAt = now - 900 - i * 120;
  });
  game.foundCount = shot.found;
  game.timeLeft = shot.timeLeft;
  game.score = shot.score;
  game.streak = shot.streak;
  game.hints = shot.hints;
  game.mode = 'playing';
  game.frozen = true;
}
