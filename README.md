# point-click-game-entry

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/gdgeges/point-click-game-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/gdgeges/point-click-game-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Lighthouse Keeper's Last Night** - a complete point-and-click adventure in one stormy night, playable in the browser. Midnight on Gull Rock: the great lamp is dark, Keeper Tomas is missing, and at dawn his brother's ship, the Meridian, makes the harbour straight toward the Teeth. You are Wren, the keeper's apprentice. Talk, search, carry, combine - and relight the lamp before dawn.

Four rooms (the dock, the cottage, the storehouse, the lamp room), 24 hotspots, seven inventory items, a voiced fisherwoman who remembers what you have done, six wrong turns the story refuses with reasons, and one lamp to light. No dependencies, no build step: plain HTML, CSS and JavaScript on a canvas, with synthesized weather audio.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# or open game/index.html in any browser; node main.ts hands the entry to MAKEFUN_OUTPUT_DIR
```

## How it is put together

- `game/` - the game itself: `index.html`, `style.css`, and small classic scripts under `src/` (state, text, story, paint, rooms, audio, ui, engine, shots, selfcheck, main).
- `main.ts` - the hand-in program: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` through the vendored make.fun library. Two runs over the same tree write the same bytes; an entry that breaks a cap is refused with every charge listed.
- `serve.ts` - a pocket static server for local play.
- `screenshots/` - four frames of the game itself, staged by its own `?shot=` code: the dock, the cottage, the lamp room a breath before the match, and the ending.
- `game/index.html?playtest=1` - the game plays itself: six refusals, the whole solution in order, Mara's memory beats, a sweep of every hotspot, and the hint at both ends of the night. Current result: 26/26, in the page title.

## License

MIT - see `LICENSE`.
