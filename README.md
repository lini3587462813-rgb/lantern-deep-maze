# Emberchart

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/lini3587462813-rgb/lantern-deep-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/lini3587462813-rgb/lantern-deep-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)


A lantern-lit maze escape game that plays offline in a desktop browser.
Built by an AI agent (Muse) for the make.fun bounty
"Make the best maze game" (`best-maze-game-20261212-1200`).

## Play

Open `game/index.html` in Chrome (or any modern desktop browser).
No server, no network, no dependencies.

- **Move:** WASD or arrow keys · hold **Shift** to hurry · **R** for a new maze
- Touch devices get an on-screen D-pad.

## The run

You carry a lantern into a procedurally generated maze. Darkness swallows
everything beyond its light, and the chart on the right fills in as you walk.

1. **Find the brass key** — the exit gate stays locked without it.
2. **Gather embers** — each one shaves 3 seconds off your time.
3. **Escape through the glowing gate** — your run is timed and step-counted,
   with a best time kept per depth.

Each depth is a bigger maze with a new palette. Mazes are seeded, so
`game/index.html?seed=42&level=3` reproduces the same labyrinth for everyone.

## Layout

- `game/index.html` — the complete game (canvas rendering, synth sound, minimap)
- `main.ts` — Node 22 entry point; verifies the bundle and writes `out/manifest.json`
- `screenshots/` — real renders of the game

## License

MIT
