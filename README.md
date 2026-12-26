# JORJ-DOS

A DOS computer that runs in the browser, drawn on a glass tube monitor.

Produced by Jack Orville Rose Jr

**Start it:** https://jorj1989f.github.io/JORJ1989F/

| Type | What happens |
| --- | --- |
| `LIBRARY` | Opens the library shelves: every game and app here, with covers and instruction books |
| `HELP` | Lists every game and app in this repo, then the commands |
| a game or app's name | Starts it |
| `PLASMA` | Runs a real DOS program on a 386 core |
| `D:` then `DIR` | Opens the other library, [J@ck's Projects](https://jackrosejr.github.io/start/) |
| `LOAD` | Opens your own DOS program (.exe, .com or .zip) |

Leave a game with Shift+Esc, or the button in the top left corner.

## Adding a game

Put it in a folder with an `index.html`, such as `games/my-game/index.html`, and push it. HELP finds it by itself about a minute later, and its folder name is what you type. A line in `games.json` can give it a nicer title, a shorter name to type and a description, but it doesn't need one. Add `"kind": "app"` to put it with the apps, and `"page": "full"` if it has to open as a page of its own.

To make the characters stand out from the scenery, make this the first script in the page's `<head>`: `<script src="../shared/pop.js"></script>`. It finds what moves by itself and gives it more light, more color and a thin dark edge, and sets the scenery back a little. The top of `games/shared/pop.js` lists the settings.

When a game gets a remastered version, add `"remadeAs": "the-new-id"` to the old one's line in `games.json` and `library/games.json`. The old one is then put away in every view until "Show originals" is pressed.

## What is where

- `dos/` is the whole computer. It doesn't depend on the front page, so `index.html` can be changed or replaced freely.
- `library/` is the shelf that `LIBRARY` opens. `library/games.json` is its list, and a new game needs a line there to appear on the shelf.
- `games/` holds the games and apps. Some share code from `games/shared/`, `games/pets-shared/`, `games/twirl-engine/`, `games/practice-deck/` and `games/3d-sims/`, and three load an engine or art from a sister game's folder.
- The `game-data` branch holds the largest maps, music, books and 3D models, which games and apps fetch as they need them. Do not delete it.
- `games.json` holds titles and descriptions.

To try it on your own computer, run `python -m http.server` in this folder and open http://localhost:8000. Opening the file directly won't work, because browsers block that.

## Credits

The screen, the prompt, the monitor and PLASMA were made for this project.

- Letters: [Spleen](https://github.com/fcambus/spleen) by Frederic Cambus, BSD 2-Clause
- DOS core: [DOSBox](https://www.dosbox.com) by the DOSBox Team, in the [js-dos build](https://github.com/js-dos/emulators) by Alexander Guryanov, GNU GPL 2
- Desk wood: [Poly Haven](https://polyhaven.com), public domain
- Each game's own credits are in its folder
