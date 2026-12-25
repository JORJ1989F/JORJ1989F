// Street Hoarding - lamps on wet streets. New idea: awnings that throw you upward.
import { build } from './build.js';
export default [
build('1-1', 'Posted Bills', 'climb', { st: 'plank', time: 100, w: [-3, 50], h: [-4, 32] }, (b) => {
  const s1 = b.g(-3, 13, 0, { st: 'ground' }), s2 = b.g(15.6, 32, 0, { st: 'ground' }), s3 = b.g(35, 50, 0, { st: 'ground' });
  b.start(s1, 0); b.say(1, 0, 'run'); b.s(7, 8.3, 0, 1.1); b.say(5.4, 0, 'jump'); b.r(s1, 2, 6, 5); b.ra(12.4, 0, 16.2, 0, 5, 1.8);
  b.s(22, 23.4, 0, 1.4); b.s(23.4, 24.8, 0, 2.6); b.r(s2, 17, 21, 5); b.x(24.1, 2.6); b.e('buggy', s2, 28); b.say(27, 0, 'stomp'); b.ra(31.6, 0, 35.4, 0, 5, 2.2); b.c(s3, 37);
  const f1 = b.g(33, 49, 4.2), f1b = b.g(22, 30, 4.2); b.l(47, s3, f1); b.say(45.6, 0, 'climb'); b.r(f1, 36, 45, 7); b.r(f1b, 24, 29, 4);
  const f2 = b.g(20, 40, 8.4, { y1: 9.4 }); b.l(23, f1b, f2); b.roll('spool', 39, 13.6, -1, 4.2, { mode: 'alt', ya: 3, yb: 14, p: 2 }); b.say(27, 8.6, 'hop'); b.r(f2, 26, 37, 8); b.c(f1b, 27, -1);
  const f3 = b.g(31, 49, 13.6), f3b = b.g(43, 49, 10.4); b.l(38.6, f2, f3); b.x(47.5, f3b); b.ra(41, 10, 44, 10.4, 3, 1); b.e('buggy', f3, 44); b.p('hat', 47.6, f3);
  const f4 = b.g(14, 34, 17.8); b.l(33, f3, f4); b.c(f4, 31, -1); b.g(17, 21, 20.4); b.r(f4, 17, 30, 9); b.e('buggy', f4, 20); b.roll('spool', 15, 22, 1, 5, { ya: 15, yb: 23, p: 1 });
  const f5 = b.g(4, 11, 19.6), f6 = b.g(-2, 9, 23.8); b.ra(10.5, 19.6, 14.5, 17.8, 4, 1.5); b.l(5, f5, f6); b.x(-1, f6); b.r(f6, 0, 8, 6);
  const f7 = b.g(11.6, 30, 24.6); b.awn(12, 15, 25.6); b.say(9, 23.8, 'awning'); b.g(12.5, 17, 30.2, { st: 'beam' }); b.ra(13.5, 27, 13.5, 30, 4, 0); b.g(20, 34, 28.6, { st: 'beam' }); b.goal(28.6, 32); b.r(f7, 18, 28, 6);
}),
build('1-2', 'Coal Chute Alley', 'belt', { st: 'plank', time: 110, w: [0, 40], h: [-4, 40] }, (b) => {
  const s = b.g(0, 40, 0, { st: 'ground' }); b.start(s, 2); b.say(4, 0, 'belt'); b.r(s, 5, 12, 5);
  const c1 = b.g(9, 26, 1.6, { v: 2.6 }), d1 = b.g(29, 40, 2.4); b.s(9, 9.8, 0, 1.0); b.r(c1, 11, 24, 7); b.fall('coal', 14, 9, 2.6, { ya: -1, yb: 5 }); b.fall('coal', 21, 9, 2.6, { p: 1.3, ya: -1, yb: 5 }); b.x(20, s);
  b.awn(33, 36, 3.4); b.ra(34.5, 5, 34.5, 9, 4, 0); const e1 = b.g(28.5, 32, 7.6), e2 = b.g(37, 40, 8.4); b.p('hat', 38.8, e2); b.c(e1, 30, -1);
  const c2 = b.g(10, 26.5, 9, { v: 2.4 }); b.fall('coal', 13, 16, 2.4, { ya: 5, yb: 12 }); b.fall('coal', 18, 16, 2.4, { p: 0.8, ya: 5, yb: 12 }); b.fall('coal', 23, 16, 2.4, { p: 1.6, ya: 5, yb: 12 }); b.r(c2, 12, 25, 7); b.say(26, 9, 'against');
  const d2 = b.g(0, 7.5, 9.6); b.r(d2, 2, 6, 3); b.c(d2, 5); b.e('hotpot', d2, 2.4, { d: 1 }); b.x(1, 6.6); b.g(0, 2, 6.6);
  b.awn(4, 7, 11.2, 21); const c3 = b.g(8.5, 22, 15.6, { v: -2.6 }), c4 = b.g(24, 34, 17.2, { v: 3 }); b.e('gull', 0, 16, { r: 4 }); b.L.e.at(-1)[2] = 20; b.r(c3, 10, 21, 6); b.ra(21.6, 15.8, 24.4, 17.2, 3, 1.5); b.fall('coal', 27, 25, 2, { ya: 13, yb: 21 }); b.fall('coal', 31, 25, 2, { p: 1, ya: 13, yb: 21 });
  const d3 = b.g(36, 40, 18); b.c(d3, 38, -1); const f1 = b.g(28, 40, 22.2); b.l(39, d3, f1); b.e('buggy', f1, 33); b.r(f1, 29, 37, 5);
  const c5 = b.g(12, 26, 23.4, { v: 3 }); b.roll('drum', 13, 27.8, 1, 2.8, { mode: 'keep', ya: 20, yb: 28 }); b.r(c5, 14, 24, 6); const d4 = b.g(4, 9.6, 24); b.x(5, d4); b.awn(9, 11.6, 25.8, 23); b.L.s ||= [];
  const f2 = b.g(0, 8, 30.6), f3 = b.g(13, 28, 31.4); b.c(f3, 15); b.r(f2, 1, 7, 5); b.p('magnet', 1.4, f2); b.e('buggy', f3, 22); b.r(f3, 17, 27, 6); const f4 = b.g(26, 38, 35.6); b.l(27, f3, f4); b.e('hotpot', f4, 33); b.goal(f4, 36.6);
}),
build('1-3', 'Hot Rivets', 'rivet', { st: 'beam', time: 120, w: [-22, 22], h: [-4, 26] }, (b) => {
  const s = b.g(-22, 22, 0, { st: 'ground' }); b.start(s, 0); b.say(0, 0, 'joints'); b.r(s, -8, -3, 4); b.r(s, 3, 8, 4); b.c(s, 0);
  const l1 = b.g(-21, -9, 4.2), m1 = b.g(-6, 6, 4.2), r1 = b.g(9, 21, 4.2); b.l(-12, s, l1); b.l(12, s, r1); b.j(l1, -20); b.j(r1, 20); b.e('hotpot', l1, -15); b.e('hotpot', r1, 15); b.j(m1, 0); b.r(m1, -4, 4, 5); b.ra(-9.2, 4.2, -5.8, 4.2, 4, 1.5); b.ra(5.8, 4.2, 9.2, 4.2, 4, 1.5);
  const l2 = b.g(-18, -5, 8.4), r2 = b.g(5, 18, 8.4); b.l(-16, l1, l2); b.l(16, r1, r2); b.r(l2, -14, -6, 5); b.r(r2, 6, 14, 5); b.e('buggy', l2, -9); b.e('buggy', r2, 9); b.roll('pipe', -5.6, 15.6, -1, 4.4, { p: 1.5, ya: 2, lad: 0.4 }); b.roll('pipe', 5.6, 15.6, 1, 4.4, { p: 3.5, ya: 2, lad: 0.4 });
  const m2 = b.g(-3, 3, 10.4); b.ra(-5, 8.6, -3, 10.4, 2, 1); b.p('hat', 0, m2); const l3 = b.g(-21, -7, 12.6), r3 = b.g(7, 21, 12.6); b.l(-7.8, l2, l3); b.l(7.8, r2, r3); b.j(l3, -19.5); b.j(r3, 19.5); b.c(m2, 1.6); b.e('gull', 0, 0, { r: 5 }); b.L.e.at(-1)[2] = 19.5; b.x(-21, 8.4); b.g(-22, -20.2, 8.4); b.x(21, 8.4); b.g(20.2, 22, 8.4);
  const t = b.g(-6, 6, 15.6); b.awn(-13, -10.4, 13.6, 24); b.awn(10.4, 13, 13.6, 24); b.j(t, -5); b.j(t, 5); b.r(t, -3, 3, 5); const t2 = b.g(-16, -10, 19), t3 = b.g(10, 16, 19); b.x(-15, t2); b.r(t3, 11, 15, 4); b.p('life', 15, t3); const g = b.g(-2.6, 2.6, 19.4); b.l(0, t, g); b.goal(g, 1.6);
}),
build('1-4', 'Bucket and Pulley', 'hoist', { st: 'plank', time: 130, w: [-2, 150], h: [-4, 38] }, (b) => {
  const s = b.g(-2, 12, 0, { st: 'ground' }); b.start(s, 1); b.say(8, 0, 'bucket'); b.r(s, 3, 9, 4); b.loop(12.6, 0.2, 15, 4, 1.9, { st: 'bucket' }); const a1 = b.g(16, 24, 5), a2 = b.g(2, 11.4, 9.5); b.r(a1, 17, 23, 4); b.e('buggy', a1, 20); b.x(23.4, a1); b.r(a2, 4, 10, 4); b.p('hat', 3, a2); b.fall('brick', 19, 13, 2.8, { ya: 3, yb: 9 });
  const a3 = b.g(16, 26, 13.8); b.c(a3, 17.4); b.r(a3, 19, 25, 4); b.loop(27, 29, 12, 4, 2.1, { st: 'bucket' }); b.loop(31.4, 12, 29, 4, 2.1, { st: 'bucket' }); b.say(25, 13.8, 'updown'); const a4 = b.g(34.4, 40, 17); b.x(39.4, a4); b.r(a4, 35, 38, 3); b.e('gull', 0, 24, { r: 4 }); b.L.e.at(-1)[2] = 22;
  const a5 = b.g(35, 47, 25); b.c(a5, 38); b.r(a5, 40, 45, 4); b.say(42, 25, 'chase'); // the hoarding is eaten from behind, on the beat
  const X = [[48.6, 58, 25], [61, 68, 26], [70.4, 76, 28], [79, 88, 25.4], [91, 97, 27.2], [100, 109, 24.6], [111.6, 116, 26.8], [118.6, 123, 29], [126, 136, 26], [139, 150, 27.4]].map(([a, z, y]) => b.g(a, z, y)); for (const g of X) b.r(g, g[0] + 1, g[2] - 1, 4);
  b.s(83, 84.2, 25.4, 26.6); b.e('buggy', X[5], 105); b.awn(131, 133.6, 27.2, 22); const top = b.g(127, 137, 32.2); b.x(135, top); b.r(top, 128, 134, 4); b.s(63.6, 64.8, 26, 27.2); b.chase({ ax: 'x', dir: 1, at: 49.4, s: 38, e: 141, v: 5.7, lag: 13, gate: 1 }); b.goal(X[9], 147); b.f(113.8, 30.4);
}),
build('1-5', 'The Gobbler', 'boss', { st: 'plank', time: 150, w: [-2, 62], h: [-4, 22] }, (b) => {
  const s = b.g(-2, 14, 0, { st: 'ground' }); b.start(s, 1); b.r(s, 4, 12, 5); const a = b.g(11, 24, 4.2); b.l(13, s, a); b.e('buggy', a, 19); b.r(a, 15, 22, 5); const c = b.g(8, 20, 8.4); b.l(18.8, a, c); b.fall('brick', 12, 16, 2.4, { ya: 5, yb: 12 }); b.r(c, 9, 17, 5); b.x(8.6, 0); b.awn(9, 11.6, 9.6, 21); b.x(4, 14); b.g(1, 7, 14);
  const d = b.g(14, 27, 13.6); b.p('hat', 15, d); b.r(d, 17, 25, 5); b.e('hotpot', d, 22); const e = b.g(29.6, 38, 10); b.r(e, 31, 36, 4); b.c(e, 36); const f = b.g(38, 62, 4, { st: 'ground' }); b.boss('gobbler', 40, 61, 4); b.g(41, 44, 7); b.g(57, 60, 7); b.p('hat', 42.5, 7); b.x(58.5, 7); b.say(43, 4, 'valve');
}),
];
