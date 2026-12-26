// Game three: The Long Winter. Each spring you wind melts the snow a little more, until the whole map is in bloom.
import { noise, fbm, ridged, worley, smooth, lerp, clamp, TAU, N, E, W, rise, wob, terr, village, lampRow, fenceRow, crates, hopsUp } from './kit.js';

const snowSky = { zen: '#3f74c4', hor: '#dfe6f0', gnd: '#b4c0d4', sun: '#ffdcae', sunI: 3.7, el: .42, az: -2.2, fog: .0032, stars: 0, cloud: .5, hemi: 1.1, expo: 1.08 };
const springSky = { zen: '#2c82db', hor: '#d6eef2', gnd: '#7f9a5e', sun: '#fff1cc', sunI: 3.9, el: .66, az: -2.2, fog: .0011, stars: 0, cloud: .4, hemi: 1.05, expo: .92 };

export const pinefall = {
  id: 'pinefall', game: 2, name: 'Pinefall Halt', line: 'The last train is frozen to the rails', seed: 71, water: [2.4, 2.4], shore: 3.2, music: 6, season: 1, ice: { until: .5 },
  start: { x: -20, z: 156, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z) + fbm(x * .02, z * .02, 3, 3) * 20;
    let h = 7 + fbm(x * .017, z * .017, 4, 4) * 8 + smooth(70, 150, Math.abs(x + z * .2) + fbm(x * .03, z * .03, 2, 7) * 20) * 22 * smooth(170, 120, r);
    h = lerp(h, -2.5, 1 - smooth(24, 46, Math.hypot((x - 44) * .8, z + 6) + noise(x * .05, z * .05, 2) * 7)); // the mill lake
    const riv = Math.abs(z + 6 + Math.sin(x * .03) * 12); h = lerp(h, -1, (1 - smooth(4, 14, riv)) * smooth(52, 78, x));
    return lerp(h, -10, smooth(150, 184, r));
  },
  pads: [{ x: -20, z: 156, r: 7, bare: .7, y: 5 }, { x: -22, z: 88, r: 17, bare: .8 }, { x: -78, z: 14, r: 12, bare: .6 }, { x: 88, z: 66, r: 12, bare: .6 }, { x: 74, z: -78, r: 12, bare: .6 }, { x: -24, z: -112, r: 14, bare: .8 }],
  paths: [{ pts: [[-20, 156], [-26, 124], [-22, 88]], w: 3.6 }, { pts: [[-22, 88], [-54, 62], [-80, 42], [-78, 14]], w: 3 }, { pts: [[-22, 88], [16, 84], [54, 78], [88, 66]], w: 3 }, { pts: [[-22, 88], [-14, 44], [-18, 0], [-10, -50], [-24, -112]], w: 3.4, min: 3.6 }, { pts: [[-10, -50], [30, -66], [74, -78]], w: 3, min: 3.6 }, { pts: [[-78, 14], [-84, -30], [-62, -80], [-24, -112]], w: 2.8 }],
  look: {
    asleep: snowSky, awake: springSky, tex: ['turf', 'litter', 'strata', 'gravel', 'gravel'], tint: ['#6e9a48', '#86704f', '#85878f', '#a39b8e', '#a4978a'],
    grass: { a: '#4a8033', b: '#a4cc5c', h: .62, n: 1 }, flowers: ['#ffffff', '#c99bff', '#ffd84f', '#7fb6ff'], water: ['#4fb4bd', '#134763'], leaf: { pine: '#3f6f45', birch: '#8fbf4a', oak: '#69a642' }
  },
  build(b) {
    const { f } = b;
    village(b, -22, 88, 8, 24, { style: 'cabin', a: .4, w: 7, d: 5.6, h: 3.4, roof: 3.6 }); [0, 1, 2, 3, 4, 5].forEach(i => lampRow(b, i, 6, 3.2, { style: 'iron' }));
    // the stuck train
    b.prop('train', -40, 104, { yaw: E + .25, clear: 8 }); b.goal(-22, 88, { name: 'Platform spring' });
    b.goal(-78, 14, { task: 'guard', name: 'Woodcutter spring' }); for (const [x, z] of [[-70, 20], [-86, 22], [-74, 4]]) b.foe('hop', x, z, { guard: 1 });
    b.goal(88, 66, { task: 'echo', name: 'Lookout spring', time: 24, pips: [[78, 74], [98, 72], [92, 54]] }); b.prop('tower', 100, 80, { r: 3, h: 17, style: 'timber', stairs: 1, rim: 1.3 }); b.ring(100, 80, f.y(100, 80) + 18.2, 3.5, 8); b.patch(100, 80, f.y(100, 80) + 18.600);
    b.goal(74, -78, { name: 'Watermill spring' }); b.prop('house', 86, -86, { yaw: 2.4, w: 8, d: 6, h: 5, style: 'cabin', roof: 4 }); b.prop('gear', 80.500, -90, { r: 3.4, t: 1.1, yaw: 2.4, spin: .5, style: 'wood', dy: 2.5 });
    // gliding over the lake
    b.lift(20, 26, 24, {}); b.ring(20, 26, 15, 2.2, 6); hopsUp(b, [[36, 14, 17, 2, 2], [48, 2, 18, 1.8, 1.8], [58, -12, 19.5, 1.8, 1.8], [62, -28, 20.500, 2.4, 2.4]], { style: 'wood' }); b.patch(62, -28, 22); b.ring(44, -6, 3.4, 9, 10);
    b.prop('cap', -60, -20, {}); b.arc(-60, f.y(-60, -20) + 6, -20, -48, f.y(-46, -34) + 7, -34, 5, 3); b.exit(-24, -116, { yaw: 0 }); b.patch(120, 10); b.prop('chest', 118, 6, {}); b.prop('chest', -118, 50, {});
    for (const [x, z] of [[-24, 128], [-58, 58], [40, 78], [-16, 22], [-14, -30], [-76, -56], [44, -70]]) b.foe('hop', x, z); b.foe('armor', -12, 56); b.foe('armor', 14, -60); b.foe('armor', -44, -96); b.foe('float', 66, 74); b.foe('float', -84, -10); b.foe('float', 20, -4, { y: 3 });
    [[0, .1, .8, 8], [1, .15, .85, 8], [2, .15, .85, 9], [3, .1, .9, 15], [4, .15, .85, 7], [5, .15, .85, 9]].forEach(a => b.trail(...a)); crates(b, [[-10, 96], [-34, 78], [-88, 8], [96, 62], [66, -86], [-14, -116]]);
    b.folk('fitch', -12, 98, { yaw: 3.8, say: ['Somebody overwound the year and it stuck on January.', 'Chime the four great springs and let it run down.'] }); b.folk('nettie', 30, 34, { y: undefined, yaw: 1, say: ['The lake is solid for now.', 'Once the thaw starts you will be swimming, so take the seeds on the ice while you can. Or after. I am not your mother.'] });
    fenceRow(b, -50, 74, -70, 54); fenceRow(b, 4, 92, 40, 86); b.scatter('pine', 210, { gap: 4.2, min: 3.6, s: [.75, 1.6], slope: .34 }); b.scatter('birch', 50, { gap: 5, min: 3.4 }); b.scatter('oak', 14, { gap: 8, min: 4 }); b.scatter('boulder', 80, { gap: 4, min: -3, slope: .7, cover: .4, s: [.5, 1.9] }); b.scatter('crag', 16, { gap: 12, slope: .9, steep: .18, cover: .4 }); b.scatter('bush', 70, { gap: 3, min: 3.4 }); b.scatter('fern', 130, { gap: 1.8, min: 3.4 });
  }
};

export const glasshouse = {
  id: 'glasshouse', game: 2, name: 'Glasshouse Fell', line: 'Gardens under glass, waiting out the frost', seed: 83, water: [1, 1], shore: 1.8, music: 7, season: 1, ice: { until: .5 },
  start: { x: 10, z: 156, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z) + fbm(x * .02, z * .02, 3, 5) * 22; let h = 8 + fbm(x * .016, z * .016, 4, 3) * 7 + ridged(x * .014, z * .014, 3, 8) * 14 * smooth(40, 110, r);
    h = lerp(h, terr(h, 4.5, .6), .55); h = lerp(h, -2, 1 - smooth(9, 24, Math.abs(x * .5 + z * .86 - 14 + Math.sin(x * .04) * 14))); // a long frozen beck
    return lerp(h, -10, smooth(148, 184, r));
  },
  pads: [{ x: 10, z: 156, r: 7, bare: .7, y: 5 }, { x: 24, z: 92, r: 15, bare: .8 }, { x: -78, z: 104, r: 12, bare: .7 }, { x: -92, z: -8, r: 14, bare: .8 }, { x: 92, z: -52, r: 14, bare: .8 }, { x: 0, z: -118, r: 15, bare: .9 }, { x: -4, z: -44, r: 12, bare: .8 }],
  paths: [{ pts: [[10, 156], [18, 126], [24, 92]], w: 3.4 }, { pts: [[24, 92], [-20, 104], [-50, 110], [-78, 104]], w: 3 }, { pts: [[24, 92], [18, 52], [6, 10], [-4, -44]], w: 3.4, min: 2.2 }, { pts: [[-4, -44], [-48, -36], [-92, -8]], w: 3, min: 2.2 }, { pts: [[-4, -44], [44, -56], [92, -52]], w: 3 }, { pts: [[-4, -44], [-10, -80], [0, -118]], w: 3.2 }],
  look: {
    asleep: { ...snowSky, zen: '#2f5cae', hor: '#d3d8ee', sun: '#ffd0a4', az: 1.1, aurora: 1, stars: .35 }, awake: { ...springSky, hor: '#f3ecd8', az: 1.1 }, tex: ['turf', 'litter', 'strata', 'gravel', 'cobble'], tint: ['#76a24d', '#8e7a5c', '#84868f', '#a39d92', '#b1a798'],
    grass: { a: '#4f8636', b: '#b4d264', h: .56, n: 1 }, flowers: ['#ff8fb0', '#ffffff', '#ffc84a', '#b18cff'], water: ['#58bcc4', '#164b6c'], leaf: { birch: '#a5c84f', blossom: '#ffc2d2', pine: '#4a7a4d' }
  },
  build(b) {
    const { f } = b;
    [0, 1, 2, 3, 4, 5].forEach(i => lampRow(b, i, 6, 3.2, { style: 'iron' }));
    b.prop('dome', 42, 100, { r: 8, yaw: -E - .3, clear: 9 }); b.prop('dome', -92, -8, { r: 11, yaw: 2.14, clear: 12 }); b.prop('dome', 92, -52, { r: 11, yaw: -E * 1.05, clear: 12 }); b.prop('dome', -96, 116, { r: 7, yaw: 2.2, clear: 8 }); b.prop('dome', -30, -128, { r: 8, yaw: .9, clear: 9 });
    b.goal(24, 92, { name: 'Potting spring' }); b.goal(-78, 104, { task: 'guard', name: 'Orangery spring' }); for (const [x, z] of [[-70, 96], [-86, 96]]) b.foe('armor', x, z, { guard: 1 }); b.foe('float', -74, 112, { guard: 1 });
    b.goal(-92, -8, { task: 'echo', name: 'Fern house spring', time: 24, pips: [[-98, -3], [-89, -15], [-86, -2]] }); b.goal(92, -52, { name: 'Rose house spring' });
    for (const [x, z] of [[42, 100], [-96, 116], [-30, -128]]) b.ring(x, z, f.y(x, z) + .9, 3.4, 6);
    b.lift(-26, -20, 28); const y = f.y(-26, -20) + 16; b.ring(-26, -20, y - 3, 2.2, 6); hopsUp(b, [[-38, -8, y, 2, 2], [-50, 6, y + 1.5, 1.8, 1.8], [-58, 22, y + 3, 1.8, 1.8], [-62, 40, y + 4, 2.4, 2.4]], { style: 'glass' }); b.patch(-62, 40, y + 5.6);
    b.prop('cap', 60, 10, {}); b.arc(60, f.y(60, 10) + 6, 10, 72, f.y(74, -4) + 7, -4, 5, 3); b.prop('mill', 54, -92, { yaw: -.6, r: 3, h: 11 }); b.patch(-96, 122); b.patch(126, 40); b.prop('chest', 122, 44, {}); b.prop('chest', -126, 40, {});
    b.exit(0, -122, { yaw: 0 }); village(b, 0, -118, 5, 23, { style: 'cabin', a: 1.2, w: 6.4, h: 3.4, roof: 3.4 });
    for (const [x, z] of [[14, 134], [-34, 106], [18, 60], [4, 0], [-50, -34], [40, -54], [-8, -90]]) b.foe('hop', x, z); b.foe('float', 12, 32, { y: 3 }); b.foe('float', -70, -20); b.foe('float', 70, -58); b.foe('armor', 22, 74); b.foe('armor', -10, -66);
    [[0, .1, .85, 8], [1, .15, .85, 10], [2, .1, .9, 14], [3, .15, .8, 8], [4, .15, .8, 8], [5, .15, .85, 7]].forEach(a => b.trail(...a)); crates(b, [[16, 100], [32, 84], [-70, 110], [-84, -18], [84, -44], [10, -112]]); b.line(-60, 52, -20, 28, 7);
    b.folk('nettie', 14, 86, { yaw: 1.2, say: ['We kept one of every flower alive under the glass.', 'Wind the four springs and we can finally plant them out.'] }); b.folk('oda', -4, -36, { yaw: 3.1, say: ['Tin beetles, straight out of the clockworks.', 'They tire after a charge. Tumble into them then.'] });
    b.scatter('birch', 90, { gap: 5, min: 2 }); b.scatter('pine', 70, { gap: 5, min: 2.4, s: [.8, 1.5], slope: .34 }); b.scatter('blossom', 34, { gap: 6, min: 2.4 }); b.scatter('boulder', 80, { gap: 4, min: -3, slope: .7, cover: .4, s: [.5, 1.8] }); b.scatter('crag', 22, { gap: 11, slope: .9, steep: .18, cover: .4 }); b.scatter('icicle', 60, { gap: 5, min: 0, slope: .7, cover: .4, s: [.7, 2] }); b.scatter('bush', 80, { gap: 3, min: 2 }); b.scatter('fern', 130, { gap: 1.8, min: 2 });
  }
};

export const peak = {
  id: 'peak', game: 2, name: 'Clockhouse Peak', line: 'The machine that winds the year', seed: 97, water: [0, 0], shore: 1, music: 8, season: 1, ice: { until: .5 },
  start: { x: 0, z: 160, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z + 10) + fbm(x * .022, z * .022, 3, 2) * 16; let h = smooth(168, 40, r) * 52 + ridged(x * .02, z * .02, 4, 5) * 16 * smooth(36, 70, r) * smooth(172, 130, r) + 3;
    h = lerp(h, terr(h, 8, .55), .6); return lerp(h, -10, smooth(158, 186, r));
  },
  pads: [{ x: 0, z: 160, r: 7, bare: .7, y: 4 }, { x: 0, z: 104, r: 12, bare: .8 }, { x: -92, z: 20, r: 12, bare: .7 }, { x: 88, z: -20, r: 12, bare: .7 }, { x: -20, z: -104, r: 13, bare: .7 }, { x: 0, z: -10, r: 29, soft: 13, bare: 1, y: 54 }],
  paths: [{ pts: [[0, 160], [8, 134], [0, 104]], w: 3.4 }, { pts: [[0, 104], [-44, 94], [-80, 62], [-92, 20]], w: 3.2, soft: 11 }, { pts: [[-92, 20], [-94, -36], [-66, -84], [-20, -104]], w: 3.2, soft: 11 }, { pts: [[-20, -104], [34, -98], [76, -64], [88, -20]], w: 3.2, soft: 11 }, { pts: [[88, -20], [86, 30], [54, 58], [20, 58], [0, 26]], w: 3.4, soft: 10, slope: .5 }],
  look: {
    asleep: { ...snowSky, zen: '#1f3f8c', hor: '#b7c2e2', sun: '#ffc89a', sunI: 3.3, az: -.7, aurora: 1, stars: .6 }, awake: { ...springSky, az: -.7 }, tex: ['turf', 'litter', 'strata', 'gravel', 'cobble'], tint: ['#719e4a', '#857059', '#7f818c', '#a09a92', '#a59d94'],
    grass: { a: '#4b8234', b: '#a9cc5f', h: .5, n: .9 }, flowers: ['#7fb6ff', '#ffffff', '#ffd84f', '#ff9ab4'], water: ['#4fb4bd', '#123f60'], leaf: { pine: '#3c6b48', birch: '#97bd4e' }
  },
  build(b) {
    const { f } = b;
    [0, 1, 2, 3, 4].forEach(i => lampRow(b, i, 7, 3.4, { style: 'iron' })); b.goal(0, 104, { name: 'Foothill spring' }); village(b, 0, 104, 5, 19, { style: 'cabin', a: 1.4, w: 6, h: 3.2, roof: 3.4 });
    b.goal(-92, 20, { task: 'guard', name: 'Escapement spring' }); for (const [x, z] of [[-84, 26], [-98, 28]]) b.foe('hop', x, z, { guard: 1 }); b.foe('armor', -90, 10, { guard: 1 });
    b.goal(-20, -104, { task: 'echo', name: 'Pendulum spring', time: 24, pips: [[-30, -96], [-10, -96], [-20, -116]] }); b.goal(88, -20, { name: 'Mainspring' });
    // gears all over the mountain, some to ride
    for (const [x, z, r, a] of [[-104, 40, 6, .7], [102, 4, 7, -.9], [-48, -104, 5, .3], [60, -92, 6, 2.4], [26, 116, 4, 1]]) b.prop('gear', x, z, { r, t: 1.2, yaw: a, spin: b.R.range(.15, .4) * b.R.sign(), style: 'brass', dy: r * .35, clear: 4 });
    const y = 54; for (const [x, z, r] of [[-33, -34, 9], [34, -36, 8], [0, -48, 12]]) b.prop('gear', x, z, { r, t: 1.8, yaw: Math.atan2(-x, -10 - z), spin: .2 * b.R.sign(), style: 'brass', y: y + r * .5, clear: 5 });
    b.prop('tower', -26, -46, { r: 4, h: 20, style: 'clock', y: y - 2 }); b.prop('tower', 26, -46, { r: 4, h: 20, style: 'clock', y: y - 2 });
    b.boss('overwinder', 0, -10, { r: 3.6, arena: 26, face: N, moves: ['slam', 'charge', 'spit'] }); b.exit(0, -34, { yaw: 0 });
    b.lift(-104, 62, 34, { v: 11 }); const q = f.y(-104, 62) + 20; b.ring(-104, 62, q - 3, 2.2, 6); hopsUp(b, [[-118, 52, q, 2, 2], [-124, 38, q + 1.5, 1.8, 1.8], [-126, 22, q + 3, 2.4, 2.4]], { style: 'brass' }); b.patch(-126, 22, q + 4.6);
    b.lift(104, -44, 34, { v: 11 }); b.ring(104, -44, f.y(104, -44) + 17, 2.2, 6); b.patch(60, 112); b.patch(44, -128); b.prop('chest', 64, 114, {}); b.prop('chest', -60, 118, {}); b.prop('cap', 98, 40, {}); b.arc(98, f.y(98, 40) + 6, 40, 88, f.y(88, 50) + 7, 50, 5, 3);
    for (const [x, z] of [[6, 132], [-50, 90], [-94, -20], [-70, -78], [40, -94], [86, 14]]) b.foe('hop', x, z); b.foe('float', -86, 48); b.foe('float', 66, -72); b.foe('float', 40, 58); b.foe('armor', -96, -48); b.foe('armor', 14, -100); b.foe('armor', 74, 44);
    [[0, .1, .85, 8], [1, .1, .88, 13], [2, .1, .88, 13], [3, .1, .88, 13], [4, .1, .85, 13]].forEach(a => b.trail(...a)); crates(b, [[8, 110], [-8, 98], [-100, 14], [-12, -110], [96, -26], [82, -28]]);
    b.folk('tuck', 8, 98, { yaw: 4, say: ['Up there sits the Overwinder. He only ever wanted the year to keep perfect time.', 'Let down the four springs on the way up, or he will never sit still for you.'] }); b.folk('fitch', 80, -12, { yaw: 2, say: ['Last stretch. He slams, he charges, he throws bubbles.', 'You have seen all of that before. Go and end the winter.'] });
    b.scatter('pine', 150, { gap: 4.5, min: 2, max: 40, s: [.7, 1.5], slope: .36 }); b.scatter('birch', 40, { gap: 5, max: 26 }); b.scatter('boulder', 110, { gap: 4, min: -2, slope: .8, cover: .4, s: [.5, 2.2] }); b.scatter('crag', 34, { gap: 11, slope: .9, steep: .2, cover: .4, s: [.7, 1.5] }); b.scatter('icicle', 60, { gap: 5, slope: .8, cover: .4, s: [.7, 2.2] }); b.scatter('bush', 60, { gap: 3 }); b.scatter('fern', 80, { gap: 2 });
  }
};
