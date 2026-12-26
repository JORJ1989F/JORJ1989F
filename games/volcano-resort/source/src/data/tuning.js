// Volcano Resort. Produced by Jack Orville Rose Jr
// Every number that sets how the game feels.
export const T = {
  dt: 1 / 120, walk: 1.8, run: 5.5, accel: 60, stop: 46, air: 26, turn: 9.4, // stops from a full run in about 0.12 s
  jump: 9.8, rise: 24, fall: 30, cut: 0.42, maxFall: 24, coyote: 0.1, buffer: 0.12, r: 0.36, h: 1.15, low: 0.75, tiny: 0.5, step: 0.32,
  spin: { v: 8.2, t: 0.38, cool: 0.22 }, roll: { v: 10.2, t: 3 }, flap: 8.4, glide: 2.1, glideT: 4, stomp: 25, wall: { v: 9.4, push: 5.4, slide: 2.4 }, swim: 5.2, hook: 11,
  hearts: { easy: 5, normal: 3, hard: 3, brutal: 2 }, hurtT: 1.4, safeT: 0.35, guavasPerHeart: 100, shotV: 22, shotCool: 0.28, play: { r: 6, stun: 2.6, cool: 6 },
  cam: { d: 4.9, up: 1.75, fov: 55, back: 2 },
  gap: { max: 4.0, easy: 0.6, normal: 0.8, hard: 0.95 },
  open: 0.6, // a world opens at 60% of the tags of the one before
};
export const DIFF = { // what each difficulty changes: speed, warnings and choices, not only hearts
  easy: { speed: 0.85, tell: 1.3, shoot: 1.4, double: 0, name: 'Easy' }, normal: { speed: 1, tell: 1, shoot: 1, double: 0, name: 'Normal' },
  hard: { speed: 1.15, tell: 0.8, shoot: 0.75, double: 0.35, name: 'Hard' }, brutal: { speed: 1.25, tell: 0.62, shoot: 0.6, double: 1, name: 'Brutal' } };
export const HEROES = [
  { id: 'rolo', name: 'Rolo', kind: 'pangolin', color: '#e5533a', skill: 'Hold attack to roll. Smashes cracked walls.', inst: 'marimba' },
  { id: 'pico', name: 'Pico', kind: 'toucan', color: '#f6c634', skill: 'Jump again in the air, then hold to glide.', inst: 'panpipe' },
  { id: 'tembo', name: 'Tembo', kind: 'elephant', color: '#57b56a', skill: 'Crouch in the air to stomp.', inst: 'tuba' },
  { id: 'kit', name: 'Kit', kind: 'meerkat', color: '#f0913a', skill: 'Jump off walls. Crouch to fit in burrows.', inst: 'ukulele' },
  { id: 'wade', name: 'Wade', kind: 'otter', color: '#3f9fe0', skill: 'Swims in anything. Attack near a hook to swing.', inst: 'steelpan' }];
export const AMMO = [{ id: 'seed', name: 'Guava seed', color: '#ff8a4a' }, { id: 'splash', name: 'Splash', color: '#58c4f0' }, { id: 'spark', name: 'Spark', color: '#ffd84a' }];
