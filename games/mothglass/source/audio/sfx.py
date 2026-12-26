# Mothglass sound effects, all made here. Produced by Jack Orville Rose Jr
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
four('shot', lambda i: shot(i)); four('wide', lambda i: shot(i, 1.22, .9)); four('strong', lambda i: shot(i, .66, 1.7)); four('homing', lambda i: shot(i, 1.0, 1.1)+.25*pad(sweep(700, 1700, .2)*np.exp(-T(.2)/.08), int(.20*1.1*SR)))
four('hit', lambda i: bell([3100, 3500, 2800, 3900][i], .16, 1)+pad(filt(noise(.05), 'highpass', 3000)*np.exp(-T(.05)/.006)*.4, int(.16*SR)))
four('break', lambda i: room(shatter(.8, 46, 1700+i*200, 8500)+pad(drum(110, .3, .6)*.35, int(.8*SR)), .5, .15))
four('burst', lambda i: room(shatter(1.4, 110, 900, 8000, .5, 1)+pad(drum(60, .8, 1.3)*1.0, int(1.4*SR)), .9, .22))
four('split', lambda i: room(mixat((0, shatter(.35, 16, 2500, 9000)), (.0, bell([880, 988, 932, 1047][i], .7, 1)), (.075, bell([1319, 1480, 1397, 1568][i], .8, 1.1)), (0, whoosh(.3, 800, 5000)*.35)), .6, .22))
four('eshot', lambda i: (bell([620, 660, 590, 700][i], .22, .8, .3)+pad(sweep(500, 900, .12)*np.exp(-T(.12)/.04)*.5, int(.22*SR)))); four('needle', lambda i: whoosh(.22, 2500, 7000)*.8+pad(bell(1760+90*i, .2, .5), int(.22*SR)))
S('fuse', room(mixat((0, sweep(300, 900, .5)*env(.5, .3, .1)*.3), (0, whoosh(.5, 5000, 900)*.6), (.42, bell(330, 1.0, 1.2)), (.42, bell(392, 1.0, .8))), .8, .25))
S('shut', room(mixat((0, bell(700, .18, .8, .4)), (.03, drum(180, .16, 1)*.8), (.05, crunch(.1, 1200, 5000))), .3, .12)); S('open', room(mixat((0, crunch(.1, 1500, 6000)*.8), (.05, bell(940, .3, .7))), .3, .12)); four('ping', lambda i: bell([2093, 2349, 2217, 2489][i], .5, 1, 1))
four('dive', lambda i: whoosh(.7, 700+i*60, 2600)*(1+.8*np.sign(np.sin(2*np.pi*(17+i)*T(.7))))*.6+pad(sweep(900, 260, .7)*env(.7, .1, .2)*.18, int(.7*SR))); four('flutter', lambda i: whoosh(.5, 900, 1500)*np.abs(np.sin(2*np.pi*(9+i)*T(.5)))**2)
four('entry', lambda i: room(mixat(*[(k*.07, bell(hz([74, 77, 81, 84][k]+[0, 2, -2, 3][i]), .9, .5)) for k in range(4)]), .9, .35)); S('warn', room(mixat((0, sweep(110, 440, .72, .8)*env(.72, .5, .04)*.5+sweep(165, 660, .72, .8)*env(.72, .5, .04)*.25), (0, bell(523, .5, .7)), (.23, bell(523, .5, .8)), (.46, bell(523, .5, .9))), .4, .15)); S('heavy', room(mixat((0, drum(48, .9, 1.6, .5)*1.2), (0, whoosh(.6, 3000, 400)*.7), (0, organ(82, .4, ((1, 1), (2, .9), (3, .8), (5, .5))))), .9, .2))
S('hum', np.sin(2*np.pi*np.cumsum(80+60*T(1.5))/SR)*env(1.5, 1.2, .1)*.5+pad(organ(130, 1.4, ((1, .5), (2, .5), (3, .3))), int(1.5*SR))*.8)
four('icefall', lambda i: room(mixat((0, crunch(.15, 2500, 9000)), (.08, whoosh(.4, 4000, 900)*.6)), .5, .2)); four('icebreak', lambda i: room(shatter(.6, 30, 2500, 9500, .3)+pad(drum(140, .2, 1)*.5, int(.6*SR)), .5, .2))
S('paneCrack', room(mixat((0, drum(70, .6, 1.5)*1.2), (0, shatter(1.3, 80, 900, 7000, .4, 1.2)), (.06, bell(311, 1.4, 1.1)), (.09, bell(329, 1.3, .8))), 1.0, .28)); S('paneFix', room(mixat(*[(k*.09, bell(hz(m), 1.4, .9)) for k, m in enumerate((69, 74, 78, 81, 86))]), 1.2, .35)); S('lost', room(mixat((0, drum(44, 1.4, 1.5, .5)*1.3), (0, shatter(2.0, 160, 700, 7000, .6, 1.4)), (.1, organ(98, 1.6, ((1, 1), (2, .7), (3, .5)))), (.1, organ(104, 1.6, ((1, 1), (2, .7))))), 1.5, .3))
S('pickup', room(mixat(*[(k*.055, bell(hz(m), .8, .8)) for k, m in enumerate((76, 81, 85, 88))]), .7, .25)); S('upgrade', room(mixat((0, whoosh(.5, 500, 6000)*.5), *[(k*.08, bell(hz(m), 1.2, .9)) for k, m in enumerate((69, 73, 76, 81, 85, 88))], (.35, organ(440, .5, SOFT if False else ((1, 1), (2, .5), (3, .3))))), .9, .3))
S('beaconReady', room(mixat((0, bell(1047, 1.4, 1)), (.14, bell(1319, 1.4, 1)), (.28, bell(1568, 1.6, 1.1)), (0, whoosh(.6, 300, 3000)*.4)), 1.2, .4)); 
d = 3.2; t = T(d); S('beacon', room((sweep(55, 82, d)*.7+pad(organ(110, 3.0, ((1, 1), (2, 1), (3, .8), (4, .6), (5, .5), (6, .4), (8, .3)), .15, .1), len(t))*2.2+filt(noise(d), 'bandpass', [400, 5000])*.22*(1+.4*np.sin(2*np.pi*7*t)))*env(d, .12, .7)+pad(drum(38, 1.6, 2, .6)*1.4, len(t)), 1.5, .3))
for i in range(8): S(f'chain{i}', room(mixat((0, bell(hz([74, 76, 79, 81, 84, 86, 88, 91][i]), .7, .9)), (.05, bell(hz([81, 83, 86, 88, 91, 93, 95, 98][i]), .6, .6))), .5, .2))
S('chainBreak', room(mixat((0, bell(392, .5, .6)), (.1, bell(311, .6, .6))), .5, .2)); S('clean', room(mixat((0, bell(1568, .6, 1)), (.06, bell(1976, .6, 1)), (.12, bell(2349, .9, 1.1))), .7, .3))
def roar(i):
    d = 2.4; t = T(d); f = 58*(1+.35*np.sin(np.pi*t/d)); ph = 2*np.pi*np.cumsum(f*(1+.02*np.sin(2*np.pi*23*t)))/SR; x = sum(np.sin(ph*h+h)/h**.7*np.exp(-((h*60-[420, 560, 350, 700, 500][i])/300)**2) for h in range(1, 24)); x = np.tanh(x*1.6)*env(d, .15, .9)
    g = sum(bell(rng.uniform(1200, 4200), 1.8, .16)[:len(t)] if True else 0 for _ in range(0)) if False else 0; scr = whoosh(d, 1800, 4800, .2)*.35*(1+np.sin(2*np.pi*31*t)); return room(x*.8+scr+pad(drum(40, 1.6, 1.5, .5), len(t)), 1.6, .35)
for i in range(5): S(f'roar{i}', roar(i))
four('bossHit', lambda i: mixat((0, bell([520, 560, 600, 480][i], .35, 1.1, 1)), (0, drum(120, .15, 1)*.5), (.01, bell(1900+i*150, .2, .6)))); S('bossPhase', room(mixat((0, drum(46, 1.2, 1.8, .5)*1.3), (0, shatter(1.8, 130, 700, 7000, .5, 1.4)), (.15, organ(73, 1.2, ((1, 1), (2, .9), (3, .8), (4, .6), (5, .5)))*1.3)), 1.4, .3))
S('bossDie', room(mixat((0, drum(40, 1.8, 2, .6)*1.4), (0, shatter(3.2, 300, 500, 8000, .7, 1.6)), (.5, shatter(2.6, 200, 900, 9000, .8, .5)), (.4, drum(52, 1.2, 1.5)), (.9, drum(44, 1.6, 1.5)), *[(1.3+k*.12, bell(hz(m), 2.2, .8)) for k, m in enumerate((62, 69, 74, 78, 81, 86))]), 2.2, .4))
def crash(kind):
    d = 3.0; ps = [(0, drum(36, 1.8, 2, .6)*1.5)]
    for k in range(34):
        o = rng.random()**1.4*2.2; g = np.exp(-o*.7)
        if kind == 'metal': ps.append((o, bell(rng.uniform(120, 900), rng.uniform(.4, 1.5), g*1.0, 1.3)))
        elif kind == 'stone': q = rng.uniform(.1, .4); ps.append((o, filt(noise(q), 'lowpass', rng.uniform(300, 1500))*np.exp(-T(q)/.06)*g*1.6)); ps.append((o, drum(rng.uniform(60, 160), .3, 1)*g*.6))
        elif kind == 'ice': ps.append((o, shatter(.6, 12, 700, 6000)*g*.9)); ps.append((o, drum(rng.uniform(50, 130), .3, 1)*g*.6))
        elif kind == 'wood': q = .18; ps.append((o, filt(noise(q), 'bandpass', [rng.uniform(200, 500), rng.uniform(900, 2600)])*np.exp(-T(q)/.03)*g*1.7)); ps.append((o, drum(rng.uniform(90, 220), .2, 1)*g*.5))
    return room(mixat(*ps), 1.8, .35)
for k in ('metal', 'stone', 'ice', 'wood'): S(f'crash_{k}', crash(k))
S('bellBig', room(bell(294, 5, 1.3, .7)+bell(147, 5, .8, .5), 2.5, .4)); S('secret', room(mixat(*[(k*.13, bell(hz(m), 1.8, .9)) for k, m in enumerate((74, 78, 81, 85, 83, 90))]), 1.6, .45)); S('goal', room(mixat(*[(k*.10, bell(hz(m), 1.6, .8)) for k, m in enumerate((69, 76, 81))], (0, organ(220, .9, ((1, 1), (2, .6), (3, .4))))), 1.2, .35)); S('steal', room(mixat((0, sweep(1400, 500, .25)*env(.25, .01, .1)*.4), (.1, bell(1200, .3, .7))), .4, .2))
S('uiMove', bell(1175, .14, .7, .5)); S('uiOk', room(mixat((0, bell(784, .5, .9)), (.06, bell(1175, .6, .9))), .5, .2)); S('uiBack', room(mixat((0, bell(784, .4, .7)), (.06, bell(587, .5, .7))), .4, .2)); S('uiNo', drum(140, .2, .6)*.7); S('uiSlide', bell(1568, .08, .6, .3)); S('uiOpen', room(mixat((0, whoosh(.35, 600, 2600)*.5), (.1, bell(880, .7, .7))), .6, .25)); S('tubeOn', mixat((0, filt(noise(.05), 'bandpass', [700, 2600])*env(.05, .002, .04)), (.02, drum(260, .08, .8)*.5))); S('start', room(mixat((0, drum(55, 1, 1.2)), (0, whoosh(.8, 300, 5000)*.6), *[(.1+k*.09, bell(hz(m), 1.8, 1)) for k, m in enumerate((62, 69, 74, 81))]), 1.4, .35))
S('thunder', room(filt(noise(3), 'lowpass', 220)*np.exp(-T(3)/.9)*(1+.7*np.sin(2*np.pi*3.1*T(3)))*3+pad(drum(36, 1.5, 2, .6), int(3*SR)), 2, .3)); S('wave', whoosh(2.4, 300, 1500, .8)*1.2); S('groan', room(filt(sweep(70, 46, 1.6)*env(1.6, .3, .6)+.5*np.sign(sweep(35, 24, 1.6))*env(1.6, .3, .6), 'lowpass', 600)+crunch(.3)[:1].sum()*0, 1.2, .3)); S('whistle', room(sweep(900, 1350, .35, .6)*env(.35, .04, .1)*.5, .6, .3))
# loops for each place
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
amb('quay', [(150, 700, .8, .12, .7), (600, 2200, .22, .19, .8)], [(5, lambda: gull(), .22), (10, lambda: filt(sweep(180, 120, .5)*env(.5, .1, .2), 'lowpass', 500), .5), (4, lambda: bell(660, 2, .5), .5)])
amb('chapel', [(120, 500, .7, .12, .8), (900, 2600, .14, .25, .9)], [(4, lambda: bell(440, 3, .4), .4), (8, lambda: drum(300, .1, .5), .1)]); amb('icearch', [(300, 1600, .9, .19, .8), (1800, 6000, .30, .31, .9)], [(12, lambda: crunch(.2, 1800, 8000), .5), (5, lambda: bell(1800, 1.2, .4), .5)])
amb('blacksea', [(60, 260, 1.2, .12, .8), (300, 1400, .7, .19, .8), (2000, 6000, .16, .31, .9)], [(5, lambda: filt(sweep(90, 60, 1)*env(1, .3, .4), 'lowpass', 300), .8)]); amb('lantern', [(80, 220, .7, .06, .4), (400, 900, .12, .12, .6)], [(32, lambda: drum(500, .05, .4), .10), (6, lambda: bell(990, 1.5, .3), .3)]); amb('title', [(100, 500, .8, .12, .8), (800, 2400, .15, .19, .8)], [(3, lambda: bell(523, 3, .4), .3)])
n = int(2*SR); t = np.arange(n)/SR; roll = loopnoise(2, [(120, 500, 1, .5, .2), (900, 3000, .2, 1, .3)]); 
for k in range(8): i = int(k*.25*SR); q = drum(210, .08, 1)*1.5; roll[:, i:i+len(q)] += q
save('a_roll', roll, 64, .5, wrap=.25); print('sfx ok', len(os.listdir(OUT)))
