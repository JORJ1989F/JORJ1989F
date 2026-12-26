# Seedship Meridian

A plush capybara flies a landing craft around an ark the shape of a seed cabinet. Keep the hazards off it, then land, lower the basket on its cable, and bring strange plush animals home two by two before a red sun arrives.

Produced by Jack Orville Rose Jr

- **Play:** open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `SEED`.
- **Fly:** arrow keys, mouse, a finger or a controller. **Fire:** Space, left button, A. Touch fires by itself. **Lower the basket:** hold K, the right button, X, or the basket button with your second thumb. **Slow aim:** Shift. **Full Bloom** (Ice Sea on): E, middle button, Y. **Pause:** Esc.
- **Rescue:** the first animal waits in the seat while its mate calls. Follow the green thread and catch the second one. Bring a different kind and the first hops out.
- **Modes:** story, endless, boss rush, score attack, long pasture (landings only), practice, and two players on one screen.

`assets/` is the built game; `sky/`, `tex/`, `models/`, `audio/` and `ui/` are what it loads. `source/` holds the game, the planet, animal, icon, music, sound and voice makers, the Windows program and installer, and the test robots. To rebuild, copy those five folders into `source/game/public/`, then run `npm install` and `npx vite build` in `source/game`.

Nothing is loaded from anywhere else. Credits and licenses are in `LICENSES.txt`.
