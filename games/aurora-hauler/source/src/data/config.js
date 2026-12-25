// Aurora Hauler. Produced by Jack Orville Rose Jr. Every number that shapes how the game plays lives here.
export const CFG = {
  step: 1 / 120,
  rover: { cruise: 10, fast: 14.5, slow: 6.5, accel: 62, jumpT: 0.36, jumpH: 3.2, fall: 1.12, cut: 0.42, slam: 46, coyote: 0.09, buffer: 0.12, half: 0.85, shot: 0.58, top: 1.42, duckTop: 0.92, foot: 0.32, grace: 0.45, invuln: 1.8, back: 0.75 },
  view: { ahead: 19, behind: 8, top: 11.5, offFast: 4.2, offSlow: -2.6, offRate: 4.6 },
  gun: { rate: 8, speed: 40, up: 36, range: 25, air: 2, muzzleY: 1.0, muzzleX: 1.5, turretX: -0.1, turretY: 1.75 },
  chain: { hold: 2, per: 5, max: 8 },
  power: { every: 48, max: 3 },
  score: { checkpoint: 1000, zone: 3000, parSec: 100, spark: 10, crater: 50, mitten: 2500, secret: 5000, noHit: 2000, life: 60000, finish: 25000 },
  wind: 3.4, geyser: 29
};
export const DIFF = {
  easy:   { name: 'Easy',   lives: 6, conts: 9, hull: 3, fire: 1.55, shot: 0.78, warn: 1.35, hp: 0.75, lead: 0, rescue: 1, power: 0.7, count: 0.75, score: 0.6, line: 'Three hits, soft landings, slower fire.' },
  normal: { name: 'Normal', lives: 5, conts: 3, hull: 2, fire: 1,    shot: 1,    warn: 1,    hp: 1,    lead: 0, rescue: 0, power: 1,   count: 1,    score: 1, line: 'Two hits between checkpoints.' },
  hard:   { name: 'Hard',   lives: 4, conts: 2, hull: 2, fire: 0.76, shot: 1.15, warn: 0.85, hp: 1.1,  lead: 1, rescue: 0, power: 1.15, count: 1.25, score: 1.6, line: 'Faster fire. They aim where you are going.' },
  brutal: { name: 'Brutal', lives: 3, conts: 0, hull: 1, fire: 0.85, shot: 1.12,  warn: 0.8, hp: 1.1,  lead: 1, rescue: 0, power: 1.3, count: 1.2, score: 2.5, brutal: 1, line: 'One hit. They fire back when they break and keep the umbrellas up longer.' }
};
export const TOOLS = {
  twin: { name: 'Twin', line: 'One ahead, one up. Never lets you down.' },
  wide: { name: 'Wide', line: 'Fans out ahead and overhead.' },
  lance: { name: 'Lance', line: 'Slow, heavy, goes through everything.' },
  seek: { name: 'Seeker', line: 'Up shots turn toward trouble.' }
};
export const ROVERS = {
  six:  { name: 'Rover Six',  line: 'Balanced. The one with the good heater.', jump: 1, fast: 1, slow: 1, hull: 0 },
  nine: { name: 'Rover Nine', line: 'Jumps higher and runs faster. One less hit.', jump: 1.16, fast: 1.12, slow: 1, hull: -1, need: 'Finish the haul' },
  four: { name: 'Old Four',   line: 'Heavy. One extra hit, lower jump, brakes hard.', jump: 0.93, fast: 0.94, slow: 0.72, hull: 1, need: 'Find 13 mittens' }
};
export const PAINTS = [
  ['Ember', '#e8572a', 0], ['Glacier', '#5fa8c4', 3], ['Lichen', '#8fa04a', 6], ['Bone', '#d9d2c0', 9],
  ['Night', '#2a3440', 13], ['Beet', '#8d2f4c', 17], ['Aurora', '#2fae83', 21], ['Gold', '#cf9a2f', 26]
];
export const PLACES = ['Landing Base', 'Crater Field', 'Ice Bridge', 'Drone Ridge', 'Polar Dome'];
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const zoneOf = i => i < 20 ? Math.floor(i / 5) : 4;
export const zoneStart = [0, 5, 10, 15, 20], zoneEnd = [4, 9, 14, 19, 25];
