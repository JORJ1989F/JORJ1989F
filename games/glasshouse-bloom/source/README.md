# Glasshouse Bloom: source

Produced by Jack Orville Rose Jr

The finished game is one folder up. This folder holds everything needed to change and rebuild it.

| Folder | What is in it |
| --- | --- |
| `src/data` | Every tuning number, the waves, the 100 seed trays, the story and the ribbons |
| `src/sim` | The rules of the game, separate from the drawing, with a test player |
| `src/view` | The three.js picture: places, plants, water, light |
| `src/audio`, `src/ui`, `src/app` | Sound mixing, menus, saves and input |
| `electron` | The Windows app and its installer |
| `art` | Blender scripts that make the models, the 4K places and the story pictures |
| `sound` | Python scripts that make the music and the sounds |
| `tools` | Tests and packaging |

## Build

Copy the game's `audio`, `env`, `models`, `pic`, `plates`, `tex` and `licenses` folders, `icon.png` and `LICENSES.txt` into `source/public/`, then:

    npm install
    npx vite            # try it
    npx vite build      # the web version, in dist/
    node tools/pack.mjs win32 45.8.2    # the Windows app, in out/

## Test

    node tools/sim.mjs      # whole seasons on each difficulty
    node tools/trays.mjs    # all 100 seed trays
    node tools/pause2.mjs   # the pause menu, every button (needs `npx vite` running)
    node tools/modes.mjs    # boss rush, score attack, daily, two players, saves

The scripts in `art` and `sound` use fixed folders at the top of each file. Change those first.

Third-party files and their licences are listed in `../LICENSES.txt`.
