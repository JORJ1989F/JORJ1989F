# Packs the rendered light layers for the game. Produced by Jack Orville Rose Jr
import json, os, sys, numpy as np, cv2, subprocess
from exr import load
EX = dict(yard=(1.25, 30), landing=(1.0, 26), bells=(2.6, 34), clock=(2.0, 3.3), hall=(4.2, 8.0)); EI = dict(yard=.95, landing=1.0, bells=1.25, clock=1.1, hall=1.15); O = '/home/claude/st/game/public/plates/'; J = {}
enc = lambda v: np.power(np.maximum(v, 0)/(1+np.maximum(v, 0)), 1/2.2)
rng = np.random.default_rng(1)
def put(a, path, q=93, w=None):
    e = enc(a)
    if w: e = cv2.resize(e, (w, int(round(e.shape[0]*w/e.shape[1]))), interpolation=cv2.INTER_AREA)
    e = e*255+rng.uniform(-.5, .5, e.shape[:2])[..., None]; e = np.clip(np.round(e), 0, 255).astype(np.uint8)[..., ::-1]; cv2.imwrite(path, e, [cv2.IMWRITE_WEBP_QUALITY, q] if path.endswith('webp') else [])
for n in EX:
    d = {}
    for i, L in enumerate(('day', 'lamps')):
        f = f'../out/pl_{n}_{L}_100.exr'; full = os.path.exists(f+'.ok')
        if not full and os.path.exists(f'../out/pl_{n}_{L}_60.exr.ok'): f = f'../out/pl_{n}_{L}_60.exr'; full = True
        f = f if full else f'../out/pl_{n}_{L}_17.exr'
        if not os.path.exists(f): continue
        a = load(f); a = cv2.resize(a, (4320, 2160), interpolation=cv2.INTER_CUBIC) if full and a.shape[1] != 4320 else a; d['aspect'] = a.shape[1]/a.shape[0]; k = .9/np.percentile(a, 92 if i == 0 else 97); d[L] = EX[n][i]/k; put(a*k, f'{O}{n}_{L}_4k.webp', 92); put(a*k, f'{O}{n}_{L}_2k.webp', 92, 2160 if full else None); print(n, L, a.shape, 'full' if full else 'PREVIEW', os.path.getsize(f'{O}{n}_{L}_4k.webp')//1000, 'KB')
        g = f'../out/env_{n}_{L}.exr'
        if os.path.exists(g): b = load(g); k = .5/np.percentile(b, 90)
        else: b = cv2.resize(a[:, ::-1], (512, 256)); k = .5/np.percentile(b, 90)
        put(b*k, f'{O}env_{n}_{L}.png'); d['env'+('d' if i == 0 else 'l')] = EX[n][i]/k
    d['ei'] = EI[n]; d['en'] = 1.5; J[n] = d; print(n, d)
J = {k: {a: float(b) for a, b in v.items()} for k, v in J.items()}
json.dump(J, open('/home/claude/st/game/src/data/plates.json', 'w'), indent=1)
