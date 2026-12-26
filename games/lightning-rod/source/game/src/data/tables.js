// Lightning Rod numbers and levels. Everything a modder may want to change lives here.
// Produced by Jack Orville Rose Jr
export const ZONES = ['lake', 'rows', 'dust', 'night', 'heart'];
export const RULES = { move: 9, slow: .45, drag: 30, swing: .30, maxLean: .98, rodLen: 1.45, hitR: .17, invuln: 2.6, chainTime: 2, chainStep: 6, chainMax: 8, fireRate: 8, boltSpeed: 27, clapNeed: 24, supplyBeats: 78, warn: .7, steep: .52, assist: .055 };
export const DIFF = {
  easy:   { name: 'Easy',   note: 'More pennants, slower shots.', lives: 7, shot: .66, fire: .45, hp: .75, supply: .75, lead: 0, warn: 1.35, bonus: .6, assist: 1.8 },
  normal: { name: 'Normal', note: 'The flight as it was meant.', lives: 5, shot: .92, fire: .82, hp: 1, supply: 1, lead: 0, warn: 1, bonus: 1, assist: 1 },
  hard:   { name: 'Hard',   note: 'They aim ahead of you.', lives: 4, shot: 1.14, fire: 1.35, hp: 1.15, supply: 1.1, lead: .55, warn: .9, bonus: 1.5, assist: .6 },
  brutal: { name: 'Brutal', note: 'New habits: they guard, dodge and answer back.', lives: 3, shot: 1.2, fire: 1.5, hp: 1.15, supply: 1.2, lead: .9, warn: .8, bonus: 2.2, assist: .3, habits: true },
};
export const TIP = {
  clear:  { name: 'Copper tip', note: 'One clean bolt. Fast and honest.', col: '#FFE14D', unlock: null },
  wide:   { name: 'Forked tip', note: 'Splits wide. Good for crowds.', col: '#7FD8FF', unlock: 'lake' },
  strong: { name: 'Iron tip',   note: 'Slow, heavy, goes through.', col: '#F0643C', unlock: 'rows' },
  homing: { name: 'Seeker tip', note: 'Bends toward the nearest tower.', col: '#9BE58A', unlock: 'dust' },
};
export const CHARM = {
  none:    { name: 'Empty hook', note: 'Nothing. Just nerve.', unlock: 0 }, patch: { name: 'Patch kit', note: 'Start with one more pennant.', unlock: 2 }, bell: { name: 'Little bell', note: 'Chains last a second longer.', unlock: 5 },
  magnet:  { name: 'Horseshoe', note: 'New tips drift toward you.', unlock: 9 }, gimbal: { name: 'Brass gimbal', note: 'The rod leans a little further.', unlock: 14 }, jar: { name: 'Storm jar', note: 'Thunder charges faster.', unlock: 20 },
};
// hp, score, hit radius in metres, height of the middle above the salt, beats between shots
export const FOE = {
  vane:    { hp: 1, score: 100, r: .62, cy: .95, every: 5,  name: 'Vane' },
  brolly:  { hp: 2, score: 180, r: .78, cy: 1.05, every: 6, name: 'Brolly' },
  bellows: { hp: 3, score: 220, r: .80, cy: .85, every: 8,  name: 'Bellows' },
  hopper:  { hp: 1, score: 160, r: .60, cy: .75, every: 4,  name: 'Hopper' },
  auger:   { hp: 3, score: 300, r: .72, cy: .60, every: 0,  name: 'Auger' },
  spinner: { hp: 3, score: 260, r: .74, cy: 1.25, every: 1, name: 'Spinner' },
  kite:    { hp: 2, score: 240, r: .72, cy: 0, every: 6,    name: 'Kite' },
  coil:    { hp: 2, score: 200, r: .60, cy: 1.05, every: 8, name: 'Coil' },
  mortar:  { hp: 3, score: 260, r: .78, cy: .80, every: 8,  name: 'Mortar' },
  mirror:  { hp: 3, score: 320, r: .82, cy: 1.10, every: 6, name: 'Mirror' },
};
for (const t in FOE) { FOE[t].r *= 1.18; FOE[t].cy *= 1.22; } // drawn a little larger than first planned
// g: groups [type, count, path, start beat]
export const WAVES = {
  lake: [
    { g: [['vane', 4, 'march', 0]], teach: 'first' }, { g: [['vane', 5, 'patrol', 0], ['hopper', 2, 'hop', 6]] }, { g: [['brolly', 3, 'patrol', 0], ['vane', 3, 'march', 5]], teach: 'parasol', drop: 1 },
    { g: [['hopper', 5, 'hop', 0], ['brolly', 2, 'patrol', 4]], teach: 'pool' }, { g: [['kite', 3, 'eight', 0], ['vane', 5, 'march', 3]] },
    { g: [['brolly', 4, 'spread', 0], ['hopper', 4, 'hop', 3]], drop: 1 }, { g: [['bellows', 3, 'spread', 0], ['vane', 5, 'patrol', 3]] }, { g: [['kite', 4, 'eight', 0], ['brolly', 3, 'patrol', 2], ['hopper', 4, 'hop', 6]] }],
  rows: [
    { g: [['brolly', 3, 'spread', 0], ['vane', 4, 'patrol', 3]] }, { g: [['coil', 4, 'pairs', 0], ['vane', 3, 'march', 4]], teach: 'coil' }, { g: [['spinner', 3, 'patrol', 0], ['brolly', 3, 'spread', 4]], drop: 1 },
    { g: [['coil', 4, 'pairs', 0], ['hopper', 5, 'hop', 3]] }, { g: [['mortar', 3, 'spread', 0], ['brolly', 4, 'patrol', 3]] },
    { g: [['spinner', 4, 'spread', 0], ['kite', 3, 'eight', 3]], drop: 1 }, { g: [['coil', 6, 'pairs', 0], ['mortar', 2, 'patrol', 5]] }, { g: [['brolly', 4, 'spread', 0], ['spinner', 3, 'patrol', 3], ['vane', 5, 'march', 6]] }],
  dust: [
    { g: [['auger', 3, 'dig', 0], ['vane', 3, 'march', 4]], teach: 'auger' }, { g: [['kite', 5, 'eight', 0]] }, { g: [['bellows', 3, 'spread', 0], ['auger', 3, 'dig', 3]], drop: 1 },
    { g: [['hopper', 7, 'hop', 0], ['spinner', 2, 'patrol', 5]] }, { g: [['kite', 4, 'eight', 0], ['auger', 3, 'dig', 4]] },
    { g: [['mortar', 3, 'spread', 0], ['hopper', 5, 'hop', 3]], drop: 1 }, { g: [['auger', 5, 'dig', 0], ['brolly', 3, 'patrol', 5]] }, { g: [['kite', 5, 'eight', 0], ['bellows', 3, 'spread', 3], ['auger', 2, 'dig', 8]] }],
  night: [
    { g: [['mirror', 3, 'patrol', 0], ['vane', 5, 'march', 3]], teach: 'mirror' }, { g: [['mortar', 4, 'spread', 0], ['hopper', 4, 'hop', 3]] }, { g: [['coil', 4, 'pairs', 0], ['kite', 4, 'eight', 3]], drop: 1 },
    { g: [['spinner', 4, 'spread', 0], ['mirror', 2, 'patrol', 4]] }, { g: [['vane', 10, 'march', 0], ['mortar', 2, 'spread', 6]] },
    { g: [['mirror', 4, 'spread', 0], ['auger', 3, 'dig', 4]], drop: 1 }, { g: [['bellows', 4, 'spread', 0], ['kite', 4, 'eight', 3], ['hopper', 3, 'hop', 6]] }, { g: [['coil', 6, 'pairs', 0], ['mirror', 3, 'patrol', 4], ['mortar', 2, 'spread', 8]] }],
  heart: [
    { g: [['spinner', 3, 'spread', 0], ['auger', 3, 'dig', 3]] }, { g: [['mirror', 3, 'patrol', 0], ['coil', 4, 'pairs', 3]] }, { g: [['mortar', 4, 'spread', 0], ['kite', 4, 'eight', 3]], drop: 1 },
    { g: [['brolly', 5, 'spread', 0], ['hopper', 5, 'hop', 3]] }, { g: [['auger', 5, 'dig', 0], ['spinner', 3, 'patrol', 4]] },
    { g: [['mirror', 4, 'spread', 0], ['bellows', 3, 'patrol', 3]], drop: 1 }, { g: [['coil', 6, 'pairs', 0], ['kite', 4, 'eight', 3], ['mortar', 2, 'spread', 6]] }, { g: [['spinner', 3, 'spread', 0], ['mirror', 3, 'patrol', 2], ['auger', 3, 'dig', 5], ['hopper', 4, 'hop', 8]] }],
};
export const MINI = { lake: 'kettle', rows: 'cass1', dust: 'winch', night: 'cass2', heart: 'winds' };
export const BOSS = { lake: 'barometer', rows: 'switchyard', dust: 'harrow', night: 'lamplighter', heart: 'rainmaker' };
export const BOSS_NAME = { kettle: 'The Tea Kettle', cass1: 'Cass Vane', winch: 'The Winch', cass2: 'Cass Vane', winds: 'The Four Winds', barometer: 'Old Barometer', switchyard: 'The Switchyard', harrow: 'The Long Harrow', lamplighter: 'The Lamplighter', rainmaker: 'The Rainmaker' };
export const BOSS_HP = { kettle: 70, cass1: 85, winch: 120, cass2: 150, winds: 55, barometer: 190, switchyard: 300, harrow: 190, lamplighter: 270, rainmaker: 380 };
export const ZONE = {
  lake:  { name: 'Dry Lake',    sub: 'White salt, wet patches', col: '#7FD8FF' }, rows: { name: 'Tower Rows', sub: 'Low sun, live wires', col: '#F2A530' }, dust: { name: 'Dust Wall', sub: 'Mind the gap', col: '#D98A4A' },
  night: { name: 'Night Front', sub: 'Moonlight and thunder', col: '#8FA6E8' }, heart: { name: 'Storm Heart', sub: 'It strikes where you are', col: '#F0643C' } };
const Z = (s, z) => s.secret[z], B = (s, b) => s.boss[b] > 0;
export const GOALS = [
  ['first', 'Switched off', 'Knock out ten towers', s => s.kills >= 10], ['steep', 'Nice lean', 'Land 25 slanted shots', s => s.steep >= 25], ['chain4', 'Good rhythm', 'Reach a x4 chain', s => s.bestMult >= 4], ['tip', 'New tip', 'Catch a rod tip', s => s.tips >= 1],
  ['lake', 'Dry Lake is calm', 'Beat Old Barometer', s => B(s, 'barometer')], ['rows', 'The rows are quiet', 'Beat the Switchyard', s => B(s, 'switchyard')], ['dust', 'The dust settles', 'Beat the Long Harrow', s => B(s, 'harrow')], ['night', 'Lights out', 'Beat the Lamplighter', s => B(s, 'lamplighter')],
  ['heart', 'Calm air', 'Beat the Rainmaker', s => B(s, 'rainmaker')], ['sec1', 'Sandwiches', 'Find the basket on the lake', s => Z(s, 'lake')], ['sec2', 'Lemonade', 'Find the basket in the rows', s => Z(s, 'rows')], ['sec3', 'Plum jam', 'Find the basket in the dust', s => Z(s, 'dust')],
  ['sec4', 'Blanket', 'Find the basket in the dark', s => Z(s, 'night')], ['sec5', 'Birthday cake', 'Find the basket in the storm', s => Z(s, 'heart')], ['steep2k', 'Slantwise', 'Land 2,500 slanted shots', s => s.steep >= 2500], ['kills1500', 'Demolition crew', 'Knock out 1,500 towers', s => s.kills >= 1500],
  ['chain8', 'In time', 'Reach the top chain', s => s.bestMult >= 8], ['nohit', 'Not a scratch', 'Clear a place without losing a pennant', s => s.perfectZones >= 1], ['nohit5', 'Feather touch', 'Clear ten places without a loss', s => s.perfectZones >= 10], ['wide4', 'Full fork', 'Bring the forked tip to full', s => s.max.wide],
  ['strong4', 'Heavy metal', 'Bring the iron tip to full', s => s.max.strong], ['homing4', 'Good nose', 'Bring the seeker tip to full', s => s.max.homing], ['clap', 'Thunderclap', 'Let the thunder go', s => s.claps >= 1], ['clap50', 'Loud neighbor', 'Let it go 50 times', s => s.claps >= 50],
  ['skip', 'Skipping stones', 'Knock out 50 towers off wet salt', s => s.skipKills >= 50], ['wire', 'Live wire', 'Knock out 100 towers with a wire', s => s.wireKills >= 100], ['strike', 'Lead the storm', 'Make the storm hit 40 towers', s => s.stormKills >= 40], ['graze', 'Close shave', 'Graze 1,000 shots', s => s.graze >= 1000],
  ['long', 'Long slant', 'Hit from 9 metres at a slant 200 times', s => s.long >= 200], ['onecredit', 'One ticket', 'Finish the story with no continue', s => s.oneCredit >= 1], ['hard', 'Hard flight', 'Finish the story on hard', s => s.finish.hard], ['brutal', 'Worst weather', 'Finish the story on brutal', s => s.finish.brutal],
  ['two', 'Two pilots', 'Beat a boss with a friend', s => s.coopBoss >= 1], ['rush', 'Boss rush', 'Finish the boss rush', s => s.rush > 0], ['rushfast', 'Express', 'Boss rush in under seven minutes', s => s.rush > 0 && s.rush < 420], ['attack', 'Three minutes', 'Score 300,000 in score attack', s => s.attack >= 300000],
  ['nightl', 'Night flight', 'Reach the night loop', s => s.loop >= 1], ['storml', 'Storm flight', 'Reach the storm loop', s => s.loop >= 2], ['million', 'Sky high', 'Score 4,000,000 in one run', s => s.best >= 4000000], ['kills15k', 'Every last one', 'Knock out 15,000 towers', s => s.kills >= 15000],
];
