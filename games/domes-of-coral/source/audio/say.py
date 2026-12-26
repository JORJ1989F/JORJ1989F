# Spoken lines for the plush cast, heard over a diving set. Produced by Jack Orville Rose Jr
import synth; synth.OUT = '/home/claude/dc/game/public/audio'; from synth import *
import json; from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/dc/dl/model.onnx', '/home/claude/dc/dl/voices.bin'); st = json.load(open('/home/claude/dc/game/src/data/story.json')); jobs = []; dur = {}
V = dict(pell=('af_nicole', 1.16, 1.0, 'en-us'), dot=('bf_emma', 1.10, 1.20, 'en-gb'), varga=('bm_lewis', 1.02, .90, 'en-gb'), nan=('bf_isabella', .96, .92, 'en-gb')); V['pell'] = ('af_sarah', 1.06, 1.0, 'en-us')
for g in ('scenes', 'radio'):
    for key, v in st[g].items(): jobs += [(f'v_{key}_{i}', w, tx, g) for i, (w, tx) in enumerate(v['lines'] if g == 'scenes' else v)]
for name, w, tx, g in jobs:
    voice, sp, pitch, lang = V[w]; a, sr = k.create(tx, voice=voice, speed=sp/pitch, lang=lang); a = np.interp(np.arange(0, len(a), sr*pitch/44100), np.arange(len(a)), a); nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0]-900):nz[-1]+4000]; a = a/np.abs(a).max(); d1 = int(.0068*SR)
    if w in ('dot', 'varga') and name != 'v_ending_0' and not name.startswith('v_ending'): x = filt(a, 'bandpass', [300, 3800], 2); x[d1:] += .30*x[:-d1].copy(); x = np.tanh(x*1.9/np.abs(x).max())*.8
    else: x = filt(a, 'highpass', 100); x[d1:] += .16*x[:-d1].copy()
    save(name, x, 64, .9); dur[name] = round(len(x)/SR, 2)
json.dump(dur, open('/home/claude/dc/game/src/data/voices.json', 'w')); print('voices', len(dur), sum(dur.values()))
