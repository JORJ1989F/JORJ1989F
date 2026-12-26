// Gorge Nurse. Produced by Jack Orville Rose Jr
// Rope Canopy. The rule: feet off the ground, swing.
const P = { place: 'canopy', thick: 1.5, surf: 'wood' };
export default [
  { ...P, id: '1-1', name: 'First Swing', idea: 'One vine at a time', make(b) {
    b.g(13).hint(1, 'move').hint(8, 'jump', 9).m(4, 7).gap(2.6).g(7, 0.4).m(3, 2).gap(2.8).g(5, 1).deco('lamp', 1).m(3, 1);
    b.hint(-3, 'vine', 14).gap(7, 0.2); b.v(-3.5, 6); b.g(10).m(5, -6, 2.6, { arc: -1.1, w: 5 }).ck(-7).f('mossback', -3.5).m(3, -4);
    b.gap(7.4, 0.6); b.v(-3.7, 6.4).D(-9.4, 5.4, 3.2).b(-7.8, 6.6); b.g(6);
    b.hint(-4, 'knife', 8).curtain(-1).bag(-4.4, 2.7).g(7, -0.6).m(4, 1).D(1.5, -4.2, 0.01);
    b.gap(1.6).g(4, 1.6).gap(1.6).g(4, 1.6).gap(1.8).g(5, 1.6).m(3, -3.5).ck(-2.5);
    b.gap(12, -1); b.v(-9.2, 7).v(-2.8, 7, {}); b.m(4, -9, 3.4, { w: 6, arc: 1 }); b.g(8).heart(-2.2, 1);
    b.gap(3.2, 0.5).g(3).gap(3.4, 0.4).g(3).f('hushmoth', 1.6, 1.4, { o: { amp: 1.3 } }).m(1, 1.6, 2.8).gap(3.4, -0.6).g(9);
    b.D(-9.8, -4.4, 8.8).b(-4.6, -3.4).D(1.6, -3, 2.2).D(4.8, -1.2, 1.4);
    b.ck(-1.6).gap(7, 0); b.v(-3.5, 6.5); b.d(2.6, 0.8).m(2, -2).gap(7.6, 0.6); b.v(-3.8, 6.8); b.d(2.6).gap(8, 1.2); b.v(-4.2, 7.4).m(4, -7, 3.2, { arc: -1 }); b.g(12).b(-10.4, 5.2).v(-10.6, 4.5, { low: 3.2 }).goal(-3); } },
  { ...P, id: '1-2', name: 'Cut and Cross', idea: 'Cut a rope, make a bridge', make(b) {
    b.g(11).m(3, 6).hint(5, 'rope', 9).gap(0.2).drop(6, 5.2).m(4, -5, 6.2).gap(0.2).g(7).f('mossback', -3).gap(3).g(5, 1.2).ck();
    b.gap(0.2).drop(7, 6, { rx: -1.4 }).gap(0.2).g(3).f('nutkin', -1, 0).m(3, -8, 1).curtain(-2.4);
    b.g(5, 2.2).gap(6.6, -0.4); b.v(-3.3, 6.2); b.g(4).curtain(-0.9).bag(-2.6, 3).D(-3.6, 5.4, 3).b(-2, 6.4).v(-6.6, 3.2, { low: 4.4 });
    b.g(6, -1).gap(3.6).g(3.4).curtain(-1).gap(3.6, 0.6).g(6).f('nutkin', -1.2).ck(-4.6);
    b.gap(0.2).drop(5, 5.4).drop(5, 5.4, { rx: -1.2 }).m(5, -9.4, 1).gap(0.2).g(6, 1).q(-2.8, -3.2, 'strainer').D(-4.2, -4.6, 4).D(1.4, -3, 2).D(4.2, -1.4, 1.6);
    b.gap(7.4, 0.6); b.v(-3.7, 6.6).f('hushmoth', -1, 3.2, { o: { amp: 1.2 } }); b.g(8).f('mossback', -4).m(4, -6).ck();
    b.gap(2.6).g(3, 1.6).curtain(-0.6).gap(2.4).g(3, 1.6).gap(2.6).g(9, 1.4).f('nutkin', -1.6, 0).bag(-7, 3).heart(-4.8);
    b.gap(0.2).drop(4.4, 5).gap(2.6).drop(4.4, 5.2, { rx: -3.6 }).m(3, -4).gap(0.2).g(5).f('hushmoth', -9, 3.4).b(-14.8, 3.4).ck();
    b.gap(13, -1.4); b.v(-10, 7, {}).v(-3, 7, {}); b.m(3, -7.8, 3.6); b.g(6).curtain(-2, 3.2, { hp: 1 }).f('nutkin', -0.7).gap(0.2).drop(7, 6).gap(0.2).g(11).D(-9, 3.2, 3).D(-5, 5.6, 2.4).b(-3.8, 6.8).goal(-3); } },
  { ...P, id: '1-3', name: 'Long Lines', idea: 'Ride the line, jump off when it matters', make(b) {
    b.g(9).m(2, 5).s(5, 2).g(4).hint(-5, 'zip', 9).zip(24, -7).m(8, -20, 6.4, { w: 15, dh: -4.6 }).g(8).ck(-6).f('mossback', -3).gap(3.4, 0.8).g(5).st(3, 2.4, 1.7);
    b.zip(26, -6).f('hushmoth', -13, 5.2, { o: { amp: 1.6 } }).m(3, -9, 4.4).m(3, -20, 7).g(6).b(-3, -3.3).D(-7.2, -4.4, 6);
    b.D(0.4, -3, 1.8).D(3, -1.4, 1.6).gap(6.8, 0.8); b.v(-3.4, 6.4); b.g(4).st(3, 2.2, 2).ck(-0.9);
    b.zip(15, -3, { up: 2.6, stay: true }).way(14, -2).gap(17, -4.4).zip(16, -4, { dx: 0.4, up: 3.4 }).m(4, -30, 5.8, { w: 5 }).m(4, -12, 4.2, { w: 8, dh: -2 }).g(7).f('nutkin', -1.5).heart(-3.6);
    b.gap(3.6, 1).g(3).gap(3.8, 1).g(3).f('hushmoth', -4.6, 2).st(2, 2.4, 2.2).D(-5.8, 2.8, 2.2).D(-10.4, 5, 2.8).b(-9, 6.2).ck(-1);
    b.zip(30, -8).d(0.01, 0, {}).m(3, -26, 9.6).m(3, -18, 7.4).m(3, -8, 4.4).f('hushmoth', -21, 8, { o: { amp: 1.4 } }).f('hushmoth', -12.4, 5.6, { o: { amp: 1.4 } });
    b.g(7).f('mossback', -3).st(3, 2.4, 2.1).ck(-1).zip(13, -3, { stay: true }).way(12, -2).gap(21, -3.4); b.v(-5.2, 7, { low: 1 }).m(3, -7.6, 3.8); b.g(6).gap(2.4).g(3, 1.8).b(-1.5, -4).D(-3, -5.2, 3).D(1, -3.6, 1.8).D(3.6, -1.6, 1.4).gap(6).g(0.01).g(3).zip(22, -6, { up: 2.6 }).m(6, -18, 6, { w: 14, dh: -3.6 }).g(12).goal(-4); } },
  { ...P, id: '1-4', name: 'Wind in the Vines', idea: 'Vines that swing by themselves', make(b) {
    const W = (o = {}) => ({ amp: 0.82, per: 3.1, ...o }); b.g(10).m(3, 5).hint(4, 'wind', 10).vs(1, 9.4, 7, W()).g(6).ck(-3).vs(2, 7, 7, W({ dph: 0.5 })).m(5, -11.5, 3.6, { w: 8, arc: -0.8 }).g(5);
    b.f('nutkin', -0.8).gap(3.4, 1.2).g(4).D(-3.2, 3.4, 2.4).D(-7, 5.4, 2.2).b(-6, 6.5).vs(3, 6.8, 7.4, W({ dph: 0.5, rise: 0.6 })).m(3, -17, 4.2).m(3, -10, 4.8).g(7).ck(-5).heart(-3).f('mossback', -2.6);
    b.st(2, 3, 1.6).curtain(-0.8).g(4).vs(2, 7.6, 7, W({ per: 2.8, dph: 0.5 })).f('hushmoth', -7.6, 5.4, { o: { amp: 1.5 } }).g(3.4).vs(1, 8, 6, W({ per: 2.6 })).g(6).ck(-4).f('nutkin', -1);
    b.gap(3.4, -1).d(2.4).b(-1.2, -4).D(-2.8, -5.2, 3.2).D(1.4, -3.4, 1.6).gap(3.4, -0.4).d(2.4).gap(3.6, 0.8).g(4);
    b.vs(4, 6.6, 7.6, W({ dph: 0.25, per: 3.4 })).m(4, -24, 4).m(4, -16, 4).m(4, -9, 4).g(6).ck(-4.4).bag(-2, 3);
    b.vs(1, 8, 7, {}).d(2.2, 0.4).vs(2, 7.2, 6.8, W({ per: 2.9 })).d(3).vs(2, 7.8, 8, W({ amp: 0.95, per: 3 })).D(-9, 6.4, 2.6).b(-7.8, 7.4).g(12, 0.6).goal(-3); } },
  { ...P, id: '1-5', name: 'The Falling Tree', idea: 'The giant tree comes down behind you', wow: true, make(b) {
    b.g(12).m(3, 5).hint(6, 'run', 9).ck(-3).chase({ v: 6.1, lead: 15, dx: 2, kind: 'tree' }).gap(3).g(7, 0.5).m(3, -5).gap(3.2).g(5, 1).curtain(-1.6).gap(2.8, -1).g(6);
    b.vs(1, 7.6, 6.4).g(5).f('mossback', -2).gap(3.4, -0.8).g(4).gap(3.6, -0.8).g(4).m(3, -11, 2.6).st(2, 2.6, 1.5).ck(-1.2).zip(20, -6).m(5, -16, 5.6, { w: 11, dh: -3.4 }).g(6);
    b.vs(2, 7, 7).m(4, -11, 3.8).g(4).curtain(-1.4).b(-5, 5).gap(3, 0.8).g(3).gap(3, 0.8).g(3).gap(3.2, -1.2).g(8).ck(-5.5).f('mossback', -3);
    b.cr(4, 2.4, 2.6, 0).gap(2.4).g(4).vs(1, 8, 7).d(2.4, 0.4).vs(1, 8, 7).d(2.4, 0.4).m(3, -11, 3.6).gap(2.8).g(5, -1).curtain(-1).heart(-3).ck(-4);
    b.zip(24, -7).f('hushmoth', -12, 6.4, { o: { amp: 0.9 } }).b(-19, 9.4).m(4, -9, 4, { w: 6, dh: -1.6 }).g(5).cr(3, 2.2, 2.8, 0.7).gap(2.4).g(4).vs(3, 7, 7.4).m(6, -17, 3.8, { w: 13 }).g(4).gap(3.4).g(4, 0.6).b(-2, 5.2).v(-4.4, 4, { low: 3.6 }).gap(3.4).g(3, 0.6).zip(18, -5).g(14).goal(-4); } },
  { ...P, id: '1-B', name: 'Old Tangle', idea: 'A python with a thorn', noTime: true, boss: { t: 'tangle', x0: 6, x1: 34, y: 0 }, make(b) {
    b.g(5.6).gap(1.4).d(7).m(3, -5).gap(6.4); b.v(-3.2, 6.6); b.d(7, 0).D(-5, 3.3, 3); b.gap(6.4); b.v(-3.2, 6.6); b.d(7).gap(1.4).g(6).goal(200); } } ];
