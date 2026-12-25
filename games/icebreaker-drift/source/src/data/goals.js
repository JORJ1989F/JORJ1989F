// Icebreaker Drift. Produced by Jack Orville Rose Jr. Goals: play earns them, nothing is sold.
// [words, stat, amount, all: over every run / run: in one run, reward]
const g = (t, stat, n, scope = 'all', win = '') => ({ t, stat, n, scope, win });
export const GOALS = [
  g('Cut 50 rocks', 'rocks', 50), g('Cut 500 rocks', 'rocks', 500, 'all', 'paint:kettle'), g('Cut 2,500 rocks', 'rocks', 2500), g('Cut 10,000 rocks', 'rocks', 10000, 'all', 'paint:midnight'),
  g('Land 25 clean cuts', 'clean', 25), g('Land 300 clean cuts', 'clean', 300, 'all', 'cutter:strong'), g('Land 60 clean cuts in one run', 'clean', 60, 'run'), g('Land 1,500 clean cuts', 'clean', 1500),
  g('Shave past 20 things', 'shaves', 20), g('Shave past 250 things', 'shaves', 250, 'all', 'paint:frost'), g('Shave 60 in one run', 'shaves', 60, 'run'), g('Shave past 1,500 things', 'shaves', 1500),
  g('Make 1 last-second save', 'saves', 1), g('Make 25 last-second saves', 'saves', 25, 'all', 'paint:bee'), g('Make 10 saves in one run', 'saves', 10, 'run'), g('Make 150 last-second saves', 'saves', 150),
  g('Drift for 1 minute', 'drift', 60), g('Drift for 15 minutes', 'drift', 900, 'all', 'cutter:wide'), g('Drift for 1 hour', 'drift', 3600), g('Break 100 things with drift shots', 'driftKills', 100), g('Break 1,500 things with drift shots', 'driftKills', 1500, 'all', 'paint:brick'),
  g('Break 25 rival ships', 'foes', 25), g('Break 250 rival ships', 'foes', 250), g('Break 1,000 rival ships', 'foes', 1000, 'all', 'paint:plumcake'),
  g('Scoop up 5 plush crew', 'crew', 5), g('Scoop up 60 plush crew', 'crew', 60, 'all', 'paint:custard'), g('Scoop up 12 crew in one run', 'crew', 12, 'run'), g('Scoop up 300 plush crew', 'crew', 300),
  g('Light 10 gas clouds', 'gas', 10), g('Light 150 gas clouds', 'gas', 150), g('Bend 50 shots through prisms', 'prism', 50), g('Bend 1,000 shots through prisms', 'prism', 1000, 'all', 'cutter:homing'), g('Spin off a clamp', 'spun', 1), g('Spin off 20 clamps', 'spun', 20),
  g('Find 1 company log', 'secrets', 1), g('Find 5 company logs', 'secrets', 5, 'all', 'paint:moss'), g('Reach a chain of 50', 'bestChain', 50, 'run'), g('Reach a chain of 150', 'bestChain', 150, 'run'), g('Reach a chain of 300', 'bestChain', 300, 'run'),
  g('Beat 1 boss', 'bosses', 1), g('Beat 5 bosses', 'bosses', 5), g('Beat 30 bosses', 'bosses', 30), g('Clear 25 waves', 'waves', 25), g('Clear 300 waves', 'waves', 300), g('Clear 12 waves without losing a ship', 'cleanWaves', 12, 'run'),
  g('Open the lane', 'wins', 1), g('Tow Krell home', 'tows', 1), g('Open the lane on Hard', 'winHard', 1), g('Open the lane on Brutal', 'winBrutal', 1), g('One credit: open the lane with no continues', 'winOne', 1), g('Open the lane on a second loop', 'winLoop', 1),
  g('Finish Boss Rush', 'rush', 1), g('Boss Rush in under 6 minutes', 'rushFast', 1), g('Score 250,000 in Score Attack', 'attack', 250000, 'run'), g('Score 1,000,000 in Score Attack', 'attack', 1000000, 'run'), g('Reach wave 20 in Endless', 'endless', 20, 'run'), g('Reach wave 40 in Endless', 'endless', 40, 'run'),
  g('Score 1,000,000 in one run', 'score', 1e6, 'run'), g('Score 5,000,000 in one run', 'score', 5e6, 'run'), g('Fly for 10 hours', 'time', 36000)
];
export const PAINT_NAMES = { mercy: 'Small Mercy', kettle: 'Second Kettle', moss: 'Moss', plumcake: 'Plum Cake', bee: 'Bee', frost: 'Frost', brick: 'Brick', midnight: 'Midnight', custard: 'Custard' };
export const CUTTERS = { cut: ['Wedge', 'One clean blade. The all-rounder.'], wide: ['Fan', 'Many light blades. Good up close.'], strong: ['Long Cut', 'Slow, heavy, goes right through.'], homing: ['Seekers', 'Small blades that turn to follow.'] };
export const HINTS = [['turn', 'Turn'], ['thrust', 'Thrust. You keep drifting when you let go'], ['fire', 'Cut. Rocks split along your shot'], ['drift', 'Fire sideways while you drift for heavier cuts'], ['jump', 'Emergency jump. Do it at the last second']];
