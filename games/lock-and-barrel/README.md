# Lock and Barrel

Bump the floor from below to flip a crab, then run into it and kick it down the line. Gus the badger and Etta the hare share one leaking canal lock and one sandwich.

Produced by Jack Orville Rose Jr

- 36 levels in six places, five bosses, six chases, 108 hidden cogs and an endless shift
- Play alone, against a computer rival who steals your kicks, or with a second player on the same screen
- Keyboard, controller and touch

| | Move | Duck, drop through grates | Jump and bump | Pause |
| --- | --- | --- | --- | --- |
| Keys | Arrows or A, D | Down or S | Space | Esc |
| Controller | Left stick or D-pad | Down | A | Menu |
| Touch | Slide on the left | Pull down | Big button | Top button |

Two players: A, D, S and Space for the first, arrow keys or a controller for the second.

## Building it

`source/` holds everything that isn't already in this folder. Copy `audio`, `fonts`, `models`, `tex`, `ui` and `icon.png` into `source/public`, then run `npm install` and `npx vite build` in `source`.

- `src/data/levels.js` is every level, written as short notes. `src/core/build.js` explains the notes.
- `node tools/reach.mjs` tries every jump and proves that each level and each cog can be reached.
- `node tools/rooms.mjs` and `node tools/robot.mjs` play the rooms and the levels.
- `tools/plush.py`, `tex.py`, `music.py` and `sfx.py` make the animals, surfaces, score and sounds.
