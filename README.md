# JORJ-DOS

A DOS computer that runs in the browser, drawn on a glass tube monitor.

Produced by Jack Orville Rose Jr

**Start it:** https://jorj1989f.github.io/JORJ1989F/

| Type | What happens |
| --- | --- |
| `LIBRARY` | Opens the library shelves: every game and app here, with covers and instruction books |
| `HELP` | Lists every game and app, then the commands |
| a game or app's name | Starts it |
| `PLASMA` | Runs a real DOS program on a 386 core |
| `D:` then `DIR` | Lists the games in the library, J@ck's Projects |
| `LOAD` | Opens your own DOS program (.exe, .com or .zip) |

Leave a game with Shift+Esc, or the button in the top left corner.

## Where the games are

The games and apps are in nine repos, so that each one stays under 1 GB. This repo is the front door: the computer, the library and the instruction books.

| Repo | Games | Size | What is in it |
| --- | --- | --- | --- |
| [JORJ1989F01](https://github.com/JORJ1989F/JORJ1989F01) | 19 | 852 MB | Calculator Museum, Cardboard Hero, Deep Current, Deep Signal, Grapple Cat, Hollowbrook Library, LabSim, Lanternwake, Melody Steps, Paint Runner, Pelagic, PopFold Studio, PopStudio05, PrintLab, Quiet Corner, Steeped · 500 Doors, The Deep Archive, Tidewatch, Where the River Turns |
| [JORJ1989F02](https://github.com/JORJ1989F/JORJ1989F02) | 26 | 846 MB | 0h $hit, Bedlam '99, Chess Coach, Critter Haven, Duskbell, FreePlay, Goose Gate, Hollow Paws, Iron Perimeter, KEPT, Ledgerwell, Lightning Rod, Manufacturing Point, Night Keeper, PawPrint, PetVerse, PlaySomething!, Pocket Paws Island, Quiltwake, Ridgeline Roads, Splitline Rally, The Quiet Within, Tidelost, Tidewright, Updraft, Zoo Garden |
| [JORJ1989F03](https://github.com/JORJ1989F/JORJ1989F03) | 21 | 846 MB | ! platformer: 62 styles, Amberdeep, ClayStudioMax, Ember Sky, Farm, Harbor Battery, Icebreaker Drift, Ironbeam Rescue, Jingle Jungle Jam, Lantern Run, Liberty ’95, Lodgepole, Millrace, Nobody’s Purrfect, OneShotE, Plush Voltage, Post, Tansy Hollow, The Unrung Bell, Time Served, Windhusk |
| [JORJ1989F04](https://github.com/JORJ1989F/JORJ1989F04) | 24 | 846 MB | A Walk in the Woods, Bronze Hill Clans, Desert Drift 4K, EmulatorJS, Fretboard, Gorge Nurse, Gran’s Study Time, Lantern Row, Lock and Barrel, Monsoon Orchid, Music Toolkit, OffCourseRally, Olly Olly Oxen Free, Pew!-Pew!, Pew!-Pew! 4K, Plush Valley, Recipe Book, Site Ready, Street Illegal Rally, The Quiet Crown, Threadbare, TurfWarRally, Wild, Wild & Wonderful! |
| [JORJ1989F05](https://github.com/JORJ1989F/JORJ1989F05) | 28 | 846 MB | Acceptable Losses, Chonk & Slim vs. the Baddies, Crumpet Squadron, Dead Mile, DoingTime, DoingTime 4K, Gatepost 83, Glimmer Tide, Guitar Practice Suite, Headcam Simulators, Inkbound, Inkbound 4K, Last Ferry Signal, LockDown, LockDown 4K, Musician Training Center, Night and Day, Night and Day 4K, Polyglot, PopStudio03, Resident Not Nice, Stuffing Showdown, Sunless Atlas, The Grumble of Jollywobble Hollow, The Hundred Nodes, The Last Warm Thing, Tis the Season, Wildroot |
| [JORJ1989F06](https://github.com/JORJ1989F/JORJ1989F06) | 23 | 846 MB | Apex Rally, Card Arcade, Cathedral of Light, Charlie West, Chord Progression Pro, Elk River Bandit, Elk River Bandit 4K, Factory Floor Simulator, Heron Knights, Hollow Woods, Hollow Woods II, Lantern Woods, MultiPiP, Nuuk Drone Sim, Opening Monday, OrigamiStudio, Paper Cutout Cartoon Studio, Racing World - The Big One, TabForge X, Tide of Cinders, Verdigris Elsewhere, Vesperine, Volcano Ring 1974 |
| [JORJ1989F07](https://github.com/JORJ1989F/JORJ1989F07) | 29 | 846 MB | Backing Track Video Studio, Chalk Band, ChalkTab, Chord Chart Studio, Dab and the Colourless Book 4K, First Loaf, Four Islands Flying Club, Frankenstein's Monster, Frizz and the Nine Sunshards, Frostbite Frenzy, Get Stuff Done!, Glasshouse Bloom, Glazewick, ISO 9001 Audit Kit, Larkpost, Paint 3D, Patch and the Broken Moon, Play-Along Studio, Play-Along Studio 2, Plush Bedlam '99, Plush Valley 4K, Ridge Runner Nine, Seamrippers, String Shapes, The Listening Dark, Web Site Studio, Wick and the Long Dusk, Workbench War, Zuzu and the Wind-Up Isles |
| [JORJ1989F08](https://github.com/JORJ1989F/JORJ1989F08) | 22 | 846 MB | Amber Orchard, Aurora Hauler, Bible Verses, Cafe Corner, Cinderglaze, Clay Studio, ClayStudio, Dab and the Colourless Book, EasyMix Studio, First Warm Rain, Foundry Nine, Fretly, Frostbound, Kart Kingdom, Kitefur Trilogy, ManicRulesGuitar, Neon Borough, NewStart, Pocket Ref, Rain Walk, Six Lantern Towns, Wanderkith |
| [JORJ1989F09](https://github.com/JORJ1989F/JORJ1989F09) | 22 | 846 MB | Apex Rally X, Cat Quest, Chord Progression Practice, Desert Drift, Elk River Harvest, Fernlight, Hawaiʻi Trails, Lantern Lode, Living Rough, locatube, Mothglass, Multicart, Omni Race, One Headlight Pass, Rally!!, Seven Lanterns, Shardfolk, Sunday Driver, Tumblefell, Tumblewick, Rainhare and Hourmouse, Verdigris, Volcano Resort |

Old addresses such as `/JORJ1989F/games/windhusk/` still work: `404.html` sends them to the new one.

## Adding a game

Put it in a folder with an `index.html`, such as `games/my-game/index.html`, in whichever of the nine repos has room, and push it. HELP finds it by itself within about 15 minutes, and its folder name is what you type. A line in `games.json` here can give it a nicer title, a shorter name to type and a description, but it doesn't need one. Its path looks like `../JORJ1989F03/games/my-game/index.html`. Add `"kind": "app"` to put it with the apps, and `"page": "full"` if it has to open as a page of its own. For a tenth repo of games, add its name to `shelves` at the top of `games.json`.

## What is where

- `dos/` is the whole computer. It doesn't depend on the front page, so `index.html` can be changed or replaced freely.
- `library/` is the shelf that `LIBRARY` opens. `library/games.json` is its list, and a new game needs a line there to appear on the shelf.
- `games.json` holds titles, descriptions and which repo each game is in.
- Each game repo has its own copy of `games/shared/`, so a change to shared code has to be made in each one.
- The `game-data` branch of each game repo holds its largest maps, music, books and 3D models. Do not delete those branches.

These load files from each other, so they have to stay in the same repo:

- Pets: Critter Haven, Hollow Paws, Kept, Night Keeper, Pawprint, Petverse, Pocket Paws, Zoo Garden
- ChalkTab, Chalk Band, Chord Charts, Backing Tracks, Play-Along 1 and 2
- Inkbound and Night and Day, both versions of each
- Wanderkith and Cafe Corner; Post and Farm; Patch and Frizz; Duskbell, Quiltwake and Tidelost; Seamrippers and Plush Bedlam '99; Elk River Bandit, both versions
- Street Illegal Rally, Off Course Rally, Turf War Rally, Wild and Wonderful
- Everything in JORJ1989F01 uses the 3D kit in `games/3d-sims/`

To try it on your own computer, clone this repo and the game repos side by side, run `python -m http.server` in the folder that holds them all, and open http://localhost:8000/JORJ1989F/. Opening the file directly won't work, because browsers block that.

## Credits

The screen, the prompt, the monitor and PLASMA were made for this project.

- Letters: [Spleen](https://github.com/fcambus/spleen) by Frederic Cambus, BSD 2-Clause
- DOS core: [DOSBox](https://www.dosbox.com) by the DOSBox Team, in the [js-dos build](https://github.com/js-dos/emulators) by Alexander Guryanov, GNU GPL 2
- Desk wood: [Poly Haven](https://polyhaven.com), public domain
- Each game's own credits are in its folder
