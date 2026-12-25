// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Every number the game plays by. A mod can override any of these from a JSON file.
export const CONFIG = {
  world: { w: 96, h: 60 },               // the debris ring wraps around at these sizes (metres)
  view: { h: 28, hMax: 37, hBoss: 34, lead: 0.32 },
  step: 1 / 120,
  ship: {
    turnTap: 120, turnMax: 235, turnRamp: 0.2,   // degrees a second: exact on a tap, quick when held
    thrust: 13, cap: 15, drag: 0.07, hitR: 0.42, bodyR: 1.0,
    respawn: 1.1, safe: 2.4, fireRate: 8, shotSpeed: 38, shotLife: 0.72,
    driftAngle: 48, driftSpeed: 5.5, driftDamage: 1.5, driftScore: 1.5
  },
  jump: { dist: 9.5, recharge: 7.5, safe: 0.55, saveWindow: 0.42, saveRefund: 0.5, clear: 3.2 },
  brink: { ttc: 0.24, scale: 0.4, time: 0.34, cool: 5 },
  chain: { hold: 2.0, perMult: 8, maxMult: 16 },
  shave: { gap: 1.05, score: 25, charge: 0.07, minSpeed: 3 },
  drops: { every: [40, 60], life: 14 },
  lives: 3, maxLives: 6, extraShip: 250000, continues: 3,
  rocks: {
    r: [0, 0.85, 1.6, 2.9, 4.6], hp: [0, 1, 2, 4, 12], score: [0, 130, 70, 40, 300],
    push: [0, 0, 5.4, 3.4, 2.6], cleanCut: 0.26,
    kinds: {
      ice: { hp: 1 }, slab: { hp: 1.2 }, geode: { hp: 1 }, iron: { hp: 2.4 }, magnet: { hp: 1.2 },
      crystal: { hp: 0.8 }, ember: { hp: 1 }, wreck: { hp: 1.3 }
    }
  },
  foes: {
    gnat:     { r: 0.75, hp: 1,  score: 120, speed: 11 },
    hauler:   { r: 1.9,  hp: 12, score: 500, speed: 4.2 },
    lancer:   { r: 1.1,  hp: 5,  score: 350, speed: 9 },
    warden:   { r: 1.5,  hp: 14, score: 600, speed: 6.5 },
    sting:    { r: 0.95, hp: 3,  score: 400, speed: 8 },
    clamp:    { r: 1.0,  hp: 4,  score: 300, speed: 23 },
    welder:   { r: 1.25, hp: 7,  score: 450, speed: 5.5 },
    siphon:   { r: 1.4,  hp: 8,  score: 450, speed: 10 },
    howler:   { r: 2.1,  hp: 24, score: 900, speed: 3.6 },
    coremite: { r: 0.8,  hp: 3,  score: 350, speed: 7 },
    magpie:   { r: 1.6,  hp: 58, score: 4000, speed: 13 },
    stone:    { r: 5.4,  hp: 95, score: 5000, speed: 3 }
  },
  bosses: {
    toll:  { hp: [12, 62, 52], score: 15000 },
    choir: { hp: [16, 125, 130], score: 20000 },
    haul:  { hp: [10, 36, 62], score: 25000 },
    lamp:  { hp: [4, 115, 135], score: 30000 },
    heart: { hp: [14, 150, 190], score: 50000 }
  },
  escape: { length: 330, front: 8.2, frontMax: 11.6, start: -34 },
  difficulty: {
    easy:   { speed: 0.82, count: 0.75, warn: 1.35, fire: 0.7,  hp: 0.8, lives: 5, plate: 1, lead: 0,   brinkCool: 3, continues: 9, drop: 0.75 },
    normal: { speed: 1,    count: 1,    warn: 1,    fire: 0.9,  hp: 1,   lives: 4, plate: 1, lead: 0,   brinkCool: 5, continues: 5, drop: 1 },
    hard:   { speed: 1.13, count: 1.2,  warn: 0.86, fire: 1.25, hp: 1,   lives: 3, plate: 0, lead: 0.7, brinkCool: 8, continues: 1, drop: 1.15 },
    brutal: { speed: 1.18, count: 1.25, warn: 0.8,  fire: 1.4,  hp: 1,   lives: 2, plate: 0, lead: 1,   brinkCool: 1e9, continues: 0, drop: 1.25, cunning: true }
  },
  loop: { speed: 0.12, fire: 0.15, count: 0.12 },
  zone: { rest: 7, warn: 3.6, between: 1.6, clear: 5 }
};

// Which plush animal is at the controls of each rival ship, and pops out when it breaks.
export const CREW = { hauler: 'mole', lancer: 'badger', warden: 'bear', sting: 'bat', clamp: 'hedgehog', welder: 'mole', siphon: 'ram', howler: 'bear', magpie: 'raccoon' };
