// Volcano Ring 1974. Produced by Jack Orville Rose Jr. Light, air and colour for every sky. sun: strength and tint, el: height in degrees, fog: how thick, grade: shadows / highlights tint.
export const LOOKS = {
  morning: { sun: [10.5, 9.4, 7.6], el: 34, sky: 1.0, fog: .00022, fogH: 260, exp: .62, lift: [1.00, 1.00, 1.03], gain: [1.05, 1.01, .96], sat: 1.10, bloom: .5, cloud: .35, haze: .25 },
  noon:    { sun: [12, 10.9, 9.2], el: 50, sky: .95, fog: .00018, fogH: 260, exp: .58, lift: [1, 1, 1.02], gain: [1.04, 1.01, .97], sat: 1.12, bloom: .45, cloud: .4, haze: .5 },
  gold:    { sun: [14, 9.6, 5.4], el: 17, sky: .85, fog: .00034, fogH: 240, exp: .66, lift: [.98, .99, 1.06], gain: [1.09, 1.0, .90], sat: 1.08, bloom: .8, cloud: .2, haze: .3 },
  red:     { sun: [15, 6.6, 3.0], el: 9, sky: .62, fog: .00060, fogH: 200, exp: .78, lift: [1.0, .97, 1.03], gain: [1.12, .97, .86], sat: 1.05, bloom: .95, cloud: .3, haze: .9, tint: [1.02, .88, .78] },
  ember:   { sun: [12, 4.2, 1.7], el: 6, sky: .34, fog: .00075, fogH: 190, exp: 1.02, lift: [1.02, .95, 1.03], gain: [1.12, .95, .84], sat: 1.04, bloom: 1.1, cloud: .3, haze: 1, tint: [1.08, .74, .60], lamps: .7 },
  storm:   { sun: [1.6, 1.75, 1.9], el: 45, sky: .62, fog: .0016, fogH: 160, exp: .98, lift: [.96, 1.0, 1.04], gain: [.97, 1.01, 1.0], sat: .92, bloom: .5, cloud: .1, haze: 0, tint: [.92, 1.0, 1.02], lamps: .5 },
  dusty:   { sun: [11, 7.7, 4.4], el: 21, sky: .72, fog: .0024, fogH: 90, exp: .72, lift: [1.02, .99, .96], gain: [1.08, 1.0, .88], sat: .98, bloom: .8, cloud: .2, haze: .8, tint: [1.12, .96, .78], fogc: [1.05, .80, .54] },
  breezy:  { sun: [12, 10.6, 8.2], el: 26, sky: .95, fog: .00036, fogH: 150, exp: .60, lift: [.98, 1.0, 1.05], gain: [1.03, 1.01, .98], sat: 1.12, bloom: .55, cloud: .6, haze: 0 },
  night:   { sun: [.42, .52, .78], el: 38, sky: .030, fog: .0008, fogH: 130, exp: 2.5, lift: [.93, .98, 1.12], gain: [1.03, 1.0, .97], sat: 1.05, bloom: 1.35, cloud: .1, haze: 0, tint: [.62, .82, 1.25], lamps: 1, stars: 1 },
  squall:  { sun: [4.6, 4.0, 3.4], el: 14, sky: .66, fog: .0011, fogH: 120, exp: .90, lift: [.95, 1.0, 1.05], gain: [1.03, 1.0, .95], sat: .98, bloom: .6, cloud: .5, haze: 0, tint: [.92, .99, 1.02], lamps: .35 },
  alpine:  { sun: [13, 12, 10.4], el: 24, sky: .86, fog: .00042, fogH: 900, exp: .50, lift: [.96, .99, 1.07], gain: [1.02, 1.01, 1.0], sat: 1.04, bloom: .5, cloud: .3, haze: 0 },
  ash:     { sun: [4.6, 3.9, 2.9], el: 30, sky: .52, fog: .0012, fogH: 900, exp: .96, lift: [1.0, .99, .98], gain: [1.06, 1.01, .92], sat: 1.12, bloom: .65, cloud: 0, haze: .7, tint: [1.0, .95, .86], lamps: .45 },
  dusk:    { sun: [10, 4.6, 2.3], el: 7, sky: .36, fog: .00055, fogH: 900, exp: 1.0, lift: [.93, .95, 1.12], gain: [1.10, .98, .90], sat: 1.10, bloom: 1.0, cloud: .2, haze: .3, tint: [.92, .90, .98], lamps: .8, to: 'night' },
  finale:  { sun: [10, 4.0, 1.7], el: 6, sky: .22, fog: .00095, fogH: 900, exp: 1.25, lift: [1.02, .93, 1.02], gain: [1.14, .95, .82], sat: 1.06, bloom: 1.25, cloud: .1, haze: 1, tint: [1.02, .74, .66], lamps: 1 },
  garage:  { sun: [6, 4.9, 3.6], el: 24, sky: .28, fog: .0, fogH: 100, exp: 1.02, lift: [.98, .98, 1.04], gain: [1.08, 1.0, .92], sat: 1.06, bloom: .8, cloud: 0, haze: 0 }
};
export const SKYFILE = { garage: 'gold' };
