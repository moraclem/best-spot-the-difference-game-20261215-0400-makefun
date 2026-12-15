// shots.js — deterministic screenshot poses via ?shot=1..4.
// Each pose opens a different set mid-hunt: some differences already ringed,
// several still hidden, the timer part-drained and a streak running, so the
// cover and its companions show the real game at its most complete.

const POSES = {
  1: { setIndex: 0, found: 4, timeLeft: 118, score: 640, streak: 3, hints: 3,
       message: 'Found: teal frosting on the cake — 4 to go!' },
  2: { setIndex: 1, found: 5, timeLeft: 96, score: 1780, streak: 4, hints: 2,
       message: 'Found: the owl flew off — keep hunting the dusk!' },
  3: { setIndex: 2, found: 6, timeLeft: 74, score: 3120, streak: 5, hints: 2,
       message: 'Found: the gardener lost her hat — half the greenhouse cleared!' },
  4: { setIndex: 3, found: 8, timeLeft: 88, score: 4890, streak: 6, hints: 1,
       message: 'Found: one banner flag turned white — 6 still hiding!' },
};

export function readShotPose(search) {
  const params = new URLSearchParams(search || '');
  const raw = params.get('shot');
  if (!raw) return null;
  const pose = POSES[Number(raw)];
  return pose ? { ...pose } : null;
}
