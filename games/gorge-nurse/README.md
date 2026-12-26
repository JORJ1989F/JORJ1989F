# Gorge Nurse

Produced by Jack Orville Rose Jr

**Early build, not a finished game.** Amara Okole, a plush bushbaby river nurse, swings, swims and dodges across a flooded gorge with medicine for a cut-off village.

- Five places, each with its own rule: swing, mind your breath, jump low stones and duck high ones, ride warm air, wait for the tide
- 25 levels, 5 giant patients to treat, 5 hidden bonus levels, and a faster Storm Loop at night
- 90 medicine bottles, 8 lost things, no-hit badges, best times and your own ghost
- Easy, normal, hard and brutal, with help settings
- Keys, controller and touch

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Move, swim, climb | Arrows or WASD | Stick or D-pad | Left thumb |
| Jump, let go (hold for higher) | Space | A | Big button |
| Knife | J | X | Small button |
| Duck, slide | Down or S | Down | Thumb down |
| Pause | Esc | Menu | Pause button |

## The cast

22 plush animals, all sewn for this game: Amara the bushbaby, Pim the weaver bird, Bosco Tusk the umbrella-selling warthog, Nana and Kofi from the village, twelve creatures of the gorge and five giant patients.

## Still to do

- Story scenes. For now the story is told in short lines
- Play all of it by hand on a real graphics card, at 1080p and 4K
- Key remapping screen, mods folder and the Windows app

## What is where

`index.html`, `app/`, `assets/`, `basis/` and `fonts/` are the game. `source/` is the code and its robots. To rebuild, copy `assets/`, `basis/`, `fonts/` and `icon.png` into `source/public/`, then run `npm install` and `npx vite build` in `source/`. `node tools/solve.mjs all` lets a robot find its way through every level, and `python3 tools/every.py` plays those runs in the real build.

Credits are in `LICENSES.txt`.
