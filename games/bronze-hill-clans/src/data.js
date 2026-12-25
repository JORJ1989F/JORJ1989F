// Bronze Hill Clans. Produced by Jack Orville Rose Jr. Every number, event and line of text lives here.
export const VERSION = 1, CREDIT = 'Produced by Jack Orville Rose Jr';

export const TUNE = {
  W: 12, D: 9, shieldR: 6.1, shieldT: .34, hw: .205, ballR: .4, shieldSpeed: 14,
  rings: [[2.5, 3.22, 3], [3.34, 4.1, 4], [4.22, 5.04, 5]], hearthR: 1.05, hearthD: 1.35, ruinR: 2.7,
  grip: .6, gripRest: .22, clean: .16, holdMax: 2.4, stoke: 1.0, flick: .62, maxOut: 1.05,
  heatHit: .055, heatTime: .006, heatSpeed: .85, white: .9, stall: 5.5,
  relight: 3, relightBlocks: 2, emberR: .75, wakeAt: 24, wakeStep: 10, lateHeat: .018,
};

// Four heirs. Colours are the clan dye: felt, ribbon and ball flame.
export const CLANS = [
  { id: 'hettie', name: 'Hettie', clan: 'Copperhorn', beast: 'highland calf', color: '#e2752a', dark: '#5b2410', call: 'Stampede', callText: 'Your next throw ploughs through three blocks.', style: 'power', wants: 'wants the biggest cooking fire on the hill' },
  { id: 'bodkin', name: 'Bodkin', clan: 'Nightsett', beast: 'badger', color: '#4f8fd6', dark: '#14263f', call: 'Dig In', callText: 'Two fallen blocks go straight back up.', style: 'grudge', wants: 'wants everyone to say sorry, in order' },
  { id: 'tansy', name: 'Tansy', clan: 'Windle', beast: 'hare', color: '#8dbb3a', dark: '#27380e', call: 'Double Up', callText: 'A second shield mirrors yours for six seconds.', style: 'quick', wants: 'wants to win once before lunch' },
  { id: 'quill', name: 'Quill', clan: 'Duskwing', beast: 'owl', color: '#b06ad0', dark: '#33163f', call: 'Hush', callText: 'Balls near your wall slow down for five seconds.', style: 'leader', wants: 'wants the forge moved nearer her library' },
];
export const BELLOWS = { name: 'Bellows', beast: 'boar', wants: 'wants somebody, anybody, to come to his party' };

export const LEVELS = [
  { id: 'easy', name: 'Easy', text: 'Wider shield, slower ball, forgiving grip.', ball: .84, hw: 1.3, grip: 1.6, ai: { react: .4, err: 2.1, speed: 8, grip: .22, fake: 0, call: .3, plan: .25 } },
  { id: 'normal', name: 'Normal', text: 'A fair fight. They hold grudges.', ball: 1, hw: 1, grip: 1, ai: { react: .27, err: 1.65, speed: 10.5, grip: .45, fake: .05, call: .65, plan: .6 } },
  { id: 'hard', name: 'Hard', text: 'Fast paws. They aim for the gaps.', ball: 1.1, hw: .94, grip: .85, ai: { react: .17, err: 1.25, speed: 13, grip: .62, fake: .2, call: .9, plan: .9 } },
  { id: 'brutal', name: 'Brutal', text: 'They bank shots, bluff throws and gang up on the leader.', ball: 1.14, hw: .9, grip: .75, ai: { react: .1, err: .98, speed: 14, grip: .75, fake: .5, call: 1, plan: 1, bank: 1, gang: 1 } },
];

export const PLACES = [
  { id: 'ash', name: 'Ash Court', line: 'Slow throws. Learn the timing.', tempo: 92, secret: 'The loose rim stone under the east stands' },
  { id: 'river', name: 'River Fort', line: 'Two sides, one river, wet feet.', tempo: 104, secret: 'The bell nobody rings' },
  { id: 'cliff', name: 'Cliff Hold', line: 'Tricks, bluffs and a long way down.', tempo: 100, secret: 'The rune that points the wrong way' },
  { id: 'forest', name: 'Forest Keep', line: 'The floor turns. The sky answers.', tempo: 96, secret: 'The knothole in the old wall' },
  { id: 'rim', name: 'Crater Rim', line: 'Nothing here is slow.', tempo: 126, secret: 'The stone that never melts' },
];

// Twenty-five events. win: last = last hearth burning, score = most points, build = most blocks.
// Balls: iron, kettle, cinder, wool (a fake), fuse, crown, anvil, geode. Things: brick, feather, soot, acorn.
export const EVENTS = [
  // ---- Ash Court ----
  { id: 'first-toss', place: 0, name: 'First Toss', rule: 'Block the ball. Keep your hearth lit.', isNew: 'One slow ball', win: 'last', speed: 9.5, balls: ['iron'], late: ['iron', 'iron'] },
  { id: 'two-kettles', place: 0, name: 'Two Kettles', rule: 'Two balls now. The kettle is big and heavy.', isNew: 'A heavy ball that breaks two blocks', win: 'last', speed: 9.7, balls: ['iron', 'kettle'], late: ['iron'] },
  { id: 'brick-rain', place: 0, name: 'Brick Rain', rule: 'Catch bricks on your shield. Most bricks wins.', isNew: 'Build instead of break', win: 'build', time: 38, startBlocks: 2, things: { kinds: ['brick', 'brick', 'brick', 'gold'], every: [1.25, .72], fall: [1.9, 1.35] } },
  { id: 'drowsy-vent', place: 0, name: 'The Drowsy Vent', rule: 'The vent swallows balls and spits them anywhere.', isNew: 'The floor is hungry', win: 'last', speed: 10.3, balls: ['iron', 'cinder'], late: ['iron'], vents: 1 },
  { id: 'bellows-wakes', place: 0, name: 'Bellows Wakes', rule: 'He throws one more every fifteen seconds.', isNew: 'It never stops', win: 'last', speed: 10.6, balls: ['iron'], extra: { every: 15, max: 4, kinds: ['cinder', 'iron', 'kettle'] }, finale: 1 },
  // ---- River Fort ----
  { id: 'two-sluices', place: 1, name: 'Two Sluices', rule: 'Balls come from both banks at once.', isNew: 'Two gates instead of one', win: 'last', speed: 11.2, balls: ['iron', 'iron'], serve: 'sides', late: ['cinder'], current: { force: 3.2 } },
  { id: 'logjam', place: 1, name: 'Logjam', rule: 'Logs drift through. Balls bounce off them.', isNew: 'Moving bumpers', win: 'last', speed: 11.4, balls: ['iron', 'cinder'], serve: 'sides', late: ['iron'], logs: { n: 3, speed: 2.6 }, current: { force: 2 } },
  { id: 'bell-barges', place: 1, name: 'Bell Barges', rule: 'Hit the bells. Walls can’t break here.', isNew: 'Bells score, gold scores three', win: 'score', time: 45, speed: 12.1, balls: ['iron', 'iron', 'cinder'], serve: 'sides', solid: 1, bells: { n: 4, speed: 1.7 } },
  { id: 'spring-flood', place: 1, name: 'Spring Flood', rule: 'The horn blows, the river turns around.', isNew: 'The current flips', win: 'last', speed: 11.4, balls: ['iron', 'geode'], late: ['iron'], current: { force: 9, flip: 7, wide: 1 } },
  { id: 'drawbridge-day', place: 1, name: 'Drawbridge Day', rule: 'Gates rise and drop. Use the gap.', isNew: 'The arena splits in half', win: 'last', speed: 12.1, balls: ['iron', 'iron', 'cinder'], serve: 'sides', late: ['kettle'], gates: { period: 9 }, finale: 1 },
  // ---- Cliff Hold ----
  { id: 'fools-toss', place: 2, name: 'Fool’s Toss', rule: 'Wool balls are fakes. The real one hums.', isNew: 'He bluffs now', win: 'last', speed: 12.1, balls: ['iron', 'wool', 'wool'], keep: 1, late: ['iron'], fakes: 1 },
  { id: 'echo-stones', place: 2, name: 'Echo Stones', rule: 'The stones throw it back harder.', isNew: 'Bumpers that bite', win: 'last', speed: 12.1, balls: ['iron', 'cinder'], late: ['iron'], stones: [[-3.1, -2.2], [3.1, -2.2], [0, 2.6]] },
  { id: 'goosedown', place: 2, name: 'Goosedown', rule: 'Catch gold feathers. Let the soot fall.', isNew: 'Not everything is good for you', win: 'score', time: 40, things: { kinds: ['feather', 'feather', 'soot'], every: [1.15, .6], fall: [3, 2.2], sway: 1 } },
  { id: 'left-hand-gale', place: 2, name: 'Left-Hand Gale', rule: 'Watch the flags. The wind bends the ball.', isNew: 'Curving shots', win: 'last', speed: 12.3, balls: ['iron', 'cinder'], late: ['iron'], wind: { force: 13, every: 6 } },
  { id: 'long-drop', place: 2, name: 'The Long Drop', rule: 'Last to touch a lost ball loses a block.', isNew: 'The rim has holes in it', win: 'last', speed: 12.8, balls: ['iron', 'iron', 'cinder'], late: ['kettle'], drops: 1, finale: 1, fakes: 1 },
  // ---- Forest Keep ----
  { id: 'turning-stump', place: 3, name: 'Turning Stump', rule: 'The floor turns and takes the ball with it.', isNew: 'A floor that spins', win: 'last', speed: 12.8, balls: ['iron', 'cinder'], late: ['iron'], stump: { spin: .62 } },
  { id: 'owl-light', place: 3, name: 'Owl-Light', rule: 'It’s dark. Follow the glow and the hum.', isNew: 'Lanterns out', win: 'last', speed: 12.3, balls: ['iron', 'cinder'], late: ['iron'], dark: 1 },
  { id: 'acorn-hoard', place: 3, name: 'Acorn Hoard', rule: 'Touch acorns first. Most acorns wins.', isNew: 'Everybody grabs at once', win: 'score', time: 42, speed: 10.3, balls: [], solid: 1, acorns: { every: .85, max: 9 } },
  { id: 'lightning-tag', place: 3, name: 'Lightning Tag', rule: 'Lightning splits the ball in three.', isNew: 'The storm joins in', win: 'last', speed: 13.0, balls: ['iron', 'cinder'], late: ['iron'], lightning: { every: 9 } },
  { id: 'root-walk', place: 3, name: 'Root Walk', rule: 'Your walls walk. So do their gaps.', isNew: 'Castles that turn', win: 'last', speed: 13.2, balls: ['iron', 'cinder', 'geode'], late: ['kettle'], walk: { every: 4 }, stump: { spin: -.34 }, finale: 1 },
  // ---- Crater Rim ----
  { id: 'white-heat', place: 4, name: 'White Heat', rule: 'It starts white hot. Every hit breaks two.', isNew: 'No warm-up', win: 'last', speed: 12.5, balls: ['iron', 'iron'], late: ['iron'], hot: 1 },
  { id: 'short-fuse', place: 4, name: 'Short Fuse', rule: 'It goes bang beside somebody. Not you.', isNew: 'The ball is ticking', win: 'last', speed: 13.6, balls: ['fuse', 'iron'], late: ['fuse'], fuse: 9 },
  { id: 'hot-crown', place: 4, name: 'Hot Crown', rule: 'Last to touch the crown scores every second.', isNew: 'One crown, four grabbers', win: 'score', time: 45, speed: 14.7, balls: ['crown'], solid: 1, crown: 1 },
  { id: 'rim-quake', place: 4, name: 'Rim Quake', rule: 'The floor leans at somebody. Geysers launch balls.', isNew: 'The whole arena tips', win: 'last', speed: 13.9, balls: ['iron', 'cinder'], late: ['iron', 'iron'], quake: { every: 6, force: 8 }, geysers: 1 },
  { id: 'last-toss', place: 4, name: 'The Last Toss', rule: 'Break his ring. Ring his bell. All together.', isNew: 'Bellows himself', win: 'boss', speed: 14.3, balls: ['iron', 'cinder', 'iron'], boss: { hp: 24, plates: 10 }, finale: 1, hot: 0 },
];
export const BALLS = { // size, speed, blocks broken on a hit, mass for wind and rivers
  iron: { r: .4, v: 1, dmg: 1, m: 1 }, kettle: { r: .62, v: .78, dmg: 2, m: .5 }, cinder: { r: .32, v: 1.16, dmg: 1, m: 1.5 }, geode: { r: .46, v: .95, dmg: 1, m: .9 },
  wool: { r: .42, v: 1, dmg: 0, m: 1.6 }, fuse: { r: .48, v: .95, dmg: 1, m: 1 }, crown: { r: .5, v: 1, dmg: 0, m: 1 }, acorn: { r: .34, v: 1, dmg: 0, m: 1 },
};

export const STORY = { // one picture between rounds, lines under twelve words
  start: { pic: 'intro', lines: [['', 'Every winter, one clan keeps the forge in the volcano.'], ['Bellows', 'Whoever’s hearth burns last! Now CATCH!'], ['', 'Nobody asked who made him the thrower.']] },
  0: { pic: 'ash', win: [['Hettie', 'I only want a bigger cooking fire.'], ['Quill', 'I only want it nearer my library.'], ['Bodkin', 'I want an apology. From the calf. Then the owl.']] },
  1: { pic: 'river', win: [['Tansy', 'My wall floated off. With my lunch on it.'], ['Bellows', 'HA! Best party I’ve ever thrown!'], ['Bodkin', 'Party? He said this was a war.']] },
  2: { pic: 'cliff', win: [['Quill', 'I found the old forge book. Nobody wins the forge.'], ['Quill', 'It goes to whoever shares it.'], ['Hettie', 'Then why are we throwing cannonballs?'], ['Bellows', 'Because you all CAME!']] },
  3: { pic: 'forest', win: [['Tansy', 'The mountain’s shaking. That isn’t him.'], ['Bodkin', 'My hearth went out. It’s really cold, actually.'], ['Hettie', 'Budge up. Sit by ours.']] },
  4: { pic: 'rim', win: [['Bellows', 'You’ll all go home now. Everyone always goes home.'], ['{winner}', 'I win. So I make the rule.'], ['{winner}', 'One forge. Five chairs. Bring a dish.'], ['Bellows', 'FIVE?'], ['', 'It was the loudest supper the hills ever heard.']] },
};
export const SHOUTS = { // Bellows, short and loud
  serve: ['CATCH!', 'HEADS!', 'MINE’S HOT!', 'HUP!', 'EAT THIS!', 'OOPS!', 'BIG ONE!', 'YOURS!'], fake: ['HA! MADE YOU LOOK!', 'NOT YET!', 'GOTCHA!', 'PSYCH!'],
  out: ['OUT!', 'LIGHTS OUT, {n}!', 'BYE, {n}!', '{n}’S COLD!'], relight: ['WHAT?! {n}’S BACK!', 'NO! AGAIN?!', '{n} RELIT IT!'], payback: ['{a} REMEMBERED!', 'PAYBACK! OOH!', '{a} GOT {b} BACK!'],
  late: ['TOO SLOW! MORE!', 'THE MOUNTAIN’S AWAKE!', 'FASTER!'], boss: ['OW! MY PLATE!', 'THAT’S MY GOOD RING!', 'I’M FINE! TOTALLY FINE!', 'STOP HAVING FUN WITHOUT ME!'], win: ['{n} TAKES IT!', 'A CROWN FOR {n}!'],
};

export const TROPHIES = [
  ['first-crown', 'Warm Paws', 'Win your first round'], ['ash', 'Court Adjourned', 'Finish Ash Court'], ['river', 'Wet Socks', 'Finish River Fort'], ['cliff', 'Not Falling For It', 'Finish Cliff Hold'], ['forest', 'Stumped Them', 'Finish Forest Keep'], ['rim', 'Five Chairs', 'Finish the Forge Road'],
  ['hard-road', 'Tough Stuffing', 'Finish the Forge Road on Hard'], ['brutal-road', 'Triple-Stitched', 'Finish the Forge Road on Brutal'], ['match', 'First to Five', 'Win a full match to five crowns'], ['sweep', 'Nobody Else Brought a Crown', 'Win a match five to nothing'],
  ['cup', 'Cupbearer', 'Win the Five Hills Cup'], ['cup-hard', 'Heavy Cup', 'Win the Five Hills Cup on Hard or Brutal'], ['payback1', 'Duly Noted', 'Land your first payback'], ['payback25', 'Long Memory', 'Land 25 paybacks'], ['payback100', 'The Big Ledger', 'Land 100 paybacks'],
  ['relight1', 'Not Dead, Resting', 'Relight your hearth'], ['relight-win', 'Whole Room Shouting', 'Relight your hearth and win that round'], ['relight10', 'Hard to Put Out', 'Relight your hearth ten times'], ['spotless', 'Not a Scratch', 'Win a last-hearth round without losing a block'], ['naked', 'Living Dangerously', 'Win a round with no blocks left'],
  ['clean10', 'Clean Hands', 'Make 10 clean catches in one round'], ['clean250', 'Oven Gloves', 'Make 250 clean catches'], ['rally20', 'Hot Potato', 'Keep one ball going for 20 shield touches'], ['self', 'Own Goal', 'Knock out your own hearth'], ['triple', 'All Three', 'Knock out three clans in one round'],
  ['white5', 'White Knuckles', 'Block five white-hot balls in a round'], ['call20', 'You Rang?', 'Use your clan call 20 times'], ['fooled', 'It Was Wool', 'Grab three wool balls in one round'], ['bang', 'Special Delivery', 'Blow up a rival with a fuse ball'], ['gold', 'Gold Digger', 'Catch every gold brick in Brick Rain'],
  ['feather0', 'No Soot on Me', 'Win Goosedown without touching soot'], ['bells', 'Ding', 'Hit eight bells in Bell Barges'], ['ladder5', 'Fifth Gear', 'Reach speed 5 on the Speed Ladder'], ['ladder8', 'Blur', 'Reach speed 8 on the Speed Ladder'], ['ladder10k', 'Ten Thousand Clangs', 'Score 10,000 on the Speed Ladder'],
  ['secret1', 'Loose Stone', 'Find one hidden stone'], ['secret5', 'Rock Collector', 'Find all five hidden stones'], ['allclans', 'Four Hats', 'Win a round as every clan'], ['events', 'Been Everywhere', 'Win all 25 events'], ['gold25', 'Solid Bronze, Actually Gold', 'Earn gold on all 25 events'],
  ['four', 'Full Sofa', 'Play a match with four people'], ['rounds100', 'One More Go', 'Play 100 rounds'], ['rounds500', 'Just One More', 'Play 500 rounds'], ['teams', 'We Did That', 'Win a team round'], ['bored', 'Patience', 'Let Bellows throw while you do nothing for a whole round'],
];
// Forge unlocks: earned with sparks from play only.
export const HATS = [['none', 'Bare head', 0], ['cap', 'Smith’s cap', 0], ['kettlehat', 'Kettle hat', 300], ['flower', 'Daisy chain', 500], ['bucket', 'Bucket', 800], ['party', 'Party hat', 1200], ['candle', 'Candle hat', 1800], ['crown', 'Paper crown', 2600], ['helm', 'Bronze helm', 3600]];
export const FACES = [['clan', 'Clan crest', 0], ['sun', 'Sunburst', 200], ['spiral', 'Hill spiral', 400], ['knot', 'Long knot', 700], ['quarters', 'Quarters', 1000], ['scales', 'Scales', 1500], ['stars', 'Seven stars', 2200], ['volcano', 'The mountain', 3000]];
export const METALS = [['bronze', 'Bronze', 0], ['copper', 'New copper', 350], ['iron', 'Black iron', 900], ['silver', 'Moon silver', 1600], ['verdigris', 'Old green', 2400], ['gold', 'Forge gold', 5000]];
export const TRAILS = [['flame', 'Clan flame', 0], ['sparks', 'Sparks', 250], ['petals', 'Petals', 750], ['snow', 'Snow', 1300], ['stuffing', 'Stuffing', 2000], ['rainbow', 'Every colour', 4000]];

export const LADDER = { speeds: [8.5, 9.9, 11.4, 13, 14.8, 16.6, 18.4, 20.4], perSpeed: 14, extra: 1000, lives: 3 };
export const TIPS = ['Press just before the ball lands for a clean catch.', 'Hold a caught ball for a second and it goes white hot.', 'Hold it too long and it burns your own wall.', 'Flick as you let go to bend the throw.', 'The ribbon on your shield shows who you owe.', 'Out? Steer your ember into the ball three times to relight.', 'Hit the same odd stone in the rim three times.', 'Wool balls do nothing. Bellows thinks that’s hilarious.'];
