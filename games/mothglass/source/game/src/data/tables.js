// Mothglass numbers and levels. Everything a modder may want to change lives here.
// Produced by Jack Orville Rose Jr
export const ZONES = ['quay', 'chapel', 'icearch', 'blacksea', 'lantern'];
export const RULES = {
  move: 9, slow: 0.45, drag: 34, hitR: 0.17, cartScale: 0.98, invuln: 2.2, chainTime: 2.0, chainStep: 6, chainMax: 8,
  fireRate: 8, boltSpeed: 25, fuseBeats: 14, cleanBeats: 1.6, beaconNeed: 22, beaconTime: 3.0, pickFall: 1.9, warn: 0.7,
  contactR: 0.29, scale: 1.18,
};
export const DIFF = {
  easy:   { name: 'Easy',   note: 'More panes, slower shots.', panes: 6, shot: 0.72, fire: 0.55, hp: 0.75, dive: 1.6, fuse: 1.4, supply: 1.35, lead: 0, warn: 1.35, max: 5, bonus: 0.6 },
  normal: { name: 'Normal', note: 'The watch as it was meant.', panes: 5, shot: 1.0, fire: 1.0, hp: 1.0, dive: 1.0, fuse: 1.0, supply: 1.0, lead: 0, warn: 1.0, max: 8, bonus: 1.0 },
  hard:   { name: 'Hard',   note: 'They aim ahead of you.', panes: 4, shot: 1.14, fire: 1.35, hp: 1.12, dive: 0.78, fuse: 0.85, supply: 0.9, lead: 0.55, warn: 0.9, max: 11, bonus: 1.5 },
  brutal: { name: 'Brutal', note: 'New habits: they dive in pairs, fuse fast and shed glass.', panes: 3, shot: 1.2, fire: 1.55, hp: 1.12, dive: 0.62, fuse: 0.5, supply: 0.8, lead: 0.9, warn: 0.8, max: 15, bonus: 2.2, habits: true },
};
export const LENS = {
  clear:  { name: 'Clear lens',  note: 'One straight, honest beam.', col: '#FFE14D', unlock: null },
  wide:   { name: 'Wide lens',   note: 'Fans out. Good for halves.', col: '#58C4F2', unlock: 'quay' },
  strong: { name: 'Strong lens', note: 'Slow, heavy, goes through.', col: '#F0643C', unlock: 'chapel' },
  homing: { name: 'Seeker lens', note: 'Curls toward the nearest moth.', col: '#7FE0A0', unlock: 'icearch' },
};
export const CHARM = {
  none:    { name: 'Empty hook',   note: 'Nothing. Just nerve.', unlock: 0 },
  putty:   { name: 'Glazier putty', note: 'Start with one more pane.', unlock: 2 },
  bell:    { name: 'Little bell',  note: 'Chains last a second longer.', unlock: 5 },
  magnet:  { name: 'Horseshoe',    note: 'Lenses drift toward you.', unlock: 9 },
  tuning:  { name: 'Tuning fork',  note: 'Halves take longer to fuse.', unlock: 14 },
  match:   { name: 'Storm match',  note: 'The big beam charges faster.', unlock: 20 },
};
// hp to split or break, hp of a half, score, wing size in metres
export const MOTH = {
  pane:    { hp: 1, half: 1, score: 100, size: 1.75, splits: true,  every: 6, body: 'body_a', glass: '#f2a530' },
  lancet:  { hp: 2, half: 0, score: 150, size: 1.65, splits: false, every: 0, body: 'body_b', glass: '#e42048' },
  shutter: { hp: 3, half: 1, score: 220, size: 1.95, splits: true,  every: 4, body: 'body_c', glass: '#2ec29a' },
  censer:  { hp: 3, half: 1, score: 240, size: 1.90, splits: true,  every: 4, body: 'body_c', glass: '#8a46e0' },
  diptych: { hp: 2, half: 0, score: 180, size: 1.60, splits: false, every: 6, body: 'body_a', glass: '#e6edf5' },
  rime:    { hp: 4, half: 0, score: 260, size: 1.95, splits: false, every: 6, body: 'body_d', glass: '#a8dcf0' },
  prism:   { hp: 2, half: 1, score: 260, size: 1.85, splits: 'three', every: 5, body: 'body_d', glass: '#ffffff' },
  gleaner: { hp: 5, half: 0, score: 500, size: 1.80, splits: false, every: 0, body: 'body_a', glass: '#b8a030' },
  mirror:  { hp: 3, half: 1, score: 300, size: 1.90, splits: true,  every: 5, body: 'body_c', glass: '#cfd8e4' },
  cinder:  { hp: 2, half: 0, score: 200, size: 1.60, splits: false, every: 0, body: 'body_b', glass: '#ff5a1a' },
  mote:    { hp: 1, half: 0, score: 90,  size: 1.05, splits: false, every: 4, body: 'body_b', glass: '#ffffff' },
};
// g: groups [type, count, flight pattern, entry side, start beat, phase], dive: [beats between, how many at once, style]
export const WAVES = {
  quay: [
    { g: [['pane', 5, 'drift', 'top', 0, 0]], dive: [9, 1, 'plunge'], teach: 'split' },
    { g: [['pane', 7, 'wheel', 'left', 0, 0]], dive: [7, 1, 'swoop'], teach: 'fuse' },
    { g: [['pane', 4, 'drift', 'top', 0, 0], ['lancet', 4, 'comb', 'right', 3, 0]], dive: [6, 1, 'plunge'], drop: true },
    { g: [['pane', 6, 'eight', 'both', 0, 0], ['lancet', 3, 'comb', 'top', 5, .5]], dive: [6, 1, 'swoop'] },
    { g: [['pane', 9, 'comet', 'left', 0, 0]], dive: [5, 2, 'scissor'], hang: 2 },
    { g: [['lancet', 6, 'cross', 'both', 0, 0], ['pane', 5, 'drift', 'top', 4, 0]], dive: [5, 1, 'plunge'], drop: true },
    { g: [['cinder', 4, 'pendulum', 'top', 0, 0], ['pane', 6, 'wheel', 'right', 2, 0]], dive: [5, 1, 'swoop'], hang: 1 },
    { g: [['pane', 10, 'helix', 'both', 0, 0], ['lancet', 3, 'comb', 'top', 8, 0]], dive: [4, 2, 'scissor'] },
  ],
  chapel: [
    { g: [['shutter', 3, 'accordion', 'top', 0, 0], ['pane', 4, 'drift', 'left', 3, 0]], dive: [6, 1, 'swoop'], teach: 'shutter' },
    { g: [['shutter', 3, 'cover', 'top', 0, 0], ['lancet', 5, 'comb', 'top', 2, 0]], dive: [5, 1, 'plunge'] },
    { g: [['censer', 3, 'pendulum', 'both', 0, 0], ['pane', 5, 'wheel', 'top', 4, 0]], dive: [6, 1, 'swoop'], drop: true },
    { g: [['shutter', 4, 'cover', 'both', 0, 0], ['censer', 3, 'pendulum', 'top', 4, .5]], dive: [6, 1, 'plunge'] },
    { g: [['censer', 4, 'eight', 'left', 0, 0], ['lancet', 5, 'cross', 'both', 4, 0]], dive: [4, 1, 'swoop'] },
    { g: [['gleaner', 1, 'roam', 'right', 6, 0], ['shutter', 4, 'accordion', 'top', 0, 0], ['pane', 5, 'comet', 'left', 3, 0]], dive: [5, 1, 'swoop'], drop: true, teach: 'thief' },
    { g: [['censer', 5, 'spiral', 'top', 0, 0], ['shutter', 2, 'cover', 'both', 4, 0]], dive: [4, 1, 'plunge'] },
    { g: [['shutter', 5, 'helix', 'both', 0, 0], ['censer', 3, 'pendulum', 'top', 3, 0], ['lancet', 3, 'comb', 'top', 8, 0]], dive: [4, 2, 'scissor'] },
  ],
  icearch: [
    { g: [['rime', 4, 'pendulum', 'top', 0, 0], ['pane', 4, 'drift', 'top', 4, 0]], dive: [6, 1, 'plunge'] },
    { g: [['prism', 4, 'wheel', 'top', 0, 0]], dive: [6, 1, 'loop'] },
    { g: [['rime', 4, 'accordion', 'both', 0, 0], ['lancet', 5, 'comb', 'top', 3, 0]], dive: [5, 1, 'plunge'], drop: true },
    { g: [['prism', 5, 'eight', 'left', 0, 0], ['rime', 2, 'pendulum', 'top', 5, 0]], dive: [5, 1, 'loop'] },
    { g: [['cinder', 6, 'comet', 'right', 0, 0], ['prism', 3, 'drift', 'top', 4, 0]], dive: [3, 1, 'plunge'] },
    { g: [['gleaner', 1, 'roam', 'left', 5, 0], ['rime', 5, 'spiral', 'top', 0, 0], ['pane', 4, 'wheel', 'top', 3, 0]], dive: [5, 1, 'swoop'], drop: true },
    { g: [['prism', 5, 'bloom', 'top', 0, 0], ['lancet', 5, 'cross', 'both', 5, 0]], dive: [4, 1, 'loop'] },
    { g: [['rime', 5, 'helix', 'both', 0, 0], ['prism', 3, 'wheel', 'top', 3, 0], ['cinder', 3, 'pendulum', 'top', 8, 0]], dive: [4, 2, 'scissor'] },
  ],
  blacksea: [
    { g: [['diptych', 6, 'pairs', 'both', 0, 0]], dive: [6, 2, 'wire'], teach: 'beacon' },
    { g: [['censer', 5, 'comet', 'left', 0, 0], ['cinder', 4, 'pendulum', 'top', 3, 0]], dive: [4, 1, 'swoop'] },
    { g: [['diptych', 6, 'cross', 'both', 0, 0], ['rime', 3, 'drift', 'top', 4, 0]], dive: [5, 2, 'wire'], drop: true },
    { g: [['cinder', 7, 'waterfall', 'top', 0, 0], ['shutter', 3, 'cover', 'top', 4, 0]], dive: [3, 1, 'plunge'] },
    { g: [['prism', 4, 'bloom', 'top', 0, 0], ['diptych', 4, 'pairs', 'both', 4, 0]], dive: [4, 2, 'loop'] },
    { g: [['gleaner', 2, 'roam', 'both', 5, 0], ['censer', 5, 'eight', 'top', 0, 0], ['pane', 5, 'comet', 'right', 3, 0]], dive: [4, 1, 'swoop'], drop: true },
    { g: [['diptych', 8, 'helix', 'both', 0, 0], ['cinder', 4, 'pendulum', 'top', 4, 0]], dive: [4, 2, 'wire'] },
    { g: [['rime', 4, 'accordion', 'top', 0, 0], ['cinder', 6, 'waterfall', 'top', 3, 0], ['censer', 3, 'spiral', 'both', 6, 0]], dive: [3, 2, 'scissor'] },
  ],
  lantern: [
    { g: [['mirror', 4, 'wheel', 'top', 0, 0], ['pane', 5, 'drift', 'top', 4, 0]], dive: [5, 1, 'swoop'], teach: 'mirror' },
    { g: [['mirror', 3, 'cover', 'top', 0, 0], ['prism', 4, 'bloom', 'top', 3, 0]], dive: [5, 1, 'loop'] },
    { g: [['diptych', 6, 'pairs', 'both', 0, 0], ['shutter', 3, 'accordion', 'top', 3, 0]], dive: [4, 2, 'wire'], drop: true },
    { g: [['cinder', 5, 'waterfall', 'top', 0, 0], ['mirror', 4, 'eight', 'both', 3, 0]], dive: [3, 1, 'plunge'] },
    { g: [['censer', 4, 'spiral', 'top', 0, 0], ['rime', 3, 'pendulum', 'top', 3, 0], ['lancet', 5, 'cross', 'both', 7, 0]], dive: [4, 1, 'swoop'] },
    { g: [['gleaner', 2, 'roam', 'both', 4, 0], ['prism', 5, 'comet', 'left', 0, 0], ['shutter', 3, 'cover', 'top', 4, 0]], dive: [4, 1, 'loop'], drop: true },
    { g: [['mirror', 5, 'helix', 'both', 0, 0], ['diptych', 6, 'pairs', 'top', 4, 0]], dive: [4, 2, 'wire'] },
    { g: [['pane', 6, 'bloom', 'top', 0, 0], ['prism', 3, 'wheel', 'top', 3, 0], ['cinder', 4, 'waterfall', 'top', 6, 0], ['shutter', 2, 'cover', 'both', 9, 0]], dive: [3, 2, 'scissor'] },
  ],
};
export const MINI = { quay: 'foreman', chapel: 'vesper1', icearch: 'oldrime', blacksea: 'vesper2', lantern: 'sisters' };
export const BOSS = { quay: 'saltwing', chapel: 'choir', icearch: 'larva', blacksea: 'emperor', lantern: 'rosace' };
export const BOSS_NAME = { foreman: 'The Foreman', vesper1: 'Vesper Hale', oldrime: 'Old Rime', vesper2: 'Vesper Hale', sisters: 'Four Sisters', saltwing: 'Saltwing', choir: 'The Choir', larva: 'The Long Larva', emperor: 'Drowned Emperor', rosace: 'Rosace' };
export const BOSS_HP = { foreman: 26, vesper1: 60, oldrime: 95, vesper2: 120, sisters: 42, saltwing: 200, choir: 270, larva: 13, emperor: 420, rosace: 190 };
export const ZONE = {
  quay:     { name: 'Frozen Quay',  sub: 'Low sun, blue snow', col: '#F2A530' },
  chapel:   { name: 'Chapel Ruin',  sub: 'Sunbeams and dust', col: '#C79AF5' },
  icearch:  { name: 'Ice Arch',     sub: 'White sky, moving walls', col: '#7CC4E4' },
  blacksea: { name: 'Black Sea',    sub: 'White glare, black water', col: '#5FD0D0' },
  lantern:  { name: 'Lantern Room', sub: 'Warm lamps, broken window', col: '#F0643C' },
};
// each goal lights one pane of the great window
export const GOALS = [
  ['first', 'First light', 'Break ten moths', s => s.kills >= 10], ['clean1', 'Clean cut', 'Break both halves at once', s => s.clean >= 1], ['chain4', 'Good rhythm', 'Reach a x4 chain', s => s.bestMult >= 4], ['lens', 'New glass', 'Catch a lens', s => s.lenses >= 1],
  ['quay', 'The quay is lit', 'Free Saltwing', s => s.boss.saltwing > 0], ['chapel', 'The chapel is lit', 'Free the Choir', s => s.boss.choir > 0], ['icearch', 'The arch is lit', 'Free the Long Larva', s => s.boss.larva > 0], ['blacksea', 'The sea is lit', 'Free the Drowned Emperor', s => s.boss.emperor > 0],
  ['window', 'Light\'s on', 'Make the great window whole', s => s.boss.rosace > 0], ['sec1', 'Dock bell', 'Find the lamp on the quay', s => s.secret.quay], ['sec2', 'Saint\'s lamp', 'Find the lamp in the chapel', s => s.secret.chapel], ['sec3', 'Ice lamp', 'Find the lamp in the arch', s => s.secret.icearch],
  ['sec4', 'Ship\'s lamp', 'Find the lamp on the sea', s => s.secret.blacksea], ['sec5', 'Keeper\'s lamp', 'Find the lamp in the tower', s => s.secret.lantern], ['clean50', 'Glazier', 'Make 250 clean cuts', s => s.clean >= 250], ['kills500', 'Night shift', 'Break 1,500 moths', s => s.kills >= 1500],
  ['chain8', 'In time', 'Reach the top chain', s => s.bestMult >= 8], ['nohit', 'Not a scratch', 'Clear a place without losing a pane', s => s.perfectZones >= 1], ['nohit5', 'Glass paws', 'Clear ten places without a loss', s => s.perfectZones >= 10], ['wide4', 'Wide open', 'Bring the wide lens to full', s => s.max.wide],
  ['strong4', 'Heavy light', 'Bring the strong lens to full', s => s.max.strong], ['homing4', 'Good nose', 'Bring the seeker lens to full', s => s.max.homing], ['beam', 'Big beam', 'Call the lighthouse beam', s => s.beams >= 1], ['beam25', 'Old friend', 'Call the beam 50 times', s => s.beams >= 50],
  ['thief', 'Give it back', 'Catch 15 thieves', s => s.thieves >= 15], ['nofuse', 'No loose ends', 'Clear a place with no fusing', s => s.noFuse >= 1], ['drop', 'Look out below', 'Drop ice on 40 moths', s => s.iceKills >= 40], ['sun', 'Sunbather', 'Break 200 moths from a sunbeam', s => s.sunKills >= 200],
  ['rainbow', 'Full spectrum', 'Break 200 moths through the great lens', s => s.lensKills >= 200], ['onecredit', 'One candle', 'Finish the story with no continue', s => s.oneCredit >= 1], ['hard', 'Hard watch', 'Finish the story on hard', s => s.finish.hard], ['brutal', 'Longest night', 'Finish the story on brutal', s => s.finish.brutal],
  ['two', 'Two at the rail', 'Free a boss with a friend', s => s.coopBoss >= 1], ['rush', 'Boss rush', 'Finish the boss rush', s => s.rush > 0], ['rushfast', 'Quick paws', 'Boss rush in under nine minutes', s => s.rush > 0 && s.rush < 540], ['attack', 'Three minutes', 'Score 400,000 in score attack', s => s.attack >= 400000],
  ['night', 'Night watch', 'Reach the night loop', s => s.loop >= 1], ['storm', 'Storm watch', 'Reach the storm loop', s => s.loop >= 2], ['million', 'Five million lights', 'Score 5,000,000 in one run', s => s.best >= 5000000], ['kills5000', 'Every last one', 'Break 15,000 moths', s => s.kills >= 15000],
];
