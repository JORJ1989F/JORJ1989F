# Lightning Rod music: theremin, thunder and a brass band far away. Original themes. Produced by Jack Orville Rose Jr
from synth import *
import json, sys
from concurrent.futures import ProcessPoolExecutor
MODES = dict(dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], har=[0, 2, 3, 5, 7, 8, 11], maj=[0, 2, 4, 5, 7, 9, 11], lyd=[0, 2, 4, 6, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10])
def deg(root, mode, d): o, i = divmod(d, 7); return root+12*o+MODES[mode][i]
SOFT = ((1, 1), (2, .25), (4, .12)); REED = ((1, 1), (2, .8), (3, .7), (4, .5), (5, .4), (6, .3), (7, .22), (8, .2)); BR = ((1, 1), (2, .9), (3, .75), (4, .45), (5, .30), (6, .18), (7, .10))
def theremin(notes, b, total, glide=.085, vib=5.8, depth=.011):
    """one unbroken hand-made line: notes = (beat, length, hz)"""
    n = int(total*b*SR); f = np.zeros(n); a = np.zeros(n); last = notes[0][2]
    for bt, ln, h in notes:
        i, j = int(bt*b*SR), min(n, int((bt+ln)*b*SR)); m = j-i
        if m <= 0: continue
        t = np.arange(m)/SR; f[i:] = h; f[i:j] = h*(last/h)**np.exp(-t/glide); a[i:j] = np.minimum(1, t/.09+.35*(last != h))*np.minimum(1, (m/SR-t)/.12)*(.82+.18*np.sin(np.pi*t/(m/SR))); last = h
    f[f == 0] = notes[0][2]; t = np.arange(n)/SR; k = int(.03*SR); a = np.convolve(a, np.hanning(k)/np.hanning(k).sum(), 'same')
    vd = depth*np.clip(np.convolve(a, np.ones(int(.25*SR))/int(.25*SR), 'same'), 0, 1); ph = 2*np.pi*np.cumsum(f*(1+vd*np.sin(2*np.pi*vib*t+.6*np.sin(.7*t))))/SR
    x = np.sin(ph)+.32*np.sin(2*ph+.3)+.14*np.sin(3*ph)+.05*np.sin(4*ph); return np.tanh(x*a*1.1)*.30
def thunder(d=4, f=52):
    n = int(d*SR); t = np.arange(n)/SR; x = filt(rng.standard_normal(n), 'lowpass', 210, 2)*2.2; m = np.interp(t, np.linspace(0, d, 18), rng.uniform(.1, 1, 18))*np.exp(-t/(d*.35)); y = x*m; c = int(.25*SR); y[:c] += filt(rng.standard_normal(c), 'bandpass', [300, 3500])*np.exp(-np.arange(c)/SR/.05)*.35; return y*np.minimum(1, t/.01)*np.minimum(1, (d-t)/.5)*.6
def spark(d=.09): t = T(d); return filt(noise(d), 'bandpass', [2500, 9500])*(np.sin(2*np.pi*57*t) > .2)*np.exp(-t/.035)*.35
def theme(a):
    name, bpm, root, mode, chords, tune, tune2, arp, bass, kit, tail = a; bars = 16
    calm, tense, danger = [Track(bpm, bars) for _ in range(3)]; D = lambda d, o=0: deg(root+12*o, mode, d)
    for b, c in enumerate(chords):
        for k, q in enumerate((c, c+2, c+4, c+7)): calm.add(glasspad(hz(D(q, 0)), 4*calm.b, .5, 1.0), b*4, .70, (-.6, .5, -.2, .3)[k], .5)
        calm.add(organ(hz(D(c, -1)), 4*calm.b*.98, SOFT, .12, .3, .03), b*4, .55, 0, .3)
        if b % 4 == 3: calm.add(thunder(5), b*4+2, .55, .5*(-1)**b, .5)
        for (q, d, v) in arp: tense.add(bell(hz(D(c+d, 1)), .7, .5, .6), b*4+q, .42*v, .6*np.sin(b*1.7+q*2.1), .35)
        for (q, ln, d, v) in bass: tense.add(strings(hz(D(c+d, -1)), ln*tense.b*.75, .015, .06, 1100), b*4+q, 1.5*v, .1, .12); tense.add(organ(hz(D(c+d, -1)), ln*tense.b*.7, BR, .01, .05, .1), b*4+q, .30*v, -.1, .12)
        I = {'k': lambda g: drum(54, .6, 1.2), 't': lambda g: tick(), 's': lambda g: shaker(), 'z': lambda g: spark(), 'm': lambda g: drum(96, .45, .7), 'c': lambda g: crunch(.2, 1000, 8000)}
        for (q, i, v) in kit[0]: tense.add(I[i](0), b*4+q, v*.85, {'t': .4, 's': -.45, 'z': .5}.get(i, 0), .2)
        for (q, i, v) in kit[1]: danger.add(I[i](0), b*4+q, v, {'t': .4, 's': -.45, 'z': -.5, 'm': .25}.get(i, 0), .24)
        for q in range(16): danger.add(organ(hz(D(c+tail[(q+(b % 2)*8) % 16], 1)), danger.b*.2, BR, .008, .04, .06), b*4+q*.25, .17*(1.3 if q % 4 == 0 else 1), -.35+.7*(q % 2), .3)
        for k, q in enumerate((c, c+4, c+7)):
            for o, l in ((0, 1.4), (1.5, .4), (2, 1.8)): danger.add(organ(hz(D(q, 0)), l*danger.b*.9, BR, .03, .08, .08), b*4+o, .36, (-.5, .4, .1)[k], .4)
        if b % 4 == 3: danger.add(thunder(3, 60), b*4+3, .8, 0, .4)
    N = [(bt, ln, hz(D(d, 1))) for bt, ln, d in tune]+[(bt+32, ln, hz(D(d, 1))) for bt, ln, d in tune2]; calm.add(theremin(N, calm.b, 64), 0, 1.0, .1, .45)
    danger.add(theremin([(b, l, h*2) for b, l, h in N[-6:]], danger.b, 64), 0, .4, -.3, .5)
    S = [x.done(2.8) for x in (calm, tense, danger)]; rms = lambda x: np.sqrt((x**2).mean())
    for x, nm, g in zip(S, ('calm', 'tense', 'danger'), (1.0, .86, .92)): y = x*(.105*g/rms(x)); save(f'm_{name}_{nm}', np.tanh(y*1.05)/1.05, 112, norm=False, wrap=.25)
    print(name, flush=True); return name, dict(bpm=bpm, bars=bars, len=calm.n/SR)
P = [
 ('lake', 100, 48, 'lyd', [0, 0, 1, 1, 4, 4, 0, 0, 5, 5, 1, 1, 3, 4, 0, 0], [(0, 3, 4), (3, 1, 6), (4, 2, 8), (6, 2, 7), (8, 3, 5), (11, 1, 4), (12, 4, 3), (16, 3, 4), (19, 1, 2), (20, 2, 1), (22, 2, 4), (24, 7, 0)], [(0, 2, 9), (2, 2, 7), (4, 4, 5), (8, 2, 8), (10, 2, 5), (12, 4, 3), (16, 2, 5), (18, 2, 7), (20, 2, 8), (22, 2, 6), (24, 7, 7)],
  [(0, 0, 1), (.5, 4, .6), (1.5, 7, .8), (2, 4, .5), (3, 9, .8)], [(0, .9, 0, 1), (1.5, .5, 4, .7), (2, .9, 0, .9), (3.5, .5, 2, .6)], ([(0, 'k', .8), (2, 'k', .6), (1, 't', .5), (3, 't', .5), (2.5, 'z', .4)], [(0, 'k', 1), (1, 'c', .5), (2, 'k', .8), (2.75, 'k', .6), (3, 'c', .6)]), [0, 4, 7, 4, 2, 4, 7, 9, 0, 4, 7, 4, 8, 7, 4, 2]),
 ('rows', 112, 45, 'har', [0, 0, 3, 3, 4, 4, 0, 0, 5, 5, 3, 3, 1, 4, 0, 0], [(0, 1.5, 7), (1.5, .5, 8), (2, 2, 7), (4, 2, 4), (6, 2, 5), (8, 3, 3), (11, 1, 2), (12, 4, 1), (16, 1.5, 4), (17.5, .5, 6), (18, 2, 8), (20, 4, 6), (24, 7, 7)], [(0, 2, 12), (2, 2, 11), (4, 4, 9), (8, 2, 10), (10, 2, 7), (12, 4, 5), (16, 2, 8), (18, 2, 4), (20, 2, 6), (22, 2, 8), (24, 7, 7)],
  [(i*.5, [0, 4, 7, 4, 2, 4, 9, 7][i], .8 if i % 2 == 0 else .5) for i in range(8)], [(0, .45, 0, 1), (.5, .45, 0, .6), (1.5, .45, 0, .8), (2, .45, 4, .9), (3, .45, 0, .8), (3.5, .45, 1, .7)], ([(0, 'k', .8), (1, 'z', .5), (2, 'k', .7), (3, 'z', .5), (.5, 't', .4), (2.5, 't', .4)], [(0, 'k', 1), (1, 'c', .6), (1.5, 'k', .6), (2, 'k', .9), (3, 'c', .6), (3.5, 'z', .8)]), [0, 2, 4, 7, 9, 7, 4, 2, 0, 2, 4, 6, 8, 6, 4, 2]),
 ('dust', 92, 50, 'phr', [0, 0, 1, 1, 0, 0, 5, 6, 3, 3, 1, 1, 6, 1, 0, 0], [(0, 4, 7), (4, 1, 8), (5, 3, 7), (8, 2, 5), (10, 2, 4), (12, 4, 3), (16, 4, 4), (20, 1, 5), (21, 3, 4), (24, 7, 0)], [(0, 3, 10), (3, 1, 9), (4, 4, 8), (8, 2, 9), (10, 1, 8), (11, 1, 7), (12, 4, 5), (16, 3, 6), (19, 1, 5), (20, 4, 4), (24, 7, 7)],
  [(0, 0, 1), (.75, 1, .7), (1.5, 0, .7), (2, 4, .7), (3.25, 1, .6)], [(0, 1.9, 0, 1), (2, .4, 0, .7), (2.75, .4, 1, .8), (3.25, .6, 0, .8)], ([(0, 'k', .9), (1.5, 'm', .6), (2.5, 'm', .6), (3, 'k', .5), (1, 's', .7), (2, 's', .7), (3.5, 's', .7)], [(0, 'k', 1), (.75, 'm', .7), (1.5, 'k', .8), (2, 'c', .7), (2.5, 'm', .7), (3, 'k', .8), (3.5, 'm', .8)]), [0, 1, 0, 4, 0, 1, 5, 4, 0, 1, 0, 4, 7, 5, 4, 1]),
 ('night', 120, 43, 'min', [0, 0, 5, 5, 3, 3, 6, 6, 0, 0, 5, 5, 3, 4, 0, 0], [(0, 2, 4), (2, 6, 7), (8, 2, 5), (10, 6, 7), (16, 2, 9), (18, 2, 8), (20, 4, 7), (24, 2, 6), (26, 5, 4)], [(0, 6, 11), (6, 2, 10), (8, 6, 9), (14, 2, 7), (16, 4, 10), (20, 4, 8), (24, 7, 7)],
  [(i*.25, [0, 7, 4, 7][i % 4]+(2 if i >= 8 else 0), .7 if i % 4 == 0 else .3) for i in range(16)], [(i*.5, .4, 0 if i % 4 else 0, .9 if i % 2 == 0 else .6) for i in range(8)], ([(0, 'k', .9), (1, 'k', .7), (2, 'k', .9), (3, 'k', .7), (.5, 't', .5), (1.5, 't', .5), (2.5, 't', .5), (3.5, 't', .5)], [(0, 'k', 1), (1, 'c', .8), (1, 'k', .8), (2, 'k', 1), (3, 'c', .8), (3, 'k', .8), (3.5, 'm', .7), (2.5, 'z', .7)]), [0, 4, 7, 11, 7, 4, 0, 4, 2, 4, 7, 9, 7, 4, 2, 4]),
 ('heart', 132, 47, 'har', [0, 5, 0, 4, 0, 5, 3, 4, 5, 5, 3, 3, 1, 4, 0, 4], [(0, 2, 7), (2, 1, 9), (3, 1, 8), (4, 4, 7), (8, 2, 9), (10, 1, 11), (11, 1, 10), (12, 4, 8), (16, 2, 11), (18, 2, 9), (20, 2, 7), (22, 2, 5), (24, 3, 4), (27, 4, 6)], [(0, 4, 12), (4, 4, 11), (8, 4, 10), (12, 4, 9), (16, 2, 8), (18, 2, 9), (20, 2, 11), (22, 2, 13), (24, 7, 14)],
  [(i*.5, [0, 7, 4, 9, 7, 11, 9, 6][i], .8) for i in range(8)], [(0, .45, 0, 1), (.75, .2, 0, .7), (1, .45, 4, .8), (2, .45, 0, 1), (2.75, .2, 0, .7), (3, .45, 6, .8), (3.5, .4, 4, .7)], ([(0, 'k', 1), (1, 'm', .7), (2, 'k', 1), (3, 'm', .7), (.5, 't', .5), (1.5, 't', .5), (2.5, 't', .5), (3.5, 'z', .6)], [(0, 'k', 1), (.5, 'k', .7), (1, 'c', .9), (2, 'k', 1), (2.5, 'k', .8), (3, 'c', .9), (3.5, 'm', .9), (3.75, 'm', .7)]), [0, 4, 7, 11, 9, 7, 4, 2, 0, 4, 6, 8, 11, 8, 6, 4])]
def small(k):
    if k == 'menu':
        t = Track(72, 8); root, mode = 48, 'lyd'
        for b, c in enumerate([0, 1, 5, 4, 0, 3, 1, 0]):
            for j, q in enumerate((c, c+2, c+4, c+8)): t.add(glasspad(hz(deg(root, mode, q)), 4*t.b, 1, 1.4), b*4, .8, (-.6, .5, -.2, .3)[j], .55)
            t.add(organ(hz(deg(root-12, mode, c)), 4*t.b, SOFT, .3, .6, .02), b*4, .5, 0, .3)
            for q in range(4): t.add(bell(hz(deg(root+12, mode, c+[0, 4, 7, 9][q])), 1.8, .35, .5), b*4+q, .5, .6*np.sin(b+q), .5)
        t.add(theremin([(b, l, hz(deg(root+12, mode, d))) for b, l, d in [(0, 3, 4), (3, 1, 6), (4, 2, 8), (6, 2, 7), (8, 3, 5), (11, 1, 4), (12, 4, 3), (16, 3, 4), (19, 1, 7), (20, 2, 9), (22, 2, 8), (24, 7, 7)]], t.b, 32), 0, 1, 0, .5); t.add(thunder(6), 26, .5, -.5, .6)
        y = t.done(4); y *= .10/np.sqrt((y**2).mean()); save('m_menu', np.tanh(y), 112, norm=False, wrap=.25); return 'menu', dict(bpm=72, bars=8, len=t.n/SR)
    if k == 'victory':
        t = Track(104, 12); root, mode = 53, 'maj'
        for b, c in enumerate([0, 3, 4, 0, 5, 3, 4, 0, 3, 4]):
            for j, q in enumerate((c, c+2, c+4, c+7)): t.add(organ(hz(deg(root, mode, q)), 3.8*t.b, BR, .05, .3, .1), b*4, .30, (-.4, .4, -.1, .1)[j], .45, False); t.add(glasspad(hz(deg(root, mode, q)), 4*t.b, .3, 1), b*4, .7, 0, .5, False)
            for q in (0, 1.5, 2, 3): t.add(drum(52, .7, .9), b*4+q, .6, 0, .3, False)
            for q in range(8): t.add(bell(hz(deg(root+12, mode, c+[0, 2, 4, 7, 9, 7, 4, 2][q])), 1.6, .5), b*4+q*.5, .5, .7*np.sin(q*1.3), .5, False)
        t.add(theremin([(b, l, hz(deg(root+12, mode, d))) for b, l, d in [(0, 3, 4), (3, 1, 6), (4, 2, 7), (6, 2, 8), (8, 3, 9), (11, 1, 8), (12, 4, 7), (16, 3, 9), (19, 1, 11), (20, 4, 10), (24, 4, 8), (28, 4, 7), (32, 2, 9), (34, 2, 11), (36, 8, 14)]], t.b, 48), 0, 1, 0, .45, False)
        y = t.done(4); n = int(2.5*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; y *= .12/np.sqrt((y**2).mean()); save('m_victory', np.tanh(y), 112, norm=False); return 'victory', dict(bpm=104, len=t.n/SR)
    t = Track(66, 5); 
    for b, c in enumerate((0, 5, 3)):
        for j, q in enumerate((c, c+2, c+4)): t.add(glasspad(hz(deg(45, 'min', q)), 3.6*t.b, .3, 1), b*4, .9, (-.3, 0, .3)[j], .6, False)
    t.add(theremin([(b, l, hz(deg(57, 'min', d))) for b, l, d in [(0, 1.5, 7), (1.5, .5, 4), (2, 2, 3), (4, 1, 2), (5, 1, 1), (6, 2, 2), (8, 5, 0)]], t.b, 20, .16), 0, 1, 0, .5, False); t.add(thunder(6), 8, .9, 0, .5, False)
    y = t.done(4); n = int(3*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; save('m_over', y, 96, .7); return None
if __name__ == '__main__':
    info = dict(theme(p) for p in P)
    for k in ('menu', 'victory', 'over'):
        r = small(k)
        if r: info[r[0]] = r[1]
    json.dump(info, open('/home/claude/lr/game/src/data/music.json', 'w'), indent=1); print('done', info, flush=True)
