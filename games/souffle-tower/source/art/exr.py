# Reads Blender's EXR passes. Produced by Jack Orville Rose Jr
import OpenEXR, numpy as np, cv2, sys
def load(p):
    with OpenEXR.File(p) as f:
        ch = {}
        for part in f.parts:
            for k, c in part.channels.items(): ch[k] = c.pixels
    k = [n for n in ch if 'ombined' in n]
    if k:
        a = ch[k[0]]
        if a.ndim == 3: return a[..., :3].astype(np.float32)
        b = k[0].rsplit('.', 1)[0]; return np.stack([ch[b+'.'+c] for c in 'RGB'], -1).astype(np.float32)
    k = list(ch)[0]; return ch[k][..., :3].astype(np.float32)
def agx(v):
    M = np.array([[.8424790, .0784336, .0792237], [.0423282, .8784686, .0791661], [.0423757, .0784336, .8791430]]); I = np.array([[1.1968790, -.0980209, -.0990297], [-.0528969, 1.1519031, -.0989612], [-.0529716, -.0980435, 1.1510737]])
    v = np.maximum(v, 0)@M.T; v = np.clip((np.log2(np.maximum(v, 1e-6))+12.47393)/(16.5), 0, 1); x2 = v*v; x4 = x2*x2; v = 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; l = v@np.array([.2126, .7152, .0722]); v = np.maximum(v, 0)**1.24*1.04; v = l[..., None]+1.34*(v-l[..., None]); return np.clip(v@I.T, 0, 1)
def show(a, out, ex=1.0): cv2.imwrite(out, (agx(a*ex)[..., ::-1]*255).astype(np.uint8), [1, 93])
if __name__ == '__main__':
    n, pct = sys.argv[1], sys.argv[2]; d = load(f'/home/claude/st/out/pl_{n}_day_{pct}.exr'); l = load(f'/home/claude/st/out/pl_{n}_lamps_{pct}.exr'); print(np.percentile(d, [5, 50, 95]), np.percentile(l, [5, 50, 95])); kd, kl = float(sys.argv[3]), float(sys.argv[4]); show(np.concatenate([d*kd+l*kl, d*kd*.10*np.array([.55, .75, 1.3])+l*kl*1.3], 0), f'/home/claude/st/out/v_{n}.jpg')
