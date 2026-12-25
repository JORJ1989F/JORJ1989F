// Ironbeam Rescue - Produced by Jack Orville Rose Jr
// Every number that changes how the game feels lives here.
export const DT = 1 / 120;
export const T = {
  run: 7, accel: 90, brake: 70, airAccel: 62, airBrake: 34,
  jumpH: 3.2, jumpT: 0.36, coyote: 0.09, buffer: 0.12, cut: 0.42, maxFall: 21,
  halfW: 0.34, tall: 1.68, duckTall: 0.95, stepUp: 0.36, ledgeHelp: 0.28,
  climbUp: 4.8, climbDown: 6.2, ladderReach: 0.5, ladderHop: 14, stomp: 13.5, stompHigh: 18.5,
  respawn: 0.6, safe: 1.3, glideFall: -3.2, lifeRivets: 100, startLives: 5,
};
T.g = (2 * T.jumpH) / (T.jumpT * T.jumpT);
T.v0 = (2 * T.jumpH) / T.jumpT;
export const DIFF = {
  easy:   { name: 'Easy',   spd: 0.8,  tell: 1.35, gap: 1.3,  hats: 1, lives: 9, bossHp: -1, brutal: 0 },
  normal: { name: 'Normal', spd: 1,    tell: 1,    gap: 1,    hats: 1, lives: 5, bossHp: 0,  brutal: 0 },
  hard:   { name: 'Hard',   spd: 1.15, tell: 0.8,  gap: 0.88, hats: 0, lives: 4, bossHp: 0,  brutal: 0 },
  brutal: { name: 'Brutal', spd: 1.15, tell: 0.75, gap: 0.88, hats: 0, lives: 3, bossHp: 0,  brutal: 1 },
};
export const SHIFTS = [
  { name: 'Day Shift', spd: 1, gap: 1 }, { name: 'Night Shift', spd: 1.12, gap: 0.92 }, { name: 'Storm Shift', spd: 1.24, gap: 0.85 },
];
export const SCORE = { rivet: 10, stomp: 100, hop: 50, joint: 200, secret: 1000, favour: 1500, boss: 5000, bonus: 100 };
