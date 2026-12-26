# Mothglass

A plush fox keeper, a lamp cart and a stained-glass window that flew away. Shoot the moths and they split in two, and each half beats off the beat.

Produced by Jack Orville Rose Jr

- **Play:** open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `MOTH`.
- **Move:** arrow keys, mouse, a finger or a controller. **Fire:** Space, mouse button, A. Touch fires by itself. **Pause:** Esc.
- **Modes:** story, endless, boss rush, score attack, practice, and two players on one screen.

## What is where

- `assets/` the built game. `plates/` the painted 4K scenery with its depth. `tex/`, `models/`, `audio/`, `ui/` everything else it loads.
- `source/` what it is built from: the game (`game/`), the Blender and picture scripts (`art/`), the music, sound and voice makers (`audio/`), the Windows program and installer (`app/`) and the test robots (`test/`).

To rebuild: copy `plates`, `tex`, `models`, `audio` and `ui` into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.
