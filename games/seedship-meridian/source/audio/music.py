# Seedship Meridian music: a warm choir, radar pings and a slow engine. Original themes. Produced by Jack Orville Rose Jr
from synth import *
import json
from concurrent.futures import ProcessPoolExecutor
MODES = dict(dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], har=[0, 2, 3, 5, 7, 8, 11], maj=[0, 2, 4, 5, 7, 9, 11], lyd=[0, 2, 4, 6, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10], pen=[0, 2, 4, 7, 9, 12, 14])
def deg(root, mode, d): o, i = divmod(d, 7); return root+12*o+MODES[mode][i]
SOFT = ((1, 1), (2, .25), (4, .12)); LOW = ((1, 1), (2, .5), (3, .22), (4, .1)); BR = ((1, 1), (2, .8), (3, .6), (4, .35), (5, .2), (6, .1))
AH = ((700, 100, 1), (1150, 110, .6), (2600, 170, .22), (3300, 200, .1)); OO = ((340, 80, 1), (800, 90, .35), (2300, 150, .06), (3200, 200, .03)); OH = ((480, 90, 1), (880, 100, .55), (2500, 160, .12), (3200, 200, .05))
def ping(f, d=2.6): # one radar sweep: a pure tone, then its echo further off
    t = T(d); x = np.sin(2*np.pi*f*t)*np.exp(-t/.16)+.25*np.sin(2*np.pi*f*2.01*t)*np.exp(-t/.06); y = np.zeros(len(t))
    for k, g in ((0, 1), (.36, .42), (.72, .20), (1.08, .10)): i = int(k*SR); y[i:] += g*x[:len(x)-i]
    return y*np.minimum(1, t/.003)*np.minimum(1, (d-t)/.1)*.34
def pluck(f, d=.9, b=.5): # nylon string
    n = int(d*SR); p = int(SR/f); buf = rng.uniform(-1, 1, p); buf = np.convolve(buf, np.ones(3)/3, 'same'); out = np.zeros(n); from scipy.signal import lfilter
    e = np.zeros(n); e[:p] = buf; a = np.zeros(p+2); a[0] = 1; a[p] = -.5*.996; a[p+1] = -.5*.996; out = lfilter([1], a, e); return out*np.minimum(1, (d-np.arange(n)/SR)/.05)*.5*b
def engine(f, d):
    t = T(d); x = sum(np.sin(2*np.pi*f*h*t*(1+.0008*np.sin(2*np.pi*.3*t+h))+h)/h for h in (1, 2, 3)); return x*(.75+.25*np.sin(2*np.pi*t*2/d*4))*np.minimum(1, t/.2)*np.minimum(1, (d-t)/.2)*.10
def horn(f, d):
    n = int((d+.12)*SR); t = np.arange(n)/SR; br = np.minimum(1, t/.10)*np.minimum(1, np.maximum(0, (n/SR-t)/.12)); x = sum(np.sin(2*np.pi*f*h*t+.02*h*np.sin(2*np.pi*5.2*t)*np.minimum(1, t/.4))*np.exp(-(h-1)*(.42+.5*(1-br))) for h in range(1, 10)); return x*br*.16
def theme(a):
    name, bpm, root, mode, chords, tune, tune2, arp, bass, kit, run, pg = a; bars = 16; calm, tense, danger = [Track(bpm, bars) for _ in range(3)]; D = lambda d, o=0: deg(root+12*o, mode, d); tb = calm.b
    for b, c in enumerate(chords):
        for k, q in enumerate((c, c+2, c+4)): calm.add(choir(hz(D(q, 0)), 4*tb, .5, 1.1, OO if b % 4 < 2 else OH), b*4, .75, (-.55, .5, 0)[k], .55)
        calm.add(choir(hz(D(c, -1)), 4*tb, .5, 1.0, OO), b*4, .8, 0, .4); calm.add(engine(hz(D(c, -2)), 4*tb), b*4, 1.0, 0, .05)
        for (q, d) in pg[b % len(pg)]: calm.add(ping(hz(D(c+d, 2))), b*4+q, .55, .7*np.sin(b*2.1+q), .55)
        for (q, d, v) in arp: tense.add(pluck(hz(D(c+d, 1)), 1.0, .55), b*4+q, .75*v, .6*np.sin(b*1.7+q*2.1), .3)
        for (q, ln, d, v) in bass: tense.add(organ(hz(D(c+d, -1)), ln*tb*.8, LOW, .012, .07, .06), b*4+q, 1.0*v, 0, .1); tense.add(strings(hz(D(c+d, -1)), ln*tb*.7, .015, .06, 700), b*4+q, .8*v, .1, .1)
        I = {'k': lambda: drum(50, .7, 1.0), 't': lambda: tick(), 's': lambda: shaker(), 'm': lambda: drum(92, .5, .6), 'h': lambda: drum(140, .3, .5), 'c': lambda: crunch(.22, 900, 6500)}
        for (q, i, v) in kit[0]: tense.add(I[i](), b*4+q, v*.8, {'t': .4, 's': -.45, 'h': .35}.get(i, 0), .22)
        for (q, i, v) in kit[1]: danger.add(I[i](), b*4+q, v, {'t': .4, 's': -.45, 'm': .25, 'h': -.3}.get(i, 0), .26)
        for q in range(16): danger.add(strings(hz(D(c+run[(q+(b % 2)*8) % 16], 1)), tb*.2, .012, .06, 2600), b*4+q*.25, .62*(1.3 if q % 4 == 0 else 1), -.4+.8*(q % 2), .28)
        for k, q in enumerate((c, c+4, c+7)):
            for o, l in ((0, 1.6), (2, 1.4), (3.5, .4)): danger.add(horn(hz(D(q, 0)), l*tb*.9), b*4+o, .55, (-.5, .4, .1)[k], .4)
        for k, q in enumerate((c+7, c+9)): danger.add(choir(hz(D(q, 0)), 1.8*tb, .06, .35, AH), b*4+(0 if k == 0 else 2), .8, (-.4, .4)[k], .5)
    N = [(bt, ln, d) for bt, ln, d in tune]+[(bt+32, ln, d) for bt, ln, d in tune2]
    for bt, ln, d in N: calm.add(choir(hz(D(d, 1)), ln*tb*.96, .10, .5, AH), bt, 1.15, .05, .5); calm.add(horn(hz(D(d, 0)), ln*tb*.9), bt, .35, -.2, .5)
    for bt, ln, d in N[-7:]: danger.add(choir(hz(D(d, 2)), ln*tb*.9, .06, .4, AH), bt, .6, -.25, .5)
    S = [x.done(3.2) for x in (calm, tense, danger)]; rms = lambda x: np.sqrt((x**2).mean())
    for x, nm, g in zip(S, ('calm', 'tense', 'danger'), (1.0, .80, .90)): y = x*(.105*g/rms(x)); save(f'm_{name}_{nm}', np.tanh(y*1.05)/1.05, 112, norm=False, wrap=.25)
    print(name, flush=True); return name, dict(bpm=bpm, bars=bars, len=calm.n/SR)
P = [
 ('moss', 96, 50, 'maj', [0, 0, 3, 3, 5, 5, 4, 4, 0, 0, 3, 3, 1, 4, 0, 0], [(0, 2, 2), (2, 1, 4), (3, 1, 5), (4, 4, 4), (8, 2, 5), (10, 1, 4), (11, 1, 2), (12, 4, 3), (16, 2, 2), (18, 2, 0), (20, 2, 1), (22, 2, 2), (24, 6, 1)], [(0, 2, 4), (2, 1, 5), (3, 1, 7), (4, 4, 5), (8, 2, 7), (10, 1, 5), (11, 1, 4), (12, 4, 2), (16, 2, 3), (18, 2, 5), (20, 2, 4), (22, 2, 1), (24, 7, 0)],
  [(0, 0, 1), (.75, 4, .6), (1.5, 2, .8), (2.5, 4, .7), (3.25, 7, .6)], [(0, 1.4, 0, 1), (1.5, .5, 4, .7), (2, 1.4, 0, .9), (3.5, .5, 2, .6)], ([(0, 'k', .8), (2, 'k', .6), (1, 't', .5), (3, 't', .5), (1.5, 's', .4), (3.5, 's', .4)], [(0, 'k', 1), (1, 'm', .6), (2, 'k', .8), (2.75, 'k', .6), (3, 'm', .7)]), [0, 4, 7, 4, 2, 4, 7, 9, 0, 4, 7, 4, 8, 7, 4, 2], [[(0, 4)], [(2, 0)], [(0, 7)], []]),
 ('glass', 104, 45, 'phr', [0, 0, 1, 1, 0, 0, 6, 6, 3, 3, 1, 1, 5, 1, 0, 0], [(0, 3, 4), (3, 1, 5), (4, 2, 4), (6, 2, 3), (8, 1.5, 5), (9.5, .5, 4), (10, 2, 3), (12, 4, 1), (16, 3, 4), (19, 1, 7), (20, 4, 6), (24, 6, 4)], [(0, 3, 7), (3, 1, 8), (4, 2, 7), (6, 2, 5), (8, 2, 6), (10, 2, 5), (12, 4, 4), (16, 2, 5), (18, 2, 3), (20, 2, 1), (22, 2, 2), (24, 7, 0)],
  [(0, 0, 1), (.5, 1, .5), (1, 4, .8), (1.75, 1, .6), (2.5, 7, .8), (3.25, 5, .6)], [(0, .9, 0, 1), (1.75, .5, 1, .8), (2.25, .7, 0, .8), (3.25, .6, 4, .7)], ([(0, 'k', .8), (1.75, 'h', .7), (2.5, 'h', .7), (3, 'k', .5), (1, 's', .6), (2, 's', .6), (3.5, 's', .6)], [(0, 'k', 1), (.75, 'h', .8), (1.5, 'k', .8), (2, 'c', .6), (2.5, 'h', .8), (3, 'k', .8), (3.5, 'm', .8)]), [0, 1, 4, 1, 0, 1, 5, 4, 0, 1, 4, 7, 8, 7, 5, 1], [[(1, 7)], [], [(0, 4), (3, 5)], []]),
 ('isles', 112, 47, 'lyd', [0, 1, 0, 1, 4, 4, 5, 5, 0, 1, 2, 2, 3, 4, 0, 0], [(0, 1, 4), (1, 1, 5), (2, 2, 6), (4, 2, 7), (6, 2, 5), (8, 3, 4), (11, 1, 2), (12, 4, 3), (16, 1, 4), (17, 1, 5), (18, 2, 8), (20, 4, 6), (24, 7, 5)], [(0, 2, 9), (2, 2, 7), (4, 2, 8), (6, 2, 5), (8, 2, 7), (10, 2, 4), (12, 4, 6), (16, 2, 5), (18, 1, 4), (19, 1, 2), (20, 4, 3), (24, 7, 0)],
  [(i*.5, [0, 4, 7, 9, 7, 4, 2, 4][i], .8 if i % 2 == 0 else .5) for i in range(8)], [(0, 1.9, 0, 1), (2, .9, 4, .8), (3, .9, 2, .7)], ([(0, 'k', .8), (1.5, 'k', .5), (2, 'k', .7), (1, 't', .5), (3, 't', .5), (.5, 's', .4), (2.5, 's', .4)], [(0, 'k', 1), (1, 'c', .6), (1.5, 'k', .6), (2, 'k', .9), (3, 'c', .6), (3.5, 'm', .8)]), [0, 2, 4, 7, 9, 7, 4, 2, 0, 2, 4, 6, 8, 6, 4, 2], [[(0, 7), (2, 4)], [(1, 9)], [], [(3, 4)]]),
 ('ice', 118, 43, 'min', [0, 0, 5, 5, 3, 3, 6, 6, 0, 0, 5, 5, 3, 4, 0, 0], [(0, 4, 4), (4, 2, 3), (6, 2, 2), (8, 4, 4), (12, 4, 2), (16, 2, 5), (18, 2, 4), (20, 2, 2), (22, 2, 3), (24, 7, 1)], [(0, 4, 7), (4, 2, 6), (6, 2, 5), (8, 4, 7), (12, 4, 4), (16, 2, 8), (18, 2, 7), (20, 2, 5), (22, 2, 4), (24, 7, 0)],
  [(i*.5, [0, 7, 4, 7, 2, 7, 4, 9][i], .7 if i % 2 == 0 else .4) for i in range(8)], [(i*.5, .42, 0 if i % 4 < 3 else 4, .9 if i % 2 == 0 else .55) for i in range(8)], ([(0, 'k', .9), (1, 'h', .5), (2, 'k', .9), (3, 'h', .5), (.5, 't', .5), (1.5, 't', .5), (2.5, 't', .5), (3.5, 't', .5)], [(0, 'k', 1), (1, 'c', .7), (1.5, 'k', .7), (2, 'k', 1), (3, 'c', .7), (3.5, 'm', .7)]), [0, 4, 7, 11, 7, 4, 0, 4, 2, 4, 7, 9, 7, 4, 2, 4], [[(0, 11)], [(0, 9), (1.5, 7)], [], []]),
 ('ember', 130, 45, 'har', [0, 0, 5, 5, 3, 3, 4, 4, 0, 5, 3, 4, 1, 4, 0, 4], [(0, 2, 7), (2, 1, 8), (3, 1, 9), (4, 4, 7), (8, 2, 5), (10, 2, 7), (12, 4, 4), (16, 2, 5), (18, 2, 7), (20, 2, 9), (22, 2, 8), (24, 3, 7), (27, 4, 6)], [(0, 3, 9), (3, 1, 8), (4, 4, 7), (8, 3, 8), (11, 1, 7), (12, 4, 5), (16, 2, 7), (18, 2, 8), (20, 2, 9), (22, 2, 11), (24, 7, 7)],
  [(i*.5, [0, 7, 4, 9, 7, 11, 9, 6][i], .8) for i in range(8)], [(0, .45, 0, 1), (.75, .2, 0, .7), (1, .45, 4, .8), (2, .45, 0, 1), (2.75, .2, 0, .7), (3, .45, 6, .8), (3.5, .4, 4, .7)], ([(0, 'k', 1), (1, 'm', .7), (2, 'k', 1), (3, 'm', .7), (.5, 't', .5), (1.5, 't', .5), (2.5, 't', .5), (3.5, 's', .6)], [(0, 'k', 1), (.5, 'k', .7), (1, 'c', .8), (2, 'k', 1), (2.5, 'k', .8), (3, 'c', .8), (3.5, 'm', .9), (3.75, 'm', .7)]), [0, 4, 7, 11, 9, 7, 4, 2, 0, 4, 6, 8, 11, 8, 6, 4], [[(0, 7)], [(0, 7)], [(0, 9)], [(0, 11), (2, 9)]])]
def small(k):
    if k == 'menu':
        t = Track(66, 8); root, mode = 50, 'maj'; D = lambda d, o=0: hz(deg(root+12*o, mode, d))
        for b, c in enumerate([0, 5, 3, 4, 0, 2, 3, 4]):
            for j, q in enumerate((c, c+2, c+4)): t.add(choir(D(q), 4*t.b, .8, 1.4, OO), b*4, .8, (-.6, .5, 0)[j], .6)
            t.add(choir(D(c, -1), 4*t.b, .8, 1.2, OO), b*4, .8, 0, .4)
            for q in range(4): t.add(pluck(D(c+[0, 4, 7, 9][q], 1), 1.6, .4), b*4+q, .7, .6*np.sin(b+q), .5)
            if b % 2 == 0: t.add(ping(D(c+4, 2)), b*4+2, .5, .6, .7)
        for b, l, d in [(0, 3, 2), (3, 1, 4), (4, 4, 5), (8, 2, 4), (10, 2, 2), (12, 4, 1), (16, 3, 2), (19, 1, 4), (20, 4, 6), (24, 2, 5), (26, 2, 4), (28, 3.6, 1)]: t.add(choir(D(d, 1), l*t.b*.95, .2, .8, AH), b, .9, 0, .55)
        save('m_menu', np.tanh((lambda x: x*.095/np.sqrt((x**2).mean()))(t.done(3.4))), 112, norm=False, wrap=.25); return 'menu', dict(bpm=66, bars=8, len=t.n/SR)
    if k == 'victory':
        t = Track(92, 8); root = 50; D = lambda d, o=0: hz(deg(root+12*o, 'maj', d))
        for b, c in enumerate([0, 3, 4, 0, 5, 3, 4, 0]):
            for j, q in enumerate((c, c+2, c+4, c+7)): t.add(choir(D(q), 3.8*t.b, .12, 1.0, AH), b*4, .8, (-.5, .4, 0, .2)[j], .5); t.add(horn(D(q), 3.5*t.b), b*4, .4, (.5, -.4, 0, -.2)[j], .4)
            t.add(drum(52, .8, 1), b*4, .8); t.add(drum(52, .8, 1), b*4+2, .5)
            for q in range(8): t.add(pluck(D(c+[0, 2, 4, 7, 9, 7, 4, 2][q], 1), .8, .6), b*4+q*.5, .7, .6*np.sin(q), .3)
        for b, l, d in [(0, 1.5, 4), (1.5, .5, 5), (2, 2, 7), (4, 3, 9), (7, 1, 8), (8, 2, 8), (10, 2, 6), (12, 4, 7), (16, 2, 9), (18, 2, 7), (20, 3, 5), (23, 1, 6), (24, 2, 8), (26, 2, 6), (28, 3.6, 7)]: t.add(choir(D(d, 1), l*t.b*.95, .06, .6, AH), b, 1.0, 0, .5)
        save('m_victory', np.tanh((lambda x: x*.11/np.sqrt((x**2).mean()))(t.done(3))), 112, norm=False, wrap=.25); return 'victory', dict(bpm=92, bars=8, len=t.n/SR)
    t = Track(60, 5); D = lambda d, o=0: hz(deg(47+12*o, 'min', d))
    for b, c in enumerate([0, 5, 3, 0]): [t.add(choir(D(q), 3.6, .3, 1.4, OO), b*4, .8, p, .6, False) for q, p in ((c, -.4), (c+2, .4), (c+4, 0))]; t.add(ping(D(c+4, 1)), b*4+1, .5, 0, .6, False)
    for b, l, d in [(0, 3, 4), (3, 1, 3), (4, 3, 2), (8, 2, 3), (10, 2, 1), (12, 4, 0)]: t.add(choir(D(d, 1), l*.95, .2, .8, AH), b, .8, 0, .5, False)
    save('m_over', np.tanh((lambda x: x*.09/np.sqrt((x**2).mean()))(t.done(3))), 112, norm=False); return 'over', dict(bpm=60)
if __name__ == '__main__':
    with ProcessPoolExecutor(2) as ex: R = dict(list(ex.map(small, ['menu', 'victory', 'over']))+list(ex.map(theme, P)))
    json.dump(R, open('../game/src/data/music.json', 'w')); print(R)
