// Sunless Atlas. Produced by Jack Orville Rose Jr. Every number that changes how it plays.
export const T = {
  dt: 1 / 120,
  run: 7, acc: 74, stop: 82, airAcc: 46, airStop: 20, airKeep: 7, crawl: 2.7,
  jumpH: 3.2, jumpT: 0.36, fallMul: 1.28, maxFall: 17.5, cut: 0.42, coyote: 0.1, buffer: 0.12,
  hw: 0.3, h: 1.3, hDuck: 0.8,
  stomp: 11.5, stompHigh: 17.4, milk: 18.2, milkHigh: 23.6,
  ring: { reach: 2.15, min: 1.25, max: 1.95, g: 30, push: 7.5, amp: 1.25, up: 12.6, boost: 1.06, cool: 0.4 },
  seed: { reach: 1.0, up: 2.7, side: 4.3, hop: 13, back: 2.6, life: 11 },
  swim: { x: 5, y: 4.6, acc: 26, sink: -0.35, kick: 7.4, wait: 0.24, out: 16.6 },
  sand: { fall: -13, slow: 0.55 },
  quick: { x: 2.6, sink: -0.95, hop: 11.5 },
  echo: 5.5, reel: 0.75, safe: 1.3,
};
T.g = 2 * T.jumpH / T.jumpT ** 2; T.v0 = T.g * T.jumpT;
export const SCORE = { cell: 10, glint: 5, critter: 25, fossil: 200, wish: 300, chart: 500, boss: 1000 };
export const LEVELS = { easy: { lose: 50, foe: 0.8, warn: 1.35, chase: 0.86, loops: 1 }, normal: { lose: 100, foe: 1, warn: 1, chase: 1, loops: 0 }, hard: { lose: 200, foe: 1.18, warn: 0.8, chase: 1.08, loops: 0 }, brutal: { lose: 400, foe: 1.3, warn: 0.62, chase: 1.14, loops: 0, mean: true } };
export const PLACES = [
  { id: 'sink', name: 'Sinkhole', top: 0, rows: 90 }, { id: 'gyp', name: 'Gypsum Hall', top: 90, rows: 90 }, { id: 'lake', name: 'Underground Lake', top: 180, rows: 108 },
  { id: 'bat', name: 'Bat Cathedral', top: 288, rows: 90 }, { id: 'spring', name: 'Desert Spring', top: 378, rows: 108 }, { id: 'milk', name: 'Moonmilk Deep', top: 486, rows: 54 }];
export const COLS = 128, ROWS = 540;