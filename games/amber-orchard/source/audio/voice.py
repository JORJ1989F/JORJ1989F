# Spoken lines for the plush cast. Produced by Jack Orville Rose Jr
import json, os, sys, numpy as np
from synth import *
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/dl/kokoro/model.onnx', '/home/claude/dl/kokoro/voices.bin'); st = json.load(open('../game/src/data/story.json')); seen = {}
V = dict(sable=('bf_emma', 1.06, 1.06), hob=('bm_george', .95, .96), quill=('bm_fable', 1.10, 1.08), mudge=('bm_lewis', 1.0, .86), bib=('bf_lily', 1.10, 1.30)); jobs = []
for grp in ('scenes', 'radio'):
    for key, v in st[grp].items():
        for i, (w, tx) in enumerate(v['lines'] if grp == 'scenes' else v): jobs.append((f'v_{key}_{i}', w, tx))
dur = {}
for name, w, tx in jobs:
    voice, sp, pitch = V[w]; a, sr = k.create(tx, voice=voice, speed=sp/pitch, lang='en-gb'); a = resample_poly(a, int(44100*100/pitch), int(sr*100)) if False else np.interp(np.arange(0, len(a), sr*pitch/44100), np.arange(len(a)), a)
    nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0]-900):nz[-1]+4000]; a = a/np.abs(a).max()
    if w == 'hob':   # down the tin-can telephone
        x = filt(a, 'bandpass', [330, 3600], 2); d1 = int(.0062*SR)
        for _ in range(3): x[d1:] += .42*x[:-d1]
        x = np.tanh(x*2.2/np.abs(x).max())*.8; x = np.concatenate([filt(noise(.05), 'bandpass', [600, 2500])*.10, x])
    else: x = filt(a, 'highpass', 110); d1, d2 = int(.021*SR), int(.034*SR); x[d1:] += .10*x[:-d1].copy(); x[d2:] += .07*x[:-d2].copy()
    save(name, x, 64, .9); dur[name] = round(len(x)/SR, 2)
json.dump(dur, open('../game/src/data/voices.json', 'w')); print('voices', len(dur), sum(dur.values()))
