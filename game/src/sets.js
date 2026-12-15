// sets.js — the five hunts: names, difficulty, clocks, and where each
// difference hides. Coordinates live in panel space (600 x 540), the same
// space every scene draws in, so a marker ring lands on the changed thing.

export const PANEL_W = 600;
export const PANEL_H = 540;

function diff(id, x, y, r, label) {
  return { id, x, y, r, label };
}

export const SETS = [
  {
    id: 'harbor',
    name: 'Harbor Dawn',
    difficulty: 'Warm-up',
    seconds: 170,
    hints: 3,
    blurb: 'Fishing boats, a lighthouse, and first light on the water.',
    diffs: [
      diff('lamp', 104, 92, 34, 'The lighthouse lamp went dark'),
      diff('flag', 138, 66, 30, 'The lighthouse flag is gone'),
      diff('birds', 338, 78, 48, 'Two gulls flew off'),
      diff('sail', 396, 292, 44, 'The big sail changed colour'),
      diff('window', 524, 248, 30, 'A shore-house window went dark'),
      diff('sign', 468, 424, 42, 'The pier sign reads a new number'),
      diff('barrels', 176, 466, 40, 'One dock barrel is missing'),
      diff('gull', 302, 408, 32, 'The gull left its post'),
    ],
  },
  {
    id: 'market',
    name: 'Market Morning',
    difficulty: 'Easy',
    seconds: 190,
    hints: 3,
    blurb: 'Awnings, fruit crates, balloons, and one very smug cat.',
    diffs: [
      diff('clock', 300, 92, 36, 'The tower clock jumped ahead'),
      diff('balloons', 516, 138, 44, 'A balloon popped'),
      diff('bunting', 300, 158, 46, 'The bunting changed its tune'),
      diff('sign', 148, 216, 46, 'The stall sign was repainted'),
      diff('awning', 448, 196, 52, 'The striped awning swapped colours'),
      diff('apples', 118, 398, 42, 'The apples ripened green'),
      diff('lantern', 486, 312, 32, 'A market lantern went out'),
      diff('parasol', 540, 396, 42, 'The parasol changed its stripes'),
      diff('cat', 306, 466, 38, 'The cat changed its coat'),
      diff('pigeons', 206, 502, 42, 'A pigeon wandered off'),
    ],
  },
  {
    id: 'garden',
    name: 'Garden Tea Party',
    difficulty: 'Medium',
    seconds: 215,
    hints: 3,
    blurb: 'Cake, teapots, sunflowers, and guests who hide in plain sight.',
    diffs: [
      diff('apples', 158, 168, 46, 'The tree lost its apples'),
      diff('birdhouse', 88, 214, 36, 'The birdhouse got a new roof'),
      diff('butterfly', 452, 176, 34, 'The butterfly changed wings'),
      diff('parasol', 428, 262, 50, 'The parasol stripes flipped'),
      diff('sunflowers', 526, 316, 44, 'A sunflower bowed out'),
      diff('cake', 366, 348, 36, 'A cherry vanished from the cake'),
      diff('teapot', 298, 362, 38, 'The teapot was swapped'),
      diff('cups', 238, 388, 34, 'One teacup is missing'),
      diff('fence', 486, 438, 40, 'A fence picket fell away'),
      diff('cat', 332, 462, 40, 'The cat lowered its tail'),
      diff('watering-can', 148, 474, 36, 'The watering can walked off'),
      diff('flowers', 104, 506, 44, 'The flower bed changed colour'),
    ],
  },
  {
    id: 'station',
    name: 'Night Station',
    difficulty: 'Hard',
    seconds: 230,
    hints: 3,
    blurb: 'The last train, platform lamps, and luggage nobody claimed.',
    diffs: [
      diff('moon', 516, 70, 38, 'The moon filled in'),
      diff('star', 150, 66, 34, 'The brightest star winked out'),
      diff('clock', 300, 108, 38, 'The station clock tells a new time'),
      diff('sign', 300, 168, 56, 'The platform sign changed number'),
      diff('signal', 84, 196, 34, 'The signal turned green'),
      diff('steam', 452, 196, 46, 'A puff of steam drifted off'),
      diff('poster', 128, 300, 42, 'The poster swapped its picture'),
      diff('window', 392, 300, 36, 'A carriage window went dark'),
      diff('stripe', 300, 348, 52, 'The train stripe changed colour'),
      diff('lamp', 540, 330, 36, 'A platform lamp went out'),
      diff('basket', 196, 330, 34, 'The hanging flower basket is gone'),
      diff('suitcase', 470, 452, 40, 'The big suitcase changed colour'),
      diff('luggage', 140, 462, 44, 'A piece of luggage is missing'),
      diff('bench-cat', 316, 470, 38, 'The bench cat slipped away'),
    ],
  },
  {
    id: 'observatory',
    name: 'Observatory Hill',
    difficulty: 'Expert',
    seconds: 250,
    hints: 3,
    blurb: 'A dome, a telescope, fireflies, and a fox who knows the stars.',
    diffs: [
      diff('constellation', 140, 84, 52, 'A star left the constellation'),
      diff('moon', 512, 76, 40, 'The moon changed its phase'),
      diff('balloon', 420, 128, 38, 'The distant balloon changed colour'),
      diff('dome', 300, 168, 56, 'The dome slit slid shut'),
      diff('owl', 96, 196, 36, 'The owl turned its head'),
      diff('telescope', 398, 262, 44, 'The telescope tilted away'),
      diff('cottage-window', 140, 300, 34, 'The cottage window went dark'),
      diff('dish', 516, 286, 40, 'The little dish turned around'),
      diff('pine', 64, 330, 42, 'A pine lost its top'),
      diff('lanterns', 240, 392, 44, 'A path lantern went out'),
      diff('tent', 478, 404, 46, 'The tent flap closed'),
      diff('campfire', 352, 448, 40, 'The campfire burned lower'),
      diff('fox', 168, 458, 42, 'The fox changed its scarf'),
      diff('fireflies', 452, 486, 46, 'Some fireflies drifted away'),
      diff('signpost', 282, 492, 36, 'The signpost points the other way'),
      diff('mushrooms', 96, 500, 40, 'A mushroom sprouted'),
    ],
  },
];

export function setByIndex(index) {
  return SETS[Math.max(0, Math.min(SETS.length - 1, index))];
}

export function totalDifferences() {
  return SETS.reduce((sum, set) => sum + set.diffs.length, 0);
}
