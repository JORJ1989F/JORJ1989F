# Aurora Hauler

Produced by Jack Orville Rose Jr

Nell, a plush snow hare, drives a six-wheeled ice rover across a cracked frozen moon to bring a reactor to her gran's town. Dov the penguin fires ahead and up at the same time. Oona the yak keeps the core lit.

![Title](preview/title.jpg)

- 26 lettered checkpoints in Landing Base, Crater Field, Ice Bridge, Drone Ridge and Polar Dome, with ten kinds of enemy, five great machines and five smaller ones
- Shots fired in mid-air hit twice as hard, and clearing a hole keeps your chain alive
- Crash and the ice shifts, so the road is different when you try again
- Black Ice, a harder run with its own 26 checkpoints, plus Endless and Boss Rush
- Two players on one screen, three rovers, four guns, eight paints, 52 lost mittens, 156 stars and 30 goals
- Easy, normal, hard and brutal, with help settings
- Keys, controller and touch. Keys and controller buttons can be changed

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Slower, faster | A and D, or arrows | Stick or D-pad | Left thumb |
| Jump (hold for higher) | Space | A | Big button |
| Fire ahead and up | J | X or RT | Small button |
| Duck, or drop fast | S | Down | Thumb down |
| Pause | Esc | Menu | Pause button |

Player two uses the arrows, Up to jump and / to fire, or a controller.

## What is where

`index.html`, `assets/`, `audio/`, `fonts/`, `mdl/`, `plush/`, `tex/` and `ui/` are the finished game. `source/` is the code, the model and sound workshops, the robot tests and the Windows shell. To rebuild, copy `audio/`, `fonts/`, `mdl/`, `plush/`, `tex/`, `ui/`, `icon.png` and `LICENSES.txt` into `source/public/`, then run `npm install` and `npx vite build` in `source/`. `node tools/bot.mjs haul normal 3` lets a robot drive every checkpoint. The surface workshop, `tools/tex.py`, reads photographs from other games in this library.

Credits are in `LICENSES.txt`.
