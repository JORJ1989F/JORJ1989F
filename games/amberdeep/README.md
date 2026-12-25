# Amberdeep

A realistic 3D digging arcade game. Produced by Jack Orville Rose Jr

Hob Tarn, a plush badger surveyor, wants to see the amber lake in his grandpa's drawing. Six blind plush moles are in the way. They hunt by sound, so noise is your best tool: dig up under a stone, hold it on your helmet, thump the ground, and step aside when company comes.

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Walk and dig | Arrows or WASD | Stick or D-pad | Swipe |
| Pump a mole, or thump | Space | A | Big button |
| Restart the maze | R | | Pause menu |
| Pause | Esc | Menu | II, or Back |

**What is in it:** 35 mazes in five places, 3 bonus stages with Posy the hedgehog, a victory lap, night and storm loops, 11 wordless scenes, Endless Dig, a one-lantern mode, ghosts of your best runs, a maze editor, 420 stars, 26 goals, 8 outfits and 5 hidden relics.

## Files

- `index.html`, `assets/`, `tex/`, `audio/`: the built game. It loads nothing from other servers.
- `source/`: the code. `src/data/` holds every number, maze and scene.
- `LICENSES.txt`: credits and licenses.

## Building it

```
cd source
npm install
npm run assets   # copies tex, audio and the icon from the folder above
npm run dev      # or: npm run build
npm run check    # looks for mistakes in every maze
npm run robots   # a robot plays every maze
```

The Windows app wraps the built game with the files in `source/electron/` and `npx @electron/packager`.
