# Amberdeep. Produced by Jack Orville Rose Jr. Composes and records every tune and sound from nothing: plucked bass, wood, clay drums, glass and air.
import numpy as np, ctypes, os, sys, json, subprocess
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100; OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); KS = ctypes.CDLL('/tmp/ks.so'); rng = np.random.default_rng(11); SEED = [1]
def pluck(f, d, bright=.5, decay=1.6, pos=.18): n = int(d * SR); o = np.zeros(n); SEED[0] += 1; KS.pluck(ctypes.c_double(f), n, ctypes.c_double(bright), ctypes.c_double(decay), ctypes.c_double(pos), SR, SEED[0], o.ctypes.data_as(ctypes.c_void_p)); e = np.ones(n); k = min(n, 900); e[-k:] = np.linspace(1, 0, k); return o * e
T = lambda d: np.arange(int(d * SR)) / SR
def flt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x)
    return x
noise = lambda d: rng.standard_normal(int(d * SR))
def bass(f, d): x = pluck(f, d + .25, .32, 2.2, .12); return flt(x, 32, 1500) * 1.25 + np.sin(2 * np.pi * f * T(d + .25))[:len(x)] * np.exp(-T(d + .25) * 3)[:len(x)] * .28
def pizz(f, d): return flt(pluck(f, .7, .75, .55, .22), 120) * .9
def guitar(f, d): return flt(pluck(f, d + .5, .6, 1.8, .2), 90, 6000) * .7
def marimba(f, d): t = T(.8); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 18) + .12 * np.sin(2 * np.pi * f * 9.4 * t) * np.exp(-t * 40)) * .7
def bone(f, d): t = T(.35); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 15) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 26) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 60)) * .75
def glass(f, d): t = T(d + 1.8); return np.sin(2 * np.pi * f * t + 1.6 * np.sin(2 * np.pi * f * 3.5 * t) * np.exp(-t * 5)) * np.exp(-t * 2.2) * .42
def ocarina(f, d): t = T(d + .12); e = np.minimum(1, t / .05) * np.clip((d + .12 - t) / .12, 0, 1); v = 1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t * 3); ph = 2 * np.pi * np.cumsum(f * v) / SR; return (np.sin(ph) + .12 * np.sin(2 * ph) + .05 * flt(noise(d + .12), 1500, 5000)[:len(t)]) * e * .42
def reed(f, d): t = T(d + .1); e = np.minimum(1, t / .06) * np.clip((d + .1 - t) / .1, 0, 1); ph = 2 * np.pi * np.cumsum(f * (1 + .004 * np.sin(2 * np.pi * 5 * t))) / SR; x = sum(np.sin(k * ph) / k ** 1.3 for k in (1, 2, 3, 4, 5, 7)); return x * e * .22
def pad(f, d): t = T(d + .6); e = np.minimum(1, t / .5) * np.clip((d + .6 - t) / .6, 0, 1); x = sum(np.sin(2 * np.pi * f * k * (1 + dt) * t + k) / k ** 1.7 for k in (1, 2, 3, 4) for dt in (-.0025, .0025)); return x * e * .12
def trem(f, d): t = T(d); return flt(sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9)), 200, 4500) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 11 * t))) * np.minimum(1, t / .03) * np.clip((d - t) / .05, 0, 1) * .13
def thud(v=1, f=62): t = T(.42); return np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 28)) / 10)) * np.exp(-t * 11) * v + flt(noise(.42), 60, 500) * np.exp(-t * 38) * .3 * v
def udu(v=1, f=150): t = T(.3); return np.sin(2 * np.pi * (f * t + f * .02 * np.exp(-t * 20))) * np.exp(-t * 15) * v * .6 + flt(noise(.3), 300, 1600) * np.exp(-t * 60) * .2 * v
def knock(v=1, f=820): t = T(.14); return np.sin(2 * np.pi * f * t) * np.exp(-t * 48) * v * .5 + flt(noise(.14), 900, 4000) * np.exp(-t * 90) * .3 * v
def shaker(v=1): t = T(.09); return flt(noise(.09), 5200, 11000) * np.minimum(1, t / .015) * np.exp(-t * 45) * v * .3
def brush(v=1): t = T(.2); return flt(noise(.2), 1800, 8000) * np.exp(-t * 20) * v * .25
IRS = {}
def room(k, dec):
    if (k, dec) not in IRS: n = int(k * SR); t = np.arange(n) / SR; ir = np.stack([flt(rng.standard_normal(n), 250, 6500 / (1 + dec * .15)) * np.exp(-t * dec) for _ in (0, 1)]); IRS[(k, dec)] = ir / np.sqrt((ir ** 2).sum(1, keepdims=True))
    return IRS[(k, dec)]
SCALES = dict(maj=[0, 2, 4, 5, 7, 9, 11], dor=[0, 2, 3, 5, 7, 9, 10], min=[0, 2, 3, 5, 7, 8, 10], phr=[0, 1, 3, 5, 7, 8, 10], lyd=[0, 2, 4, 6, 7, 9, 11], mix=[0, 2, 4, 5, 7, 9, 10])
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
class Tune:
    def __init__(s, bpm, bars, root, scale, swing=0, wet=.18, rm=(1.6, 4)): s.b = 60 / bpm; s.bars = bars; s.n = int(round(bars * 4 * s.b * SR)); s.root = root; s.sc = SCALES[scale]; s.sw = swing; s.wet = wet; s.rm = rm; s.L = {}
    def deg(s, d, o=0, acc=0): d -= 1; return s.root + 12 * (o + d // 7) + s.sc[d % 7] + acc
    def at(s, beat): f = beat % 1; return (beat + (s.sw if abs(f - .5) < .01 else 0)) * s.b
    def put(s, layer, beat, x, v=1, pan=0): L = s.L.setdefault(layer, np.zeros((2, s.n))); i = int(s.at(beat) * SR) % s.n; idx = (i + np.arange(len(x))) % s.n; a = (pan + 1) * np.pi / 4; np.add.at(L[0], idx, x * v * np.cos(a) * 1.3); np.add.at(L[1], idx, x * v * np.sin(a) * 1.3)
    def mel(s, layer, inst, text, o=0, v=1, pan=0, grid=.5, start=0):
        toks = text.replace('|', ' ').split(); i = 0
        while i < len(toks):
            k = toks[i]; j = i + 1
            while j < len(toks) and toks[j] == '-': j += 1
            if k not in '.-': acc = k.count('#') - k.count('b'); oc = k.count("'") - k.count(','); d = int(k.strip("#b',")); s.put(layer, start + i * grid, inst(hz(s.deg(d, o + oc, acc)), (j - i) * grid * s.b), v * (1 + .1 * rng.standard_normal() * .6), pan)
            i = j
    def drums(s, layer, inst, pat, v=1, pan=0, bars=None, every=1):
        for b in range(s.bars):
            if bars and b not in bars: continue
            for i, c in enumerate(pat.replace(' ', '')):
                if c != '.': s.put(layer, b * 4 + i * 4 / len(pat.replace(' ', '')), inst(v * {'x': .7, 'X': 1, 'o': .4}[c] * (1 + .08 * rng.standard_normal())), 1, pan)
    def chords(s, layer, inst, prog, style, o=0, v=1, pan=0):
        for b, d in enumerate((prog * (s.bars // len(prog) + 1))[:s.bars]):
            tri = [d, d + 2, d + 4]
            for beat, which in style: 
                for q in which: s.put(layer, b * 4 + beat, inst(hz(s.deg(tri[q % 3], o + q // 3)), 3.6 * s.b if inst is pad else .5 * s.b), v, pan + (q - 1) * .25)
    def walk(s, layer, prog, pat, o=-2, v=1):
        P = (prog * (s.bars // len(prog) + 1))[:s.bars]
        for b, d in enumerate(P):
            for beat, off, ln in pat: s.put(layer, b * 4 + beat, bass(hz(s.deg(d + off, o)), ln * s.b), v)
    def save(s, name, gains):
        for l, x in s.L.items():
            wet = np.stack([fftconvolve(np.tile(x[c], 2), room(*s.rm)[c])[s.n:2 * s.n] for c in (0, 1)]); y = x + wet * s.wet * 2.2; y = np.stack([flt(np.tile(c, 2), 30)[s.n:] for c in y]); g = gains.get(l, .2); rms = np.sqrt((y ** 2).mean()); y = np.tanh(y * g / rms * .9) ; y *= min(1, .89 / np.abs(y).max()); write(f'{name}_{l}' if l else name, y, loop=True)
        META['tunes'][name] = dict(layers=list(s.L), len=s.n / SR, bpm=60 / s.b)
META = dict(tunes={}, pre=.1, sfx={})
def write(name, y, loop=False, br='112k'):
    if loop: p = int(.1 * SR); y = np.concatenate([y[:, -p:], y, y[:, :p]], 1)
    raw = (np.clip(y, -1, 1).T * 32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', str(y.shape[0]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', br, f'{OUT}/{name}.mp3'], input=raw, check=True)
two = [(0, 0, 1), (2, 4, 1)]; only = sys.argv[2].split(',') if len(sys.argv) > 2 else None; want = lambda n: not only or n in only
if want('garden'):
    t = Tune(118, 16, 55, 'maj', .14); P = [1, 4, 1, 5, 1, 4, 5, 1, 6, 4, 1, 5, 4, 2, 5, 1]; t.walk('calm', P, [(0, 0, 1), (2, 4, .8), (3.5, 2, .4)]); t.chords('calm', pizz, P, [(1, (0, 1, 2)), (3, (0, 1, 2))], 0, .4, .3)
    t.mel('calm', marimba, "3 . 5 3 1' - 6 5 | 4 . 6 4 2' - 1' . | 5 - 3 5 1' 7 6 5 | 2 - - . 5 6 7 . | 3 . 5 3 1' - 6 5 | 4 . 6 1' 3' - 2' 1' | 7 - 2' - 5 6 7 2' | 1' - - - . . . . | 6 . 1' 6 3' - 2' 1' | 6 . 4 6 1' - 6 . | 5 3 5 1' 3' - 1' 5 | 2' - 7 5 2 - - . | 4 . 6 1' 4' - 3' 1' | 2' . 6 4 2 - 4 6 | 5 7 2' 4' 3' 2' 7 5 | 1' - - - 1 - . .", 0, .75, -.2)
    t.drums('tense', thud, 'X...x...X...x..o', .8); t.drums('tense', knock, '..x...x...x.x.x.', .5, .4); t.drums('tense', shaker, 'oxoxoxoxoxoxoxox', .6, -.4); t.mel('tense', pizz, ' '.join(["1 5 3 5 1' 5 3 5"] * 2 + ["1 5 3 5 7, 5 2 5"] * 2) + ' ' + ' '.join(["1 5 3 5 1' 5 3 5"] * 12), 0, .35, .5)
    t.drums('danger', thud, 'X.xxX.xxX.xxX.xx', 1); t.mel('danger', trem, ' '.join(["5 - - - 5# - - -", "6 - - - 5 - - -"] * 8), 0, .8, .1); t.drums('danger', udu, 'x.xoxoxxx.xoxxxx', .7, .3); t.save('garden', dict(calm=.13, tense=.085, danger=.1))
if want('clay'):
    t = Tune(98, 16, 52, 'dor', 0, .26, (2.2, 3)); P = [1, 1, 4, 1, 7, 4, 1, 1, 3, 7, 4, 1, 6, 7, 1, 1]; t.walk('calm', P, [(0, 0, 1.4), (1.5, 0, .4), (2.5, 4, .9)]); t.chords('calm', guitar, P, [(.5, (0,)), (1, (1,)), (2, (2,)), (3, (1, 2)), (3.5, (0,))], 0, .4, .3)
    t.mel('calm', ocarina, "5 - - 4 3 - 4 5 | 1' - - - 7 5 - . | 6 - - 5 4 - 3 2 | 3 - 1 - - - . . | 2 - 4 - 7 - 6 5 | 6 - - 4 6 - 1' - | 5 - - - - 4 3 2 | 1 - - - . . . . | 3 - 5 - 7 - 5 - | 2' - - 7 - 5 4 2 | 4 - 6 - 1' - 6 4 | 5 - - - 3 - - . | 6 - 1' - 3' - 1' 6 | 7 - 2' - 4' - 2' 7 | 1' - - 5 3 - 4 5 | 1 - - - - . . .", 1, .8, -.15)
    t.drums('tense', udu, 'X..x..x.X.x...x.', 1); t.drums('tense', lambda v: udu(v, 235), '...x..o...x..x.x', .7, .4); t.drums('tense', shaker, 'x.xxx.xxx.xxx.xx', .5, -.4); t.mel('tense', guitar, ' '.join(["1 . 5 . 4 5 . 3"] * 16), 0, .5, .3)
    t.drums('danger', thud, 'X..X..X.X..X..Xx', 1); t.mel('danger', reed, ' '.join(["1 - 2b - 1 - 7, -", "1 - 3 - 2b - 1 -"] * 8), 0, .8, .1); t.drums('danger', knock, 'x.x.xx.xx.x.xx.x', .6, -.3); t.save('clay', dict(calm=.125, tense=.085, danger=.1))
if want('fossil'):
    t = Tune(108, 16, 50, 'dor', 0, .3, (2.6, 2.4)); P = [1, 1, 7, 7, 1, 1, 4, 4, 6, 6, 7, 7, 1, 5, 1, 1]; t.walk('calm', P, [(0, 0, 1.6), (2, 7, .7), (3, 4, .8)]); t.chords('calm', pad, P, [(0, (0, 2, 3))], 0, .55)
    t.mel('calm', bone, "1' . 5 . 4 5 . 1' | . 7 . 5 . 4 3 . | 2 . 4 . 7 . 4 2 | . 4 . 7 . 2' . . | 1' . 5 . 3 5 . 1' | . 3' . 2' . 1' 5 . | 4 . 6 . 1' . 6 4 | . 6 . 1' . 4' . . | 3' . 1' . 6 1' . 3' | . 4' . 3' . 1' . . | 2' . 7 . 4 7 . 2' | . 4' . 2' . 7 . . | 5 . 1' . 3' . 5' . | 2' . 7 . 5 . 2 . | 1 3 5 1' 5 3 1 . | 1' . . . 1 . . .", 1, .75, -.25)
    t.drums('tense', thud, 'X.....x.X...x...', .9); t.drums('tense', lambda v: knock(v, 1200), 'x..x..x.x..x.xx.', .6, .35); t.mel('tense', bone, ' '.join(["1 5 1 5 4 5 1 5", "1 5 1 5 7, 5 2 5"] * 8), 0, .5, .45); t.drums('danger', thud, 'XxxXxxXxXxxXxxXx', 1); t.mel('danger', trem, ' '.join(["1' - - - - - - -", "2'b - - - - - - -"] * 8), 0, .8, 0); t.drums('danger', lambda v: knock(v, 640), 'xxxxxxxxxxxxxxxx', .5, -.3); t.save('fossil', dict(calm=.12, tense=.085, danger=.1))
if want('amber'):
    t = Tune(84, 12, 47, 'min', 0, .5, (3.4, 1.7)); P = [1, 6, 3, 7, 1, 6, 4, 5, 6, 7, 1, 1]; t.walk('calm', P, [(0, 0, 2.4), (2.5, 4, 1.1)]); t.chords('calm', pad, P, [(0, (0, 1, 2))], 0, .7)
    t.mel('calm', glass, "5' . . 3' . . 2' . | . . 1' . . . 3' . | 5' . . 7' . . 5' . | . . 4' . 2' . . . | 5' . . 3' . . 1'' . | . . 7' . . . 3' . | 4' . . 6' . . 4' . | 7 . . 2' . . 5' . | 6' . . 3' . . 1' . | 7' . . 4' . . 2' . | 1'' . . . 5' . . . | 3' . . . . . . .", 1, .7, .15)
    t.drums('tense', lambda v: thud(v, 48), 'X.......x.X.....', 1); t.mel('tense', pizz, ' '.join(["1 . . 5 . . 3 .", "1 . . 5 . 6 . 5"] * 6), 0, .6, -.4); t.drums('tense', lambda v: knock(v, 2100), '....o.......o..o', .4, .5); t.drums('danger', lambda v: thud(v, 55), 'Xx..Xx..Xx..Xx..', 1); t.mel('danger', trem, ' '.join(["5 - - - 6 - - -", "5 - - - 4# - - -"] * 6), 0, .8, 0); t.save('amber', dict(calm=.12, tense=.08, danger=.1))
if want('hot'):
    t = Tune(134, 16, 48, 'phr', 0, .2, (1.6, 4)); P = [1, 1, 2, 1, 1, 1, 7, 1, 4, 4, 2, 1, 6, 7, 2, 1]; t.walk('calm', P, [(0, 0, .5), (.5, 0, .3), (1.5, 7, .4), (2, 0, .5), (3, 4, .4), (3.5, 6, .4)]); t.chords('calm', guitar, P, [(1, (0, 1, 2)), (2.5, (0, 1, 2))], 0, .35, .3)
    t.mel('calm', reed, "1' - - 2' 1' - 7 - | 5 - - - - . 5 6 | 6 - - 7 6 - 4 - | 5 - - - . . 1 3 | 5 - 1' - 3' - 2' 1' | 2' - - 1' 7 - 5 - | 7 - - 5 4 - 2 - | 1 - - - . . . . | 4' - - 3' 1' - 6 - | 4 - 6 - 1' - 3' - | 2' - - 4' 3' - 2' - | 1' - - - . . 5 5 | 6 - 1' - 3' - 1' - | 7 - 2' - 4' - 2' - | 2' - - 1' 6 - 2 - | 1 - - - - . . .", 0, .8, -.15)
    t.drums('tense', thud, 'X..xX.x.X..xX.xx', 1); t.drums('tense', shaker, 'xoxoxoxoxoxoxoxo', .7, -.4); t.drums('tense', udu, '..x...x...x..xx.', .8, .4); t.drums('danger', thud, 'XxXxXxXxXxXxXxXx', 1); t.mel('danger', trem, ' '.join(["1' - 2' - 1' - 2' -", "3' - 2' - 1' - 7 -"] * 8), 0, .8, 0); t.drums('danger', lambda v: knock(v, 540), 'X.xXx.X.X.xXx.Xx', .7, .3); t.save('hot', dict(calm=.12, tense=.09, danger=.1))
if want('menu'):
    t = Tune(90, 16, 55, 'lyd', .1, .34, (2.4, 2.6)); P = [1, 2, 1, 6, 4, 2, 1, 1, 3, 6, 2, 5, 4, 2, 1, 1]; t.walk('', P, [(0, 0, 1.7), (2, 4, 1.4)]); t.chords('', guitar, P, [(.5, (1,)), (1, (2,)), (1.5, (3,)), (2.5, (2,)), (3, (1,)), (3.5, (2,))], 0, .55, .25); t.chords('', pad, P, [(0, (0, 1, 2))], 0, .35)
    t.mel('', ocarina, "5 - - - 3 - 5 - | 6 - - 4 2 - - . | 3 - 5 - 1' - 7 - | 6 - - - - - . . | 1' - - 6 4 - 6 - | 2' - - 1' 6 - 4 - | 5 - - - 3 - 2 - | 1 - - - . . . . | 7 - - 5 3 - 5 - | 1' - - 7 6 - 3 - | 4 - 6 - 2' - 1' - | 7 - - - 5 - . . | 6 - 1' - 3' - 1' - | 2' - - 6 4 - 2 - | 3 - 5 - 1' - 5 - | 1' - - - - - . .", 1, .6, -.1); t.save('menu', {'': .12})
if want('power'):
    t = Tune(150, 4, 55, 'mix', 0, .2); P = [1, 7, 4, 5]; t.walk('', P, [(0, 0, .4), (1, 7, .4), (2, 0, .4), (3, 7, .4)]); t.mel('', marimba, "1' 3' 5' 3' 1' 3' 5' 3' | 7 2' 4' 2' 7 2' 4' 2' | 6 1' 4' 1' 6 1' 4' 1' | 5 7 2' 4' 5' 4' 2' 7", 1, .7, .2); t.mel('', glass, "1'' - - - - - - - | 7' - - - - - - - | 6' - - - - - - - | 5' - - - 7' - - -", 0, .5); t.drums('', thud, 'X.x.X.x.X.x.X.x.', .9); t.drums('', shaker, 'xxxxxxxxxxxxxxxx', .7); t.save('power', {'': .15})
if want('bonus'):
    t = Tune(138, 16, 53, 'maj', .12); P = [1, 6, 2, 5, 1, 6, 2, 5, 4, 4, 1, 6, 2, 5, 1, 1]; t.walk('', P, [(0, 0, .5), (1, 4, .5), (2, 2, .5), (3, 4, .5)]); t.chords('', guitar, P, [(.5, (0, 1, 2)), (1.5, (0, 1, 2)), (2.5, (0, 1, 2)), (3.5, (0, 1, 2))], 0, .35, .35)
    t.mel('', marimba, "5 3 5 1' - 3' - 1' | 6 3 6 1' - 6 - . | 2' - 6 4 2 4 6 2' | 7 - 5 - 2' - . . | 5 3 5 1' - 3' - 5' | 6' - 3' 1' 6 - 1' - | 4' 2' 6 4 2' - 1' 6 | 7 2' 5' - 5 - . . | 6 1' 4' - 6' - 4' 1' | 6 - 1' 6 4 - . . | 5 1' 3' - 5' - 3' 1' | 6 - 3' 1' 6 - . . | 2' - 4' 6' - 4' 2' 6 | 7 - 2' 5' - 4' 2' 7 | 1' 3' 5' 1'' - 5' 3' 1' | 1' - . 5 1' - . .", 0, .75); t.drums('', knock, 'X..xX..xX..xX.xx', .6, .3); t.drums('', thud, 'X...X...X...X...', .7); t.drums('', shaker, '..x...x...x...x.', .8, -.3); t.save('bonus', {'': .14})
if want('victory'):
    t = Tune(112, 16, 55, 'maj', 0, .3, (2.4, 2.6)); P = [1, 5, 6, 4, 1, 5, 4, 5, 6, 3, 4, 1, 4, 5, 1, 1]; t.walk('', P, [(0, 0, 1), (1.5, 0, .4), (2, 4, 1), (3, 2, .8)]); t.chords('', guitar, P, [(0, (0, 1, 2, 3)), (1, (1, 2)), (1.5, (3,)), (2, (0, 1, 2)), (3, (2, 3))], 0, .4, .25); t.chords('', pad, P, [(0, (0, 1, 2))], 1, .4)
    t.mel('', ocarina, "5 - 1' - 3' - - 2' | 2' - 7 - 5 - - . | 6 - 1' - 3' - 4' 3' | 1' - 6 - 4 - - . | 5 - 1' - 3' - 5' - | 4' - 2' - 7 - 2' - | 1' - 6 - 4 6 1' 3' | 2' - - - - - . . | 3' - - 1' 6 - 1' - | 3' - - 5' 7 - - - | 1' - 4' - 6' - 5' 4' | 5' - 3' - 1' - - - | 6 - 1' - 4' - 3' 1' | 2' - 5' - 7' - 5' 2' | 1'' - - - 5' - 3' - | 1' - - - - - . .", 0, .8, -.1); t.mel('', marimba, ' '.join(["1 3 5 1' 5 3 5 3"] * 16), 1, .3, .4); t.drums('', thud, 'X.....x.X...x...', .8); t.drums('', shaker, '..x...x...x...x.', .7, -.3); t.save('victory', {'': .14})
if want('scene'):
    t = Tune(76, 12, 55, 'maj', 0, .45, (3, 2)); P = [1, 3, 6, 4, 1, 3, 4, 5, 6, 4, 1, 1]; t.chords('', guitar, P, [(0, (0,)), (.5, (1,)), (1, (2,)), (1.5, (3,)), (2, (2,)), (2.5, (1,)), (3, (2,)), (3.5, (1,))], 0, .7, .2); t.walk('', P, [(0, 0, 3)], -2, .7); t.mel('', glass, ". . 5 . 3' . . . | . . 7 . 5' . . . | . . 1' . 6 . 5 . | 4 . . . 6 . . . | . . 5 . 1'' . . . | 7' . . . 5' . . . | 6' . . . 4' . 3' . | 2' . . . . . . . | 3' . 1' . 6 . . . | 4' . 3' . 1' . . . | 5' . . . 3' . . . | 1' . . . . . . .", 1, .55); t.save('scene', {'': .11})
# ---------- sounds, all on one tape with a list of where each begins
S = {}
def add(name, fn, k=4, g=.8):
    for i in range(k): rng2 = i; x = fn(i, 1 + (i - (k - 1) / 2) * .05); x = np.asarray(x); f = min(len(x), 300); x[-f:] *= np.linspace(1, 0, f); S[f'{name}{i}' if k > 1 else name] = x / (np.abs(x).max() + 1e-9) * g
def grit(d, lo, hi, dens, dec): n = int(d * SR); x = np.zeros(n); 
def grains(d, lo, hi, cnt, gl=.006, dec=9): 
    n = int(d * SR); x = np.zeros(n + 2000); 
    for _ in range(cnt): p = int(rng.random() ** 1.4 * (n - 100)); m = int(gl * SR * (.5 + rng.random())); x[p:p + m] += rng.standard_normal(m) * np.hanning(m) * rng.random() ** 2 * np.exp(-p / SR * dec)
    return flt(x[:n], lo, hi)
if not only or 'sfx' in only:
    t = T
    add('step', lambda i, p: flt(noise(.09), 180, 900 * p) * np.exp(-t(.09) * 55) + grains(.09, 1500, 5000, 8) * .4, 4, .28)
    add('loam', lambda i, p: grains(.22, 150, 1600 * p, 60, .012, 10) + flt(noise(.22), 80, 400) * np.exp(-t(.22) * 26) * .7, 4, .55); add('gravel', lambda i, p: grains(.3, 900, 7000 * p, 130, .004, 7) + grains(.3, 300, 1500, 30, .01, 9) * .8, 4, .62)
    add('clay', lambda i, p: flt(noise(.26), 90, 520 * p) * (np.sin(np.pi * np.minimum(1, t(.26) / .26)) ** 2) * (1 + .7 * np.sin(2 * np.pi * 23 * t(.26))) , 4, .5); add('shale', lambda i, p: grains(.2, 1200, 6000 * p, 26, .003, 16) + np.pad(knock(1, 1500 * p), (0, int(.2 * SR) - int(.14 * SR))), 4, .55)
    add('amber', lambda i, p: sum(np.sin(2 * np.pi * f * p * t(.3)) * np.exp(-t(.3) * (14 + k * 6)) / (k + 1) for k, f in enumerate((1900, 3170, 4870, 7100))) + grains(.3, 2500, 9000, 20, .002, 14) * .7, 4, .4); add('basalt', lambda i, p: np.pad(knock(1.2, 430 * p), (0, int(.3 * SR) - int(.14 * SR))) + grains(.3, 400, 3000, 50, .006, 12) * .8 + thud(.6, 90 * p)[:int(.3 * SR)], 4, .7)
    add('ash', lambda i, p: flt(noise(.24), 700, 3600 * p) * np.sin(np.pi * t(.24) / .24) ** 2, 4, .22); add('root', lambda i, p: sum(np.roll(np.pad(knock(.8, 300 * p + 60 * k), (0, int(.35 * SR) - int(.14 * SR))), int(k * .06 * SR)) for k in range(4)) + grains(.35, 300, 2200, 40, .01, 5), 4, .6)
    add('bead', lambda i, p: np.sin(2 * np.pi * 880 * t(.35)) * np.exp(-t(.35) * 11) + .5 * np.sin(2 * np.pi * 2640 * t(.35)) * np.exp(-t(.35) * 20) + .25 * np.sin(2 * np.pi * 1760 * t(.35)) * np.exp(-t(.35) * 14), 1, .4)
    add('vein', lambda i, p: sum(np.pad(glass(hz(67 + s), .2)[:int(1.4 * SR)], (int(k * .075 * SR), 0))[:int(1.4 * SR)] for k, s in enumerate((0, 4, 7, 12, 16, 19))), 1, .6)
    add('thump', lambda i, p: thud(1, 70 * p) + np.pad(knock(.7, 330 * p), (0, int(.42 * SR) - int(.14 * SR))), 4, .8); add('lured', lambda i, p: np.sin(2 * np.pi * np.cumsum(700 + 500 * t(.16) / .16) / SR) * np.sin(np.pi * t(.16) / .16) , 1, .25)
    for k in range(1, 6): add(f'puff{k}_', lambda i, p, k=k: flt(noise(.2), 500 + 120 * k, 2600 + 400 * k) * np.sin(np.pi * t(.2) / .2) + .5 * np.sin(2 * np.pi * np.cumsum(180 * 1.22 ** k * (1 + .5 * t(.2) / .2)) / SR) * np.sin(np.pi * t(.2) / .2), 1, .5)
    add('hiss', lambda i, p: flt(noise(.35), 2500, 9000) * np.exp(-t(.35) * 8), 1, .2); add('pop', lambda i, p: flt(noise(.7), 300, 5000) * np.exp(-t(.7) * 45) + .8 * np.sin(2 * np.pi * np.cumsum((520 + 900 * t(.7)) * p * (1 + .06 * np.sin(2 * np.pi * 17 * t(.7)))) / SR) * np.exp(-t(.7) * 5) * np.minimum(1, t(.7) / .03), 4, .5)
    add('squash', lambda i, p: thud(1, 85)[:int(.4 * SR)] + np.sin(2 * np.pi * np.cumsum(1300 * p * np.exp(-t(.4) * 5)) / SR) * np.exp(-t(.4) * 8) * .6 + flt(noise(.4), 200, 1200) * np.exp(-t(.4) * 18) * .5, 4, .7)
    add('wobble', lambda i, p: sum(np.pad(knock(.6 + .1 * k, 240 * p + 20 * (k % 2)), (int(k * .075 * SR), 0))[:int(.6 * SR)] if int(k * .075 * SR) + int(.14 * SR) >= int(.6 * SR) else np.pad(knock(.6 + .1 * k, 240 * p + 20 * (k % 2)), (int(k * .075 * SR), int(.6 * SR) - int(k * .075 * SR) - int(.14 * SR))) for k in range(6)), 1, .5); add('held', lambda i, p: flt(noise(.5), 100, 700) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 14 * t(.5)))) * np.sin(np.pi * t(.5) / .5), 1, .4); add('strain', lambda i, p: np.sin(2 * np.pi * np.cumsum(300 + 160 * t(.5)) / SR) * (.5 + .5 * np.sin(2 * np.pi * 19 * t(.5))) * np.sin(np.pi * t(.5) / .5), 1, .35)
    add('fall', lambda i, p: flt(noise(.5), 200, 1800) * (t(.5) / .5) ** 1.5 * np.clip((.5 - t(.5)) / .04, 0, 1), 1, .4); add('land', lambda i, p: np.pad(thud(1.2, 48 * p), (0, int(.6 * SR) - int(.42 * SR))) + grains(.6, 200, 3500, 110, .01, 8) * .9, 4, .9); add('burst', lambda i, p: grains(.5, 400, 5500, 120, .007, 9) + np.pad(knock(1, 500 * p), (0, int(.5 * SR) - int(.14 * SR))), 4, .6); add('roll', lambda i, p: flt(noise(1), 90, 600) * (.6 + .4 * np.sin(2 * np.pi * 11 * t(1))) * np.sin(np.pi * t(1)), 1, .5); add('clack', lambda i, p: knock(1, 900) + .5 * knock(1, 1500), 1, .6)
    add('boom', lambda i, p: sosfilt(butter(2, 300, 'low', fs=SR, output='sos'), noise(1.4)) * np.exp(-t(1.4) * 4) * 2.4 + np.sin(2 * np.pi * np.cumsum(90 * np.exp(-t(1.4) * 3) + 28) / SR) * np.exp(-t(1.4) * 3.5) + grains(1.4, 500, 4000, 150, .008, 4) * .5, 1, 1); add('splat', lambda i, p: flt(noise(.4), 200, 1500) * np.exp(-t(.4) * 14) * (1 + np.sin(2 * np.pi * 31 * t(.4))) + np.sin(2 * np.pi * np.cumsum(420 * np.exp(-t(.4) * 9)) / SR) * np.exp(-t(.4) * 10), 1, .6); add('stuck', lambda i, p: np.sin(2 * np.pi * np.cumsum(240 - 160 * t(.35) / .35) / SR) * np.exp(-t(.35) * 7), 1, .4)
    add('creak', lambda i, p: np.sign(np.sin(2 * np.pi * np.cumsum(70 * p + 40 * t(.4)) / SR)) * np.sin(np.pi * t(.4) / .4) * .4 + 0, 4, .16); add('squeeze', lambda i, p: flt(noise(.4), 80, 420) * np.sin(np.pi * t(.4) / .4), 1, .4); add('pour', lambda i, p: grains(.25, 1500, 7000, 70, .003, 3), 4, .22); add('gatewarn', lambda i, p: flt(noise(.9), 150, 900) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 26 * t(.9)))) * np.sin(np.pi * t(.9) / .9), 1, .35); add('gate', lambda i, p: np.pad(thud(1, 74), (0, int(.7 * SR) - int(.42 * SR))) + sum(np.pad(knock(1, f), (int(d * SR), int(.7 * SR) - int(.14 * SR) - int(d * SR))) for d, f in ((0, 700), (.09, 560), (.2, 800))), 1, .7)
    add('steamwarn', lambda i, p: flt(noise(.9), 3000, 9000) * (t(.9) / .9) ** 2, 1, .3); add('steam', lambda i, p: flt(noise(1.1), 900, 9000) * np.minimum(1, t(1.1) / .03) * np.exp(-t(1.1) * 2.2), 1, .6); add('breach', lambda i, p: flt(noise(1.2), 40, 500) * np.sin(np.pi * t(1.2) / 1.2) + np.sin(2 * np.pi * np.cumsum(60 + 30 * t(1.2)) / SR) * np.sin(np.pi * t(1.2) / 1.2) * .7, 1, .8); add('cool', lambda i, p: flt(noise(.5), 2000, 8000) * np.exp(-t(.5) * 6), 1, .25); add('melt', lambda i, p: np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t(.4) * 5)) / SR) * np.exp(-t(.4) * 7), 1, .4)
    add('slide', lambda i, p: flt(noise(.5), 1800, 7000) * np.sin(np.pi * t(.5) / .5) * .7 + np.sin(2 * np.pi * np.cumsum(1500 + 700 * t(.5)) / SR) * np.sin(np.pi * t(.5) / .5) * .15, 1, .25); add('bump', lambda i, p: thud(.7, 100)[:int(.2 * SR)], 1, .3)
    def ch(ns, inst, gap, d):
        o = np.zeros(int(d * SR))
        for k, n in enumerate(ns): x = inst(hz(n), .5); a = int(k * gap * SR); m = min(len(x), len(o) - a); o[a:a + m] += x[:m]
        return o
    add('power', lambda i, p: ch([55, 62, 67, 71, 74, 79, 83, 86], glass, .05, 1.8) + np.pad(thud(1.3, 50), (0, int(1.8 * SR) - int(.42 * SR))) * 2, 1, .85); add('powerlow', lambda i, p: ch([74, 71, 74, 71], marimba, .12, .9), 1, .4); add('powerend', lambda i, p: ch([71, 67, 62, 55], marimba, .09, 1), 1, .5)
    add('caught', lambda i, p: ch([67, 66, 64, 61, 55], marimba, .13, 1.4) + np.pad(flt(noise(.5), 200, 2000) * np.exp(-t(.5) * 9), (0, int(1.4 * SR) - int(.5 * SR))), 1, .7); add('over', lambda i, p: ch([55, 58, 54, 57, 50], guitar, .32, 2.8), 1, .7); add('clear', lambda i, p: ch([67, 71, 74, 79, 78, 79, 83, 86], marimba, .1, 1.7) + ch([55, 59, 62, 67], guitar, .2, 1.7) * .7, 1, .75); add('life', lambda i, p: ch([72, 76, 79, 84, 88], glass, .08, 1.6), 1, .6)
    add('near', lambda i, p: flt(noise(.45), 500, 5000) * np.sin(np.pi * np.minimum(1, t(.45) / .4)) ** 3 , 1, .5); add('alarm', lambda i, p: sum(np.pad(np.sin(2 * np.pi * f * t(.14)) * np.sin(np.pi * t(.14) / .14) + .3 * np.sin(4 * np.pi * f * t(.14)) * np.sin(np.pi * t(.14) / .14), (int(k * .17 * SR), int(.75 * SR) - int(k * .17 * SR) - int(.14 * SR))) for k, f in enumerate((660, 880, 660, 880))), 1, .45); add('flip', lambda i, p: ch([62, 57], ocarina, .16, .8), 1, .35); add('sniff', lambda i, p: flt(noise(.3), 1400, 5200) * (np.sin(2 * np.pi * t(.3) / .3) ** 2), 1, .16); add('wary', lambda i, p: ch([60, 59], pizz, .1, .6), 1, .4)
    add('keep', lambda i, p: ch([79, 83, 86, 91, 95], marimba, .06, 1.1), 1, .6); add('relic', lambda i, p: ch([60, 67, 72, 76, 79, 84, 88, 91], glass, .1, 2.6), 1, .8); add('crush2', lambda i, p: ch([62, 67, 71, 74, 79], marimba, .055, 1.3) + np.pad(thud(1.4, 44), (0, int(1.3 * SR) - int(.42 * SR))) * 1.5, 1, .9); add('back', lambda i, p: ch([50, 53, 56], bass, .14, 1.2), 1, .6); add('join', lambda i, p: ch([72, 79], ocarina, .1, .7), 1, .5); add('nookout', lambda i, p: flt(noise(.3), 600, 3000) * np.exp(-t(.3) * 16), 1, .3); add('payout', lambda i, p: ch([67, 74, 79], marimba, .08, .9), 1, .5)
    add('move', lambda i, p: knock(.8, 620), 1, .3); add('ok', lambda i, p: ch([67, 74], marimba, .07, .6), 1, .5); add('no', lambda i, p: ch([55, 52], pizz, .08, .5), 1, .4); add('tick', lambda i, p: knock(.6, 1700), 1, .22); add('star', lambda i, p: ch([79, 86], glass, .06, 1.2), 1, .45); add('thunder', lambda i, p: flt(noise(3), 30, 260) * np.exp(-t(3) * 1.3) * (1 + .6 * np.sin(2 * np.pi * 3.1 * t(3)) * np.sin(2 * np.pi * 1.3 * t(3))) * np.minimum(1, t(3) / .05), 1, .9)
    pos = 0; tape = []; gap = np.zeros(int(.06 * SR))
    for k, x in S.items(): META['sfx'][k] = [round(pos / SR, 5), round(len(x) / SR, 5)]; tape += [x, gap]; pos += len(x) + len(gap)
    write('sfx', np.concatenate(tape)[None], br='128k')
    # air of each place, loops of 14 s
    def amb(name, x, g): x = x / np.sqrt((x ** 2).mean()) * g; write('air_' + name, np.clip(x, -1, 1), loop=True, br='80k')
    D = 14; n = D * SR; per = lambda lo, hi: np.stack([(lambda y: y[n:2 * n])(flt(np.tile(rng.standard_normal(n), 3), lo, hi)) for _ in (0, 1)]); lfo = lambda k, a: 1 + a * np.sin(2 * np.pi * k * np.arange(n) / n + k)
    def drop(x, y, at, pan): i = np.arange(len(y)) + int(at * SR); np.add.at(x[0], i % n, y * (1 - pan)); np.add.at(x[1], i % n, y * pan)
    w = per(200, 900) * lfo(3, .5) * .5
    for _ in range(26): a = rng.random() * D; f = 2300 + rng.random() * 2200; k = rng.integers(2, 6); pn = rng.random(); [drop(w, np.sin(2 * np.pi * np.cumsum(f + 700 * np.sin(np.pi * t(.09) / .09)) / SR) * np.sin(np.pi * t(.09) / .09) * .5, a + j * .13, pn) for j in range(k)]
    amb('garden', w, .035); w = per(120, 700) * lfo(2, .6)
    for _ in range(40): drop(w, np.sin(2 * np.pi * 4700 * t(.05)) * np.sin(np.pi * t(.05) / .05) * .3, rng.integers(0, 14) + (rng.integers(0, 6)) * .06, .3 + .4 * rng.random())
    amb('clay', w, .03); w = per(90, 600) * lfo(1, .7) * lfo(3, .3) + per(700, 1500) * lfo(2, .8) * .3; amb('fossil', w, .04); w = per(40, 160) * .8
    for _ in range(22): f = 900 + 1400 * rng.random(); drop(w, np.sin(2 * np.pi * np.cumsum(f * (1 + .5 * np.exp(-t(.5) * 40))) / SR) * np.exp(-t(.5) * 13) * 1.3, rng.random() * D, rng.random())
    amb('amber', w, .035); w = per(30, 140) * lfo(2, .5) * 2 + per(300, 1200) * .18
    for _ in range(60): drop(w, flt(noise(.05), 1500, 6000) * np.exp(-t(.05) * 90) * 2, rng.random() * D, rng.random())
    amb('hot', w, .045)
if not only: json.dump(META, open(f'{OUT}/audio.json', 'w'))
print(sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) / 1e6, 'MB', len(S), 'sounds')
