# Crumpet Squadron

Produced by Jack Orville Rose Jr

A wolf called a war because somebody said his strudel was dry. A bear, a dog, an owl and a hedgehog have been asked to sort it out. Everyone is stuffed.

![Title](art/hero.jpg)

A side-on flying game in 3D, up to 4K. It plays the way the comic DOS biplane games of 1994 did: pick a pilot at the barracks, pick a rival off the pinboard, read your orders, fly over, make a mess, turn round and land at home. The setting, the cast, the art, the words and the music are all new.

- 96 missions over 12 countries: meadows, trenches, tulip fens, a volcano, a canyon, icebergs, a city of factories and an archipelago above the clouds
- 12 plush rivals, each with their own plane and their own dirty trick
- 64 kinds of order. Pop, bomb, race, photograph, escort, rescue, put out fires, deliver post, custard a statue, sink a carrier, stop a land battleship, bring down a flying fortress
- 10 planes to buy, paint and improve, 24 medals, and endless Orders of the Day
- Chain reactions. Barrels, ammunition and gasholders set each other off
- A war that carries on without you: friendly wingmen, distant dogfights, shellfire, traffic, crowds, herds, whales and one very cross goose
- Old rules, for people who want one plane and no second chances
- Press V to see it the way 1994 would have drawn it

| | Keys | Controller |
| --- | --- | --- |
| Climb, dive | Up and Down, or W and S | D-pad |
| Faster, or turn round | Left and Right, or A and D | D-pad |
| Steer straight to a direction | Mouse, if picked in Options | Left stick |
| Guns | Space | A or right trigger |
| Bomb | Enter or B | X |
| Slow down | Shift | Left trigger |
| 1994 look | V | Y |
| Pause | Esc or P | Menu |

On a touch screen there is a stick on the left and two buttons on the right.

## What is where

There is nothing to build. `index.html` loads the plain JavaScript in `js/`. `js/sim.js` is the rules and has no drawing in it, so a robot can play it: `node tools/robots.mjs all 1 3` flies every mission three times on Normal. `js/gfx/` is the picture. The toys in `models/` come from `tools/sculpt.py` (compile `tools/sdf.c` first, as its second line says), and the cloud and smoke sheets come from `tools/puffs.c`.

Credits are in `LICENSES.txt`.
