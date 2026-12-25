# JORJ-DOS 4K

A DOS computer that runs in the browser, drawn on a glass tube monitor at up to 3840 x 2160.

Produced by Jack Orville Rose Jr

**Start it:** https://jorj1989f.github.io/JORJ1989F/

| Type | What happens |
| --- | --- |
| `HELP` | Lists every game in this repo, then the commands |
| `WINDHUSK` | Starts Windhusk |
| `PLASMA` | Runs a real DOS program on a 386 core |
| `D:` then `DIR` | Opens the other library, [J@ck's Projects](https://jackrosejr.github.io/start/) |
| `LOAD` | Opens your own DOS program (.exe, .com or .zip) |

Leave a game with Shift+Esc, or the button in the top left corner.

## Adding a game

Put it in a folder with an `index.html`, such as `games/my-game/index.html`, and push it. HELP finds it by itself about a minute later, and its folder name is what you type. A line in `games.json` can give it a nicer title and description, but it doesn't need one.

## What is where

- `dos/` is the whole computer. It doesn't depend on the front page, so `index.html` can be changed or replaced freely.
- `games/windhusk/` is the full game.
- `games.json` holds titles and descriptions.

To try it on your own computer, run `python -m http.server` in this folder and open http://localhost:8000. Opening the file directly won't work, because browsers block that.

## Credits

The screen, the prompt, the monitor and PLASMA were made for this project.

- Letters: [Spleen](https://github.com/fcambus/spleen) by Frederic Cambus, BSD 2-Clause
- DOS core: [DOSBox](https://www.dosbox.com) by the DOSBox Team, in the [js-dos build](https://github.com/js-dos/emulators) by Alexander Guryanov, GNU GPL 2
- Desk wood: [Poly Haven](https://polyhaven.com), public domain
- Windhusk's own credits are in `games/windhusk/LICENSES.txt`
