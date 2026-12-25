// Workbench War. Produced by Jack Orville Rose Jr
// Every number that decides how machines drive, shoot and break. One unit is about 4 cm of real workshop.
export const T = {
  grav: 26, step: 0.6, respawn: 2.4, shield: 1.6, lose: 6,
  zones: ['front', 'left', 'right', 'turret', 'engine'],
  wings: ['nose', 'left', 'right', 'gun', 'tail'],
};
export const MACHINES = {
  sprat: { name: 'Sprat', kind: 'tank', cls: 'Light', text: 'A sardine tin on cotton reels. Quick and cheeky.', len: 3.1, wid: 2.3, h: 1.5, speed: 9.2, back: 6.2, accel: 13, turn: 138, hull: 84, turret: 190, mass: 0.75, gun: 1.55, muzzle: 1.7, weapon: 'bearing' },
  mallet: { name: 'Mallet', kind: 'tank', cls: 'Medium', text: 'Cast from old hammer heads. Good at everything.', len: 3.6, wid: 2.6, h: 1.8, speed: 7.6, back: 5.2, accel: 10, turn: 120, hull: 100, turret: 140, mass: 1, gun: 1.75, muzzle: 2.2, weapon: 'bearing' },
  kettle: { name: 'Kettle', kind: 'tank', cls: 'Heavy', text: 'A copper kettle with a grudge. Slow, thick, loud.', len: 4.1, wid: 3.1, h: 2.3, speed: 6, back: 4, accel: 7, turn: 98, hull: 120, turret: 92, mass: 1.7, gun: 2.1, muzzle: 2.5, weapon: 'cork' },
  snapper: { name: 'Snapper', kind: 'tank', cls: 'Lobber', text: 'Throws over walls with a sprung mousetrap.', len: 3.6, wid: 2.5, h: 1.7, speed: 7.8, back: 5, accel: 10, turn: 118, hull: 88, turret: 120, mass: 0.95, gun: 1.9, muzzle: 1, weapon: 'snap' },
  moth: { name: 'Moth', kind: 'plane', cls: 'Light plane', text: 'Balsa and tissue paper. Turns on a button.', len: 3.6, wid: 4.6, h: 1.5, speed: 17, slow: 10.5, turn: 118, hull: 62, mass: 0.5, gun: 0.2, muzzle: 1.7, weapon: 'peas' },
  bodkin: { name: 'Bodkin', kind: 'plane', cls: 'Heavy plane', text: 'Two motors and a box of matches.', len: 4.4, wid: 6.2, h: 1.7, speed: 14.5, slow: 9.5, turn: 88, hull: 74, mass: 0.9, gun: 0, muzzle: 2, weapon: 'match' },
  greaser: { name: 'The Greaser', kind: 'tank', boss: 1, cls: 'Night Shift', text: '', len: 5.4, wid: 4, h: 3, speed: 5.6, back: 4, accel: 6, turn: 80, hull: 1950, turret: 80, mass: 3.4, gun: 2.8, muzzle: 3.2, weapon: 'greasegun' },
  sweeper: { name: 'The Big Sweeper', kind: 'tank', boss: 1, cls: 'Night Shift', text: '', len: 8.4, wid: 7, h: 4.4, speed: 4.6, back: 3, accel: 5, turn: 55, hull: 1000, turret: 74, mass: 9, gun: 4.3, muzzle: 3.8, weapon: 'broom' },
};
export const WEAPONS = {
  bearing: { name: 'Ball bearing', text: 'Fast and straight. Bounces twice.', speed: 44, dmg: 26, reload: 0.95, bounce: 2, grav: 1.6, r: 0.2, kick: 3.2, life: 2.8 },
  marble: { name: 'Glass marble', text: 'Slow, heavy, bounces six times.', speed: 27, dmg: 33, reload: 1.35, bounce: 6, grav: 1.2, r: 0.38, kick: 5, life: 5 },
  rivet: { name: 'Rivet gun', text: 'Twelve quick rivets, then a pause.', speed: 58, dmg: 6.6, reload: 0.13, clip: 12, clipReload: 1.7, bounce: 1, grav: 1, r: 0.1, kick: 0.7, life: 1.3, spread: 1.4 },
  cork: { name: 'Corker', text: 'One huge pop. Shoves what it hits.', speed: 36, dmg: 31, reload: 1.95, bounce: 0, grav: 3, r: 0.42, kick: 9, life: 2.4, splash: 2.6, splashDmg: 9 },
  snap: { name: 'Mousetrap', text: 'Lobs a matchbox over anything.', speed: 25, dmg: 32, reload: 1.6, bounce: 0, grav: 20, r: 0.4, kick: 7, life: 5, splash: 4.4, splashDmg: 26, lob: true },
  match: { name: 'Match rockets', text: 'Two at a time, with a bang.', speed: 29, dmg: 14, reload: 1.25, pair: 1, bounce: 0, grav: 0, r: 0.22, kick: 4, life: 2.6, splash: 3, splashDmg: 9, trail: 1 },
  peas: { name: 'Pea shooters', text: 'A steady stream of dried peas.', speed: 56, dmg: 4.6, reload: 0.115, bounce: 1, grav: 0, r: 0.12, kick: 0.6, life: 1.15, spread: 1.2, pairs: 1 },
  greasegun: { name: 'Grease gun', text: '', speed: 34, dmg: 19, reload: 0.44, clip: 4, clipReload: 2.6, bounce: 1, grav: 1, r: 0.35, kick: 5, life: 2.6, spread: 3, only: 1 },
  broom: { name: 'Bristle cannon', text: '', speed: 30, dmg: 13, reload: 0.36, clip: 6, clipReload: 3, bounce: 1, grav: 1, r: 0.3, kick: 5, life: 3, spread: 5, only: 1 },
};
export const GADGETS = {
  tape: { name: 'Patch tape', text: 'Mends the worst part on the spot.', cd: 18 },
  spring: { name: 'Bed spring', text: 'Hop over a wall, or onto someone.', cd: 7 },
  grease: { name: 'Grease pat', text: 'Leaves a slippery puddle behind you.', cd: 9 },
  talc: { name: 'Talc puff', text: 'A white cloud nobody can see through.', cd: 13 },
  magnet: { name: 'Horseshoe magnet', text: 'Bends shots away for two seconds.', cd: 15 },
  trap: { name: 'Pin trap', text: 'A hidden snare. Drops behind you.', cd: 9 },
};
export const PARTS = {
  none: { name: 'Nothing', text: 'An empty slot. Very light.' },
  battery: { name: 'Fresh battery', text: '8% faster.', speed: 1.08 },
  tin: { name: 'Thick tin', text: '20% tougher, 6% slower.', hull: 1.2, speed: 0.94 },
  ring: { name: 'Greased ring', text: 'The turret swings 40% faster.', turret: 1.4 },
  hands: { name: 'Quick hands', text: 'Reloads 12% sooner.', reload: 0.88 },
  darn: { name: 'Darning kit', text: 'Slowly mends itself while parked.', mend: 5 },
  tread: { name: 'Rubber treads', text: 'Keeps its grip on oil and paint.', grip: 1 },
  bounce: { name: 'Extra bounce', text: 'Shots bounce once more.', bounce: 1 },
  bumper: { name: 'Brass bumper', text: 'Ramming hurts them, not you.', ram: 2 },
};
// Difficulty changes what drivers do and when. It never gives them free speed or armor.
export const LEVELS = {
  easy: { name: 'Easy', text: 'They miss a lot and take breaks.', err: 11, settle: 0.7, react: 1.0, lead: 0.2, bank: 0, flank: 0, hide: 0, hold: 0.9, gadget: 0.15, team: 0 },
  normal: { name: 'Normal', text: 'A fair fight.', err: 6, settle: 1.1, react: 0.5, lead: 0.6, bank: 0, flank: 0.35, hide: 0.25, hold: 0.3, gadget: 0.5, team: 0 },
  hard: { name: 'Hard', text: 'They use cover, lead shots and bank the odd one.', err: 3.2, settle: 1.8, react: 0.28, lead: 0.95, bank: 0.4, flank: 0.6, hide: 0.55, hold: 0.08, gadget: 0.85, team: 0.5 },
  brutal: { name: 'Brutal', text: 'They hunt in pairs, bank shots round corners and never sit still.', err: 1.6, settle: 3, react: 0.14, lead: 1, bank: 1, flank: 0.9, hide: 0.8, hold: 0, gadget: 1, team: 1 },
};
