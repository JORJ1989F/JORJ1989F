import OpenEXR, numpy as np, sys, cv2
def load(path):
    f = OpenEXR.File(path); ch = {}
    for p in f.parts:
        for k, v in p.channels.items(): ch[(p.header.get('name') or '')+'|'+k] = v.pixels
    out = {}; nn = {}
    for k, v in ch.items():
        n = k.split('|')[1].lower()
        if 'combined' in n: out['rgb'] = v[..., :3]
        elif 'normal' in n: nn[n[-1]] = v
        elif 'depth' in n: out['z'] = v if v.ndim == 2 else v[..., 0]
    if len(nn) == 3: out['n'] = np.dstack([nn['x'], nn['y'], nn['z']])
    elif len(nn) == 1: out['n'] = list(nn.values())[0]
    out['_keys'] = list(ch.keys()); out['_raw'] = ch
    return out
def tone(x, ex=1.0):
    x = np.maximum(x*ex, 0); a, b, c, d, e = 2.51, .03, 2.43, .59, .14
    y = np.clip((x*(a*x+b))/(x*(c*x+d)+e), 0, 1); return (np.clip(np.where(y < .0031308, 12.92*y, 1.055*np.power(np.maximum(y, 1e-9), 1/2.4)-.055), 0, 1)*255).astype(np.uint8)
if __name__ == '__main__':
    d = load(sys.argv[1]); print(d['_keys'], d['rgb'].shape, np.percentile(d['rgb'], [1, 50, 99]))
    cv2.imwrite(sys.argv[2], tone(d['rgb'], float(sys.argv[3]) if len(sys.argv) > 3 else .8)[..., ::-1])
