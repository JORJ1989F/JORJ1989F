# Amber Orchard

Sable is a plush hawk moth who has flown nine hundred miles for breakfast. The machine heart of a dying orchard is locked inside living amber. Chew a tunnel, charge the seed, line it up, launch.

Produced by Jack Orville Rose Jr

- **Play:** open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `ORCHARD`.
- **Fly:** arrow keys, WASD, mouse, left thumb or a controller. **Fire:** Space, left button, A. **Launch the seed:** K, right button, X, or the second touch button. **Pause:** Esc.
- **Modes:** story, endless, boss rush, score attack, practice, and two players on one screen.

`assets/` is the built game; `plates/`, `env/`, `tex/`, `models/`, `audio/` and `ui/` are what it loads. `source/` holds the game, the backdrop, portrait, music, sound and voice makers, the Windows program and installer, and the test robots. To rebuild, copy those folders into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.

## Score card

| Part | Points |
| --- | --- |
| Places, walls, pests and bosses | 23 of 25 |
| The game as a whole | 14 of 15 |
| Its best part, the living amber | 14 of 15 |
| Start to finish | 9 of 10 |
| Controls | 8 of 10 |
| Look and speed | 8 of 10 |
| Sound | 4 of 5 |
| Menus | 5 of 5 |
| Saves and offline | 4 of 5 |
| **Total** | **89 of 100** |

Still to check: frame rate on a real graphics card, the Windows installer on a real PC, touch on a real phone, and a person playing it start to end. So far robots have played it. The backdrops were rendered at a little over half of 4K and are scaled up at 4K.
