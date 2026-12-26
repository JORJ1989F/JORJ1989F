// Game one: The Sleeping Sun. Each map starts at night and turns to morning as the sun-lamps open.
import { noise, fbm, ridged, worley, smooth, lerp, clamp, TAU, N, E, W, rise, wob, terr, village, lampRow, fenceRow, crates, hopsUp } from './kit.js';

const nightSky = { zen: '#0b1440', hor: '#3a4a92', gnd: '#141a38', sun: '#9fb4ff', sunI: 1.25, el: .72, az: 2.3, fog: .0040, stars: 1, cloud: .45, hemi: .85, expo: 1.2 };
const dawnSky = { zen: '#2467c8', hor: '#f6cfa6', gnd: '#6d7a58', sun: '#ffd9a0', sunI: 4.4, el: .46, az: 2.3, fog: .00125, stars: 0, cloud: .46, hemi: 1.15, expo: 1.0 };

export const harbour = {
  id: 'harbour', game: 0, name: 'Nightcap Harbour', line: 'A fishing town that forgot how to wake up', seed: 11, water: [0, 0], shore: 1.2, music: 0,
  start: { x: -6, z: 150, yaw: N },
  height(x, z) {
    const a = Math.atan2(z, x), r = Math.hypot(x, z) + noise(Math.cos(a) * 2.2, Math.sin(a) * 2.2, 5) * 26 + fbm(x * .03, z * .03, 3, 8) * 9;
    let h = lerp(5.5, -14, smooth(138, 186, r)) + fbm(x * .018, z * .018, 4, 1) * 4.5;
    h = lerp(h, -7, 1 - smooth(34, 62, Math.hypot((x - 84) * .8, z - 18) + noise(x * .05, z * .05, 3) * 8)); // the bay
    h = lerp(h, -8, (1 - smooth(16, 34, Math.abs(z - 22) + noise(x * .04, 3) * 5)) * smooth(90, 120, x));
    h += rise(x, z, -92, -30, 14, 58, 30) * (1 + fbm(x * .05, z * .05, 3, 2) * .35);
    h += rise(x, z, 112, -92, 24, 13, 15);
    h += rise(x, z, 84, 20, 6, 9, 11);
    h += smooth(.35, .8, noise(x * .021, z * .021, 77)) * 7 * smooth(120, 60, r) * smooth(60, 90, Math.hypot(x - 25, z - 78));
    return h;
  },
  pads: [{ x: 22, z: 78, r: 17, soft: 9, bare: 1 }, { x: 112, z: -92, r: 15, bare: .5 }, { x: -92, z: -30, r: 11, bare: .4 }, { x: 84, z: 20, r: 5, soft: 4, y: 3.2 }, { x: -40, z: -138, r: 13, bare: .8, y: 2.8 }, { x: -6, z: 150, r: 7, bare: .7 }],
  paths: [
    { pts: [[-6, 150], [-14, 122], [8, 100], [22, 78]], w: 3.4 },
    { pts: [[22, 78], [-12, 62], [-44, 44], [-62, 12], [-108, 6], [-118, -28], [-92, -30]], w: 2.8 },
    { pts: [[22, 78], [20, 40], [22, 0], [36, -40], [70, -66], [96, -84], [112, -92]], w: 3 },
    { pts: [[36, -40], [6, -72], [-22, -108], [-40, -138]], w: 3 },
    { pts: [[-92, -30], [-74, -66], [-46, -84], [-22, -108]], w: 2.4 }],
  look: {
    asleep: nightSky, awake: dawnSky, tex: ['turf', 'litter', 'strata', 'sand', 'cobble'], tint: ['#6f9a45', '#77704a', '#a09a94', '#e2cfa2', '#b5a692'],
    grass: { a: '#4f7d2c', b: '#a6c553', h: .62, n: 1 }, flowers: ['#ffffff', '#ffd34d', '#f2799a', '#8fb4ff'], water: ['#3fb0b2', '#0f3f63'], leaf: { oak: '#5e9a3c', birch: '#a7b944' }
  },
  build(b) {
    const { f } = b;
    village(b, 22, 78, 11, 25, { a: .3, w: 6.6 }); lampRow(b, 0, 6); lampRow(b, 1, 9); lampRow(b, 2, 9); lampRow(b, 3, 6);
    b.goal(22, 78, { name: 'Market lamp' });
    b.prop('stall', 11, 82, { yaw: E, cloth: '#d8574a' }); b.prop('stall', 31, 88, { yaw: N * .8, cloth: '#e7b04a' }); b.prop('stall', 14, 68, { yaw: .6, cloth: '#4d8fae' });
    // harbour front
    b.prop('pier', 44, 34, { yaw: E, y: 1.5, len: 27, w: 4 }); b.prop('pier', 40, 6, { yaw: E, y: 1.5, len: 22, w: 3 }); b.prop('pier', 60, 34, { yaw: N, y: 1.5, len: 12, w: 2.6 });
    for (const [x, z, a] of [[58, 42, .3], [70, 41, -.2], [54, 0, 1.2], [64, 12, 2.4], [102, 44, .9]]) b.prop('boat', x, z, { y: .15, yaw: a, s: b.R.range(1, 1.5), hull: b.R.pick(['#c4503f', '#3f7fa6', '#e0a23f', '#5f8f63']) });
    hopsUp(b, [[74, 32, 2.2, 1.3, 1.3]], { style: 'wood' }); b.goal(84, 20, { name: 'Bay islet lamp' }); b.prop('oak', 87.500, 23, { s: .8 });
    b.prop('block', 70, 6, { y: 1.6, hx: 1.8, hz: 1.8, style: 'wood', move: { dx: 6, dz: 5, w: .5 } });
    // lighthouse headland
    b.prop('tower', 121, -99, { r: 3.6, h: 21, style: 'lighthouse', stairs: 1, rim: 1.3 }); b.goal(110, -89, { task: 'echo', name: 'Headland lamp', time: 26, pips: [[98, -98], [116, -80], [104, -106]] });
    b.ring(121, -99, f.y(121, -99) + 22.2, 4.1, 8); b.patch(121, -103.6, f.y(121, -99) + 22.6); b.prop('house', 104, -76, { yaw: 2.4, w: 6, d: 5, clear: 5 });
    // sleeper's hill
    b.goal(-92, -30, { task: 'guard', name: 'Hilltop lamp' }); for (const [x, z] of [[-86, -22], [-99, -24], [-88, -39]]) b.foe('hop', x, z, { guard: 2 + 1 });
    b.prop('mill', -78, -14, { r: 2.8, h: 10, yaw: .8 }); b.lift(-104, -44, 26); b.ring(-104, -44, f.y(-104, -44) + 15, 2.2, 6);
    hopsUp(b, [[-118, -60, f.y(-104, -44) + 12, 2, 2], [-126, -72, f.y(-104, -44) + 9, 2, 2], [-130, -86, f.y(-104, -44) + 7.5, 2.4, 2.4]], { style: 'moss' }); b.patch(-130, -86, f.y(-104, -44) + 9);
    // north beach and the wind gate
    b.exit(-40, -141, { yaw: 0 }); for (const s of [-1, 1]) b.prop('pillar', -40 + s * 8, -130, { h: 5 });
    for (const [x, z] of [[-10, 116], [-50, 40], [30, -26], [0, -76], [60, -58], [-30, -112]]) b.foe('hop', x, z);
    b.foe('float', 4, -58); b.foe('float', -66, -70); b.foe('armor', 52, -52); b.foe('armor', -22, -92);
    b.trail(0, .12, .8, 9); b.trail(1, .1, .85, 14); b.trail(2, .15, .9, 14); b.trail(3, .1, .8, 9); b.trail(4, .2, .8, 6);
    b.arc(96, 14, -80, 72, 4, 10, 6, 2); b.line(48, 34, 68, 34, 5);
    crates(b, [[33, 70], [34.500, 71.500], [50, 35.500, 1.5], [16, 92], [-70, 14], [100, -100], [-34, -128]]); b.prop('chest', 40, 100, { yaw: 2 }); b.patch(-132, 40);
    b.folk('tuck', 14, 90, { yaw: 2.6, say: ['Shh. The whole harbour is asleep, sun and all.', 'Ring your tail-chime beside a sun-lamp and it will open. Four of them should be enough to wake the morning.'] });
    b.folk('nettie', -84, -8, { yaw: 1.5, say: ['Those sleepers have curled up round the hilltop lamp.', 'Chime or tumble them away and the lamp will listen to you.'] });
    b.folk('oda', 98, -82, { yaw: 2, say: ['Three echo stones guard this lamp.', 'Chime all three before they go quiet again.'] });
    fenceRow(b, -30, 66, -52, 52); fenceRow(b, 34, 26, 32, -8); fenceRow(b, 2, 118, 18, 100);
    b.scatter('oak', 46, { gap: 7, min: 3 }); b.scatter('birch', 34, { gap: 5, min: 2.5 }); b.scatter('boulder', 60, { gap: 5, slope: .5, cover: .5, min: -2, s: [.5, 1.8] }); b.scatter('crag', 12, { gap: 14, slope: .9, steep: .22, cover: .5, min: 0, s: [.6, 1.1] }); b.scatter('bush', 90, { gap: 3, s: [.7, 1.5] }); b.scatter('fern', 160, { gap: 1.6 }); b.scatter('shroom', 40, { gap: 5 });
  }
};

export const blossom = {
  id: 'blossom', game: 0, name: 'Thousand Blossom Steps', line: 'Terraces of cherry trees, all dreaming at once', seed: 23, water: [0, 0], shore: 1.4, music: 1,
  start: { x: 0, z: 156, yaw: N },
  height(x, z) {
    const r = Math.hypot(x * 1.05, z) + fbm(x * .02, z * .02, 3, 4) * 26, up = smooth(150, -120, z + Math.sin(x * .025) * 22);
    let h = up * 46 + fbm(x * .02, z * .02, 3, 9) * 6;
    h = terr(h + 1, 6.5, .72) + 2.2;
    return lerp(h, -14, smooth(150, 186, r));
  },
  streams: [{ pts: Array.from({ length: 15 }, (_, i) => { const z = -132 + i * 20; return [34 + Math.sin(z * .03) * 26, z]; }), w: 3.4, soft: 7, deep: 2.6 }],
  pads: [{ x: 0, z: 156, r: 7, bare: .7, y: 3 }, { x: -52, z: 92, r: 12, bare: .7 }, { x: 92, z: 48, r: 12, bare: .6 }, { x: -86, z: -4, r: 12, bare: .6 }, { x: 78, z: -72, r: 13, bare: .6 }, { x: -14, z: -118, r: 15, bare: .9 }],
  paths: [
    { pts: [[0, 156], [-10, 128], [-34, 108], [-52, 92]], w: 3.2 }, { pts: [[-52, 92], [-22, 70], [20, 74], [60, 64], [92, 48]], w: 3 }, { pts: [[-52, 92], [-84, 66], [-100, 30], [-86, -4]], w: 2.8 },
    { pts: [[92, 48], [112, 14], [100, -30], [78, -72]], w: 2.8 }, { pts: [[-86, -4], [-72, -48], [-46, -86], [-14, -118]], w: 3 }, { pts: [[78, -72], [44, -104], [-14, -118]], w: 3 }, { pts: [[-86, -4], [-40, 6], [0, 14], [50, 12], [92, 48]], w: 2.4 }],
  look: {
    asleep: { ...nightSky, zen: '#140f3c', hor: '#5a4590', sun: '#c3b4ff', az: -1.9 }, awake: { ...dawnSky, zen: '#3478d2', hor: '#f8c9bd', sun: '#ffdcb4', el: .56, az: -1.9 }, tex: ['turf', 'litter', 'strata', 'gravel', 'cobble'], tint: ['#7ba24e', '#a98a72', '#b3a396', '#cdbfa8', '#c0b1a4'],
    grass: { a: '#558334', b: '#b9cf6a', h: .5, n: .9 }, flowers: ['#ffd7e4', '#ff9fbe', '#ffffff', '#c9a2ff'], water: ['#59c3bd', '#174a70'], leaf: { blossom: '#f7a9c1', willow: '#98b955', birch: '#c9c35a' }
  },
  build(b) {
    const { f } = b;
    [0, 1, 2, 3, 4, 5, 6].forEach(i => lampRow(b, i, 6, 2.8, { style: 'paper' }));
    b.goal(-52, 92, { name: 'First step lamp' }); village(b, -52, 92, 7, 19, { style: 'tea', h: 3.3, roof: 2.6, w: 7 });
    b.goal(92, 48, { task: 'guard', name: 'Orchard lamp' }); for (const [x, z] of [[86, 56], [99, 54], [90, 38]]) b.foe('hop', x, z, { guard: 1 }); b.foe('armor', 100, 42, { guard: 1 });
    b.goal(-86, -4, { task: 'echo', name: 'Echo garden lamp', time: 24, pips: [[-98, 6], [-76, 8], [-92, -20]] });
    b.goal(78, -72, { name: 'Falls lamp' }); b.prop('tower', 92, -84, { r: 3.4, h: 15, style: 'pagoda', stairs: 1, rim: 1.4 }); b.ring(92, -84, f.y(92, -84) + 16.2, 3.8, 8); b.patch(92, -84, f.y(92, -84) + 16.500);
    // a red-railed bridge wherever a path crosses the stream
    for (const [x, z, x1, z1] of [[43, 69, 69, 60.5], [32, 13, 58, 12.5], [43, -104.5, 15, -112]]) { const y = f.y(x, z) + .12, y1 = f.y(x1, z1) + .12; b.prop('bridge', x, z, { x1, z1, y, y1, sag: -1.3, w: 3.2, style: 'red', clear: 3 }); b.arc(lerp(x, x1, .25), lerp(y, y1, .25) + 1.8, lerp(z, z1, .25), lerp(x, x1, .75), lerp(y, y1, .75) + 1.8, lerp(z, z1, .75), 4, .6); }
    // kite steps across the middle
    b.lift(-20, 34, 24); b.ring(-20, 34, f.y(-20, 34) + 12, 2.2, 6); const y0 = f.y(-20, 34) + 14;
    hopsUp(b, [[-2, 34, y0, 2, 2], [10, 26, y0 + 1.4, 1.7, 1.7], [22, 34, y0 + 2.8, 1.7, 1.7], [30, 46, y0 + 3.6, 2.4, 2.4]], { style: 'wood' }); b.patch(30, 46, y0 + 5.2);
    b.prop('cap', -110, 44); b.arc(-110, f.y(-110, 44) + 5, 44, -112, f.y(-110, 44) + 5, 30, 5, 3);
    b.prop('arch', -10, -100, { w: 7, h: 6.5, style: 'red', yaw: -.35 }); b.prop('arch', 0, 142, { w: 6.4, h: 6, style: 'red', yaw: .3 }); b.exit(-14, -121, { yaw: 0 });
    for (const [x, z] of [[-20, 112], [40, 68], [-92, 50], [106, -6], [-60, -62], [30, -108], [10, 14]]) b.foe('hop', x, z); b.foe('float', -40, 8); b.foe('float', 108, 24); b.foe('float', -36, -96); b.foe('armor', -78, -34); b.foe('armor', 60, -90);
    [[0, .1, .85, 7], [1, .12, .4, 6], [1, .66, .9, 5], [2, .15, .85, 9], [3, .15, .85, 9], [4, .15, .85, 9], [5, .15, .4, 4], [6, .15, .35, 4]].forEach(a => b.trail(...a));
    crates(b, [[-40, 98], [-62, 84], [100, 56], [-96, -12], [88, -62], [-24, -110], [0, -112]]); b.prop('chest', -120, 10, {}); b.patch(124, 60);
    b.folk('nettie', -44, 100, { yaw: 3.6, say: ['Every tree here blossoms the moment it sees daylight.', 'Climb the steps. Hold jump to spread your kite and float between them.'] });
    b.folk('fitch', 84, 40, { yaw: .6, say: ['Armoured beetles shrug off a chime.', 'Tumble straight into them instead.'] });
    b.folk('oda', 70, -64, { yaw: 2.2, say: ['The warm wind by the stream lifts anyone with a kite.', 'Glide into it and hold on.'] });
    b.scatter('blossom', 120, { gap: 5.5, s: [.8, 1.4] }); b.scatter('willow', 12, { gap: 12, max: 14 }); b.scatter('birch', 24, { gap: 6 }); b.scatter('boulder', 70, { gap: 4, slope: .6, cover: .4, s: [.5, 1.6] }); b.scatter('bush', 90, { gap: 3 }); b.scatter('fern', 120, { gap: 1.8 });
  }
};

export const ember = {
  id: 'ember', game: 0, name: 'Ember Hollow', line: 'Where the sun went to lie down', seed: 37, water: [0, 0], shore: 1.2, music: 2,
  start: { x: 0, z: 158, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z) + fbm(x * .022, z * .022, 3, 6) * 22;
    let h = 6 + fbm(x * .02, z * .02, 4, 2) * 5;
    const rim = Math.abs(r - 112); h += (1 - smooth(6, 30, rim)) * (18 + ridged(x * .03, z * .03, 3, 4) * 22); // crater wall
    h -= (1 - smooth(20, 74, r)) * 5;
    const [f1, f2, id] = worley(x * .085, z * .085, 3); const co = smooth(.1, .5, noise(x * .02, z * .02, 41)); h += co * (Math.floor(id * 5) * 1.5) * smooth(.02, .09, f2 - f1); // basalt columns
    return lerp(h, -14, smooth(146, 184, r));
  },
  pads: [{ x: 0, z: 158, r: 7, bare: .7, y: 3 }, { x: 0, z: 74, r: 10, bare: .6 }, { x: -76, z: 14, r: 11, bare: .6 }, { x: 78, z: 10, r: 11, bare: .6 }, { x: 0, z: -122, r: 11, bare: .6, y: 24 }, { x: 0, z: -34, r: 27, soft: 12, bare: .9, y: 3 }],
  paths: [{ pts: [[0, 158], [4, 134], [-6, 108], [0, 74]], w: 3.6, soft: 12 }, { pts: [[0, 74], [-34, 62], [-62, 42], [-76, 14]], w: 3 }, { pts: [[0, 74], [36, 62], [64, 40], [78, 10]], w: 3 }, { pts: [[-76, 14], [-86, -24], [-74, -66], [-42, -104], [0, -122]], w: 3, soft: 11 }, { pts: [[78, 10], [86, -30], [70, -70], [38, -108], [0, -122]], w: 3, soft: 11 }, { pts: [[0, 74], [0, 40], [0, -8]], w: 3.4 }],
  look: {
    asleep: { ...nightSky, zen: '#180e2c', hor: '#70384f', gnd: '#2a1420', sun: '#ffb48c', sunI: 1.3, fog: .0046, az: .7 }, awake: { ...dawnSky, zen: '#3273c4', hor: '#f6b982', sun: '#ffcf8e', sunI: 4.6, az: .7, el: .5 }, tex: ['turf', 'litter', 'basalt', 'gravel', 'cobble'], tint: ['#7d9450', '#8f6a4e', '#7b7078', '#8d8079', '#a08d80'],
    grass: { a: '#5c7434', b: '#d2b65a', h: .55, n: .75 }, flowers: ['#ff9a4d', '#ffd05c', '#ff6f61', '#fff0c9'], water: ['#3a97a0', '#122f4d'], leaf: { oak: '#d98a35', birch: '#e8b844' }, ember: 1
  },
  build(b) {
    const { f } = b;
    [0, 1, 2, 3, 4].forEach(i => lampRow(b, i, 7, 3)); b.goal(0, 74, { name: 'Crossroads lamp' });
    b.goal(-76, 14, { task: 'guard', name: 'Column lamp' }); for (const [x, z] of [[-70, 22], [-84, 20]]) b.foe('hop', x, z, { guard: 1 }); b.foe('armor', -78, 4, { guard: 1 });
    b.goal(78, 10, { task: 'echo', name: 'Echo vents lamp', time: 24, pips: [[90, 18], [68, 20], [86, -4]] });
    b.goal(0, -122, { name: 'Rim lamp' }); b.lift(-22, 96, 30, { v: 10 }); const y = f.y(-22, 96) + 18; b.ring(-22, 96, y - 3, 2.2, 6);
    hopsUp(b, [[-36, 90, y, 2, 2], [-48, 84, y + 1, 1.8, 1.8], [-60, 80, y + 2.4, 2.4, 2.4]], { style: 'basalt' }); b.patch(-60, 80, y + 4);
    b.lift(46, 24, 26); b.ring(46, 24, f.y(46, 24) + 14, 2.2, 6); b.lift(-44, 18, 22); b.arc(-44, f.y(-44, 18) + 16, 18, -14, 9, 4, 6, 1);
    b.prop('cap', 96, -30); b.prop('cap', -96, -30); b.arc(96, f.y(96, -30) + 6, -30, 104, f.y(104, -44) + 6, -44, 5, 3); b.arc(-96, f.y(-96, -30) + 6, -30, -104, f.y(-104, -44) + 6, -44, 5, 3);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + .22, x = Math.sin(a) * 29, z = -34 + Math.cos(a) * 29; if (Math.abs(x) > 5 || z < -34) b.prop('column', x, z, { h: b.R.range(3, 7), r: 1.7, clear: 2 }); }
    b.boss('yawn', 0, -34, { r: 3.3, arena: 25, face: N, moves: ['slam', 'spit', 'slam'] }); b.exit(0, -56, { yaw: 0 });
    for (const [x, z] of [[-4, 120], [-30, 62], [50, 52], [-88, -40], [84, -50], [-30, -112]]) b.foe('hop', x, z); b.foe('float', 20, 56); b.foe('float', -66, -80); b.foe('float', 60, -86); b.foe('armor', 34, -112); b.foe('armor', -60, 48);
    [[0, .1, .85, 9], [1, .15, .85, 7], [2, .15, .85, 7], [3, .1, .9, 13], [4, .1, .9, 13], [5, .15, .7, 5]].forEach(a => b.trail(...a));
    crates(b, [[8, 80], [-9, 78], [-84, 8], [88, 2], [10, -126], [-10, -118]]); b.prop('chest', 118, -96, { y: undefined }); b.patch(0, -136, f.y(0, -130) + 2); b.patch(-126, 60);
    b.folk('tuck', 7, 68, { yaw: 3.6, say: ['The sun crawled in here for a nap and Grandfather Yawn tucked it in.', 'Light four lamps round the crater, then go down and wake him kindly.'] });
    b.folk('fitch', -10, -114, { yaw: 1, say: ['Yawn is huge, but he is only sleepy.', 'Hop his sound rings, chime his bubbles back at him, and ring your bell when he goes dizzy.'] });
    b.scatter('column', 70, { gap: 3, slope: .7, cover: .5, o: { h: 3.4, r: 1.3 } }); b.scatter('oak', 40, { gap: 7 }); b.scatter('birch', 26, { gap: 6 }); b.scatter('boulder', 70, { gap: 4, slope: .7, cover: .4, s: [.5, 1.9] }); b.scatter('crag', 16, { gap: 12, slope: .9, steep: .2, cover: .4 }); b.scatter('shroom', 90, { gap: 3, s: [.8, 2.4] }); b.scatter('fern', 120, { gap: 2 }); b.scatter('bush', 50, { gap: 4 });
  }
};
