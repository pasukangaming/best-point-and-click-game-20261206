# Mira and the Clockwork Crow

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/pasukangaming/best-point-and-click-game-20261206/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/pasukangaming/best-point-and-click-game-20261206/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the make.fun bounty **Make the best point and click game**. It plays offline in a desktop browser from static files only — no network requests, no build step.

## The game

Mira, a young tinkerer, climbs into her late grandfather's attic one dusk to wake his music box. The old chest is locked, the brass lantern is dry, and a clockwork crow on its perch watches everything — and remembers what you did.

- **Painted scene:** a clockmaker's attic drawn entirely in code — round moonlit window, workbench, shelf, hanging lantern, and Mira herself.
- **Hotspots:** brass key, oil can, clockwork crow, brass lantern, old chest, and Mira — each with a glowing ring, a nameplate, and a cursor tooltip that says what will answer back.
- **Dialogue:** the crow's lines change as you progress — it remembers the key, the light, and the open chest.
- **Inventory:** two objects (Brass Key, Oil Can). Click one in your pockets to hold it, then click something in the room to use it on.
- **The puzzle:** find the key, oil the lantern, and only in the lamplight can the key open the chest and wake the music box. A Hint button always points at the next true step.

## How to play

Serve `game/` with any static file server (or `node serve.ts`, then open http://localhost:8080) and click. Keyboard and mouse only; nothing is timed, nothing waits.

## Layout

- `main.ts` — the Node 22 entrypoint: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `game/index.html` — the page; `game/styles.css` — the attic styling.
- `game/src/scene.js` — paints the attic and knows every hotspot.
- `game/src/dialogue.js` — every line, and the crow's memory.
- `game/src/inventory.js` — the pockets strip and its painted icons.
- `game/src/puzzles.js` — the puzzle state machine (key → oil → lantern → chest).
- `game/src/shots.js` — deterministic presets for the screenshots.
- `game/src/main.js` — clicks, hover, cursor, dialogue bar, win banner.
- `vendor/makefun-game.ts` — the kit's library, unchanged.
- `screenshots/` — four real renders of the game's own code.

## License

MIT — see [LICENSE](LICENSE).
