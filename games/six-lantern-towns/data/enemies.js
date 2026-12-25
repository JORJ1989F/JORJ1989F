// r = honest hit radius (world units), speed = units per second along the path
export const ENEMIES = {
  cinder:   { name: 'Cinder',    r: 3.0, speed: 21, hp: 1, score: 50,  bend: 30, text: 'Falls in one lazy curve.' },
  burr:     { name: 'Burr',      r: 4.0, speed: 18, hp: 1, score: 90,  bend: 24, split: 3, text: 'Breaks into three halfway down.' },
  skipper:  { name: 'Skipper',   r: 3.2, speed: 34, hp: 1, score: 110, bend: 10, text: 'Bounces along the water.' },
  warden:   { name: 'Warden',    r: 4.6, speed: 12, hp: 2, score: 180, bend: 16, dome: 25, text: 'Shields its friends. Burst inside the ring.' },
  slip:     { name: 'Slip',      r: 2.8, speed: 23, hp: 1, score: 120, bend: 14, weave: 9, dodge: 1, text: 'Weaves, and dodges your first shot.' },
  shard:    { name: 'Shard',     r: 2.6, speed: 74, hp: 1, score: 140, bend: 5, warn: 1.25, text: 'Draws a line, then drops fast.' },
  kite:     { name: 'Kite',      r: 4.2, speed: 30, hp: 1, score: 160, sweep: true, drops: 3, text: 'Loops across and drops cinders.' },
  lodestone:{ name: 'Lodestone', r: 4.8, speed: 11, hp: 2, score: 200, bend: 12, pull: 42, text: 'Drags your bursts toward itself.' },
  snuffer:  { name: 'Snuffer',   r: 3.8, speed: 26, hp: 1, score: 150, hover: 31, drain: 5, bend: 40, text: 'Hovers and drinks the light.' },
  brood:    { name: 'Brood',     r: 6.4, speed: 16, hp: 3, score: 260, hang: 128, every: 2.6, bend: 10, text: 'Hangs high and hatches cinders.' },
  anvil:    { name: 'Anvil',     r: 6.0, speed: 9.5, hp: 3, score: 240, bend: 8, damage: 2, text: 'Slow, armoured, hits twice as hard.' },
};
export const MINIS = {
  0: { type: 'burr',      name: 'Old Thistle',   hp: 7,  scale: 2.6, speed: 6.5, sheds: 'cinder',  every: 2.3 },
  1: { type: 'warden',    name: 'The Harbourmaster', hp: 8, scale: 1.9, speed: 5.5, sheds: 'skipper', every: 2.3 },
  2: { type: 'anvil',     name: 'The Serac',     hp: 10, scale: 2.0, speed: 5.2, sheds: 'shard',   every: 2.4 },
  3: { type: 'brood',     name: 'Mother Ash',    hp: 11, scale: 1.8, speed: 5.0, sheds: 'cinder',  every: 1.6 },
  4: { type: 'lodestone', name: 'The Plumb',     hp: 11, scale: 2.1, speed: 5.0, sheds: 'slip',    every: 1.8 },
};
