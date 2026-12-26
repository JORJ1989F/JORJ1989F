# In-game plush pilots, packed small. Produced by Jack Orville Rose Jr
import plush, numpy as np, struct, json, sys
from collections import defaultdict
def thin(V, F, C, h=.026):
    k = np.round(V/h).astype(int); u, inv = np.unique(k, axis=0, return_inverse=True); inv = inv.ravel(); n = np.bincount(inv); A = np.stack([np.bincount(inv, V[:, i])/n for i in range(3)], 1); B = np.stack([np.bincount(inv, C[:, i])/n for i in range(3)], 1); G = inv[F]; ok = (G[:, 0] != G[:, 1])&(G[:, 1] != G[:, 2])&(G[:, 0] != G[:, 2]); return A, G[ok], B
head = []; blob = b''
for kind in ('seal', 'axolotl', 'turtle', 'pelican', 'raccoon'):
    for part, d, z in (('head', plush.KINDS[kind][0](), plush.HEADZ[kind]), ('body', plush.body(kind, 'drive' if kind != 'raccoon' else 'rest'), 0)):
        Vs, Fs, Cs, Rs, o = [], [], [], [], 0
        for m, (V, F, C) in d.items():
            V, F, C = thin(V, F, C, .015 if m in ('eyes', 'button', 'dots', 'brass', 'glass') else .024); Vs.append(V); Fs.append(F+o); Cs.append(C); Rs.append(np.full(len(V), dict(eyes=.12, button=.18, glass=.1, brass=.3).get(m, .95))); o += len(V)
        V = np.concatenate(Vs); F = np.concatenate(Fs); C = np.concatenate(Cs); R = np.concatenate(Rs); V = np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1).astype(np.float32)  # y up, facing -z then flipped in game
        C4 = np.clip(np.concatenate([C, R[:, None]], 1)*255, 0, 255).astype(np.uint8); F = F.astype(np.uint16); head.append(dict(k=kind+'_'+part, v=len(V), f=len(F), o=len(blob), z=z)); blob += V.tobytes()+C4.tobytes()+F.tobytes(); blob += b'\0'*((4-len(blob)%4)%4); print(kind, part, len(V), len(F))
open('/home/claude/dc/game/public/models/toys.bin', 'wb').write(blob); json.dump(head, open('/home/claude/dc/game/src/data/toys.json', 'w'))
