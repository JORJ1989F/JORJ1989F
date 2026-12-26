# Heron Knights

Produced by Jack Orville Rose Jr

Sir Corin Ashe, a plush red squirrel, promised his sister he'd be home for supper. The storm riders have shut the sky roads, so he saddles a giant heron and opens them again.

![Title](preview/title.jpg)

- Meet a rider with your lance higher than theirs and you win. Slow, heavy flaps on the beat climb best
- Each flap looses quills that knock riders lower. Catch the ones you beat before they land
- Basalt Perch, Steam Vents, Broken Arch, Lava Sea and Crown Rock, each a ring you can fly all the way around
- 40 waves, ten kinds of foe, ten bosses, then faster night and storm laps
- Endless, Boss Rush and Score Attack, two players on one screen, five herons, four lances and 41 goals
- Easy, normal, hard and brutal, with help settings

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Move | A and D, or arrows | Stick or D-pad | Left thumb |
| Flap | Space | A | Big button |
| Duck, or fold and dive | S | Down | Small button |
| Pause | Esc | Menu | |

Player two joins with 2, or A on a second controller, and uses the arrows with Up to flap.

## What is where

`index.html`, `assets/`, `fonts/`, `tex/` and `toys/` are the finished game. `source/` is the code, the toy workshop, the robot tests and the Windows shell. To rebuild, copy `fonts/`, `tex/`, `toys/`, `icon.png` and `LICENSES.txt` into `source/public/`, then run `npm install` and `npx vite build` in `source/`. `node tools/bots.mjs quest normal 1 3` lets a robot fly the whole quest. To sculpt the toys again, compile `tools/sculpt/sdf.c` as its first lines need (`gcc -O3 -ffast-math -shared -fPIC -o sdf.so sdf.c -lm`) and run `python3 cast.py ../../public/toys`.

Credits are in `LICENSES.txt`.
