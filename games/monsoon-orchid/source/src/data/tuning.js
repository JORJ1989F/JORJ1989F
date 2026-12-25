// Monsoon Orchid. Produced by Jack Orville Rose Jr
// Every number that changes how the game feels lives here.
export const SCREEN = 18;          // one screen, metres
export const T = {
  run: 7, runUp: 0.08, stop: 0.1, airTurn: 0.14, airDrag: 0.45, duckSpeed: 2.6, slide: 0.55,
  jumpH: 3.2, jumpT: 0.36, fallG: 52, maxFall: 21, cut: 2.7,
  coyote: 0.09, buffer: 0.12, grabBuffer: 0.16, grabReach: 0.85,
  w: 0.6, h: 1.7, duckH: 0.95, step: 0.35, lip: 0.45, nudge: 0.24,
  vineG: 24, vineDamp: 0.18, vinePump: 3.4, vineClimb: 2.6, rootClimb: 5.2, vineJump: 13.2, vineJumpX: 1.6,
  spring: 25.5, stomp: 13.5, stompHold: 17.5, inv: 1.3, respawn: 0.42,
  camDist: 14, camFar: 20.5, camUp: 2, camLead: 2, fov: 35,
  floorUnder: -9, roofUnder: -3.6, pitDeep: -14, fluid: -1.25,
  dewPerLife: 100, maxTicks: 6
};
T.g = 2 * T.jumpH / (T.jumpT * T.jumpT); T.v0 = 2 * T.jumpH / T.jumpT;
export const JUMP = T.run * (T.jumpT + Math.sqrt(2 * T.jumpH / T.fallG)); // longest flat jump
export const DIFF = {
  easy:   { ticks: 5, gauge: 1.45, check: 2, tell: 1.5, speed: 0.85, coyote: 0.14, ai: 0 },
  normal: { ticks: 3, gauge: 1.0,  check: 3, tell: 1.0, speed: 1.0,  coyote: 0.09, ai: 0 },
  hard:   { ticks: 3, gauge: 0.8,  check: 5, tell: 0.75, speed: 1.12, coyote: 0.08, ai: 1 },
  brutal: { ticks: 1, gauge: 0.7,  check: 5, tell: 0.6, speed: 1.2, coyote: 0.07, ai: 2 }
};
export const POINTS = { dew: 10, orchid: 1000, secret: 500, foe: 100, boss: 5000, clear: 500, second: 10 };
