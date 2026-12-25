WORKBENCH WAR
Produced by Jack Orville Rose Jr

INSTALL
Unzip everything, then run Install.bat. The game installs into this same folder.
It needs no admin rights and no internet. An earlier version is removed first; saves are kept.
Windows may warn about an unknown publisher, because the app is not signed.
Choose More info, then Run anyway.

KEYS, ONE PLAYER
W or Up drive, S or Down reverse, A/D or Left/Right turn
Space fire, E gadget, C change view, Esc pause
Move the mouse to aim the turret yourself, click to fire. Leave it alone and the turret aims for you.

TWO PLAYERS, ONE KEYBOARD
Player 1: W A S D, Space fires, E gadget
Player 2: arrow keys, Enter fires, Right Shift gadget
Every key can be changed in Settings, Controls.

CONTROLLER
Left stick turns, RT drives, LT reverses, A fires, X gadget, Y changes view, Menu pauses

SAVES
%APPDATA%\WorkbenchWar   three slots, each with a backup

MODS
Put .json files in %APPDATA%\WorkbenchWar\mods and restart the game.
A faster Sprat with a bigger bang:
{"MACHINES":{"sprat":{"speed":12}},"WEAPONS":{"bearing":{"dmg":40}}}
Groups you can change: MACHINES, WEAPONS, GADGETS, PARTS, LEVELS, T.
Every number is in the game's source, src/data/tuning.js.

UNINSTALL
Run Uninstall.bat. It asks whether to keep your saves.
