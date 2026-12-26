# Shardfolk

Three original 3D games in one, running in the browser at up to 4K.

Produced by Jack Orville Rose Jr

![Shardfolk](art/hero.jpg)

| Game | What it is |
| --- | --- |
| **Splitrock** | A platform fighter for one to four players. Hits chip the shell off you: less shell makes you quicker, and it makes you fly farther. |
| **Rattlecart** | A kart racer on stone wheels. Drift, ramps, items, eight carts, split screen for two. |
| **Lodeway** | A magnetic racer. The road has two sides, and you can flip between them whenever you like. |

- **18 maps:** six arenas, six circuits and six magnetic tracks
- **The Eight:** creatures of tiger's-eye, amethyst, selenite, magnetite, pyrite, opal, obsidian and malachite
- **The Hundred:** one hundred named robots in ten build families. Battle them, race them, or play as any of them
- **Modes:** Battle, The Climb, Single race, Cup, Time trial with a ghost, and The Hundred
- Keyboard, controllers and touch

## Controls

| | Splitrock | Rattlecart and Lodeway |
| --- | --- | --- |
| A D W S | Move, aim up, drop down | Steer, go, brake |
| Space | Jump | Hop and drift |
| J | Attack, hold to charge | Use an item |
| K | Special | Flip sides (Lodeway) |
| L | Brace, add J to throw | Drift |
| I | Shine, when the bar is full | |
| Q | | Look back |
| Esc | Pause | Pause |

A second player uses the arrow keys with comma, full stop, slash and right Shift. Controllers work too, up to four in Splitrock.

## Running it

Any web server will do. From this folder:

    python -m http.server

Then open http://localhost:8000. Opening index.html directly won't work, because browsers block that. It needs a browser with WebGL 2. Settings has the picture size: Automatic, 720p, 1080p, 1440p or 4K.

## What is where

- `js/engine.js` drawing, post-processing and resolution
- `js/geo.js` the sculpting tools: solids carved into meshes
- `js/place.js` skies, ground, water, plants and weather
- `js/arenas.js`, `js/tracks.js` the 18 maps
- `js/folk.js`, `js/robots.js` the Eight and the Hundred
- `js/fight.js`, `js/race.js` the rules
- `js/audio.js` the music and sounds
- `js/main.js` menus and modes

Credits are in [LICENSES.txt](LICENSES.txt).
