// Heron Knights. Produced by Jack Orville Rose Jr. Every number that shapes how the game feels. Metres and seconds.
export const STEP = 1 / 120;
export const P = {
  run: 7, runStop: 0.1, airV: 11.5, airA: 34, airDrag: 7, G: 15, fall: -11, foldG: 40, foldV: -19,
  flap: 5.8, up: 8.2, beat: 0.34, beatLo: 0.29, beatHi: 0.47, beatBonus: 1.16, takeoff: 8.8, flare: 1.18,
  hitR: 0.34, hitY: 1.15, bodyR: 0.92, bodyY: 1.0, lanceY: 1.55, level: 0.24, inv: 2.2, stun: 0.24, buffer: 0.12, tall: 1.9, half: 0.5
};
export const DIFF = {
  easy:   { name: 'Easy',   mounts: 6, spd: 0.85, fire: 1.35, warn: 1.35, level: 0.34, drop: 38, lead: 0, smart: 0, chain: 3.0, cont: 9 },
  normal: { name: 'Normal', mounts: 5, spd: 1.0,  fire: 1.0,  warn: 1.0,  level: 0.24, drop: 45, lead: 0, smart: 0, chain: 2.4, cont: 5 },
  hard:   { name: 'Hard',   mounts: 3, spd: 1.1,  fire: 0.85, warn: 0.9,  level: 0.2,  drop: 52, lead: 0.6, smart: 1, chain: 2.0, cont: 3 },
  brutal: { name: 'Brutal', mounts: 3, spd: 1.15, fire: 0.75, warn: 0.85, level: 0.16, drop: 60, lead: 1, smart: 2, chain: 2.0, cont: 1 }
};
export const DIFFS = Object.keys(DIFF);
export const EXTRA = 25000; // points for one more mount
// spd: cruise, hp: clashes to beat, pts: points, sz: drawn size, bird and rider pick the toy
export const FOES = {
  drifter:  { name: 'Drifter',     spd: 5.2,  hp: 1, pts: 300, bird: 'petrel',    rider: 'stoat',   sz: 1,    bob: 4.6 },
  skimmer:  { name: 'Skimmer',     spd: 8.6,  hp: 1, pts: 400, bird: 'tern',      rider: 'ferret',  sz: 0.92, bob: 3.6 },
  plunger:  { name: 'Plunger',     spd: 7.2,  hp: 1, pts: 500, bird: 'gannet',    rider: 'polecat', sz: 1.08, bob: 5.0 },
  slinger:  { name: 'Slinger',     spd: 6.0,  hp: 1, pts: 500, bird: 'cormorant', rider: 'marten',  sz: 1.02, bob: 4.2 },
  bulwark:  { name: 'Bulwark',     spd: 6.0,  hp: 2, pts: 700, bird: 'skua',      rider: 'badger',  sz: 1.22, bob: 4.4 },
  hunter:   { name: 'Hunter',      spd: 7.8,  hp: 1, pts: 700, bird: 'shrike',    rider: 'weasel',  sz: 0.98, bob: 4.8 },
  bellows:  { name: 'Bellows',     spd: 5.0,  hp: 1, pts: 600, bird: 'puffin',    rider: 'mole',    sz: 1.05, bob: 4.0 },
  thief:    { name: 'Magpie',      spd: 10.5, hp: 1, pts: 350, bird: 'magpie',    rider: null,      sz: 0.82, bob: 4.0 },
  moth:     { name: 'Cinder Moth', spd: 3.4,  hp: 1, pts: 100, bird: 'moth',      rider: null,      sz: 0.7,  bob: 1.6 },
  lancer:   { name: 'Stormlancer', spd: 7.5,  hp: 2, pts: 1000, bird: 'albatross', rider: 'wolverine', sz: 1.2, bob: 4.4 }
};
export const TOOLS = {
  quill: { name: 'Ember quills', max: 4, steps: ['', 'Quills', 'Wide quills', 'Strong quills', 'Seeking quills'] },
  wing:  { name: 'Wing oil', max: 2, steps: ['', 'Oiled wings', 'Storm wings'] },
  lance: { name: 'Long lance', max: 2, steps: ['', 'Long lance', 'Longest lance'] },
  guard: { name: 'Guard plume', max: 1, steps: ['', 'Guard plume'] }
};
export const MOUNTS = [
  { id: 'fennel',  name: 'Fennel',  kind: 'Gray heron',  note: 'Steady and kind', run: 1, air: 1, flap: 1, fold: 1 },
  { id: 'wisp',    name: 'Wisp',    kind: 'White egret', note: 'Quick, but light', run: 1.05, air: 1.12, flap: 0.97, fold: 0.85, need: 'zone2' },
  { id: 'boulder', name: 'Boulder', kind: 'Great blue',  note: 'Heavy, falls like a stone', run: 0.92, air: 0.92, flap: 1.06, fold: 1.3, need: 'zone3' },
  { id: 'saffron', name: 'Saffron', kind: 'Purple heron', note: 'Climbs best on the beat', run: 1, air: 1.02, flap: 1.0, fold: 1, beat: 1.1, need: 'zone4' },
  { id: 'inkwell', name: 'Inkwell', kind: 'Night heron', note: 'Quills fly further', run: 1, air: 1.05, flap: 1, fold: 1.1, range: 1.4, need: 'ending' }
];
export const LANCES = [
  { id: 'ash',    name: 'Ash lance',    note: 'Starts with quills', quill: 1 },
  { id: 'fan',    name: 'Fan lance',    note: 'Starts with wide quills', quill: 2, need: 'chain12' },
  { id: 'bare',   name: 'Bare lance',   note: 'No quills. Every duel pays half again', quill: 0, pay: 1.5, need: 'zone1' },
  { id: 'long',   name: 'Heron spear',  note: 'Longer reach, no quills at first', quill: 0, lance: 1, need: 'zone5' }
];
export const COATS = [
  { id: 'ember', name: 'Ember', c: 0xd8482a }, { id: 'pine', name: 'Pine', c: 0x2f6b4a, need: 'goals5' }, { id: 'sea', name: 'Sea', c: 0x2b6d94, need: 'goals10' },
  { id: 'plum', name: 'Plum', c: 0x71407c, need: 'goals16' }, { id: 'gold', name: 'Gold', c: 0xd9a227, need: 'goals24' }, { id: 'bone', name: 'Bone', c: 0xe6dcc4, need: 'onecredit' }
];
