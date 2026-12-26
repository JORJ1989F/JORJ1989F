# Buzzing drones and harp: five places in three layers, menu, victory and the end of a run. Produced by Jack Orville Rose Jr
import json, sys
from synth import *
from scipy.signal import lfilter
MODES = dict(maj=[0, 2, 4, 5, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10], dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], lyd=[0, 2, 4, 6, 7, 9, 11])
def deg(root, mode, d): o, i = divmod(d, 7); return root+12*o+MODES[mode][i]
H = lambda m: 440*2**((m-69)/12); _c = {}
def harp(f, d=2.2, br=.5):
    k = (round(f, 2), d, br)
    if k in _c: return _c[k]
    N = SR/f-.5; n = int(N); fr = N-n; x = np.zeros(int(d*SR)); e = np.random.default_rng(int(f)).uniform(-1, 1, n); e = filt(np.tile(e, 3), 'lowpass', min(f*(5+14*br), 16000), 1)[n:2*n]; e -= e.mean(); x[:n] = e; g = .9985**(220/max(f, 110))*.9992; a = np.zeros(n+3); a[0] = 1; a[n] = -g*.5*(1-fr); a[n+1] = -g*.5; a[n+2] = -g*.5*fr; y = lfilter([1], a, x); t = T(d); y += .35*np.sin(2*np.pi*f*t)*np.exp(-t*3.2)*np.abs(y[:4000]).max(); y *= np.minimum(1, (d-t)/.08); y /= np.abs(y).max()+1e-9; _c[k] = y*.8; return _c[k]
def bees(f, d, a=.5, r=.6, cut=1500, rate=0, seed=0):
    """a hive that hums in tune: many slightly wrong saws, each with its own wing beat"""
    t = T(d); r_ = np.random.default_rng(seed+int(f)); x = np.zeros_like(t)
    for i in range(7): fv = f*(1+r_.normal(0, .0035)+.0022*np.sin(2*np.pi*r_.uniform(.15, .6)*t+r_.uniform(0, 6))); ph = np.cumsum(fv)/SR+r_.random(); x += (2*(ph % 1)-1)*(1+.45*np.sin(2*np.pi*r_.uniform(17, 27)*t+r_.uniform(0, 6)))
    x = filt(x, 'lowpass', cut, 2)+.5*filt(x, 'bandpass', [cut*.9, cut*1.7], 1); x *= np.minimum(1, t/a)*np.minimum(1, (d-t)/r)
    if rate: x *= .45+.55*np.abs(np.sin(np.pi*rate*t))**.6
    return x/7*.9
def reed(f, d, a=.06, r=.12):  # a buzzy little tune-carrier, like a grass whistle
    t = T(d); v = f*(1+.006*np.sin(2*np.pi*5.4*t)*np.minimum(1, t/.35)); ph = np.cumsum(v)/SR; x = np.tanh(2.2*np.sin(2*np.pi*ph)+.7*np.sin(4*np.pi*ph+.5)); x = filt(x, 'lowpass', min(f*5, 7000), 2)*(1+.12*np.sin(2*np.pi*31*t)); return x*np.minimum(1, t/a)*np.minimum(1, np.maximum(0, d-t)/r)*.42
def wood(f=420, d=.16): t = T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t/.03)+.4*np.sin(2*np.pi*f*2.7*t)*np.exp(-t/.012)+filt(noise(d), 'bandpass', [900, 5000])*np.exp(-t/.006)*.5)*.7
P = dict(  # bpm, root, mode, chords a bar, tune A, tune B, bass rhythm, grid of the harp
 grove=(96, 50, 'mix', [0, 0, 3, 3, 6, 6, 0, 0, 4, 4, 3, 3, 6, 3, 0, 0], [(0, 1.5, 4), (1.5, .5, 5), (2, 2, 7), (4, 1, 6), (5, 1, 5), (6, 2, 4), (8, 1.5, 5), (9.5, .5, 4), (10, 2, 3), (12, 3.5, 2), (16, 1.5, 4), (17.5, .5, 5), (18, 2, 8), (20, 1, 7), (21, 1, 6), (22, 2, 5), (24, 2, 6), (26, 5, 7)], [(0, 3, 9), (3, 1, 8), (4, 4, 7), (8, 3, 8), (11, 1, 6), (12, 4, 5), (16, 2, 7), (18, 2, 9), (20, 2, 8), (22, 2, 6), (24, 7, 7)], [(0, 1.4, 0), (1.5, .4, 0), (2, 1.4, 4), (3.5, .4, 2)], [0, 4, 7, 9, 11, 9, 7, 4]),
 resin=(108, 48, 'lyd', [0, 0, 1, 1, 5, 5, 4, 4, 0, 0, 1, 1, 3, 4, 0, 0], [(0, 1, 7), (1, 1, 8), (2, 2, 9), (4, 3, 11), (7, 1, 10), (8, 2, 9), (10, 2, 7), (12, 4, 8), (16, 1, 7), (17, 1, 8), (18, 2, 11), (20, 3, 13), (23, 1, 12), (24, 2, 10), (26, 5, 11)], [(0, 4, 14), (4, 2, 13), (6, 2, 11), (8, 4, 12), (12, 4, 9), (16, 3, 11), (19, 1, 10), (20, 4, 8), (24, 7, 7)], [(0, .9, 0), (1, .4, 4), (1.5, .9, 0), (3, .9, 4)], [0, 7, 4, 11, 9, 7, 11, 4]),
 hollow=(92, 45, 'dor', [0, 0, 3, 3, 0, 0, 6, 6, 2, 2, 3, 3, 5, 4, 0, 0], [(0, 2, 7), (2, 1, 9), (3, 1, 8), (4, 3, 7), (7, 1, 4), (8, 2, 5), (10, 1, 4), (11, 1, 2), (12, 4, 4), (16, 2, 7), (18, 1, 9), (19, 1, 10), (20, 3, 11), (23, 1, 9), (24, 2, 8), (26, 5, 7)], [(0, 1, 11), (1, 1, 9), (2, 2, 11), (4, 4, 10), (8, 1, 9), (9, 1, 7), (10, 2, 9), (12, 4, 8), (16, 2, 4), (18, 2, 7), (20, 2, 6), (22, 2, 5), (24, 7, 4)], [(0, .45, 0), (1, .45, 4), (2, .45, 0), (3, .45, 4)], [0, 4, 9, 7, 2, 4, 11, 7]),
 root=(116, 43, 'phr', [0, 0, 1, 1, 0, 0, 5, 5, 3, 3, 1, 1, 6, 1, 0, 0], [(0, 3, 4), (3, 1, 5), (4, 4, 4), (8, 1, 2), (9, 1, 1), (10, 2, 2), (12, 4, 0), (16, 3, 7), (19, 1, 8), (20, 4, 7), (24, 1, 5), (25, 1, 4), (26, 5, 1)], [(0, 6, 7), (6, 1, 8), (7, 1, 9), (8, 6, 8), (14, 2, 5), (16, 4, 9), (20, 4, 8), (24, 7, 7)], [(0, .45, 0), (.5, .2, 0), (1, .45, 0), (1.75, .2, 1), (2, .45, 0), (3, .45, 4), (3.5, .4, 1)], [0, 1, 4, 0, 7, 4, 8, 4]),
 sky=(128, 50, 'maj', [0, 0, 4, 4, 5, 5, 3, 3, 0, 0, 4, 4, 3, 4, 0, 0], [(0, 1, 7), (1, .5, 9), (1.5, 1.5, 11), (3, 1, 9), (4, 3, 8), (7, 1, 7), (8, 1, 5), (9, 1, 7), (10, 2, 9), (12, 4, 7), (16, 1, 7), (17, .5, 9), (17.5, 1.5, 11), (19, 1, 12), (20, 3, 13), (23, 1, 11), (24, 2, 12), (26, 5, 14)], [(0, 3, 14), (3, 1, 13), (4, 4, 11), (8, 3, 12), (11, 1, 11), (12, 4, 9), (16, 2, 11), (18, 2, 12), (20, 2, 14), (22, 2, 16), (24, 7, 14)], [(0, .45, 0), (.75, .2, 0), (1, .45, 4), (1.75, .2, 0), (2, .45, 0), (2.75, .2, 4), (3, .45, 7), (3.5, .4, 4)], [0, 4, 7, 11, 14, 11, 9, 7]))
def rms(x): return np.sqrt((x**2).mean())
def theme(name):
    bpm, root, mode, ch, A, B, bass, grid = P[name]; bars = 16; L = [Track(bpm, bars) for _ in range(3)]; calm, tense, danger = L; b = calm.b; D = lambda q, o=0: H(deg(root+12*o, mode, q)); r = np.random.default_rng(5)
    for i in range(0, 16, 2): c = ch[i]; calm.add(bees(D(c), 8.3*b, .9, 1.2, 620), i*4, .55, -.25, .35); calm.add(bees(D(c+4), 8.3*b, 1.2, 1.3, 760, 0, 3), i*4, .34, .3, .4)
    for i, c in enumerate(ch):
        for j in range(8): q = grid[j]+c; calm.add(harp(D(q, 1), 2.4, .35+.25*(j % 4 == 0)), i*4+j*.5+(.012 if j % 2 else 0), (.62 if j % 4 == 0 else .40)*r.uniform(.85, 1.1), .55*np.sin(j*1.1), .35)
        if i % 4 == 0:
            for j, q in enumerate((0, 2, 4, 7, 9, 11, 14)): calm.add(harp(D(c+q, 1), 2.8, .4), i*4+j*.05, .42, -.5+j*.16, .5)
    for bt, ln, d in A: calm.add(harp(D(d, 2), 2.6, .8), bt, .95, .12, .4); calm.add(reed(D(d, 1), ln*b*.94), bt, .20, -.1, .5)
    for bt, ln, d in B: calm.add(harp(D(d, 2), 2.6, .8), bt+32, .95, -.12, .4); calm.add(reed(D(d, 1), ln*b*.94), bt+32, .24, .1, .5)
    for i, c in enumerate(ch):
        for bt, ln, d in bass: tense.add(bees(D(c+d, -1)*(2 if root < 45 and name == 'root' and 0 else 1), ln*b, .012, .05, 900, 0, 7), i*4+bt, 1.5, 0, .10); tense.add(harp(D(c+d), 1.1, .3), i*4+bt, .55, .1, .15)
        for j in range(8): tense.add(shaker(.09), i*4+j*.5, .5 if j % 2 else .8, .35, .1)
        tense.add(drum(58, .5, .7, .2), i*4, .75, 0, .15); tense.add(wood(380), i*4+1, .35, -.4, .25); tense.add(wood(520), i*4+3, .35, .4, .25)
        if name == 'hollow':
            for j in range(4): tense.add(wood(900 if j % 2 else 700, .08), i*4+j, .4, -.2+.4*(j % 2), .4)
        if i % 2: tense.add(bees(D(c+2, 1), 3.8*b, .25, .3, 1700, bpm/60, 11), i*4, .40, -.35, .3)
        kick = (0, 1.5, 2, 3.5) if name in ('sky', 'root') else (0, 2, 2.75)
        for bt in kick: danger.add(drum(50, .45, 1.1, .3), i*4+bt, 1.0, 0, .12)
        for bt in (1, 3): danger.add(crunch(.16), i*4+bt, .55, .1, .25); danger.add(wood(240, .2), i*4+bt, .7, -.1, .2)
        for j in range(16): danger.add(tick(.05), i*4+j*.25, .45 if j % 4 else .8, .45*np.sin(j), .05)
        for j in range(8): danger.add(bees(D(c+[0, 0, 7, 0, 4, 0, 7, 4][j]), .42*b, .006, .05, 2300, 0, 13), i*4+j*.5, .75, .25*(-1)**j, .15)
        for q in (0, 2, 4): danger.add(strings(D(c+q, 1), 3.7*b, .10, .3, 2200), i*4, .22, (-.4, 0, .4)[q//2], .4)
    for bt, ln, d in A[-6:]+[(x+32, l, y) for x, l, y in B]: danger.add(reed(D(d, 2), ln*b*.9), bt, .26, .2, .4)
    S = [x.done(2.4) for x in L]
    for x, nm, g in zip(S, ('calm', 'tense', 'danger'), (1.0, .84, .92)): y = x*(.105*g/rms(x)); save(f'm_{name}_{nm}', np.tanh(y*1.05)/1.05, 112, norm=False, wrap=.25)
    print(name, flush=True); return name, dict(bpm=bpm, bars=bars, len=calm.n/SR)
def small(k):
    if k == 'menu':
        t = Track(76, 8); root, mode = 50, 'mix'; D = lambda q, o=0: H(deg(root+12*o, mode, q))
        for i, c in enumerate([0, 0, 3, 3, 6, 6, 0, 0]):
            if i % 2 == 0: t.add(bees(D(c), 8.4*t.b, 1.2, 1.4, 560), i*4, .6, -.2, .4); t.add(bees(D(c+4), 8.4*t.b, 1.6, 1.5, 700, 0, 3), i*4, .36, .3, .4)
            for j, q in enumerate((0, 4, 7, 9, 11, 9, 7, 4)): t.add(harp(D(c+q, 1), 2.8, .4), i*4+j*.5, .5, .5*np.sin(j), .45)
        for bt, ln, d in P['grove'][4]: t.add(harp(D(d, 2), 3, .8), bt, 1.0, .1, .5)
        y = t.done(3.4); y *= .10/rms(y); save('m_menu', np.tanh(y), 112, norm=False, wrap=.25); return k, dict(bpm=76, bars=8, len=t.n/SR)
    if k == 'victory':
        t = Track(112, 12); root, mode = 50, 'maj'; D = lambda q, o=0: H(deg(root+12*o, mode, q))
        for i, c in enumerate([0, 3, 4, 0, 5, 3, 4, 0, 3, 4]):
            for j in range(8): t.add(harp(D(c+[0, 4, 7, 11, 9, 7, 11, 14][j], 1), 2.4, .5), i*4+j*.5, .55, .6*np.sin(j), .4, False)
            for q in (0, 2, 4): t.add(strings(D(c+q, 1), 3.9*t.b, .1, .4, 2400), i*4, .26, (q-2)*.25, .4, False)
            t.add(bees(D(c), 3.9*t.b, .1, .3, 700), i*4, .5, 0, .2, False)
            for bt in (0, 1.5, 2, 3): t.add(drum(54, .5, .8), i*4+bt, .6, 0, .2, False); t.add(shaker(.1), i*4+bt+.5, .7, .3, .1, False)
        for bt, ln, d in P['sky'][4]: t.add(harp(D(d, 2), 2.6, .9), bt, 1, 0, .4, False); t.add(reed(D(d, 1), ln*t.b*.9), bt, .26, .1, .4, False)
        for j, q in enumerate(range(0, 22)): t.add(harp(D(q, 1), 4, .6), 40+j*.09, .6, -.6+j*.055, .5, False)
        y = t.done(3); n = int(2.5*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; y *= .12/rms(y); save('m_victory', np.tanh(y), 112, norm=False); return k, dict(bpm=112, len=t.n/SR)
    t = Track(66, 5); D = lambda q, o=0: H(deg(45+12*o, 'dor', q)); t.add(bees(D(0), 14*t.b, 1, 4, 480), 0, .7, 0, .4, False)
    for j, (bt, d) in enumerate([(0, 11), (1, 9), (2, 8), (3, 7), (5, 4), (6, 5), (7, 4), (9, 0)]): t.add(harp(D(d, 1), 4, .5), bt, .9, .3*np.sin(j), .55, False)
    y = t.done(3.4); n = int(3*SR); y[:, -n:] *= np.linspace(1, 0, n)**2; save('m_over', y, 96, .7); return None
if __name__ == '__main__':
    info = dict(theme(k) for k in P)
    for k in ('menu', 'victory', 'over'):
        r = small(k)
        if r: info[r[0]] = r[1]
    json.dump(info, open('/home/claude/ao/game/src/data/music.json', 'w'), indent=1); print('done', flush=True)
