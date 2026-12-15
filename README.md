# 🔍 Spot the Difference

A complete spot-the-difference game in static files — no build step, no
network requests, no external images. Open `game/index.html` in a desktop
browser (or serve `game/` with any static server) and play.

![Level 1 — Sunny Park](screenshots/1-park.jpg)

## How to play

- Two near-identical pictures sit side by side; each level hides **9 differences**.
- Click a difference on **either** picture to mark it with a green ring and ✓.
- The HUD shows remaining/found count, score, timer, mistakes and a progress bar.
- Faster finds earn speed bonus points; wrong clicks shake the board and cost 50.
- Stuck? **Hint** pulses a dashed ring around an unfound difference (−30).
- Keyboard: `H` hint · `R` restart · `N` next level.

## Levels

1. **Sunny Park** — sun, cloud, bird, apples, fence, book, balloon, dog…
2. **Beach Day** — gull, sailboat, lighthouse, palm, umbrella, crab, starfish…
3. **Cozy Night City** — star, moon, clock tower, café, lamp, taxi, cat…

![Level 2 — Beach Day](screenshots/2-beach.jpg)
![Level 3 — Cozy Night City](screenshots/3-city.jpg)

## Structure

- `game/index.html` — page and HUD
- `game/src/style.css` — layout and polish
- `game/src/scenes.js` — procedural Canvas scenes and difference definitions
- `game/src/game.js` — state, input, scoring, hints, sound (WebAudio, synthesized)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`

## License

MIT — see [LICENSE](LICENSE).

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hjs2273303973-hue/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hjs2273303973-hue/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built for the [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
