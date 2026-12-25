// Six Lantern Towns - Produced by Jack Orville Rose Jr
// Every balance number lives here. A mod can override any of them (see mods/README.txt).
export const T = {
  step: 1 / 120,
  field: { half: 160, top: 172, floor: 0 },
  burst: { r: 13.5, grow: .2, hold: .5, fade: .35 },
  pop: { r: 7, grow: .12, hold: .22, fade: .25 },
  shell: { speed: 290 },
  base: { ammo: 9, trickle: 2.7, cooldown: .125, stun: 5 },
  chain: { window: 2, max: 8, perStep: 4 },
  lamp: { perKill: 4, time: 2.6, width: 7, dps: 5 },
  supplyEvery: 48,
  perks: { forge: 1.35, bell: .5, nets: 1, oil: 1.12, star: 1.25 },
  waveScore: { town: 100, shell: 10 },
  difficulty: {
    easy:   { speed: 1.0, count: 1.05, townHp: 3, warn: 1.5, supply: 1.35, bossHp: 1.5, keepPower: true,  score: .7, smart: 0 },
    normal: { speed: 1.42, count: 1.7,   townHp: 2, warn: 1,   supply: 1,    bossHp: 4, keepPower: false, score: 1,  smart: 0 },
    hard:   { speed: 1.85, count: 2.2, townHp: 2, warn: .85, supply: .9, bossHp: 5, keepPower: false, score: 1.5, smart: 1 },
    brutal: { speed: 1.9, count: 2.3, townHp: 1, warn: .75, supply: .8, bossHp: 4, keepPower: false, score: 2.2, smart: 2 },
  },
  tools: {
    star:  { name: 'Star shell',  text: 'Balanced. Wide enough, quick enough.', r: 1,    ammo: 0,  cool: 1,   speed: 1,    dmg: 1 },
    heavy: { name: 'Long fuse',   text: 'Huge slow bursts. Three fewer shells.', r: 1.32, ammo: -3, cool: 2.2, speed: .8,   dmg: 2 },
    quick: { name: 'Quick match', text: 'Small fast bursts. Five more shells.',  r: .78,  ammo: 5,  cool: .7,  speed: 1.35, dmg: 1 },
  },
};
