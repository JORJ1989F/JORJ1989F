# Spoken lines for the plush cast. Produced by Jack Orville Rose Jr
import json, numpy as np
from synth import *
from kokoro_onnx import Kokoro
k = Kokoro('../dl/model.onnx', '../dl/voices.bin'); st = json.load(open('../game/src/data/story.json')); jobs = []
V = dict(oma=('bf_emma', .93, .90, 'en-gb'), pip=('af_bella', 1.12, 1.13, 'en-us'), latch=('bm_george', .98, 1.03, 'en-gb'))
for grp in ('scenes', 'radio'):
    for key, v in st[grp].items():
        for i, (w, tx) in enumerate(v['lines'] if grp == 'scenes' else v): jobs.append((f'v_{key}_{i}' if grp == 'radio' or key not in st['radio'] else f'v_s{key}_{i}', w, tx, grp, key))
dur = {}
for name, w, tx, grp, key in jobs:
    voice, sp, pitch, lang = V[w]; a, sr = k.create(tx, voice=voice, speed=sp/pitch, lang=lang); a = np.interp(np.arange(0, len(a), sr*pitch/44100), np.arange(len(a)), a)
    nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0]-900):nz[-1]+4000]; a = a/np.abs(a).max(); x = filt(a, 'highpass', 100)
    if w == 'latch' and key not in ('ending', 'ally'):   # inside a brass helmet
        y = filt(x, 'bandpass', [260, 3400], 2); d = int(.0043*SR)
        for _ in range(4): y[d:] += .45*y[:-d]
        x = .35*x/np.abs(x).max()+.8*y/np.abs(y).max()
    elif w == 'pip' and grp == 'radio': y = filt(x, 'bandpass', [220, 5200], 2); x = np.concatenate([bell(1850, .07, .5)[:int(.07*SR)]*.7, np.tanh(y*1.6/np.abs(y).max())*.8])
    else: d1, d2 = int(.021*SR), int(.034*SR); x[d1:] += .10*x[:-d1].copy(); x[d2:] += .07*x[:-d2].copy()
    save(name, x, 64, .9); dur[name] = round(len(x)/SR, 2)
json.dump(dur, open('../game/src/data/voices.json', 'w')); print('voices', len(dur), sum(dur.values()))
