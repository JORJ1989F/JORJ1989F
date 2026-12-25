# Bronze Hill Clans: the score. Written for this game, produced by Jack Orville Rose Jr. Horns and war drums.
# Three layers a theme (calm, tense, danger), one tempo, seamless loops. Instruments: FluidR3 GM by Frank Wen. Drums are built here from scratch.
import numpy as np, os, subprocess, urllib.request, sys
from concurrent.futures import ThreadPoolExecutor
import pyloudnorm
SR = 44100; B = 'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/'; NN = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']; C = {}
def note(inst, n):
    k = (inst, n)
    if k in C: return C[k]
    f = f'/tmp/sf/{inst}-{n}.mp3'
    if not os.path.exists(f): urllib.request.urlretrieve(f'{B}{inst}-mp3/{NN[n % 12]}{n // 12 - 1}.mp3', f)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout; x = np.frombuffer(r, 'f4').copy(); i = np.argmax(np.abs(x) > .004); C[k] = x[max(0, i - 40):]; return C[k]
rs = np.random.default_rng(4)
def drum(f0, f1, dec, noise=.2, dur=1.6, click=.5, tone2=1.6):
    t = np.arange(int(SR * dur)) / SR; f = f1 + (f0 - f1) * np.exp(-t * 26); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) * np.exp(-t * dec) + .45 * np.sin(ph * tone2 + 1) * np.exp(-t * dec * 1.9) + .22 * np.sin(ph * 2.3 + 2) * np.exp(-t * dec * 3)
    n = rs.normal(0, 1, len(t)); n = np.convolve(n, np.ones(9) / 9, 'same'); x += noise * n * np.exp(-t * 34) * 3 + click * n * np.exp(-t * 240) * 3; return np.tanh(x * 1.4).astype('f4')
DR = dict(war=drum(150, 52, 4.2, .25, 2), big=drum(120, 38, 2.6, .2, 2.6), tom=drum(210, 96, 7, .22), hi=drum(330, 170, 11, .3, .8), rim=drum(900, 620, 60, .6, .25, 1.2), frame=drum(260, 128, 9, .5, .9))
def metal(fs, dec, dur): t = np.arange(int(SR * dur)) / SR; return sum(np.sin(2 * np.pi * f * t + i) * np.exp(-t * dec * (1 + i * .35)) / (1 + i * .5) for i, f in enumerate(fs)).astype('f4')
DR['anvil'] = metal([1180, 1790, 2630, 3710, 4980], 11, .7) * .35; DR['bell'] = metal([392, 784, 940, 1176, 1580, 2110], 1.5, 4) * .4; t_ = np.arange(int(SR * .12)) / SR; DR['shake'] = (rs.normal(0, 1, len(t_)) * np.exp(-t_ * 45) * np.minimum(1, t_ * 200) * .25).astype('f4')
class Mix:
    def __init__(s, beats, bpm): s.b = 60 / bpm; s.n = int(round(beats * s.b * SR)); s.L = np.zeros(s.n + SR * 6, 'f4'); s.R = s.L.copy(); s.W = np.zeros(s.n + SR * 6, 'f4')
    def put(s, x, beat, v, pan=0, wet=.25): i = int((beat * s.b) * SR); i = max(0, i); e = min(len(s.L), i + len(x)); x = x[:e - i] * v; s.L[i:e] += x * np.sqrt(.5 - pan * .5) * 1.41; s.R[i:e] += x * np.sqrt(.5 + pan * .5) * 1.41; s.W[i:e] += x * wet
    def play(s, inst, n, beat, dur, v=.5, pan=0, wet=.35, att=.012, rel=.16):
        x = note(inst, n); L = int((dur * s.b + rel) * SR); x = x[:L].copy(); 
        if len(x) < L and inst in SUS: # stretch held notes by looping the middle
            a, b = int(.55 * len(x)), int(.8 * len(x)); f = 2400; seg = x[a:b].copy()
            while len(x) < L: x = x[:b]; q = min(f, len(seg) // 2); w = np.linspace(0, 1, q); x[-q:] = x[-q:] * np.sqrt(1 - w) + seg[:q] * np.sqrt(w); x = np.concatenate([x, seg[q:]]); b = len(x)
            x = x[:L].copy()
        a = int(att * SR); r = min(len(x), int(rel * SR)); x[:a] *= np.linspace(0, 1, a); x[-r:] *= np.linspace(1, 0, r); s.put(x, beat + rs.normal(0, .006), v * (1 + rs.normal(0, .05)), pan, wet)
    def out(s, room=1.0, loop=True):
        ir = np.zeros((int(SR * 2.2 * room), 2)); t = np.arange(len(ir)) / SR; ir[:, 0] = rs.normal(0, 1, len(t)); ir[:, 1] = rs.normal(0, 1, len(t)); ir *= (np.exp(-t * 3.2 / room) * np.minimum(1, t * 60))[:, None]; k = np.exp(-np.arange(24) / 6.); k /= k.sum(); ir = np.stack([np.convolve(ir[:, i], k, 'same') for i in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); N = 1 << int(np.ceil(np.log2(len(s.W) + len(ir)))); F = np.fft.rfft(s.W, N); wet = np.stack([np.fft.irfft(F * np.fft.rfft(ir[:, i], N), N) for i in (0, 1)], 1); y = wet * .9; y[:len(s.L), 0] += s.L; y[:len(s.R), 1] += s.R
        if loop: z = np.zeros((s.n, 2)); [np.add(z[:len(y[i:i + s.n])], y[i:i + s.n], out=z[:len(y[i:i + s.n])]) for i in range(0, len(y), s.n)]; return z
        return y[:s.n + int(SR * 1.5)]
SUS = {'french_horn', 'trombone', 'tuba', 'string_ensemble_1', 'choir_aahs', 'fiddle', 'pan_flute', 'bassoon', 'bagpipe', 'cello', 'contrabass', 'clarinet', 'shakuhachi'}
SC = dict(dor=[0, 2, 3, 5, 7, 9, 10], mix=[0, 2, 4, 5, 7, 9, 10], phr=[0, 1, 3, 5, 7, 8, 10], min=[0, 2, 3, 5, 7, 8, 10], phd=[0, 1, 4, 5, 7, 8, 10], lyd=[0, 2, 4, 6, 7, 9, 11])
def deg(root, sc, d): s = SC[sc]; return root + 12 * (d // 7) + s[d % 7]
# melodies: (scale step, beats). None rests. Eight bars of four; second half answers the first.
TH = dict(
 menu=dict(bpm=84, root=57, sc='dor', lead='french_horn', col='bagpipe', pad='string_ensemble_1', bass='contrabass', ch=[0, 0, 3, 4, 0, 6, 3, 0], pat='slow', A=[(0, 1.5), (1, .5), (2, 2), (4, 3), (3, 1), (2, 1.5), (1, .5), (0, 1), (-2, 1), (1, 4), (0, 1.5), (1, .5), (2, 1), (4, 1), (6, 2), (5, 1), (4, 1), (3, 1.5), (2, .5), (1, 2), (0, 4)]),
 ash=dict(bpm=92, root=50, sc='dor', lead='french_horn', col='dulcimer', pad='string_ensemble_1', bass='contrabass', ch=[0, 0, 6, 0, 3, 2, 4, 0], pat='march', A=[(0, 1), (0, .5), (2, .5), (4, 2), (3, .5), (2, .5), (1, 1), (0, 2), (6, 1), (5, .5), (4, .5), (6, 2), (4, 1), (2, 1), (4, 2), (7, 1.5), (6, .5), (5, 1), (4, 1), (2, 1), (4, 1), (2, 2), (1, 1), (4, 1), (1, 1), (-1, 1), (0, 4)]),
 river=dict(bpm=104, root=55, sc='mix', lead='fiddle', col='pan_flute', pad='string_ensemble_1', bass='cello', ch=[0, 3, 0, 6, 0, 3, 4, 0], pat='reel', A=[(4, .5), (5, .5), (7, 1), (4, .5), (2, .5), (4, 1), (3, .5), (4, .5), (5, 1), (3, .5), (1, .5), (3, 1), (2, .5), (3, .5), (4, 1), (7, 1), (4, 1), (6, 1.5), (5, .5), (3, 1), (1, 1), (4, .5), (5, .5), (7, 1), (9, .5), (8, .5), (7, 1), (5, 1), (7, .5), (5, .5), (3, 1), (5, 1), (4, .5), (3, .5), (1, 1), (4, .5), (3, .5), (1, 1), (0, 3), (None, 1)]),
 cliff=dict(bpm=100, root=52, sc='phr', lead='pan_flute', col='tubular_bells', pad='choir_aahs', bass='contrabass', ch=[0, 1, 0, 6, 0, 1, 3, 0], pat='seven', A=[(7, 2), (8, .5), (7, .5), (4, 1), (5, 3), (4, 1), (7, 1.5), (4, .5), (3, 1), (2, 1), (3, 4), (7, 2), (9, 1), (8, 1), (8, 1.5), (7, .5), (5, 2), (5, 1), (4, 1), (3, 1), (1, 1), (0, 4)]),
 forest=dict(bpm=96, root=47, sc='min', lead='bassoon', col='marimba', pad='string_ensemble_1', bass='contrabass', ch=[0, 5, 3, 4, 0, 5, 1, 0], pat='creep', A=[(7, .5), (None, .5), (7, .5), (8, .5), (9, 1), (7, 1), (5, .5), (None, .5), (5, .5), (6, .5), (7, 2), (10, 1), (9, .5), (8, .5), (7, 1), (5, 1), (8, 1.5), (6, .5), (4, 2), (7, .5), (None, .5), (7, .5), (8, .5), (9, 1), (11, 1), (12, 1), (9, 1), (7, 2), (8, .5), (7, .5), (6, .5), (5, .5), (4, 1), (6, 1), (7, 4)]),
 rim=dict(bpm=126, root=48, sc='phd', lead='trombone', col='choir_aahs', pad='string_ensemble_1', bass='tuba', ch=[0, 0, 1, 0, 5, 1, 6, 0], pat='war', A=[(0, 1), (0, .5), (1, .5), (2, 1), (1, 1), (0, 1.5), (4, .5), (4, 2), (5, 1), (4, .5), (3, .5), (5, 1), (3, 1), (2, 1), (1, .5), (2, .5), (0, 2), (7, 1), (7, .5), (8, .5), (9, 1), (8, 1), (7, 1), (5, 1), (3, 2), (4, 1), (3, .5), (2, .5), (1, 1), (3, 1), (2, .5), (1, .5), (0, 3)]),
)
PAT = dict( # drum patterns on sixteenths over two bars: calm / tense / danger
 slow=[dict(big='x.......' * 2 + '..x.....' * 2, shake='....x...' * 4), dict(war='x.....x.x.......' * 2, rim='....x.......x.x.' * 2), dict(big='x..x..x.x...x.x.' * 2, tom='..x...x...xxx.xx' * 2)],
 march=[dict(frame='x...x.x.x...x...' * 2, shake='..x...x...x...x.' * 2), dict(war='x.....x.x..x....' * 2, rim='....x.......x...' * 2, tom='..............xx' * 2), dict(big='x...x...x...x...' * 2, hi='..xx..xx..xx.xxx' * 2, anvil='....x.......x...' * 2)],
 reel=[dict(frame='x..x..x.x..x..x.' * 2, shake='x.x.x.x.x.x.x.x.' * 2), dict(war='x...x..xx...x...' * 2, rim='..x...x...x...x.' * 2), dict(big='x..x..x.x..x..x.' * 2, hi='xxx.xxx.xxx.xxxx' * 2, anvil='....x.......x.x.' * 2)],
 seven=[dict(frame='x.....x...x.....' * 2, bell='x...............' + '.' * 16), dict(war='x...x.x...x.x...' * 2, tom='..x.....x.....x.' * 2, rim='x.x.x.x.x.x.x.x.' * 2), dict(big='x...x.x...x.x...' * 2, hi='..xx..x.xx.x..xx' * 2, anvil='x.....x.....x...' * 2)],
 creep=[dict(rim='x...x...x...x...' * 2, shake='..x..x....x..x..' * 2), dict(war='x.......x.x.....' * 2, frame='...x..x....x..x.' * 2), dict(big='x..x....x.x..x..' * 2, tom='xx..xx.xx..xx.xx' * 2, anvil='........x.......' * 2)],
 war=[dict(war='x...x...x..x..x.' * 2, frame='..x...x...x...x.' * 2), dict(tom='x.xxx.xxx.xxx.xx' * 2, rim='....x.......x...' * 2), dict(big='x.x.x.x.x.xxx.x.' * 2, hi='xxxxxxxxxxxxxxxx' * 2, anvil='....x.......x..x' * 2)])
def theme(name):
    q = TH[name]; r, sc, bars = q['root'], q['sc'], 16; M = [Mix(bars * 4, q['bpm']) for _ in range(3)]; tri = lambda c, o=0: [deg(r + o, sc, c), deg(r + o, sc, c + 2), deg(r + o, sc, c + 4)]
    for b in range(bars): # harmony
        c = q['ch'][b % 8]; t = b * 4; bs = deg(r - 12, sc, c); bs = bs - 12 if bs > 47 else bs
        M[0].play(q['bass'], bs, t, 3.8, .55, 0, .2); [M[0].play(q['pad'], n + (12 if n < 55 else 0), t, 4.0, .13, (-.35, 0, .35)[i], .5, .25, .5) for i, n in enumerate(tri(c))]
        if name == 'menu': M[0].play('bagpipe', r, t, 4.1, .05, .2, .6, .3, .4)
        for k in range(8): M[1].play('cello' if name != 'river' else 'contrabass', deg(r - 12, sc, c + [0, 0, 4, 0, 2, 0, 4, 2][k]) , t + k * .5, .42, .34, -.25, .15)
        for k in ((0, 1.5, 3) if b % 2 else (0, 2.5)): [M[2].play('trombone', n, t + k, .42, .3, .25, .3) for n in tri(c)]; M[2].play('tuba', bs, t + k, .5, .55, 0, .2)
        if b % 4 == 3: [M[2].play('french_horn', deg(r + 12, sc, c + d), t + 2, 1.9, .3, .1, .4) for d in (0, 4)]
    for rep in range(2): # tune
        t = rep * 32; 
        for d, l in q['A']:
            if d is not None:
                n = deg(r + (12 if q['lead'] in ('fiddle', 'pan_flute') and r < 55 else 0) + (12 if q['lead'] == 'french_horn' and r < 52 else 0), sc, d); M[0].play(q['lead'], n, t, l * .94, .5 if rep else .42, .1, .45, .03, .2)
                if rep: M[1].play('french_horn' if q['lead'] != 'french_horn' else 'trombone', n - (12 if n > 60 else 0), t, l * .9, .3, -.2, .4, .03); M[2].play('french_horn', n + (0 if n > 58 else 12), t, l * .85, .26, .3, .4)
            t += l
        rg = np.random.default_rng(len(name) * 7 + rep) # colour instrument answers in the gaps
        for b in range(8):
            c = q['ch'][b]; 
            if q['col'] in ('dulcimer', 'marimba'): [M[0].play(q['col'], deg(r + 12, sc, c + [0, 2, 4, 7, 4, 2][k % 6]), rep * 32 + b * 4 + k * .5, .5, .2 + .06 * (k % 2 == 0), .4, .4) for k in range(8) if rg.random() < .72]
            elif q['col'] == 'tubular_bells' and b % 2 == 0: M[0].play(q['col'], deg(r + 12, sc, c), rep * 32 + b * 4, 3.5, .3, .45, .6)
            elif q['col'] == 'pan_flute' and rep: [M[0].play('pan_flute', deg(r + 12, sc, c + d), rep * 32 + b * 4 + 2 + i * .5, .5, .22, -.4, .5) for i, d in enumerate(rg.permutation([0, 2, 4, 5])[:4])]
            elif q['col'] == 'choir_aahs': [M[1].play('choir_aahs', deg(r + 12, sc, c + d), rep * 32 + b * 4, 3.9, .2, .4 * s, .6, .15, .4) for d, s in ((0, -1), (4, 1))]
    for i, pd in enumerate(PAT[q['pat']]):
        for inst, p in pd.items():
            for bar in range(0, bars, 2):
                for k, ch in enumerate(p):
                    if ch == 'x': v = dict(war=.62, big=.7, tom=.42, hi=.2, rim=.17, frame=.36, anvil=.34, bell=.28, shake=.4)[inst] * (1.12 if k % 8 == 0 else .88 + .1 * rs.random()); M[i].put(DR[inst], bar * 4 + k * .25, v, dict(tom=-.3, hi=.35, rim=.25, frame=-.15, anvil=.4, shake=-.4, bell=.3).get(inst, 0), .22)
        if i: [M[i].put(DR['tom'], b * 4 + 3 + k * .25, .3 + k * .09, -.3 + k * .2, .25) for b in (7, 15) for k in range(4)]
    out = [m.out() for m in M]; full = sum(out); g = 10 ** ((-16 - pyloudnorm.Meter(SR).integrated_loudness(full)) / 20); pk = np.abs(full * g).max(); print(name, 'bars', bars, 'sec', round(len(full) / SR, 1), 'gain', round(g, 2), 'peak', round(pk, 2)); return [np.tanh(o * g * .95) for o in out]
def save(x, f, loop=True, br='112k'):
    if loop: p = int(SR * .15); x = np.concatenate([x[-p:], x, x[:p]]) # a little of each end outside the loop, so any decoder can loop it cleanly
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', br, f], input=np.clip(x, -.89, .89).astype('<f4').tobytes(), check=True)
def sting(name):
    m = Mix(12, 112); r = 62
    if name == 'win':
        for d, b, l in [(0, 0, .5), (0, .5, .25), (0, .75, .25), (4, 1, 1), (2, 2, .5), (4, 2.5, .5), (7, 3, 3.5)]: [m.play(i, deg(r + o, 'mix', d), b, l * .95, v, p, .5) for i, o, v, p in (('french_horn', 0, .6, .1), ('trombone', -12, .45, -.2))]
        [m.play('french_horn', deg(r, 'mix', d), 3, 3.4, .34, .3, .5) for d in (2, 4)]; m.play('tuba', r - 24, 3, 3.4, .6); [m.put(DR['war'], b, .7) for b in (0, .5, 1, 2, 2.5)]; m.put(DR['big'], 3, .95); m.put(DR['bell'], 3, .5, .2, .5); [m.put(DR['tom'], 2.5 + k * .125, .3 + k * .1) for k in range(4)]
    if name == 'lose':
        for d, b, l in [(4, 0, .9), (2, 1, .9), (1, 2, .9), (0, 3, 3)]: m.play('bassoon', deg(r - 12, 'min', d), b, l, .6, 0, .5); m.play('trombone', deg(r - 24, 'min', d), b, l, .3, .2, .4)
        m.put(DR['big'], 3, .7); m.put(DR['frame'], 5, .4); m.put(DR['frame'], 5.5, .3)
    if name == 'forge': # the ending
        for d, b, l in [(0, 0, 1), (2, 1, 1), (4, 2, 2), (3, 4, .5), (4, 4.5, .5), (5, 5, 1), (7, 6, 4)]: m.play('french_horn', deg(r, 'mix', d), b, l * .97, .55, 0, .55); m.play('fiddle', deg(r + 12, 'mix', d), b, l * .97, .22, .35, .5)
        for b, c in ((0, 0), (2, 3), (4, 4), (6, 0)): [m.play('string_ensemble_1', deg(r - 12, 'mix', c + d), b, 2.2 if b < 6 else 5, .22, .3 * (d - 2), .5, .1, .5) for d in (0, 2, 4)]
        m.put(DR['bell'], 6, .5); m.put(DR['big'], 6, .6)
    y = m.out(1.1, False); return y * 10 ** ((-15 - pyloudnorm.Meter(SR).integrated_loudness(y)) / 20)
if __name__ == '__main__':
    os.makedirs('/tmp/sf', exist_ok=True); need = {(i, n) for i in ('french_horn', 'trombone', 'tuba', 'string_ensemble_1', 'choir_aahs', 'fiddle', 'pan_flute', 'bassoon', 'bagpipe', 'cello', 'contrabass', 'dulcimer', 'marimba', 'tubular_bells') for n in range(30, 86) if not os.path.exists(f'/tmp/sf/{i}-{n}.mp3')}
    def get(k):
        i, n = k
        try: urllib.request.urlretrieve(f'{B}{i}-mp3/{NN[n % 12]}{n // 12 - 1}.mp3', f'/tmp/sf/{i}-{n}.mp3')
        except Exception as e: print('no', k, e)
    with ThreadPoolExecutor(12) as ex: list(ex.map(get, need))
    for n in (sys.argv[1:] or TH):
        if n in TH: [save(x, f'audio/{n}{i}.mp3') for i, x in enumerate(theme(n))]
    if not sys.argv[1:]: [save(sting(s), f'audio/{s}.mp3', False) for s in ('win', 'lose', 'forge')]
