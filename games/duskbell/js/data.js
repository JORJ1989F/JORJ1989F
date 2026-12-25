/* Duskbell: all the words and numbers. No drawing code here. */
const TONES = ['low', 'mid', 'high'];            // the three bell tones that build a chord
const ELEMENTS = ['steel', 'ember', 'rime', 'spark'];

const need = L => Math.round(18 * Math.pow(L, 1.55) + 10);   // XP from level L to L+1
const MAX_LEVEL = 20;

/* kind: hit | heal | buff | revive.  to: foe | foes | ally | allies | self | fallen */
const SKILLS = {
  // Bram, the Shieldwright
  slam:     { name: 'Door Slam', tone: 'low', el: 'steel', kind: 'hit', to: 'foe', pow: 1.0, use: 'atk', cost: 0, gain: 3, text: 'A plain, honest hit. Restores 3 oil.' },
  hold:     { name: 'Hold the Door', tone: 'mid', kind: 'buff', to: 'self', add: { taunt: 3, guard: 3 }, cost: 4, text: 'Foes must attack Bram, and he takes half damage. 3 turns.' },
  batter:   { name: 'Battering Run', tone: 'low', el: 'steel', kind: 'hit', to: 'foe', pow: 1.85, use: 'atk', cost: 6, text: 'A heavy charge at one foe.' },
  knock:    { name: 'Knock Knock', tone: 'mid', el: 'steel', kind: 'hit', to: 'foe', pow: 1.1, use: 'atk', delay: 0.6, cost: 5, text: 'Hits and pushes the foe back in the turn order.' },
  barricade:{ name: 'Barricade', tone: 'high', kind: 'buff', to: 'allies', shield: 0.22, cost: 10, text: 'Everyone gains a shield worth 22% of their HP.' },
  hinges:   { name: 'Off Its Hinges', tone: 'low', el: 'steel', kind: 'hit', to: 'foes', pow: 1.9, use: 'atk', cost: 16, text: 'Throws the whole door through every foe.' },
  // Isk, the Lampblade
  cut:      { name: 'Lamp Cut', tone: 'mid', el: 'steel', kind: 'hit', to: 'foe', pow: 1.0, use: 'atk', cost: 0, gain: 3, text: 'A quick slash. Restores 3 oil.' },
  kindled:  { name: 'Kindled Cut', tone: 'mid', el: 'ember', kind: 'hit', to: 'foe', pow: 1.6, use: 'atk', cost: 5, text: 'An ember slash.' },
  twin:     { name: 'Twin Wick', tone: 'high', el: 'steel', kind: 'hit', to: 'foe', pow: 0.95, hits: 2, use: 'atk', cost: 6, text: 'Two fast cuts.' },
  moth:     { name: 'Moth Step', tone: 'high', kind: 'buff', to: 'self', add: { haste: 3, evade: 3 }, cost: 6, text: 'Isk speeds up and dodges half of all attacks. 3 turns.' },
  arc:      { name: 'Lamplight Arc', tone: 'low', el: 'ember', kind: 'hit', to: 'foes', pow: 1.25, use: 'atk', cost: 10, text: 'Ember sweeps across every foe.' },
  flare:    { name: 'Last Flare', tone: 'low', el: 'ember', kind: 'hit', to: 'foe', pow: 3.3, use: 'atk', cost: 18, text: 'Burns the whole wick in one blow.' },
  // Pell, the Kilner
  chuck:    { name: 'Chuck a Pot', tone: 'mid', el: 'steel', kind: 'hit', to: 'foe', pow: 0.8, use: 'mag', cost: 0, gain: 4, text: 'It was a bad pot anyway. Restores 4 oil.' },
  cinder:   { name: 'Cinder', tone: 'high', el: 'ember', kind: 'hit', to: 'foe', pow: 1.55, use: 'mag', cost: 5, text: 'Ember on one foe.' },
  glaze:    { name: 'Glaze', tone: 'low', el: 'rime', kind: 'hit', to: 'foe', pow: 1.55, use: 'mag', cost: 5, text: 'Rime on one foe.' },
  static:   { name: 'Static Slip', tone: 'mid', el: 'spark', kind: 'hit', to: 'foe', pow: 1.55, use: 'mag', cost: 5, text: 'Spark on one foe.' },
  firing:   { name: 'Open Firing', tone: 'high', el: 'ember', kind: 'hit', to: 'foes', pow: 1.3, use: 'mag', cost: 11, text: 'Ember on every foe.' },
  shatter:  { name: 'Shatterware', tone: 'low', el: 'rime', kind: 'hit', to: 'foes', pow: 1.4, use: 'mag', cost: 12, text: 'Rime on every foe.' },
  storm:    { name: 'Storm Kiln', tone: 'mid', el: 'spark', kind: 'hit', to: 'foes', pow: 1.7, use: 'mag', cost: 16, text: 'Spark on every foe.' },
  // Odalys, the Tuner
  tap:      { name: 'Fork Tap', tone: 'low', el: 'steel', kind: 'hit', to: 'foe', pow: 0.85, use: 'mag', cost: 0, gain: 4, text: 'A sharp little tap. Restores 4 oil.' },
  soothe:   { name: 'Soothe', tone: 'high', kind: 'heal', to: 'ally', pow: 2.1, cost: 5, text: 'Heals one friend.' },
  struck:   { name: 'Struck Fork', tone: 'mid', el: 'spark', kind: 'hit', to: 'foe', pow: 1.45, use: 'mag', cost: 5, text: 'Spark on one foe.' },
  encore:   { name: 'Encore', tone: 'low', kind: 'revive', to: 'fallen', frac: 0.5, cost: 12, text: 'Gets a fallen friend back up with half HP.' },
  chorus:   { name: 'Chorus', tone: 'high', kind: 'heal', to: 'allies', pow: 1.45, cost: 12, text: 'Heals everyone.' },
  resonance:{ name: 'Resonance', tone: 'low', kind: 'buff', to: 'allies', add: { up: 3 }, cost: 12, text: 'Everyone deals 30% more damage. 3 turns.' },
  hymn:     { name: 'Long Hymn', tone: 'mid', kind: 'heal', to: 'allies', pow: 1.1, add: { regen: 4 }, cleanse: true, cost: 16, text: 'Heals, cures ailments and keeps healing for 4 turns.' },
  // Fenn, the Ratcatcher
  sling:    { name: 'Slingshot', tone: 'high', el: 'steel', kind: 'hit', to: 'foe', pow: 0.95, use: 'atk', cost: 0, gain: 3, text: 'A pebble at speed. Restores 3 oil.' },
  cheese:   { name: 'Bad Cheese', tone: 'mid', el: 'steel', kind: 'hit', to: 'foe', pow: 0.9, use: 'atk', give: { poison: 4 }, cost: 4, text: 'Hits and poisons for 4 turns.' },
  snare:    { name: 'Snare', tone: 'low', el: 'steel', kind: 'hit', to: 'foe', pow: 1.1, use: 'atk', give: { slow: 3 }, cost: 5, text: 'Hits and slows the foe for 3 turns.' },
  pick:     { name: 'Pickpocket', tone: 'high', el: 'steel', kind: 'hit', to: 'foe', pow: 1.3, use: 'atk', steal: true, cost: 4, text: 'Hits and lifts a few coins.' },
  bullseye: { name: 'Bullseye', tone: 'mid', el: 'spark', kind: 'hit', to: 'foe', pow: 1.75, crit: 0.5, use: 'atk', cost: 10, text: 'A sparking shot that is often critical.' },
  ratking:  { name: 'Call the Rats', tone: 'low', el: 'steel', kind: 'hit', to: 'foes', pow: 1.6, use: 'atk', give: { down: 3 }, cost: 15, text: 'Every rat in town. Foes also lose defense.' },
  // Tova, the Brewer
  ladle:    { name: 'Ladle Whack', tone: 'low', el: 'steel', kind: 'hit', to: 'foe', pow: 0.95, use: 'atk', cost: 0, gain: 4, text: 'Surprisingly solid. Restores 4 oil.' },
  toddy:    { name: 'Hot Toddy', tone: 'mid', kind: 'heal', to: 'ally', pow: 1.7, oil: 5, cost: 5, text: 'Heals one friend and restores 5 of their oil.' },
  cider:    { name: 'Iced Cider', tone: 'high', el: 'rime', kind: 'hit', to: 'foe', pow: 1.6, use: 'mag', cost: 5, text: 'Rime on one foe.' },
  skunked:  { name: 'Skunked', tone: 'mid', el: 'steel', kind: 'hit', to: 'foes', pow: 0.6, use: 'mag', give: { down: 3 }, cost: 7, text: 'A smell so bad that every foe loses defense.' },
  keg:      { name: 'Keg Toss', tone: 'low', el: 'ember', kind: 'hit', to: 'foes', pow: 1.35, use: 'atk', cost: 11, text: 'Ember on every foe. Do not try this indoors.' },
  lastcall: { name: 'Last Call', tone: 'high', kind: 'buff', to: 'allies', add: { haste: 3 }, cost: 14, text: 'Everyone acts faster for 3 turns.' },
  /* foes */
  bite:   { name: 'Bite', el: 'steel', kind: 'hit', to: 'foe', pow: 1.0, use: 'atk' },
  peck:   { name: 'Flutter', el: 'steel', kind: 'hit', to: 'foe', pow: 0.85, use: 'atk' },
  wax:    { name: 'Hot Wax', el: 'ember', kind: 'hit', to: 'foe', pow: 0.95, use: 'atk', give: { slow: 2 } },
  dust:   { name: 'Dull Dust', el: 'steel', kind: 'hit', to: 'foe', pow: 0.7, use: 'atk', give: { down: 2 } },
  steam:  { name: 'Scald', el: 'ember', kind: 'hit', to: 'foes', pow: 0.6, use: 'atk' },
  lash:   { name: 'Reed Lash', el: 'steel', kind: 'hit', to: 'foe', pow: 0.65, hits: 2, use: 'atk' },
  anchor: { name: 'Anchor Swing', el: 'steel', kind: 'hit', to: 'foes', pow: 0.75, use: 'atk' },
  drag:   { name: 'Drag Under', el: 'rime', kind: 'hit', to: 'foe', pow: 2.1, use: 'atk', charge: 'The Sexton lifts his anchor...' },
  hush:   { name: 'Hush', kind: 'hush', to: 'foes' },
  nip:    { name: 'Frost Nip', el: 'rime', kind: 'hit', to: 'foe', pow: 1.05, use: 'atk' },
  chill:  { name: 'Cold Snap', el: 'rime', kind: 'hit', to: 'foes', pow: 0.6, use: 'atk', give: { slow: 1 } },
  shellup:{ name: 'Shell Up', kind: 'buff', to: 'self', add: { guard: 2 } },
  howl:   { name: 'Howl', kind: 'buff', to: 'allies', add: { up: 2 } },
  pend:   { name: 'Pendulum', el: 'steel', kind: 'hit', to: 'foe', pow: 1.3, use: 'atk' },
  eleven: { name: 'Eleventh Hour', el: 'rime', kind: 'hit', to: 'foes', pow: 1.35, use: 'atk', charge: 'The clock hands race toward twelve...' },
  rewind: { name: 'Wind Back', kind: 'heal', to: 'self', frac: 0.07 },
  spit:   { name: 'Cinder Spit', el: 'ember', kind: 'hit', to: 'foe', pow: 1.1, use: 'atk', give: { poison: 2 } },
  crack:  { name: 'Shard Burst', el: 'steel', kind: 'hit', to: 'foes', pow: 0.65, use: 'atk' },
  smash:  { name: 'Clay Fist', el: 'steel', kind: 'hit', to: 'foe', pow: 1.35, use: 'atk', give: { down: 2 } },
  furnace:{ name: 'Open Furnace', el: 'ember', kind: 'hit', to: 'foes', pow: 1.4, use: 'atk', charge: 'The furnace door swings open...' },
  harden: { name: 'Harden', kind: 'buff', to: 'self', add: { guard: 2, up: 2 } },
  mute:   { name: 'Muffle', el: 'rime', kind: 'hit', to: 'foe', pow: 1.0, use: 'atk', drain: 6 },
  cleave: { name: 'Silent Cleave', el: 'steel', kind: 'hit', to: 'foe', pow: 1.4, use: 'atk' },
  gloom:  { name: 'Gloom', el: 'spark', kind: 'hit', to: 'foes', pow: 0.7, use: 'atk' },
  staff:  { name: 'Keeper\u2019s Hook', el: 'steel', kind: 'hit', to: 'foe', pow: 1.3, use: 'atk' },
  tally:  { name: 'Count the Days', el: 'spark', kind: 'hit', to: 'foes', pow: 0.85, use: 'atk', give: { slow: 2 } },
  mend:   { name: 'One More Evening', kind: 'heal', to: 'self', frac: 0.06 },
  toll:   { name: 'Unrung Toll', el: 'steel', kind: 'hit', to: 'foes', pow: 1.45, use: 'atk', charge: 'The great bell draws a breath...' },
  grasp:  { name: 'Hold Still', el: 'rime', kind: 'hit', to: 'foe', pow: 1.4, use: 'atk', give: { slow: 2, down: 2 } }
};

/* learn: [level, skill].  base/gain in the order of STATS */
const STATS = ['hp', 'oil', 'atk', 'mag', 'def', 'spd'];
const HEROES = {
  bram: { name: 'Bram', job: 'Shieldwright', role: 'Protects the party', blurb: 'Took the tavern door off its hinges and never gave it back.',
    base: [66, 16, 11, 5, 14, 9], gain: [11, 2.2, 2.1, .9, 2, .35], crit: .06, use: 'atk',
    learn: [[1, 'slam'], [1, 'hold'], [2, 'batter'], [5, 'knock'], [8, 'barricade'], [12, 'hinges']],
    arms: ['Tavern Door', 'Barn Door', 'Vault Door', 'Drawbridge', 'Door to Tomorrow'] },
  isk: { name: 'Isk', job: 'Lampblade', role: 'Fast sword and ember', blurb: 'Lights the high lamps by jumping. Has never used the ladder.',
    base: [50, 16, 13, 9, 9, 13], gain: [8.5, 2.4, 2.5, 1.6, 1.4, .5], crit: .12, use: 'atk',
    learn: [[1, 'cut'], [1, 'kindled'], [3, 'twin'], [5, 'moth'], [8, 'arc'], [12, 'flare']],
    arms: ['Wick Trimmer', 'Copper Lampblade', 'Bright Edge', 'Glasswing', 'Evenstar'] },
  pell: { name: 'Pell', job: 'Kilner', role: 'Hits every weakness', blurb: 'A potter whose kiln explodes on purpose. Mostly on purpose.',
    base: [38, 26, 6, 14, 6, 11], gain: [6.2, 3.6, 1, 2.7, 1, .42], crit: .06, use: 'mag',
    learn: [[1, 'chuck'], [1, 'cinder'], [1, 'static'], [3, 'glaze'], [6, 'firing'], [9, 'shatter'], [12, 'storm']],
    arms: ['Cracked Tongs', 'Kiln Tongs', 'Blue Flame Rod', 'Glassblower', 'The First Fire'] },
  odalys: { name: 'Odalys', job: 'Tuner', role: 'Heals and revives', blurb: 'Can hear a bad knee from across the square, and fix it.',
    base: [42, 26, 7, 12, 8, 10], gain: [7, 3.6, 1.1, 2.2, 1.2, .42], crit: .05, use: 'mag',
    learn: [[1, 'tap'], [1, 'soothe'], [2, 'struck'], [4, 'encore'], [7, 'chorus'], [10, 'resonance'], [13, 'hymn']],
    arms: ['Pitch Fork', 'Silver Fork', 'Choir Fork', 'Glass Fork', 'Perfect Pitch'] },
  fenn: { name: 'Fenn', job: 'Ratcatcher', role: 'Quick, sneaky, lucky', blurb: 'Catches rats, names them and lets them go. This is why there are rats.',
    base: [44, 16, 12, 7, 8, 16], gain: [7.5, 2.3, 2.2, 1, 1.2, .6], crit: .2, use: 'atk',
    learn: [[1, 'sling'], [1, 'cheese'], [3, 'snare'], [5, 'pick'], [8, 'bullseye'], [12, 'ratking']],
    arms: ['Forked Twig', 'Hazel Sling', 'Bone Sling', 'Wire Sling', 'Giant\u2019s Garter'] },
  tova: { name: 'Tova', job: 'Brewer', role: 'Boosts and weakens', blurb: 'Every drink she makes does something. Always ask what first.',
    base: [54, 20, 11, 11, 10, 10], gain: [9, 2.9, 2, 1.9, 1.5, .4], crit: .08, use: 'both',
    learn: [[1, 'ladle'], [1, 'toddy'], [2, 'cider'], [5, 'skunked'], [8, 'keg'], [12, 'lastcall']],
    arms: ['Soup Ladle', 'Iron Ladle', 'Copper Mash Paddle', 'Oak Paddle', 'Golden Tap'] }
};
const ARM_POWER = [0, 5, 11, 18, 27], COAT_DEF = [0, 4, 9, 14, 21], COAT_HP = [0, 12, 28, 48, 74];
const COATS = ['Patched Coat', 'Waxed Coat', 'Quilted Coat', 'Riveted Coat', 'Nightwatch Coat'];
const TIER_COST = [0, 90, 240, 460, 800];

const ITEMS = {
  cake:   { name: 'Honey Cake', text: 'Heals one friend for 45% HP.', price: 20, to: 'ally', heal: .45 },
  flask:  { name: 'Lamp Oil', text: 'Restores 45% oil to one friend.', price: 40, to: 'ally', oil: .45 },
  salts:  { name: 'Smelling Salts', text: 'Gets a fallen friend up with 45% HP.', price: 50, to: 'fallen', revive: .45 },
  basket: { name: 'Picnic Basket', text: 'Heals everyone for 45% HP.', price: 110, to: 'allies', heal: .45 },
  cracker:{ name: 'Firecracker', text: 'Ember on every foe. Battle only.', price: 45, to: 'foes', dmg: 1, el: 'ember', battle: true },
  thread: { name: 'Homeward Thread', text: 'Leads you out of any dungeon.', price: 30, to: 'none', field: true }
};
const CHARMS = {
  cork:   { name: 'Cork Heart', text: '+15% max HP', hp: .15 },
  buckle: { name: 'Quick Buckles', text: '+12% speed', spd: .12 },
  thimble:{ name: 'Brass Thimble', text: '+15% defense', def: .15 },
  wick:   { name: 'Angry Wick', text: '+12% attack and magic', pow: .12 },
  spare:  { name: 'Spare Funnel', text: 'Skills cost 25% less oil', cost: .25 },
  button: { name: 'Lucky Button', text: '+12% critical chance', crit: .12 },
  clapper:{ name: 'Loud Clapper', text: 'Chords are 35% stronger', chord: .35 },
  star:   { name: 'Fallen Star', text: '+10% to everything', hp: .1, spd: .1, def: .1, pow: .1, crit: .1 }
};

const FOES = {
  bogwick:  { name: 'Bogwick', hp: 48, atk: 20, def: 4, spd: 8, xp: 12, gold: 9, weak: ['spark'], resist: ['ember'], moves: [['bite', 3], ['wax', 1]] },
  dampwing: { name: 'Dampwing', hp: 32, atk: 18, def: 2, spd: 14, xp: 10, gold: 7, weak: ['ember', 'spark'], resist: [], moves: [['peck', 3], ['dust', 1]] },
  reedling: { name: 'Reedling', hp: 42, atk: 21, def: 3, spd: 11, xp: 12, gold: 9, weak: ['ember', 'steel'], resist: ['rime'], moves: [['lash', 1], ['bite', 1]] },
  kettle:   { name: 'Mire Kettle', hp: 66, atk: 22, def: 14, spd: 7, xp: 17, gold: 14, weak: ['spark', 'rime'], resist: ['steel', 'ember'], moves: [['bite', 2], ['steam', 1]] },
  sexton:   { name: 'The Drowned Sexton', hp: 779, atk: 31, def: 9, spd: 10, xp: 110, gold: 160, boss: true, weak: ['spark'], resist: ['rime'], moves: [['anchor', 2], ['bite', 2], ['drag', 2], ['hush', 1]] },

  frostnail:{ name: 'Frostnail', hp: 152, atk: 52, def: 24, spd: 8, xp: 46, gold: 24, weak: ['ember', 'spark'], resist: ['rime', 'steel'], moves: [['nip', 3], ['shellup', 1]] },
  drifthare:{ name: 'Drifthare', hp: 100, atk: 50, def: 9, spd: 19, xp: 42, gold: 20, weak: ['ember', 'steel'], resist: ['rime'], moves: [['lash', 2], ['nip', 1]] },
  shiver:   { name: 'Shiverling', hp: 112, atk: 51, def: 11, spd: 14, xp: 44, gold: 22, weak: ['ember'], resist: ['rime'], moves: [['nip', 2], ['chill', 2]] },
  coldhound:{ name: 'Coldsnap Hound', hp: 133, atk: 59, def: 13, spd: 16, xp: 50, gold: 26, weak: ['ember', 'spark'], resist: ['rime'], moves: [['bite', 3], ['howl', 1]] },
  grandfather:{ name: 'Grandfather Still', hp: 2000, atk: 71, def: 20, spd: 13, xp: 380, gold: 380, boss: true, weak: ['ember'], resist: ['rime'], moves: [['pend', 3], ['chill', 2], ['eleven', 2], ['rewind', 1], ['hush', 1]] },

  urnling:  { name: 'Cracked Urn', hp: 214, atk: 82, def: 24, spd: 11, xp: 72, gold: 36, weak: ['rime', 'steel'], resist: ['ember'], moves: [['bite', 2], ['crack', 2]] },
  glassback:{ name: 'Glassback', hp: 252, atk: 86, def: 38, spd: 10, xp: 80, gold: 42, weak: ['rime', 'spark'], resist: ['steel', 'ember'], moves: [['bite', 3], ['shellup', 1]] },
  soot:     { name: 'Sootsprite', hp: 157, atk: 79, def: 13, spd: 20, xp: 68, gold: 34, weak: ['rime'], resist: ['ember'], moves: [['spit', 2], ['peck', 1]] },
  slaghound:{ name: 'Slag Hound', hp: 223, atk: 90, def: 20, spd: 18, xp: 78, gold: 40, weak: ['rime', 'spark'], resist: ['ember'], moves: [['bite', 3], ['spit', 1], ['howl', 1]] },
  colossus: { name: 'The Unfired Colossus', hp: 3384, atk: 112, def: 30, spd: 13, xp: 820, gold: 650, boss: true, weak: ['rime'], resist: ['ember'], moves: [['smash', 3], ['crack', 2], ['furnace', 2], ['harden', 1], ['hush', 1]] },

  hushling: { name: 'Hushling', hp: 264, atk: 97, def: 24, spd: 17, xp: 125, gold: 50, weak: ['ember', 'spark'], resist: [], moves: [['mute', 2], ['gloom', 1]] },
  mutedknight:{ name: 'Muted Knight', hp: 366, atk: 107, def: 44, spd: 14, xp: 140, gold: 60, weak: ['spark', 'rime'], resist: ['steel'], moves: [['cleave', 3], ['shellup', 1]] },
  nullmoth: { name: 'Nullmoth', hp: 217, atk: 94, def: 18, spd: 24, xp: 118, gold: 46, weak: ['ember', 'steel'], resist: ['spark'], moves: [['peck', 2], ['dust', 1], ['gloom', 1]] },
  keeper:   { name: 'Orsolo, the Last Keeper', hp: 3450, atk: 107, def: 34, spd: 18, xp: 0, gold: 0, boss: true, weak: ['ember', 'spark'], resist: [], moves: [['staff', 3], ['tally', 2], ['mend', 1], ['hush', 1]] },
  hushbell: { name: 'The Hush', hp: 4950, atk: 116, def: 36, spd: 17, xp: 0, gold: 0, boss: true, weak: ['ember', 'rime', 'spark'], resist: ['steel'], moves: [['grasp', 3], ['gloom', 2], ['toll', 3], ['hush', 2]] }
};

/* Groups by area. The first name is the one you see walking around. */
const GROUPS = {
  fen: [['bogwick', 'dampwing'], ['reedling', 'reedling'], ['dampwing', 'dampwing', 'bogwick'], ['bogwick', 'bogwick']],
  belfry: [['kettle', 'dampwing'], ['bogwick', 'bogwick', 'dampwing'], ['reedling', 'kettle'], ['dampwing', 'dampwing', 'reedling']],
  snow: [['drifthare', 'drifthare'], ['shiver', 'drifthare'], ['coldhound', 'drifthare']],
  icehouse: [['frostnail', 'shiver'], ['coldhound', 'coldhound'], ['shiver', 'shiver', 'drifthare'], ['frostnail', 'coldhound']],
  glass: [['soot', 'soot'], ['slaghound', 'soot'], ['urnling', 'soot']],
  kiln: [['urnling', 'urnling', 'soot'], ['glassback', 'soot'], ['slaghound', 'slaghound'], ['glassback', 'urnling']],
  tower: [['hushling', 'hushling', 'nullmoth'], ['mutedknight', 'hushling'], ['nullmoth', 'nullmoth', 'hushling'], ['mutedknight', 'mutedknight']]
};

const TIPS = [
  'Every skill rings a low, middle or high tone. Ring all three to strike a Chord.',
  'Press the action button as the ring closes to hit harder, or to block.',
  'Shine your lantern at monsters on the map to stun them, then strike first.',
  'A small lamp by a boss door heals everyone and saves the game.',
  'Snuffed lamps are hidden everywhere. Someone in town will thank you.',
  'Watch for a foe winding up. A Chord knocks the charge out of it.'
];

if (typeof module !== 'undefined') module.exports = { TONES, ELEMENTS, need, MAX_LEVEL, SKILLS, STATS, HEROES, ARM_POWER, COAT_DEF, COAT_HP, COATS, TIER_COST, ITEMS, CHARMS, FOES, GROUPS, TIPS };
