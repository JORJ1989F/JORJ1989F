// Shardfolk: The Hundred. One hundred workshop robots in ten build families. Produced by Jack Orville Rose Jr.
import { rng, clamp } from './engine.js';
import { S } from './geo.js';
const { ball, egg, box, cap, cyl, ring, hex, add, mix, cut, at, mirror } = S;
const FAM = [
  ['Kettle', 'Round boilers on short legs. Tough and steady.', { w: 1.18, sp: .88, ju: .92, po: 1.06, top: 4, acc: 2, turn: 2 }],
  ['Girder', 'Square-built bridge workers. Strong all round.', { w: 1.12, sp: .95, ju: .95, po: 1.1, top: 4, acc: 2, turn: 3 }],
  ['Lantern', 'Glass-headed night watch. Quick on their feet.', { w: .84, sp: 1.14, ju: 1.1, po: .88, top: 2, acc: 5, turn: 4 }],
  ['Spool', 'Cable drums with long arms. Nimble in corners.', { w: .96, sp: 1.05, ju: 1.02, po: .95, top: 3, acc: 3, turn: 5 }],
  ['Stilt', 'Tall surveyors. Long reach, light frame.', { w: .76, sp: 1.08, ju: 1.18, po: .9, top: 4, acc: 4, turn: 3 }],
  ['Anvil', 'Foundry heavies. Slow, and they hit like it.', { w: 1.4, sp: .76, ju: .84, po: 1.26, top: 5, acc: 1, turn: 1 }],
  ['Gyro', 'Ring-bodied balancers. They never fall over.', { w: .9, sp: 1.16, ju: 1.14, po: .92, top: 4, acc: 3, turn: 5 }],
  ['Bell', 'Harbour callers with a ringing swing.', { w: 1.06, sp: .96, ju: 1.0, po: 1.08, top: 3, acc: 3, turn: 3 }],
  ['Diver', 'Deep-water suits. Hard to shift, good at coming back.', { w: 1.22, sp: .86, ju: 1.08, po: 1.04, top: 4, acc: 2, turn: 3 }],
  ['Mantle', 'Beetle-backed haulers. Low and fast off the line.', { w: 1.02, sp: 1.1, ju: .96, po: 1.02, top: 3, acc: 5, turn: 2 }]];
const NAMES = `Samovar,Simmer,Old Whistler,Potbelly,Copperline,Steamer Joan,Scald,Pipkin,Third Kettle,Boiler Bram
Trestle,Rivet Rosa,Gantry,Plumb Bob,Ibeam Ike,Span,Crossbrace,Mister Truss,Keystone Kit,Load Limit
Wickett,Low Beam,Halogen Hal,Night Porter,Filament,Glimmer Six,Foglamp,Miss Tallow,Pilot Light,Afterglow
Bobbin,Capstan,Hank,Longwire,Reel Good,Coilette,Tether,Slack Jack,Windlass,Patch Cord
Transit,Theodora Lite,Plumbline,High Water,Tripod Tom,Skylark Nine,Longshanks,Range Finder,Spindle,Benchmark
Dropforge,Slagger,Big Peen,Mauler Maude,Ingot,Hardface,Pig Iron Pete,Quench,Bloomery,The Foreman
Orbit,Precess,Topsy,Gimbal,Wobble,Annulus,Spinney,Hoopla,Steady Eddie,Whirligig
Clapper,Doorbell Dot,Matins,Knell,Tocsin,Ding Dong Dan,Carillon,Buoy Oh Buoy,Chime,Last Orders
Fathom,Ballast,Brass Hat,Bathy,Leadboots,Sounding Sal,Bilge,Deep Six,Airline Al,Pressure Drop
Carapace,Scuttle,Dung Ho,Elytra,Stagbeam,Weevil Knievel,Hardback,Click,June,Number One Hundred`.split('\n').flatMap(l => l.split(','));
// paint, trim, core light
const PAINT = [['#c8472e', '#e9dcc0', '#ffc24a'], ['#2f6f8f', '#e8c15a', '#6af0ff'], ['#d9a32b', '#33363c', '#ff6a3a'], ['#3f7f56', '#efe2c4', '#b8ff5a'], ['#e7e0d0', '#c8472e', '#5ad8ff'], ['#5a4a86', '#d9b45a', '#ff7ae0'], ['#33454f', '#e0763a', '#ffb03a'], ['#8f2f45', '#d8cdb8', '#ff9a7a'], ['#77a8a0', '#5a3a2c', '#fff07a'], ['#b7683a', '#2f4f58', '#7affc8']];
const KITS = ['tuff', 'vug', 'sliver', 'magna', 'pyx', 'lull', 'flint', 'bogg'];
export const ROBOTS = NAMES.map((name, i) => { const f = i / 10 | 0, k = i % 10, q = rng(4100 + i * 17), [fam, note, st] = FAM[f], p = PAINT[(k + f * 3) % 10], j = () => 1 + (q() - .5) * .12, num = String(i + 1).padStart(3, '0');
  const s = { ...st, w: st.w * j(), sp: st.sp * j(), ju: st.ju * j(), po: st.po * j() }; return { id: 'r' + num, num, bot: 1, fam: f, k, name, kind: `${fam} build, no. ${num}`, note, stone: p[0], band: p[1], gem: p[2], skin: k % 3 === 2 ? 'rust' : 'metal', eye: p[2], ...s, kit: KITS[(k + f) % 8], tier: 1 + Math.floor(i / 100 * 9.99) }; });
export const FAMILIES = FAM.map(f => [f[0], f[1]]);

// ---------- parts ----------
const RIV = (y, r, z, n = 5) => add(...[...Array(n)].map((_, i) => ball((i - (n - 1) / 2) * r, y, z, .022)));
const HANDS = [
  () => mix(.02, cyl(0, -.05, .02, .12, .07, .02), at(box(0, -.12, 0, .035, .14, .06, .015), -.1, -.12, .04, 0, -.25), at(box(0, -.12, 0, .035, .14, .06, .015), .1, -.12, .04, 0, .25)),   // claw
  () => mix(.02, at(cyl(0, 0, 0, .15, .23, .03), 0, -.18, .04, 0, 0, Math.PI / 2), cyl(0, -.04, 0, .08, .1, .02)),                                            // hammer
  () => mix(.02, cyl(0, -.04, .02, .13, .06, .02), (a, b, c) => { const t = clamp((-b - .08) / .32), r = .115 * (1 - t); return Math.max((Math.hypot(a, c - .02) - r - .014 * Math.sin(Math.atan2(c, a) * 2 + b * 40)) * .7, b + .06, -b - .42); }), // drill
  () => add(at(cyl(0, 0, 0, .2, .025, .01), 0, -.2, .04, 0, Math.PI / 2), cyl(0, -.04, .02, .09, .08, .02), at(cyl(0, 0, 0, .07, .06, .01), 0, -.2, .04, 0, Math.PI / 2)),   // disc
  () => mix(.05, egg(0, -.12, .03, .16, .17, .17), cap(.12, -.06, .1, .17, -.16, .18, .05), cyl(0, .0, 0, .13, .035, .015)),                               // mitt
  () => add(at(cut(ring(0, 0, 0, .14, .055, 2), box(0, -.2, 0, .3, .14, .3)), 0, -.24, .04, 0, Math.PI), cyl(0, -.04, .02, .1, .07, .02)),                     // magnet
  () => add(cyl(0, -.04, .02, .11, .06, .02), ...[-.09, 0, .09].map(x => cap(x, -.08, .03, x * 1.2, -.36, .08, .03, .02))),                                    // fork
  () => add(box(0, -.13, .03, .15, .13, .14, .035), box(0, .01, .02, .1, .04, .1, .01)) ];                                                                // block
const FEET = [
  () => mix(.02, box(0, -.02, .07, .14, .07, .22, .04), cyl(0, .07, -.02, .1, .05, .02)),
  () => add(at(cyl(0, 0, 0, .13, .1, .02), 0, .03, .14, 0, Math.PI / 2), at(cyl(0, 0, 0, .13, .1, .02), 0, .03, -.08, 0, Math.PI / 2), box(0, .06, .03, .07, .07, .16, .02)),   // rollers
  () => mix(.03, cyl(0, -.05, .02, .18, .04, .02), cyl(0, .04, 0, .07, .08, .02)),                                                                    // discs
  () => add(...[0, 2.1, 4.2].map(a => cap(0, .06, 0, Math.sin(a) * .2, -.06, Math.cos(a) * .2 + .03, .045, .03)), ball(0, .06, 0, .07)),               // tripod toes
  () => add(box(0, .02, .04, .1, .1, .26, .06), box(0, -.05, .04, .13, .035, .22, .02)) ];                                                                 // treads
const HEADS = [
  () => [mix(.04, egg(0, .16, 0, .3, .24, .28), cyl(0, .36, 0, .07, .08, .02), cyl(0, .02, 0, .22, .05, .02)), .5],                // pot
  () => [add(box(0, .18, 0, .27, .19, .23, .04), box(0, .39, -.02, .2, .03, .16, .01), mirror(cyl(.3, .18, 0, .05, .08, .02))), .48], // crate
  () => [add(cyl(0, .2, 0, .23, .17, .03), cyl(0, .4, 0, .27, .03, .01), cyl(0, .02, 0, .26, .03, .01), cyl(0, .48, 0, .09, .07, .02)), .6], // lamp housing
  () => [add(at(cyl(0, 0, 0, .24, .2, .03), 0, .2, 0, 0, Math.PI / 2), mirror(at(cyl(0, 0, 0, .29, .03, .01), .22, .2, 0, 0, Math.PI / 2))), .52], // spool
  () => [mix(.02, box(0, .16, .04, .16, .12, .26, .03), cap(0, .28, -.1, 0, .52, -.16, .02, .012), ball(0, .54, -.165, .035)), .62],  // surveyor
  () => [mix(.03, box(0, .13, 0, .34, .13, .22, .03), at(box(0, 0, 0, .1, .07, .2, .02), 0, .28, 0), box(0, .02, .16, .22, .06, .12, .02)), .4], // anvil
  () => [add(ball(0, .2, 0, .2), ring(0, .2, 0, .3, .035, 1), ring(0, .2, 0, .3, .02, 0)), .54],                                         // orb and rings
  () => [(a, b, c) => { const r = .16 + .16 * Math.pow(clamp((.42 - b) / .42), 1.7), d = Math.max(Math.hypot(a, c) - r, b - .42, -b - .02); return Math.min(d * .8, Math.hypot(a, b - .46, c) - .06); }, .56], // bell
  () => [add(cut(ball(0, .2, 0, .3), at(cyl(0, 0, 0, .19, .3, 0), 0, .22, .3, 0, 0, Math.PI / 2)), at(ring(0, 0, 0, .2, .035, 1), 0, .22, .24, 0, 0, Math.PI / 2), at(cyl(0, 0, 0, .18, .05, 0), 0, .22, .12, 0, 0, Math.PI / 2), mirror(at(cyl(0, 0, 0, .1, .05, .01), .3, .2, 0, 0, Math.PI / 2))), .54], // helmet
  () => [mix(.04, egg(0, .14, .04, .32, .17, .28), mirror(cap(.12, .24, .12, .26, .5, .22, .03, .015))), .54] ];                             // beetle
const TORSO = [
  a => [mix(.05, egg(0, .26, 0, .46 * a, .42, .42 * a), cyl(0, .26, 0, .475 * a, .045, .015), cyl(0, .66, 0, .2, .06, .02), at(cyl(0, 0, 0, .15, .05, .02), 0, .26, .42 * a, 0, 0, Math.PI / 2)), .56, .78],
  a => [add(box(0, .28, 0, .38 * a, .3, .28, .04), box(0, .56, 0, .44 * a, .05, .32, .015), box(0, .0, 0, .42 * a, .045, .3, .015), at(box(0, 0, 0, .05, .34, .03, .01), 0, .28, .28, 0, .75), at(box(0, 0, 0, .05, .34, .03, .01), 0, .28, .28, 0, -.75), RIV(.56, .16, .33)), .5, .66],
  a => [mix(.03, cyl(0, .28, 0, .24 * a, .28, .05), cyl(0, .54, 0, .3 * a, .04, .015), cyl(0, .04, 0, .3 * a, .04, .015), ...[0, 1, 2].map(i => cyl(0, .18 + i * .11, 0, .26 * a, .018, .005))), .36, .66],
  a => [add(cyl(0, .28, 0, .28 * a, .24, .02), cyl(0, .53, 0, .42 * a, .045, .02), cyl(0, .03, 0, .42 * a, .045, .02), ...[...Array(6)].map((_, i) => ring(0, .12 + i * .065, 0, .29 * a, .032, 1))), .48, .64],
  a => [mix(.03, box(0, .3, 0, .17 * a, .34, .13, .03), box(0, .6, 0, .28 * a, .05, .12, .02), cyl(0, .02, 0, .19, .06, .02), box(0, .34, .13, .09, .12, .04, .01)), .36, .72],
  a => [add(mix(.06, box(0, .44, 0, .56 * a, .19, .36, .05), box(0, .12, 0, .3 * a, .2, .26, .04)), box(0, -.06, 0, .42 * a, .07, .32, .02), RIV(.44, .2, .37, 5)), .66, .7],
  a => [add(at(ring(0, 0, 0, .34 * a, .085, 2), 0, .32, 0), at(ring(0, 0, 0, .34 * a, .035, 0), 0, .32, 0), ball(0, .32, 0, .16), cap(0, -.04, 0, 0, .66, 0, .055)), .48, .78],
  a => [(x, y, z) => { const r = (.2 + .3 * Math.pow(clamp((.62 - y) / .66), 2.1)) * a, d = Math.max(Math.hypot(x, z) - r, y - .62, -y - .04), l = Math.abs(y - .02) < .05 ? Math.hypot(Math.max(0, Math.abs(Math.hypot(x, z) - r) - .01), 0) - .02 : 9; return Math.min(d, l) * .75; }, .56, .68],
  a => [mix(.05, egg(0, .28, 0, .4 * a, .38, .34), cyl(0, .58, 0, .3 * a, .05, .02), mirror(cap(.17, .12, -.36, .17, .48, -.36, .12)), box(0, .22, .33, .13, .09, .05, .02), cyl(0, -.04, 0, .33, .05, .02)), .52, .7],
  a => [mix(.04, egg(0, .24, .04, .36 * a, .34, .3), cut(egg(0, .32, -.12, .5 * a, .42, .4), box(0, .5, -.4, .018, .6, .5), box(0, -.4, 0, 1, .42, 1))), .58, .78] ];
export function robotBody(f) { const q = rng(900 + +f.num * 31), a = q.r(.9, 1.12), [torso, tx, t1] = TORSO[f.fam](a), hd = q() < .62 ? f.fam : q.i(10), [hs, hh] = HEADS[hd](), stilt = f.fam === 4, low = f.fam === 5 || f.fam === 9, L = (stilt ? .4 : low ? .2 : .27) * q.r(.9, 1.15), R = stilt ? .05 : low ? .12 : .085, AR = (f.fam === 3 ? .4 : f.fam === 5 ? .34 : .29) * q.r(.92, 1.1), top = t1 - .06; const sx = { 0: .46, 1: .46, 2: .32, 3: .42, 4: .3, 5: .62, 6: .42, 7: .34, 8: .44, 9: .42 }[f.fam] * a + .02;
  const extra = []; const e = q.i(6); if (e === 0) extra.push(mirror(cyl(.2, .62, -.26, .05, .2, .015))); if (e === 1) extra.push(box(0, .34, -.36, .22, .2, .1, .03)); if (e === 2) extra.push(cap(.22, .5, -.2, .28, 1.0, -.26, .016, .01), ball(.28, 1.02, -.26, .04)); if (e === 3) extra.push(at(ring(0, 0, 0, .15, .03, 2), 0, .4, -.36)); if (e === 4) extra.push(mirror(at(box(0, 0, 0, .03, .18, .12, .01), .3, .42, -.28, .4))); const tt = extra.length ? add(torso, ...extra) : torso;
  return { bot: 1, hip: L * 1.82 + .07, torso: tt, tb: [Math.max(tx, .5) + .04, -.18, Math.max(t1, e === 2 ? 1.12 : .86)], head: [0, top + .04, .02], hs, hb: [.42, -.08, hh + .08, .36], visor: hd === 2 ? 4 : hd === 8 ? 1 : hd === 6 ? 1 : q.i(4), vz: [.27, .23, .235, .245, .3, .22, .2, .26, .13, .26][hd], vy: [.18, .2, .2, .2, .17, .14, .2, .2, .22, .15][hd], sh: [sx, top - .12, 0], arm: [AR, AR, .065 + (low ? .03 : 0), .055 + (low ? .03 : 0)], hand: HANDS[(+f.num * 3 + f.fam) % 8](), hs1: low ? 1.35 : 1.1, hbx: [.3, -.46, .16], leg: [L, L, R, R * .85], foot: FEET[(+f.num + (f.fam >> 1)) % 5](), tail: null, gems: [] }; }
