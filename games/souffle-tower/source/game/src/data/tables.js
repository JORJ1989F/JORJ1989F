// Every number of the game lives here. Produced by Jack Orville Rose Jr
export const RULES = {
  top: 9.35, catchY: 2.75, base: 1.98, dishH: .42, ground: .30, reach: .82, golden: .27, keySpeed: 14, dishes: 3, maxDishes: 4, bonusEvery: 1000,
  multStep: 10, multMax: 4, soot: 1.4, bounceT: 2.05, belt: 2.6, windUp: .20, partySecs: 34, grandHits: 5,
};
// the eight speeds: metres a second, seconds between drops
export const SPEED = [[5.2, .76], [6.2, .64], [7.3, .55], [8.5, .475], [9.8, .415], [11.2, .36], [12.7, .315], [14.2, .28]];
export const DIFF = {
  easy:   { name: 'Easy',   line: 'Slower drops, four dishes',              speed: .80, step: .46, dishes: 4, fake: .5, cut: 1 },
  normal: { name: 'Normal', line: 'Three dishes, a fair fight',             speed: 1,   step: .58, dishes: 3, fake: 1,  cut: 1 },
  hard:   { name: 'Hard',   line: 'Faster, and burnt ones break a dish',    speed: 1.1, step: .66, dishes: 3, fake: 1.4, cut: 1.1, burntHurts: 1 },
  brutal: { name: 'Brutal', line: 'He lies, doubles back and never rests', speed: 1.2, step: .76, dishes: 3, fake: 2,  cut: 1.2, burntHurts: 1, liar: 1, noRest: 1, noBell: 1 },
};
// kinds of falling things: worth, size, speed against the others
export const KIND = {
  cheese: { v: 1, r: .44 }, choc: { v: 1, r: .44 }, rasp: { v: 1, r: .44 }, mint: { v: 1, r: .44 }, gold: { v: 5, r: .44 },
  burnt: { v: 0, r: .44, bad: 1 }, pot: { v: 3, r: .46, fast: 1.28 }, egg: { v: 2, r: .36, twice: 1 }, sugar: { v: 1, r: .26, free: 1 },
  tart: { v: 2, r: .42, flutter: 1 }, bell: { v: 0, r: .42, free: 1, slow: .62 }, hat: { v: 0, r: .5, free: 1, slow: .5 }, grand: { v: 25, r: 1.15 },
};
export const PLACES = ['yard', 'landing', 'bells', 'clock', 'hall'];
// an order: n drops at speed g. pat = how he moves. beat: easy, harder, rest, surprise, finish
export const PLACE = {
  yard: { name: 'Courtyard', sub: 'Watch his paws, not the fire', mix: { cheese: 1 }, col: '#e8b765', secret: { x: -1, name: 'the fountain' }, orders: [
    { n: 11, g: 1, pat: 'sweep' }, { n: 15, g: 2, pat: 'sweep', mix: { cheese: 5, gold: .5 } }, { rest: 1, n: 16, g: 1, pat: 'rush' }, { n: 16, g: 2, pat: 'pend', bird: .5 }, { n: 22, g: 3, pat: 'zig', mix: { cheese: 6, gold: .7 } }] },
  landing: { name: 'First Landing', sub: 'Two throwers. One of them is a goose', mix: { cheese: 1, rasp: 1 }, col: '#f0964a', two: 1, secret: { x: 1, name: 'the washing line' }, orders: [
    { n: 14, g: 2, pat: 'split' }, { n: 18, g: 3, pat: 'split', mix: { cheese: 3, rasp: 3, tart: 1 } }, { rest: 1, n: 18, g: 2, pat: 'rush' }, { n: 20, g: 3, pat: 'sweep', wind: 1 }, { n: 24, g: 4, pat: 'split', wind: .4, mix: { cheese: 3, rasp: 3, gold: .7, tart: 1 } }] },
  bells: { name: 'Bell Floor', sub: 'He has learned to lie', mix: { cheese: 2, mint: 2, choc: 1 }, col: '#9fb3ad', secret: { x: -.45, name: 'the small bell' }, orders: [
    { n: 18, g: 3, pat: 'stair', fake: .2 }, { n: 22, g: 4, pat: 'zig', fake: .15, burnt: .16 }, { rest: 1, n: 20, g: 3, pat: 'pend' }, { n: 22, g: 4, pat: 'pend', ring: .55 }, { n: 26, g: 5, pat: 'hold', ring: .2, fake: .16, burnt: .14, mix: { cheese: 2, mint: 3, choc: 2, pot: 1, gold: .6 } }] },
  clock: { name: 'Clock Face', sub: 'Mind the floor. It has opinions', mix: { cheese: 2, choc: 3 }, col: '#6f93c9', belt: 1, storm: 1, secret: { x: 0, name: 'the clock' }, orders: [
    { n: 20, g: 4, pat: 'sweep' }, { n: 25, g: 5, pat: 'stair', hands: .35 }, { rest: 1, n: 22, g: 3, pat: 'rush' }, { n: 25, g: 5, pat: 'pend', hands: .55 }, { n: 30, g: 6, pat: 'zig', hands: .25, fake: .10, mix: { cheese: 2, choc: 4, pot: 1, gold: .6, tart: 1 } }] },
  hall: { name: 'Banquet Hall', sub: 'Dinner is served. All of it', mix: { cheese: 2, choc: 2, rasp: 2, mint: 2 }, col: '#ffb45e', two: 1, secret: { x: 1, name: 'the high table' }, orders: [
    { n: 24, g: 5, pat: 'split', trio: .3 }, { n: 28, g: 6, pat: 'zig', trio: .25, burnt: .12, fake: .08 }, { rest: 1, n: 24, g: 4, pat: 'pend' }, { n: 30, g: 7, pat: 'stair', wind: .3, trio: .2, mix: { cheese: 2, choc: 2, rasp: 2, pot: 1, gold: .6 } }, { n: 36, g: 8, pat: 'sweep', trio: .15, burnt: .08, mix: { cheese: 2, choc: 2, rasp: 2, mint: 2, gold: .8 } }], grand: 1 },
};
export const CAST = { remy: { name: 'Remy', col: '#3f9c94' }, bunny: { name: 'Clementine', col: '#e8a13a' }, pig: { name: 'Bartholomew', col: '#d9628a' }, frog: { name: 'Dot', col: '#6b8fe0' } };
export const PCOL = ['#3fb8ac', '#f2b03c', '#ef6f9d', '#7f9ff5']; export const PCHAR = ['remy', 'bunny', 'pig', 'frog'];
// Kitchen Cup events. Each is understood in five seconds
export const EVENTS = [
  ['open', 'Open House', 'Catch the most.', 'yard', { g: 3 }],
  ['gold', 'Gold Leaf', 'Only gold counts.', 'hall', { g: 3, mix: { cheese: 3, gold: 2 }, only: 'gold' }],
  ['burnt', 'Burnt Offerings', 'Dodge the black ones.', 'bells', { g: 3, mix: { cheese: 3, burnt: 2 } }],
  ['butter', 'Butter Floor', 'The floor is butter.', 'yard', { g: 3, slip: 1 }],
  ['mirror', 'Wrong Way Round', 'Left is right. Right is left.', 'clock', { g: 2, mirror: 1 }],
  ['tiny', 'Teacup Service', 'Your dish is a teacup.', 'landing', { g: 3, size: .55 }],
  ['egg', 'Double Yolk', 'Eggs bounce. Catch them twice.', 'yard', { g: 2, mix: { egg: 1 } }],
  ['colour', 'Colour Order', 'Catch only your own colour.', 'hall', { g: 3, own: 1 }],
  ['night', 'Power Cut', 'Follow the flames.', 'bells', { g: 3, dark: 1 }],
  ['gale', 'Gale Warning', 'The wind picks where they land.', 'landing', { g: 3, wind: 1 }],
  ['ring', 'Bell Ringer', 'Everything goes off the bell.', 'bells', { g: 3, ring: 1 }],
  ['ramp', 'Rush Hour', 'It gets faster. It does not stop.', 'hall', { g: 1, ramp: 1 }],
  ['last', 'Last One Standing', 'Three misses in your lane and you sit down.', 'clock', { g: 3, lanes: 1, ramp: 1, rate: 1.7 }],
  ['potato', 'Hot Potato', 'Keep the giant one in the air.', 'yard', { giant: 1 }],
  ['sugar', 'Sugar Storm', 'Too many. Catch them anyway.', 'landing', { g: 4, mix: { sugar: 1 }, rate: 2.6 }],
  ['hands', 'Off the Clock', 'They roll down the clock hands.', 'clock', { g: 3, hands: 1 }],
  ['belt', 'Running to Stand Still', 'The floor moves. Keep moving.', 'clock', { g: 3, belt: 1.7 }],
  ['pots', 'Copper Drop', 'Pots fall fast and pay triple.', 'bells', { g: 4, mix: { cheese: 2, pot: 2 } }],
  ['bump', 'Sharp Elbows', 'Shove each other out of the way.', 'yard', { g: 3, bump: 1 }],
  ['fake', 'Honest Chef', 'Half his throws are lies.', 'hall', { g: 4, fake: .5 }],
  ['bull', 'Dead Centre', 'Only dead-centre catches count.', 'bells', { g: 2, bull: 1 }],
  ['still', 'Hold Still', 'Stand still when it lands.', 'landing', { g: 2, still: 1 }],
  ['bird', 'Pigeon Post', 'The pigeon has a job now.', 'yard', { g: 3, bird: 1 }],
  ['shrink', 'Too Many Cooks', "The leader's dish shrinks.", 'hall', { g: 4, shrink: 1 }],
].map(([id, name, rule, place, f]) => ({ id, name, rule, place, f }));
export const EVENT = Object.fromEntries(EVENTS.map(e => [e.id, e]));
export const SKILL = { gentle: { name: 'Gentle', k: .35 }, handy: { name: 'Handy', k: .62 }, fierce: { name: 'Fierce', k: .9 } };
// dish sets are earned with trophies and only change how the stack looks: [id, name, trophies needed, c1, c2, pattern]
export const DISHES = [['plain', 'White fluted', 0, '#f6f1e6', '#d8cfbd', 'plain'], ['blue', 'Blue band', 3, '#f4f1ea', '#2f5fa8', 'band'], ['terra', 'Terracotta', 6, '#c7683f', '#8d3f22', 'plain'], ['copper', 'Copper', 10, '#c9743f', '#6e2f16', 'metal'], ['check', 'Tablecloth', 14, '#f3eee2', '#c23a34', 'check'], ['mint', 'Mint stripe', 18, '#eef5ea', '#4fa386', 'stripe'], ['night', 'Night shift', 23, '#232a44', '#e9c25a', 'dots'], ['rose', 'Rosy', 28, '#f0b9b4', '#b8455a', 'band'], ['gold', 'Gold leaf', 34, '#e2b34a', '#8a5c14', 'metal'], ['valdo', "Valdo's own", 40, '#b3261e', '#fff4dc', 'check']];
export const SCARVES = [['teal', 'Teal', 0, '#2f9488'], ['ember', 'Ember', 2, '#e2552d'], ['lemon', 'Lemon', 5, '#e8bf32'], ['plum', 'Plum', 9, '#7b3f73'], ['sky', 'Sky', 16, '#5a94cf'], ['stripe', 'Cream', 26, '#efe2c2']];
// trophies: id, name, how, test
const all = (o, n) => Object.keys(o || {}).length >= n;
export const TROPHIES = [
  ['t1', 'Not On The Floor', 'Catch your first soufflé', s => s.caught >= 1], ['t2', 'Hundred Cover Lunch', 'Catch 100', s => s.caught >= 100], ['t3', 'Thousand Cover Dinner', 'Catch 1,000', s => s.caught >= 1000], ['t4', 'Do You Ever Go Home', 'Catch 10,000', s => s.caught >= 10000],
  ['t5', 'Nice Middle', '50 dead-centre catches', s => s.golden >= 50], ['t6', 'Laser Whiskers', '500 dead-centre catches', s => s.golden >= 500], ['t7', 'Geometry', '3,000 dead-centre catches', s => s.golden >= 3000], ['t8', 'In Tune', '12 dead-centre in a row', s => s.bestGold >= 12], ['t9', 'Perfect Pitch', '30 dead-centre in a row', s => s.bestGold >= 30],
  ['t10', 'Clean Apron', 'Finish a place without a miss', s => s.cleanPlaces >= 1], ['t11', 'Spotless Kitchen', 'Finish 10 places without a miss', s => s.cleanPlaces >= 10], ['t12', 'Tip Jar', 'Score 1,000 in one run', s => s.best >= 1000], ['t13', 'Service Charge', 'Score 5,000 in one run', s => s.best >= 5000], ['t14', 'Three Rosettes', 'Score 15,000 in one run', s => s.best >= 15000], ['t15', 'The Whole Bakery', 'Score 40,000 in one run', s => s.best >= 40000],
  ['t16', 'That Counts', 'Save a soufflé on the bounce', s => s.bounce >= 1], ['t17', 'Drama', 'Save 10 on the bounce', s => s.bounce >= 10], ['t18', 'By The Fingernails', 'Finish a place on one dish', s => s.oneDish >= 1], ['t19', 'Order Up', 'Catch 10 order bells', s => s.bells >= 10], ['t20', 'Tinnitus', 'Catch 60 order bells', s => s.bells >= 60],
  ['t21', 'Hat Stand', 'Find one hidden chef hat', s => all(s.secret, 1)], ['t22', 'Hat Shop', 'Find all five hidden hats', s => all(s.secret, 5)], ['t23', 'Sweet Tooth', 'Catch 500 sugar cubes', s => s.sugar >= 500], ['t24', 'Gilded', 'Catch 100 gold soufflés', s => s.gold >= 100], ['t25', 'Not Falling For It', 'Let 100 burnt ones drop', s => s.dodged >= 100],
  ['t26', 'The Hat', 'Finish the Climb', s => s.finish.easy || s.finish.normal || s.finish.hard || s.finish.brutal], ['t27', 'A Bigger Hat', 'Finish the Climb on Hard', s => s.finish.hard || s.finish.brutal], ['t28', 'Chef Remy', 'Finish the Climb on Brutal', s => s.finish.brutal], ['t29', 'Same Again', 'Finish the Climb 5 times', s => s.climbs >= 5], ['t30', 'One Stack', 'Finish the Climb without a new stack', s => s.oneStack >= 1],
  ['t31', 'Night Shift', 'Reach the second loop', s => s.loop >= 1], ['t32', 'Storm Shift', 'Reach the third loop', s => s.loop >= 2], ['t33', 'Who Is Counting', 'Reach the sixth loop', s => s.loop >= 5], ['t34', 'Speed Eight', 'Clear an order at speed 8', s => s.g8 >= 1], ['t35', 'Speed Eight Please', 'Clear 30 orders at speed 8', s => s.g8 >= 30],
  ['t36', 'Podium', 'Win a Kitchen Cup', s => s.cups >= 1], ['t37', 'Trophy Cabinet', 'Win 10 Kitchen Cups', s => s.cups >= 10], ['t38', 'Beat The Best', 'Win a Cup against three fierce cooks', s => s.fierce >= 1], ['t39', 'Tasting Menu', 'Win all 24 events', s => all(s.ev, 24)], ['t40', 'Elbow Room', 'Shove 50 cooks', s => s.shoves >= 50],
  ['t41', 'Butterfingers', 'Miss 100. It happens', s => s.missed >= 100], ['t42', 'Long Day', 'Play for ten hours', s => s.time >= 36000],
];
