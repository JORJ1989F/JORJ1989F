// Every gameplay number in one place. Produced by Jack Orville Rose Jr
export const T = {
  dt: 1 / 120,
  field: { x: 12, top: 15, bottom: 0 },
  player: { speed: 14, kick: .6, rampUp: .25, stop: .05, r: .36, grab: 1.15, minY: 1.9, maxY: 9.2, respawn: .9, safe: 2.4, mouseMax: 60 },
  water: { rate: 8, speed: 38, r: .2, life: .62, dmg: 1 },
  chain: { hold: 2, step: 8, max: 12 },
  pressure: { perHit: .55, perKill: 1.5, leak: 7, burst: 4.5 },
  pod: { r: .52, hits: 4, max: 44, radius: 2.5, dmg: 3, delay: .16, gap: 1.05 },
  vine: { gap: .64, r: .5, speed: 3.3, lane: 1.5, cutBoost: 1.07 },
  shroom: { hp: 3, xs: [-8, -4, 0, 4, 8], y: -.1 },
  drop: { every: 44 }, extend: [60000, 200000, 500000, 1000000, 2000000, 3500000],
  score: { node: 20, head: 100, bloom: 60, shroom: 500, mini: 3000, boss: 10000 },
  diff: {
    easy:   { lives: 5, credits: 9, speed: .82, shot: .75, warn: 1.35, fire: .7, lead: 0, mult: .7 },
    normal: { lives: 3, credits: 3, speed: 1, shot: 1, warn: 1, fire: 1, lead: 0, mult: 1 },
    hard:   { lives: 3, credits: 2, speed: 1.14, shot: 1.18, warn: .85, fire: 1.3, lead: .8, mult: 1.5 },
    brutal: { lives: 2, credits: 0, speed: 1.2, shot: 1.25, warn: .75, fire: 1.45, lead: 1, mult: 2.2, regrow: 1, spit: 1, thorns: 1 },
  },
  loop: [{ speed: 1, shot: 1, fire: 1 }, { speed: 1.14, shot: 1.12, fire: 1.2 }, { speed: 1.26, shot: 1.2, fire: 1.4 }],
  pests: { // hp, score, touch radius, hit radius
    thistle: { hp: 1, s: 40, r: .32, h: .55 }, burr: { hp: 2, s: 80, r: .36, h: .55 }, beetle: { hp: 4, s: 150, r: .5, h: .75 }, lantern: { hp: 3, s: 150, r: .5, h: .72 },
    moth: { hp: 2, s: 120, r: .4, h: .68 }, snap: { hp: 5, s: 200, r: .62, h: .85 }, weevil: { hp: 2, s: 160, r: .4, h: .62 }, drill: { hp: 3, s: 180, r: .5, h: .7 },
    puff: { hp: 4, s: 160, r: .52, h: .72 }, pitcher: { hp: 6, s: 220, r: .5, h: .72 },
  },
  lid: 6,
};
export const PERKS = {
  rate: { n: 'Quick Washer', d: 'Spray 15% faster' }, burst: { n: 'Long Bloom', d: 'Bursts reach 20% further' }, umbrella: { n: 'Leaf Umbrella', d: 'Blocks one hit' },
  thumb: { n: 'Green Thumb', d: 'Seedlings need one hit less' }, tank: { n: 'Big Tank', d: 'Geysers last 2 seconds longer' }, bee: { n: 'Helper Bee', d: 'A small bee sprays beside you' },
  boots: { n: 'Rain Boots', d: 'Fly 10% faster, with a smaller hit area' }, stem: { n: 'Spare Seedling', d: 'One extra life' }, mulch: { n: 'Warm Mulch', d: 'Every mushroom heals' },
  splash: { n: 'Heavy Drops', d: 'Water splashes what is close by' }, nozzle: { n: 'Polished Brass', d: 'Your nozzle gains a level' }, dew: { n: 'Morning Dew', d: 'Pressure leaks half as fast' },
};
export const NOZZLES = {
  plain: { n: 'Garden Hose', d: 'One straight jet', need: 0 }, rose: { n: 'Wide Rose', d: 'A fan of water. Best for crowds.', need: 0 },
  lance: { n: 'Brass Lance', d: 'Slow, heavy, goes through stems', need: 3 }, swirl: { n: 'Swirl Head', d: 'Small drops that find their own way', need: 8 },
};
export const nozzle = (k, l) => { // list of [offsetX, angle, damage, pierce, homing, size]
  const o = [];
  if (k === 'rose') { const n = [2, 3, 4, 5, 7][l - 1], w = [.1, .13, .13, .135, .115][l - 1]; for (let i = 0; i < n; i++) { const a = i - (n - 1) / 2; o.push([a * .2, a * w, n > 4 ? .8 : .85, 0, 0, .9]); } }
  else if (k === 'lance') { o.push([0, 0, [1.5, 2, 2.6, 3.3, 4][l - 1], [0, 1, 1, 2, 3][l - 1], 0, 1.35 + l * .1]); }
  else if (k === 'swirl') { o.push([0, 0, 1, 0, 0, 1]); for (let i = 0; i < [1, 2, 2, 3, 4][l - 1]; i++) { const s = i % 2 ? 1 : -1; o.push([s * .45, s * (.5 + (i >> 1) * .35), l > 2 ? .7 : .5, 0, 1, .7]); } }
  else { o.push([0, 0, 1 + (l - 1) * .3, 0, 0, 1 + l * .05]); if (l > 2) o.push([-.42, 0, .6, 0, 0, .8], [.42, 0, .6, 0, 0, .8]); if (l > 4) o.push([-.7, -.05, .6, 0, 0, .8], [.7, .05, .6, 0, 0, .8]); }
  return o;
};
