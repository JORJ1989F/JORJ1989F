// Volcano Ring 1974. Produced by Jack Orville Rose Jr. Numbers for the feel. Mods can change any of these.
export const TUNE = {
  hz: 120, wheelbase: 2.52, track: 1.52, cgh: .30, rideH: .32, radF: .30, radR: .34,
  spring: 62000, damp: 4300, arb: 9000, maxSteer: .44, steerKeep: .4, // 60% less lock at top speed
  slipPeak: .115, slideKeep: .84, relax: .06, yawDamp: 520, throttleT: .1, brakeT: .08, brakeBias: .60,
  engineBrake: 900, roll: 95, wallBounce: .22, wallRub: .10, wallLoss: 1.15, wallDrag: 34, slip: .30, driftBoost: 1.10, driftBoostT: 1.4, driftMin: .12, wetGrip: .80,
  gears: [.27, .41, .56, .72, .88, 1.03], top: 84
};
export const DIFF = { // how the rivals drive. None of them ever gets extra power or grip.
  easy:   { pace: .68, spread: .03, courage: .74, mistakes: 1.8, defend: .2, team: 0, name: 'Easy',   txt: 'Rivals brake early and leave room.' },
  normal: { pace: .80, spread: .028, courage: .86, mistakes: 1.0, defend: .5, team: 0, name: 'Normal', txt: 'A fair fight. Small mistakes cost a place.' },
  hard:   { pace: .91, spread: .02, courage: .95, mistakes: .55, defend: .8, team: 0, name: 'Hard',   txt: 'They brake as late as you do and close the door.' },
  brutal: { pace: 1.0, spread: .012, courage: 1.0, mistakes: .3, defend: 1.0, team: 1, name: 'Brutal', txt: 'Teams work together. One holds you up while the other gets away.' }
};
