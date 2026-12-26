// Goose Gate. Produced by Jack Orville Rose Jr. Light, air and weather for each place. az and el: where the sun stands. low: ground mist.
export const LOOKS = {
  farm: { file: 'gold', sun: [15, 10.2, 5.6], el: 21, az: -2.45, sky: .62, fog: .010, fogc: [1.15, .98, .78], exp: .66, lift: [.98, .99, 1.05], gain: [1.08, 1.0, .90], sat: 1.12, bloom: .8, cloud: .0, wet: .30, low: .75, lamps: 0, beams: .25, weather: 'dust', amount: .5, ground: [.30, .26, .15] },
  ring: { file: 'storm', sun: [3.0, 3.1, 3.2], el: 52, az: -2.2, sky: .92, fog: .010, tint: [.92, 1.0, 1.05], exp: .92, lift: [.96, 1.0, 1.04], gain: [.98, 1.01, 1.01], sat: 1.04, bloom: .5, cloud: 0, wet: 1, rain: 1, low: .30, lamps: .4, beams: .55, weather: 'rain', amount: 1, ground: [.16, .18, .14] },
  toll: { file: 'dusk', sun: [5.2, 2.7, 1.9], el: 13, az: -2.5, sky: .30, fog: .012, tint: [.86, .84, 1.08], exp: 1.12, lift: [.93, .95, 1.12], gain: [1.08, .98, .93], sat: 1.12, bloom: 1.1, cloud: 0, wet: .95, low: .22, lamps: 1, beams: 1, ground: [.12, .12, .14], lampC: [1.0, .72, .38] },
  night: { file: 'night', sun: [.62, .85, 1.45], el: 42, az: -2.3, sky: .034, fog: .012, tint: [.66, .84, 1.22], exp: 2.15, lift: [.92, .97, 1.12], gain: [1.02, 1.0, 1.0], sat: 1.08, bloom: 1.25, cloud: 0, wet: .55, snow: 1, low: .16, lamps: 1, beams: 1.35, weather: 'snow', amount: .8, ground: [.5, .55, .65], lampC: [1.0, .68, .34] },
  market: { file: 'breezy', sun: [17, 14.2, 10.2], el: 34, az: -2.45, sky: .60, fog: .0045, exp: .58, lift: [.98, 1.0, 1.04], gain: [1.03, 1.01, .97], sat: 1.14, bloom: .55, cloud: .0, wet: .38, low: .10, lamps: 0, beams: .12, ground: [.34, .30, .24] }
};
export const QUALITY = {
  laptop: { name: 'Laptop', maxH: 900, msaa: 0, shadow: 1024, ao: 0, ssr: 0, fur: 5, lod: 1, car: 1, tex: 512, aniso: 2, plants: .4, bits: .5, lights: 3 },
  medium: { name: '1080p', maxH: 1080, msaa: 2, shadow: 2048, ao: 1, ssr: 0, fur: 8, lod: 0, car: 1, tex: 1024, aniso: 4, plants: .8, bits: 1, lights: 6 },
  high: { name: '1440p', maxH: 1440, msaa: 4, shadow: 3072, ao: 1, ssr: 1, fur: 12, lod: 0, car: 0, tex: 1024, aniso: 8, plants: 1, bits: 1, lights: 8 },
  ultra: { name: '4K', maxH: 2160, msaa: 4, shadow: 4096, ao: 1, ssr: 1, fur: 16, lod: 0, car: 0, tex: 1024, aniso: 16, plants: 1.3, bits: 1, lights: 8 }
};
export const PAINT = {
  quad: ['#c23b2c', '#3f7f4a', '#d8a11f', '#3f6fa3'], tractor: ['#2f7a3d', '#c2382a', '#2f63a0', '#e0a41f'], wagon: ['#2f7a3d', '#c2382a', '#3b6b9a'], float: ['#e9e2cc', '#9fc3cf', '#f0c9a0'], hatch: ['#c8402f', '#3f7f86', '#e6d9b0', '#557a4c', '#d98b2b', '#3a4f77'], van: ['#7fa9a0', '#d8a24a', '#b85a48', '#8aa7c0'], bus: ['#b23327', '#2f6a5c', '#d59a2c'],
  taxi: ['#ffc21f', '#ffc21f', '#24262a'], camper: ['#5e9ba3', '#df7b52', '#8aa35c', '#c9a14a'], scooter: ['#7fc0b4', '#e0523d', '#f2e7cc', '#e9b32c'], lorry: ['#1f4f7a', '#a72c22', '#2d6a4a', '#d8841f'], gritter: ['#f0a91a', '#ea8a1a'], coupe: ['#b01e24', '#1f4b8a', '#e8e6df', '#3b3f45', '#e0811f'],
  forklift: ['#f0a21a', '#d64a2a', '#3f8a78'], veg: ['#4f8a5a', '#cf6a34', '#4a78a0'], tug: ['#c9402e', '#2f7d7a', '#e0a02a'], cart: ['#c23b2c', '#3f7f86', '#e0a63a', '#6a8f3f'], harvester: ['#3a8a46'], house: ['#c0392b'], plough: ['#e8791f'], goose: ['#c23b2c'], rowboat: ['#c23b2c', '#3f7f86', '#f0e6cc'], roof: ['#7fa9a0', '#c2583f', '#d9b04a']
};
