# Domes of Coral

Three snail-shell guns guard a city of seven glass domes on a glowing reef. Trawlers cross the water, turn, and come back lower. Every dome is a life, a helper and one note of the music; when it goes dark you lose all three until you light it again.

Produced by Jack Orville Rose Jr

- **Play:** https://jorj1989f.github.io/JORJ1989F/games/domes-of-coral/ or type `DOMES` in JORJ-DOS.
- **Fire:** J, K, L for the left, center and right gun. A and D lean the lines they fire along. **Mouse:** point and click. **Whale:** Space. **Pause:** Esc. **Controller:** X, Y, B, or the right stick and RT.
- **Touch:** tap the left, center or right third of a phone. On a tablet, tap where you want to shoot.
- **Places:** Kelp Gate, Glass Gardens, Reactor Dome, Trench Wall, Surface Storm, with ten bosses. Then night and storm rounds.
- **Modes:** story, endless, boss rush, score attack, practice, and two players on one screen. Four levels of rough water, 40 lamps to light.

`assets/` is the built game; `plates/`, `tex/`, `models/`, `audio/` and `ui/` are what it loads. `source/` holds the game, the scenery, model and portrait makers, the music, sound and voice makers, the Windows program and installer, and the test robots. To rebuild, copy those folders into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`. `node source/test/sim.mjs all` plays the whole game without a screen.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.
