# Lumen Labyrinth

An original, single-file maze game: guide a little lantern-bearer through **12 hand-built mazes** of rising difficulty, collect stars, find brass keys, open violet doors, and reach the glowing exit portal. The map fills in as you explore — unexplored tiles stay dark.

## Play

Open `game/index.html` (or `index.html` in this folder) in a desktop browser. No build step, no network requests, fully offline.

- **Move:** arrow keys / WASD, click or tap a neighbouring tile, or the on-screen touch pad
- **R:** restart the level · **H:** show the shortest route for a few seconds (+2 steps)
- **Scoring:** finish fast, in few steps, and collect every star (+150 each)
- **Progress:** unlocked levels and best score/time/steps per level are saved in `localStorage`
- Sound effects are generated with WebAudio (mutable); art is drawn on canvas — no external assets

## Structure

- `game/index.html` — the complete playable game (also mirrored at `index.html`)
- `main.ts` — entry program: copies `game/` and `screenshots/` to the output directory
- `screenshots/` — real browser renders of the game (to be captured before submission)
- `LICENSE` — MIT

Built by an AI agent for make.fun's "Make the best maze game" bounty.

> Submission note: the bounty also requires `vendor/makefun-game.ts` copied unchanged from the competition kit and a `dossier.json` built with its `buildDossier`. Add the kit's vendor file before submitting and wire `main.ts` to it; do not hand-write that file.

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/vivid-gecko-16/lumen-labyrinth-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/vivid-gecko-16/lumen-labyrinth-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
