# Kitefur

A trilogy of 3D glide-and-tumble adventures. You are Sorrel Kitefur, a small furry glider with a chime on his tail, and every map wakes up as you play it.

Produced by Jack Orville Rose Jr

- **The Sleeping Sun:** night turns to morning as you open the sun-lamps. Nightcap Harbour, Thousand Blossom Steps, Ember Hollow.
- **The Bell Tide:** the sea drops with every bell you ring. Saltmarket, Coral Nave, Moonpool Stairs.
- **The Long Winter:** the snow melts as you let down the great springs. Pinefall Halt, Glasshouse Fell, Clockhouse Peak.

Nine maps, three bosses, 1,048 sunseeds and 27 hidden kite patches, which unlock new kites.

## Play

Open `index.html` from a web server (GitHub Pages does this). In JORJ-DOS, type `KITEFUR`.

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Move | WASD or arrows | left stick | drag the left side |
| Look | mouse | right stick | drag the right side |
| Jump, flutter, hold to glide | Space | A | Jump |
| Chime | left click or E | X | Chime |
| Tumble | Shift or right click | B | Roll |
| Pause | Esc or P | Start | II |

**Picture:** Settings has four levels, up to 4K Ultra (3840 x 2160). The game picks one for your graphics card, and lowers the resolution by itself if it runs slowly. You can turn that off.

## Files

`index.html`, `game.js`, `style.css` and `font/` are the whole game. Every surface, model, plant, sky, sound and tune is made by the code when the game starts, so nothing else is loaded from anywhere. `source/` holds the code: run `npm install`, then `sh build.sh`, and the game appears in `source/out/`. `node test/bot.mjs` plays all nine maps from start to gate.

Credits and licenses are in `LICENSES.txt`.
