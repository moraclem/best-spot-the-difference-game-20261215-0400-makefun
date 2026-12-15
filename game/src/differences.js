// Difference picker: chooses well-spread objects and mutates the copy of the
// scene in one readable way each — a colour swap, a missing object, a size
// change, a mirror flip, a pattern change, or a small shift. Later levels
// allow smaller targets and subtler shifts.

import { makeRng } from './rng.js';
import { ASYMMETRIC_KINDS, itemRadius } from './painters.js';

const SWAP_COLOURS = [
  '#f03e3e', '#fd7e14', '#fab005', '#40c057', '#15aabf',
  '#4dabf7', '#7950f2', '#e64980', '#ffffff', '#343a40',
];

function farFromAll(candidate, chosen, minGap) {
  return chosen.every((other) => {
    const dx = candidate.x - other.x, dy = candidate.y - other.y;
    return dx * dx + dy * dy >= minGap * minGap;
  });
}

function pickTargets(rng, items, count, minSize) {
  const pool = rng.shuffle(items.filter((it) => it.s >= minSize && it.x > 34 && it.x < 566 && it.y > 30 && it.y < 536));
  const chosen = [];
  for (const gap of [118, 96, 78, 60, 44]) {
    for (const item of pool) {
      if (chosen.length >= count) break;
      if (!chosen.includes(item) && farFromAll(item, chosen, gap)) chosen.push(item);
    }
    if (chosen.length >= count) break;
  }
  return chosen;
}

function differentColour(rng, current) {
  let next = rng.pick(SWAP_COLOURS);
  let guard = 0;
  while (next === current && guard++ < 8) next = rng.pick(SWAP_COLOURS);
  return next;
}

const MUTATIONS = ['recolour', 'remove', 'resize', 'pattern', 'flip', 'shift', 'accent'];

function applyMutation(rng, copy, kind, subtle) {
  switch (kind) {
    case 'remove': copy.gone = true; break;
    case 'recolour': copy.c = differentColour(rng, copy.c); break;
    case 'accent': copy.c2 = differentColour(rng, copy.c2); break;
    case 'resize': copy.s *= rng.chance(0.5) ? 1.42 : 0.64; break;
    case 'pattern': copy.v = (copy.v + rng.int(1, 2)) % 6; break;
    case 'flip': copy.f = !copy.f; break;
    case 'shift': {
      const d = subtle ? rng.range(17, 24) : rng.range(24, 34);
      const a = rng.range(0, Math.PI * 2);
      copy.x += Math.cos(a) * d; copy.y += Math.sin(a) * d * 0.6;
      break;
    }
    default: copy.c = differentColour(rng, copy.c);
  }
}

// Returns { rightItems, diffs } where each diff knows where to ring on both
// panels and how generous its click target is.
export function makeDifferences(scene, levelIndex, seed) {
  const rng = makeRng(seed * 31 + levelIndex * 104729 + 17);
  const { level, items } = scene;
  const targets = pickTargets(rng, items, level.diffs, level.minSize);
  const rightItems = items.map((it) => ({ ...it }));
  const kinds = rng.shuffle(MUTATIONS);
  let removals = 0;
  const diffs = targets.map((target, i) => {
    let kind = kinds[i % kinds.length];
    // Missing objects are the hardest to spot: never more than two per set.
    if (kind === 'remove' && ++removals > 2) kind = 'recolour';
    if (kind === 'flip' && !ASYMMETRIC_KINDS.has(target.k)) kind = 'pattern';
    if (kind === 'pattern' && ['bubble', 'star', 'gem', 'shell'].includes(target.k)) kind = 'recolour';
    if (kind === 'accent' && ['star', 'bubble', 'moon'].includes(target.k)) kind = 'recolour';
    const copy = rightItems[target.id];
    applyMutation(rng, copy, kind, levelIndex >= 3);
    return {
      id: i, itemId: target.id, kind,
      x: target.x, y: target.y,
      rx: copy.x, ry: copy.y,
      radius: Math.max(27, itemRadius(target) * 0.92),
      found: false, foundAt: 0,
    };
  });
  return { rightItems: rightItems.filter((it) => !it.gone), diffs };
}

export function describeMutation(kind) {
  return {
    recolour: 'changed colour', remove: 'went missing', resize: 'changed size',
    pattern: 'changed its pattern', flip: 'turned around', shift: 'moved a little',
    accent: 'changed its trim',
  }[kind] || 'changed';
}
