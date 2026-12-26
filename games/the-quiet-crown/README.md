# The Quiet Crown

Produced by Jack Orville Rose Jr

Isolde is a deaf plush hare who delivers the post. She can hold one thing at a time, and she feels footsteps through the ground. A parcel splits open, and there is a stolen crown inside.

**Status: early build.** The story can be played from start to end. See "Still to do".

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Walk | WASD or arrows | Left stick or D-pad | Left thumb |
| Pick up, put down, talk | J or left click | A | Big button |
| Staff | K or right click | X | Staff |
| Roll | Space | B | Roll |
| Guard | L or Shift | LB | Guard |
| Tools | Q and E | LT and RT | Two buttons |
| Feel the ground | F, or stand still | Y | Feel |
| Lock on | R | Right stick press | |
| Map, journal, pause | M, N, Esc | View, Menu | II |

**In it:** 56 rooms in seven places, 5 tools, 15 kinds of enemy, 6 bosses, 24 letters, 24 heart pieces, 12 curios, 4 difficulties, a mirrored second quest, Scattered Post, Boss Rush and 2 endings.

## Still to do

- The offline Windows app and installer
- Composed music (the sound is generated wind, hum and effects)
- Full key remapping, a voice slider and a mods folder
- A picture pass at 4K, and a speed check on real graphics cards
- Play tests with real people

## Building

`source/` holds the code. Copy `assets/`, `basis/`, `fonts/` and `icon.png` into `source/public/`, then run `npm install` and `npx vite build` there. `node tools/check.mjs` looks for mistakes in every room, and `node tools/robots.mjs` makes a robot play the story.
