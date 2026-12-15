// audio.js — tiny WebAudio synth: find chimes, a wrong buzz, hint sparkle,
// set-complete and final jingles. No audio files; everything is oscillators.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, startIn, length, type = 'sine', volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + startIn;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

// A find rings brighter as the streak grows: pentatonic steps up the ladder.
export function playFindChime(streak) {
  const ladder = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = ladder[Math.min(streak, ladder.length - 1)];
  tone(base, 0, 0.32, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.09);
}

export function playWrongBuzz() {
  tone(146.83, 0, 0.24, 'sawtooth', 0.06);
  tone(138.59, 0.05, 0.26, 'sawtooth', 0.05);
  tone(73.42, 0, 0.3, 'triangle', 0.08);
}

export function playHintSparkle() {
  tone(1567.98, 0, 0.2, 'sine', 0.1);
  tone(2093, 0.09, 0.26, 'sine', 0.09);
  tone(2637, 0.18, 0.3, 'sine', 0.07);
}

export function playSetComplete() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15));
  tone(1318.51, 0.46, 0.6, 'sine', 0.13);
}

export function playFinalFanfare() {
  [392, 523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) =>
    tone(f, i * 0.13, 0.5, 'triangle', 0.15));
  tone(1318.51, 0.95, 0.9, 'sine', 0.14);
  tone(1567.98, 0.95, 0.9, 'sine', 0.08);
}

export function playTimeWarning() {
  tone(880, 0, 0.12, 'square', 0.045);
  tone(880, 0.16, 0.12, 'square', 0.045);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
