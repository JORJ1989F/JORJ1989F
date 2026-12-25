/* Tidelost, the second game: all its words and numbers. Same shapes as data.js and story.js. */
const TIDE = {};
{
  const S = {}, sk = (id, name, tone, o) => { S[id] = { name, tone, ...o }; }, hit = (el, to, pow, use, cost, text, more = {}) => ({ kind: 'hit', el, to, pow, use, cost, text, ...more });
  // tone is the way a skill pushes the tide: 'flow' brings it in, 'ebb' sends it out
  /* Maud, the Helmswoman */
  sk('wheel', 'Wheel Bash', 'ebb', hit('steel', 'foe', 1.0, 'atk', 0, 'A ship\u2019s wheel to the shins. Restores 3 pluck.', { gain: 3 }));
  sk('brace', 'Brace', 'flow', { kind: 'buff', to: 'self', add: { taunt: 3, guard: 3 }, cost: 4, text: 'Foes must attack Maud, and she takes half damage. 3 turns.' });
  sk('hardover', 'Hard Over', 'flow', hit('steel', 'foe', 1.7, 'atk', 6, 'A full turn of the wheel into one foe.'));
  sk('bulwark', 'Batten Down', 'ebb', { kind: 'buff', to: 'allies', shield: .2, cost: 10, text: 'Everyone gains a shield worth 20% of their HP.' });
  sk('broadside', 'Broadside', 'flow', hit('steel', 'foes', 1.35, 'atk', 11, 'Swings into every foe at once.'));
  sk('ram', 'Ramming Speed', 'ebb', hit('steel', 'foe', 3.1, 'atk', 17, 'The whole ferry\u2019s worth, in one hit.', { delay: .5 }));
  /* Corin, the Harpooner */
  sk('jab', 'Jab', 'ebb', hit('steel', 'foe', 1.0, 'atk', 0, 'Quick and pointy. Restores 3 pluck.', { gain: 3 }));
  sk('longthrow', 'Long Throw', 'flow', hit('steel', 'foe', 1.65, 'atk', 5, 'A harpoon from right across the deck.', { crit: .15 }));
  sk('reelin', 'Reel In', 'ebb', hit('steel', 'foe', 1.2, 'atk', 5, 'Hits, and drags the foe\u2019s next turn back.', { delay: .6 }));
  sk('coldiron', 'Cold Iron', 'flow', hit('rime', 'foe', 1.8, 'atk', 8, 'A harpoon packed in ice.'));
  sk('threelines', 'Three Lines', 'ebb', hit('steel', 'foe', .85, 'atk', 11, 'Three throws at one foe.', { hits: 3 }));
  sk('bigone', 'The Big One', 'flow', hit('steel', 'foe', 3.4, 'atk', 18, 'The one he always says got away.', { crit: .2 }));
  /* June, the Stormcatcher */
  sk('uncork', 'Uncork', 'flow', hit('steel', 'foe', .8, 'mag', 0, 'Pops a bottle of stiff breeze. Restores 4 pluck.', { gain: 4 }));
  sk('zap', 'Bottled Bolt', 'ebb', hit('spark', 'foe', 1.55, 'mag', 5, 'Spark on one foe.'));
  sk('squall', 'Cold Squall', 'flow', hit('rime', 'foe', 1.55, 'mag', 5, 'Rime on one foe.'));
  sk('fireweather', 'Red Sky', 'ebb', hit('ember', 'foe', 1.55, 'mag', 5, 'Ember on one foe.'));
  sk('sheet', 'Sheet Lightning', 'flow', hit('spark', 'foes', 1.3, 'mag', 11, 'Spark on every foe.'));
  sk('hail', 'Hail', 'ebb', hit('rime', 'foes', 1.4, 'mag', 12, 'Rime on every foe.'));
  sk('perfect', 'Perfect Storm', 'flow', hit('spark', 'foes', 1.9, 'mag', 18, 'Every bottle at once. Stand well back.'));
  /* Linnet, the Shantysinger */
  sk('squeeze', 'Sour Note', 'ebb', hit('steel', 'foe', .85, 'mag', 0, 'A wheeze that hurts. Restores 4 pluck.', { gain: 4 }));
  sk('heave', 'Heave', 'flow', { kind: 'heal', to: 'ally', pow: 2.1, cost: 5, text: 'Heals one friend.' });
  sk('foghorn', 'Low Drone', 'ebb', hit('spark', 'foe', 1.4, 'mag', 5, 'Spark on one foe, right in the teeth.'));
  sk('rouse', 'All Hands', 'flow', { kind: 'revive', to: 'fallen', frac: .5, cost: 12, text: 'Gets a fallen friend up with half HP.' });
  sk('haul', 'Haul Together', 'flow', { kind: 'heal', to: 'allies', pow: 1.45, cost: 12, text: 'Heals everyone.' });
  sk('capstan', 'Capstan Song', 'ebb', { kind: 'buff', to: 'allies', add: { up: 3 }, cost: 12, text: 'Everyone deals 30% more damage. 3 turns.' });
  sk('homeward', 'Homeward Bound', 'flow', { kind: 'heal', to: 'allies', pow: 1.1, add: { regen: 4 }, cleanse: true, cost: 16, text: 'Heals, cures ailments and keeps healing for 4 turns.' });
  /* Dab, the Cabin Boy, and his crab */
  sk('pinch', 'Pinch', 'flow', hit('steel', 'foe', .95, 'atk', 0, 'Sergeant the crab does the work. Restores 3 pluck.', { gain: 3 }));
  sk('bilge', 'Bilge Bucket', 'ebb', hit('steel', 'foe', .9, 'atk', 4, 'Hits and poisons for 4 turns. Do not ask what was in it.', { give: { poison: 4 } }));
  sk('tangle', 'Tangle', 'flow', hit('steel', 'foe', 1.1, 'atk', 5, 'Hits and slows the foe for 3 turns.', { give: { slow: 3 } }));
  sk('salvage', 'Finders Keepers', 'ebb', hit('steel', 'foe', 1.3, 'atk', 4, 'Hits and picks up a few coins.', { steal: true }));
  sk('hotrivet', 'Hot Rivet', 'flow', hit('ember', 'foe', 1.75, 'atk', 10, 'A glowing rivet that is often critical.', { crit: .5 }));
  sk('crabs', 'Sergeant\u2019s Army', 'ebb', hit('steel', 'foes', 1.6, 'atk', 15, 'All of the crabs. Foes also lose defense.', { give: { down: 3 } }));
  /* Whit, the Mapmaker */
  sk('ruler', 'Straight Edge', 'ebb', hit('steel', 'foe', .95, 'atk', 0, 'Exactly twelve inches of pain. Restores 4 pluck.', { gain: 4 }));
  sk('shortcut', 'Short Cut', 'flow', { kind: 'buff', to: 'ally', add: { haste: 3, evade: 3 }, cost: 6, text: 'One friend speeds up and dodges half of all attacks. 3 turns.' });
  sk('redink', 'Red Ink', 'ebb', hit('ember', 'foe', 1.5, 'both', 5, 'Ember on one foe. X marks the spot.'));
  sk('monsters', 'Here Be Monsters', 'flow', hit('steel', 'foes', .6, 'both', 7, 'Every foe loses defense.', { give: { down: 3 } }));
  sk('fold', 'Fold the Map', 'ebb', hit('steel', 'foes', 1.3, 'both', 11, 'Folds the ground every foe is standing on.'));
  sk('trade', 'Trade Winds', 'flow', { kind: 'buff', to: 'allies', add: { haste: 3 }, cost: 14, text: 'Everyone acts faster for 3 turns.' });
  /* foes. pull: the way they drag the tide */
  const f = (id, name, o) => { S[id] = { name, ...o }; };
  f('clack', 'Clack', { el: 'steel', kind: 'hit', to: 'foe', pow: 1, use: 'atk', pull: -1 }); f('nibble', 'Nibble', { el: 'steel', kind: 'hit', to: 'foe', pow: .85, use: 'atk' });
  f('sting', 'Sting', { el: 'spark', kind: 'hit', to: 'foe', pow: .85, use: 'atk', give: { poison: 2 }, pull: 1 }); f('puff', 'Puff Up', { kind: 'buff', to: 'self', add: { guard: 2 }, pull: 1 });
  f('spray', 'Sand Spray', { el: 'steel', kind: 'hit', to: 'foes', pow: .55, use: 'atk', give: { down: 1 }, pull: -1 }); f('whip', 'Rope Whip', { el: 'steel', kind: 'hit', to: 'foe', pow: .65, hits: 2, use: 'atk' });
  f('organ', 'Pipe Blast', { el: 'spark', kind: 'hit', to: 'foes', pow: .75, use: 'atk', pull: 1 }); f('grand', 'Grand Finale', { el: 'steel', kind: 'hit', to: 'foes', pow: 1.4, use: 'atk', charge: 'Every pipe takes a breath...', pull: 1 });
  f('slack', 'Slack Water', { kind: 'hush', to: 'foes' }); f('knot', 'Tighten', { el: 'steel', kind: 'hit', to: 'foe', pow: 1, use: 'atk', give: { slow: 2 } });
  f('gang', 'Gang Up', { kind: 'buff', to: 'allies', add: { up: 2 }, pull: -1 }); f('claw', 'Great Claw', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.35, use: 'atk', pull: -1 });
  f('cannon', 'Old Cannons', { el: 'ember', kind: 'hit', to: 'foes', pow: .7, use: 'atk' }); f('drop', 'Drop the Mast', { el: 'steel', kind: 'hit', to: 'foe', pow: 2.4, use: 'atk', charge: 'The mainmast begins to lean...', pull: -1 }); f('hide', 'Into the Hull', { kind: 'buff', to: 'self', add: { guard: 2, up: 2 } });
  f('glare', 'Bright Lure', { el: 'spark', kind: 'hit', to: 'foe', pow: 1, use: 'atk', give: { down: 2 }, pull: 1 }); f('roll', 'Roll Over', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.1, use: 'atk' }); f('ink', 'Cold Ink', { el: 'rime', kind: 'hit', to: 'foes', pow: .6, use: 'atk', give: { slow: 1 }, pull: 1 });
  f('gulp', 'Gulp', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.4, use: 'atk', drain: 6, pull: -1 }); f('beam', 'Lamp Room', { el: 'spark', kind: 'hit', to: 'foes', pow: 1.35, use: 'atk', charge: 'The light in its throat grows...', pull: 1 }); f('digest', 'Digest', { kind: 'heal', to: 'self', frac: .06 });
  f('snag', 'Snag', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.1, use: 'atk', give: { slow: 1 }, pull: -1 }); f('gale', 'Gale', { el: 'rime', kind: 'hit', to: 'foes', pow: .65, use: 'atk', pull: 1 }); f('windlass', 'Windlass', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.4, use: 'atk', pull: -1 });
  f('cast', 'Long Cast', { el: 'steel', kind: 'hit', to: 'foe', pow: 1.3, use: 'atk', pull: -1 }); f('trawl', 'Trawl', { el: 'steel', kind: 'hit', to: 'foes', pow: .8, use: 'atk', give: { slow: 2 }, pull: -1 }); f('stubborn', 'Stubborn', { kind: 'heal', to: 'self', frac: .055 });
  f('wave', 'Black Wave', { el: 'rime', kind: 'hit', to: 'foes', pow: 1.4, use: 'atk', charge: 'It pulls back, and back, and back...', pull: 1 }); f('drown', 'Cold Hand', { el: 'rime', kind: 'hit', to: 'foe', pow: 1.4, use: 'atk', give: { slow: 2, down: 2 }, pull: 1 }); f('moan', 'Undertone', { el: 'spark', kind: 'hit', to: 'foes', pow: .7, use: 'atk', pull: -1 });

  const H = {
    maud: { name: 'Maud', job: 'Helmswoman', role: 'Protects the crew', blurb: 'Took the ship\u2019s wheel home every night so nobody else could steer.', base: [64, 16, 11, 5, 14, 9], gain: [11, 2.2, 2.1, .9, 2, .35], crit: .06, use: 'atk',
      learn: [[1, 'wheel'], [1, 'brace'], [2, 'hardover'], [5, 'bulwark'], [8, 'broadside'], [12, 'ram']], arms: ['Ferry Wheel', 'Brass-bound Wheel', 'Ironwood Wheel', 'Flagship Wheel', 'Wheel of the World'] },
    corin: { name: 'Corin', job: 'Harpooner', role: 'Hits one foe very hard', blurb: 'Has never caught anything. Has never missed, either.', base: [50, 16, 13, 7, 9, 13], gain: [8.6, 2.4, 2.5, 1.2, 1.4, .5], crit: .14, use: 'atk',
      learn: [[1, 'jab'], [1, 'longthrow'], [3, 'reelin'], [5, 'coldiron'], [8, 'threelines'], [12, 'bigone']], arms: ['Boathook', 'Barbed Harpoon', 'Whalebone Harpoon', 'Tidesteel Harpoon', 'The Last Word'] },
    june: { name: 'June', job: 'Stormcatcher', role: 'Hits every weakness', blurb: 'Keeps the weather in bottles. Some of them are labelled.', base: [38, 26, 6, 14, 6, 11], gain: [6.2, 3.6, 1, 2.7, 1, .42], crit: .06, use: 'mag',
      learn: [[1, 'uncork'], [1, 'zap'], [1, 'squall'], [3, 'fireweather'], [6, 'sheet'], [9, 'hail'], [12, 'perfect']], arms: ['Jam Jar', 'Cork-top Flask', 'Green Demijohn', 'Thunder Jar', 'The Sky, Bottled'] },
    linnet: { name: 'Linnet', job: 'Shantysinger', role: 'Heals and revives', blurb: 'Knows four hundred verses and is not afraid to use them.', base: [42, 26, 7, 12, 8, 10], gain: [7, 3.6, 1.1, 2.2, 1.2, .42], crit: .05, use: 'mag',
      learn: [[1, 'squeeze'], [1, 'heave'], [2, 'foghorn'], [4, 'rouse'], [7, 'haul'], [10, 'capstan'], [13, 'homeward']], arms: ['Patched Squeezebox', 'Reed Squeezebox', 'Pearl Squeezebox', 'Silver-reed Box', 'Lungs of the Sea'] },
    dab: { name: 'Dab', job: 'Cabin Boy', role: 'Quick, sneaky, lucky', blurb: 'The crab is called Sergeant. The crab outranks him.', base: [44, 16, 12, 7, 8, 16], gain: [7.5, 2.3, 2.2, 1, 1.2, .6], crit: .2, use: 'atk',
      learn: [[1, 'pinch'], [1, 'bilge'], [3, 'tangle'], [5, 'salvage'], [8, 'hotrivet'], [12, 'crabs']], arms: ['Bent Fork', 'Marlinspike', 'Good Sharp Spoon', 'Pearl Knife', 'General\u2019s Claw'] },
    whit: { name: 'Whit', job: 'Mapmaker', role: 'Speeds friends, weakens foes', blurb: 'Drew every inch of this coast. It has all moved.', base: [52, 20, 11, 11, 10, 11], gain: [8.6, 2.9, 2, 1.9, 1.5, .45], crit: .08, use: 'both',
      learn: [[1, 'ruler'], [1, 'redink'], [2, 'shortcut'], [5, 'monsters'], [8, 'fold'], [12, 'trade']], arms: ['School Ruler', 'Brass Dividers', 'Long Meridian', 'Star Sextant', 'True North'] }
  };
  Object.assign(TIDE, { SKILLS: S, HEROES: H,
    COATS: ['Darned Jersey', 'Oilskin', 'Sealed Oilskin', 'Copper-toed Rig', 'Stormproof'],
    ITEMS: {
      cake: { name: 'Fish Pie', text: 'Heals one friend for 45% HP.', price: 20, to: 'ally', heal: .45 }, flask: { name: 'Strong Tea', text: 'Restores 45% pluck to one friend.', price: 40, to: 'ally', oil: .45 },
      salts: { name: 'Cold Bucket', text: 'Gets a fallen friend up with 45% HP.', price: 50, to: 'fallen', revive: .45 }, basket: { name: 'Pot of Chowder', text: 'Heals everyone for 45% HP.', price: 110, to: 'allies', heal: .45 },
      cracker: { name: 'Signal Flare', text: 'Ember on every foe. Battle only.', price: 45, to: 'foes', dmg: 1, el: 'ember', battle: true }, thread: { name: 'Ball of Twine', text: 'Leads you out of any dungeon.', price: 30, to: 'none', field: true } },
    CHARMS: {
      cork: { name: 'Life Ring', text: '+15% max HP', hp: .15 }, buckle: { name: 'Gull Feather', text: '+12% speed', spd: .12 }, thimble: { name: 'Barnacle Badge', text: '+15% defense', def: .15 }, wick: { name: 'Shark Tooth', text: '+12% attack and magic', pow: .12 },
      spare: { name: 'Second Kettle', text: 'Skills cost 25% less pluck', cost: .25 }, button: { name: 'Lucky Hook', text: '+12% critical chance', crit: .12 }, clapper: { name: 'Loud Conch', text: 'Breakers are 35% stronger', chord: .35 }, star: { name: 'Moon Pearl', text: '+10% to everything', hp: .1, spd: .1, def: .1, pow: .1, crit: .1 } },
    FOES: {
      scuttler: { name: 'Teacup Crab', hp: 48, atk: 20, def: 6, spd: 9, xp: 12, gold: 9, weak: ['spark'], resist: [], moves: [['clack', 3], ['spray', 1]] },
      puffling: { name: 'Puffling', hp: 34, atk: 18, def: 3, spd: 13, xp: 10, gold: 7, weak: ['ember', 'steel'], resist: ['rime'], moves: [['nibble', 3], ['puff', 1]] },
      jellybrella: { name: 'Jellybrella', hp: 36, atk: 18, def: 3, spd: 12, xp: 11, gold: 8, weak: ['ember', 'rime'], resist: ['spark'], moves: [['sting', 2], ['nibble', 1]] },
      clamjaw: { name: 'Clamjaw', hp: 66, atk: 22, def: 14, spd: 7, xp: 17, gold: 14, weak: ['ember', 'spark'], resist: ['steel'], moves: [['clack', 3], ['puff', 1]] },
      reeforgan: { name: 'The Reef Organ', hp: 780, atk: 31, def: 9, spd: 10, xp: 110, gold: 160, boss: true, weak: ['ember'], resist: ['spark'], moves: [['organ', 2], ['clack', 2], ['grand', 2], ['slack', 1]] },
      knotling: { name: 'Knotling', hp: 112, atk: 50, def: 11, spd: 15, xp: 44, gold: 22, weak: ['ember', 'steel'], resist: ['spark'], moves: [['whip', 2], ['knot', 1]] },
      mopsy: { name: 'Swabber', hp: 100, atk: 49, def: 10, spd: 18, xp: 42, gold: 20, weak: ['ember', 'spark'], resist: ['rime'], moves: [['nibble', 2], ['spray', 1]] },
      figurehead: { name: 'Loose Figurehead', hp: 150, atk: 54, def: 24, spd: 9, xp: 48, gold: 25, weak: ['ember', 'rime'], resist: ['steel'], moves: [['clack', 3], ['gang', 1]] },
      cannoncrab: { name: 'Cannon Crab', hp: 134, atk: 57, def: 16, spd: 13, xp: 50, gold: 26, weak: ['rime', 'spark'], resist: ['ember'], moves: [['clack', 2], ['cannon', 1]] },
      hermit: { name: 'The Hermit Admiral', hp: 1900, atk: 64, def: 21, spd: 13, xp: 380, gold: 380, boss: true, weak: ['spark'], resist: ['ember'], moves: [['claw', 3], ['cannon', 2], ['drop', 2], ['hide', 1], ['slack', 1]] },
      glimmer: { name: 'Glimmerjaw', hp: 165, atk: 80, def: 16, spd: 18, xp: 70, gold: 35, weak: ['spark', 'steel'], resist: ['rime'], moves: [['nibble', 2], ['glare', 1]] },
      rollypod: { name: 'Rollypod', hp: 250, atk: 86, def: 38, spd: 10, xp: 80, gold: 42, weak: ['ember', 'spark'], resist: ['steel'], moves: [['roll', 3], ['puff', 1]] },
      inkpot: { name: 'Inkpot', hp: 160, atk: 79, def: 14, spd: 19, xp: 68, gold: 34, weak: ['ember', 'spark'], resist: ['rime'], moves: [['ink', 1], ['nibble', 2]] },
      tubeworm: { name: 'Chimney Worm', hp: 215, atk: 88, def: 22, spd: 12, xp: 76, gold: 38, weak: ['rime', 'steel'], resist: ['ember'], moves: [['clack', 2], ['cannon', 1]] },
      gulper: { name: 'The Gulper', hp: 2700, atk: 84, def: 30, spd: 13, xp: 820, gold: 650, boss: true, weak: ['ember'], resist: ['rime'], moves: [['gulp', 3], ['ink', 2], ['beam', 2], ['digest', 1], ['slack', 1]] },
      reelhand: { name: 'Reelhand', hp: 280, atk: 98, def: 28, spd: 16, xp: 126, gold: 50, weak: ['rime', 'spark'], resist: [], moves: [['snag', 2], ['windlass', 1]] },
      bonegull: { name: 'Storm Gull', hp: 210, atk: 92, def: 18, spd: 24, xp: 118, gold: 46, weak: ['spark', 'steel'], resist: ['rime'], moves: [['nibble', 2], ['gale', 1]] },
      chainling: { name: 'Chainling', hp: 360, atk: 106, def: 44, spd: 13, xp: 140, gold: 60, weak: ['rime', 'ember'], resist: ['steel'], moves: [['windlass', 3], ['gang', 1]] },
      rusk: { name: 'Captain Ebba Rusk', hp: 3100, atk: 90, def: 34, spd: 18, xp: 0, gold: 0, boss: true, weak: ['spark', 'ember'], resist: [], moves: [['cast', 3], ['trawl', 2], ['stubborn', 1], ['slack', 1]] },
      undertow: { name: 'The Undertow', hp: 4400, atk: 99, def: 36, spd: 17, xp: 0, gold: 0, boss: true, weak: ['ember', 'rime', 'spark'], resist: ['steel'], moves: [['drown', 3], ['moan', 2], ['wave', 3], ['slack', 2]] } },
    GROUPS: { coral: [['scuttler', 'puffling'], ['puffling', 'puffling'], ['jellybrella', 'scuttler'], ['jellybrella', 'puffling']], cathedral: [['clamjaw', 'puffling'], ['scuttler', 'scuttler', 'puffling'], ['jellybrella', 'clamjaw'], ['jellybrella', 'jellybrella', 'puffling']], wrecks: [['mopsy', 'mopsy'], ['knotling', 'mopsy'], ['cannoncrab', 'mopsy']], wreckyard: [['figurehead', 'knotling'], ['cannoncrab', 'cannoncrab'], ['knotling', 'knotling', 'mopsy'], ['figurehead', 'cannoncrab']], deep: [['glimmer', 'glimmer'], ['inkpot', 'glimmer'], ['tubeworm', 'inkpot']], glowdeep: [['tubeworm', 'tubeworm', 'inkpot'], ['rollypod', 'glimmer'], ['glimmer', 'glimmer', 'inkpot'], ['rollypod', 'tubeworm']], moonhook: [['reelhand', 'reelhand', 'bonegull'], ['chainling', 'reelhand'], ['bonegull', 'bonegull', 'reelhand'], ['chainling', 'chainling']] },
    TIPS: ['Flow skills bring the tide in and ebb skills send it out. Push it to either end for a big effect.', 'High water crashes over every foe. Low water heals the whole crew.', 'Skills get stronger the more you use them. Look for the little stars.', 'Sound the horn at monsters on the map to stun them, then strike first.', 'A foe winding up will lose its nerve if a breaker hits it.', 'Monsters pull on the tide too. Watch the gauge.'],
    CAST: { pike: 'Harbourmaster Pike', gantry: 'Gantry', sprat: 'Mr. Sprat', barnaby: 'Widow Barnaby', tobit: 'Tobit the Post', minnow: 'Minnow', rusk: 'Captain Ebba Rusk', undertow: 'The Undertow', reeforgan: 'The Reef Organ', hermit: 'The Hermit Admiral', gulper: 'The Gulper' },
    GOALS: ['Cut the first mooring in the Coral Cathedral, north-east over the reef', 'Take the low road to the Long Wreck', 'Go down into the Glowdeep, past the wrecks', 'Climb Moonhook Light at the edge of the shelf', 'Enjoy the water'], GOAL_AT: ['cathedral', 'wreckyard', 'glowdeep', 'moonhook', 'town'],
    TALK: {
      intro: [['', 'On the third of May, at ten past six in the morning, the tide went out at Harrow Quay.'], ['', 'That was in the spring. It is nearly winter now, and it has not come back in.'], ['', 'The four o\u2019clock ferry is still waiting to leave. So is her crew.']],
      arrive: [['pike', 'Crew of the Patient Margaret! You are two hundred and four days late.'], ['1', 'We\u2019re a boat. There\u2019s no water.'], ['pike', 'I\u2019m aware of the water. I have written it a very stern letter.'], ['pike', 'Look up there, though. What\u2019s wrong with the moon?'], ['2', 'It\u2019s... on a chain?'], ['pike', 'Somebody has moored the moon. Three great lines, made fast somewhere out on the sea floor. While it can\u2019t move, neither can the tide.'], ['3', 'And you want us to go and cut them.'], ['pike', 'Gantry has put wheels on your ferry. You sail at once. The first line runs down into the Coral Cathedral, north-east across the reef.'], ['pike', 'Stock up with Mr. Sprat before you go. And wipe your feet when you come back, there is sand simply everywhere.']],
      mayor: [[['pike', 'The Coral Cathedral is north-east, over the reef. Mind the teacups. They bite.']], [['pike', 'Did you feel that? A puddle came in! An actual puddle!'], ['pike', 'The chain across the low road has fallen as well. The next mooring is in the Long Wreck, down in the ship graveyard.']], [['pike', 'There is water under the pier. I stood in it. I may have cried a little, which helped.'], ['pike', 'The last line goes into the Glowdeep, south-east beyond the wrecks. Take a lamp.']], [['pike', 'The boats are nearly afloat, and the moon is straining like a dog on a lead.'], ['pike', 'It is all being held by one winch now, at the top of Moonhook Light. Somebody is up there. Do be careful.']], [['pike', 'High water at noon, low water at six. I have never been so happy to read a timetable.']]],
      smith: ['Wheels on a ferry. Best work I ever did, and I hate it. What else needs doing?', 'Each tide brings me in better scrap. Have a look.'], grocer: ['Fish pie, strong tea, a bucket of cold water. The fish has been hard to come by, so ask me no questions.'], innkeep: ['The Upturned Boat never charges ferry crew. You can\u2019t go anywhere, poor loves.'],
      child: [['minnow', 'Do you know about the tide in fights? Every skill either brings it in or sends it out!'], ['minnow', 'Push it ALL the way in and a massive wave squashes everybody. Send it ALL the way out and your side gets better!'], ['minnow', 'And if you do the same move lots, you get good at it. That\u2019s called practice. I hate it.']], childEnd: [['minnow', 'I\u2019m a fish now. Do not talk to me. I am a fish.']],
      nan: [['tobit', 'Forty years I\u2019ve delivered the sea\u2019s own post. Bottles with letters in. Now they\u2019re just lying about out there.'], ['tobit', 'Fourteen of them, by my reckoning. Bring me what you find and I\u2019ll see you right. Somebody is waiting for every one.']],
      collect: { 4: 'Four already! This one is to a lighthouse, with love. Here, for your trouble.', 9: 'Nine! I shall need a second bag. Take this, it was going to go off.', 14: 'That\u2019s the lot. Every letter the sea ever lost. I think you should have this. It came with no address.' }, wait: (c, n) => `${c} so far. Bring me ${n} and I\u2019ll have something for you.`, allDone: 'All delivered. Best round I ever did.',
      fog: ['A mooring chain as thick as a house lies across the way, humming with strain.', 'It runs up and up, all the way to the moon. It will not move while the line is tight.'],
      reeforgan: [['1', 'Is that a pipe organ?'], ['2', 'It was. Something\u2019s moved in.'], ['reeforgan', 'Mmmmmmmmmmmm.'], ['3', 'The mooring line goes right through the middle of it. It must hum all day and all night.'], ['reeforgan', 'LOUDER?'], ['4', 'I think it has been wanting an audience.']],
      reeforganEnd: [['reeforgan', 'Mm. Quiet. Nice.'], ['', 'The first line parts with a crack like thunder. High above, the moon gives a small, hopeful jerk.'], ['3', 'Listen. Is that... trickling?'], ['', 'The first water is coming home. The chain across the low road goes slack.']],
      hermit: [['hermit', 'State your vessel!'], ['1', 'The Patient Margaret. We\u2019re the four o\u2019clock ferry.'], ['hermit', 'There is no four o\u2019clock! There is no sea! I moved into the largest ship on the coast and there is NO SEA!'], ['2', 'You\u2019ve got the mooring line wrapped round your foot, sir.'], ['hermit', 'It is holding my ship steady. You shall not touch it. ALL HANDS!']],
      hermitEnd: [['hermit', 'I only wanted to go somewhere in it. Just once.'], ['', 'The second line falls. Down in the dark of the hold, something begins to slosh.'], ['4', 'Give it a day or two, Admiral. You might get your wish.'], ['', 'The tide is creeping up the sand. The chain across the deep road has dropped.']],
      gulper: [['3', 'There\u2019s a light on. Down there. Is it a house?'], ['', 'The light opens its mouth.'], ['gulper', 'HAVE YOU SEEN THE SEA. IT WAS HERE. I SHUT MY EYES AND IT WAS GONE.'], ['1', 'We\u2019re trying to get it back for you.'], ['gulper', 'I SWALLOWED THE LINE. IT GOES UP. I THOUGHT THE SEA WOULD BE ON THE END OF IT.']],
      gulperEnd: [['gulper', 'OH. THERE YOU ARE.'], ['', 'The last line comes loose, and cold clean water pours into the trench from every side.'], ['2', 'Time to go. Time to go right now.'], ['', 'All three moorings are cut. But the moon has only moved an inch. One winch is still holding it, up at Moonhook Light.']],
      keeper: [['rusk', 'That\u2019s far enough. The deck\u2019s slippery and I\u2019ve nobody left to fish you out.'], ['1', 'Captain Rusk? They said you were lost with the Kittiwake.'], ['rusk', 'I was ashore. My brother took her out for me, one night, because I had a cold.'], ['rusk', 'Nine years I dragged for that boat. You can\u2019t find a thing with all that water in the way. So I moved the water.'], ['2', 'Did you find her?'], ['rusk', 'I\u2019ve walked every mile of it. There\u2019s a lot of boats down there. There\u2019s a lot of brothers.'], ['4', 'Captain, people need the sea.'], ['rusk', 'And I need ONE MORE DAY to look. Step away from the winch.']],
      between: [['rusk', 'It\u2019s no use. I know it\u2019s no use. Take the brake off, then.'], ['', 'The winch does not turn. Far below, something enormous takes hold of the other end.'], ['undertow', 'HELD BACK. HELD BACK. HELD BACK.'], ['3', 'That\u2019s all the water. That is every tide that didn\u2019t come in.'], ['undertow', 'TWO HUNDRED TIDES. I WILL COME IN ALL AT ONCE.'], ['rusk', 'It\u2019ll take the town. Ferry crew! You know how to meet a wave. Bow on. Stand by me!']],
      ending: [['', 'The great wave breaks. It breaks once, a long way out, and rolls up the shore no higher than your knees.'], ['', 'And above it the moon, with nothing holding on to it at all, begins to move.'], ['rusk', 'There\u2019s a letter in this bottle. It was right by the door. The whole time.'], ['rusk', '\u201cEbba. Lost the boat, sorry. Picked up by a trawler, long story. Living in Port Anselm. Come and shout at me.\u201d'], ['1', 'Port Anselm. That\u2019s on our way.']],
      morning: [['pike', 'The four o\u2019clock ferry is now boarding! It\u2019s only seven months late!'], ['minnow', 'It\u2019s WET! Everything\u2019s WET! It\u2019s BRILLIANT!'], ['barnaby', 'That\u2019s the sea for you. Come in, take your boots off, or don\u2019t.'], ['1', 'Cast off, then. We\u2019ve a passenger waiting.']],
      taught: [['minnow', 'Remember! The up-wave skills bring the tide in, and the down-wave skills send it out.'], ['minnow', 'Get it all the way to the top and a huge BREAKER hits every monster. All the way to the bottom and your crew gets healed!'], ['minnow', 'And when the ring closes in, press the action button right on time.']] }
  });
}
if (typeof module !== 'undefined') module.exports = { TIDE };
