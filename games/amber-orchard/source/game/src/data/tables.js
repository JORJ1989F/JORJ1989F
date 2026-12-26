// Every number and every wall in Amber Orchard. Produced by Jack Orville Rose Jr
export const RULES = { speed: 14, rise: .25, turn: .15, steady: .62, amberSpeed: 2.7, chewR: .56, chewRate: 9, sapNeed: 6.5, seedSpeed: 21, seedDrill: .7, seedR: .34, shotSpeed: 30, shotEvery: .125, shotChip: .30, chipR: .34, hitR: .26, chain: 2, heal: .34, beatWarn: .8, beatSpeed: 9, beatReach: .62, upEvery: 48, moon: 6, inv: 2 };
export const ZONES = ['grove', 'resin', 'hollow', 'root', 'sky'];
export const ZONE = {
  grove:  { name: 'Outer Grove', sub: 'Chew, charge, line it up', lo: 1.5, hi: 13.3, bend: 0, heal: .75, hazard: 'apple', bpm: 96 },
  resin:  { name: 'Resin Wall', sub: 'The heart has a shutter now', lo: 1.5, hi: 13.2, bend: .0022, heal: .95, hazard: 'drip', bpm: 108 },
  hollow: { name: 'Hollow Tree', sub: 'The amber turns, and your tunnel turns with it', lo: 1.7, hi: 12.7, bend: .0052, heal: 1.0, hazard: 'bucket', bpm: 92 },
  root:   { name: 'Root Core', sub: 'Rings inside rings', lo: 1.4, hi: 13.0, bend: .0050, heal: 1.15, hazard: 'steam', bpm: 116 },
  sky:    { name: 'Blossom Sky', sub: 'All of it, at once', lo: 1.0, hi: 13.5, bend: 0, heal: 1.2, hazard: 'gust', bpm: 128 } };
export const DIFF = {
  easy:   { name: 'Gentle', note: 'More lives, slower shots, sleepy amber', lives: 7, shot: .72, heal: .62, warn: 1.3, rate: .72, lead: 0, need: .85, score: .6 },
  normal: { name: 'Fair', note: 'The way it was meant', lives: 5, shot: 1, heal: 1, warn: 1, rate: 1, lead: 0, need: 1, score: 1 },
  hard:   { name: 'Hard', note: 'They aim where you are going', lives: 4, shot: 1.15, heal: 1.2, warn: .9, rate: 1.25, lead: .7, need: 1, score: 1.5 },
  brutal: { name: 'Brutal', note: 'Pests shoot back as they pop, and the heart dodges', lives: 3, shot: 1.28, heal: 1.3, warn: .85, rate: 1.4, lead: 1, need: 1, revenge: 1, dodge: 1, score: 2.2 } };
export const WEAPON = {
  dust:   { name: 'Dust', note: 'Straight and quick', col: '#FFE9A8', unlock: null },
  wide:   { name: 'Fan', note: 'Three darts, short reach', col: '#8FE3FF', unlock: 'grove' },
  strong: { name: 'Needle', note: 'Slow, heavy, goes through', col: '#FF9A5C', unlock: 'resin' },
  homing: { name: 'Burrs', note: 'They find the pests for you', col: '#A8F08A', unlock: 'hollow' } };
export const CHARM = {
  none:  { name: 'Nothing', note: 'Just wings', unlock: 0 },
  tooth: { name: 'Sweet tooth', note: 'A full seed takes a quarter less amber', unlock: 3 },
  thorn: { name: 'Thorn', note: 'Seeds drill twice as deep', unlock: 7 },
  bell:  { name: 'Little bell', note: 'You hear the heart beat sooner', unlock: 12 },
  patch: { name: 'Patch', note: 'One free bump in every place', unlock: 18 },
  moth:  { name: 'Moonlight', note: 'Moonflowers last twice as long', unlock: 25 } };
export const FOE = { // hp, body size, points
  snip:    { hp: 1, r: .55, s: 100 }, puffer: { hp: 4, r: .75, s: 250 }, patcher: { hp: 2, r: .50, s: 200 }, warden: { hp: 4, r: .70, s: 300 }, lobber: { hp: 4, r: .70, s: 250 },
  borer:   { hp: 5, r: .60, s: 400 }, glim: { hp: 2, r: .55, s: 200 }, spinner: { hp: 7, r: .80, s: 450 }, bobbin: { hp: 4, r: .55, s: 250 }, jar: { hp: 6, r: .80, s: 400 } };
// A wall: s shape, a its sizes, rot turns a second in radians, drift [x,y,speed], h hearts [[path, sizes, hits]], shut [open, closed], beat seconds, p pests [kind, every, most at once, first at], x place
const W = o => ({ rot: 0, beat: 6, x: 0, y: 7.2, ...o });
export const WAVES = {
  grove: [
    W({ s: 'lump', a: [3.6], beat: 0, x: 5, p: [], say: 'first' }),
    W({ s: 'bean', a: [4.6, 2.5], beat: 0, x: -4, p: [['snip', 3.2, 2, 3]] }),
    W({ s: 'tall', a: [2.4, 4.9], x: 4, p: [['snip', 3, 3, 2]], say: 'beat' }),
    W({ s: 'twin', a: [2.9, 3.4], h: [['at', [0, 3.0], 1], ['at', [0, -3.0], 1]], x: 0, beat: 7, p: [['snip', 3.4, 2, 3], ['puffer', 7, 1, 5]] }),
    W({ s: 'lump', a: [4.4], h: [['bob', [0, 1.7, 1.1], 2]], x: -3, p: [['lobber', 6, 1, 3], ['snip', 3, 3, 4]], say: 'apples' }),
    W({ s: 'arch', a: [4.6, 1.9], h: [['at', [0, 1.2], 2]], x: 2, beat: 5.5, p: [['puffer', 6, 2, 2], ['snip', 3, 2, 5]] }),
    W({ s: 'cross', a: [4.9, 1.6], h: [['at', [0, 0], 2]], x: -2, beat: 5.5, p: [['lobber', 5, 2, 2], ['snip', 2.5, 3, 3]] }),
    W({ s: 'stack', a: [3.7, 1.35], h: [['slide', [2.2, 0, .7], 2]], x: 0, beat: 5, p: [['puffer', 6, 1, 2], ['lobber', 6, 1, 4], ['snip', 3, 3, 1]] })],
  resin: [
    W({ s: 'slab', a: [2.3, 5.2], shut: [2.4, 1.5], x: 5, p: [['warden', 5, 1, 3]], say: 'shutter' }),
    W({ s: 'step', a: [4.6, 2.2], shut: [2.2, 1.4], h: [['at', [1.6, -1.6], 2]], x: -4, p: [['patcher', 4, 1, 2], ['snip', 3, 2, 4]], say: 'patcher' }),
    W({ s: 'fork', a: [4.9, 1.5], shut: [2.2, 1.4], h: [['at', [-1.8, 0], 2]], x: 1, p: [['warden', 5, 2, 2], ['lobber', 5, 1, 4]] }),
    W({ s: 'twinslab', a: [1.5, 5.3, 3.0], h: [['at', [-3.0, 1.8], 1], ['at', [3.0, -1.8], 1]], shut: [2.4, 1.2], x: 0, p: [['patcher', 4, 2, 2], ['puffer', 6, 1, 5]] }),
    W({ s: 'dam', a: [5.9, 2.5], shut: [2.0, 1.4], h: [['slide', [3.6, 0, .5], 2]], x: 0, y: 6.4, p: [['warden', 5, 2, 2], ['patcher', 5, 1, 4], ['snip', 3, 2, 3]] }),
    W({ s: 'icicle', a: [4.8, 5.4], shut: [2.0, 1.3], h: [['at', [0, 2.2], 2]], x: 3, beat: 5, p: [['lobber', 5, 2, 2], ['warden', 5, 1, 3]] }),
    W({ s: 'honey', a: [5.2, 1.5], shut: [1.9, 1.3], h: [['at', [0, 0], 3]], x: -3, beat: 5, p: [['patcher', 3.5, 2, 1], ['puffer', 5, 1, 3], ['snip', 3, 2, 4]] }),
    W({ s: 'gate', a: [5.2, 1.7], shut: [1.8, 1.2], h: [['bob', [0, 3.2, .8], 3]], x: 0, beat: 5, p: [['warden', 4, 2, 1], ['lobber', 5, 1, 2], ['patcher', 5, 1, 3]] })],
  hollow: [
    W({ s: 'lump', a: [3.9], rot: .42, x: 0, p: [['glim', 4, 2, 3]], say: 'turns' }),
    W({ s: 'bean', a: [5.0, 2.2], rot: -.5, h: [['at', [0, 0], 2]], x: 3, p: [['glim', 4, 1, 2], ['snip', 3, 2, 3]] }),
    W({ s: 'ring', a: [4.6, 1.8], rot: .55, h: [['at', [0, 0], 2]], x: -2, p: [['borer', 6, 1, 3]], say: 'borer' }),
    W({ s: 'star', a: [5.0, 1.5, 3], rot: .5, h: [['at', [0, 0], 2]], x: 2, beat: 5.5, p: [['borer', 7, 1, 2], ['glim', 4, 2, 4]] }),
    W({ s: 'gap', a: [4.7, 2.0], rot: -.8, shut: [2.4, 1.0], h: [['at', [0, 0], 2]], x: 0, beat: 5.5, p: [['patcher', 4, 2, 2], ['glim', 4, 1, 3], ['snip', 3, 2, 5]] }),
    W({ s: 'eggs', a: [2.5, 2.7], rot: .45, h: [['at', [-2.7, 0], 1], ['at', [2.7, 0], 1], ['at', [0, 0], 1]], x: 0, beat: 5, p: [['borer', 6, 1, 2], ['puffer', 6, 1, 4]] }),
    W({ s: 'spiral', a: [5.0, 1.0], rot: .6, h: [['at', [0, 0], 3]], x: -2, beat: 5, p: [['glim', 3.5, 2, 1], ['warden', 5, 1, 3], ['borer', 8, 1, 5]] }),
    W({ s: 'ring', a: [5.1, 2.1], rot: -.7, shut: [2.2, 1.0], h: [['orbit', [1.0, 1.4], 3]], x: 1, beat: 5, p: [['borer', 6, 2, 1], ['patcher', 5, 1, 3], ['glim', 4, 1, 2]] })],
  root: [
    W({ s: 'double', a: [5.2, 1.1, 2.8, 1.0], rot: .5, h: [['at', [0, 0], 2]], x: 0, p: [['bobbin', 7, 1, 3]], say: 'rings' }),
    W({ s: 'comb', a: [5.2, 1.0], rot: 0, h: [['slide', [3.4, 0, .7], 2]], x: 2, p: [['spinner', 7, 1, 2], ['patcher', 5, 1, 4]] }),
    W({ s: 'star', a: [5.3, 1.2, 5], rot: .7, h: [['at', [0, 0], 2]], x: -2, beat: 5.5, p: [['spinner', 7, 1, 2], ['glim', 4, 2, 3]], say: 'moon', moon: 1 }),
    W({ s: 'eggs', a: [2.3, 3.6], rot: -.55, h: [['at', [-3.6, 0], 1], ['at', [3.6, 0], 1]], shut: [2.1, 1.0], x: 0, beat: 5, p: [['bobbin', 7, 1, 2], ['borer', 6, 1, 4]], moon: 1 }),
    W({ s: 'gap', a: [5.2, 2.6], rot: 1.0, h: [['at', [0, 0], 3]], x: 1, beat: 5, p: [['jar', 8, 1, 2], ['spinner', 8, 1, 4]], moon: 1, say: 'jar' }),
    W({ s: 'double', a: [5.4, 1.3, 2.9, 1.1], rot: -.7, shut: [2.0, 1.0], h: [['at', [0, 0], 3]], x: -1, beat: 5, p: [['spinner', 6, 2, 1], ['patcher', 4, 1, 3]], moon: 1 }),
    W({ s: 'cross', a: [5.6, 1.5], rot: .8, h: [['orbit', [2.6, 1.2], 3]], x: 2, beat: 4.6, p: [['jar', 7, 1, 1], ['bobbin', 7, 1, 3], ['glim', 4, 1, 2]], moon: 1 }),
    W({ s: 'spiral', a: [5.5, 1.05], rot: -.75, shut: [2.0, .9], h: [['at', [0, 0], 3]], x: 0, beat: 4.6, p: [['spinner', 6, 1, 1], ['borer', 6, 1, 2], ['warden', 5, 1, 3]], moon: 1 })],
  sky: [
    W({ s: 'lump', a: [4.0], rot: .5, drift: [7, 2, .35], h: [['at', [0, 0], 2]], p: [['snip', 2.4, 4, 1], ['glim', 4, 1, 3]], say: 'drift' }),
    W({ s: 'arch', a: [5.0, 2.0], rot: -.55, drift: [8, 1, .3], h: [['at', [0, 1.2], 2]], shut: [2.2, 1.0], p: [['warden', 5, 2, 2], ['puffer', 6, 1, 3]] }),
    W({ s: 'eggs', a: [2.4, 4.4], rot: .4, drift: [4, 1.5, .4], h: [['at', [-4.4, 0], 1], ['at', [0, 0], 1], ['at', [4.4, 0], 1]], beat: 5, p: [['bobbin', 7, 1, 2], ['snip', 3, 3, 3]], moon: 1 }),
    W({ s: 'gap', a: [5.0, 2.3], rot: 1.2, drift: [7, 1.4, .3], h: [['at', [0, 0], 3]], beat: 5, p: [['spinner', 7, 1, 2], ['patcher', 4, 2, 1]], moon: 1 }),
    W({ s: 'icicle', a: [5.0, 5.0], rot: .3, drift: [8, 1, .4], shut: [1.9, 1.0], h: [['bob', [0, 1.8, 1.2], 3]], beat: 4.8, p: [['lobber', 4.5, 2, 1], ['borer', 6, 1, 3]], moon: 1 }),
    W({ s: 'double', a: [5.4, 1.2, 2.9, 1.1], rot: .9, drift: [6, 1, .35], h: [['at', [0, 0], 3]], beat: 4.6, p: [['jar', 7, 1, 2], ['spinner', 7, 1, 1], ['snip', 3, 3, 2]], moon: 1 }),
    W({ s: 'star', a: [5.5, 1.4, 4], rot: -.9, drift: [7, 1.2, .4], shut: [1.9, .9], h: [['at', [0, 0], 3]], beat: 4.4, p: [['warden', 4, 2, 1], ['bobbin', 7, 1, 2], ['glim', 4, 1, 3]], moon: 1 }),
    W({ s: 'spiral', a: [5.6, 1.15], rot: .95, drift: [6, 1, .4], h: [['orbit', [.8, 1.4], 4]], beat: 4.4, p: [['spinner', 6, 1, 1], ['borer', 6, 1, 2], ['jar', 8, 1, 4], ['patcher', 5, 1, 3]], moon: 1 })] };
export const MINI = { grove: 'grader', resin: 'quill', hollow: 'weevil', root: 'quill2', sky: 'frostfan' };
export const BOSS = { grove: 'press', resin: 'damkeeper', hollow: 'grandfather', root: 'boilerman', sky: 'greatheart' };
export const BOSS_NAME = { grader: 'The Grader', press: 'Old Press', quill: 'Quill', damkeeper: 'The Dam Keeper', weevil: 'The Weevil', grandfather: 'The Grandfather', quill2: 'Quill, again', boilerman: 'The Boilerman', frostfan: 'The Frost Fan', greatheart: 'The Great Heart' };
export const RUSH = ['grader', 'press', 'quill', 'damkeeper', 'weevil', 'grandfather', 'quill2', 'boilerman', 'frostfan', 'greatheart'];
// Goals: id, name, what to do, test
const G = (id, n, t, f) => [id, n, t, f];
export const GOALS = [
  G('first', 'First bite', 'Break your first wall', s => s.walls >= 1), G('w25', 'Healthy appetite', 'Break 25 walls', s => s.walls >= 25), G('w100', 'Second breakfast', 'Break 100 walls', s => s.walls >= 100), G('w400', 'Third breakfast', 'Break 400 walls', s => s.walls >= 400),
  G('p100', 'Pest control', 'Pop 100 pests', s => s.kills >= 100), G('p1000', 'Pest manager', 'Pop 1,000 pests', s => s.kills >= 1000), G('p5000', 'Pest department', 'Pop 5,000 pests', s => s.kills >= 5000),
  G('clean10', 'Tidy', 'Land 10 clean seeds', s => s.clean >= 10), G('clean100', 'Very tidy', 'Land 100 clean seeds', s => s.clean >= 100), G('long10', 'From over there', 'Land 10 seeds from 11 metres or more', s => s.long >= 10), G('long75', 'From way over there', 'Land 75 long seeds', s => s.long >= 75),
  G('row5', 'In a row', 'Land 5 seeds running without a miss', s => s.bestRow >= 5), G('row15', 'In a long row', 'Land 15 seeds running', s => s.bestRow >= 15), G('row40', 'Never wastes a seed', 'Land 40 seeds running', s => s.bestRow >= 40),
  G('m4', 'Humming', 'Reach a times 4 chain', s => s.bestMult >= 4), G('m8', 'Whole choir', 'Reach a times 8 chain', s => s.bestMult >= 8), G('skew', 'Shish kebab', 'One seed through 3 pests', s => s.bestSkewer >= 3), G('eat100', 'Bottomless', 'Eat 100 square metres of amber', s => s.eaten >= 100), G('eat2k', 'Still hungry', 'Eat 2,000 square metres of amber', s => s.eaten >= 2000),
  G('graze', 'Close shave', 'Brush past 200 shots', s => s.graze >= 200), G('catch', 'Boomerang', 'Catch a seed that bounced off a shutter', s => s.catches >= 1), G('borrow', 'Borrowed tunnel', 'Win through a tunnel something else dug', s => s.borrowed >= 1), G('moon', 'Lunch by moonlight', 'Break 10 walls in moon form', s => s.moonWalls >= 10),
  ...ZONES.map(z => G('b_' + z, { grove: 'Pressed on', resin: 'Dam good', hollow: 'About time', root: 'Let off steam', sky: 'Breakfast' }[z], `Beat ${BOSS_NAME[BOSS[z]]}`, s => s.boss[BOSS[z]] > 0)),
  G('quill', 'After you', 'Beat Quill both times', s => s.boss.quill > 0 && s.boss.quill2 > 0), G('secrets', 'Nosy', 'Find the hidden apple in all five places', s => Object.keys(s.secret).length >= 5), G('hard', 'Hard shell', 'Finish on Hard', s => s.finish.hard || s.finish.brutal), G('brutal', 'Unreasonable', 'Finish on Brutal', s => s.finish.brutal), G('one', 'One sitting', 'Finish with one credit', s => s.oneCredit > 0),
  G('perfect', 'Not a scratch', 'Clear a whole place without being hit', s => s.perfectZones >= 1), G('perfect5', 'Untouchable', 'Clear five places without being hit', s => s.perfectZones >= 5), G('rush', 'In a rush', 'Finish the boss rush', s => s.rush > 0), G('rush8', 'In a real rush', 'Finish the boss rush under 9 minutes', s => s.rush > 0 && s.rush < 540), G('attack', 'Three busy minutes', 'Score 150,000 in Score attack', s => s.attack >= 150000), G('loop', 'Round again', 'Reach the second lap of Endless', s => s.loop >= 1), G('coop', 'Family outing', 'Beat a boss with two players', s => s.coopBoss >= 1)];
