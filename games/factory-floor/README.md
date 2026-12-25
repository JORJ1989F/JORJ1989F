# Factory Floor Simulator

Watch 27 things being made from start to finish in realistic 3D, or take the controls and make them yourself.

Produced by Jack Orville Rose Jr

**Play:** https://jorj1989f.github.io/JORJ1989F/games/factory-floor/ or type `FACTORY` at the DOS prompt.

- 27 products with ten steps each, 270 steps in all
- Watch mode is on by default: the machines run themselves and a caption explains each step
- "Play it myself" hands over the controls and scores each step
- Renders at up to 4K. The resolution button at the top steps it down if it stutters

**Building a home:** granite slabs, lumber, bricks, steel, nails and staples, nuts and bolts, electrical cable, baseboard heaters, ceramic tile, laminate countertops, breaker panels, roof shingles, concrete pipe

**Everyday things:** dinner fork, prosthetic leg, peanut butter, bacon, giant-screen projector, forged axe, table knife, escalator, optical fiber, airplane wing, thermometer, rescue cutter, vinyl record, airship

In watch mode, Space pauses and Left and Right change step. When playing, each step shows its own controls, for mouse, keyboard or touch.

## Files

There is nothing to build: the browser runs these files as they are.

- `js/main.js` runs the game, `js/auto.js` works the machines in watch mode and `js/catalog.js` lists the products
- `js/engine.js` draws the picture, `js/mech.js` and `js/mech2.js` are the controls, and the `props` files are the machine parts
- The steps are in `stations.js` and `fork.js` (the fork), `lines` and `more` (everyday things) and `home1.js` to `home5.js` (building a home)

Some dial readings, such as press forces and roller speeds, are estimates.

Credits and licences are in LICENSES.txt.
