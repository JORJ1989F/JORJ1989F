# Goose Gate

Gerald and Maud, two plush geese, race back and forth over ten lanes of traffic to a farm market. The slower goose carries the shopping.

Produced by Jack Orville Rose Jr

**Play:** https://jorj1989f.github.io/JORJ1989F/games/goose-gate/ or type `GOOSE` at the DOS prompt.

- 35 stages in five places, five finales, five bonus rounds, a wordless story and an ending, then the same road 6% faster each round
- Near misses fill your nerve. When it is full, the vehicle that would have hit you stops, the road turns gold, and you chase the traffic
- Two geese on one screen, an endless crossing on one life, a new road every day, a lane maker, ghosts, 65 goals and 13 things to wear
- Easy, Normal, Hard, and Brutal, where the traffic behaves differently

| | Hop | Straight on | Again | Pause |
| --- | --- | --- | --- | --- |
| Keys | Arrows or WASD | Space | R | Esc |
| Two players | WASD and arrows | F and right Shift | R | Esc |
| Controller | D-pad or left stick | A | Y | Menu |
| Touch | Swipe | Tap | | Corner button |

## Rebuild

`source/` holds the game, the model, music and sound makers, the Windows app and the test robots. Copy `audio`, `fonts`, `models`, `sky`, `tex`, `ui`, `icon.png` and `LICENSES.txt` into `source/public/`, then run `npm install` and `npx vite build` in `source/`. `node tools/robots.mjs` plays every stage without a screen.

Nothing is loaded from anywhere else. Credits and licences are in `LICENSES.txt`.
