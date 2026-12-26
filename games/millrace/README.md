# Millrace

Juno the beaver finds the parts, solves the locks, builds the machine and races Barnaby Pike, a stoat who has never built anything in his life. Five workshops, five machines, one valley, one year.

Produced by Jack Orville Rose Jr

**Play:** https://jorj1989f.github.io/JORJ1989F/games/millrace/ or type `MILL` at the DOS prompt.

- Five workshops to explore on foot: an engine hall, a winding house, a sail loft, a boiler house and a hangar, each with five locked doors, twelve parts, hidden bottle tops and clockwork magpies that steal
- Nine kinds of science puzzle: cogs, balance, circuits, magnets, steam pipes, pressure, mirrors, energy and forces. Every one is made fresh and can always be solved
- Five machines to build from four parts each: a petrol kart, an electric racer, a sand yacht, a steam sledge and an aeroplane. The parts change how each one drives
- Five races through one valley: spring mud, a summer dam road, an autumn lake bed, winter ice, and over the peaks at first thaw
- Race any course, two players on one screen, time trials against your own ghost, and a puzzle bench
- Low, Medium, High and 4K picture settings. The 4K setting needs a strong graphics card

| | Move or drive | Look | Use | Jump or boost | Throw | Hint | View | Pause |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Keys | WASD or arrows | Mouse | E | Space | F | H | C | Esc |
| Controller | Left stick, triggers | Right stick | X | A on foot, RB racing | B | Y | Y | Menu |
| Touch | Left thumb | Right thumb | Button | Button | Button | Bell | Button | Button |

In the aeroplane, W and S climb and dive. Options can swap them.

## Rebuild

`source/` holds the game and the tools that made its rooms, valley, machines, puzzles, characters, light, music and sounds. Copy `audio`, `basis`, `flora`, `fonts`, `lv`, `map`, `props`, `sky`, `tex`, `icon.png`, the three pictures ending in `.webp` in `art`, and the `.bin` files into `source/public/` (pictures into `source/public/art/`), then run `npm install` and `npx vite build` in `source/`.

Nothing is loaded from anywhere else. Credits and licences are in `LICENSES.txt`.
