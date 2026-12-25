// Zones, waves and bosses as data. Produced by Jack Orville Rose Jr
// A wave is a list of [time, enemyType, count]. Waves 0-4 come before the mini boss, 5-7 after.

export const ZONES = [
  {
    id: 'salt', name: 'Salt Flats', ceil: 23, ground: { base: 2.2, amp: [0.5, 0.3, 0.15], k: [2, 5, 11] },
    secret: 'The buried survey marker: hover over the lone cairn for five seconds.',
    waves: [
      [[0, 'gleaner', 2]],
      [[0, 'gleaner', 2], [3, 'skitter', 3]],
      [[0, 'skitter', 5], [5, 'gleaner', 2]],
      [[0, 'gleaner', 3], [2, 'skitter', 3], [7, 'skitter', 3]],
      [[0, 'lobber', 1], [1, 'gleaner', 3], [6, 'skitter', 4]],
      [[0, 'lobber', 2], [2, 'gleaner', 3], [6, 'skitter', 5]],
      [[0, 'skitter', 6], [4, 'gleaner', 4], [8, 'lobber', 1]],
      [[0, 'gleaner', 4], [1, 'lobber', 2], [5, 'skitter', 6]],
    ],
    mini: 'foreman', boss: 'saltgrinder',
  },
  {
    id: 'canyon', name: 'Red Canyons', ceil: 23, ground: { base: 3.2, amp: [1.6, 0.9, 0.35], k: [3, 7, 13] },
    secret: 'The swallow arch: fly under the low stone arch without firing.',
    waves: [
      [[0, 'shieldwing', 1], [0.5, 'gleaner', 2]],
      [[0, 'lobber', 2], [1, 'shieldwing', 2]],
      [[0, 'gleaner', 3], [1, 'shieldwing', 2], [6, 'skitter', 4]],
      [[0, 'lancer', 1], [2, 'lobber', 2], [3, 'shieldwing', 2]],
      [[0, 'gleaner', 4], [1, 'shieldwing', 3], [7, 'lancer', 2]],
      [[0, 'lobber', 3], [1, 'shieldwing', 3], [6, 'skitter', 5]],
      [[0, 'lancer', 2], [2, 'gleaner', 4], [3, 'shieldwing', 2], [9, 'skitter', 4]],
      [[0, 'lobber', 3], [1, 'shieldwing', 4], [5, 'lancer', 2], [8, 'gleaner', 3]],
    ],
    mini: 'keel', boss: 'augers',
  },
  {
    id: 'valley', name: 'Grass Valley', ceil: 16.5, ground: { base: 2.6, amp: [1.0, 0.5, 0.2], k: [2, 6, 12] },
    secret: 'The bell tree: ring the old bell by flying past it at full speed.',
    waves: [
      [[0, 'bramble', 1], [1, 'gleaner', 2]],
      [[0, 'burrower', 2], [2, 'gleaner', 2]],
      [[0, 'bramble', 2], [2, 'skitter', 4], [6, 'burrower', 1]],
      [[0, 'thresher', 6], [3, 'gleaner', 3]],
      [[0, 'bramble', 2], [1, 'burrower', 2], [5, 'thresher', 6], [8, 'gleaner', 2]],
      [[0, 'thresher', 8], [2, 'bramble', 2], [6, 'gleaner', 3]],
      [[0, 'burrower', 3], [1, 'shieldwing', 2], [4, 'gleaner', 4], [9, 'skitter', 5]],
      [[0, 'bramble', 3], [2, 'thresher', 8], [5, 'burrower', 2], [8, 'gleaner', 4]],
    ],
    hazards: { rollers: 9 },
    mini: 'foreman', boss: 'baler',
  },
  {
    id: 'snow', name: 'Snow Pass', ceil: 23, ground: { base: 4.0, amp: [2.2, 1.0, 0.4], k: [2, 5, 9] },
    secret: 'The frozen flag line: thaw all seven flags with your engine wash.',
    waves: [
      [[0, 'warden', 1], [2, 'gleaner', 2]],
      [[0, 'lobber', 3], [2, 'skitter', 5]],
      [[0, 'warden', 1], [1, 'shieldwing', 2], [4, 'gleaner', 3]],
      [[0, 'lancer', 3], [3, 'lobber', 2], [6, 'gleaner', 3]],
      [[0, 'warden', 2], [3, 'skitter', 6], [7, 'gleaner', 3]],
      [[0, 'warden', 2], [1, 'lobber', 3], [6, 'lancer', 2]],
      [[0, 'thresher', 8], [2, 'warden', 1], [4, 'gleaner', 4], [9, 'lancer', 2]],
      [[0, 'warden', 3], [2, 'lobber', 3], [5, 'shieldwing', 3], [9, 'gleaner', 4]],
    ],
    burstCrates: true,
    mini: 'keel', boss: 'whiteout',
  },
  {
    id: 'hive', name: 'Drone Hive', ceil: 21, ground: { base: 2.8, amp: [1.2, 0.8, 0.4], k: [3, 8, 14] },
    secret: 'The dead cell: one dark hive cell holds the first drone ever built.',
    waves: [
      [[0, 'kite', 2], [1, 'gleaner', 3]],
      [[0, 'kite', 2], [1, 'lancer', 2], [4, 'skitter', 5]],
      [[0, 'bramble', 2], [1, 'kite', 2], [3, 'burrower', 2], [6, 'gleaner', 3]],
      [[0, 'warden', 1], [1, 'kite', 4], [5, 'thresher', 8]],
      [[0, 'lobber', 2], [1, 'shieldwing', 3], [3, 'lancer', 2], [6, 'gleaner', 4], [9, 'kite', 2]],
      [[0, 'warden', 2], [2, 'kite', 4], [5, 'burrower', 3], [8, 'skitter', 6]],
      [[0, 'thresher', 10], [1, 'bramble', 2], [3, 'lancer', 3], [6, 'gleaner', 4], [9, 'lobber', 2]],
      [[0, 'warden', 2], [1, 'kite', 4], [2, 'shieldwing', 3], [5, 'burrower', 2], [7, 'lancer', 2], [9, 'gleaner', 5]],
    ],
    mini: 'foremanpair', boss: 'loom',
  },
];

// Boss patterns: [name, options, seconds to wait afterwards]. Heavy patterns are always
// announced 0.7 s ahead (scaled by difficulty) by the boss warning flash and sound.
export const BOSSES = {
  foreman: {
    name: 'Foreman', crew: 'Shift boss of the swarm.', hp: 140, r: 1.9, score: 3000, move: 'hover', mini: true,
    parts: [{ ox: 0, oy: 0, r: 1.9, weak: true }],
    phases: [
      { until: 0.5, loop: [['fan', { n: 5, spread: 0.7, kind: 'orb' }, 1.6], ['summon', { type: 'skitter', n: 2 }, 2.2]] },
      { until: 0, loop: [['ring', { n: 12, gap: 3, kind: 'orb' }, 1.6], ['fan', { n: 7, spread: 0.9, kind: 'dart' }, 1.4], ['summon', { type: 'gleaner', n: 2 }, 2.0]] },
    ],
  },
  foremanpair: {
    name: 'Foreman Pair', crew: 'Two shift bosses, one plan.', hp: 280, r: 1.8, score: 6000, move: 'pair', mini: true,
    parts: [{ ox: -5, oy: 0, r: 1.8, weak: true }, { ox: 5, oy: 0, r: 1.8, weak: true }],
    phases: [
      { until: 0.5, loop: [['fan', { n: 5, spread: 0.6, kind: 'orb', from: 0 }, 0.7], ['fan', { n: 5, spread: 0.6, kind: 'dart', from: 1 }, 1.6], ['summon', { type: 'kite', n: 2 }, 2.4]] },
      { until: 0, loop: [['ring', { n: 14, gap: 3, kind: 'orb', from: 0 }, 0.9], ['ring', { n: 14, gap: 3, kind: 'orb', from: 1 }, 1.5], ['link', { time: 2.2 }, 2.8]] },
    ],
  },
  keel: {
    name: 'Brandt Keel', crew: 'Keel Salvage. He wants the drone cores.', hp: 170, r: 1.6, score: 5000, move: 'duel', mini: true, flees: true,
    parts: [{ ox: 0, oy: 0, r: 1.6, weak: true }],
    phases: [
      { until: 0.55, loop: [['fan', { n: 3, spread: 0.25, kind: 'dart' }, 1.1], ['dash', { speed: 30 }, 1.8]] },
      { until: 0, loop: [['fan', { n: 5, spread: 0.4, kind: 'dart' }, 0.9], ['mines', { n: 3 }, 1.2], ['dash', { speed: 36 }, 1.5]] },
    ],
  },
  saltgrinder: {
    name: 'Saltgrinder', crew: 'No crew. It drives itself.', hp: 340, r: 4.2, score: 20000, move: 'crawl',
    parts: [{ ox: 0, oy: 1.6, r: 3.6 }, { ox: -4.2, oy: 0.6, r: 2.2 }, { ox: 4.2, oy: 0.6, r: 2.2 }, { ox: 0, oy: 4.6, r: 1.5, weak: true }],
    phases: [
      { until: 0.66, loop: [['lob', { n: 4, kind: 'arc' }, 1.7], ['fan', { n: 5, spread: 0.8, kind: 'orb', up: true }, 1.7]] },
      { until: 0.33, loop: [['beam', { sweep: 0.9, time: 1.3 }, 2.0], ['lob', { n: 6, kind: 'arc' }, 1.5], ['summon', { type: 'skitter', n: 3 }, 1.8]] },
      { until: 0, loop: [['columns', { n: 5 }, 1.5], ['beam', { sweep: -1.2, time: 1.4 }, 1.6], ['lob', { n: 7, kind: 'arc' }, 1.2], ['summon', { type: 'gleaner', n: 3 }, 1.6]] },
    ],
  },
  augers: {
    name: 'The Twin Augers', crew: 'Two drill ships. One always guards the other.', hp: 400, r: 2.6, score: 30000, move: 'twins', shieldSwap: 4.2,
    parts: [{ ox: -6, oy: 0, r: 2.6, weak: true }, { ox: 6, oy: 0, r: 2.6, weak: true }],
    phases: [
      { until: 0.66, loop: [['fan', { n: 5, spread: 0.6, kind: 'dart', from: 0 }, 1.0], ['lob', { n: 4, kind: 'arc', from: 1 }, 1.6]] },
      { until: 0.33, loop: [['ring', { n: 14, gap: 3, kind: 'orb', from: 0 }, 0.9], ['fan', { n: 7, spread: 0.8, kind: 'dart', from: 1 }, 1.2], ['columns', { n: 4 }, 1.6], ['summon', { type: 'shieldwing', n: 2 }, 1.5]] },
      { until: 0, loop: [['link', { time: 2.6 }, 1.0], ['ring', { n: 16, gap: 3, kind: 'orb', from: 1 }, 1.0], ['dash', { speed: 26 }, 1.4], ['lob', { n: 6, kind: 'arc', from: 0 }, 1.2]] },
    ],
  },
  baler: {
    name: 'The Baler', crew: 'It rolls the valley up and takes it away.', hp: 560, r: 3.8, score: 40000, move: 'low',
    parts: [{ ox: 0, oy: 0, r: 3.4 }, { ox: 0, oy: 3.0, r: 1.6, weak: true }, { ox: -3.6, oy: -0.8, r: 1.8 }, { ox: 3.6, oy: -0.8, r: 1.8 }],
    phases: [
      { until: 0.66, loop: [['rollers', { n: 2 }, 1.8], ['fan', { n: 6, spread: 0.9, kind: 'orb' }, 1.5]] },
      { until: 0.33, loop: [['mines', { n: 5 }, 1.3], ['rollers', { n: 3 }, 1.4], ['spiral', { arms: 3, time: 2.0, kind: 'orb' }, 2.4], ['summon', { type: 'burrower', n: 2 }, 1.6]] },
      { until: 0, loop: [['dash', { speed: 24 }, 1.0], ['rollers', { n: 4 }, 1.0], ['ring', { n: 18, gap: 3, kind: 'orb' }, 1.2], ['mines', { n: 6 }, 1.2], ['spiral', { arms: 4, time: 2.2, kind: 'dart' }, 2.4]] },
    ],
  },
  whiteout: {
    name: 'Whiteout', crew: 'An ice-armoured gunship. It brings the mountain down.', hp: 640, r: 3.6, score: 50000, move: 'hover', giveBurst: true,
    parts: [{ ox: 0, oy: 0, r: 3.2 }, { ox: 0, oy: -2.6, r: 1.5, weak: true }, { ox: -4.4, oy: 0.6, r: 1.6 }, { ox: 4.4, oy: 0.6, r: 1.6 }],
    phases: [
      { until: 0.66, loop: [['ring', { n: 18, gap: 3, kind: 'orb' }, 1.4], ['columns', { n: 5 }, 1.6], ['fan', { n: 7, spread: 1.0, kind: 'dart' }, 1.3]] },
      { until: 0.33, loop: [['ring', { n: 22, gap: 3, kind: 'orb' }, 0.8], ['ring', { n: 22, gap: 3, kind: 'orb', turn: 0.5 }, 1.4], ['columns', { n: 7 }, 1.5], ['summon', { type: 'warden', n: 1 }, 1.6]] },
      { until: 0, loop: [['spiral', { arms: 5, time: 2.6, kind: 'orb' }, 1.6], ['columns', { n: 8 }, 1.2], ['beam', { sweep: 1.4, time: 1.5 }, 1.4], ['ring', { n: 26, gap: 3, kind: 'big' }, 1.5]] },
    ],
  },
  loom: {
    name: 'The Loom', crew: 'The hive mind. It holds every shepherd ever taken.', hp: 900, r: 4.5, score: 100000, move: 'loom', final: true,
    parts: [{ ox: 0, oy: 0, r: 3.0, weak: true }, { ox: 7, oy: 0, r: 1.8 }, { ox: -7, oy: 0, r: 1.8 }, { ox: 0, oy: 7, r: 1.8 }, { ox: 0, oy: -7, r: 1.8 }],
    phases: [
      { until: 0.7, loop: [['fan', { n: 4, spread: 0.5, kind: 'dart', from: 1 }, 0.5], ['fan', { n: 4, spread: 0.5, kind: 'dart', from: 2 }, 1.2], ['ring', { n: 16, gap: 3, kind: 'orb' }, 1.4], ['summon', { type: 'kite', n: 2 }, 1.6]] },
      { until: 0.38, loop: [['spiral', { arms: 4, time: 2.4, kind: 'orb' }, 1.4], ['beam', { sweep: 1.6, time: 1.6 }, 1.4], ['summon', { type: 'gleaner', n: 4 }, 1.4], ['columns', { n: 6 }, 1.4]] },
      { until: 0, loop: [['ring', { n: 24, gap: 3, kind: 'orb' }, 0.7], ['ring', { n: 24, gap: 3, kind: 'orb', turn: 0.5 }, 1.2], ['beam', { sweep: -1.8, time: 1.6 }, 1.0], ['spiral', { arms: 6, time: 2.6, kind: 'dart' }, 1.4], ['lob', { n: 8, kind: 'arc' }, 1.0], ['summon', { type: 'lancer', n: 2 }, 1.2]] },
    ],
  },
};

export const BOSS_ORDER = ['foreman', 'saltgrinder', 'keel', 'augers', 'foreman', 'baler', 'keel', 'whiteout', 'foremanpair', 'loom'];

// Looks: light, sky and weather for each zone (and the night and storm loop versions).
export const LOOKS = {
  salt:   { sun: [0.25, 0.92, 0.3], sunCol: 0xfff4e0, sunI: 2.5, sky: [0x2f6fc8, 0xb9d6f2], fog: 0xb4cde6, fogFar: 1500, ground: [0xc9c5bc, 0xb3aa9a, 0x988f80], env: 1.0, music: 0 },
  canyon: { sun: [-0.75, 0.28, 0.35], sunCol: 0xffb070, sunI: 3.6, sky: [0x4a5fae, 0xffb680], fog: 0xe8a47a, fogFar: 800, ground: [0xb6532f, 0x8e3b22, 0xd88a55], env: 0.9, music: 1 },
  valley: { sun: [0.55, 0.62, 0.4], sunCol: 0xfff0c8, sunI: 3.0, sky: [0x4f8fd8, 0xdcecf2], fog: 0xcfe3d2, fogFar: 900, ground: [0x4f7a2e, 0x38591f, 0x7a6a45], env: 1.0, music: 2 },
  snow:   { sun: [-0.85, 0.2, 0.25], sunCol: 0xffd9b0, sunI: 3.2, sky: [0x39589c, 0xf2c9b4], fog: 0xb9c8e6, fogFar: 650, ground: [0xf2f6fb, 0xc9d6ea, 0x6d7482], env: 1.1, music: 3 },
  hive:   { sun: [0.2, 0.9, 0.35], sunCol: 0xffb060, sunI: 1.5, sky: [0x050608, 0x0b0a08], fog: 0x040404, fogFar: 86, ground: [0x3a3632, 0x26221f, 0x5a4626], env: 0.5, music: 4, cave: true },
};
export const VARIANTS = {
  day: { sunMul: 1, skyMul: 1, fogMul: 1 },
  night: { sunMul: 0.22, skyMul: 0.12, fogMul: 1.2, sunCol: 0x9fb8ff },
  storm: { sunMul: 0.4, skyMul: 0.32, fogMul: 2.0, rain: true, sunCol: 0xc8d0dc },
};
