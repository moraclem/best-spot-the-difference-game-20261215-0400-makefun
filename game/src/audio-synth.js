// Tiny WebAudio synth: every sound is oscillators, no audio files. A find
// rings a rising chime that climbs with the streak; a miss thuds low.

export function makeAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, at, dur, type = 'sine', gain = 0.16) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  return {
    unlock: ensure,
    get muted() { return muted; },
    toggleMute() { muted = !muted; return muted; },
    find(streak) {
      const base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
      tone(base, 0, 0.22, 'sine', 0.2);
      tone(base * 1.5, 0.07, 0.28, 'sine', 0.16);
      tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
      if (streak >= 4) tone(base * 3, 0.2, 0.3, 'sine', 0.06); // sparkle on a hot streak
    },
    miss() { tone(150, 0, 0.22, 'sawtooth', 0.08); tone(105, 0.05, 0.26, 'sawtooth', 0.07); },
    hint() { tone(1180, 0, 0.3, 'triangle', 0.1); tone(1560, 0.12, 0.36, 'triangle', 0.08); },
    tick() { tone(980, 0, 0.07, 'square', 0.045); },
    levelClear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle', 0.15)); },
    gameOver() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.42, 'triangle', 0.13)); },
  };
}
