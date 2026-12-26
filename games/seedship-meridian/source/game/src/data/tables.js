// Seedship Meridian numbers, animals, waves and goals. A mod may change anything here.
// Produced by Jack Orville Rose Jr
export const ZONES = ['moss', 'glass', 'isles', 'ice', 'ember'];
export const RULES = { move: 9, slow: .45, drag: 34, hitR: .16, invuln: 2.2, chainTime: 2, chainStep: 7, chainMax: 8, boltSpeed: 25, bloomNeed: 30, supplyBeats: 82, warn: .7, assist: .04, drop: 13, lift: 11, reach: 3.6, basket: 1.12, oilDrop: 6, oilPair: 12, oilJar: 9, arkHit: 5, leech: 1.1 };
export const DIFF = {
  easy:   { name: 'Easy',   note: 'More oil, slower shots, a patient sun.', hit: 12, ark: .6, shot: .68, fire: .5, hp: .75, sun: 1.45, supply: .75, lead: 0, warn: 1.35, bonus: .6, assist: 1.8, runs: 5 },
  normal: { name: 'Normal', note: 'The trip as it was meant.', hit: 18, ark: 1, shot: .92, fire: .85, hp: 1, sun: 1.12, supply: 1, lead: 0, warn: 1, bonus: 1, assist: 1, runs: 3 },
  hard:   { name: 'Hard',   note: 'They aim ahead of you. The sun is quicker.', hit: 24, ark: 1.3, shot: 1.12, fire: 1.35, hp: 1.15, sun: .95, supply: 1.1, lead: .55, warn: .9, bonus: 1.5, assist: .6, runs: 3 },
  brutal: { name: 'Brutal', note: 'New habits: they dodge, answer back and go for the ark.', hit: 32, ark: 1.5, shot: 1.2, fire: 1.5, hp: 1.15, sun: .86, supply: 1.2, lead: .9, warn: .8, bonus: 2.2, assist: .3, runs: 2, habits: true },
};
export const SEED = {
  pip:     { name: 'Pip gun',     note: 'One clean seed. Fast and honest.', col: '#FFE9A8', unlock: null },
  scatter: { name: 'Scatter pod', note: 'Spreads wide. Good for crowds.', col: '#8FE3FF', unlock: 'moss' },
  acorn:   { name: 'Acorn',       note: 'Slow, heavy, goes through.', col: '#FF9A4A', unlock: 'glass' },
  tendril: { name: 'Tendril',     note: 'Bends toward the nearest trouble.', col: '#8CF07E', unlock: 'isles' },
};
export const CHARM = {
  none: { name: 'Empty hook', note: 'Nothing but nerve.', unlock: 0 }, flask: { name: 'Spare flask', note: 'The oil tube holds a fifth more.', unlock: 2 }, whistle: { name: 'Tin whistle', note: 'Shy animals stay calm.', unlock: 5 },
  basket: { name: 'Wide basket', note: 'The landing craft catches wider.', unlock: 9 }, magnet: { name: 'Horseshoe', note: 'Oil and seeds drift to you.', unlock: 14 }, petal: { name: 'Pressed flower', note: 'Full Bloom from the start, and it fills faster.', unlock: 20 },
};
// move: how it lives. calls: pitch of its voice. s: size. ch: hint shown on the landing card
export const SPECIES = {
  tuffet:   { name: 'Tuffet',    z: 'moss',  move: 'walk',   s: 1.00, v: 0, tip: 'Slow and sweet' },
  hopkin:   { name: 'Hopkin',    z: 'moss',  move: 'hop',    s: .92, v: 4, tip: 'Meet it where it lands' },
  dewbell:  { name: 'Dewbell',   z: 'moss',  move: 'shy',    s: 1.05, v: 7, tip: 'Come slowly, it is shy' },
  moonmop:  { name: 'Moonmop',   z: 'moss',  move: 'dome',   s: .95, v: 9, rare: 1, tip: 'Somebody shut it in' },
  sandlit:  { name: 'Sandlit',   z: 'glass', move: 'burrow', s: .88, v: 6, tip: 'Watch the mounds' },
  rollo:    { name: 'Rollo',     z: 'glass', move: 'roll',   s: .92, v: 1, tip: 'Dizzy after a bump' },
  prismule: { name: 'Prismule',  z: 'glass', move: 'dome',   s: 1.12, v: 3, tip: 'Shoot the glass off' },
  mirajay:  { name: 'Mirajay',   z: 'glass', move: 'glint',  s: .90, v: 11, rare: 1, tip: 'Now you see it' },
  puffle:   { name: 'Puffle',    z: 'isles', move: 'float',  s: .95, v: 8, tip: 'Floats up and down' },
  dangle:   { name: 'Dangle',    z: 'isles', move: 'swing',  s: .95, v: 2, tip: 'Swings from its branch' },
  cloudgoat:{ name: 'Cloudgoat', z: 'isles', move: 'leap',   s: 1.02, v: 5, tip: 'Jumps from isle to isle' },
  kitewing: { name: 'Kitewing',  z: 'isles', move: 'glide',  s: 1.00, v: 12, rare: 1, tip: 'High and golden' },
  skimmel:  { name: 'Skimmel',   z: 'ice',   move: 'slide',  s: 1.00, v: 4, tip: 'Slides and cannot stop' },
  blubbin:  { name: 'Blubbin',   z: 'ice',   move: 'hole',   s: 1.00, v: 0, tip: 'Comes up for air' },
  snowcap:  { name: 'Snowcap',   z: 'ice',   move: 'dome',   s: .92, v: 6, tip: 'Under a heap of snow' },
  aurorabbit:{ name: 'Aurorabbit', z: 'ice', move: 'hop',    s: .95, v: 10, rare: 1, tip: 'Follow the green light' },
  cindercat:{ name: 'Cindercat', z: 'ember', move: 'dark',   s: .98, v: 3, tip: 'Runs from your shots' },
  kilnkin:  { name: 'Kilnkin',   z: 'ember', move: 'dome',   s: 1.05, v: 1, tip: 'Crack the crust' },
  emberoo:  { name: 'Emberoo',   z: 'ember', move: 'hop',    s: 1.12, v: 5, tip: 'Big jumps' },
  phoenling:{ name: 'Phoenling', z: 'ember', move: 'float',  s: .88, v: 13, rare: 1, tip: 'Sits on the heat' },
};
export const DRAWERS = Object.keys(SPECIES);
// hp, score, hit radius in metres, beats between shots, oil the ark loses when it gets through
export const FOE = {
  cinder: { hp: 2,  score: 80,  r: .68, every: 0, ark: 6, name: 'Cinder' }, burr: { hp: 1, score: 90, r: .56, every: 0, ark: 4, name: 'Burr' }, thorn: { hp: 1, score: 40, r: .30, every: 0, ark: 2, name: 'Thorn' },
  jelly:  { hp: 4,  score: 180, r: .77, every: 6, ark: 5, name: 'Lantern jelly' }, dart: { hp: 1, score: 120, r: .54, every: 4, ark: 4, name: 'Dart' }, prism: { hp: 9, score: 220, r: .94, every: 0, ark: 5, name: 'Prism' },
  lancer: { hp: 3,  score: 240, r: .61, every: 4, ark: 5, name: 'Lancer' }, ribbon: { hp: 1, score: 60, r: .47, every: 9, ark: 2, name: 'Ribbon' }, skate: { hp: 5, score: 260, r: .91, every: 3, ark: 6, name: 'Skate' },
  limpet: { hp: 3,  score: 200, r: .54, every: 0, ark: 0, name: 'Limpet' }, bloom: { hp: 8, score: 320, r: .96, every: 1, ark: 7, name: 'Frost bloom' }, sconce: { hp: 7, score: 340, r: .82, every: 0, ark: 7, name: 'Sconce' },
};
// g: [kind, how many, path, beat it starts]
export const WAVES = {
  moss: [
    { teach: 'aim', g: [['cinder', 4, 'fall', 0], ['cinder', 4, 'fall', 8]] },
    { teach: 'oil', oil: 3, g: [['burr', 5, 'arc', 0], ['cinder', 4, 'fall', 7]] },
    { g: [['dart', 5, 'ess', 0], ['dart', 5, 'esr', 8]], drop: 1 },
    { teach: 'limpet', g: [['limpet', 2, 'latch', 0], ['cinder', 4, 'fall', 5], ['limpet', 3, 'latch', 12]] },
    { g: [['jelly', 3, 'hang', 0], ['burr', 5, 'arc', 6], ['dart', 4, 'ess', 13]] },
    { g: [['ribbon', 9, 'weave', 0], ['cinder', 5, 'fall', 8], ['limpet', 2, 'latch', 13]], drop: 1 },
    { g: [['jelly', 4, 'hang', 0], ['dart', 6, 'loop', 5], ['burr', 5, 'arc', 13]] },
    { g: [['cinder', 6, 'fall', 0], ['ribbon', 9, 'weave', 5], ['limpet', 3, 'latch', 11], ['jelly', 2, 'hang', 15]] } ],
  glass: [
    { teach: 'cover', g: [['prism', 2, 'pair', 0], ['lancer', 2, 'pair', 0]] },
    { g: [['dart', 6, 'loop', 0], ['prism', 2, 'pair', 7], ['lancer', 2, 'pair', 7]] },
    { g: [['ribbon', 10, 'weave', 0], ['ribbon', 10, 'weaver', 9], ['cinder', 4, 'fall', 13]], drop: 1 },
    { g: [['prism', 3, 'pair', 0], ['lancer', 3, 'pair', 0], ['limpet', 3, 'latch', 9]] },
    { g: [['skate', 2, 'sweep', 0], ['burr', 6, 'arc', 6], ['dart', 5, 'esr', 13]] },
    { g: [['prism', 2, 'wheel', 0], ['lancer', 4, 'wheel', 0], ['cinder', 5, 'fall', 11]], drop: 1 },
    { g: [['skate', 3, 'sweep', 0], ['jelly', 3, 'hang', 7], ['limpet', 3, 'latch', 12]] },
    { g: [['prism', 3, 'pair', 0], ['lancer', 3, 'pair', 0], ['ribbon', 10, 'weave', 8], ['dart', 6, 'ess', 15]] } ],
  isles: [
    { teach: 'rocks', g: [['dart', 6, 'gap', 0], ['burr', 5, 'arc', 8]] },
    { g: [['jelly', 4, 'hang', 0], ['ribbon', 10, 'weaver', 6]] },
    { g: [['skate', 3, 'sweep', 0], ['dart', 6, 'loop', 7]], drop: 1 },
    { g: [['sconce', 2, 'post', 0], ['cinder', 6, 'fall', 6], ['burr', 6, 'arc', 12]] },
    { g: [['prism', 3, 'wheel', 0], ['jelly', 3, 'wheel', 0], ['limpet', 4, 'latch', 9]] },
    { g: [['dart', 8, 'gap', 0], ['skate', 3, 'sweep', 6], ['burr', 6, 'arc', 13]], drop: 1 },
    { g: [['sconce', 3, 'post', 0], ['ribbon', 12, 'weave', 5], ['lancer', 3, 'hang', 12]] },
    { g: [['skate', 4, 'sweep', 0], ['prism', 3, 'pair', 6], ['lancer', 3, 'pair', 6], ['cinder', 6, 'fall', 14]] } ],
  ice: [
    { teach: 'bloom', g: [['bloom', 2, 'hang', 0], ['dart', 6, 'ess', 7]] },
    { g: [['bloom', 2, 'hang', 0], ['limpet', 4, 'latch', 5], ['cinder', 6, 'fall', 10]] },
    { g: [['skate', 3, 'sweep', 0], ['bloom', 2, 'hang', 6], ['burr', 6, 'arc', 13]], drop: 1 },
    { g: [['ribbon', 12, 'weave', 0], ['ribbon', 12, 'weaver', 5], ['sconce', 2, 'post', 10]] },
    { g: [['bloom', 3, 'wheel', 0], ['jelly', 3, 'wheel', 0], ['dart', 6, 'loop', 12]] },
    { g: [['prism', 3, 'pair', 0], ['bloom', 3, 'pair', 0], ['limpet', 4, 'latch', 10]], drop: 1 },
    { g: [['sconce', 3, 'post', 0], ['skate', 4, 'sweep', 5], ['cinder', 7, 'fall', 13]] },
    { g: [['bloom', 4, 'hang', 0], ['ribbon', 12, 'weave', 8], ['lancer', 4, 'hang', 14]] } ],
  ember: [
    { teach: 'last', g: [['cinder', 8, 'fall', 0], ['dart', 8, 'loop', 5], ['cinder', 8, 'fall', 11]] },
    { g: [['bloom', 3, 'hang', 0], ['prism', 3, 'pair', 6], ['lancer', 3, 'pair', 6]] },
    { g: [['skate', 4, 'sweep', 0], ['limpet', 5, 'latch', 5], ['ribbon', 12, 'weaver', 10]], drop: 1 },
    { g: [['sconce', 3, 'post', 0], ['bloom', 2, 'hang', 5], ['burr', 8, 'arc', 11]] },
    { g: [['prism', 4, 'wheel', 0], ['bloom', 4, 'wheel', 0], ['cinder', 8, 'fall', 12]] },
    { g: [['dart', 10, 'gap', 0], ['skate', 4, 'sweep', 6], ['jelly', 4, 'hang', 12]], drop: 1 },
    { g: [['sconce', 4, 'post', 0], ['lancer', 4, 'hang', 6], ['limpet', 5, 'latch', 11], ['ribbon', 12, 'weave', 14]] },
    { g: [['cinder', 10, 'fall', 0], ['bloom', 4, 'hang', 5], ['skate', 4, 'sweep', 11], ['dart', 10, 'ess', 17]] } ],
};
export const BOSS = { moss: 'overgrowth', glass: 'lenses', isles: 'mill', ice: 'hull', ember: 'crown' };
export const MINI = { moss: 'latch1', glass: 'latch2', isles: 'latch3', ice: 'latch4', ember: 'latch5' };
export const BOSS_NAME = { overgrowth: 'The Overgrowth', lenses: 'The Twin Lenses', mill: 'The Great Mill', hull: 'The Hullbreaker', crown: 'The Red Crown', latch1: 'Latch', latch2: 'Latch and his mirrors', latch3: 'Latch and his hook', latch4: 'Latch in plate', latch5: 'Latch, last time' };
export const BOSS_HP = { overgrowth: 150, lenses: 190, mill: 210, hull: 270, crown: 340, latch1: 60, latch2: 75, latch3: 85, latch4: 95, latch5: 110 };
export const ZONE = {
  moss:  { name: 'Moss Moon',      sub: 'Green, slow and nearly out of time', parts: ['Crater meadow', 'The low marsh'] },
  glass: { name: 'Glass Desert',   sub: 'Everything here hides behind something', parts: ['The long dunes', 'Spire field'] },
  isles: { name: 'Floating Isles', sub: 'Mind the gaps', parts: ['The near isles', 'The windmill reach'] },
  ice:   { name: 'Ice Sea',        sub: 'Heavy weather, one good trick', parts: ['The broken floes', 'Under the green light'] },
  ember: { name: 'Ember World',    sub: 'The sun is already here', parts: ['The black shore', 'The last field'] },
};
const S = Object.keys(SPECIES);
export const GOALS = [ // id, name, what to do, test
  ['p1', 'First pair', 'Bring one pair home', s => s.pairs >= 1], ['p10', 'Ten pairs', 'Bring ten pairs home', s => s.pairs >= 10], ['p40', 'Forty pairs', 'Bring forty pairs home', s => s.pairs >= 40], ['p150', 'A full hold', 'Bring 150 pairs home', s => s.pairs >= 150], ['p400', 'Noah would nod', 'Bring 400 pairs home', s => s.pairs >= 400],
  ...ZONES.map(z => ['d' + z, { moss: 'Moss drawers', glass: 'Glass drawers', isles: 'Isle drawers', ice: 'Ice drawers', ember: 'Ember drawers' }[z], `Every kind from ${ZONE[z].name}`, s => S.filter(k => SPECIES[k].z === z).every(k => s.seen[k])]), ['dall', 'The whole cabinet', 'All twenty kinds', s => S.every(k => s.seen[k])],
  ...ZONES.map(z => ['b' + z, BOSS_NAME[BOSS[z]].replace(/^The /, 'Past the '), `Beat ${BOSS_NAME[BOSS[z]]}`, s => s.boss[BOSS[z]] > 0]), ['latch', 'No hard feelings', 'Beat Latch five times', s => ['latch1', 'latch2', 'latch3', 'latch4', 'latch5'].every(k => s.boss[k] > 0)],
  ['all1', 'Clean valley', 'Every pair from one landing', s => s.clean >= 1], ['all5', 'Nobody left', 'Every pair from ten landings', s => s.clean >= 10], ['row5', 'Matchmaker', 'Five pairs with no mix-up', s => s.pairRow >= 5], ['row12', 'Perfect eye', 'Twelve pairs with no mix-up', s => s.pairRow >= 12], ['two', 'Two at once', 'Lift a pair in one basket', s => s.twofer >= 1], ['two20', 'Double lift', 'Lift twenty pairs in one basket', s => s.twofer >= 20],
  ['pluck', 'Pluck', 'Pull a limpet off with the landing craft', s => s.pluck >= 1], ['pluck30', 'Good pluck', 'Pull off thirty limpets', s => s.pluck >= 30], ['sip', 'Not a drop wasted', 'Catch a hundred oil drops', s => s.oil >= 100], ['dry', 'Dry hull', 'Finish a place without the ark being hit', s => s.dryZones >= 1], ['neat', 'Untouched', 'Beat a boss without being hit', s => s.neat >= 1],
  ['x8', 'Eight times over', 'Reach a chain of x8', s => s.bestMult >= 8], ['bloom', 'Full Bloom', 'Use it ten times', s => s.blooms >= 10], ['k1000', 'Clear skies', 'Clear a thousand hazards', s => s.kills >= 1000], ['k5000', 'Very clear skies', 'Clear five thousand hazards', s => s.kills >= 5000], ['hook', 'Give it back', 'Cut Latch\'s cable', s => s.cut >= 1],
  ['fin', 'New grass', 'Finish the story', s => Object.keys(s.finish).length > 0], ['finh', 'Hard road home', 'Finish it on hard', s => s.finish.hard || s.finish.brutal], ['finb', 'No easy sun', 'Finish it on brutal', s => s.finish.brutal], ['one', 'One credit', 'Finish with no continues', s => s.oneCredit > 0], ['loop', 'Second sunrise', 'Reach the second trip in endless', s => s.loop >= 1], ['rush', 'All ten', 'Finish boss rush', s => s.rush > 0], ['att', 'Three good minutes', '150,000 in score attack', s => s.attack >= 150000], ['walk', 'Long pasture', 'Twenty pairs in one pasture run', s => s.pasture >= 20],
];
