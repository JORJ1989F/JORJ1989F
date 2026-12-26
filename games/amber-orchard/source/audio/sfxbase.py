# Shared sound effects, all made here. Produced by Jack Orville Rose Jr
from synth import *
def pad(x, n): y = np.zeros(n); y[:min(n, len(x))] = x[:n]; return y
def mixat(*ps):
    n = max(int(o*SR)+len(x) for o, x in ps); y = np.zeros(n)
    for o, x in ps: i = int(o*SR); y[i:i+len(x)] += x
    return y
def room(x, dec=.9, wet=.25, lo=5000):
    k = int(dec*1.4*SR); t = np.arange(k)/SR; n = len(x)+k; out = []
    for c in (0, 1):
        ir = filt(rng.standard_normal(k)*np.exp(-t/(dec/6.9*2)), 'lowpass', lo, 1); ir /= np.sqrt((ir**2).sum()); out.append(np.fft.irfft(np.fft.rfft(x, n)*np.fft.rfft(ir, n), n)*wet+pad(x, n))
    y = np.array(out); f = int(.05*SR); y[:, -f:] *= np.linspace(1, 0, f); return y
def shatter(d=1.1, n=60, lo=1500, hi=8000, spread=.35, body=.5):
    t = T(d); x = filt(noise(d), 'highpass', 2500)*np.exp(-t/.03)*.6*body
    for k in range(n):
        o = rng.random()**2.2*spread*d; f = lo*(hi/lo)**rng.random(); g = rng.uniform(.2, 1)*np.exp(-o/(d*.3)); b = bell(f, rng.uniform(.08, .5), g, .8); i = int(o*SR); m = min(len(b), len(x)-i); x[i:i+m] += b[:m]*.5
    return x
def sweep(f0, f1, d, p=1.0): t = T(d); f = f0*(f1/f0)**((t/d)**p); return np.sin(2*np.pi*np.cumsum(f)/SR)
def whoosh(d, f0, f1, q=.5):
    n = int(d*SR); x = rng.standard_normal(n); out = np.zeros(n); k = 24; w = np.hanning(2*n//k+2)
    for i in range(k+1):
        c = f0*(f1/f0)**(i/k); a = max(0, int((i-1)*n/k)); b = min(n, int((i+1)*n/k)); s = filt(x[a:b], 'bandpass', [c*(1-q*.6), min(c*(1+q), 18000)]); out[a:b] += s*w[:b-a]
    return out*np.sin(np.pi*np.linspace(0, 1, n))**.7
def four(name, fn, **kw):
    for i in range(4): save(f's_{name}_{i}', fn(i), 96, **kw)
def S(name, x, **kw): save(f's_{name}', x, 112, **kw)
def shot(i, f=1.0, w=1.0):
    d = .20*w; t = T(d); x = sweep(1500*f, 240*f, d, .5)*np.exp(-t/(.045*w))*.55+np.sin(2*np.pi*np.cumsum(150*f*np.exp(-t/.05)+48)/SR)*np.exp(-t/.05)*.75; x += filt(noise(d), 'bandpass', [2200, 9000])*np.exp(-t/.012)*.32+bell(2350*f*(1+.03*i), d, .5, .6)*.5; return np.tanh(x*1.2)

def loopnoise(d, layers):
    n = int(d*SR); f = np.fft.rfftfreq(n, 1/SR); out = []
    for c in (0, 1):
        y = np.zeros(n)
        for (lo, hi, g, rate, dep) in layers:
            sp = np.exp(1j*2*np.pi*rng.random(len(f)))*np.exp(-((np.log2(np.maximum(f, 1)/np.sqrt(lo*hi)))/(np.log2(hi/lo)/2))**2)/np.sqrt(np.maximum(f, 20)); s = np.fft.irfft(sp, n); s /= s.std(); t = np.arange(n)/SR; k = max(1, round(rate*d)); y += s*g*(1-dep*.5+dep*.5*np.sin(2*np.pi*k*t/d+c*.9+k))
        out.append(y)
    return np.array(out)
D = 16
def amb(name, layers, extra=None):
    y = loopnoise(D, layers)
    if extra:
        for (n, fn, g) in extra:
            for _ in range(n):
                x = fn(); i = rng.integers(0, y.shape[1]); p = rng.random()
                for c, k in ((0, 1-p), (1, p)): idx = (i+np.arange(len(x))) % y.shape[1]; np.add.at(y[c], idx, x*g*k)
    save(f'a_{name}', y, 80, .5, wrap=.25)
gull = lambda: sweep(rng.uniform(1300, 1700), rng.uniform(800, 1000), .35, .7)*env(.35, .05, .2)
