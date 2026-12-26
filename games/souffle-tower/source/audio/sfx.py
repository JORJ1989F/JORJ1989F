# Kitchen noises, crowd and weather, all made here. Produced by Jack Orville Rose Jr
from synth import *
from music import clar, tuba, xylo, pan, pizz
def pad(x, n): y = np.zeros(n); y[:min(n, len(x))] = x[:n]; return y
def mix(*ps):
    n = max(int(o*SR)+len(x) for o, x in ps); y = np.zeros(n)
    for o, x in ps: i = int(o*SR); y[i:i+len(x)] += x
    return y
def room(x, dec=.6, wet=.2, lo=5000):
    k = int(dec*1.4*SR); t = np.arange(k)/SR; n = len(x)+k; out = []
    for c in (0, 1): ir = filt(rng.standard_normal(k)*np.exp(-t/(dec/6.9*2)), 'lowpass', lo, 1); ir /= np.sqrt((ir**2).sum()); out.append(np.fft.irfft(np.fft.rfft(x, n)*np.fft.rfft(ir, n), n)*wet+pad(x, n))
    y = np.array(out); f = int(.05*SR); y[:, -f:] *= np.linspace(1, 0, f); return y
def sweep(f0, f1, d, p=1.0): t = T(d); f = f0*(f1/f0)**((t/d)**p); return np.sin(2*np.pi*np.cumsum(f)/SR)
def whoosh(d, f0, f1, q=.5):
    n = int(d*SR); x = rng.standard_normal(n); out = np.zeros(n); k = 24; w = np.hanning(2*n//k+2)
    for i in range(k+1):
        c = f0*(f1/f0)**(i/k); a = max(0, int((i-1)*n/k)); b = min(n, int((i+1)*n/k)); s = filt(x[a:b], 'bandpass', [c*(1-q*.6), min(c*(1+q), 18000)]); out[a:b] += s*w[:b-a]
    return out*np.sin(np.pi*np.linspace(0, 1, n))**.7
def four(n, fn, **k): [save(f's_{n}_{i}', fn(i), 96, **k) for i in range(4)]
def S(n, x, **k): save(f's_{n}', x, 112, **k)
def clink(f=2600, d=.25, v=1): t = T(d); x = sum(a*np.sin(2*np.pi*f*r*t+rng.random()*6)*np.exp(-t/dc) for r, a, dc in ((1, 1, .05), (1.63, .7, .035), (2.41, .5, .03), (3.7, .3, .016))); x[:int(.002*SR)] += filt(noise(.002), 'highpass', 4000)*.5; return x*.4*v
def crockery(d=1.0, n=26, v=1): return mix((0, filt(noise(.12), 'bandpass', [500, 9000])*np.exp(-T(.12)/.018)*1.1), *[(rng.random()**2*.5*d, clink(rng.uniform(1500, 5200), rng.uniform(.08, .3), rng.uniform(.2, .8))) for _ in range(n)])*v
def plop(f=300, d=.16): t = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-t/.02)))/SR)*np.exp(-t/.045)
def squash(d=.3): t = T(d); return filt(noise(d), 'lowpass', 900)*np.exp(-t/.06)+.5*filt(noise(d), 'bandpass', [1200, 4200])*np.exp(-t/.03)*(rng.random(len(t)) > .5)
def voices_(d, n, f0=(150, 420), vowel=(700, 1150), up=0, a=.05, seed=0, r=.4):
    """a crowd: many small throats, none of them saying a word"""
    q = np.random.default_rng(seed); N = int(d*SR); x = np.zeros(N); t = np.arange(N)/SR
    for i in range(n):
        o = q.random()*a*4; f = q.uniform(*f0)*1.0; tt = np.maximum(t-o, 0); fr = f*(1+up*np.clip(tt/(d*.6), 0, 1))*(1+.02*np.sin(2*np.pi*q.uniform(4, 7)*t+q.random()*6)); ph = np.cumsum(fr)/SR+q.random(); s = 2*(ph % 1)-1; v1 = vowel[0]*q.uniform(.85, 1.2); v2 = vowel[1]*q.uniform(.85, 1.2); s = filt(s, 'bandpass', [v1*.75, v1*1.3])+.6*filt(s, 'bandpass', [v2*.8, v2*1.25]); e = np.clip(tt/a, 0, 1)*np.exp(-np.maximum(0, tt-d*(1-r)*q.uniform(.6, 1.1))/(d*r*.4)); x += s*e*q.uniform(.4, 1)
    return x/np.sqrt(n)
def claps(d, rate, seed=0, dens=None):
    q = np.random.default_rng(seed); N = int((d+.1)*SR); x = np.zeros(N)
    for _ in range(int(d*rate)):
        o = q.random()*d; g = (dens(o/d) if dens else 1)*q.uniform(.3, 1); c = filt(q.standard_normal(int(.035*SR)), 'bandpass', [q.uniform(700, 1100), q.uniform(2200, 4200)])*np.exp(-np.arange(int(.035*SR))/SR/.007); i = int(o*SR); x[i:i+len(c)] += c*g
    return x
def honk(i, d=.26):
    f = [330, 300, 365, 315][i]; t = T(d); fr = f*(1+.18*np.sin(np.pi*np.clip(t/d, 0, 1))); s = 2*((np.cumsum(fr)/SR) % 1)-1; x = filt(s, 'bandpass', [650, 1500])*1.4+filt(s, 'bandpass', [2300, 3600])*.6; return np.tanh(x*2.6)*np.minimum(1, t/.012)*np.minimum(1, (d-t)/.05)
if __name__ == '__main__':
    four('catch', lambda i: mix((0, plop([310, 340, 290, 365][i])*.8), (0, squash(.12)*.35), (.008, clink([2300, 2520, 2150, 2700][i], .22, .5))), peak=.8)
    four('throw', lambda i: whoosh(.22, 500+60*i, 2100)*.8, peak=.5); four('smash', lambda i: room(mix((0, squash(.4)*1.3), (0, crockery(.5, 7, .35)), (.02, whoosh(.35, 1600, 300)*.7), (0, drum(70, .35)*.9)), .5, .15))
    four('crumb', lambda i: mix(*[(rng.random()*.12, crunch(.08, 2500, 9000)*rng.uniform(.3, 1)) for _ in range(5)]), peak=.5); four('poof', lambda i: whoosh(.28, 1800, 500, .8), peak=.5); four('honk', honk, peak=.7); four('step', lambda i: plop(120, .06), peak=.3)
    four('ring', lambda i: room(bell([415, 415, 440, 392][i], 1.8, 1.5), 1.0, .3)); four('hand', lambda i: mix(*[(j*.045, clink(900+120*i-j*40, .08, .8-.12*j)) for j in range(5)]), peak=.6); four('sugar', lambda i: xylo([2093, 2349, 2637, 3136][i], 1)[:int(.18*SR)], peak=.45); four('gasp', lambda i: whoosh(.45, 900, 2600, .5)*.5+pad(voices_(.45, 14, (220, 460), (800, 1300), .25, .04, i), int(.45*SR))*1.2, peak=.6)
    S('tone', mix((0, xylo(523.25, 1.0)), (0, bell(523.25, 1.0, .55, .5)), (0, clar(523.25, .16, .5))), peak=.7)
    S('dish', room(mix((0, crockery(1.0, 34, 1.2)), (.12, crockery(.6, 12, .5))), .6, .2)); S('sooty', room(mix((0, squash(.5)), (0, whoosh(.7, 900, 200)*1.2), (.05, tuba(82, .4))), .4, .2))
    S('orderBell', room(mix((0, bell(1760, 1.8, 1.4, 1)), (.16, bell(1760, 1.8, 1.1, 1)), (0, clink(4200, .1, .6))), .8, .25)); S('bellCatch', room(mix((0, bell(1318, 1.6, 1.2)), (.09, bell(1760, 1.8, 1.2)), (0, plop(300)*.4)), .8, .25)); S('extra', room(mix(*[(i*.075, bell(hz(m), 1.3, .9)) for i, m in enumerate((72, 76, 79, 84))], (.30, clink(2300, .3, .6))), .8, .25))
    S('mult', room(mix((0, clar(hz(67), .10, 1)), (.09, clar(hz(71), .10, 1)), (.18, clar(hz(74), .10, 1)), (.27, clar(hz(79), .35, 1, 0, 0))), .6, .2)); S('bounce', room(mix((0, drum(60, .7)), (.02, sweep(120, 620, .8, .6)*np.exp(-T(.8)/.5)*.6*(1+.5*np.sin(2*np.pi*17*T(.8))))), .8, .25)); S('drumroll', room(mix(*[(i*.045, filt(noise(.09), 'bandpass', [600, 6000])*np.exp(-T(.09)/.02)*(.25+.75*i/44)) for i in range(45)]), .4, .15), peak=.6)
    S('saved', room(mix(*[(i*.06, clar(hz(m), .1, 1)) for i, m in enumerate((67, 72, 76))], *[(.18, clar(hz(m), 1.2, .8, 0, 2 if m == 79 else 0)) for m in (79, 84)], (.18, tuba(hz(48), 1.0)), (.18, bell(hz(84), 2, 1)), (.18, drum(55, .8))), .9, .25)); S('grand', room(drum(40, 1.4, .5), 1.2, .3)); S('grandHit', room(mix((0, drum(52, .9, 1)*1.2), (0, squash(.3)), (.02, sweep(180, 520, .5, .6)*np.exp(-T(.5)/.2)*.5), (.02, bell(523, 1.6, .8))), .9, .25)); S('boing', mix((0, sweep(240, 700, .3, .5)*np.exp(-T(.3)/.13)*(1+.5*np.sin(2*np.pi*22*T(.3))))), peak=.6)
    S('hat', room(mix(*[(i*.07, bell(hz(m), 1.6, .8)) for i, m in enumerate((67, 71, 74, 79, 83, 86, 91))]), 1.2, .35)); S('secretOut', room(mix((0, bell(hz(83), 1.5, .7)), (.14, bell(hz(88), 1.8, .7))), 1.2, .4)); S('lightning', room(mix((0, filt(noise(.12), 'highpass', 1500)*np.exp(-T(.12)/.02)*1.6), (.03, filt(noise(2.6), 'lowpass', 260)*np.exp(-T(2.6)/.8)*2.6*(1+.5*np.sin(2*np.pi*3.1*T(2.6))))), 1.4, .3)); S('rumble', filt(noise(1.2), 'lowpass', 150)*np.sin(np.pi*np.linspace(0, 1, int(1.2*SR)))*3+mix(*[(i*.11, clink(420, .09, .25)) for i in range(10)])[:int(1.2*SR)].copy()*0 if False else filt(noise(1.2), 'lowpass', 150)*np.sin(np.pi*np.linspace(0, 1, int(1.2*SR)))*3, peak=.7)
    S('gust', whoosh(1.2, 300, 900, .5), peak=.5); S('bird', mix(*[(i*.06, whoosh(.07, 700, 1500)*.9) for i in range(5)], (.02, honk(0, .1)*.0+sweep(620, 480, .1)*.3)), peak=.55); S('clap', claps(.9, 90, 1, lambda u: np.sin(np.pi*min(1, u*1.1))**.6), peak=.5)
    S('cheer', room(mix((0, voices_(1.3, 26, (240, 520), (850, 1500), .22, .05, 3)*1.0), (.05, claps(1.2, 110, 2)*.7)), .6, .2), peak=.6); S('cheerBig', room(mix((0, voices_(2.6, 44, (230, 560), (850, 1500), .25, .06, 5)), (.05, claps(2.6, 190, 4, lambda u: 1-u*.6)*.8), (.25, sweep(1400, 2600, .35)*np.sin(np.pi*np.linspace(0, 1, int(.35*SR)))*.12)), .8, .2), peak=.75); S('aww', room(voices_(1.5, 28, (260, 440), (560, 900), -.28, .08, 9), .7, .2), peak=.6)
    S('fake', mix((0, clar(hz(70), .12, 1)), (.13, clar(hz(69), .12, 1)), (.26, clar(hz(68), .28, 1, 0, 0))), peak=.55); S('over', room(mix((0, clar(hz(67), .35, 1)), (.38, clar(hz(66), .35, 1)), (.76, clar(hz(65), .35, 1)), (1.14, clar(hz(64), 1.1, 1)), (1.14, tuba(hz(36), 1.2))), .8, .25)); S('win', room(mix(*[(i*.09, clar(hz(m), .1, 1)) for i, m in enumerate((60, 64, 67, 72, 76, 79))], (.54, clar(hz(84), 1.4, 1, 0, 2)), (.54, tuba(hz(48), 1.3)), (.54, bell(hz(84), 2.5, 1)), (.54, drum(50, 1))), 1.0, .3))
    S('go', room(mix((0, bell(1760, 1.2, 1.2)), (0, clar(hz(72), .3, 1))), .6, .2)); S('tick', tick(.06), peak=.5); S('strike', mix((0, crockery(.4, 8, .8))), peak=.6); S('out', room(mix((0, clar(hz(62), .2, 1)), (.2, clar(hz(57), .45, 1)), (.2, crockery(.5, 14, .5))), .6, .2)); S('shove', mix((0, plop(140, .14)), (0, filt(noise(.12), 'lowpass', 1200)*np.exp(-T(.12)/.03))), peak=.6); S('steam', whoosh(.7, 5000, 2500, .3), peak=.3)
    S('uiMove', clink(1900, .09, .7), peak=.35); S('uiOk', mix((0, clink(1700, .14, .8)), (.05, bell(1760, .6, .6))), peak=.5); S('uiBack', mix((0, clink(1500, .1, .8)), (.05, clink(1100, .14, .8))), peak=.45); S('uiNo', pan(0)[:int(.2*SR)], peak=.45); S('uiSlide', clink(2300, .07, .7), peak=.35); S('page', whoosh(.3, 1200, 4000, .6), peak=.4); S('trophy', room(mix(*[(i*.08, bell(hz(m), 1.1, .7)) for i, m in enumerate((79, 83, 86))]), .8, .3), peak=.55); S('start', room(mix((0, pan(1)), (.12, pan(2)), (.24, pan(3)), (.36, bell(1760, 1.4, 1.0))), .5, .2), peak=.6)
    # places
    def amb(n, x): x = np.atleast_2d(x); x = x if x.shape[0] == 2 else np.stack([x[0], np.roll(x[0], 4000)]); N = x.shape[1]; k = int(1.0*SR); y = x[:, :N-k].copy(); r_ = np.linspace(0, 1, k); y[:, :k] = y[:, :k]*np.sqrt(r_)+x[:, N-k:]*np.sqrt(1-r_); save('a_'+n, y, 80, .5, wrap=.25)
    D = 17.0; n = int(D*SR); t = np.arange(n)/SR; slow = lambda f, a: 1+a*np.sin(2*np.pi*f*t+rng.random()*6)
    murmur = lambda k, s: sum(np.pad(voices_(.5, 3, (130, 300), (500, 1100), .05, .06, s*100+i), (int(o*SR), 0))[:n] if (o := rng.random()*(D-.6)) or True else 0 for i in range(0)) if False else np.sum([np.concatenate([np.zeros(int(o*SR)), voices_(.32, 2, (130, 300), (500, 1100), .05, .05, s*100+i), np.zeros(n)])[:n] for i, o in enumerate(rng.random(k)*(D-.4))], 0)
    def chirps(k, lo, hi): return np.sum([np.concatenate([np.zeros(int(o*SR)), mix(*[(j*.09, sweep(lo*rng.uniform(.8, 1.2), hi*rng.uniform(.8, 1.2), .07)*np.sin(np.pi*np.linspace(0, 1, int(.07*SR)))) for j in range(rng.integers(2, 6))])*rng.uniform(.1, .4), np.zeros(n)])[:n] for o in rng.random(k)*(D-1)], 0)
    wind = lambda f, g: filt(rng.standard_normal(n), 'bandpass', [f*.5, f*1.6])*slow(.13, .5)*slow(.31, .3)*g; water = filt(rng.standard_normal(n), 'bandpass', [900, 5200])*.09*slow(.7, .15); crackle = np.zeros(n)
    for o in rng.random(190)*(D-.1): i = int(o*SR); c = filt(rng.standard_normal(400), 'bandpass', [900, 7000])*np.exp(-np.arange(400)/60)*rng.random()**3; crackle[i:i+400] += c[:max(0, min(400, n-i))]
    amb('title', wind(500, .10)+chirps(16, 2600, 4200)*.35+water*.7+murmur(26, 1)*.10); amb('yard', water+chirps(20, 2600, 4300)*.4+murmur(60, 2)*.22); amb('landing', wind(420, .30)+chirps(26, 3400, 5200)*.3+np.concatenate([np.zeros(int(4*SR)), bell(392, 5, .5), np.zeros(n)])[:n]*.5+murmur(40, 3)*.15)
    coo = np.sum([np.concatenate([np.zeros(int(o*SR)), sweep(330, 390, .5)*np.sin(np.pi*np.linspace(0, 1, int(.5*SR)))*(1+.6*np.sin(2*np.pi*24*T(.5)))*.18, np.zeros(n)])[:n] for o in rng.random(9)*(D-1)], 0); creak = np.sum([np.concatenate([np.zeros(int(o*SR)), filt(np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(38, 60, int(.7*SR)))/SR)), 'bandpass', [400, 1600])*np.sin(np.pi*np.linspace(0, 1, int(.7*SR)))*.12, np.zeros(n)])[:n] for o in rng.random(4)*(D-1)], 0)
    amb('bells', wind(280, .34)+coo+creak+murmur(40, 4)*.15+np.concatenate([np.zeros(int(9*SR)), bell(98, 6, .9), np.zeros(n)])[:n]*.4); rain = filt(rng.standard_normal(n), 'highpass', 1800)*.16*slow(.2, .15)+filt(rng.standard_normal(n), 'bandpass', [300, 900])*.12; tock = np.sum([np.concatenate([np.zeros(int((i*1.0+.2)*SR)), clink(700 if i % 2 else 900, .12, .35), np.zeros(n)])[:n] for i in range(16)], 0); amb('clock', rain+tock+wind(240, .16)); amb('hall', crackle*1.3+murmur(150, 5)*.42+filt(rng.standard_normal(n), 'lowpass', 220)*.12+np.sum([np.concatenate([np.zeros(int(o*SR)), clink(rng.uniform(2400, 4600), .2, .2), np.zeros(n)])[:n] for o in rng.random(16)*(D-.5)], 0))
    print('sfx done')
