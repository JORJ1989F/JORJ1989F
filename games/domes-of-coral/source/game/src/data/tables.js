// Every number, wave and name in Domes of Coral. Produced by Jack Orville Rose Jr
export const RULES = {
  shellSpeed: 25, gunCool: .30, autoCool: .125, lean: 26, leanRate: 7, help: .06, chainT: 2, chainStep: 5, maxMult: 8, burstR: .55, domeHP: 8, crackAt: 4, jam: 2.2,
  mendCost: 1, relight: 6, whaleNeed: 26, whaleDmg: 14, upMin: 40, upMax: 56, lanes: [.835, .70, .575, .455], passGap: .55, crossT: .4, stay: 3,
};
export const GUNS = [{ x: -8.85, y: 3.3, a: 36 }, { x: 0, y: 4.44, a: 0 }, { x: 8.85, y: 3.3, a: -36 }];
// the city: every dome is a life, a helper and one note of the music
export const DOMES = [
  { id: 'nursery', name: 'Nursery', x: -11.25, y: 2.72, r: 1.12, perk: 'Chains last longer', note: 0 },
  { id: 'bakery', name: 'Bakery', x: -6.35, y: 2.42, r: 1.15, perk: 'Guns load faster', note: 4 },
  { id: 'library', name: 'Library', x: -3.25, y: 2.24, r: 1.08, perk: 'Shows where trawlers will go', note: 7 },
  { id: 'lantern', name: 'Lantern Hall', x: 0, y: 2.24, r: 1.32, perk: 'Shells bend to near targets', note: 9 },
  { id: 'garden', name: 'Greenhouse', x: 3.25, y: 2.24, r: 1.08, perk: 'Mends one crack for free', note: 12 },
  { id: 'workshop', name: 'Workshop', x: 6.35, y: 2.42, r: 1.15, perk: 'New shells come sooner', note: 16 },
  { id: 'belfry', name: 'Bell House', x: 11.25, y: 2.72, r: 1.12, perk: 'The whale answers sooner', note: 19 },
];
export const ZONES = ['kelp', 'garden', 'reactor', 'trench', 'storm'];
export const ZONE = {
  kelp: { name: 'Kelp Gate', sub: 'The tide turns. Watch your shells drift.', short: 'The tide pushes your shells' },
  garden: { name: 'Glass Gardens', sub: 'Shoot through a lens and one shell becomes three.', short: 'Lenses split your shells' },
  reactor: { name: 'Reactor Dome', sub: 'Fire on the pulse for heavy shells.', short: 'Fire on the pulse' },
  trench: { name: 'Trench Wall', sub: 'Shoot the shelves down. Call the whale.', short: 'Drop the shelves, call the whale' },
  storm: { name: 'Surface Storm', sub: 'Lightning takes the highest boat.', short: 'Lightning takes the highest boat' },
};
export const SHELL = {
  pearl: { name: 'Pearl', note: 'Quick and straight', dmg: 1, speed: 1, cool: 1, col: '#CFE8F2', unlock: null },
  spray: { name: 'Spray', note: 'Three at once, close range', dmg: .62, speed: .96, cool: 1.12, col: '#7FE7D0', unlock: 'kelp' },
  anvil: { name: 'Anvil', note: 'Slow, heavy, goes through nets', dmg: 2.6, speed: .80, cool: 1.75, col: '#FFE14D', unlock: 'garden' },
  seeker: { name: 'Seeker', note: 'Turns toward boats', dmg: .8, speed: .74, cool: 1.15, col: '#F58A72', unlock: 'reactor' },
};
export const CHARM = {
  none: { name: 'Empty shelf', note: 'Nothing extra', unlock: 0 },
  jar: { name: 'Jar of glass', note: 'Start with 6 glass', unlock: 5 },
  spring: { name: 'Spare spring', note: 'Jammed guns clear in half the time', unlock: 10 },
  shell: { name: 'Whale shell', note: 'Start each place with half a call', unlock: 16 },
  mirror: { name: 'Hand mirror', note: 'Crossfire scores double', unlock: 23 },
  candle: { name: 'Night candle', note: 'The last dome cannot fall for 5 seconds', unlock: 31 },
};
export const DIFF = {
  easy: { name: 'Calm water', note: 'Slower boats, soft hits', sp: .80, fire: .60, hp: .8, dmg: .5, passes: 4, warn: 1.4, score: .7, glass: 1.4 },
  normal: { name: 'Rough water', note: 'The way it was meant', sp: 1, fire: 1, hp: 1, dmg: 1, passes: 4, warn: 1, score: 1, glass: 1 },
  hard: { name: 'Deep water', note: 'Faster, and they lead their shots', sp: 1.16, fire: 1.35, hp: 1.15, dmg: 1, passes: 4, warn: .85, score: 1.5, glass: .9, lead: 1 },
  brutal: { name: 'Black water', note: 'They dodge, trick you and skip a pass', sp: 1.2, fire: 1.55, hp: 1.15, dmg: 1, passes: 3, warn: .75, score: 2.2, glass: .85, lead: 1, sly: 1 },
};
// ten boats. s: score, g: glass, r: honest hit size, sp: speed
export const FOE = {
  putter: { name: 'Putter', hp: 1, s: 100, g: 1, r: .55, sp: 4.3, fire: 2.6 },
  netter: { name: 'Netter', hp: 2, s: 180, g: 1, r: .58, sp: 3.7, fire: 3.4 },
  lamper: { name: 'Lamper', hp: 2, s: 200, g: 1, r: .56, sp: 3.9, fire: 2.3 },
  shellback: { name: 'Shellback', hp: 3, s: 260, g: 2, r: .66, sp: 3.4, fire: 3 },
  drill: { name: 'Drill', hp: 1, s: 220, g: 1, r: .46, sp: 5.6, fire: 99 },
  strewer: { name: 'Strewer', hp: 3, s: 280, g: 2, r: .64, sp: 3.0, fire: 1.7 },
  magnet: { name: 'Lodestone', hp: 5, s: 320, g: 2, r: .62, sp: 3.0, fire: 3.6 },
  bellows: { name: 'Bellows', hp: 3, s: 300, g: 2, r: .62, sp: 2.9, fire: 3.4 },
  tug: { name: 'Tug', hp: 2, s: 240, g: 2, r: .50, sp: 3.2, fire: 4 },
  harpoon: { name: 'Harpooner', hp: 3, s: 340, g: 2, r: .60, sp: 3.5, fire: 4.4 },
};
// waves: [seconds, boat, how many, gap, path, side, first lane]. side 0 = take turns
export const WAVES = {
  kelp: [
    [[0, 'putter', 3, 1.5, 'sway', 1]],
    [[0, 'putter', 3, .9, 'arc', -1], [4.5, 'putter', 3, .9, 'arc', 1]],
    [[0, 'putter', 4, 1.0, 'weave', 0], [6, 'netter', 1, 0, 'sway', 1]],
    [[0, 'netter', 2, 3.2, 'sway', 0], [2.5, 'putter', 4, .8, 'loop', -1]],
    [[0, 'drill', 2, 2.2, 'sway', 0], [4, 'putter', 5, .7, 'arc', 1], [8, 'netter', 1, 0, 'dip', -1]],
    [[0, 'putter', 5, .6, 'loop', 0], [5, 'drill', 3, 1.4, 'sway', 0]],
    [[0, 'netter', 2, 2, 'weave', 0], [2, 'putter', 6, .7, 'step', 0], [9, 'drill', 2, 1, 'sway', 0]],
    [[0, 'putter', 6, .5, 'arc', 1], [4, 'putter', 6, .5, 'loop', -1], [9, 'netter', 2, 1.5, 'sway', 0], [11, 'drill', 2, .8, 'sway', 0]],
  ],
  garden: [
    [[0, 'lamper', 2, 2.6, 'sway', 0], [3, 'putter', 3, .9, 'arc', 1]],
    [[0, 'shellback', 1, 0, 'sway', 1], [5, 'shellback', 1, 0, 'sway', -1]],
    [[0, 'shellback', 2, 3, 'sway', 0], [2, 'lamper', 2, 3, 'weave', 0]],
    [[0, 'netter', 1, 0, 'sway', 1], [.9, 'lamper', 2, 1.1, 'sway', 1], [7, 'putter', 5, .6, 'loop', -1]],
    [[0, 'shellback', 2, 1.4, 'dip', 1], [4, 'drill', 3, 1.3, 'sway', 0], [8, 'lamper', 3, 1.6, 'arc', 0]],
    [[0, 'lamper', 4, 1.2, 'loop', 0], [6, 'shellback', 2, 1.5, 'step', 0]],
    [[0, 'netter', 2, 3, 'sway', 0], [1.2, 'shellback', 2, 3, 'sway', 0], [8, 'putter', 6, .5, 'weave', 0]],
    [[0, 'lamper', 3, 1, 'arc', 1], [4, 'shellback', 3, 1.8, 'sway', 0], [9, 'drill', 4, .9, 'sway', 0], [12, 'lamper', 2, 1, 'dip', -1]],
  ],
  reactor: [
    [[0, 'magnet', 1, 0, 'sway', 1], [2.5, 'putter', 4, .9, 'arc', 0]],
    [[0, 'strewer', 1, 0, 'sway', -1], [5, 'putter', 4, .7, 'loop', 1]],
    [[0, 'strewer', 2, 5, 'sway', 0], [3, 'drill', 3, 1.6, 'sway', 0]],
    [[0, 'magnet', 1, 0, 'weave', 1], [1.2, 'lamper', 3, 1.4, 'sway', 1], [8, 'shellback', 2, 1.6, 'sway', 0]],
    [[0, 'strewer', 2, 3, 'arc', 0], [4, 'magnet', 1, 0, 'dip', -1], [6, 'putter', 6, .6, 'step', 0]],
    [[0, 'lamper', 4, .9, 'loop', 0], [5, 'strewer', 2, 2.4, 'sway', 0]],
    [[0, 'magnet', 2, 4, 'sway', 0], [2, 'drill', 4, 1.2, 'sway', 0], [8, 'shellback', 2, 1.4, 'arc', 0]],
    [[0, 'strewer', 2, 2, 'sway', 0], [3, 'magnet', 1, 0, 'sway', 1], [5, 'lamper', 4, .8, 'weave', 0], [10, 'drill', 4, .8, 'sway', 0]],
  ],
  trench: [
    [[0, 'harpoon', 1, 0, 'sway', 1], [4, 'putter', 5, .7, 'loop', -1]],
    [[0, 'tug', 1, 0, 'sway', -1], [6, 'tug', 1, 0, 'sway', 1]],
    [[0, 'harpoon', 2, 3, 'sway', 0], [3, 'lamper', 3, 1.2, 'arc', 0], [9, 'drill', 3, 1, 'sway', 0]],
    [[0, 'tug', 2, 4, 'sway', 0], [2, 'netter', 2, 3, 'weave', 0], [8, 'putter', 6, .5, 'arc', 1]],
    [[0, 'bellows', 1, 0, 'sway', 1], [2, 'harpoon', 2, 3, 'sway', 0], [8, 'shellback', 2, 1.4, 'dip', 0], [10, 'drill', 3, 1, 'sway', 0]],
    [[0, 'lamper', 5, .8, 'loop', 0], [5, 'strewer', 2, 2, 'sway', 0], [8, 'harpoon', 1, 0, 'sway', 0]],
    [[0, 'tug', 2, 3, 'arc', 0], [3, 'magnet', 1, 0, 'sway', 1], [5, 'drill', 5, .9, 'sway', 0]],
    [[0, 'harpoon', 2, 2, 'sway', 0], [3, 'shellback', 3, 1.4, 'step', 0], [7, 'bellows', 1, 0, 'sway', -1], [9, 'lamper', 4, .8, 'weave', 0], [13, 'tug', 1, 0, 'sway', 0]],
  ],
  storm: [
    [[0, 'putter', 7, .55, 'weave', 0], [4, 'bellows', 1, 0, 'sway', 1]],
    [[0, 'harpoon', 2, 3, 'sway', 0], [2, 'strewer', 2, 3, 'arc', 0], [7, 'drill', 4, .9, 'sway', 0]],
    [[0, 'magnet', 2, 5, 'sway', 0], [2, 'lamper', 4, .9, 'loop', 0], [8, 'tug', 2, 2, 'sway', 0]],
    [[0, 'shellback', 3, 1.3, 'sway', 0], [2, 'netter', 2, 3, 'sway', 0], [6, 'putter', 8, .45, 'step', 0]],
    [[0, 'bellows', 2, 6, 'sway', 0], [2, 'harpoon', 2, 3, 'weave', 0], [6, 'drill', 5, .7, 'sway', 0], [9, 'strewer', 2, 1.5, 'sway', 0]],
    [[0, 'lamper', 5, .7, 'arc', 0], [4, 'tug', 2, 2, 'sway', 0], [8, 'magnet', 2, 2, 'dip', 0]],
    [[0, 'shellback', 4, 1.1, 'loop', 0], [4, 'harpoon', 3, 2, 'sway', 0], [9, 'drill', 5, .6, 'sway', 0]],
    [[0, 'putter', 8, .4, 'loop', 0], [3, 'strewer', 2, 2, 'sway', 0], [5, 'bellows', 1, 0, 'sway', 0], [7, 'harpoon', 2, 1.5, 'arc', 0], [10, 'lamper', 5, .6, 'weave', 0], [13, 'tug', 2, 1.5, 'sway', 0]],
  ],
};
export const BOSS = { kelp: ['reels', 'marrow'], garden: ['glazier', 'longarm'], reactor: ['pump', 'clinker'], trench: ['gulp', 'ladder'], storm: ['gulp2', 'haul'] };
export const BOSS_NAME = { reels: 'The Twin Reels', marrow: 'The Marrowbone', glazier: 'The Glazier', longarm: 'The Long Arm', pump: 'Pump Number Nine', clinker: 'The Clinker', gulp: "Varga's Gulp", ladder: 'The Ladderback', gulp2: 'The Gulp Returns', haul: 'The Great Haul' };
export const BOSS_TIP = { reels: 'Shoot over the net or under it', marrow: 'Hit the anchor to swing it back', glazier: 'Break the mirrors first', longarm: 'Shoot the claw before it lifts a dome', pump: 'Only the open valve can be hurt', clinker: 'It hides behind the core', gulp: 'Fire when the pouch is open', ladder: 'Cut the buckets from the tail', gulp2: 'He has two harpoons now', haul: 'Push it back up' };
export const BOSS_HP = { reels: 26, marrow: 125, glazier: 88, longarm: 190, pump: 32, clinker: 165, gulp: 92, ladder: 150, gulp2: 130, haul: 230 };
// each place is a little quicker and busier than the last
export const RAMP = { fire: [.85, 1.45, 1.9, 2.2, 2.4], sp: [.94, 1.03, 1.1, 1.14, 1.18], warn: [1.35, 1.1, 1, 1, 1] };
// forty lamps on the string: [id, name, what to do, test]
export const GOALS = [
  ['first', 'First catch', 'Sink one trawler', s => s.kills >= 1], ['k100', 'Clear water', 'Sink 100 trawlers', s => s.kills >= 100], ['k500', 'Quiet reef', 'Sink 500 trawlers', s => s.kills >= 500], ['k2000', 'Nobody fishes here', 'Sink 2,000 trawlers', s => s.kills >= 2000],
  ['high25', 'Early bird', 'Sink 25 on their first pass', s => s.high >= 25], ['high250', 'Not even close', 'Sink 250 on their first pass', s => s.high >= 250], ['x10', 'Two at once', '10 crossfires', s => s.cross >= 10], ['x100', 'Needle and thread', '100 crossfires', s => s.cross >= 100],
  ['m4', 'On a roll', 'Reach a x4 chain', s => s.bestMult >= 4], ['m8', 'Unbroken', 'Reach a x8 chain', s => s.bestMult >= 8], ['shot200', 'Umbrella', 'Shoot down 200 of their shots', s => s.shotDown >= 200], ['shot2000', 'Roof over the reef', 'Shoot down 2,000 of their shots', s => s.shotDown >= 2000],
  ['relit1', 'Light it again', 'Relight a dome', s => s.relit >= 1], ['relit20', 'Glassblower', 'Relight 20 domes', s => s.relit >= 20], ['rope10', 'Cut loose', 'Cut 10 harpoon ropes', s => s.ropes >= 10], ['barge10', 'Drop it', 'Break 10 falling barges', s => s.barges >= 10],
  ['stern25', 'From behind', 'Sink 25 Shellbacks', s => (s.by?.shellback || 0) >= 25], ['drill50', 'Too slow', 'Sink 50 Drills', s => (s.by?.drill || 0) >= 50], ['mine20', 'Chain of bangs', 'Sink 20 boats with their own mines', s => s.mines >= 20], ['lens50', 'Three for one', 'Split 50 shells in a lens', s => s.lens >= 50],
  ['pulse50', 'On the beat', 'Fire 50 shells on the pulse', s => s.pulse >= 50], ['shelf5', 'Rockfall', 'Sink 5 boats with a shelf', s => s.shelf >= 5], ['bolt10', 'Lightning rod', 'Let lightning sink 10 boats', s => s.bolt >= 10], ['whale5', 'Old friend', 'Call the whale 5 times', s => s.whales >= 5],
  ['bkelp', 'Gate held', 'Beat the Marrowbone', s => s.boss?.marrow > 0], ['bgarden', 'Hands off', 'Beat the Long Arm', s => s.boss?.longarm > 0], ['breactor', 'Cooled down', 'Beat the Clinker', s => s.boss?.clinker > 0], ['btrench', 'Off the wall', 'Beat the Ladderback', s => s.boss?.ladder > 0], ['bstorm', 'Hidden for good', 'Beat the Great Haul', s => s.boss?.haul > 0],
  ['whole1', 'Not a scratch', 'Clear a place with every dome whole', s => s.whole >= 1], ['whole5', 'Seven lights', 'Clear 5 places with every dome whole', s => s.whole >= 5], ['last1', 'Down to one', 'Clear a place with one dome left', s => s.last >= 1], ['bells', 'Five bells', 'Find the lost bell in every place', s => Object.keys(s.secret || {}).length >= 5],
  ['one', 'One credit', 'Finish the story without a continue', s => s.oneCredit >= 1], ['hard', 'Deep water', 'Finish the story on Deep water', s => s.finish?.hard || s.finish?.brutal], ['brutal', 'Black water', 'Finish the story on Black water', s => s.finish?.brutal],
  ['rush', 'All ten', 'Finish the boss rush', s => s.rush > 0], ['attack', 'Three good minutes', 'Score 300,000 in score attack', s => s.attack >= 300000], ['loop', 'Night shift', 'Reach the night reef', s => s.loop >= 1], ['loop2', 'Storm shift', 'Reach the storm reef', s => s.loop >= 2],
];
