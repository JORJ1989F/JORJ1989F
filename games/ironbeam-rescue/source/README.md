# Ironbeam Rescue: source

Produced by Jack Orville Rose Jr

The folder above this one is the finished browser game. This folder is what it is built from.

```bash
npm install
npm run assets   # copies the sounds, models, fonts and textures from the folder above into public/
npm run dev      # play it while you change it
npm run build    # writes the finished game to dist/
npm run robot    # a robot player beats all 30 levels
```

**Windows app:** after `npm run build`, copy `dist` to `app/web`, then run
`npx @electron/packager app IronbeamRescue --platform=win32 --arch=x64 --electron-version=45.8.2 --icon=app/icon.ico`

- `src/data/` holds every level and number. `src/core/` is the game rules, with no drawing. `src/game/` draws and plays sound.
- `tools/plush.py`, `tools/tex.py` and `tools/music.py` made the animals, surfaces and music. `tools/motion.mjs` needs character exports from the ara3d package, which are not included. Its result is already in `data/motion.json`.
