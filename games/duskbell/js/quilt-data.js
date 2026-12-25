/* Quiltwake, the third game: all its words and numbers. Same shapes as data.js and tide-data.js. */
const QUILT = {}, DRESS = {};
{
  const S = {}, sk = (id, name, o) => { S[id] = { name, ...o }; }, hit = (el, to, pow, use, cost, text, more = {}) => ({ kind: 'hit', el, to, pow, use, cost, text, ...more });
  /* what each person can always do, whatever they are wearing */
  sk('torchbonk', 'Torch Bonk', hit('steel', 'foe', 1, 'atk', 0, 'A big heavy torch. Restores 4 winks.', { gain: 4 }));
  sk('whogoes', 'Who Goes There?', hit('steel', 'foe', 1.35, 'atk', 5, 'Hits, and startles the foe back in the turn order.', { delay: .6 }));
  sk('allswell', 'All\u2019s Well', { kind: 'buff', to: 'allies', add: { regen: 3, guard: 2 }, cost: 13, text: 'Everyone takes half damage for 2 turns and heals for 3.' });
  sk('rollingpin', 'Rolling Pin', hit('steel', 'foe', 1.05, 'atk', 0, 'Flattens one foe slightly. Restores 3 winks.', { gain: 3 }));
  sk('hotrolls', 'Hot Rolls', hit('ember', 'foes', .95, 'atk', 7, 'Fresh out of the oven, at every foe.', { far: 1 }));
  sk('knead', 'Knead', hit('steel', 'foe', 1.35, 'atk', 13, 'Both fists, twice. Dough or monster, it works the same.', { hits: 2 }));
  sk('doors', 'Doors Closing', hit('steel', 'foe', 1, 'atk', 0, 'Mind your fingers. Restores 4 winks.', { gain: 4 }));
  sk('express', 'Express', { kind: 'buff', to: 'ally', add: { haste: 3, evade: 2 }, cost: 6, text: 'One friend speeds up for 3 turns and dodges for 2.' });
  sk('allchange', 'All Change', hit('steel', 'foes', 1.15, 'both', 11, 'Hits every foe and adds one extra feather.', { feather: 1, far: 1 }));
  sk('remark', 'Pointed Remark', hit('steel', 'foe', .9, 'mag', 0, 'Clever and hurtful. Restores 5 winks.', { gain: 5 }));
  sk('comet', 'Small Comet', hit('rime', 'foe', 1.5, 'mag', 5, 'Rime on one foe, from a great height.'));
  sk('eclipse', 'Eclipse', hit('spark', 'foe', 2.7, 'mag', 14, 'Spark on one foe, right on schedule.'));
  sk('thermo', 'Thermometer', hit('steel', 'foe', .9, 'mag', 0, 'Say aah. Restores 5 winks.', { gain: 5 }));
  sk('plaster', 'Plaster', { kind: 'heal', to: 'ally', pow: 1.7, cleanse: true, cost: 5, text: 'Heals one friend and cures ailments.' });
  sk('rounds', 'Night Rounds', { kind: 'heal', to: 'allies', pow: 1.2, cost: 11, text: 'Heals everyone, whether they like it or not.' });
  sk('edition', 'Early Edition', hit('steel', 'foe', .95, 'atk', 0, 'A rolled-up newspaper, thrown hard. Restores 4 winks.', { gain: 4, far: 1 }));
  sk('bikebell', 'Bicycle Bell', hit('spark', 'foes', .6, 'atk', 6, 'Rattles every foe and slows them for 2 turns.', { give: { slow: 2 }, far: 1 }));
  sk('letterbox', 'Through the Letterbox', hit('steel', 'foe', 2.2, 'atk', 13, 'One perfect throw. Very often critical.', { crit: .5, far: 1 }));
  /* costumes. mult is attack, magic, defense, speed */
  const dress = (id, name, short, mult, resist, blurb, moves) => { DRESS[id] = { name, short, mult, resist, blurb, moves: moves.map(([k, n, o]) => (sk(k, n, { ...o, dress: id }), k)) }; };
  dress('pot', 'Saucepan Knight', 'Knight', [1.05, .8, 1.45, .9], ['steel'], 'Sturdy. Protects everybody and boils over.', [
    ['lids', 'Lids Up', { kind: 'buff', to: 'self', add: { taunt: 3, guard: 3 }, cost: 4, text: 'Foes must attack you, and you take half damage. 3 turns.' }],
    ['ladle', 'Ladle', hit('steel', 'foe', 1.65, 'atk', 5, 'The good ladle. One foe.')],
    ['soup', 'Soup for Everyone', { kind: 'buff', to: 'allies', shield: .2, cost: 10, text: 'Everyone gains a shield worth 20% of their HP.' }],
    ['boil', 'Boil Over', hit('ember', 'foes', 1.5, 'atk', 12, 'Ember on every foe. Do not leave unattended.', { far: 1 })]]);
  dress('dragon', 'Paper Dragon', 'Dragon', [.9, 1.2, .9, 1], ['ember'], 'Ember magic, folded neatly.', [
    ['flame', 'Little Flame', hit('ember', 'foe', 1.55, 'mag', 5, 'Ember on one foe.')],
    ['papercut', 'Paper Cut', hit('steel', 'foe', .85, 'mag', 5, 'Two small cuts that sting all day.', { hits: 2 })],
    ['bigflame', 'Big Flame', hit('ember', 'foes', 1.35, 'mag', 11, 'Ember on every foe.')],
    ['unfold', 'Unfold', hit('ember', 'foe', 3.1, 'mag', 17, 'The dragon opens out to its real size.')]]);
  dress('owl', 'Night Owl', 'Owl', [.8, 1.15, 1, 1], ['rime'], 'Heals, revives and never sleeps anyway.', [
    ['milk', 'Warm Milk', { kind: 'heal', to: 'ally', pow: 2.1, cost: 5, text: 'Heals one friend.' }],
    ['hoot', 'Rude Hoot', { kind: 'revive', to: 'fallen', frac: .5, cost: 12, text: 'Gets a fallen friend up with half HP.' }],
    ['wing', 'Under One Wing', { kind: 'heal', to: 'allies', pow: 1.45, cost: 12, text: 'Heals everyone.' }],
    ['chorus3', 'Dawn Chorus', { kind: 'heal', to: 'allies', pow: 1.1, add: { regen: 4 }, cleanse: true, cost: 16, text: 'Heals, cures ailments and keeps healing for 4 turns.' }]]);
  dress('fox', 'Fox Burglar', 'Fox', [1.1, .85, .85, 1.3], [], 'Fast, sneaky and full of holes.', [
    ['fingers', 'Light Fingers', hit('steel', 'foe', 1.35, 'atk', 4, 'Hits and picks up a few coins.', { steal: true })],
    ['tiptoe', 'Tiptoe', { kind: 'buff', to: 'self', add: { haste: 3, evade: 3 }, cost: 6, text: 'You speed up and dodge half of all attacks. 3 turns.' }],
    ['swag', 'Swag Bag', hit('steel', 'foe', .85, 'atk', 11, 'Three swings of a very full bag.', { hits: 3 })],
    ['bigjob', 'The Big Job', hit('steel', 'foe', 3.2, 'atk', 17, 'One enormous hit that is often critical.', { crit: .25 })]]);
  dress('cloud', 'Small Thundercloud', 'Cloud', [.8, 1.2, .9, 1.1], ['spark'], 'Spark and rime magic, with drizzle.', [
    ['static', 'Static', hit('spark', 'foe', 1.55, 'mag', 5, 'Spark on one foe.')],
    ['drizzle', 'Cold Drizzle', hit('rime', 'foe', 1.35, 'mag', 6, 'Rime on one foe, and slows it for 2 turns.', { give: { slow: 2 } })],
    ['rumble', 'Rumble', hit('spark', 'foes', 1.35, 'mag', 11, 'Spark on every foe.')],
    ['burst', 'Cloudburst', hit('rime', 'foes', 1.8, 'mag', 17, 'Rime on every foe. Bring a towel.')]]);
  dress('bear', 'Snow Bear', 'Bear', [1.2, .9, 1.25, .8], ['rime'], 'Slow, soft and extremely strong.', [
    ['hug', 'Bear Hug', hit('rime', 'foe', 1.75, 'atk', 6, 'Rime on one foe. Affectionate.')],
    ['snowball', 'Snowball', hit('rime', 'foes', 1.1, 'atk', 9, 'Rime on every foe, and slows them for 2 turns.', { give: { slow: 2 }, far: 1 })],
    ['hibernate', 'Quick Hibernate', { kind: 'heal', to: 'self', frac: .5, cleanse: true, cost: 7, text: 'Heals half of your own HP.' }],
    ['avalanche', 'Avalanche', hit('rime', 'foes', 1.8, 'atk', 16, 'Rime on every foe, and quite a lot of snow.', { far: 1 })]]);
  dress('bee', 'Queen Bee', 'Bee', [1.05, 1, .95, 1.15], [], 'Poison, honey and a lot of helpers.', [
    ['sting3', 'Royal Sting', hit('steel', 'foe', 1, 'atk', 4, 'Hits and poisons for 4 turns.', { give: { poison: 4 } })],
    ['honey', 'Honey', { kind: 'heal', to: 'ally', pow: 1.6, add: { regen: 3 }, cost: 7, text: 'Heals one friend now, and a little more for 3 turns.' }],
    ['waggle', 'Waggle Dance', { kind: 'buff', to: 'allies', add: { haste: 3 }, cost: 13, text: 'Everyone acts faster for 3 turns.' }],
    ['swarm', 'Swarm', hit('steel', 'foes', 1.55, 'atk', 14, 'Hits every foe and lowers their defense.', { give: { down: 3 }, far: 1 })]]);
  dress('moon', 'Moon Explorer', 'Explorer', [1, 1.15, 1.05, 1], ['steel'], 'Changes the turn order and throws rocks.', [
    ['float', 'Low Gravity', hit('spark', 'foe', 1.25, 'mag', 5, 'Spark on one foe, which floats off and loses time.', { delay: .6 })],
    ['shooting', 'Shooting Star', hit('ember', 'foe', 1.95, 'mag', 8, 'Ember on one foe. Make a wish.')],
    ['countdown', 'Countdown', { kind: 'buff', to: 'allies', add: { up: 3 }, cost: 12, text: 'Everyone deals 30% more damage. 3 turns.' }],
    ['moonrock', 'Moon Rock', hit('rime', 'foe', 3.2, 'mag', 18, 'A souvenir, delivered to one foe.', { delay: .5 })]]);
  dress('opera', 'Opera Singer', 'Singer', [.85, 1.25, .9, 1], ['spark'], 'Loud. Weakens foes and lifts spirits.', [
    ['highnote', 'High Note', hit('spark', 'foes', .75, 'mag', 7, 'Spark on every foe, and lowers their defense.', { give: { down: 3 } })],
    ['serenade', 'Serenade', { kind: 'heal', to: 'allies', pow: 1.15, cost: 9, text: 'Heals everyone a little.' }],
    ['bravo', 'Bravo!', { kind: 'heal', to: 'ally', pow: .6, oil: 14, cost: 3, text: 'Heals one friend a little and gives them 14 winks.' }],
    ['finale', 'The Last Act', hit('spark', 'foes', 1.95, 'mag', 18, 'Spark on every foe. There is always a last act.')]]);
  dress('grown', 'Proper Grown-Up', 'Grown-Up', [1.12, 1.12, 1.12, 1.08], ['steel', 'ember'], 'The most frightening costume of all.', [
    ['paperwork', 'Paperwork', hit('steel', 'foe', 1.1, 'both', 6, 'Hits one foe, then slows and weakens it for 3 turns.', { give: { slow: 3, down: 3 }, far: 1 })],
    ['letter', 'Firm Letter', hit('steel', 'foe', 2.05, 'both', 8, 'Very disappointed in one foe.', { far: 1 })],
    ['tea', 'Sensible Shoes', { kind: 'buff', to: 'allies', shield: .16, add: { guard: 2 }, cost: 11, text: 'Everyone gets a shield and takes half damage for 2 turns.' }],
    ['overtime', 'Overtime', hit('steel', 'foes', 1.95, 'both', 17, 'Hits every foe until well after six.', { far: 1 })]]);
  /* foes */
  const f = (id, name, o) => { S[id] = { name, ...o }; }, H1 = (id, name, el, pow, more) => f(id, name, { el, kind: 'hit', to: 'foe', pow, use: 'atk', ...more }), HA = (id, name, el, pow, more) => f(id, name, { el, kind: 'hit', to: 'foes', pow, use: 'atk', ...more });
  H1('bump', 'Bump', 'steel', 1); H1('nip', 'Nip', 'steel', .85); H1('yawn', 'Catching Yawn', 'spark', .8, { give: { slow: 2 } }); f('fluff', 'Fluff Up', { kind: 'buff', to: 'self', add: { guard: 2 } }); HA('pins', 'Pins', 'steel', .55, { give: { down: 1 } }); f('flock', 'Follow Me', { kind: 'buff', to: 'allies', add: { up: 2 } });
  f('lightsout', 'Lights Out', { kind: 'hush', to: 'foes' }); H1('fence', 'Over the Fence', 'steel', 1.35); HA('count', 'Nine Million and One', 'steel', 1.4, { charge: 'It backs up. It is taking a run at you...' }); HA('bleat', 'Dreadful Bleat', 'spark', .7);
  H1('jab3', 'Boxing Glove', 'steel', .68, { hits: 2 }); H1('dizzy', 'Dizzy Spin', 'steel', 1, { give: { slow: 2 } }); HA('marbles', 'Marbles', 'steel', .62); H1('windup', 'Overwound', 'spark', 1.05);
  H1('pendulum', 'Pendulum', 'steel', 1.35); HA('chimes', 'Quarter Past', 'spark', .72); HA('midnight', 'Midnight', 'spark', 1.35, { charge: 'The hands creep up to twelve...' }); f('rewind3', 'Five More Minutes', { kind: 'heal', to: 'self', frac: .05 });
  H1('mothdust', 'Moth Dust', 'ember', 1, { give: { down: 2 } }); HA('flap', 'Flap', 'rime', .6); H1('swallow', 'Swallow Sock', 'steel', 1.15, { drain: 5 }); H1('hook3', 'Hook', 'steel', 1.1);
  H1('grab', 'Grab an Ankle', 'steel', 1.45, { give: { slow: 1 } }); HA('dust', 'Sneeze', 'rime', .65, { give: { down: 1 } }); HA('lunge', 'EVERYTHING AT ONCE', 'steel', 1.35, { charge: 'Eleven hands reach out of the dark...' });
  H1('ring3', 'Alarm!', 'spark', 1.2, { give: { down: 1 } }); HA('glare3', 'Bright Bulb', 'ember', .66); H1('haunt', 'Cold Toes', 'rime', 1.15, { give: { slow: 1 } });
  H1('sit', 'Sit', 'steel', 1.4); HA('stomp', 'Woolly Stomp', 'steel', .82); f('cuddle', 'Cuddle', { kind: 'heal', to: 'self', frac: .055 });
  H1('boxes', 'Packing Boxes', 'steel', 1.35, { give: { down: 2 } }); HA('drizzle3', 'Grey Drizzle', 'rime', .7, { give: { slow: 1 } }); HA('goodbye', 'Goodbye', 'steel', 1.4, { charge: 'It looks at its watch. It is nearly time to go...' });

  const H = {
    hobb: { name: 'Hobb', job: 'Night Watchman', role: 'Tough, and hard to shift', blurb: 'Forty years of telling people to move along.', base: [62, 17, 11, 7, 12, 9], gain: [10.6, 2.4, 2.1, 1.3, 1.8, .36], crit: .06, use: 'both', wear: 'pot',
      learn: [[1, 'torchbonk'], [4, 'whogoes'], [9, 'allswell']], arms: ['Dented Torch', 'Rubber Torch', 'Searchlight', 'Lighthouse Torch', 'The Big Light'] },
    dot: { name: 'Dot', job: 'Night Baker', role: 'Hits very hard', blurb: 'Up at two every morning. Arms like a blacksmith.', base: [54, 17, 13, 7, 10, 10], gain: [9.2, 2.4, 2.5, 1.2, 1.5, .4], crit: .1, use: 'both', wear: 'fox',
      learn: [[1, 'rollingpin'], [4, 'hotrolls'], [9, 'knead']], arms: ['Rolling Pin', 'Beech Rolling Pin', 'Marble Rolling Pin', 'Iron Rolling Pin', 'The Flattener'] },
    ines: { name: 'Ines', job: 'Night Bus Driver', role: 'Quick, and good at anything', blurb: 'Knows every road in the county and most of the passengers.', base: [48, 20, 11, 10, 9, 13], gain: [8.2, 2.9, 2.1, 1.9, 1.35, .5], crit: .1, use: 'both', wear: 'dragon',
      learn: [[1, 'doors'], [4, 'express'], [9, 'allchange']], arms: ['Ticket Punch', 'Chrome Punch', 'Brass Punch', 'Inspector\u2019s Punch', 'Golden Ticket'] },
    mina: { name: 'Mina', job: 'Astronomer', role: 'The strongest magic', blurb: 'Has discovered two comets. One of them was a moth.', base: [40, 26, 7, 14, 7, 11], gain: [6.6, 3.6, 1.2, 2.65, 1.05, .42], crit: .06, use: 'both', wear: 'cloud',
      learn: [[1, 'remark'], [4, 'comet'], [9, 'eclipse']], arms: ['Cardboard Tube', 'Brass Telescope', 'Long Telescope', 'Silver Refractor', 'The Whole Sky'] },
    tove: { name: 'Tove', job: 'Night Nurse', role: 'Heals in any costume', blurb: 'Will know if you have not been drinking enough water.', base: [44, 26, 7, 12, 8, 10], gain: [7.4, 3.6, 1.2, 2.3, 1.25, .42], crit: .05, use: 'both', wear: 'owl',
      learn: [[1, 'thermo'], [4, 'plaster'], [9, 'rounds']], arms: ['Clipboard', 'Steel Clipboard', 'Matron\u2019s Clipboard', 'Silver Fob Watch', 'Doctor\u2019s Orders'] },
    rafi: { name: 'Rafi', job: 'Paperboy', role: 'Fast and very lucky', blurb: 'Starts at four in the morning. Has never seen the sun, he says.', base: [44, 17, 12, 8, 8, 16], gain: [7.6, 2.4, 2.3, 1.3, 1.2, .6], crit: .2, use: 'both', wear: 'fox',
      learn: [[1, 'edition'], [4, 'bikebell'], [9, 'letterbox']], arms: ['Local Paper', 'Evening Paper', 'Sunday Paper', 'Sunday Paper, All Sections', 'Stop Press'] }
  };
  Object.assign(QUILT, { SKILLS: S, HEROES: H,
    COATS: ['Old Dressing Gown', 'Flannel Pyjamas', 'Quilted Robe', 'Thermal Everything', 'Hot Water Bottle Cover'],
    ITEMS: {
      cake: { name: 'Midnight Toast', text: 'Heals one friend for 45% HP.', price: 20, to: 'ally', heal: .45 }, flask: { name: 'Cocoa', text: 'Restores 45% winks to one friend.', price: 40, to: 'ally', oil: .45 },
      salts: { name: 'Cold Flannel', text: 'Gets a fallen friend up with 45% HP.', price: 50, to: 'fallen', revive: .45 }, basket: { name: 'Midnight Feast', text: 'Heals everyone for 45% HP.', price: 110, to: 'allies', heal: .45 },
      cracker: { name: 'Hot Water Bottle', text: 'Ember on every foe. Battle only.', price: 45, to: 'foes', dmg: 1, el: 'ember', battle: true }, thread: { name: 'Bell Pull', text: 'Rings you out of any dungeon.', price: 30, to: 'none', field: true } },
    CHARMS: {
      cork: { name: 'Bed Socks', text: '+15% max HP', hp: .15 }, buckle: { name: 'Slippers', text: '+12% speed', spd: .12 }, thimble: { name: 'Second Blanket', text: '+15% defense', def: .15 }, wick: { name: 'Lucky Pillowcase', text: '+12% attack and magic', pow: .12 },
      spare: { name: 'Eye Mask', text: 'Skills cost 25% fewer winks', cost: .25 }, button: { name: 'Four-hole Button', text: '+12% critical chance', crit: .12 }, clapper: { name: 'Goose Down', text: 'Pillow fights are 35% stronger', chord: .35 }, star: { name: 'Moth-proof Star', text: '+10% to everything', hp: .1, spd: .1, def: .1, pow: .1, crit: .1 } },
    FOES: {
      lamb: { name: 'Pillow Lamb', hp: 40, atk: 18, def: 4, spd: 10, xp: 11, gold: 8, weak: ['ember', 'spark'], resist: ['rime'], moves: [['bump', 3], ['fluff', 1]] },
      buttonbug: { name: 'Buttonback', hp: 48, atk: 20, def: 9, spd: 9, xp: 12, gold: 9, weak: ['spark'], resist: [], moves: [['nip', 3], ['pins', 1]] },
      yawner: { name: 'Yawnling', hp: 38, atk: 18, def: 3, spd: 12, xp: 11, gold: 8, weak: ['steel', 'rime'], resist: ['spark'], moves: [['yawn', 2], ['nip', 1]] },
      gatepost: { name: 'Grumpy Gate', hp: 66, atk: 22, def: 14, spd: 7, xp: 17, gold: 14, weak: ['ember', 'rime'], resist: ['steel'], moves: [['bump', 3], ['flock', 1]] },
      ram: { name: 'The Nine Millionth Sheep', hp: 860, atk: 31, def: 9, spd: 10, xp: 115, gold: 160, boss: true, weak: ['ember'], resist: ['rime'], moves: [['fence', 2], ['bleat', 2], ['count', 2], ['lightsout', 1]] },
      boxer: { name: 'Box Boxer', hp: 118, atk: 51, def: 12, spd: 15, xp: 44, gold: 22, weak: ['ember', 'rime'], resist: [], moves: [['jab3', 3], ['fluff', 1]] },
      top: { name: 'Dizzy Top', hp: 104, atk: 49, def: 10, spd: 19, xp: 42, gold: 20, weak: ['rime', 'spark'], resist: ['steel'], moves: [['dizzy', 2], ['nip', 1]] },
      marble: { name: 'Marblemouth', hp: 150, atk: 54, def: 24, spd: 9, xp: 48, gold: 25, weak: ['ember', 'spark'], resist: ['rime'], moves: [['bump', 2], ['marbles', 1]] },
      mouse: { name: 'Clockwork Mouse', hp: 110, atk: 55, def: 14, spd: 17, xp: 48, gold: 25, weak: ['spark', 'steel'], resist: ['ember'], moves: [['windup', 2], ['flock', 1]] },
      tock: { name: 'Grandfather Tock', hp: 2050, atk: 64, def: 22, spd: 13, xp: 390, gold: 380, boss: true, weak: ['rime'], resist: ['steel'], moves: [['pendulum', 3], ['chimes', 2], ['midnight', 2], ['rewind3', 1], ['lightsout', 1]] },
      sock: { name: 'Sock Puppet', hp: 175, atk: 80, def: 17, spd: 18, xp: 70, gold: 35, weak: ['ember', 'steel'], resist: ['spark'], moves: [['swallow', 2], ['nip', 1]] },
      moth: { name: 'Linen Moth', hp: 160, atk: 78, def: 14, spd: 21, xp: 68, gold: 34, weak: ['ember', 'spark'], resist: [], moves: [['mothdust', 2], ['flap', 1]] },
      dustbun: { name: 'Dust Bunny', hp: 230, atk: 86, def: 30, spd: 12, xp: 78, gold: 40, weak: ['rime', 'spark'], resist: ['steel'], moves: [['bump', 3], ['fluff', 1]] },
      hanger: { name: 'Hangerbat', hp: 180, atk: 84, def: 20, spd: 17, xp: 72, gold: 36, weak: ['steel', 'rime'], resist: ['ember'], moves: [['hook3', 2], ['flap', 1]] },
      under: { name: 'The Thing Under the Bed', hp: 2900, atk: 84, def: 30, spd: 13, xp: 830, gold: 650, boss: true, weak: ['spark'], resist: ['rime'], moves: [['grab', 3], ['dust', 2], ['lunge', 2], ['lightsout', 1]] },
      alarm: { name: 'Alarmed Clock', hp: 270, atk: 98, def: 28, spd: 19, xp: 124, gold: 50, weak: ['rime', 'steel'], resist: ['spark'], moves: [['ring3', 2], ['flock', 1]] },
      nightcap: { name: 'Haunted Nightcap', hp: 220, atk: 94, def: 18, spd: 21, xp: 118, gold: 46, weak: ['ember', 'spark'], resist: ['steel'], moves: [['haunt', 2], ['yawn', 1]] },
      shade: { name: 'Shady Lamp', hp: 340, atk: 102, def: 40, spd: 13, xp: 138, gold: 58, weak: ['rime', 'spark'], resist: ['ember'], moves: [['glare3', 1], ['bump', 2]] },
      gravy: { name: 'Mister Gravy', hp: 3400, atk: 91, def: 34, spd: 16, xp: 0, gold: 0, boss: true, weak: ['ember', 'spark'], resist: ['rime'], moves: [['sit', 3], ['stomp', 2], ['cuddle', 1], ['lightsout', 1]] },
      morrow: { name: 'The Big Grey Morning', hp: 4800, atk: 99, def: 36, spd: 17, xp: 0, gold: 0, boss: true, weak: ['ember', 'spark', 'steel'], resist: ['rime'], moves: [['boxes', 3], ['drizzle3', 2], ['goodbye', 3], ['lightsout', 2]] } },
    GROUPS: { button: [['lamb', 'lamb'], ['buttonbug', 'lamb'], ['yawner', 'lamb'], ['yawner', 'buttonbug']], fold: [['gatepost', 'lamb'], ['lamb', 'lamb', 'lamb'], ['yawner', 'gatepost'], ['buttonbug', 'buttonbug', 'yawner']], toys: [['top', 'mouse'], ['boxer', 'top'], ['mouse', 'mouse']], cupboard: [['marble', 'mouse'], ['boxer', 'boxer'], ['top', 'top', 'mouse'], ['marble', 'boxer']], linen: [['moth', 'sock'], ['moth', 'moth'], ['hanger', 'sock']], underbed: [['dustbun', 'moth'], ['hanger', 'hanger', 'moth'], ['sock', 'sock', 'hanger'], ['dustbun', 'dustbun']], headboard: [['alarm', 'alarm', 'nightcap'], ['shade', 'alarm'], ['nightcap', 'nightcap', 'alarm'], ['shade', 'shade']] },
    TIPS: ['Each costume that acts adds a feather. Five different ones start a pillow fight.', 'Changing clothes is free, once every turn. Do it often.', 'A foe winding up will lose its nerve if a pillow fight hits it.', 'Costumes learn new moves the more anyone wears them, and everyone shares what they learn.', 'Ring the bed\u2019s bell at monsters on the map to stun them, then strike first.', 'Wear something that resists what is hitting you. The Bear does not mind the cold.'],
    CAST: { quince: 'Dr. Quince', thimble: 'Granny Thimble', crumb: 'Mr. Crumb', dozey: 'Mrs. Dozey', argyle: 'Inspector Argyle', tam: 'Tamsin', ram: 'The Nine Millionth Sheep', tock: 'Grandfather Tock', under: 'The Thing Under the Bed', gravy: 'Mister Gravy', morrow: 'The Big Grey Morning' },
    GOALS: ['Unpick the first stitch in the Counting Fold, north-east past the button trees', 'Take the south road to the Clock Cupboard', 'Find the way Under the Bed, beyond the washing lines', 'Climb the Headboard, at the very top of the quilt', 'Have a lie-in'], GOAL_AT: ['fold', 'cupboard', 'underbed', 'headboard', 'town'],
    TALK: {
      intro: [['', 'On the first night of the snow, everybody in Nodding Green went to bed.'], ['', 'That was eleven weeks ago. Nobody has got up.'], ['', 'Nobody, that is, except the four people who were at work.']],
      arrive: [['quince', 'Ah, the night shift. Lovely. Do come in, wipe your feet, you are asleep.'], ['1', 'We\u2019re not asleep. We climbed into the big brass bed and pulled the quilt up, like the note said.'], ['quince', 'And here you are, inside it. Granny Thimble has been sewing this quilt for sixty years. Everybody\u2019s dreams are in there.'], ['2', 'Then why won\u2019t anybody wake up?'], ['thimble', 'Because somebody has tacked it shut! Three great big stitches, right through the middle of my quilt. And not even straight.'], ['quince', 'Unpick them, and we shall all wake. The first is in the Counting Fold, north-east, past the button trees.'], ['3', 'We\u2019re in our pyjamas.'], ['thimble', 'You\u2019re in a dream, love. You can be whatever you like. I\u2019ve put some things in the dressing-up box.'], ['quince', 'Take the bed. It walks. I have decided not to think about it.']],
      mayor: [[['quince', 'The Counting Fold is north-east. If you meet a sheep, for heaven\u2019s sake do not count it.']], [['quince', 'One stitch gone! I felt my left foot wake up. Horrible. Pins and needles. Well done.'], ['quince', 'The seam across the south road has come undone. The next stitch is in the Clock Cupboard.']], [['quince', 'Two gone. I can hear a blackbird, a very long way off.'], ['quince', 'The last one is Under the Bed. Yes. Under the bed. Somebody has to.']], [['quince', 'All three are out, and we are still asleep. So something is holding on.'], ['quince', 'Go up to the Headboard. That is where the top of a dream is. Be kind, if you can manage it.']], [['quince', 'Good morning. I have forty-one appointments and I have never been happier.']]],
      smith: ['Come to have something taken in? Every stitch you pull out, I get a bit of good thread back.', 'I\u2019ve let out the seams and put in some proper stuffing. Have a look.'], grocer: ['Toast, cocoa, a cold flannel. The kitchen is always open at midnight, and it has been midnight since November.'], innkeep: ['Lie down, dear. Yes, I know you\u2019re asleep. You can be asleep and tired. I invented it.'],
      child: [['tam', 'You\u2019ve got the dressing-up box! Do you know how it works? You can change ANY time. Even in a fight.'], ['tam', 'When five DIFFERENT costumes have had a go, everybody grabs a pillow. It\u2019s the best bit.'], ['tam', 'You\u2019re not really going to wake everyone up, are you? It\u2019s only that it\u2019s nice here.']], childEnd: [['tam', 'We\u2019ve got a phone number at the new house already. I\u2019ve written it on Mister Gravy.']],
      nan: [['argyle', 'Argyle. Lost Property, Hosiery Division. You\u2019ve heard that socks go missing in the wash? They come here.'], ['argyle', 'I am after fourteen of them. All odd. Bring me what you find, and ask me nothing about the tights.']],
      collect: { 4: 'Four. And not one of them speaks to the others. Here, this turned up in a pocket.', 9: 'Nine socks! I shall need a bigger drawer. Have these, they won\u2019t keep.', 14: 'Fourteen odd socks. Do you know what that makes? Seven very interesting pairs. Case closed. Take this, you\u2019ve earned it.' }, wait: (c, n) => `${c} so far. Come back when it\u2019s ${n}. I have a whole drawer waiting.`, allDone: 'Every one of them accounted for. I might take up mittens.',
      fog: ['The quilt has been gathered up here and sewn into a great thick fold, taller than a house.', 'The thread runs off across the hills, tight as a drum. It will not give while the stitch is in.'],
      ram: [['ram', 'Nine million, two hundred and six thousand, four hundred and TWELVE.'], ['1', 'Sorry?'], ['ram', 'Times I have jumped that fence. Every night. Every one of you. \u201cOh, I can\u2019t sleep, I\u2019ll count sheep.\u201d There is ONE sheep! It is ME! I go ROUND THE BACK!'], ['2', 'You\u2019ve got a very big stitch through your wool there.'], ['ram', 'Eleven weeks they have all been asleep. Eleven weeks with nobody counting. You will NOT start them off again!']],
      ramEnd: [['ram', 'Couldn\u2019t you just... read a book? At bedtime? Try a book.'], ['', 'The first stitch slides out like a splinter. All across the quilt, the hills give a sigh and plump up.'], ['3', 'We\u2019ll tell them. Books. Or warm milk.'], ['ram', 'Here. I had a hive out the back. Somebody ought to get some use from the costume.'], ['', 'You have the Queen Bee costume! The fold across the south road has come undone.']],
      tock: [['tock', 'IT. IS. BED. TIME.'], ['1', 'It\u2019s been bedtime for eleven weeks, sir.'], ['tock', 'I AM. A CLOCK. I SAY. WHAT TIME. IT IS. SOMEBODY ASKED ME. TO STOP. AT MIDNIGHT. SO POLITELY.'], ['4', 'Who asked you?'], ['tock', 'SMALL. PERSON. LARGE. ANIMAL. NOW. LIE. DOWN.']],
      tockEnd: [['tock', 'OH. OH DEAR. WHAT TIME. DO YOU MAKE IT.'], ['', 'The second stitch pings out. Somewhere inside the old clock, something lets go and begins to tick.'], ['2', 'Time you had a rest, I think.'], ['tock', 'TAKE. THE OPERA GLASSES. AND. THE FROCK. I WAS. VERY GOOD. ONCE.'], ['', 'You have the Opera Singer costume! The fold across the washing road is gone.']],
      under: [['3', 'It\u2019s only dark. There\u2019s never really anything under the bed.'], ['under', 'EXCUSE ME.'], ['', 'There are a great many hands.'], ['under', 'I have lived down here since your GRANDMOTHER was small, and every single night somebody is up there. BREATHING.'], ['1', 'You\u2019re scared of us?'], ['under', 'THERE IS SOMETHING ON TOP OF THE BED. THERE IS ALWAYS SOMETHING ON TOP OF THE BED.']],
      underEnd: [['under', 'You\u2019re quite small, aren\u2019t you. Close up. You\u2019re just people.'], ['', 'It shakes hands with everybody. This takes some time.'], ['under', 'Here is your stitch. And here is the worst thing I have down here. It scares me to look at it.'], ['', 'You have the Proper Grown-Up costume! All three stitches are out, but nobody has woken. Something at the top of the quilt is still holding on.']],
      keeper: [['tam', 'Go away! You\u2019ve spoiled it! I did three stitches and you took them ALL OUT!'], ['1', 'Tamsin? This was you?'], ['tam', 'We\u2019re moving house. Tomorrow. It\u2019s all in boxes. I was only going to stop tomorrow for a BIT.'], ['tam', 'If nobody wakes up, it isn\u2019t tomorrow. That\u2019s just how it works.'], ['2', 'It\u2019s been eleven weeks, love. People miss their breakfasts.'], ['tam', 'I don\u2019t care! I live HERE! Mister Gravy, don\u2019t let them!'], ['gravy', 'Mm. Sorry about this. She\u2019s my best friend, you see.']],
      between: [['gravy', 'Oof. Right through the stuffing. Tam. Tam, love. I think we have to.'], ['tam', 'I can\u2019t. It\u2019s coming. Look. It\u2019s been out there the whole time.'], ['', 'Behind the Headboard the sky has gone the colour of cardboard. Something very tall is standing in it, holding a clipboard.'], ['morrow', 'Good. Morning. Is everything packed.'], ['4', 'That\u2019s it? That\u2019s tomorrow?'], ['tam', 'That\u2019s what it looks like when you\u2019re me.'], ['3', 'Then we\u2019ll go and meet it with you. Everybody get dressed.']],
      ending: [['', 'It is only a morning. Close to, it is not even very grey. There is some yellow in it, low down, where the boxes were.'], ['morrow', 'Oh. I am so sorry. Was I looming.'], ['tam', 'Can Mister Gravy sit in the front of the van?'], ['morrow', 'I do not see why not.'], ['tam', 'All right. All right, then. You can wake them up.']],
      morning: [['quince', 'Good heavens. Is that the TIME?'], ['dozey', 'Best night\u2019s sleep I ever had. I\u2019m exhausted.'], ['tam', 'Granny Thimble\u2019s giving me the quilt! For the new house! She says it\u2019s got everybody in it.'], ['1', 'Right. I don\u2019t know about you, but I\u2019ve been on shift for eleven weeks. I\u2019m going to bed.']],
      taught: [['tam', 'Remember! Press Change clothes on your turn. It\u2019s free, and you still get your go!'], ['tam', 'Every NEW costume that has a go puts a feather up in the corner. Five feathers and it\u2019s a PILLOW FIGHT!'], ['tam', 'And when the ring closes in, press the action button right on time.']] }
  });
}
{ const F = QUILT.FOES, H = [1.3, 1.42, 1.5, 1.5], A = [1.22, 1.3, 1.3, 1.32], B = [1.3, 1.16, 1.34, 1.3], area = [['button', 'fold'], ['toys', 'cupboard'], ['linen', 'underbed'], ['headboard']], done = {}; // tougher than they look: clever costume choices make up for it
  area.forEach((g, i) => { for (const id of new Set(g.flatMap(k => QUILT.GROUPS[k].flat()))) if (!done[id]) { done[id] = 1; F[id].hp = Math.round(F[id].hp * H[i]); F[id].atk = Math.round(F[id].atk * A[i]); } });
  [['ram', 0], ['tock', 1], ['under', 2], ['gravy', 3], ['morrow', 3]].forEach(([id, i]) => { F[id].hp = Math.round(F[id].hp * B[i]); F[id].atk = Math.round(F[id].atk * (A[i] - .06)); }); }
if (typeof module !== 'undefined') module.exports = { QUILT, DRESS };
