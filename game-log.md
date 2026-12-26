# Game log

Read this first. One line per game: the first stage from the game-making prompts that it failed, and what was changed. Apps are not covered.

## 26 December 2026: first pass over every game

**How it was checked.** A script opened every game in Chrome at 1280 x 720 and as a phone held sideways (844 x 390), pressed start, played with random keys or taps, pressed Esc, and saved pictures. The pictures were then looked at. The code was searched for the "fair to the player" and "fluff" lists.

**What that can and cannot say.** It finds crashes, missing files, hidden buttons, covered text and maker talk. It does not judge fun, difficulty, sound, frame rate, a real gamepad or a real phone. No game has had stage 1, 5 or 7 run on it yet, and no full playthroughs were made. Lantern Row, Factory Floor and the new Quiet Crown were too heavy to finish at computer size on the test machine; all three ran at phone size.

**Shared fixes.** The pause menu used by the small 3D games and the 3D simulators no longer shows a version. Returning players get the new files, because the offline caches were renamed.

### Decided

- **Splitline Rally** no longer asks for a PIN.
- **"Last updated" stamps** are gone from every game. Apps and the DOS screen still have theirs. Privacy and terms pages keep their dates.
- **"4K" is out of every title, title screen, cover and description.** The second editions are called Remastered. Old typed names such as DAB4K still start them. Sharpness settings inside games still offer 4K, because there it is a real choice.
- **Real product names** stay for now: the printers in Layer Shift, the cars in Sunday Driver.

### Waiting for a decision

- Nothing.

### Later

- Run stage 7 (Chud and Child) on the games that matter most, with a real child and a real veteran.
- Desert Drift: rebuild the Godot project without "v1.0.0" on the title.
- Check on a real phone: every game listed below under stage 2.

### Games

| Game | First stage it failed | What changed |
|---|---|---|
| A Walk in the Woods | 6 UI | Phone title was cut off at the top; now fits, buttons in two columns. |
| Acceptable Losses | None found | Nothing changed. |
| Amber Orchard | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Amberdeep | 6 UI | Phone title no longer sits under the menu frame. |
| Apex Rally | None found | Nothing changed. |
| Apex Rally X | None found | Nothing changed. |
| Aurora Hauler | None found | Nothing changed. |
| Bedlam '99 | 8 Fluff | Feature list on the title replaced by one line. Credit added. |
| Bronze Hill Clans | None found | Nothing changed. |
| Cafe Corner | 8 Fluff | Version number off the title. Settings can always be scrolled to the top. |
| Calculator Museum | None found | Nothing changed. |
| Card Arcade | 2 Playable | Phone: game title stood one letter per line and pushed the table away; header rebuilt with Close and Rules first. Release notes removed. |
| Cardboard Hero | 6 UI | Phone title cut off at the top; now fits. No version in the pause menu. |
| Cat Quest | 6 UI | Menu can always be scrolled to the top. |
| Cathedral of Light | None found | Nothing changed. |
| Charlie West | 6 UI | Phone title fits. The map credit opens beside the game, so it no longer throws the player out. |
| Chess Coach | 8 Fluff | Version number off the title. |
| Chonk & Slim vs. the Baddies | None found | Nothing changed. |
| Cinderglaze | None found | Nothing changed. |
| Critter Haven | 6 UI | Phone: panels covered the garden; now narrow and at the edges, so the pet is in view. |
| Dab and the Colourless Book | 6 UI | Phone: walking buttons covered the story text. They now show only where Dab can walk, with one Next button in stories. |
| Dab and the Colourless Book Remastered | 6 UI | Same as Dab. |
| Dead Mile | 8 Fluff | Resolution and frame rate no longer print over the run (still in settings, off by default). |
| Deep Current | 6 UI | Phone: menu button covered the title. |
| Deep Signal | 6 UI | Phone: credit was printed over a button. |
| Desert Drift | 8 Fluff | Credit covered the Start button; now fades after six seconds. "v1.0.0" is baked into the Godot file and needs a rebuild. |
| Desert Drift Remastered | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| DoingTime | 2 Playable | Phone: touch controls now start on. Version labels and "New in 1.6" removed. |
| DoingTime Remastered | 2 Playable | Same as DoingTime. |
| Duskbell | 8 Fluff | Credit added in Settings. |
| Elk River Bandit | 3 Feel | A jump pressed up to 0.12 s before landing now counts. What's New page removed. No key list on phones. |
| Elk River Bandit Remastered | 3 Feel | Same early-jump fix. |
| Elk River Harvest | 2 Playable | Phone: there was no way to walk. Added a stick, drag to look, and Jump, Run, View and Use buttons. Farm tools, seeds, calendar, sleep and pack have buttons too, and instructions name them. Start screen fits. Maker wording removed. |
| Ember Sky | 2 Playable | A very quick tap on a stick no longer raises an error. |
| Factory Floor Simulator | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Farm | 6 UI | Menu can always be scrolled to the top. |
| Fernlight | None found | Nothing changed. |
| First Loaf | None found | Nothing changed. |
| First Warm Rain | None found | Nothing changed. |
| Foundry Nine | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Four Islands Flying Club | None found | Nothing changed. |
| Frankenstein's Monster | None found | Nothing changed. |
| FreePlay | None found | Nothing changed. |
| Frizz and the Nine Sunshards | 8 Fluff | Engine name removed from the title. |
| Frostbite Frenzy | 8 Fluff | Version and tool names removed from title and credits. |
| Frostbound | 8 Fluff | Tool names removed from credits; producer credit added. |
| Gatepost 83 | None found | Nothing changed. |
| Glasshouse Bloom | None found | Nothing changed. |
| Glazewick | None found | Nothing changed. |
| Glimmer Tide | None found | Nothing changed. |
| Goose Gate | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Gorge Nurse | 8 Fluff | "Early build" removed from the title. |
| Grapple Cat | 6 UI | Phone title can no longer be cut off. |
| Harbor Battery | 6 UI | Phone no longer shows a second-player keyboard hint. |
| Hawaiʻi Trails | 6 UI | Phone: three buttons were off the top and messages, meters and map overlapped. New sideways layout. Prompts name the Use button. |
| Headcam Simulators | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Heron Knights | 6 UI | Phone: story lines say "Tap for next", not Space and Esc. The speech line no longer covers the level name. |
| Hollow Paws | 6 UI | Phone title was cut off and could not be reached. |
| Hollow Woods | None found | Nothing changed. |
| Hollow Woods II | 2 Playable | Phone: touch controls now start on; the chip is gone on computers. |
| Hollowbrook Library | 6 UI | Phone title fits; keyboard hints hidden on phones. |
| HomeFix 3D | 6 UI | Phone: the touch buttons covered Jobs, Inventory and the job list. New sideways layout. Version removed from the pause menu. |
| Icebreaker Drift | None found | Nothing changed. |
| Inkbound | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Inkbound Remastered | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Iron Perimeter | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Ironbeam Rescue | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Jingle Jungle Jam | 6 UI | Blue-on-grey buttons were nearly unreadable; now white on navy. Title fits. |
| Kart Kingdom | 8 Fluff | Tool names removed from credits. |
| KEPT | 6 UI | Phone menu fits, footer no longer covers it. Expansion notes and version removed. |
| Kitefur Trilogy | None found | Nothing changed. |
| Lantern Lode | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Lantern Row | 6 UI | Phone title fits. |
| Lantern Run | 8 Fluff | Version off the title. Small touch buttons enlarged. |
| Lantern Woods | 8 Fluff | Improvement counts, version and tool credit removed. Stopped asking for an offline file that is not there. |
| Lanternwake | 6 UI | Phone title and menu fit. |
| Larkpost | None found | Nothing changed. |
| Last Ferry Signal | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Layer Shift | 8 Fluff | No version number in the pause menu. |
| Liberty ’95 | 2 Playable | Phone held sideways: Start was off screen and there were no controls. New layout. "Super Nintendo" and "Liberty City" removed. Whole picture fits a computer window. |
| Lightning Rod | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Living Rough | 8 Fluff | Version and tool names removed. |
| Lock and Barrel | None found | Nothing changed. |
| LockDown | 2 Playable | Phone: touch controls now start on. Version labels removed. |
| LockDown Remastered | 2 Playable | Same as LockDown. |
| Lodgepole | 6 UI | Phone buttons said E and R; they now say what they will do, and hide when there is nothing to do. |
| Manufacturing Point | 8 Fluff | Release and build numbers, What's New and the list of missing features removed. |
| Melody Steps | 6 UI | Phone title can no longer be cut off. |
| Monsoon Orchid | None found | Nothing changed. |
| Mothglass | 6 UI | A dark band covered the lower half of every story subtitle. |
| Neon Borough | 2 Playable | Phone held sideways: Start was off screen and there were no controls. New layout. Map moved beside the street on computers and phones. |
| Night and Day | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Night and Day Remastered | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Night Keeper | 6 UI | Phone title fits. Tech wording removed. |
| Nobody’s Purrfect | 6 UI | Same header fix as Card Arcade. Release notes removed. |
| Nuuk Drone Sim | None found | Nothing changed. |
| OffCourseRally | 6 UI | Phone: keyboard keys no longer cover the road; "Hold Gas to drive". Loose buttons moved into Settings. |
| Offcut Workshop | 4 One more go | The build of the day no longer has a streak to lose. Hints name touch, not WASD, on phones. |
| Olly Olly Oxen Free | 6 UI | Phone: subtitles ran under the buttons. |
| Omni Race | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| One Headlight Pass | None found | Nothing changed. |
| OneShotE | None found | Nothing changed. |
| Paint Runner | 6 UI | Phone title can no longer be cut off. |
| Patch and the Broken Moon | 8 Fluff | Engine name removed from the title. Menu scroll fixed. |
| PawPrint | 4 One more go | Login streak replaced by the same pocket money every day. Version removed. |
| Pelagic | 8 Fluff | No version number in the pause menu. |
| PetVerse | 8 Fluff | Version labels removed. |
| Pew!-Pew! | 8 Fluff | Version labels and "generated in code" removed. |
| Pew!-Pew! Remastered | 8 Fluff | Same as Pew!-Pew! |
| ! platformer: 62 styles | None found | Nothing changed. |
| PlaySomething! | 4 One more go | Day streaks removed; the streak medals now count any 3 or 7 days, in the Jewels game too. What's New tab and version line removed. |
| Plush Bedlam '99 | None found | Nothing changed. |
| Plush Valley | 2 Playable | Phone: touch controls now start on. Release notes, version and debug key text removed. |
| Plush Valley Remastered | 2 Playable | Same as Plush Valley. |
| Plush Voltage | 8 Fluff | Credit added. |
| Pocket Paws Island | 4 One more go | Login streak replaced by a flat welcome-back gift. |
| Post | 3 Feel | A jump pressed up to 0.12 s before landing now counts. |
| PrintFarm | 8 Fluff | No version number in the pause menu. |
| PrintLab | 8 Fluff | No version number in the pause menu. |
| Quiltwake | 8 Fluff | Credit added. |
| Racing World - The Big One | None found | Nothing changed. |
| Rain Walk | 8 Fluff | "New in this version" filter removed. |
| Rally!! | None found | Nothing changed. |
| Resident Not Nice | 8 Fluff | Graphics and frame-rate readout removed from the corner. Phone title fits. |
| Ridge Runner Nine | None found | Nothing changed. |
| Ridgeline Roads | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Seamrippers | 8 Fluff | Producer credit added. |
| Seven Lanterns | None found | Nothing changed. |
| Shardfolk | None found | Nothing changed. |
| Six Lantern Towns | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| Splitline Rally | 2 Playable | Phone: there was no way to drive. Added steering, Gas, Brake, Slide, Reset, View and Pause buttons. The PIN pad is gone. |
| Steeped · 500 Doors | 6 UI | Phone: subtitles ran under the Light button. |
| Street Illegal Rally | 6 UI | Same phone fix. Version removed. |
| Stuffing Showdown | 2 Playable | Phone: touch controls now start on. Version removed. |
| Sunday Driver | 6 UI | Phone: text covered the road; dash and map moved to the corner. Dev log, release log, debug overlay and world statistics removed. |
| Sunless Atlas | None found | Nothing changed. |
| Tansy Hollow | None found | Nothing changed. |
| The Deep Archive | 8 Fluff | No version number in the pause menu. |
| The Grumble of Jollywobble Hollow | 2 Playable | Its stylesheet was never loaded, so on phones Jump, Dash, Snow, Bark and Use sat below the screen. Fixed. Frame counter and diagnostics gone. |
| The Hundred Nodes | 6 UI | A menu taller than the screen can now be scrolled to its top. |
| The Last Warm Thing | 6 UI | Phone hint names the touch buttons, not Arrows. |
| The Listening Dark | 8 Fluff | Version and tool names removed. |
| The Quiet Crown | 6 UI | Phone title could not be reached. |
| The Quiet Within | None found | Nothing changed. |
| The Unrung Bell | 8 Fluff | Soundtrack choice renamed from "Made in code" to "Chiptune". |
| Threadbare | None found | Nothing changed. |
| Tide of Cinders | 2 Playable | Phone: the button that starts the game was below the screen. |
| Tidelost | 8 Fluff | Credit added. |
| Tidewright | 6 UI | Phone title ran off the side. Tool credit replaced. |
| Time Served | 8 Fluff | "Version 2.0, the cinematic update", debug panel, self-tests and improvement checklist removed. |
| Tis the Season | 8 Fluff | Version removed. |
| Tumblefell | None found | Nothing changed. |
| Tumblewick, Rainhare and Hourmouse | 8 Fluff | Tool credit removed. |
| TurfWarRally | 6 UI | Same phone fix. Loose buttons moved into Settings. |
| Updraft | None found | Nothing changed. |
| Verdigris | 2 Playable | Phone: three of the four menu buttons were below the screen, and there was no way to move. Menu fits; stick and named buttons added. |
| Verdigris Elsewhere | None found | Nothing changed. |
| Vesperine | 6 UI | Phone: buttons covered the story subtitles. Tool credit removed. |
| Volcano Resort | None found | Nothing changed. |
| Volcano Ring 1974 | None found | Nothing changed. |
| Wanderkith | None found | Nothing changed. |
| Where the River Turns | 6 UI | Larger colour buttons on phones. Tool wording removed. |
| Wick and the Long Dusk | 8 Fluff | Patch notes removed from both menus. |
| Wild | 6 UI | Phone: Run and Duck covered the meters. "What is new" removed. |
| Wild & Wonderful! | 6 UI | Same phone fix. Version removed. |
| Wildroot | 8 Fluff | Version numbers, What's New and debug readout removed. |
| Windhusk | None found | Nothing changed. |
| Workbench War | None found | Nothing changed. |
| Zoo Garden | 8 Fluff | Tech wording removed. |
| Zuzu and the Wind-Up Isles | 8 Fluff | Soundtrack choice renamed from "Made in code" to "Chiptune". |
