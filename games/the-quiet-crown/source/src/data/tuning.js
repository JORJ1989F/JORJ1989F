// The Quiet Crown. Produced by Jack Orville Rose Jr
// Every number that decides how the game feels. Change it here, never in the code.
export const T = {
  dt: 1 / 120, walk: 4.5, stop: 0.08, carrySpeed: 4.05, crownSpeed: 3.95, heavySpeed: 3.1, blockSpeed: 1.9, radius: 0.34,
  atk: { up: 0.05, hit: [0.05, 0.17], len: [0.27, 0.27, 0.44], dmg: [1, 1, 2], reach: [1.55, 1.55, 1.95], arc: 1.25, push: [3, 3, 8], step: [1.8, 1.8, 3.4], buffer: 0.2 },
  dodge: { dist: 4, carry: 2.7, time: 0.3, safe: 0.25, rest: 0.14 }, parry: 0.18, blockArc: 1.15,
  hurtSafe: 1.0, freeze: { light: 0.04, heavy: 0.1, last: 0.2 }, press: 0.12,
  thump: { r: 3.3, time: 0.34, wait: 0.55 }, hook: { len: 7.5, speed: 26, wait: 0.35 }, bellows: { len: 5.2, arc: 0.55, time: 0.5, wait: 0.25 }, glass: { len: 6.5, arc: 0.5, beam: 16, time: 0.35, wait: 0.5 }, breath: 13,
  feel: { still: 1.1, r: 9 }, see: 12, hear: 5, tell: 0.5, attackers: 2,
  reed: 14, mist: 9, clear: 260, hearts: 4, quarter: 4,
  crane: { min: 70, max: 130, warn: 1.25, first: 40 }, serpent: { speed: 3.75, hop: [22, 45], fled: 95, hp: 7, follow: 1.6 },
  cam: { tilt: 55, up: 14, free: 1, lead: 2, fov: 35 }
};
// Difficulty changes what enemies do and how much help there is, not only numbers.
export const DIFF = {
  easy: { name: 'Easy', hurt: 0.5, tell: 1.45, attackers: 1, crane: 1.7, heal: 1.6, note: 'Slow warnings, softer hits, a shy crane.' },
  normal: { name: 'Normal', hurt: 1, tell: 1, attackers: 2, crane: 1, heal: 1, note: 'The post as it should be.' },
  hard: { name: 'Hard', hurt: 1.5, tell: 0.78, attackers: 2, crane: 0.75, heal: 0.7, flank: 1, note: 'They walk round behind you.' },
  brutal: { name: 'Brutal', hurt: 2, tell: 0.62, attackers: 3, crane: 0.5, heal: 0.4, flank: 1, feint: 1, pair: 1, note: 'They bluff, they flank, and the serpents hunt in pairs.' }
};
export const TOOLS = {
  thumper: { name: 'Thumper', hint: 'A brass heel. Stamp to wake drums, cracks and moles.', free: true },
  hook: { name: 'Reed Hook', hint: 'A line and a sickle. Cuts reeds, pulls levers, swings on pegs.' },
  bellows: { name: 'Bellows', hint: 'Blows off mist, feeds embers, pushes rafts.' },
  slippers: { name: 'Lead Slippers', hint: 'Heavy. Walk under water and stand up to wind.', free: true },
  glass: { name: 'Looking Glass', hint: 'Throws light. Stand in a beam to aim it.' }
};
export const ITEMS = { // what a pair of paws can hold. feel: what she notices when you press it on the big picture
  parcel: { name: 'A parcel', shine: 2, feel: ['String, double knotted.', 'Something round. Something that trembles.', 'Yellow Keep, in a shaking hand.'] },
  crown: { name: 'The crown', shine: 9, feel: ['Cold rim. It hums in your wrists.', 'Seven points. One is bent.', 'A small pin, stuck in hard.'] },
  sunstone: { name: 'The sunstone', shine: 4, heavy: 1, feel: ['Warm on one side only.', 'Tiny hour marks, worn smooth.', 'Heavy as a loaf of wet bread.'] },
  jar: { name: 'A clay jar', shine: 0, heavy: 1, feel: ['Rough clay. Thumb marks.', 'Full of river sand.', 'It would hold down a plate.'] },
  lamp: { name: 'A marsh lamp', shine: 1, light: 1, feel: ['Hot glass. Mind the whiskers.', 'The flame leans when a way is true.', 'Fish oil. Phew.'] },
  candle: { name: 'The black candle', shine: 1, light: 0.6, feel: ['Soft wax with soot in it.', 'Someone wrote a name, then scratched it out.', 'It smells of old books.'] },
  coin: { name: 'The toll coin', shine: 6, heavy: 1, feel: ['As wide as a plate.', 'A swan on one side.', 'The other side: a swan with no crown.'] },
  egg: { name: 'A crane egg', shine: 1, feel: ['Warm. Something turns over.', 'Tap. Tap back.', 'Careful. Careful.'] },
  seal: { name: 'The winter seal', shine: 5, feel: ['So cold it feels hot.', 'Wax the colour of milk.', 'A paw print beside a wing print.'] },
  letter: { name: 'A letter', shine: 0, feel: ['Damp corners.', 'Still sealed. Good.', 'Somebody is waiting for this.'] },
  none: { name: 'Empty paws', shine: 0, feel: ['Wool, a little damp.', 'A darn on the left thumb.', 'Room for one thing.'] }
};
// Weak: the tool that hurts it more. act: how it goes for you.
export const FOES = {
  coot: { hp: 2, speed: 3.0, r: 0.32, dmg: 1, act: 'peck', reach: 1.25, weak: 'thumper', pay: 2 }, toadlet: { hp: 2, speed: 2.2, r: 0.34, dmg: 1, act: 'leap', reach: 4.6, weak: 'hook', pay: 2 },
  newt: { hp: 2, speed: 2.4, r: 0.32, dmg: 1, act: 'spit', reach: 8, keep: 5, weak: 'hook', pay: 3 }, moldwarp: { hp: 3, speed: 2.9, r: 0.36, dmg: 1, act: 'dig', reach: 1.2, weak: 'thumper', pay: 3 },
  urchin: { hp: 3, speed: 2.2, r: 0.34, dmg: 1, act: 'roll', reach: 7, weak: 'slippers', pay: 3 }, weasel: { hp: 4, speed: 3.7, r: 0.32, dmg: 1, act: 'lunge', reach: 3.4, weak: 'glass', pay: 5 },
  cray: { hp: 4, speed: 1.9, r: 0.42, dmg: 1, act: 'guard', reach: 1.5, weak: 'hook', shield: 1, pay: 4 }, moth: { hp: 1, speed: 2.7, r: 0.28, dmg: 1, act: 'swoop', reach: 4.5, fly: 1, weak: 'bellows', pay: 2 },
  eel: { hp: 2, speed: 3.6, r: 0.3, dmg: 1, act: 'ambush', reach: 1.7, wet: 1, weak: 'slippers', pay: 3 }, rat: { hp: 2, speed: 4.1, r: 0.3, dmg: 0, act: 'steal', reach: 1.0, weak: 'hook', pay: 6 },
  bat: { hp: 1, speed: 3.6, r: 0.26, dmg: 1, act: 'swarm', reach: 1, fly: 1, weak: 'bellows', pay: 1 }, snapper: { hp: 6, speed: 1.4, r: 0.6, dmg: 2, act: 'charge', reach: 7, shield: 2, weak: 'thumper', pay: 8 },
  owl: { hp: 3, speed: 5, r: 0.34, dmg: 1, act: 'call', reach: 12, fly: 1, weak: 'glass', pay: 6 }, guard: { hp: 7, speed: 2.7, r: 0.46, dmg: 2, act: 'combo', reach: 2.3, shield: 1, weak: 'glass', pay: 9 },
  cuckoo: { hp: 1, speed: 4.5, r: 0.28, dmg: 1, act: 'mimic', reach: 1.4, weak: 'glass', pay: 10 }
};
export const BOSSES = {
  sallow: { name: 'Sallow', hp: 14, tool: 'thumper' }, withy: { name: 'Withy', hp: 16, tool: 'hook' }, gullet: { name: 'Gullet', hp: 18, tool: 'bellows' }, fathom: { name: 'Fathom', hp: 20, tool: 'slippers' }, pilfer: { name: 'Pilfer', hp: 18, tool: 'glass' }, warden: { name: 'The Warden', hp: 26, tool: 'all' }
};
