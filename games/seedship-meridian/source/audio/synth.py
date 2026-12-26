# Seedship Meridian sound maker: every tune and noise is built here from maths.
# Produced by Jack Orville Rose Jr
import numpy as np, subprocess, os, sys
from scipy.signal import butter, sosfilt, sosfiltfilt
SR = 44100; rng = np.random.default_rng(11); OUT = '/home/claude/sm/game/public/audio'
os.makedirs(OUT, exist_ok=True)
T = lambda d: np.arange(int(d*SR))/SR
def filt(x, kind, f, order=2): return sosfilt(butter(order, np.array(f)/(SR/2), kind, output='sos'), x)
def noise(d): return rng.standard_normal(int(d*SR))
def env(d, a, r, n=None):
    t = T(d) if n is None else np.arange(n)/SR; e = np.minimum(1, t/max(a, 1e-4)); return e*np.minimum(1, np.maximum(0, (len(t)/SR-t)/max(r, 1e-4)))
NN = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def midi(s):
    if isinstance(s, (int, float)): return s
    n = NN[s[0]]; i = 1
    while i < len(s) and s[i] in '#b': n += 1 if s[i] == '#' else -1; i += 1
    return n+12*(int(s[i:])+1)
hz = lambda m: 440*2**((midi(m)-69)/12)

# --- instruments -------------------------------------------------------------
def organ(f, d, stops=((1, 1), (2, .6), (3, .22), (4, .3), (6, .1), (8, .12)), a=.035, r=.10, chiff=.12, trem=0, det=.0012, bright=1.0):
    n = int((d+r)*SR); t = np.arange(n)/SR; x = np.zeros(n)
    for k, (h, g) in enumerate(stops):
        fh = f*h
        if fh > 15000: continue
        for s, dd in ((.6, -det), (.6, det)):
            ph = rng.random()*6.28; w = 2*np.pi*fh*(1+dd*(1+k*.3))*t+ph
            x += g*s*(np.sin(w)+.24*bright*np.sin(2*w)+.13*bright*np.sin(3*w)+.05*bright*np.sin(4*w)+.03*bright*np.sin(5*w))
    e = (1-np.exp(-t/a))*np.minimum(1, np.maximum(0, (n/SR-t)/r)); x *= e
    if trem: x *= 1+trem*np.sin(2*np.pi*5.6*t)*np.minimum(1, t/.5)
    c = min(n, int(.09*SR)); b = filt(noise(.09), 'bandpass', [min(f*2, 9000), min(f*4.5+300, 15000)])[:c]; x[:c] += b*chiff*np.exp(-np.arange(c)/SR/.022)*2.2
    return x*.16
def bell(f, d=3.2, v=1, hard=1.0):
    t = T(d); x = np.zeros(len(t))
    for r, g, dc in ((.5, .25, 1.0), (1, 1, 1.0), (1.186, .22, .7), (2.0, .55, .62), (2.76, .5, .42), (3.01, .2, .4), (4.07, .28*hard, .28), (5.42, .24*hard, .2), (6.8, .12*hard, .13), (8.9, .08*hard, .09)):
        if f*r < 18000: x += g*np.sin(2*np.pi*f*r*t*(1+rng.normal(0, .0006))+rng.random()*6)*np.exp(-t/(dc*d*.27))
    x[:int(.004*SR)] += filt(noise(.004), 'highpass', 4000)*.35*hard
    return x*np.minimum(1, t/.0015)*np.minimum(1, (d-t)/.05)*v*.20
def glasspad(f, d, a=1.1, r=1.4):
    n = int((d+r)*SR); t = np.arange(n)/SR; vib = .003*np.sin(2*np.pi*4.6*t+rng.random()*6)
    ph = 2*np.pi*f*(t+np.cumsum(vib)/SR); x = np.sin(ph)+.30*np.sin(2.0*ph+.4)+.12*np.sin(2.76*ph)+.10*np.sin(3*ph)+.05*filt(rng.standard_normal(n), 'bandpass', [min(f*1.8, 12000), min(f*2.4, 16000)])
    e = np.minimum(1, t/a)**1.5*np.minimum(1, np.maximum(0, (n/SR-t)/r)); return x*e*.11*(1+.12*np.sin(2*np.pi*.23*t+f))
def strings(f, d, a=.18, r=.35, cut=1800):
    n = int((d+r)*SR); t = np.arange(n)/SR; x = np.zeros(n)
    for dd in (-.004, -.0015, .002, .0045):
        ph = (f*(1+dd)*t+rng.random()) % 1; x += 2*ph-1
    x = filt(x, 'lowpass', cut, 2); return x*np.minimum(1, t/a)*np.minimum(1, np.maximum(0, (n/SR-t)/r))*.05
def choir(f, d, a=.30, r=.6, vowel=((620, 90, 1), (1080, 110, .55), (2550, 160, .22), (3300, 200, .12))):
    n = int((d+r)*SR); t = np.arange(n)/SR; x = np.zeros(n)
    for v in range(4):
        vib = np.cumsum(.0055*np.sin(2*np.pi*(5+rng.random())*t+rng.random()*6)*np.minimum(1, t/.6))/SR; f0 = f*(1+rng.normal(0, .0035)); ph0 = rng.random()*6
        for h in range(1, 22):
            fh = f0*h
            if fh > 5500: break
            g = sum(A*np.exp(-((fh-F)/(B*1.6))**2) for F, B, A in vowel)+.10/h; x += g/np.sqrt(h)*np.sin(2*np.pi*fh*(t+vib)+ph0*h)
    x += .02*filt(rng.standard_normal(n), 'bandpass', [500, 3500]); return x*np.minimum(1, t/a)*np.minimum(1, np.maximum(0, (n/SR-t)/r))*.055
def drum(f=62, d=.7, punch=1.0, tone=.35):
    t = T(d); ph = 2*np.pi*np.cumsum(f*(1+1.8*np.exp(-t/.028)))/SR; x = np.sin(ph)*np.exp(-t/(d*tone))+.35*np.sin(1.51*ph)*np.exp(-t/(d*.12))
    x += filt(noise(d), 'lowpass', 1400)*np.exp(-t/.018)*.9*punch; return np.tanh(x*1.5)*.5
def crunch(d=.22, lo=1800, hi=9000):
    t = T(d); x = filt(noise(d), 'bandpass', [lo, hi])*np.exp(-t/.05)*.4
    for k in range(9): o = int(rng.random()*d*.35*SR); b = bell(rng.uniform(2200, 6500), .1, .7); m = min(len(b), len(x)-o); x[o:o+m] += b[:m]
    return x*.5
def tick(d=.06): t = T(d); return (filt(noise(d), 'highpass', 6500)*.35+.3*np.sin(2*np.pi*7400*t))*np.exp(-t/.011)*.4
def shaker(d=.10): t = T(d); return filt(noise(d), 'bandpass', [4500, 11000])*np.exp(-((t-.03)/.02)**2)*.25

# --- track -------------------------------------------------------------------
class Track:
    def __init__(s, bpm, bars, beats=4): s.bpm = bpm; s.b = 60/bpm; s.n = int(round(bars*beats*s.b*SR)); s.buf = np.zeros((2, s.n)); s.wet = np.zeros((2, s.n)); s.beats = beats
    def add(s, x, beat, g=1.0, pan=0.0, wet=.3, loop=True):
        i = int(round(beat*s.b*SR)); L, Rr = np.cos((pan+1)*np.pi/4), np.sin((pan+1)*np.pi/4)
        while len(x):
            i %= s.n; m = min(len(x), s.n-i)
            for c, k in ((0, L), (1, Rr)): s.buf[c, i:i+m] += x[:m]*g*k*(1-wet*.4); s.wet[c, i:i+m] += x[:m]*g*k*wet
            x = x[m:]; i += m
            if not loop: break
    def done(s, dec=2.6, size=.02, bright=5200):
        n = s.n; k = min(n, int(dec*2.0*SR)); t = np.arange(k)/SR; out = s.buf.copy()
        for c in (0, 1):
            ir = rng.standard_normal(k)*np.exp(-t/(dec/6.9*2.2))*np.minimum(1, t/size); ir = filt(ir, 'lowpass', bright, 1); ir = filt(ir, 'highpass', 140, 1); ir /= np.sqrt((ir**2).sum()); z = np.zeros(n); z[:k] = ir
            out[c] += np.fft.irfft(np.fft.rfft(s.wet[c])*np.fft.rfft(z), n)*1.0
        return out
def save(name, x, br=128, peak=.85, norm=True, wrap=0):
    x = np.atleast_2d(x)
    if x.shape[0] > 2: x = x.T
    m = np.abs(x).max()
    if norm: x = x*peak/max(m, 1e-9)
    if wrap: k = int(wrap*SR); x = np.concatenate([x[:, -k:], x, x[:, :k]], 1)
    pcm = (np.clip(x, -1, 1)*32767).astype('<i2').T.tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', str(x.shape[0]), '-i', '-', '-b:a', f'{br}k', f'{OUT}/{name}.mp3'], input=pcm, check=True)
