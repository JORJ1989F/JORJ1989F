# Bronze Hill Clans: sculpts the plush animals. Produced by Jack Orville Rose Jr.
# Each animal is a list of soft shapes blended together, turned into a mesh, painted, and given a skeleton.
import numpy as np, json, struct, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
A = lambda *v: np.array(v, float)
def hexc(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) / 255 for i in (0, 2, 4)])
class Part:
    def __init__(s, kind, bone, col, k=.05, fur=1., **a): s.kind, s.bone, s.col, s.k, s.fur, s.a = kind, bone, col, k, fur, a
    def d(s, P):
        a = s.a
        if s.kind == 'ell':
            q = P - a['c']
            if 'R' in a: q = q @ a['R']
            r = a['r']; k0 = np.linalg.norm(q / r, axis=1); k1 = np.linalg.norm(q / (r * r), axis=1); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
        if s.kind == 'cap': # tapered capsule
            p, q, r0, r1 = a['p'], a['q'], a['r0'], a['r1']; v = q - p; h = np.clip(((P - p) @ v) / (v @ v), 0, 1); return np.linalg.norm(P - p - h[:, None] * v, axis=1) - (r0 + (r1 - r0) * h)
        if s.kind == 'flat': # squashed capsule: ears, wings, scarf tails
            p, q, r0, r1, n, f = a['p'], a['q'], a['r0'], a['r1'], a['n'] / np.linalg.norm(a['n']), a['f']; v = q - p; h = np.clip(((P - p) @ v) / (v @ v), 0, 1); w = P - p - h[:, None] * v; z = w @ n; w = w + np.outer(z * (f - 1), n); r = r0 + (r1 - r0) * h
            if 'bulge' in a: r = r + a['bulge'] * np.sin(h * np.pi)
            return (np.linalg.norm(w, axis=1) - r) / max(1, f * .55)
        if s.kind == 'tor': q = P - a['c']; q = q @ a['R'] if 'R' in a else q; x = np.hypot(q[:, 0] / a.get('sx', 1), q[:, 2]) - a['R0']; return np.hypot(x, q[:, 1] * a.get('sy', 1)) - a['r']
def rot(x=0, y=0, z=0):
    cx, sx, cy, sy, cz, sz = np.cos(x), np.sin(x), np.cos(y), np.sin(y), np.cos(z), np.sin(z)
    return (A([1,0,0],[0,cx,-sx],[0,sx,cx]).reshape(3,3) @ A([cy,0,sy],[0,1,0],[-sy,0,cy]).reshape(3,3) @ A([cz,-sz,0],[sz,cz,0],[0,0,1]).reshape(3,3))
E = lambda b, c, r, col, k=.05, fur=1., R=None: Part('ell', b, col, k, fur, c=A(*c), r=A(*r), **({'R': R} if R is not None else {}))
C = lambda b, p, q, r0, r1, col, k=.04, fur=1.: Part('cap', b, col, k, fur, p=A(*p), q=A(*q), r0=r0, r1=r1)
F = lambda b, p, q, r0, r1, n, f, col, k=.03, fur=1., bulge=0: Part('flat', b, col, k, fur, p=A(*p), q=A(*q), r0=r0, r1=r1, n=A(*n), f=f, bulge=bulge)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def field(parts, P):
    d = parts[0].d(P)
    for p in parts[1:]: d = smin(p.d(P), d, p.k)
    return d
def big(f, P, n=400000): return np.concatenate([f(P[i:i+n]) for i in range(0, len(P), n)])
def mesh(parts, res, tris, bones, paint=None, crease=None, occl=None):
    lo, hi = [], []
    for p in parts:
        a = p.a
        if p.kind == 'ell': m = max(a['r']); lo.append(a['c'] - (m if 'R' in a else a['r'])); hi.append(a['c'] + (m if 'R' in a else a['r']))
        elif p.kind == 'tor': m = (a['R0'] * a.get('sx', 1) + a['r']); lo.append(a['c'] - m); hi.append(a['c'] + m)
        else: r = max(a['r0'], a['r1']) + a.get('bulge', 0); lo.append(np.minimum(a['p'], a['q']) - r); hi.append(np.maximum(a['p'], a['q']) + r)
    lo = np.min(lo, 0) - res * 3; hi = np.max(hi, 0) + res * 3; n = np.ceil((hi - lo) / res).astype(int) + 1
    g = np.stack(np.meshgrid(*[lo[i] + np.arange(n[i]) * res for i in range(3)], indexing='ij'), -1).reshape(-1, 3); D = big(lambda q: field(parts, q), g).reshape(n)
    v, f, _, _ = marching_cubes(D, 0, spacing=(res,) * 3); v = v + lo; f = f[:, ::-1]
    if len(f) > tris: v, f = fs.simplify(v.astype(np.float32), f.astype(np.int32), 1 - tris / len(f), agg=3); v = v.astype(float)
    for _ in range(2): # snap back on to the true surface
        e = 1e-3; gN = np.stack([field(parts, v + A(*(e if i == j else 0 for j in range(3)))) - field(parts, v - A(*(e if i == j else 0 for j in range(3)))) for i in range(3)], 1); N = gN / np.maximum(np.linalg.norm(gN, axis=1, keepdims=True), 1e-9); d = field(parts, v); v = v - N * np.clip(d, -res, res)[:, None] * .8
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; fn = np.cross(b - a, c - a)
    if (fn * N[f[:, 0]]).sum(1).mean() < 0: f = f[:, ::-1]
    ds = np.stack([p.d(v) for p in parts], 1); w = np.exp(-np.maximum(ds - ds.min(1, keepdims=True), 0) / .018); w /= w.sum(1, keepdims=True); col = w @ np.stack([hexc(p.col) for p in parts]); fur = w @ np.array([p.fur for p in parts])
    wb = np.exp(-np.maximum(ds - ds.min(1, keepdims=True), 0) / .045); B = np.zeros((len(v), len(bones)))
    for i, p in enumerate(parts): B[:, bones.index(p.bone)] += wb[:, i]
    B /= B.sum(1, keepdims=True); ix = np.argsort(-B, 1)[:, :4]; ww = np.take_along_axis(B, ix, 1); ww /= ww.sum(1, keepdims=True)
    if ix.shape[1] < 4: q = 4 - ix.shape[1]; ix = np.pad(ix, ((0, 0), (0, q))); ww = np.pad(ww, ((0, 0), (0, q)))
    col = col.copy()
    if paint: col, fur = paint(v, N, col, fur)
    # soft self-shadow: how close is the rest of the body along the normal?
    al = occl or parts; ao = np.ones(len(v)); 
    for h, q in ((.03, .5), (.07, .35), (.14, .3), (.26, .25)): ao -= np.clip(h - field(al, v + N * h), 0, h) / h * q
    ao = np.clip(ao, .18, 1); return dict(p=v, n=N, c=np.clip(col, 0, 1), fur=np.clip(fur, 0, 1), ao=ao, f=f, bi=ix, bw=ww)
def join(ms):
    o = 0; r = {k: [] for k in ms[0]}
    for m in ms:
        for k in m: r[k].append(m[k] + o if k == 'f' else m[k])
        o += len(m['p'])
    return {k: np.concatenate(v) for k, v in r.items()}
def pack(path, groups, bones, info):
    H = dict(credit='Bronze Hill Clans. Produced by Jack Orville Rose Jr', bones=bones, info=info, groups=[]); blob = b''
    for name, m in groups.items():
        lo, hi = m['p'].min(0), m['p'].max(0); q = np.round((m['p'] - lo) / (hi - lo) * 65535).astype('<u2'); n = np.round(m['n'] * 127).astype('i1'); c = np.round(np.concatenate([m['c'], m['fur'][:, None]], 1) * 255).astype('u1'); a = np.round(m['ao'] * 255).astype('u1'); bw = np.round(m['bw'] * 255).astype('u1'); bw[:, 0] += (255 - bw.astype(int).sum(1)).astype('u1')
        z = lambda x: x.tobytes() + b'\0' * (-len(x.tobytes()) % 4); b = z(q) + z(n) + z(c) + z(a) + z(m['bi'].astype('u1')) + z(bw) + z(m['f'].astype('<u2' if len(m['p']) < 65536 else '<u4')); H['groups'].append(dict(name=name, nv=len(m['p']), ni=len(m['f']) * 3, lo=lo.tolist(), hi=hi.tolist(), at=len(blob))); blob += b
    h = json.dumps(H).encode(); h += b' ' * (-len(h) % 4); open(path, 'wb').write(struct.pack('<I', len(h)) + h + blob); print(path, {g['name']: (g['nv'], g['ni'] // 3) for g in H['groups']}, len(blob) // 1024, 'KB')
mir = lambda f: [f(1), f(-1)]
BLK, WHT, NOSE = '#0c0a09', '#f6efe2', '#1d1512'
# bones: name -> (parent, pivot)
def skeleton(h=1.12, sh=.7, ex=.0): return {'hips': (None, [0, .32, 0]), 'chest': ('hips', [0, .5, 0]), 'head': ('chest', [0, h - .2, .0]), 'armL': ('chest', [.27, sh, .06]), 'armR': ('chest', [-.27, sh, .06]), 'legL': ('hips', [.16, .22, .03]), 'legR': ('hips', [-.16, .22, .03]), 'earL': ('head', [.26, h + .22, 0]), 'earR': ('head', [-.26, h + .22, 0]), 'eyeL': ('head', [.17, h + .04, .34]), 'eyeR': ('head', [-.17, h + .04, .34]), 'browL': ('head', [.17, h + .16, .36]), 'browR': ('head', [-.17, h + .16, .36]), 'jaw': ('head', [0, h - .1, .2]), 'tail': ('hips', [0, .34, -.28])}
def body(col, belly, limb, foot, wide=1., tall=1., hand=None):
    p = [E('hips', (0, .36, 0), (.35 * wide, .3, .31 * wide), col), E('chest', (0, .56 * tall, .0), (.31 * wide, .27, .27 * wide), col, .12), E('hips', (0, .4, .13), (.25 * wide, .27, .22 * wide), belly, .05)]
    for s in (1, -1): b = 'L' if s > 0 else 'R'; p += [C('arm' + b, (s * .25 * wide, .69 * tall, .04), (s * .36 * wide, .6, .3), .105, .1, limb, .07), E('arm' + b, (s * .345 * wide, .6, .4), (.115, .115, .12), hand or limb, .05), E('leg' + b, (s * .19, .17, .04), (.15, .16, .17), limb, .07), E('leg' + b, (s * .2, .09, .16), (.135, .095, .2), foot, .05)]
    return p
def paws(m_col): # stitched felt pads
    return [E('leg' + ('L' if s > 0 else 'R'), (s * .2, .1, .335), (.07, .055, .035), m_col, .01, .12) for s in (1, -1)]
def eyes(x, y, z, r, iris=None, ring=None):
    h = []
    for s in (1, -1):
        b = 'eye' + ('L' if s > 0 else 'R')
        if ring: h.append([E(b, (s * x, y, z - r * .5), (r * 1.42, r * 1.42, r * .62), ring, .005, 0)])
        if iris: h.append([E(b, (s * x, y, z), (r, r, r * .7), iris, .005, 0)]); h.append([E(b, (s * x * .985, y, z + r * .3), (r * .62, r * .62, r * .55), BLK, .005, 0)])
        else: h.append([E(b, (s * x, y, z), (r, r, r * .8), BLK, .005, 0)])
        h.append([E(b, (s * x + r * .28, y + r * .34, z + r * (.68 if not iris else .72)), (r * .24, r * .24, r * .16), '#ffffff', .005, 0)])
    return h
def brows(x, y, z, w, col, th=.02, tilt=.12): return [[F('brow' + ('L' if s > 0 else 'R'), (s * (x - w), y - tilt * w, z + .012), (s * (x + w), y + tilt * w * .4, z - .03), th, th * .8, (0, 0, 1), 1.6, col, .01, .15)] for s in (1, -1)]
def scarf(col, y=.80, r=.235, drop=1):
    t = Part('tor', 'chest', col, .02, .3, c=A(0, y, .02), R0=r, r=.062, sx=1.08, sy=.85); o = [t, E('chest', (.12, y - .03, .25), (.07, .065, .055), col, .03, .3)]
    return [o + ([F('chest', (.13, y - .06, .27), (.17, y - .32, .31), .055, .07, (0, .1, 1), 2.6, col, .02, .3), F('chest', (.09, y - .06, .28), (.03, y - .27, .32), .05, .065, (0, .1, 1), 2.6, col, .02, .3)] if drop else [])]
def seam(v, lines): # stitched grooves
    s = np.zeros(len(v))
    for f in lines: s = np.maximum(s, np.exp(-(f(v) / .0075) ** 2))
    return s
def finish(name, fur, hard, sk, tris, paint, info, res=.013):
    bones = list(sk); fm = mesh(fur, res, tris, bones, paint); ec = [p for h in hard for p in h if p.bone in ('eyeL', 'eyeR', 'browL', 'browR') or info.get('mat', {}).get(p.col, 0) in (.75, .5)]
    for p in ec: fm['fur'] *= np.clip((p.d(fm['p']) - .004) / .05, .06, 1)
    hm = [mesh(h, min(.012, max(.0035, min(min(p.a.get('r0', 1), p.a.get('r1', 1), p.a.get('r', 1) if np.isscalar(p.a.get('r', 1)) else min(p.a['r'])) for p in h) / 5)), 420 if len(h) == 1 else 1500, bones, occl=None) for h in hard]
    for h, m in zip(hard, hm): m['fur'][:] = info.get('mat', {}).get(h[0].col, 0)
    pack(f'models/{name}.bin', dict(fur=fm, hard=join(hm)), [[b, bones.index(sk[b][0]) if sk[b][0] else -1, sk[b][1]] for b in bones], {k: v for k, v in info.items() if k != 'mat'})
noise = lambda v, f, s=0: np.sin(v[:, 0] * f + s) * np.sin(v[:, 1] * f * 1.13 + s * 2) * np.sin(v[:, 2] * f * .91 + s * 3)
# material codes in "hard" fur channel: 0 glass/plastic, .25 felt, .5 horn, .75 wet nose, 1 bronze
def hettie():
    c, c2, m = '#985227', '#c8874e', '#e6c9a4'; sk = skeleton(); h = 1.12
    f = body(c, c2, c, '#4a2a18') + [E('head', (0, h, .04), (.37, .34, .34), c, .06), E('head', (0, h - .11, .3), (.235, .165, .19), m, .07, .55), E('jaw', (0, h - .2, .27), (.17, .085, .15), m, .04, .55)]
    for s in (1, -1): b = 'L' if s > 0 else 'R'; f += [F('ear' + b, (s * .3, h + .1, -.02), (s * .6, h + .02, .0), .06, .05, (0, .35, 1), 2.4, c, .04, 1, .06)]
    f += [C('tail', (0, .36, -.27), (.05, .2, -.45), .035, .03, c, .03, .5), E('tail', (.06, .15, -.47), (.06, .09, .06), c2, .03)]
    rng = np.random.default_rng(3); strands = [] # the famous fringe
    for i in range(34): a = (i % 17 - 8) / 8; row = i // 17; x = a * .24; top = A(x * .55, h + .335 - abs(a) * .03, .06 + row * .07); mid = A(x * 1.05 + rng.normal(0, .012), h + .22 - row * .01, .33 - abs(a) * .09 + row * .035); end = A(x * 1.18 + rng.normal(0, .02), h + .055 + rng.uniform(-.045, .04) + abs(a) * .02, .385 - abs(a) * .115 + row * .025); cc = [c2, c, '#cc6f2c'][rng.integers(3)]; f += [C('head', top, mid, .045, .034, cc, .02), C('head', mid, end, .034, .012, cc, .018)]
    H = eyes(.16, h + .035, .352, .064)
    for s in (1, -1): b = 'head'; H.append([C(b, (s * .23, h + .25, .0), (s * .45, h + .31, .02), .062, .052, '#d8c29a', .02, 0), C(b, (s * .45, h + .31, .02), (s * .575, h + .45, .06), .052, .035, '#c9ad7c', .03, 0), C(b, (s * .575, h + .45, .06), (s * .6, h + .6, .08), .035, .012, '#5a4028', .03, 0)])
    for s in (1, -1): H.append([E('head', (s * .085, h - .09, .475), (.03, .038, .018), '#3a2018', .01, 0)])
    H += [[C('jaw', (-.07, h - .185, .435), (.07, h - .185, .435), .009, .009, '#5a3020', .01, 0)]] + brows(.165, h + .15, .4, .07, '#5b2410') + scarf('#e2752a')
    def paint(v, N, col, fur):
        s = seam(v, [lambda q: np.where(q[:, 1] < .95, q[:, 0], 1)]); col = col * (1 - .45 * s[:, None]) * (1 + .1 * noise(v, 17)[:, None]); return col, fur * (1 - .8 * s) * np.where(v[:, 1] > h + .1, 1, .82)
    finish('hettie', f, H, sk, 11000, paint, dict(fur=.058, h=1.75, top=[0, h + .33, .02], mat={'#d8c29a': .5, '#3a2018': .75, '#5a3020': .25, '#5b2410': .25, '#e2752a': .25}))
def bodkin():
    g, k, w = '#7f8790', '#17181b', '#f0ece2'; sk = skeleton(); h = 1.1
    f = body(g, '#2b2d31', k, k) + [E('head', (0, h, .02), (.37, .32, .33), w, .06), E('head', (0, h - .08, .28), (.18, .14, .22), w, .08, .6), E('jaw', (0, h - .15, .28), (.13, .07, .15), w, .04, .6)]
    for s in (1, -1): b = 'L' if s > 0 else 'R'; f += [E('ear' + b, (s * .27, h + .25, -.02), (.1, .1, .055), k, .03), E('ear' + b, (s * .275, h + .285, .0), (.065, .05, .045), w, .02)]
    f += [E('tail', (0, .3, -.34), (.09, .08, .13), g, .05)]
    H = eyes(.158, h + .035, .318, .06, None, '#e9e4d8') + [[E('head', (0, h - .035, .5), (.062, .048, .042), NOSE, .01, 0)], [C('jaw', (0, h - .1, .475), (0, h - .145, .455), .008, .008, '#1b1512', .01, 0), C('jaw', (0, h - .145, .455), (.06, h - .165, .425), .008, .007, '#1b1512', .01, 0), C('jaw', (0, h - .145, .455), (-.06, h - .165, .425), .008, .007, '#1b1512', .01, 0)]] + brows(.165, h + .145, .345, .07, '#f4f0e6') + scarf('#4f8fd6')
    def paint(v, N, col, fur):
        hd = v[:, 1] > h - .24; ax = np.abs(v[:, 0]); mid = .165 - .05 * np.clip((v[:, 2] - .25) / .25, 0, 1); st = np.exp(-(np.maximum(np.abs(ax - mid) - .062, 0) / .012) ** 2) * hd * (v[:, 1] > h - .2) * (v[:, 2] > -.3) * (v[:, 1] < h + .33); keep = 1 - (np.abs(v[:, 0]) > .33); st = st * np.maximum(keep, .0)
        col = col * (1 - st[:, None]) + hexc('#141416') * st[:, None]; back = np.clip((-v[:, 2] - .12) / .06, 0, 1) * hd; col = col * (1 - back[:, None]) + hexc(g) * back[:, None]; grz = np.clip(noise(v, 60) + noise(v, 43, 1), -1, 1); bodyg = (v[:, 1] < .8) & (v[:, 2] < .1); col = col * (1 + (.22 * grz * bodyg)[:, None]); s = seam(v, [lambda q: np.where(q[:, 1] < .85, q[:, 0], 1)]); return col * (1 - .4 * s[:, None]), fur * (1 - .8 * s) * np.where(hd, .72, 1)
    finish('bodkin', f, H, sk, 9500, paint, dict(fur=.044, h=1.5, top=[0, h + .31, 0], mat={NOSE: .75, '#1b1512': .25, '#e9e4d8': .25, '#f4f0e6': .25, '#4f8fd6': .25}))
def tansy():
    t, w, p = '#c79a5b', '#f7eddb', '#e8a99a'; sk = skeleton(1.1); h = 1.1
    f = body(t, w, t, t, .92) + [E('head', (0, h, .03), (.34, .32, .32), t, .06), E('head', (.09, h - .09, .28), (.125, .11, .1), w, .05, .8), E('head', (-.09, h - .09, .28), (.125, .11, .1), w, .05, .8), E('jaw', (0, h - .19, .25), (.1, .06, .09), w, .03, .7)]
    f += [F('earL', (.13, h + .24, -.03), (.2, h + .86, -.06), .065, .06, (.1, 0, 1), 2.5, t, .04, .8, .05), F('earR', (-.13, h + .24, -.03), (-.2, h + .56, -.05), .065, .085, (-.1, 0, 1), 2.5, t, .04, .8, .03), F('earR', (-.2, h + .56, -.03), (-.4, h + .42, .12), .08, .06, (-.3, 1, .4), 2.5, t, .03, .8, .02), E('tail', (0, .33, -.36), (.12, .12, .12), w, .03)]
    H = eyes(.168, h + .045, .298, .07, '#7a4318') + [[E('head', (0, h - .02, .385), (.035, .026, .024), '#b5605a', .01, 0)], [F('jaw', (.021, h - .165, .345), (.021, h - .225, .345), .02, .02, (0, 0, 1), 2, '#fffaf0', .004, 0), F('jaw', (-.021, h - .165, .345), (-.021, h - .225, .345), .02, .02, (0, 0, 1), 2, '#fffaf0', .004, 0)]] + brows(.175, h + .155, .33, .06, '#6e4a20') + scarf('#8dbb3a')
    H += [[F('earL', (.137, h + .3, .008), (.195, h + .78, -.02), .035, .03, (.1, 0, 1), 3.2, p, .01, .2, .03)]]
    for s in (1, -1):
        for j in (-1, 0, 1): H.append([C('head', (s * .13, h - .08 + j * .02, .36), (s * .33, h - .07 + j * .06, .33), .0045, .003, '#efe6d6', .01, 0)])
    def paint(v, N, col, fur):
        s = seam(v, [lambda q: np.where(q[:, 1] < .85, q[:, 0], 1), lambda q: np.where((q[:, 1] > h + .08) & (q[:, 2] > 0), q[:, 0], 1)]); sp = np.clip(noise(v, 31) * 2 + noise(v, 53, 2), -1, 1); col = col * (1 + .13 * sp[:, None]); tip = np.clip((v[:, 1] - (h + .72)) / .08, 0, 1); col = col * (1 - tip[:, None]) + hexc('#3a2715') * tip[:, None]; return col * (1 - .4 * s[:, None]), fur * (1 - .8 * s)
    finish('tansy', f, H, sk, 9500, paint, dict(fur=.04, h=1.96, top=[0, h + .31, 0], mat={'#b5605a': .75, '#fffaf0': .25, '#6e4a20': .25, '#8dbb3a': .25, p: .25}))
def quill():
    b, d, w = '#86708f', '#574463', '#efe3cf'; sk = skeleton(1.08); h = 1.08
    f = [E('hips', (0, .38, 0), (.36, .34, .32), b), E('chest', (0, .6, .0), (.34, .3, .29), b, .12), E('hips', (0, .44, .12), (.27, .32, .22), w, .05), E('head', (0, h, .02), (.4, .33, .34), b, .1)]
    for s in (1, -1):
        q = 'L' if s > 0 else 'R'; f += [E('head', (s * .155, h - .005, .22), (.2, .2, .13), w, .03, .6), F('arm' + q, (s * .31, .7, .02), (s * .37, .58, .38), .12, .1, (1, .1, -.1 * s), 2.0, d, .05, 1, .04), E('arm' + q, (s * .36, .58, .42), (.075, .11, .1), d, .04), C('ear' + q, (s * .23, h + .22, .02), (s * .35, h + .47, .03), .075, .02, d, .05, 1.0), E('leg' + q, (s * .16, .12, .05), (.12, .12, .13), b, .06)]
    f += [F('tail', (0, .28, -.28), (0, .12, -.46), .1, .11, (0, 1, .7), 2.2, d, .05)]
    H = eyes(.155, h + .015, .325, .088, '#f0a21c') + [[C('head', (0, h - .01, .355), (0, h - .1, .4), .042, .014, '#e09a2c', .01, 0)], [C('jaw', (0, h - .075, .33), (0, h - .125, .36), .03, .012, '#b9771c', .01, 0)]] + brows(.165, h + .155, .335, .1, '#3f2850', .026, .3) + scarf('#b06ad0', .82, .25)
    for s in (1, -1):
        for j in (-1, 0, 1): H.append([C('leg' + ('L' if s > 0 else 'R'), (s * .16, .05, .12), (s * .16 + j * .075, .04, .3 - abs(j) * .03), .045, .035, '#e0a040', .03, .1)])
    def paint(v, N, col, fur):
        fr = (v[:, 2] > .08) & (v[:, 1] < .74) & (np.abs(v[:, 0]) < .25); row = v[:, 1] / .085; k = np.floor(row); u = (v[:, 0] / .1 + (k % 2) * .5) % 1 - .5; yy = row - k; sc = np.exp(-((np.hypot(u * 1.15, yy - 1.0) - .62) / .11) ** 2) * fr; col = col * (1 - .62 * sc[:, None]) + hexc('#8a5fa0') * (.62 * sc[:, None]); hd = v[:, 1] > .9; ax = np.abs(v[:, 0]); ring = np.exp(-((np.hypot(ax - .155, (v[:, 1] - h) * 1.0) - .195) / .018) ** 2) * hd * (v[:, 2] > .15); col = col * (1 - .7 * ring[:, None]) + hexc(d) * (.7 * ring[:, None]); bk = (v[:, 2] < .05); ds = np.exp(-((np.abs((v[:, 0] * 9 + np.floor(v[:, 1] * 11) % 2 * .5) % 1 - .5)) / .12) ** 2) * np.exp(-((np.abs((v[:, 1] * 11) % 1 - .5)) / .16) ** 2) * bk; col = col * (1 - .5 * ds[:, None]) + hexc('#d8c4e0') * (.5 * ds[:, None]); return col, fur
    finish('quill', f, H, sk, 9500, paint, dict(fur=.04, h=1.56, top=[0, h + .32, 0], mat={'#e09a2c': .5, '#b9771c': .5, '#3f2850': .25, '#b06ad0': .25, '#e0a040': .25}))
def bellows():
    c, m, s2 = '#58402f', '#8f6a50', '#c08672'; h = 1.5; sk = {'hips': (None, [0, .45, 0]), 'chest': ('hips', [0, .75, 0]), 'head': ('chest', [0, 1.22, .08]), 'armL': ('chest', [.46, 1.06, .05]), 'armR': ('chest', [-.46, 1.06, .05]), 'foreL': ('armL', [.68, .82, .14]), 'foreR': ('armR', [-.68, .82, .14]), 'legL': ('hips', [.24, .3, .03]), 'legR': ('hips', [-.24, .3, .03]), 'earL': ('head', [.32, 1.8, -.02]), 'earR': ('head', [-.32, 1.8, -.02]), 'eyeL': ('head', [.2, 1.6, .4]), 'eyeR': ('head', [-.2, 1.6, .4]), 'browL': ('head', [.2, 1.72, .43]), 'browR': ('head', [-.2, 1.72, .43]), 'jaw': ('head', [0, 1.34, .2]), 'tail': ('hips', [0, .5, -.45])}
    f = [E('hips', (0, .55, .0), (.56, .48, .48), c), E('hips', (0, .6, .2), (.43, .42, .34), m, .06), E('chest', (0, 1.0, 0), (.52, .4, .4), c, .15), E('head', (0, h + .03, .05), (.46, .4, .4), c, .08), E('head', (0, h - .07, .42), (.23, .19, .2), m, .1, .5), E('head', (.17, h - .16, .36), (.17, .13, .13), m, .07, .6), E('head', (-.17, h - .16, .36), (.17, .13, .13), m, .07, .6), E('jaw', (0, h - .29, .3), (.21, .1, .19), m, .035, .6)]
    for s in (1, -1): b = 'L' if s > 0 else 'R'; f += [C('arm' + b, (s * .43, 1.1, .04), (s * .67, .84, .12), .17, .15, c, .1), C('fore' + b, (s * .67, .84, .12), (s * .7, .6, .36), .15, .13, c, .07), E('fore' + b, (s * .7, .56, .44), (.15, .14, .15), '#3a241a', .05, .5), E('leg' + b, (s * .28, .24, .05), (.2, .22, .22), c, .08), E('leg' + b, (s * .3, .11, .17), (.17, .12, .24), '#3a241a', .06, .5), F('ear' + b, (s * .3, h + .28, -.02), (s * .46, h + .52, .02), .1, .03, (s * .3, 0, 1), 2.4, c, .05, .7, .03)]
    rng = np.random.default_rng(5)
    for i in range(26): u = i / 25; a = -.55 + u * 2.35; y, z = h + .03 + .4 * np.cos(a), .05 - .4 * np.sin(a); x = rng.normal(0, .045); L = .2 + .09 * np.sin(u * np.pi); f += [C('head' if u < .75 else 'chest', (x, y - .02, z), (x * 1.8, y + np.cos(a * .75) * L, z - np.sin(a) * L - .03), .05, .012, ['#2a1912', '#3b251b', '#22130d'][i % 3], .025)]
    f += [C('tail', (0, .55, -.45), (.08, .66, -.6), .035, .02, c, .03, .4)]
    H = eyes(.19, h + .11, .425, .074, '#c8541a', '#f2e6d0') + [[F('head', (0, h - .035, .575), (0, h - .065, .62), .165, .15, (0, .15, 1), 1.9, s2, .02, .2)]] + [[E('head', (s * .06, h - .05, .672), (.032, .045, .022), '#2a130d', .01, 0)] for s in (1, -1)] + [[C('jaw', (s * .15, h - .28, .42), (s * .21, h - .15, .52), .042, .034, '#eadfc4', .02, 0), C('jaw', (s * .21, h - .15, .52), (s * .22, h - .0, .51), .034, .01, '#f4ecd8', .02, 0)] for s in (1, -1)] + brows(.19, h + .235, .43, .11, '#1c0f0a', .036, .1)
    H += [[E('head', (0, h - .215, .36), (.17, .035, .13), '#3a0f0c', .01, 0)], [E('jaw', (0, h - .235, .37), (.1, .028, .12), '#c4504a', .01, 0)]]
    # leather apron strap and bronze medal he gave himself
    H += [[Part('tor', 'chest', '#6b3f22', .01, 0, c=A(0, 1.18, .03), R0=.36, r=.045, sx=1.12, sy=.7)], [E('chest', (0, .98, .405), (.12, .12, .03), '#c98a3c', .01, 0)], [E('chest', (0, .98, .43), (.06, .06, .025), '#e0aa58', .01, 0)]]
    def paint(v, N, col, fur): s = seam(v, [lambda q: np.where((q[:, 1] < 1.1) & (q[:, 2] > 0), q[:, 0], 1)]); col = col * (1 - .4 * s[:, None]) * (1 + .12 * np.clip(noise(v, 21) * 2, -1, 1)[:, None]); return col, fur * (1 - .8 * s)
    finish('bellows', f, H, sk, 14000, paint, dict(fur=.062, h=2.1, top=[0, h + .42, .0], mat={s2: .75, '#2a130d': .75, '#eadfc4': .5, '#1c0f0a': .25, '#f2e6d0': .25, '#3a0f0c': .25, '#c4504a': .75, '#6b3f22': .25, '#c98a3c': 1, '#e0aa58': 1}), .016)
def crowd():
    sk = {'hips': (None, [0, 0, 0])}; B = 'hips'
    def small(name, col, belly, extra, hard, arm=None):
        f = [E(B, (0, .27, 0), (.21, .25, .19), col), E(B, (0, .28, .08), (.15, .19, .13), belly, .04), E(B, (0, .62, .02), (.23, .205, .2), col, .05)] + [C(B, (s * .17, .4, .03), (s * .3, .62, .08), .065, .06, arm or col, .04) for s in (1, -1)] + [E(B, (s * .1, .06, .1), (.09, .065, .12), arm or col, .03) for s in (1, -1)] + extra
        bones = ['hips']; fm = mesh(f, .02, 900, bones); hh = eyes(.085, .645, .195, .028) + hard; [setattr(p, "bone", B) for q in hh for p in q]; hm = [mesh(h, max(.006, min(min(p.a['r']) if p.kind == 'ell' else min(p.a['r0'], p.a['r1']) if p.kind != 'tor' else p.a['r'] for p in h) / 3.2), 90 if len(h) == 1 else 200, bones) for h in hh]
        for h, m in zip(hh, hm): m['fur'][:] = .0
        sc = mesh([Part('tor', B, '#ffffff', .02, .3, c=A(0, .465, .01), R0=.14, r=.05, sx=1.1), F(B, (.07, .43, .15), (.1, .25, .2), .035, .045, (0, 0, 1), 2, '#ffffff', .02, .3)], .016, 300, bones); sc['fur'][:] = 0
        pack(f'models/{name}.bin', dict(fur=fm, hard=join(hm), scarf=sc), [['hips', -1, [0, 0, 0]]], dict(fur=.03, h=.9))
    small('c_mouse', '#a9a29a', '#e8ded0', [E(B, (s * .19, .8, 0), (.115, .115, .04), '#a9a29a', .03) for s in (1, -1)] + [E(B, (s * .19, .8, .025), (.08, .08, .03), '#e6a8a0', .01, .3) for s in (1, -1)] + [E(B, (0, .57, .2), (.08, .06, .08), '#c8c0b6', .04)], [[E(B, (0, .59, .285), (.022, .02, .018), '#b0605a', .01, 0)]])
    small('c_duck', '#e3c25c', '#f3e0a0', [E(B, (0, .84, -.01), (.04, .06, .04), '#e3c25c', .04)], [[F(B, (0, .575, .19), (0, .565, .285), .062, .05, (0, 1, 0), 2.2, '#e07f24', .01, 0)]])
    small('c_frog', '#7c9660', '#cfd9a0', [E(B, (s * .1, .79, .06), (.075, .075, .07), '#7c9660', .03) for s in (1, -1)], [[C(B, (-.09, .555, .19), (.09, .555, .19), .008, .008, '#2c3a18', .01, 0)], [E(B, (.1, .81, .11), (.036, .036, .03), BLK, .01, 0)], [E(B, (-.1, .81, .11), (.036, .036, .03), BLK, .01, 0)]])
    small('c_bear', '#7a4f33', '#c79f74', [E(B, (s * .16, .78, -.01), (.08, .08, .05), '#7a4f33', .03) for s in (1, -1)] + [E(B, (0, .575, .18), (.095, .075, .08), '#c79f74', .03, .6)], [[E(B, (0, .6, .262), (.03, .024, .02), NOSE, .01, 0)]])
if __name__ == '__main__':
    todo = sys.argv[1:] or ['hettie', 'bodkin', 'tansy', 'quill', 'bellows', 'crowd']
    for t in todo: globals()[t]()
