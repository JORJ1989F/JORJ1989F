// Lock and Barrel. Produced by Jack Orville Rose Jr. Every number that changes how the game feels.
export const T = {
  run: 7, accel: 78, stop: 70, airAccel: 58, jumpH: 3.2, jumpT: 0.36, fallMul: 1.18, cutMul: 2.6, maxFall: 21,
  coyote: 0.09, buffer: 0.12, w: 0.7, h: 1.3, duckH: 0.75, corner: 0.3, stepUp: 0.32,
  tier: 2.8, bumpR: 1.3, bootsR: 2.9, popPest: 9, popRival: 13, kick: 15, kickT: 1.5, barrel: 12,
  inv: 1.6, hurtX: 6, hurtY: 9, bounce: 11, bounceHold: 16.5, power: 14, lever: 3, tell: 0.45, buttonsPerHeart: 100, respawn: 0.55,
};
export const DIFF = {
  easy: { name: 'Easy', hearts: 5, speed: 0.82, flip: 8, tell: 1.35, extra: 0, surge: 0.88 },
  normal: { name: 'Normal', hearts: 3, speed: 1, flip: 6, tell: 1, extra: 0, surge: 1 },
  hard: { name: 'Hard', hearts: 2, speed: 1.18, flip: 4.6, tell: 0.85, extra: 1, surge: 1.06 },
  brutal: { name: 'Brutal', hearts: 2, speed: 1.18, flip: 4, tell: 0.8, extra: 1, surge: 1.08, smart: 1 },
};
// w,h size. v speed. up = how many bumps to flip. Flags: spike (never land on it), fly, hop, throw, zap, roll, ice, thief, drop (walks off ledges)
export const PEST = {
  P: { n: 'Pinch', w: 1.0, h: 0.75, v: 2.1, up: 1 },
  H: { n: 'Hoppet', w: 0.8, h: 0.85, v: 2.2, up: 1, hop: 1 },
  E: { n: 'Slick', w: 1.5, h: 0.55, v: 4.3, up: 1, drop: 1 },
  S: { n: 'Bucket', w: 1.05, h: 1.0, v: 1.8, up: 2 },
  Z: { n: 'Fizz', w: 1.5, h: 0.6, v: 2.6, up: 1, zap: 1 },
  F: { n: 'Bloat', w: 0.95, h: 0.9, v: 1.7, up: 1, fly: 1 },
  T: { n: 'Spitlip', w: 1.1, h: 0.8, v: 0, up: 1, throw: 1 },
  I: { n: 'Rime', w: 1.1, h: 0.85, v: 1.9, up: 1, ice: 1 },
  R: { n: 'Cooper', w: 1.1, h: 1.0, v: 1.6, up: 1, roll: 1 },
  U: { n: 'Prickle', w: 0.95, h: 0.9, v: 3.1, up: 1, spike: 1 },
  L: { n: 'Lure', w: 1.1, h: 0.9, v: 2.0, up: 1, fly: 1, lamp: 1 },
  N: { n: 'Nabber', w: 1.0, h: 0.8, v: 3.4, up: 1, thief: 1 },
};
export const BPM = [104, 116, 96, 124, 112, 132], SURGE_BPM = 144;
