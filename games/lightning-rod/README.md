# Lightning Rod

A plush otter hangs a lightning rod under a small airship. The rod leans the way she flies and holds that lean, so flying is aiming. Knock out rogue weather towers with long slanted bolts.

Produced by Jack Orville Rose Jr

- **Play:** open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `ROD`.
- **Fly:** arrow keys, mouse, a finger or a controller. **Fire:** Space, mouse button, A. Touch fires by itself. **Slow aim:** Shift. **Thunderclap:** E, right click, X, or a second finger. **Pause:** Esc.
- **Modes:** story, endless, boss rush, score attack, practice, and two players on one screen.

`assets/` is the built game; `sky/`, `tex/`, `models/`, `audio/` and `ui/` are what it loads. `source/` holds the game, the sky, portrait, music, sound and voice makers, the Windows program and installer, and the test robots. To rebuild, copy those folders into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.
