# Sunless Atlas source

Produced by Jack Orville Rose Jr

- `src/data/` holds the 36 charts, the story and the tuning numbers. `src/core/` is the rules with no graphics. `src/render/`, `src/audio/`, `src/ui/` and `src/app/` are what you see, hear and press.
- To build: put `audio`, `cave`, `fonts`, `mdl`, `plush`, `tex`, `voice` and `icon.png` from the folder above into `source/public/`, run `npm install`, then `npx vite build`.
- `tools/bake.sh` carves and lights the caves again after a chart changes. It needs gcc.
- `node tools/check.mjs 7` proves chart 7 can be finished. `node tools/chain.mjs` proves every knot leads out. `node tools/bot.mjs` plays the whole game by itself.
- `node tools/pack-win.mjs` makes the offline Windows zip from `electron/`.
