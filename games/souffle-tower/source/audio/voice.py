# Spoken lines for the plush cast. Produced by Jack Orville Rose Jr
import json
from synth import *
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/st/dl/k.onnx', '/home/claude/st/dl/voices.bin'); st = json.load(open('../game/src/data/story.json')); V = dict(valdo=('im_nicola', 1.08, .88), remy=('bm_fable', 1.04, 1.14), odile=('ff_siwis', 1.06, 1.12)); jobs = []
for s, v in st['scenes'].items(): jobs += [(f'v_{s}_{i}', w, t) for i, (w, t) in enumerate(v['lines'])]
for w, g in st['barks'].items():
    for c, L in g.items(): jobs += [(f'v_b_{w}_{c}_{i}', w, t) for i, t in enumerate(L)]
dur = {}
for name, w, tx in jobs:
    vo, sp, p = V[w]; tx = tx.replace('HONK!', 'Honk!').replace('ALL', 'all').replace('WHAT', 'What').replace('THIS', 'this').replace('HA!', 'Ha!'); a, sr = k.create(tx, voice=vo, speed=sp/p, lang='en-us' if w != 'remy' else 'en-gb'); a = np.interp(np.arange(0, len(a), sr*p/44100), np.arange(len(a)), a); nz = np.where(np.abs(a) > .012)[0]; a = a[max(0, nz[0]-700):nz[-1]+3500]; x = filt(a, 'highpass', 90); x = np.tanh(x/np.abs(x).max()*(2.4 if w == 'valdo' else 1.6))
    if w == 'valdo': d = int(.06*SR); y = np.concatenate([x, np.zeros(int(.3*SR))]); y[d:] += .16*y[:-d].copy(); y[2*d:] += .08*y[:-2*d].copy(); x = y
    save(name, x, 64, .9); dur[name] = round(len(x)/SR, 2)
json.dump(dur, open('../game/src/data/voices.json', 'w')); print(len(dur), 'lines', round(sum(dur.values())), 's', dur)
