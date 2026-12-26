# Soufflé Tower

A plush red panda stands under a clock tower with a stack of dishes. A furious plush bull throws flaming soufflés off it. Slide left and right and catch them all.

Produced by Jack Orville Rose Jr

- **Play:** open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `SOUFFLE`.
- **Slide:** mouse, arrow keys, A and D, a controller, or a finger. **Creep:** hold Shift or a trigger. **Pause:** Esc.
- **The Climb:** five places, twenty-five orders and one hat. **The Long Shift:** endless, each time round faster, at night and then in a storm. **Kitchen Cup:** 24 quick events for one to four players, with computer cooks for the empty seats. **Practice:** any place at any of the eight speeds.

`assets/` is the built game; `plates/`, `models/`, `audio/` and `ui/` are what it loads. `source/` holds the game, the Blender scenes, the plush sculpting, the music, sound and voice makers, the Windows program and installer, and the test robots. To rebuild, copy those four folders into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.
