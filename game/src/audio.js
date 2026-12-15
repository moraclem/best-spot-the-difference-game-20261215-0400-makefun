// audio.js — every sound is synthesized with WebAudio; no audio files.
// The context wakes on the first user gesture, as browsers require.

let audioCtx = null;
let masterGain = null;

export function wakeAudio() {
  if (audioCtx) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return;
  }
  const Factory = window.AudioContext || window.webkitAudioContext;
  if (!Factory) return;
  audioCtx = new Factory();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.5;
  masterGain.connect(audioCtx.destination);
}

function tone(freq, startIn, length, type, volume, slideTo) {
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime + startIn;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playFindChime(streak) {
  const step = Math.min(PENTA.length - 1, Math.max(0, streak - 1));
  tone(PENTA[step], 0, 0.34, 'sine', 0.5);
  tone(PENTA[step] * 2, 0.02, 0.22, 'sine', 0.18);
  tone(PENTA[step] * 1.5, 0.07, 0.3, 'triangle', 0.22);
}

export function playMissBuzz() {
  tone(160, 0, 0.22, 'sawtooth', 0.16, 110);
  tone(82, 0, 0.22, 'square', 0.1, 64);
}

export function playHintSparkle() {
  tone(1567.98, 0, 0.18, 'sine', 0.28);
  tone(2093.0, 0.09, 0.24, 'sine', 0.24);
  tone(2637.02, 0.18, 0.3, 'sine', 0.18);
}

export function playLensHum() {
  tone(392, 0, 0.16, 'triangle', 0.14, 523.25);
}

export function playTick() {
  tone(987.77, 0, 0.07, 'square', 0.08);
}

export function playCompleteFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.42, 'triangle', 0.34));
  tone(261.63, 0, 1.1, 'sine', 0.2);
  tone(392.0, 0.13, 1.0, 'sine', 0.16);
}

export function playFailTone() {
  tone(392, 0, 0.4, 'triangle', 0.3, 370);
  tone(329.63, 0.32, 0.5, 'triangle', 0.3, 311);
  tone(261.63, 0.68, 0.8, 'triangle', 0.3, 247);
}

export function playSetStart() {
  tone(659.25, 0, 0.22, 'triangle', 0.26);
  tone(880.0, 0.1, 0.3, 'triangle', 0.26);
}

export function playClick() {
  tone(740, 0, 0.08, 'triangle', 0.2);
}
