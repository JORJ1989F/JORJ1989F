# Foundry Nine

Produced by Jack Orville Rose Jr

Type FOUNDRY in JORJ-DOS to start it.

Mina Dask, a plush red panda and the last engineer, only wants to go home for supper. The foundry that shut nine years ago has other plans.

![Mina on the loading floor with the inspection sphere behind her](assets/ui/cover.jpg)

- 5 places, 55 rooms a shift, each room made from a seed, with 10 machines, 5 mini bosses and 5 bosses
- After the bell, an overtime pot grows while an unstoppable sphere rolls in. You keep it only if you make it out of a door
- Story, Overtime (endless), Boss Rush and Rush Order (score attack), for one player or two on the same screen
- 4 difficulties, 66 goals, 15 vests, 3 save cards
- Works offline once loaded. Nothing comes from another site

## Controls

| | Keys and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Walk | WASD or arrows | Left stick or D-pad | Left thumb |
| Fire | J or left click | A | Fire |
| Dodge roll | Space, K or right click | B | Dodge |
| Map and bag | Tab | View | Map |
| Pause | Esc | Menu | Pause |

Second player: arrow keys, full stop to fire and slash to roll, or a controller. Everything can be changed in Settings.

## What is where

- `index.html`, `js/` and `assets/` are the finished game
- `source/src/data/` holds every number, room list and line of text
- `source/src/game/` holds the rules, with no graphics, so they can be tested alone
- `source/tools/` made the textures, music and sounds
- `source/windows-app/` holds the Windows app files

To build it: in `source/`, run `npm install`, `node get-assets.mjs`, then `npx vite build`. To let robots play whole shifts: `node tests/bots.mjs`.

Credits and licences are in `CREDITS.txt`.
