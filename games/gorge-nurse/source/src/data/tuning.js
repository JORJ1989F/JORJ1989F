// Gorge Nurse. Produced by Jack Orville Rose Jr
// Every number that decides how the game feels. Metres and seconds.
const H = 3.2, UP = 0.36;
export const T = {
  dt: 1 / 120, w: 0.32, h: 1.4, hd: 0.72, step: 0.4,
  run: 7, acc: 72, stop: 74, air: 40, over: 4, duck: 2.6,
  jumpV: 2 * H / UP, g: 2 * H / (UP * UP), fall: 1.16, cut: 2.5, term: 21, coyote: 0.09, buffer: 0.12,
  slide: 13, slideG: 30, slideD: 6.5, bounce: 15.5, spring: 24,
  vineG: 25, pump: 6.8, vineMax: 1.25, vineDamp: 0.16, climb: 3.4, grab: 0.6, letgo: 0.32, leapY: 12.6, leapX: 1.12, hand: 1.3,
  zipV: 12.5, zipA: 17, zipMin: 5,
  swim: 5.4, swimA: 26, drag: 3.6, stroke: 6.2, strokeCd: 0.42, leapOut: 16.6, breath: 14, gasp: 2.4, float: 1.1,
  draft: 9.2, draftA: 95, soft: 0.62,
  knife: 0.2, knifeCd: 0.3, reach: 1.35, inv: 1.5, hp: 3, maxHp: 6, respawn: 0.72,
  planks: 40, fov: 35, camD: 14.6, camY: 2.1, lead: 2.1 };
// jump lengths used when measuring gaps
export const LONG = T.run * (UP + Math.sqrt(2 * H / (T.g * T.fall)));
// what each difficulty changes: supplies, warnings, pace and enemy choices. Never only health.
export const DIFF = {
  easy: { name: 'Easy', time: 1.7, hp: 5, rate: 0.85, tell: 1.4, foe: 0.8, air: 1.5, say: 'More hearts, more planks, longer warnings.' },
  normal: { name: 'Normal', time: 1.15, hp: 4, rate: 1, tell: 1, foe: 1, air: 1, say: 'The way it was tuned.' },
  hard: { name: 'Hard', time: 0.85, hp: 3, rate: 1.1, tell: 0.85, foe: 1.18, air: 0.85, say: 'Quicker hazards and shorter warnings.' },
  brutal: { name: 'Brutal', time: 0.75, hp: 2, rate: 1.18, tell: 0.75, foe: 1.25, air: 0.75, smart: true, say: 'Enemies think differently. They hunt, lead and trick you.' } };
