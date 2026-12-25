# Bronze Hill Clans

Produced by Jack Orville Rose Jr

Four plush hill clans bounce a molten cannonball off bronze shields in a volcano. Keep your hearth lit, knock out theirs, and remember who broke your wall. For one to four players.

**Play:** https://jorj1989f.github.io/JORJ1989F/games/bronze-hill-clans/

- **25 events** in five places: Ash Court, River Fort, Cliff Hold, Forest Keep and Crater Rim
- **Ways to play:** quick match to five crowns, the Forge Road story, Five Hills Cup, Speed Ladder, any single event, teams and custom rules
- **Controls:** mouse, four key sets, controllers and touch, all at once if you like

| | Slide | Catch, then let go to throw | Clan call |
| --- | --- | --- | --- |
| Mouse and arrows | move, or arrow keys | click or Space | right click or Shift |
| Controller | left stick | A | X |
| Touch | drag | tap | tap your shield |

## What is where

There is no build step. The files here are the game.

- `src/data.js` holds every number, event and line of text
- `src/sim.js` is the rules, with no drawing in it, and `src/ai.js` is the computer players
- `src/world.js` and `src/detail.js` build the five places, `src/plush.js` is the fur
- `tools/plush.py`, `tools/music.py` and `tools/sfx.py` made the animals, the score and the sounds
- `tools/selfplay.mjs` has the computer play itself to find broken rules, and `tools/levels.mjs` checks that harder rivals really win more
- `tools/app/` is the Windows shell. `node tools/build-windows.mjs` packs it

Try it on your own computer with `python -m http.server` in this folder.

Credits and licences are in [LICENSES.txt](LICENSES.txt).
