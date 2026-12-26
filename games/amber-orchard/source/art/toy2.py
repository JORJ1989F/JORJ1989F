# Packs the flying plush for the game. Produced by Jack Orville Rose Jr
import cast, numpy as np, json
from toy import thin
head = []; blob = b''
for kind in ('sable', 'bib', 'quill', 'mudge'):
    parts = cast.flyer(kind); groups = dict(fur=[k for k in parts if k == 'fur' or k == 'velvet'], rest=[k for k in parts if k not in ('fur', 'velvet')])
    for g, ks in groups.items():
        Vs, Fs, Cs, o = [], [], [], 0
        for m in ks:
            V, F, C = parts[m]; V, F, C = thin(V, F, C, .013 if m in ('eyes', 'button', 'dots', 'brass', 'glass', 'felt') else .020); R = dict(eyes=.05, button=.18, glass=.1, brass=.3, boot=.95, strap=.6).get(m, .95); kn = 1.0 if m == 'knit' else 0; Vs.append(V); Fs.append(F+o); Cs.append(np.concatenate([C**(1/2.2), np.full((len(V), 1), R)], 1)); o += len(V)
        V = np.concatenate(Vs); F = np.concatenate(Fs); C4 = np.clip(np.concatenate(Cs)*255, 0, 255).astype(np.uint8); V = np.stack([V[:, 1], V[:, 2], V[:, 0]], 1).astype(np.float32); F = F.astype(np.uint16)  # nose along +x, up +y
        assert len(V) < 65536; head.append(dict(k=kind+'_'+g, v=len(V), f=len(F), o=len(blob))); blob += V.tobytes()+C4.tobytes()+F.tobytes(); blob += b'\0'*((4-len(blob) % 4) % 4); print(kind, g, len(V), len(F))
import os; os.makedirs('/home/claude/ao/game/public/models', exist_ok=True); open('/home/claude/ao/game/public/models/toys.bin', 'wb').write(blob); json.dump(head, open('/home/claude/ao/game/src/data/toys.json', 'w')); print(len(blob))
