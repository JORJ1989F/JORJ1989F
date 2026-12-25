// Ridge Runner Nine. Produced by Jack Orville Rose Jr
// Every gameplay number lives here or in the other data files, never in code.
export const CREDIT = 'Produced by Jack Orville Rose Jr';
export const TITLE = 'Ridge Runner Nine';
export const VERSION = '1.0.0';
export const SAVE_VERSION = 1;

export const T = {
  dt: 1 / 120,
  worldW: 720,            // metres, the valley wraps around
  ceil: 23,               // top of the play space
  viewH: 26,              // metres visible top to bottom at the play plane
  camLead: 0.30,          // camera leads 30% of the screen in the flying direction
  player: {
    speed: 14, accelTime: 0.25, stopTime: 0.10, turnTime: 0.15,
    bodyLen: 3.0, hitFrac: 0.40, catchR: 1.6,
    fireRate: 8, shotSpeed: 62, shotLife: 0.62,
    lives: 3, respawn: 1.1, invuln: 2.5, maxPower: 5,
    burstStart: 2, burstMax: 3, burstR: 30, burstTime: 1.1, burstDmg: 6,
    rescuePerBurst: 3, bufferTime: 0.12, extraLifeEvery: 100000,
  },
  loadouts: {
    swift: { speed: 1.0, fire: 1.0, lives: 0, carry: 2, burst: 0 },
    packhorse: { speed: 0.88, fire: 0.9, lives: 1, carry: 4, burst: 1 },
  },
  weapons: {
    // dmg per shot, shots per volley by power level 1..5, spread in radians
    bolt:   { dmg: 1.0, count: [1, 1, 2, 2, 3], spread: 0.0, pierce: 0, speed: 1.0 },
    wide:   { dmg: 0.7, count: [3, 3, 5, 5, 7], spread: 0.11, pierce: 0, speed: 0.95 },
    strong: { dmg: 2.2, count: [1, 1, 1, 2, 2], spread: 0.0, pierce: 2, speed: 1.15, rate: 0.6 },
    homing: { dmg: 0.8, count: [1, 2, 2, 3, 4], spread: 0.3, pierce: 0, speed: 0.7, turn: 5.5, life: 1.3 },
  },
  chain: { breakAfter: 2.0, perStep: 5, maxMult: 8 },
  score: { catch: 500, deliver: 250, zoneShepherd: 1000, shotCancel: 10, crate: 150 },
  crate: { every: [40, 60], cycle: 1.5, fall: 1.6, kinds: ['power', 'wide', 'strong', 'homing', 'bolt'] },
  shepherd: { count: 10, fall: 6.5, gravity: 9, safeDrop: 9, walk: 0.5, liftSpeed: 3.1, bossPip: 0.07 },
  zone: { waveGap: 1.6, waveCap: 26, rest: 5.5, bossWarn: 3.0, clearHold: 4.5, maxAlive: 26 },
  boss: { warn: 0.7, phaseBreak: 1.3, reengage: 30, fastSpeed: 22 },
  hitstop: { light: 0.04, heavy: 0.10, finale: 0.20, slowmo: 0.6 },
  loop: { speedUp: 0.12 },
  difficulty: {
    easy:   { shotSpeed: 0.78, fireRate: 0.65, warn: 1.25, hp: 0.85, lives: 2, shield: 1, lead: 0, crate: 0.8, continues: 99, behave: 0, count: 0.8 },
    normal: { shotSpeed: 1.0,  fireRate: 1.0,  warn: 1.0,  hp: 1.0,  lives: 0, shield: 0, lead: 0, crate: 1.0, continues: 99, behave: 0, count: 1.0 },
    hard:   { shotSpeed: 1.18, fireRate: 1.3,  warn: 0.85, hp: 1.1,  lives: 0, shield: 0, lead: 1, crate: 1.15, continues: 3, behave: 0, count: 1.15 },
    brutal: { shotSpeed: 1.28, fireRate: 1.45, warn: 0.75, hp: 1.1,  lives: -1, shield: 0, lead: 1, crate: 1.3, continues: 0, behave: 1, count: 1.25 },
  },
  scoreAttackTime: 180,
};

export const ENEMY = {
  // r = hit radius (m), hp, score, speed (m/s), fire = seconds between shots
  gleaner:    { r: 0.95, hp: 2,  score: 150, speed: 7.5, fire: 3.4, entry: 0 },
  skitter:    { r: 0.75, hp: 1,  score: 100, speed: 9.5, fire: 2.6, entry: 1 },
  lobber:     { r: 1.1,  hp: 4,  score: 250, speed: 5.0, fire: 2.4, entry: 2 },
  shieldwing: { r: 1.15, hp: 4,  score: 300, speed: 8.0, fire: 3.6, entry: 3, flip: 1.4 },
  bramble:    { r: 1.2,  hp: 5,  score: 300, speed: 3.2, fire: 2.5, entry: 4, mines: 6 },
  thresher:   { r: 0.6,  hp: 1,  score: 80,  speed: 6.5, fire: 0,   entry: 5 },
  lancer:     { r: 0.9,  hp: 3,  score: 350, speed: 40,  fire: 3.2, entry: 6 },
  kite:       { r: 0.85, hp: 3,  score: 200, speed: 4.5, fire: 0,   entry: 7, span: 8 },
  burrower:   { r: 1.0,  hp: 4,  score: 300, speed: 8.5, fire: 4.0, entry: 8, up: 2.2 },
  warden:     { r: 1.5,  hp: 14, score: 800, speed: 3.5, fire: 3.0, entry: 9 },
  mine:       { r: 0.55, hp: 1,  score: 20,  speed: 1.6, fire: 0, life: 14 },
  roller:     { r: 1.1,  hp: 99, score: 0,   speed: 7, fire: 0, life: 12 },
};
export const ENEMY_TYPES = ['gleaner', 'skitter', 'lobber', 'shieldwing', 'bramble', 'thresher', 'lancer', 'kite', 'burrower', 'warden'];

export const SHOT = {
  // enemy shot kinds: speed (m/s), radius
  orb:  { speed: 9.5, r: 0.32 },
  dart: { speed: 13, r: 0.24 },
  arc:  { speed: 9, r: 0.36, g: 9 },
  big:  { speed: 6.5, r: 0.6 },
};
