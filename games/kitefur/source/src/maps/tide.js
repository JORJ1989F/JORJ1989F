// Game two: The Bell Tide. Every bell you raise pulls the sea down a step and uncovers more of the map.
import { noise, fbm, ridged, worley, smooth, lerp, clamp, TAU, N, E, W, rise, wob, terr, village, lampRow, fenceRow, crates, hopsUp } from './kit.js';

const overcast = { zen: '#4d7f97', hor: '#bcd3cf', gnd: '#50706c', sun: '#e6f0e4', sunI: 2.0, el: .75, az: .9, fog: .0030, stars: 0, cloud: .85, hemi: 1.25, expo: 1.0 };
const seaDay = { zen: '#1f79d6', hor: '#c9ecf2', gnd: '#7d8f70', sun: '#ffe9c0', sunI: 3.7, el: .66, az: .9, fog: .0011, stars: 0, cloud: .44, hemi: .95, expo: .86 };

export const market = {
  id: 'market', game: 1, name: 'Saltmarket', line: 'A canal town up to its windows in sea', seed: 41, water: [6.2, -.35], shore: 6.9, music: 3,
  start: { x: 0, z: 152, yaw: N },
  height(x, z) {
    const r = Math.max(Math.abs(x) * .92, Math.abs(z)) * .6 + Math.hypot(x, z) * .4 + fbm(x * .025, z * .025, 3, 3) * 16;
    let h = 8.6 + fbm(x * .03, z * .03, 3, 7) * 1.2;
    const c1 = Math.abs(x + 34 + Math.sin(z * .025) * 12), c2 = Math.abs(x - 44 - Math.sin(z * .03 + 1) * 10), c3 = Math.abs(z - 34 - Math.sin(x * .03) * 9), c4 = Math.abs(z + 52 - Math.sin(x * .028 + 2) * 9);
    const c = Math.min(c1, c2, c3, c4); h -= (1 - smooth(6, 12, c)) * 9.4; // canals
    h += rise(x, z, -100, -100, 16, 24, 15) + rise(x, z, 108, 84, 12, 22, 9);
    return lerp(h, -12, smooth(134, 178, r));
  },
  pads: [{ x: 0, z: 152, r: 8, bare: .8, y: 7.6 }, { x: 4, z: 78, r: 17, bare: 1, y: 8.4 }, { x: -86, z: 78, r: 13, bare: .9, y: 8.4 }, { x: 96, z: -8, r: 14, bare: .9, y: 8.4 }, { x: -100, z: -100, r: 13, bare: .8 }, { x: 4, z: -10, r: 22, bare: 1, y: 8.4 }, { x: 14, z: -112, r: 15, bare: .9, y: 8.4 }],
  paths: [{ pts: [[0, 152], [6, 120], [4, 78]], w: 4 }, { pts: [[4, 78], [-14, 76]], w: 3.4 }, { pts: [[-86, 78], [-56, 78]], w: 3.4 }, { pts: [[4, 78], [4, 54]], w: 3.4 }, { pts: [[4, 14], [12, 2], [14, -10], [12, -22], [4, -32]], w: 3.6 }, { pts: [[4, -76], [14, -112]], w: 3.4 }, { pts: [[14, -10], [26, -10]], w: 3.4 }, { pts: [[68, -10], [96, -8]], w: 3.4 }, { pts: [[14, -112], [-26, -116], [-66, -112], [-100, -100]], w: 3, min: 7.4 }],
  look: {
    asleep: overcast, awake: seaDay, tex: ['turf', 'litter', 'lime', 'sand', 'cobble'], tint: ['#86a857', '#9a8a6a', '#b3a588', '#cbb486', '#b8a88c'], sea: 1,
    grass: { a: '#5e8a35', b: '#c2cc6d', h: .45, n: .7 }, flowers: ['#ffffff', '#ffb347', '#ff7f6b', '#ffe27a'], water: ['#48c2b8', '#0d4c74'], leaf: { palm: '#5d9c3f', oak: '#6d9c45' }
  },
  build(b) {
    const { f } = b, Y = 8.4;
    // The town: plastered houses round three squares
    village(b, 4, 78, 10, 25, { style: 'salt', a: .32, w: 7, d: 6, h: 5.4, roof: 2.4 }); village(b, -86, 78, 8, 20, { style: 'salt', a: .2, w: 6.4, d: 6, h: 6.2, roof: 2.2 }); village(b, 96, -8, 8, 21, { style: 'salt', a: .4, w: 6.6, d: 6, h: 5.8, roof: 2.2 }); village(b, 4, -10, 9, 28, { style: 'salt', a: .35, w: 6, d: 5.6, h: 7, roof: 2.2, skip: [2, 6, 7] }); village(b, 14, -112, 7, 21, { style: 'salt', a: .25, w: 6.6, d: 6, h: 5.4 });
    // Arched bridges over the canals
    const br = (x, z, x1, z1) => { b.prop('bridge', x, z, { x1, z1, y: Y + .1, y1: Y + .1, sag: -2, w: 3.6, style: 'stone' }); b.arc(x + (x1 - x) * .2, Y + 1.8, z + (z1 - z) * .2, x + (x1 - x) * .8, Y + 1.8, z + (z1 - z) * .8, 4, 1.2); };
    br(-14, 76, -56, 78); br(4, 54, 4, 14); br(26, -10, 68, -10); br(4, -32, 4, -76);
    b.goal(4, 78, { name: 'Fishmarket bell' }); b.goal(-86, 78, { task: 'guard', name: 'Ropewalk bell' }); for (const [x, z] of [[-78, 72], [-92, 86], [-80, 86]]) b.foe('hop', x, z, { guard: 1 });
    b.goal(96, -8, { task: 'echo', name: 'Saltpan bell', time: 24, pips: [[86, 2], [106, -2], [98, -18]] }); b.goal(-100, -100, { name: 'Hill bell' });
    b.prop('tower', 4, -10, { r: 4, h: 24, style: 'belltower', stairs: 1, rim: 1.4 }); b.ring(4, -10, Y + 25.2, 4.6, 10); b.patch(4, -4.7, Y + 25.8); b.exit(14, -116, { yaw: 0 });
    // Things the sea was hiding
    for (const [x, z, a] of [[-34, 40, .4], [44, 36, 1.2], [-30, -50, 2], [46, -52, .2], [-36, 100, 1.4]]) b.prop('ribs', x, z, { yaw: a, style: 'wood', h: 5, clear: 4 });
    b.line(-34, 62, -28, 42, 6); b.line(42, 60, 50, 34, 6); b.line(-40, -44, -10, -50, 7); b.line(30, -52, 54, -50, 6); b.line(-32, 8, -40, -20, 6); b.patch(-34, 34); b.prop('chest', 46, 34, {}); b.prop('chest', -28, -54, {});
    // Rooftop route
    const rx = 22, rz = 104; b.prop('cap', rx - 6, rz + 6, {}); hopsUp(b, [[26, 106, Y + 9, 1.8, 1.8], [36, 100, Y + 10, 1.6, 1.6], [42, 90, Y + 11, 1.6, 1.6]], { style: 'wood' }); b.prop('block', 52, 80, { y: Y + 11, hx: 1.8, hz: 1.8, style: 'wood', move: { dx: 6, dz: -5, w: .5 } }); hopsUp(b, [[66, 66, Y + 12, 2.6, 2.6]], { style: 'wood' }); b.patch(66, 66, Y + 13.6);
    b.lift(-58, -96, 24, {}); b.ring(-58, -96, f.y(-58, -96) + 13, 2.2, 6);
    for (const [x, z, a] of [[-34, 62, .4], [44, 8, .1], [-44, -14, .3], [40, -78, 2.8], [-22, 30, 1.4]]) b.prop('boat', x, z, { y: 6.300, yaw: a, s: 1.3, hull: b.R.pick(['#d5563f', '#2f7fa3', '#e9b344']), afloat: 1 });
    for (const [x, z, c] of [[-4, 68, '#e2654a'], [13, 88, '#3e90a8'], [-78, 90, '#efbb4c'], [104, 2, '#d9708a'], [22, -104, '#59a27c']]) b.prop('stall', x, z, { yaw: b.R() * TAU, cloth: c });
    [0, 8].forEach(i => lampRow(b, i, 6, 3.4, { style: 'iron' })); for (const [x, z] of [[-8, 84], [16, 72], [12, 0], [-6, -20], [88, 4], [-94, 70]]) b.prop('lamp', x, z, { style: 'iron' });
    for (const [x, z] of [[8, 112], [-4, 20], [22, -18], [-40, -112], [80, -14], [10, -86]]) b.foe('hop', x, z); b.foe('armor', 12, 60); b.foe('armor', -72, -108); b.foe('armor', 90, 8); b.foe('float', 34, -6, { y: Y + 1 }); b.foe('float', -38, 78, { y: Y + 1 }); b.foe('float', 4, -56, { y: Y + 1 });
    [[0, .1, .8, 8], [4, .1, .3, 3], [5, .2, .8, 5], [8, .1, .9, 12]].forEach(a => b.trail(...a)); crates(b, [[10, 90], [-2, 90], [-96, 82], [104, -14], [20, -120], [-108, -92]]);
    b.folk('fitch', -6, 92, { yaw: 2.7, say: ['The tide came up one night and never went home.', 'Each bell you ring pulls the sea down a little. Look in the canals once it drops.'] });
    b.folk('oda', 96, 6, { yaw: 3.1, say: ['You can swim, you know. That bulb of yours floats.', 'Chime the three echo stones round this square, quickly now.'] });
    b.folk('tuck', 12, -20, { yaw: 5.6, say: ['The clock tower has steps all the way round.', 'From the top you can glide nearly anywhere in town.'] });
    b.scatter('palm', 70, { gap: 5, min: 7, cover: .8 }); b.scatter('oak', 16, { gap: 8, min: 7.6 }); b.scatter('bush', 90, { gap: 3, min: 7.2 }); b.scatter('boulder', 70, { gap: 4, min: -8, max: 7, slope: .8, cover: .3, s: [.4, 1.5] }); b.scatter('coral', 150, { gap: 2.5, min: -6, max: 4.500, slope: .6, cover: .3, s: [.6, 1.8] }); b.scatter('kelp', 120, { gap: 2, min: -8, max: 2.5, slope: .7, cover: .3 }); b.scatter('fern', 50, { gap: 2, min: 7.4 });
  }
};

export const nave = {
  id: 'nave', game: 1, name: 'Coral Nave', line: 'A reef that grew into a cathedral', seed: 53, water: [9, -2], shore: 9.6, music: 4,
  start: { x: -8, z: 154, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z) + fbm(x * .022, z * .022, 3, 8) * 24;
    let h = 1.5 + fbm(x * .022, z * .022, 4, 5) * 5; // sea floor that dries out later
    h += smooth(.18, .5, noise(x * .016, z * .016, 12)) * 12; // reef tables
    for (const [cx, cz, R, H] of [[-8, 146, 16, 11], [-84, 74, 18, 12], [86, 60, 18, 12], [-78, -58, 18, 14], [84, -66, 18, 14], [0, -120, 22, 12], [0, 14, 20, 12]]) h = Math.max(h, lerp(-6, H, 1 - smooth(R, R + 17, Math.hypot(x - cx, z - cz) + noise(x * .08, z * .08, 6) * 4)));
    return lerp(h, -14, smooth(150, 186, r));
  },
  pads: [{ x: -8, z: 154, r: 7, bare: .6, y: 11 }, { x: -84, z: 74, r: 12, bare: .6 }, { x: 86, z: 60, r: 12, bare: .6 }, { x: -78, z: -58, r: 12, bare: .6 }, { x: 84, z: -66, r: 12, bare: .6 }, { x: 0, z: -120, r: 14, bare: .8 }, { x: 0, z: 14, r: 13, bare: .7 }],
  paths: [{ pts: [[-8, 154], [-6, 118], [0, 60], [0, 14]], w: 3.6 }, { pts: [[0, 14], [-44, 40], [-84, 74]], w: 3.2 }, { pts: [[0, 14], [46, 30], [86, 60]], w: 3.2 }, { pts: [[0, 14], [-40, -28], [-78, -58]], w: 3.2 }, { pts: [[0, 14], [46, -32], [84, -66]], w: 3.2 }, { pts: [[0, 14], [6, -56], [0, -120]], w: 3.6 }],
  look: {
    asleep: { ...overcast, zen: '#3d6f8f', hor: '#a9cfd4', az: -.8 }, awake: { ...seaDay, zen: '#2a86d8', hor: '#ffe3cf', sun: '#fff0d2', az: -.8, el: .7 }, tex: ['turf', 'reef', 'reef', 'sand', 'lime'], tint: ['#8fae62', '#c9806c', '#c9836f', '#d3b98a', '#c9b392'], sea: 1,
    grass: { a: '#5f9150', b: '#c8cf7a', h: .42, n: .7 }, flowers: ['#ff9fae', '#ffffff', '#ffc561', '#a6e0ff'], water: ['#54d0c3', '#0f4f80'], leaf: { palm: '#67a548' }
  },
  build(b) {
    const { f } = b;
    // a nave of coral arches down the middle of the reef
    for (let i = 0; i < 9; i++) { const z = 122 - i * 26, x = Math.sin(i * .9) * 4; b.prop('arch', x, z, { w: 13, h: 11 + (i % 2) * 2, t: 2, style: 'coral', yaw: Math.sin(i) * .15, clear: 3 }); }
    for (const [x, z, a] of [[-46, 44, .9], [48, 32, -.7], [-42, -30, -.8], [48, -34, .8], [-104, 10, .1], [106, 0, .1]]) b.prop('arch', x, z, { w: 11, h: 10, t: 1.8, style: 'coral', yaw: a, clear: 3 });
    b.goal(-84, 74, { name: 'Choir bell' }); b.goal(86, 60, { task: 'guard', name: 'Font bell' }); for (const [x, z] of [[92, 68], [78, 66]]) b.foe('float', x, z, { guard: 1 }); b.foe('armor', 88, 50, { guard: 1 });
    b.goal(-78, -58, { task: 'echo', name: 'Transept bell', time: 26, pips: [[-88, -50], [-68, -52], [-80, -70]] }); b.goal(84, -66, { name: 'Spire bell' });
    b.prop('tower', 97, -78, { r: 3.4, h: 20, style: 'shell', stairs: 1, rim: 1.4 }); b.ring(97, -78, f.y(97, -78) + 21.2, 3.9, 8); b.patch(97, -78, f.y(97, -78) + 21.600);
    b.lift(14, 26, 30, { v: 10 }); const y = f.y(14, 26) + 17; b.ring(14, 26, y - 3, 2.2, 6); hopsUp(b, [[28, 18, y, 2, 2], [40, 8, y + 1.5, 1.8, 1.8], [48, -8, y + 3, 1.8, 1.8], [52, -24, y + 4, 2.4, 2.4]], { style: 'coral' }); b.patch(52, -24, y + 5.6);
    b.prop('cap', -20, 40, { bounce: 21 }); b.prop('cap', 36, 44, { bounce: 21 }); b.prop('cap', -60, -36, { bounce: 21 }); b.arc(-20, f.y(-20, 40) + 7, 40, -32, f.y(-30, 52) + 7, 52, 5, 3);
    // sea-floor treasure, dry only after the bells
    for (const [x, z] of [[-40, 96], [44, 92], [-112, 26], [116, 22], [-30, -84], [38, -96], [-110, -16]]) b.ring(x, z, f.y(x, z) + .8, 3, 5); b.patch(-112, 26); b.prop('chest', 116, 22, {}); b.prop('chest', -30, -84, {}); b.prop('chest', 44, 92, {});
    for (const [x, z, a] of [[-60, 100, .7], [66, 100, 2.4], [30, -72, 1]]) b.prop('ribs', x, z, { yaw: a, style: 'bone', h: 7, clear: 5 });
    b.prop('block', -30, 116, { y: 9.6, hx: 2, hz: 2, style: 'coral', move: { dx: 8, dz: -8, w: .4 } }); b.prop('block', 56, 82, { y: 10.4, hx: 2, hz: 2, style: 'coral', move: { dx: 8, dz: 3, w: .45 } });
    b.exit(0, -124, { yaw: 0 }); [0, 1, 2, 3, 4, 5].forEach(i => lampRow(b, i, 5, 3.4, { style: 'shell' }));
    for (const [x, z] of [[-10, 104], [-30, 32], [30, 24], [-30, -18], [36, -24], [8, -80]]) b.foe('hop', x, z); b.foe('float', -60, 56); b.foe('float', 60, -46); b.foe('float', 0, -50); b.foe('armor', 6, 80); b.foe('armor', -56, -44); b.foe('armor', 4, -96);
    [[0, .1, .85, 10], [1, .15, .85, 7], [2, .15, .85, 7], [3, .15, .85, 7], [4, .15, .85, 7], [5, .1, .85, 10]].forEach(a => b.trail(...a)); crates(b, [[-92, 80], [94, 54], [-86, -64], [76, -72], [8, -126], [-8, 22]]);
    b.folk('nettie', -14, 146, { yaw: 2.8, say: ['All this used to be open air. The coral grew in while the bells were quiet.', 'Swim across if you must. The way gets drier with every bell.'] });
    b.folk('fitch', 78, 52, { yaw: .8, say: ['Puff jellies blow slow bubbles.', 'Time your chime and the bubble goes straight back.'] });
    b.scatter('coral', 330, { gap: 2.2, min: -9, max: 9, slope: .6, cover: .5, s: [.7, 2.8] }); b.scatter('kelp', 230, { gap: 1.8, min: -9, max: 4, slope: .7, cover: .5, s: [.8, 1.8] }); b.scatter('palm', 44, { gap: 5, min: 9.8, cover: .8 }); b.scatter('boulder', 80, { gap: 4, min: -10, slope: .8, cover: .4, s: [.5, 2] }); b.scatter('crag', 26, { gap: 10, min: -8, slope: .8, cover: .6, s: [.6, 1.3] }); b.scatter('bush', 50, { gap: 3, min: 9.8 });
  }
};

export const moonpool = {
  id: 'moonpool', game: 1, name: 'Moonpool Stairs', line: 'White terraces, and something large in the deepest pool', seed: 67, water: [7, .5], shore: 7.6, music: 5,
  start: { x: 0, z: 158, yaw: N },
  height(x, z) {
    const r = Math.hypot(x, z) + fbm(x * .02, z * .02, 3, 2) * 24, up = smooth(110, -130, z) * 34 + 9 + fbm(x * .018, z * .018, 3, 6) * 5;
    let h = up; // scalloped limestone pools stepping down to the sea
    const w = worley(x * .034 + noise(x * .02, z * .02, 1) * .4, z * .034, 9), lvl = Math.round((up + w[2] * 5) / 3.4) * 3.4; h = lerp(up, lvl - .3 + (1 - smooth(.02, .1, w[1] - w[0])) * .9, .92);
    h = lerp(h, 6, 1 - smooth(30, 56, Math.hypot(x, z + 20)));
    return lerp(h, -12, smooth(146, 182, r));
  },
  pads: [{ x: 0, z: 158, r: 7, bare: .7, y: 8.4 }, { x: 0, z: 92, r: 13, bare: .7, y: 11 }, { x: -92, z: 30, r: 12, bare: .7 }, { x: 94, z: 22, r: 12, bare: .7 }, { x: 0, z: -128, r: 12, bare: .7 }, { x: 0, z: -20, r: 29, soft: 14, bare: .7, y: 7.9 }],
  paths: [{ pts: [[0, 158], [-8, 130], [0, 92]], w: 3.6 }, { pts: [[0, 92], [-40, 82], [-76, 60], [-92, 30]], w: 3 }, { pts: [[0, 92], [42, 80], [78, 56], [94, 22]], w: 3 }, { pts: [[-92, 30], [-98, -24], [-78, -76], [-42, -112], [0, -128]], w: 3 }, { pts: [[94, 22], [100, -28], [80, -78], [42, -114], [0, -128]], w: 3 }, { pts: [[0, 92], [0, 50], [0, 6]], w: 3.4 }],
  look: {
    asleep: { ...overcast, zen: '#2f4f86', hor: '#93a8d0', sun: '#cfdcff', sunI: 1.7, az: 2.6, stars: .5 }, awake: { ...seaDay, zen: '#2b7fd6', hor: '#d9f0ee', az: 2.6, el: .72 }, tex: ['turf', 'lime', 'lime', 'lime', 'lime'], tint: ['#83ab58', '#cfc4ab', '#d6ccb6', '#cdbd9c', '#c2b498'], sea: 1, pools: 1,
    grass: { a: '#4f8a49', b: '#b7d27b', h: .5, n: .7 }, flowers: ['#a9d7ff', '#ffffff', '#d5b4ff', '#fff1a6'], water: ['#66d9d4', '#1a5f94'], leaf: { willow: '#8ebb5a', palm: '#5f9f47' }
  },
  build(b) {
    const { f } = b;
    [0, 1, 2, 3, 4].forEach(i => lampRow(b, i, 6, 3, { style: 'shell' })); b.goal(0, 92, { name: 'Landing bell' });
    b.goal(-92, 30, { task: 'echo', name: 'West pool bell', time: 26, pips: [[-104, 36], [-82, 38], [-98, 16]] }); b.goal(94, 22, { task: 'guard', name: 'East pool bell' }); for (const [x, z] of [[102, 28], [86, 30], [96, 10]]) b.foe('hop', x, z, { guard: 2 }); b.foe('float', 88, 14, { guard: 2 });
    b.goal(0, -128, { name: 'Summit bell' });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .26; b.prop('pillar', Math.sin(a) * 31, -20 + Math.cos(a) * 31, { h: b.R.range(4, 9), r: .9, style: 'lime', broken: i % 3 === 0 }); }
    for (const [x, z, a] of [[-60, 72, .6], [66, 66, -.6], [-96, -40, .1], [98, -44, .1]]) b.prop('arch', x, z, { w: 9, h: 7, t: 1.4, style: 'lime', yaw: a });
    b.lift(-36, 54, 28); const y = f.y(-36, 54) + 17; b.ring(-36, 54, y - 3, 2.2, 6); hopsUp(b, [[-52, 48, y, 2, 2], [-64, 38, y + 1.5, 1.8, 1.8], [-70, 22, y + 3, 2.4, 2.4]], { style: 'lime' }); b.patch(-70, 22, y + 4.600);
    b.lift(38, 52, 24); b.arc(38, f.y(38, 52) + 18, 52, 10, 12, 22, 7, 1); b.prop('cap', 106, -18, {}); b.prop('cap', -106, -10, {}); b.arc(106, f.y(106, -18) + 6, -18, 110, f.y(108, -34) + 6, -34, 5, 3); b.patch(0, -146, f.y(0, -138) + 1.500); b.patch(-128, 60);
    b.boss('undertow', 0, -20, { r: 3.8, arena: 26, face: N, moves: ['charge', 'spit', 'slam'] }); b.exit(0, -44, { yaw: 0 });
    for (const [x, z] of [[-4, 122], [-50, 78], [52, 74], [-98, -10], [98, -10], [-60, -96], [58, -100]]) b.foe('hop', x, z); b.foe('float', -90, -50); b.foe('float', 92, -54); b.foe('float', 14, 112); b.foe('armor', -80, 52); b.foe('armor', 24, -120); b.foe('armor', -24, -120);
    [[0, .1, .85, 9], [1, .12, .85, 9], [2, .12, .85, 9], [3, .1, .9, 14], [4, .1, .9, 14], [5, .15, .6, 5]].forEach(a => b.trail(...a)); crates(b, [[8, 98], [-9, 96], [-100, 26], [102, 16], [9, -132], [-9, -132]]); b.prop('chest', -30, 116, {}); b.prop('chest', 32, 116, {});
    b.folk('tuck', 9, 84, { yaw: 4, say: ['Lady Undertow has been wearing our chapel as a hat.', 'Ring the four bells and the pool will drop low enough to have a word with her.'] });
    b.folk('oda', -10, -120, { yaw: .6, say: ['When Lady Undertow charges, step aside.', 'She cannot steer. The pillars will do the rest, and then you chime.'] });
    b.scatter('willow', 54, { gap: 7, min: 8 }); b.scatter('palm', 40, { gap: 6, min: 7.8, max: 14 }); b.scatter('bush', 110, { gap: 3, min: 7.8 }); b.scatter('fern', 150, { gap: 1.8, min: 7.8 }); b.scatter('boulder', 60, { gap: 4, min: -6, slope: .7, cover: .4, s: [.5, 1.5] }); b.scatter('coral', 90, { gap: 2.5, min: -8, max: 6, slope: .7, cover: .4 }); b.scatter('lily', 40, { gap: 3, min: 5, slope: .1, cover: .7 });
  }
};
