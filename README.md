# best-spot-the-difference-game-20261215-0400-makefun

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/moraclem/best-spot-the-difference-game-20261215-0400-makefun/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/moraclem/best-spot-the-difference-game-20261215-0400-makefun/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twinlight Atlas — a spot-the-difference hunt across six lantern-lit places.

## Run it

```sh
python3 -m http.server 8080 --directory game
```

---

# Twinlight Atlas

Two pictures, almost twins. Ring every difference in either panel before the
lantern clock runs out.

## How to play

- Six sets — Lantern Harbor, The Night Market, The Glass Greenhouse, The
  Clockwork Library, Alpine Lantern Village, The Sunken Reef — each denser
  than the last, with 10 to 15 differences: colour swaps, missing objects,
  size and pattern changes, mirror flips and small shifts.
- Click a difference in either picture (or move the crosshair with the arrow
  keys and press Enter). Found differences are ringed and numbered on both
  panels; the big counter in the middle says how many are left.
- A wrong click costs 5 seconds and breaks your streak. Streaks raise the
  points per find and the pitch of the chime.
- `H` spends one of three hints per set: a gold ring pulses around the right
  region (never the exact spot), costs 150 points, and recharges for 6s.
- `P` pauses, `R` restarts the set, `M` mutes, `F` toggles fullscreen.
  All sounds are synthesized
  with WebAudio — no audio files, no network requests, no libraries.

## Layout

`game/` is plain static files (`index.html` plus ES modules under
`game/src/`, one job per file: scenes, painters, differences, panel
rendering, HUD, input, audio, screenshot staging). Scenes are procedural and
seeded, so every hunt is reproducible. `main.ts` copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`.

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
