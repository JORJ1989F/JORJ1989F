// Icebreaker Drift. Produced by Jack Orville Rose Jr.
// Zones and waves. A spawn is [seconds, pattern, settings]. See core/patterns.js for each pattern.
export const ZONES = [
  {
    id: 'outer', name: 'Outer Ring', tag: 'The current carries everything. Use it.',
    env: { flow: 1 }, mini: 'magpie', gadget: 'volley', boss: 'toll', bossName: 'The Toll Gate',
    waves: [
      { name: 'First Cut', t: 14, spawns: [[0, 'lone', { n: 3, size: 3, speed: 2.2 }], [7, 'lone', { n: 2, size: 3, kind: 'slab', speed: 2.4 }]] },
      { name: 'Slipstream', t: 15, spawns: [[0, 'stream', { n: 7, size: 2, speed: 6, gap: 4.6 }], [6, 'stream', { n: 7, size: 2, speed: 6.6, gap: 4.2, turn: 1.57 }]] },
      { name: 'Gapped Wall', t: 14, spawns: [[0, 'wall', { n: 13, size: 2, speed: 4.6, holes: 3 }], [7, 'wall', { n: 13, size: 2, speed: 5, holes: 3, flip: 1 }]] },
      { name: 'Gnats', t: 15, spawns: [[0, 'foes', { type: 'gnat', n: 4 }], [3, 'lone', { n: 2, size: 3 }], [7, 'foes', { type: 'gnat', n: 5 }]] },
      { name: 'Twin Lines', t: 16, spawns: [[0, 'helix', { n: 12, size: 1, speed: 6.5, amp: 4 }], [5, 'foes', { type: 'gnat', n: 4 }], [9, 'helix', { n: 12, size: 2, speed: 6, amp: 5 }]] },
      { name: 'Dumbbells', t: 16, spawns: [[0, 'pair', { n: 3, size: 2, speed: 4, spin: 2.2 }], [6, 'foes', { type: 'lancer', n: 1 }], [8, 'pair', { n: 3, size: 3, speed: 3.4, spin: 1.5 }]] },
      { name: 'Closing Ring', t: 16, spawns: [[0, 'ring', { n: 14, size: 2, R: 21, close: 2.3, holes: 2, spin: 0.35 }], [9, 'foes', { type: 'gnat', n: 6 }]] },
      { name: 'Haul Route', t: 18, spawns: [[0, 'foes', { type: 'hauler', n: 2 }], [2, 'stream', { n: 8, size: 2, speed: 6.5, gap: 4.4 }], [8, 'foes', { type: 'lancer', n: 2 }]] }
    ]
  },
  {
    id: 'shards', name: 'Blue Shards', tag: 'Shoot a prism. One cut becomes three.',
    env: { prisms: 5 }, mini: 'magpie', gadget: 'decoys', boss: 'choir', bossName: 'The Prism Choir',
    waves: [
      { name: 'Prism Lesson', t: 14, spawns: [[0, 'prisms', { n: 3 }], [1, 'lone', { n: 4, size: 3, kind: 'crystal', speed: 2.4 }]] },
      { name: 'Geodes', t: 15, spawns: [[0, 'cluster', { n: 9, size: 2, core: 'geode', speed: 2.6 }], [7, 'cluster', { n: 9, size: 2, core: 'geode', speed: 3 }]] },
      { name: 'Lantern and Thorn', t: 17, spawns: [[0, 'guard', { n: 1 }], [6, 'stream', { n: 6, size: 2, kind: 'crystal', speed: 5.5 }], [8, 'guard', { n: 1 }]] },
      { name: 'Shard Rain', t: 15, spawns: [[0, 'rain', { n: 26, size: 1, kind: 'crystal', speed: 8, time: 9 }], [5, 'foes', { type: 'gnat', n: 4 }]] },
      { name: 'Two Walls', t: 16, spawns: [[0, 'scissor', { n: 11, size: 2, kind: 'crystal', speed: 4.4 }], [8, 'foes', { type: 'sting', n: 2 }]] },
      { name: 'Orbiters', t: 17, spawns: [[0, 'orbit', { n: 9, hub: 3, size: 1, R: 5, spin: 1.8, kind: 'crystal' }], [6, 'orbit', { n: 11, hub: 4, size: 1, R: 7, spin: -1.5, kind: 'crystal' }]] },
      { name: 'Crossed Guard', t: 18, spawns: [[0, 'guard', { n: 2 }], [5, 'foes', { type: 'gnat', n: 5 }]] },
      { name: 'Pinwheel', t: 17, spawns: [[0, 'spiral', { arms: 4, n: 6, size: 1, kind: 'crystal', spin: 0.55, close: 1.6 }], [8, 'foes', { type: 'lancer', n: 2 }], [9, 'cluster', { n: 8, size: 2, core: 'geode', speed: 3 }]] }
    ]
  },
  {
    id: 'wreck', name: 'Wreck Cluster', tag: 'Dead hulls, live cables. Bounce, do not stop.',
    env: { walls: 7 }, mini: 'magpie', gadget: 'grapple', boss: 'haul', bossName: 'The Long Haul',
    waves: [
      { name: 'Broken Hull', t: 14, spawns: [[0, 'lone', { n: 4, size: 3, kind: 'wreck', speed: 2.6 }], [6, 'stream', { n: 6, size: 2, kind: 'wreck', speed: 5.6 }]] },
      { name: 'Clamps', t: 15, spawns: [[0, 'foes', { type: 'clamp', n: 3 }], [6, 'lone', { n: 2, size: 3, kind: 'wreck' }], [7, 'foes', { type: 'clamp', n: 3 }]] },
      { name: 'Live Cables', t: 16, spawns: [[0, 'cables', { n: 3, time: 15 }], [3, 'foes', { type: 'gnat', n: 5 }], [9, 'foes', { type: 'lancer', n: 1 }]] },
      { name: 'Welders', t: 17, spawns: [[0, 'foes', { type: 'welder', n: 2 }], [4, 'foes', { type: 'lancer', n: 2 }], [8, 'foes', { type: 'welder', n: 1 }]] },
      { name: 'The Corridor', t: 16, spawns: [[0, 'corridor', { n: 13, size: 2, kind: 'wreck', speed: 6.2, width: 10 }], [8, 'foes', { type: 'clamp', n: 2 }]] },
      { name: 'Pendulums', t: 17, spawns: [[0, 'pendulum', { n: 3, len: 5, size: 2, kind: 'iron' }], [6, 'foes', { type: 'welder', n: 2 }]] },
      { name: 'Scrap Storm', t: 17, spawns: [[0, 'rain', { n: 20, size: 2, kind: 'wreck', speed: 7, time: 10 }], [2, 'foes', { type: 'clamp', n: 3 }], [9, 'lone', { n: 2, size: 3, kind: 'iron', speed: 4 }]] },
      { name: 'Crusher', t: 18, spawns: [[0, 'scissor', { n: 11, size: 2, kind: 'iron', speed: 4 }], [3, 'cables', { n: 2, time: 13 }], [6, 'foes', { type: 'lancer', n: 3 }]] }
    ]
  },
  {
    id: 'veil', name: 'Gas Veil', tag: 'Light the gas. It eats their fire.',
    env: { gas: 7 }, mini: 'magpie', gadget: 'firebombs', boss: 'lamp', bossName: 'Mother Lamp',
    waves: [
      { name: 'Spark', t: 14, spawns: [[0, 'gas', { n: 4 }], [1, 'foes', { type: 'gnat', n: 8 }], [8, 'foes', { type: 'gnat', n: 8 }]] },
      { name: 'Siphons', t: 16, spawns: [[0, 'foes', { type: 'siphon', n: 2 }], [5, 'lone', { n: 3, size: 3 }], [8, 'foes', { type: 'siphon', n: 2 }]] },
      { name: 'Heavy Fire', t: 18, spawns: [[0, 'gas', { n: 3 }], [0.5, 'foes', { type: 'howler', n: 1 }], [8, 'foes', { type: 'howler', n: 1 }], [8, 'gas', { n: 2 }]] },
      { name: 'Blind Stream', t: 16, spawns: [[0, 'comets', { n: 9, every: 1.2 }], [4, 'foes', { type: 'siphon', n: 1 }]] },
      { name: 'Chain Fire', t: 16, spawns: [[0, 'gas', { n: 6 }], [1, 'shoal', { n: 22, size: 1 }], [8, 'foes', { type: 'gnat', n: 7 }]] },
      { name: 'Crossfire', t: 19, spawns: [[0, 'foes', { type: 'howler', n: 1 }], [1, 'guard', { n: 1 }], [2, 'gas', { n: 3 }], [9, 'foes', { type: 'sting', n: 3 }]] },
      { name: 'Burning Ring', t: 17, spawns: [[0, 'ring', { n: 16, size: 2, R: 21, close: 2.5, holes: 2, spin: -0.5, kind: 'ember' }], [5, 'gas', { n: 3 }], [8, 'foes', { type: 'siphon', n: 3 }]] },
      { name: 'Lantern Wall', t: 19, spawns: [[0, 'curtain', { rows: 5, every: 2.6 }], [1, 'gas', { n: 4 }], [6, 'foes', { type: 'howler', n: 2 }]] }
    ]
  },
  {
    id: 'core', name: 'Moon Core', tag: 'It beats. Ride the pull.',
    env: { pulse: 1 }, mini: 'stone', gadget: '', boss: 'heart', bossName: 'The Hollow Heart',
    waves: [
      { name: 'Heartbeat', t: 15, spawns: [[0, 'stream', { n: 8, size: 2, kind: 'ember', speed: 6 }], [6, 'cluster', { n: 9, size: 2, core: 'magnet', kind: 'ember', speed: 3 }]] },
      { name: 'Riders', t: 17, spawns: [[0, 'lone', { n: 4, size: 3, kind: 'ember' }], [1, 'foes', { type: 'coremite', n: 3 }], [9, 'foes', { type: 'coremite', n: 3 }]] },
      { name: 'Nested Shells', t: 17, spawns: [[0, 'nest', { shells: 3, n: 8, size: 1, kind: 'ember' }], [9, 'foes', { type: 'lancer', n: 2 }]] },
      { name: 'Falling Moon', t: 17, spawns: [[0, 'comets', { n: 8, every: 1.4 }], [2, 'lone', { n: 2, size: 4, kind: 'ember', speed: 3 }]] },
      { name: 'Every Flag', t: 19, spawns: [[0, 'guard', { n: 1 }], [2, 'foes', { type: 'hauler', n: 1 }], [5, 'foes', { type: 'lancer', n: 2 }], [9, 'foes', { type: 'howler', n: 1 }], [11, 'foes', { type: 'clamp', n: 2 }]] },
      { name: 'Slingshot', t: 17, spawns: [[0, 'orbit', { n: 8, hub: 4, size: 2, R: 7.5, spin: 1.5, kind: 'ember' }], [5, 'comets', { n: 6, every: 1.6 }], [8, 'foes', { type: 'coremite', n: 3 }]] },
      { name: 'Clockwork', t: 18, spawns: [[0, 'clock', { hands: 3, n: 5, size: 2, kind: 'iron', spin: 0.6, time: 13 }], [5, 'foes', { type: 'sting', n: 3 }]] },
      { name: 'Last Shift', t: 21, spawns: [[0, 'ring', { n: 15, size: 2, R: 22, close: 2.2, holes: 3, spin: 0.5, kind: 'ember' }], [5, 'foes', { type: 'howler', n: 1 }], [8, 'foes', { type: 'siphon', n: 2 }], [11, 'rain', { n: 16, size: 1, kind: 'ember', speed: 8, time: 6 }]] }
    ]
  }
];
// Endless mode mixes these pieces by cost, so each run is a new order with the zone's own twist added.
export const ENDLESS = {
  rocks: [
    ['lone', { n: 4, size: 3 }, 2], ['stream', { n: 8, size: 2, speed: 6.5, gap: 4.2 }, 2], ['wall', { n: 13, size: 2, speed: 5, holes: 3 }, 3],
    ['helix', { n: 14, size: 1, speed: 7, amp: 4.5 }, 2], ['pair', { n: 4, size: 2, speed: 4, spin: 2.2 }, 3], ['ring', { n: 15, size: 2, R: 21, close: 2.4, holes: 2, spin: 0.4 }, 4],
    ['cluster', { n: 10, size: 2, core: 'geode', speed: 3 }, 3], ['rain', { n: 24, size: 1, speed: 8, time: 9 }, 3], ['scissor', { n: 11, size: 2, speed: 4.6 }, 4],
    ['orbit', { n: 10, hub: 4, size: 1, R: 7, spin: 1.7 }, 4], ['spiral', { arms: 4, n: 6, size: 1, spin: 0.6, close: 1.7 }, 4], ['corridor', { n: 13, size: 2, speed: 6.5, width: 10 }, 4],
    ['pendulum', { n: 3, len: 5, size: 2 }, 3], ['comets', { n: 8, every: 1.2 }, 4], ['shoal', { n: 24, size: 1 }, 3], ['nest', { shells: 3, n: 8, size: 1 }, 5], ['clock', { hands: 3, n: 5, size: 2, spin: 0.6, time: 12 }, 5],
    ['curtain', { rows: 4, every: 2.6 }, 4], ['cluster', { n: 9, size: 2, core: 'magnet', speed: 3 }, 3]
  ],
  foes: [
    ['foes', { type: 'gnat', n: 6 }, 2], ['foes', { type: 'lancer', n: 2 }, 3], ['foes', { type: 'hauler', n: 2 }, 3], ['guard', { n: 1 }, 4], ['foes', { type: 'sting', n: 3 }, 3], ['foes', { type: 'clamp', n: 3 }, 3],
    ['foes', { type: 'welder', n: 2 }, 3], ['foes', { type: 'siphon', n: 2 }, 3], ['foes', { type: 'howler', n: 1 }, 5], ['foes', { type: 'coremite', n: 3 }, 4], ['guard', { n: 2 }, 6]
  ],
  kinds: [['ice', 'slab', 'geode'], ['crystal', 'ice', 'geode'], ['wreck', 'iron', 'wreck'], ['ice', 'ember', 'slab'], ['ember', 'iron', 'magnet']],
  extra: [null, ['prisms', { n: 2 }], ['cables', { n: 2, time: 14 }], ['gas', { n: 3 }], null],
  wavesPerZone: 4, bossEvery: 2
};
