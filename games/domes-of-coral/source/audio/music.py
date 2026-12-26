# Domes of Coral music: whale calls and brass. Original themes. Produced by Jack Orville Rose Jr
import synth; synth.OUT = '/home/claude/dc/game/public/audio'; from synth import *
import json, os; os.makedirs(synth.OUT, exist_ok=True)
MODES = dict(dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], har=[0, 2, 3, 5, 7, 8, 11], maj=[0, 2, 4, 5, 7, 9, 11], lyd=[0, 2, 4, 6, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10])
def deg(root, mode, d): o, i = divmod(d, 7); return root+12*o+MODES[mode][i]
SOFT = ((1, 1), (2, .25), (4, .12))
def brass(f, d, v=1.0, a=.05, r=.16, mute=0, vib=.004):
    """horn: the overtones open up as the note swells"""
    n = int((d+r)*SR); t = np.arange(n)/SR; e = np.minimum(1, t/a)**.8*np.minimum(1, np.maximum(0, (n/SR-t)/r)); sw = np.minimum(1, t/(a*2.2))*(.82+.18*np.exp(-t/.25)); x = np.zeros(n)
    for dt in (-.0016, .0018):
        ph = 2*np.pi*np.cumsum(f*(1+dt-.02*np.exp(-t/.018)+vib*np.sin(2*np.pi*5.2*t)*np.clip((t-.25)/.4, 0, 1)))/SR+rng.random()*6
        for h in range(1, 13):
            if f*h > 9000: break
            x += np.sin(ph*h)*np.exp(-((h-1)/(1.2+3.6*v*sw))*1.0)*(1/h**.35)*(1 if not mute else np.exp(-((f*h-1500)/900)**2)+.15)
    x += filt(rng.standard_normal(n), 'bandpass', [min(f*2, 6000), min(f*6, 12000)])*.02; return np.tanh(x*e*.55)*.16*v
def whale(f, d, bend=.3, v=1.0, trem=0):
    """a long sliding call with an answer inside it"""
    n = int(d*SR); t = np.arange(n)/SR; u = t/d; c = f*2**(bend*np.sin(np.pi*u)**1.5+.10*np.sin(2*np.pi*2.1*u+1)-.22*u); ph = 2*np.pi*np.cumsum(c*(1+.006*np.sin(2*np.pi*4.3*t)))/SR
    x = np.sin(ph)+.42*np.sin(2*ph+.6)+.22*np.sin(3*ph)+.10*np.sin(4.02*ph)+.08*np.sin(.5*ph); e = np.minimum(1, t/(d*.22))**1.3*np.minimum(1, (d-t)/(d*.30))**1.2
    if trem: x *= 1+trem*np.sign(np.sin(2*np.pi*(11+6*u)*t))
    return x*e*.20*v
def bubble(f=900, d=.09): t = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.6*t/d))/SR)*np.exp(-t/.022)*.5
def surdo(f=52, d=.8): return drum(f, d, .7, .5)
def shell(d=.12, f=2600): t = T(d); return filt(noise(d), 'bandpass', [f*.7, f*1.6])*np.exp(-t/.03)*.5
def pluck(f, d=.9, b=.5): t = T(d); return sum(g*np.sin(2*np.pi*f*h*t)*np.exp(-t/(dc*d)) for h, g, dc in ((1, 1, .35), (2, .5*b, .2), (3.01, .3*b, .12), (5.2, .15*b, .05)))*np.minimum(1, t/.003)*.26
def theme(a):
    name, bpm, root, mode, chords, tune, tune2, arp, bass, kit, stab, calls = a; bars = 16; calm, tense, danger = [Track(bpm, bars) for _ in range(3)]; D = lambda d, o=0: deg(root+12*o, mode, d); I = {'k': surdo, 't': tick, 's': shaker, 'h': shell, 'm': lambda: drum(92, .45, .6), 'c': lambda: crunch(.2, 900, 7000), 'b': lambda: bubble(rng.uniform(500, 1300))}
    for b, c in enumerate(chords):
        for k, q in enumerate((c, c+2, c+4, c+8 if b % 2 else c+7)): calm.add(glasspad(hz(D(q, 0)), 4*calm.b, .7, 1.2), b*4, .62, (-.6, .5, -.2, .3)[k], .55)
        calm.add(organ(hz(D(c, -1)), 4*calm.b*.98, SOFT, .2, .4, .02), b*4, .6, 0, .3)
        for q in range(3): calm.add(bubble(rng.uniform(420, 1500), .08), b*4+rng.uniform(0, 4), .22, rng.uniform(-.8, .8), .5)
        for (q, d, v) in arp: tense.add(pluck(hz(D(c+d, 1)), .9, .7), b*4+q, .55*v, .6*np.sin(b*1.7+q*2.1), .35)
        for (q, ln, d, v) in bass: tense.add(strings(hz(D(c+d, -1)), ln*tense.b*.8, .02, .08, 900), b*4+q, 1.5*v, .1, .12); tense.add(brass(hz(D(c+d, -1)), ln*tense.b*.7, .6, .02, .06), b*4+q, .55*v, -.15, .15)
        for (q, i, v) in kit[0]: tense.add(I[i](), b*4+q, v*.85, {'t': .4, 's': -.45, 'h': .5, 'b': -.3}.get(i, 0), .25)
        for (q, i, v) in kit[1]: danger.add(I[i](), b*4+q, v, {'t': .4, 's': -.45, 'h': -.5, 'm': .25}.get(i, 0), .24)
        for (q, ln, v) in stab:
            for k, dd in enumerate((c, c+2, c+4, c+7)): danger.add(brass(hz(D(dd, 0)), ln*danger.b*.85, v, .03, .1), b*4+q, .80, (-.5, .45, -.1, .2)[k], .38)
        for q in range(8): danger.add(strings(hz(D(c+[0, 4, 7, 4, 2, 4, 7, 9][q], 1)), danger.b*.32, .01, .05, 2600), b*4+q*.5, .6, -.35+.7*(q % 2), .3)
    for off, N in ((0, tune), (32, tune2)):   # the tune is a horn, far off, then close
        for bt, ln, d in N: calm.add(brass(hz(D(d, 0)), ln*calm.b*.96, .5, .09, .3), off+bt, 1.05, .12, .5); danger.add(brass(hz(D(d, 1)), ln*danger.b*.92, .9, .04, .14), off+bt, .62, -.2, .4)
    for bt, ln, d, bend, v in calls: calm.add(whale(hz(D(d, 0)), ln*calm.b, bend, v), bt, 1.0, .6*np.sin(bt), .75)
    for bt, ln, d, bend, v in calls[::2]: danger.add(whale(hz(D(d, -1)), ln*danger.b, bend, v, .15), bt, .7, -.4, .6)
    S = [x.done(3.4, .03, 4200) for x in (calm, tense, danger)]
    for x, nm, g in zip(S, ('calm', 'tense', 'danger'), (1.0, .86, .92)): y = x*(.105*g/np.sqrt((x**2).mean())); save(f'm_{name}_{nm}', np.tanh(y*1.05)/1.05, 112, norm=False, wrap=.25)
    print(name, flush=True); return name, dict(bpm=bpm, bars=bars, len=calm.n/SR)
P = [
 ('kelp', 96, 50, 'mix', [0, 0, 6, 6, 3, 3, 0, 0, 4, 4, 3, 3, 6, 3, 0, 0], [(0, 2, 0), (2, 1, 2), (3, 1, 4), (4, 3, 6), (7, 1, 5), (8, 2, 4), (10, 2, 2), (12, 4, 3), (16, 2, 4), (18, 1, 5), (19, 1, 4), (20, 4, 2), (24, 7, 0)], [(0, 2, 7), (2, 2, 6), (4, 2, 4), (6, 2, 5), (8, 3, 6), (11, 1, 4), (12, 4, 3), (16, 2, 6), (18, 2, 5), (20, 2, 3), (22, 2, 1), (24, 7, 0)],
  [(0, 0, 1), (1, 4, .7), (1.5, 7, .6), (2.5, 4, .7), (3, 8, .6)], [(0, 1.4, 0, 1), (1.5, .5, 4, .7), (2, 1.4, 0, .9), (3.5, .5, 2, .6)], ([(0, 'k', .8), (2.5, 'k', .5), (1, 's', .7), (3, 's', .7), (1.75, 'b', .5)], [(0, 'k', 1), (1, 'h', .6), (2, 'k', .8), (2.5, 'm', .5), (3, 'h', .6), (3.5, 'k', .5)]), [(0, 1.5, .8), (2, .5, .7), (3, .9, .8)], [(6, 7, 7, .5, .9), (22, 6, 4, -.3, .8), (38, 8, 9, .4, .9), (54, 7, 4, .6, .8)]),
 ('garden', 108, 53, 'lyd', [0, 0, 1, 1, 5, 5, 4, 4, 0, 2, 5, 1, 3, 4, 0, 0], [(0, 1, 4), (1, 1, 5), (2, 2, 7), (4, 3, 8), (7, 1, 6), (8, 2, 7), (10, 1, 5), (11, 1, 4), (12, 4, 1), (16, 2, 2), (18, 2, 4), (20, 2, 6), (22, 2, 4), (24, 7, 4)], [(0, 3, 9), (3, 1, 8), (4, 4, 6), (8, 2, 7), (10, 2, 5), (12, 4, 4), (16, 2, 5), (18, 2, 3), (20, 2, 4), (22, 2, 1), (24, 7, 0)],
  [(i*.5, [0, 4, 7, 9, 7, 4, 2, 4][i], .8 if i % 3 == 0 else .5) for i in range(8)], [(0, .9, 0, 1), (1, .5, 4, .6), (2, .9, 0, .8), (3, .5, 4, .6), (3.5, .4, 5, .5)], ([(0, 'k', .7), (2, 'k', .6), (.5, 't', .4), (1.5, 't', .4), (2.5, 't', .4), (3.5, 't', .4), (1, 'h', .5), (3, 'h', .5)], [(0, 'k', 1), (1, 'c', .5), (1.5, 'k', .5), (2, 'k', .9), (3, 'c', .6)]), [(0, .5, .7), (.75, .5, .7), (2, 1.6, .8)], [(10, 6, 9, .3, .6), (27, 5, 7, -.4, .6), (42, 7, 11, .3, .6), (58, 5, 7, .5, .6)]),
 ('reactor', 100, 45, 'dor', [0, 0, 0, 3, 5, 5, 6, 6, 0, 0, 3, 3, 1, 4, 0, 0], [(0, 4, 4), (4, 2, 3), (6, 2, 2), (8, 4, 0), (12, 2, 1), (14, 2, 2), (16, 3, 4), (19, 1, 6), (20, 4, 5), (24, 7, 4)], [(0, 3, 7), (3, 1, 6), (4, 4, 7), (8, 3, 9), (11, 1, 8), (12, 4, 6), (16, 2, 5), (18, 2, 4), (20, 2, 3), (22, 2, 1), (24, 7, 0)],
  [(0, 0, 1), (.75, 4, .6), (1.5, 7, .7), (2.25, 4, .6), (3, 9, .7)], [(i, .4, 0 if i != 3 else 6, .9) for i in range(4)]+[(.5, .3, 0, .6), (2.5, .3, 4, .6)], ([(0, 'k', 1), (2.4, 'k', .6), (0, 'm', .5), (1, 't', .5), (2, 't', .5), (3, 't', .5), (1.5, 'b', .4)], [(0, 'k', 1.1), (.75, 'm', .7), (1.5, 'k', .8), (2, 'c', .8), (2.75, 'm', .7), (3.5, 'm', .7)]), [(0, .6, .9), (1.5, .4, .8), (2.5, 1.2, .9)], [(9, 6, 4, -.5, .7), (25, 7, 2, .3, .7), (41, 6, 7, -.4, .7), (56, 7, 4, .2, .7)]),
 ('trench', 84, 43, 'min', [0, 0, 5, 5, 3, 3, 4, 4, 0, 6, 5, 3, 1, 4, 0, 0], [(0, 3, 4), (3, 1, 3), (4, 4, 2), (8, 3, 5), (11, 1, 4), (12, 4, 3), (16, 2, 2), (18, 2, 4), (20, 4, 1), (24, 7, 0)], [(0, 4, 7), (4, 2, 9), (6, 2, 8), (8, 4, 7), (12, 2, 5), (14, 2, 4), (16, 4, 3), (20, 2, 2), (22, 2, 1), (24, 7, 0)],
  [(0, 0, .9), (1, 2, .6), (2, 4, .7), (3, 7, .7), (3.5, 6, .5)], [(0, 2.8, 0, 1), (3, .9, 4, .7)], ([(0, 'k', 1), (1.5, 'k', .5), (2, 'm', .5), (3, 's', .7), (1, 's', .6), (2.75, 'b', .5)], [(0, 'k', 1.1), (.5, 'k', .6), (1, 'm', .7), (2, 'k', 1), (2.5, 'm', .7), (3, 'c', .8), (3.5, 'm', .8)]), [(0, 1.8, .9), (2, 1.8, .85)], [(2, 8, 4, .6, 1.2), (14, 8, 7, -.4, 1.2), (30, 9, 2, .5, 1.2), (46, 8, 9, .4, 1.2), (57, 7, 4, -.5, 1.2)]),
 ('storm', 126, 48, 'har', [0, 0, 3, 3, 5, 5, 4, 4, 0, 3, 5, 1, 6, 4, 0, 4], [(0, 1.5, 7), (1.5, .5, 6), (2, 2, 7), (4, 2, 9), (6, 2, 8), (8, 3, 7), (11, 1, 5), (12, 4, 4), (16, 2, 5), (18, 2, 7), (20, 2, 9), (22, 2, 8), (24, 6, 6)], [(0, 3, 11), (3, 1, 10), (4, 4, 9), (8, 3, 10), (11, 1, 9), (12, 4, 7), (16, 2, 8), (18, 2, 5), (20, 2, 6), (22, 2, 8), (24, 7, 7)],
  [(i*.5, [0, 7, 4, 7, 2, 7, 9, 7][i], .8) for i in range(8)], [(0, .4, 0, 1), (.5, .4, 0, .6), (1, .4, 4, .8), (2, .4, 0, 1), (2.5, .4, 0, .6), (3, .4, 6, .8), (3.5, .4, 4, .7)], ([(0, 'k', 1), (1, 'm', .7), (2, 'k', 1), (3, 'm', .7), (.5, 't', .5), (1.5, 't', .5), (2.5, 't', .5), (3.5, 't', .5)], [(0, 'k', 1.1), (.5, 'k', .6), (1, 'c', .9), (2, 'k', 1), (2.5, 'k', .7), (3, 'c', .9), (3.5, 'm', .9), (3.75, 'm', .7)]), [(0, .4, .9), (.75, .4, .8), (1.5, 1, .95), (3, .8, .9)], [(12, 8, 7, .5, .9), (28, 8, 4, -.5, .9), (44, 8, 9, .5, .9), (60, 8, 7, -.4, .9)])]
def small(k):
    if k == 'menu':
        t = Track(66, 8); root, mode = 50, 'lyd'
        for b, c in enumerate([0, 1, 5, 4, 0, 3, 1, 0]):
            for j, q in enumerate((c, c+2, c+4, c+8)): t.add(glasspad(hz(deg(root, mode, q)), 4*t.b, 1, 1.4), b*4, .8, (-.6, .5, -.2, .3)[j], .55)
            t.add(organ(hz(deg(root-12, mode, c)), 4*t.b, SOFT, .3, .6, .02), b*4, .5, 0, .3); [t.add(pluck(hz(deg(root+12, mode, c+[0, 4, 7, 9][q])), 1.6, .4), b*4+q, .5, .6*np.sin(b+q), .5) for q in range(4)]; [t.add(bubble(rng.uniform(400, 1400)), b*4+rng.uniform(0, 4), .2, rng.uniform(-.8, .8), .6) for _ in range(3)]
        [t.add(brass(hz(deg(root, mode, d)), l*t.b*.95, .45, .12, .4), b, 1.1, .1, .55) for b, l, d in [(0, 2, 4), (2, 1, 5), (3, 1, 7), (4, 4, 8), (8, 2, 7), (10, 2, 4), (12, 4, 5), (16, 2, 4), (18, 1, 2), (19, 1, 1), (20, 4, 3), (24, 7, 0)]]; [t.add(whale(hz(deg(root, mode, d)), l*t.b, .5, 1), b, .9, p, .8) for b, l, d, p in ((5, 6, 7, .6), (21, 7, 4, -.6))]
        y = t.done(4.5); y *= .10/np.sqrt((y**2).mean()); save('m_menu', np.tanh(y), 112, norm=False, wrap=.25); return 'menu', dict(bpm=66, bars=8, len=t.n/SR)
    if k == 'victory':
        t = Track(88, 12); root, mode = 53, 'maj'
        for b, c in enumerate([0, 4, 5, 3, 0, 4, 3, 4, 0, 0]):
            for j, q in enumerate((c, c+2, c+4, c+7)): t.add(brass(hz(deg(root, mode, q)), 3.7*t.b, .55, .12, .4), b*4, .55, (-.4, .4, -.1, .1)[j], .5, False); t.add(glasspad(hz(deg(root, mode, q)), 4*t.b, .4, 1), b*4, .7, 0, .5, False)
            [t.add(pluck(hz(deg(root+12, mode, c+[0, 2, 4, 7, 9, 7, 4, 2][q])), 1.4), b*4+q*.5, .5, .7*np.sin(q*1.3), .5, False) for q in range(8)]; [t.add(surdo(), b*4+q, .5, 0, .3, False) for q in (0, 2)] if b < 8 else None
        [t.add(brass(hz(deg(root, mode, d)), l*t.b*.95, .75, .07, .3), b, 1.0, 0, .5, False) for b, l, d in [(0, 3, 4), (3, 1, 5), (4, 4, 4), (8, 2, 7), (10, 1, 8), (11, 1, 7), (12, 4, 5), (16, 3, 9), (19, 1, 8), (20, 3, 8), (23, 1, 6), (24, 2, 5), (26, 2, 7), (28, 4, 8), (32, 8, 7)]]; [t.add(whale(hz(deg(root, mode, d)), l*t.b, .5, 1.1), b, .9, p, .8, False) for b, l, d, p in ((13, 6, 7, .5), (30, 8, 4, -.5))]
        y = t.done(4.5); n = int(3*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; y *= .12/np.sqrt((y**2).mean()); save('m_victory', np.tanh(y), 112, norm=False); return 'victory', dict(bpm=88, len=t.n/SR)
    t = Track(60, 5)
    for b, c in enumerate((0, 5, 3)): [t.add(glasspad(hz(deg(45, 'min', q)), 3.6*t.b, .3, 1), b*4, .9, 0, .6, False) for q in (c, c+2, c+4)]
    [t.add(brass(hz(deg(45, 'min', d)), l*t.b, .5, .1, .3), b, 1.1, 0, .5, False) for b, l, d in [(0, 1.5, 7), (1.5, .5, 5), (2, 2, 4), (4, 2, 3), (6, 2, 1), (8, 5, 0)]]; t.add(whale(hz(57), 6, -.6, 1.2), 6, 1, .3, .8, False); y = t.done(4); n = int(3*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; save('m_over', y, 96, .7); return None
if __name__ == '__main__':
    info = dict(theme(p) for p in P)
    for k in ('menu', 'victory', 'over'):
        r = small(k)
        if r: info[r[0]] = r[1]
    json.dump(info, open('/home/claude/dc/game/src/data/music.json', 'w'), indent=1); print('done')
