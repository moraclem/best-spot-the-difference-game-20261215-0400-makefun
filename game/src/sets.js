// sets.js — the four hunts: which scene, how long, and every difference.
// A difference is a named variant change for the right-hand picture plus the
// generous circle a player may click. Sets rise 8 → 10 → 12 → 14 finds while
// the seconds per find shrink, so later places ask for a sharper eye.

import { paintBakery, BAKERY_DEFAULTS } from './scene-bakery.js';
import { paintCabin, CABIN_DEFAULTS } from './scene-cabin.js';
import { paintGreenhouse, GREENHOUSE_DEFAULTS } from './scene-greenhouse.js';
import { paintMarket, MARKET_DEFAULTS } from './scene-market.js';

function difference(id, x, y, r, label, changes) {
  return { id, x, y, r, label, changes };
}

export const SETS = [
  {
    id: 'bakery',
    name: 'Morning Crumb Bakery',
    place: 'a bakery at dawn',
    seconds: 170,
    paint: paintBakery,
    defaults: BAKERY_DEFAULTS,
    differences: [
      difference('sign-word', 300, 48, 54, 'the sign says EVENING', { signWord: 'EVENING CRUMB' }),
      difference('dark-window', 97, 212, 54, 'the window went dark', { windowLit: false }),
      difference('clock-time', 352, 172, 46, 'the clock jumped ahead', { clockHour: 4.2, clockMinute: 3.6 }),
      difference('cake-frosting', 112, 340, 50, 'teal frosting on the cake', { cakeFrosting: '#2ea8a0' }),
      difference('missing-mug', 216, 378, 42, 'the red mug is gone', { mugPresent: false }),
      difference('baker-hat', 386, 296, 48, 'the baker lost her hat', { bakerHat: null }),
      difference('cat-coat', 508, 500, 54, 'the shop cat turned grey', { catFur: '#8a93a8', catStripe: '#5d6678' }),
      difference('lamp-shade', 62, 86, 42, 'the left lamp turned red', { lampShade: '#c94f4f' }),
    ],
  },
  {
    id: 'cabin',
    name: 'Pine Hollow Cabin',
    place: 'a cabin at dusk',
    seconds: 190,
    paint: paintCabin,
    defaults: CABIN_DEFAULTS,
    differences: [
      difference('chimney-smoke', 448, 66, 52, 'no smoke from the chimney', { smokePuffs: false }),
      difference('door-colour', 300, 330, 42, 'the door turned blue', { doorColour: '#2e6f8e' }),
      difference('side-window', 397, 344, 52, 'the side window went dark', { sideWindowLit: false }),
      difference('lantern-glow', 471, 465, 44, 'the lantern glows teal', { lanternColour: '#7ee0d2' }),
      difference('missing-owl', 108, 204, 50, 'the owl flew off', { owlPresent: false }),
      difference('sled-colour', 112, 488, 56, 'the sled slats turned blue', { sledColour: '#2e6f8e' }),
      difference('birdhouse', 545, 232, 46, 'a yellow birdhouse', { birdhouseColour: '#e9b44c' }),
      difference('keeper-scarf', 428, 414, 44, 'a teal scarf tonight', { scarfColour: '#2e8b8b' }),
      difference('door-wreath', 300, 402, 38, 'the wreath is missing', { wreathPresent: false }),
      difference('moon-crescent', 522, 66, 44, 'the crescent flipped', { moonBite: -1 }),
    ],
  },
  {
    id: 'greenhouse',
    name: 'Fern & Fig Greenhouse',
    place: 'a greenhouse at midday',
    seconds: 215,
    paint: paintGreenhouse,
    defaults: GREENHOUSE_DEFAULTS,
    differences: [
      difference('sign-word', 300, 45, 52, 'the sign says FERN & PIG', { signWord: 'FERN & PIG' }),
      difference('roof-vent', 470, 60, 52, 'the roof vent is open', { ventOpen: true }),
      difference('butterfly', 196, 196, 48, 'the butterfly left', { butterflyPresent: false }),
      difference('sunflower', 300, 196, 58, 'pink sunflower petals', { sunflowerPetals: '#f28bb4' }),
      difference('watering-can', 453, 428, 50, 'a red watering can', { wateringCan: '#e05656' }),
      difference('gardener-hat', 378, 374, 46, 'the gardener lost her hat', { gardenerHat: null }),
      difference('cat-coat', 226, 392, 50, 'the bench cat turned ginger', { catFur: '#e8913f', catStripe: '#b85f22' }),
      difference('monstera-pot', 540, 512, 52, 'a blue monstera pot', { monsteraPot: '#2e6f8e' }),
      difference('festoon-bulb', 361, 120, 40, 'one bulb turned violet', { bulbFlipAt: 5 }),
      difference('hose-coil', 76, 508, 52, 'the hose turned red', { hoseColour: '#e05656' }),
      difference('big-pumpkin', 290, 484, 52, 'the big pumpkin is gone', { pumpkinPresent: false }),
      difference('robin', 556, 128, 48, 'the robin flew off', { birdPresent: false }),
    ],
  },
  {
    id: 'market',
    name: 'Lantern Row Night Market',
    place: 'a night market',
    seconds: 240,
    paint: paintMarket,
    defaults: MARKET_DEFAULTS,
    differences: [
      difference('sign-word', 322, 145, 54, 'the sign says NOODLE NOON', { signWord: 'NOODLE NOON' }),
      difference('awning-stripes', 372, 216, 46, 'blue awning stripes', { awningStripe: '#2e6f8e' }),
      difference('festoon-bulb', 147, 168, 38, 'one bulb turned violet', { lanternFlipAt: 2 }),
      difference('vendor-cap', 262, 308, 42, 'the vendor lost his cap', { vendorHat: null }),
      difference('cat-coat', 301, 455, 52, 'the market cat turned slate', { catFur: '#4a4a5e', catStripe: '#2e2e3e' }),
      difference('scooter', 530, 492, 54, 'a red scooter tonight', { scooterColour: '#e05656' }),
      difference('price-board', 394, 292, 44, 'the bowl costs 15 now', { priceTag: '15' }),
      difference('banner-flag', 85, 132, 40, 'one banner flag turned white', { bannerFlipAt: 2 }),
      difference('moon-crescent', 64, 56, 44, 'the crescent flipped', { moonBite: -1 }),
      difference('upstairs-window', 525, 126, 50, 'the upstairs window went dark', { upstairsLit: false }),
      difference('guitar', 464, 472, 52, 'a violet guitar', { guitarColour: '#7a4a8c' }),
      difference('fruit-crate', 64, 330, 56, 'apples where oranges were', { fruitColour: '#c22f4e' }),
      difference('pot-steam', 349, 300, 48, 'the pot stopped steaming', { steamPresent: false }),
      difference('customer-scarf', 176, 420, 44, 'a teal scarf tonight', { customerScarf: '#2e8b8b' }),
    ],
  },
];

// The variant object for the right-hand picture: defaults plus every change.
export function rightVariant(set) {
  const variant = { ...set.defaults };
  for (const diff of set.differences) Object.assign(variant, diff.changes);
  return variant;
}
