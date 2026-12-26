// Millrace. Produced by Jack Orville Rose Jr. Which sky hangs over which season.
import { tex } from './gfx.js'; import { Sky } from './sky.js';
export const SKIES = { spring: ['kloofendal_48d_partly_cloudy', { gain: 1.5, haze: [.72, .84, .95], rot: .1 }], summer: ['table_mountain_2', { gain: 1.4, haze: [.70, .82, .95] }], autumn: ['evening_road_01', { gain: 1.25, haze: [1.0, .82, .60], tint: [1.12, 1, .86] }], winter: ['belfast_sunset', { gain: .9, haze: [.55, .56, .66] }], dawn: ['qwantani_dusk_2', { gain: 1.3, haze: [1.0, .70, .58] }] };
export async function makeSky(k) { const [f, o] = SKIES[k]; return new Sky(await tex('sky/' + f + '.webp', { an: 4 }), o); }
