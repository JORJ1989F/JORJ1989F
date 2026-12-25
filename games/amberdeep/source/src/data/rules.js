// Amberdeep. Produced by Jack Orville Rose Jr. Every number of the rules lives here; mods can replace any of them.
export const W = 28;
// id: name, dig = cells a second for Hob, mole = cells a second for a mole (0 = cannot), noise = how far moles hear it, pts = score
export const SOILS = [
  { n: 'tunnel' },
  { n: 'loam', dig: 4.3, mole: 2.0, noise: 4, pts: 10 },
  { n: 'gravel', dig: 3.6, mole: 2.6, noise: 9, pts: 15, pours: 1 },
  { n: 'clay', dig: 2.5, mole: 1.3, noise: 2, pts: 20, squeezes: 1 },
  { n: 'shale', dig: 3.2, mole: 1.7, noise: 6, pts: 20, grain: 1 },
  { n: 'amber', dig: 3.0, mole: 1.6, noise: 5, pts: 25, slick: 1 },
  { n: 'basalt', dig: 2.1, mole: 1.1, noise: 7, pts: 30 },
  { n: 'ash', dig: 5.0, mole: 2.8, noise: 0, pts: 15 },
  { n: 'root', dig: 1.5, mole: 0, noise: 3, pts: 40 },
  { n: 'bone', dig: 0, mole: 0 },
  { n: 'magma', dig: 0, mole: 0 },
  { n: 'stone', dig: 0, mole: 0 },
];
export const S = Object.fromEntries(SOILS.map((s, i) => [s.n, i]));
export const RULES = {
  walk: 6.3, slide: 9.5, buffer: .3, late: .36, touch: .6, ready: 1.3,
  chase: 20, rest: 7, think: .16, speedUp: .05, speedCap: 1.38,
  power: 6, powerMin: 2.6, chain: [200, 400, 800, 1600, 3200, 6400],
  crush: [0, 800, 2400, 5000, 9000, 14000, 20000], pop: [250, 350, 450, 550, 650], bead: 50, beadWindow: 1.6, keepsake: 1500, near: 100,
  pumpRange: 3.3, pumpEvery: .27, deflate: .95, thump: 11, thumpEvery: .9, lure: 3.6, backAfter: 11,
  wobble: .75, potWobble: .3, letGo: .26, fallMax: 15, gravity: 34, roll: 9.5,
  squeeze: 8, pour: .13, sap: 9, sapStick: 3, lavaStep: .2, lavaLife: 4.5, nook: 6, payout: 6, extraLife: [20000, 70000, 150000, 300000],
};
export const DIFFS = {
  easy: { label: 'Easy', line: 'Slower moles, five lanterns, longer sunstone.', mole: .84, back: 0, need: 3, hold: 5.5, power: 1.4, sniff: 9, lives: 5, squeeze: 1.4 },
  normal: { label: 'Normal', line: 'The game as it was tuned.', mole: 1, back: 1, need: 4, hold: 3.6, power: 1, sniff: 6, lives: 3, squeeze: 1 },
  hard: { label: 'Hard', line: 'Quicker moles with better ears.', mole: 1.08, back: 1, need: 4, hold: 2.6, power: .8, sniff: 4.5, lives: 3, squeeze: .8 },
  brutal: { label: 'Brutal', line: 'They dodge falling rocks, flank you and stop trusting your thumps.', mole: 1.06, back: 2, need: 5, hold: 2.2, power: .7, sniff: 3.5, lives: 3, squeeze: .75, dodge: 1, flank: 1, wary: 1, strict: 1 },
};
export const MOLES = {
  nettle: { name: 'Nettle', habit: 'Runs straight at the last sound you made.', speed: 5.5, soil: 1, mark: 'chase' },
  bramble: { name: 'Bramble', habit: 'Runs to where you will be, four cells ahead.', speed: 5.4, soil: 1, mark: 'ahead' },
  truffle: { name: 'Truffle', habit: 'Guards one patch and chases only inside it.', speed: 5.9, soil: 1, mark: 'guard' },
  pip: { name: 'Pip', habit: 'Wanders about, then sprints at any loud noise.', speed: 5.1, soil: 1.1, mark: 'wander' },
  cinder: { name: 'Cinder', habit: 'Walks exactly where you walked, five seconds late.', speed: 6.0, soil: 1.2, mark: 'trail' },
  burdock: { name: 'Old Burdock', habit: 'Ignores tunnels and digs a straight line to you.', speed: 4.1, soil: .5, dig: 1.9, mark: 'dig' },
};
export const PLACES = [
  { id: 'garden', name: 'Garden Topsoil', soil: 'loam', depth: 0 },
  { id: 'clay', name: 'Clay Beds', soil: 'clay', depth: 40 },
  { id: 'fossil', name: 'Fossil Shelf', soil: 'shale', depth: 90 },
  { id: 'amber', name: 'Amber Vein', soil: 'amber', depth: 150 },
  { id: 'hot', name: 'Hot Rock', soil: 'basalt', depth: 220 },
];
