[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/moraclem/best-spot-the-difference-game-20261215-0400-makefun/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/moraclem/best-spot-the-difference-game-20261215-0400-makefun/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Peeks — Spot the Difference

Five illustrated hunts. Two near-identical pictures sit side by side; a
handful of sneaky changes hide between them — a sign repainted, a window
gone dark, a cat in a new coat, a clock that jumped. Ring every difference
before the clock drains.

## How to play

- **Click** (either picture) where you spot a difference. A numbered ring
  marks the find on both pictures and the big counter drops.
- **Hold the mouse** to raise the **magnifier**: both pictures zoom the same
  spot at ×2.2 in sync, so you can compare a suspect detail pixel for pixel.
  Release to put it away — inspecting never counts as a guess.
- **Wrong clicks cost 5 seconds** and break your streak. Consecutive finds
  build a streak that multiplies each find's points, and the chime climbs
  the scale as it grows.
- **HINT** pulses a ring around one hiding difference (3 per set, −150
  points each). The timer bar drains across the top and turns red under
  30 seconds.
- Clear a set for a time bonus and a 1–3 star rating, then move on to the
  next, denser scene.

## The sets

| Set | Scene | Differences | Clock |
| --- | --- | --- | --- |
| 1 | Harbor Dawn | 8 | 2:50 |
| 2 | Market Morning | 10 | 3:10 |
| 3 | Garden Tea Party | 12 | 3:35 |
| 4 | Night Station | 14 | 3:50 |
| 5 | Observatory Hill | 16 | 4:10 |

## Controls

- Mouse: click to mark, hold for the magnifier
- Arrow keys / WASD: move the keyboard crosshair (mirrored on both pictures)
- Enter: mark at the crosshair · Space (hold): magnifier at the crosshair
- H: hint · P: pause · R: restart set · Esc: set select

## Running it

Serve `game/` with any static file server and open `index.html` — no build
step, no network, no assets. Every scene is drawn in code on canvas and
every sound is synthesized with WebAudio.

Source layout: one file per scene (`game/src/scene-*.js`), shared drawing
primitives in `shapes.js`, set definitions in `sets.js`, and single-job
modules for the HUD, magnifier, input, and audio, tied together by
`game.js`.

Tip: the magnifier is the fastest way to confirm a suspect — hold, compare,
release, then click. Guessing blind costs more time than looking closely.

MIT licensed.
