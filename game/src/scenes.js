// Scene sets: six illustrated places, each built from bands of small objects
// so differences hide inside a busy picture. Later sets pack more objects in
// and ask for more finds in less time.

import { makeRng } from './rng.js';

export const PANEL_W = 600;
export const PANEL_H = 560;

const WARM = ['#ff6b6b', '#ffa94d', '#ffd166', '#f783ac', '#e8590c', '#fab005'];
const COOL = ['#4dabf7', '#3bc9db', '#63e6be', '#748ffc', '#9775fa', '#66d9e8'];
const JEWEL = ['#e64980', '#7950f2', '#15aabf', '#40c057', '#fab005', '#fd7e14', '#f03e3e'];
const PASTEL = ['#ffc9c9', '#ffe8cc', '#fff3bf', '#d3f9d8', '#c5f6fa', '#e5dbff', '#ffdeeb'];

export const LEVELS = [
  {
    id: 'harbor', name: 'Lantern Harbor', backdrop: 'harbor',
    sky: ['#2b2a6b', '#7b4b94', '#e8836b'], ground: '#1d4e6b',
    diffs: 10, seconds: 150, minSize: 17,
    bands: [
      { y: 52, kinds: ['star', 'bird', 'star', 'kite', 'balloon'], n: 11, s: [11, 17], pal: ['#ffe9a3', '#ffffff', ...WARM] },
      { y: 118, kinds: ['lantern', 'flag', 'lantern', 'banner'], n: 9, s: [17, 24], pal: JEWEL },
      { y: 205, kinds: ['house', 'house', 'sign', 'house'], n: 6, s: [34, 44], pal: PASTEL },
      { y: 292, kinds: ['crate', 'barrel', 'jar', 'lamp', 'crate', 'stool'], n: 11, s: [19, 27], pal: [...WARM, '#a9744f'] },
      { y: 385, kinds: ['boat', 'boat', 'flag', 'boat'], n: 5, s: [34, 46], pal: JEWEL },
      { y: 478, kinds: ['barrel', 'crate', 'lantern', 'jar', 'gem', 'shell'], n: 11, s: [18, 26], pal: JEWEL },
      { y: 532, kinds: ['star', 'shell', 'gem', 'bubble'], n: 10, s: [10, 15], pal: [...COOL, '#ffe9a3'] },
    ],
    heroes: [{ k: 'moon', x: 512, y: 70, s: 34, c: '#ffe9a3', c2: '#4a3a7d' }],
  },
  {
    id: 'market', name: 'The Night Market', backdrop: 'market',
    sky: ['#3d1650', '#7a2e5e', '#c94f4f'], ground: '#4a2545',
    diffs: 11, seconds: 150, minSize: 16,
    bands: [
      { y: 46, kinds: ['lantern', 'star', 'lantern', 'flag'], n: 10, s: [13, 19], pal: JEWEL },
      { y: 122, kinds: ['banner', 'sign', 'banner', 'teapot'], n: 7, s: [24, 32], pal: JEWEL },
      { y: 205, kinds: ['jar', 'jar', 'teapot', 'jar', 'gem'], n: 10, s: [19, 27], pal: JEWEL },
      { y: 282, kinds: ['crate', 'stool', 'jar', 'barrel', 'plant'], n: 9, s: [20, 28], pal: [...WARM, ...COOL] },
      { y: 368, kinds: ['sign', 'banner', 'lamp', 'banner'], n: 7, s: [25, 34], pal: JEWEL },
      { y: 452, kinds: ['jar', 'crate', 'stool', 'teapot', 'barrel'], n: 10, s: [19, 27], pal: JEWEL },
      { y: 528, kinds: ['gem', 'lantern', 'flower', 'jar'], n: 10, s: [12, 18], pal: JEWEL },
    ],
    heroes: [{ k: 'moon', x: 76, y: 66, s: 28, c: '#ffe9a3', c2: '#571f4e' }],
  },
  {
    id: 'greenhouse', name: 'The Glass Greenhouse', backdrop: 'greenhouse',
    sky: ['#bfe8d8', '#e6f7df', '#fdf6d8'], ground: '#7a5a3d',
    diffs: 12, seconds: 140, minSize: 15,
    bands: [
      { y: 54, kinds: ['butterfly', 'bird', 'butterfly', 'balloon'], n: 8, s: [15, 22], pal: JEWEL },
      { y: 140, kinds: ['plant', 'flower', 'plant', 'mushroom'], n: 9, s: [23, 32], pal: ['#2f9e44', '#37b24d', '#66a80f', ...WARM] },
      { y: 228, kinds: ['jar', 'plant', 'flower', 'teapot', 'plant'], n: 10, s: [19, 27], pal: [...JEWEL, '#2f9e44'] },
      { y: 318, kinds: ['flower', 'mushroom', 'plant', 'butterfly'], n: 9, s: [21, 30], pal: JEWEL },
      { y: 406, kinds: ['plant', 'crate', 'flower', 'plant', 'jar'], n: 10, s: [20, 28], pal: ['#2f9e44', '#40c057', ...WARM] },
      { y: 492, kinds: ['mushroom', 'flower', 'gem', 'plant'], n: 10, s: [16, 24], pal: JEWEL },
      { y: 540, kinds: ['flower', 'gem', 'mushroom', 'butterfly'], n: 11, s: [10, 15], pal: JEWEL },
    ],
    heroes: [{ k: 'sign', x: 300, y: 92, s: 30, c: '#2f9e44', c2: '#fff3bf' }],
  },
  {
    id: 'library', name: 'The Clockwork Library', backdrop: 'library',
    sky: ['#2e1a47', '#4a2a63', '#6d3b6e'], ground: '#3a2340',
    diffs: 13, seconds: 140, minSize: 14,
    bands: [
      { y: 58, kinds: ['clock', 'star', 'candle', 'clock'], n: 8, s: [17, 24], pal: ['#b08968', '#ffd166', '#e0aaff'] },
      { y: 142, kinds: ['book', 'book', 'book', 'globe', 'book'], n: 12, s: [20, 27], pal: JEWEL },
      { y: 228, kinds: ['book', 'candle', 'book', 'book', 'jar'], n: 12, s: [19, 26], pal: JEWEL },
      { y: 314, kinds: ['globe', 'book', 'telescope', 'book', 'clock'], n: 9, s: [22, 30], pal: [...COOL, ...WARM] },
      { y: 404, kinds: ['book', 'book', 'gem', 'book', 'candle'], n: 12, s: [19, 26], pal: JEWEL },
      { y: 490, kinds: ['crate', 'book', 'stool', 'globe', 'book'], n: 10, s: [20, 28], pal: JEWEL },
      { y: 540, kinds: ['gem', 'star', 'candle'], n: 10, s: [10, 15], pal: ['#ffd166', ...JEWEL] },
    ],
    heroes: [{ k: 'clock', x: 300, y: 74, s: 38, c: '#b08968', c2: '#e64980' }],
  },
  {
    id: 'alpine', name: 'Alpine Lantern Village', backdrop: 'alpine',
    sky: ['#1b2a5e', '#3a5a8c', '#8fb8d8'], ground: '#eaf4fb',
    diffs: 14, seconds: 130, minSize: 14,
    bands: [
      { y: 50, kinds: ['star', 'bird', 'star', 'balloon'], n: 10, s: [11, 17], pal: ['#ffffff', '#ffe9a3', ...WARM] },
      { y: 128, kinds: ['pine', 'lamp', 'pine', 'flag'], n: 9, s: [24, 34], pal: ['#1e6b52', '#2b8a6e', '#ffd166', ...WARM] },
      { y: 222, kinds: ['cabin', 'cabin', 'sign', 'cabin'], n: 6, s: [36, 46], pal: ['#a9744f', '#8c5a3d', '#c08552'] },
      { y: 318, kinds: ['pine', 'snowman', 'lamp', 'pine', 'crate'], n: 9, s: [23, 33], pal: ['#1e6b52', '#2b8a6e', ...JEWEL] },
      { y: 412, kinds: ['cabin', 'snowman', 'barrel', 'cabin'], n: 7, s: [30, 42], pal: ['#a9744f', '#8c5a3d', ...WARM] },
      { y: 500, kinds: ['lantern', 'pine', 'gem', 'snowman', 'crate'], n: 10, s: [18, 27], pal: JEWEL },
      { y: 542, kinds: ['star', 'gem', 'lantern'], n: 10, s: [10, 15], pal: ['#ffffff', ...JEWEL] },
    ],
    heroes: [{ k: 'moon', x: 524, y: 72, s: 32, c: '#fff8e7', c2: '#2c4470' }],
  },
  {
    id: 'reef', name: 'The Sunken Reef', backdrop: 'reef',
    sky: ['#0b3d66', '#0e6b8c', '#12a5a0'], ground: '#e8d8a8',
    diffs: 15, seconds: 120, minSize: 13,
    bands: [
      { y: 52, kinds: ['bubble', 'fish', 'bubble', 'star'], n: 11, s: [12, 19], pal: [...WARM, '#ffffff'] },
      { y: 132, kinds: ['fish', 'fish', 'gem', 'fish', 'bubble'], n: 10, s: [22, 32], pal: JEWEL },
      { y: 218, kinds: ['fish', 'bubble', 'fish', 'shell', 'fish'], n: 10, s: [20, 29], pal: JEWEL },
      { y: 304, kinds: ['coral', 'fish', 'plant', 'fish', 'coral'], n: 9, s: [23, 33], pal: ['#ff7b9c', '#ffa94d', '#2fbf9e', ...JEWEL] },
      { y: 394, kinds: ['shell', 'gem', 'coral', 'star', 'shell'], n: 10, s: [19, 27], pal: JEWEL },
      { y: 478, kinds: ['coral', 'chest', 'shell', 'plant', 'coral'], n: 9, s: [24, 34], pal: ['#ff7b9c', '#ffa94d', '#b08968', '#2fbf9e'] },
      { y: 538, kinds: ['shell', 'gem', 'star', 'bubble'], n: 11, s: [11, 16], pal: JEWEL },
    ],
    heroes: [{ k: 'chest', x: 300, y: 492, s: 40, c: '#8c5a3d', c2: '#a9744f' }],
  },
];

function bandItems(rng, band, levelIndex) {
  const items = [];
  const step = PANEL_W / band.n;
  for (let i = 0; i < band.n; i++) {
    const kind = band.kinds[(i + rng.int(0, band.kinds.length - 1)) % band.kinds.length];
    items.push({
      k: kind,
      x: step * (i + 0.5) + rng.range(-step * 0.22, step * 0.22),
      y: band.y + rng.range(-13, 13),
      s: rng.range(band.s[0], band.s[1]) * (levelIndex >= 3 ? 0.96 : 1),
      c: rng.pick(band.pal),
      c2: rng.pick(band.pal),
      f: rng.chance(0.35),
      v: rng.int(0, 5),
      r: rng.range(-0.05, 0.05),
    });
  }
  return items;
}

// Build one level's item list from a seed. The same list feeds both panels;
// differences.js then mutates a copy for the right-hand picture.
export function buildScene(levelIndex, seed) {
  const level = LEVELS[levelIndex % LEVELS.length];
  const rng = makeRng(seed + levelIndex * 7919);
  const items = [];
  for (const band of level.bands) items.push(...bandItems(rng, band, levelIndex));
  for (const hero of level.heroes) items.push({ f: false, v: 1, r: 0, ...hero });
  items.sort((a, b) => a.y - b.y);
  items.forEach((item, i) => { item.id = i; });
  return { level, items };
}

export function levelCount() { return LEVELS.length; }
