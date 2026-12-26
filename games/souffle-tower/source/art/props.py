# Everything that falls, and the dishes that catch it. Metres; x right, y towards you, z up. Produced by Jack Orville Rose Jr
from sculpt import *

from cast import normals, to_srgb, wind
PM = ['crust', 'ceram', 'metal', 'paper', 'glaze', 'ember']
def n3(P, f, seed=0, o=4):
    s = 0; a = 1; t = 0
    for i in range(o):
        q = P*f+seed*7.13+i*3.1; k = np.floor(q); u = q-k; u = u*u*(3-2*u); h = lambda dx, dy, dz: (lambda v: v-np.floor(v))(np.sin((k[..., 0]+dx)*127.1+(k[..., 1]+dy)*311.7+(k[..., 2]+dz)*74.7)*43758.5453)
        c = [[[h(x, y, z) for z in (0, 1)] for y in (0, 1)] for x in (0, 1)]; l = lambda p, q_, w: p+(q_-p)*w; x0 = l(l(c[0][0][0], c[0][0][1], u[..., 2]), l(c[0][1][0], c[0][1][1], u[..., 2]), u[..., 1]); x1 = l(l(c[1][0][0], c[1][0][1], u[..., 2]), l(c[1][1][0], c[1][1][1], u[..., 2]), u[..., 1]); s = s+a*l(x0, x1, u[..., 0]); t += a; a *= .5; f = f*2.03
    return s/t
def lathe(prof, n=64, flute=0, amp=0, mask=None):
    """revolve (r, z); flutes ripple the wall"""
    p = np.array(prof, float); th = np.arange(n)*2*np.pi/n; m = len(p); r = p[:, 0][:, None]*np.ones((1, n)); 
    if flute: k = mask(p[:, 1]) if mask else np.ones(m); r = r+(np.abs(np.cos(th*flute/2))**.6-.5)*amp*k[:, None]*(r > .02)
    V = np.stack([r*np.cos(th), r*np.sin(th), p[:, 1][:, None]*np.ones((1, n))], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(m-1), np.arange(n), indexing='ij'); a = i*n+j; b = i*n+(j+1) % n; F = np.concatenate([np.stack([a, b, b+n], -1).reshape(-1, 3), np.stack([a, b+n, a+n], -1).reshape(-1, 3)]); return V, F[:, ::-1]
class Prop:
    def __init__(s): s.L = []
    def put(s, mat, V, F, C, at=(0, 0, 0)): C = np.asarray(C, float); C = np.tile(C, (len(V), 1)) if C.ndim == 1 else C; s.L.append((V+np.array(at), wind(V, F), C, np.full(len(V), PM.index(mat)))); return s
    def flat(s): o = 0; R = []; [(R.append((V, F+(o if i == 0 else sum(len(q[0]) for q in s.L[:i])), C, M))) for i, (V, F, C, M) in enumerate(s.L)]; return tuple(np.concatenate([r[i] for r in R]) for i in range(4))
def collar(p, col, trim, r=.335, z0=-.36, z1=.02, mat='paper', flute=26):
    V, F = lathe([(0, z0), (r*.80, z0), (r*.84, z0+.01), (r*.94, (z0+z1)/2), (r*1.0, z1), (r*.97, z1+.004), (r*.90, z1-.05)], 104, flute, .022, lambda z: np.clip((z-z0)/.05, 0, 1)); c = np.tile(hx(col), (len(V), 1)); k = (V[:, 2] > z1-.012) | (np.abs(V[:, 2]-(z0+.13)) < .001); c[V[:, 2] > z1-.02] = hx(trim); p.put(mat, V, F, c); V, F = lathe([(r*.925, z0+.105), (r*.945, z0+.115), (r*.952, z0+.155), (r*.935, z0+.165)], 104, flute, .022); return p.put(mat, V, F, hx(trim))
def puff(p, a, b, c, seed=0, s=1, h=.0245, sugar=.5, big=1):
    """a risen, cracked crust: a = high colour, b = mid, c = deep cracks"""
    pr = [(ell((0, 0, .06), (.40, .40, .20)), a), (ell((.05, .02, .17), (.31, .30, .17)), a), (ell((-.10, .06, .19), (.22, .22, .13)), a), (ell((.12, -.08, .22), (.17, .18, .11)), a), (cone((0, 0, -.12), (0, 0, .06), .30, .33), a)]
    def cv(G, d): n = n3(G, 5.2, seed, 3); m = n3(G, 14, seed+2, 3); cr = np.abs(n3(G, 3.6, seed+5, 3)-.5); return d+.050*(n-.5)*-1+.020*(m-.5)-.0+.055*np.exp(-(cr/.028)**2)*np.clip((G[..., 2]+.02)/.1, 0, 1)
    V, F, _ = mesh(pr, h, .05, cv); n = n3(V, 5.2, seed, 3); cr = np.abs(n3(V, 3.6, seed+5, 3)-.5); fi = n3(V, 26, seed+9, 3); z = np.clip((V[:, 2]+.05)/.35, 0, 1)[:, None]; A, B, C_ = hx(a), hx(b), hx(c); t = np.clip((n-.32)/.36, 0, 1)[:, None]; col = B+(A-B)*(1-t); col = col*(.72+.45*fi[:, None])*(.62+.42*z); col = col+(C_-col)*np.exp(-(cr/.034)**2)[:, None]*.92
    if sugar: k = np.clip((fi-.50)*7, 0, 1)[:, None]*np.clip((V[:, 2:3]-.16)/.12, 0, 1)*sugar; col = col+(np.array([.92, .89, .84])-col)*k
    return p.put('crust', V, F, col)
def cheese(): p = Prop(); collar(p, '#f3ead6', '#c23a2c'); return puff(p, '#e79a35', '#c06a1c', '#f6d489', 1)
def choc(): p = Prop(); collar(p, '#d98a52', '#7a3a1c'); return puff(p, '#6e3a1e', '#43200f', '#1c0c06', 2, sugar=.75)
def rasp(): p = Prop(); collar(p, '#f7e6e2', '#a81f3e'); return puff(p, '#e0607a', '#b8324f', '#7c1030', 3, sugar=.7)
def mint(): p = Prop(); collar(p, '#eef2e0', '#2f7a55'); return puff(p, '#9cc26a', '#6f9a45', '#e8e6a8', 4, sugar=.5)
def gold(): p = Prop(); collar(p, '#e2ad3a', '#8a5c14', mat='metal'); puff(p, '#ffcf5a', '#e29a1e', '#fff0b0', 5, sugar=0); V, F, C, M = p.L[-1]; p.L[-1] = (V, F, C, np.full(len(V), PM.index('metal'))); return p
def burnt():
    p = Prop(); collar(p, '#2a2522', '#0c0a09'); r = np.random.default_rng(3); pr = [(ell((0, 0, .07), (.38, .38, .20)), '#0d0b0a'), (cone((0, 0, -.12), (0, 0, .06), .30, .33), '#0d0b0a')]
    for i in range(11): a = i*2*np.pi/11+r.random()*.4; e = r.uniform(.15, 1.25); d = np.array([np.cos(a)*np.cos(e), np.sin(a)*np.cos(e), np.sin(e)]); pr.append((cone(np.array([0, 0, .08])+d*.24, np.array([0, 0, .08])+d*r.uniform(.44, .58), .10, .012), '#0d0b0a'))
    cv = lambda G, d: d+.035*(n3(G, 9, 7, 3)-.5)+.05*np.exp(-(np.abs(n3(G, 4.2, 8, 2)-.5)/.022)**2); V, F, C = mesh(pr, .025, .02, cv); cr = np.exp(-(np.abs(n3(V, 4.2, 8, 2)-.5)/.030)**2); q = cr > .55; col = np.where(q[:, None], np.array([1., .16, .02])*cr[:, None], hx('#15110f')*(.6+n3(V, 20, 1, 2))[:, None]); p.L.append((V, wind(V, F), col, np.where(q, PM.index('ember'), PM.index('crust')))); return p
def pot():
    p = Prop(); V, F = lathe([(0, -.30), (.30, -.30), (.36, -.25), (.38, -.10), (.38, .16), (.42, .20), (.42, .225), (.385, .225), (.355, .17), (.355, -.10), (.33, -.23), (0, -.25)], 80); c = np.tile(hx('#c4693a'), (len(V), 1)); c[np.hypot(V[:, 0], V[:, 1]) < .357] = hx('#d9cdb8'); c *= (.8+.4*n3(V, 3, 2, 3))[:, None]; p.put('metal', V, F, c); V, F = lathe([(0, .13), (.355, .13)], 60); p.put('glaze', V, F, hx('#c23a1c'))
    for s in (-1, 1): p.put('metal', *mesh([(cone((s*.38, 0, .10), (s*.52, 0, .13), .028, .028), '#c9983c'), (cone((s*.52, 0, .13), (s*.52, 0, -.02), .028, .028), '#c9983c'), (cone((s*.52, 0, -.02), (s*.38, 0, -.04), .028, .028), '#c9983c')], .015, .015))
    return p
def egg(): p = Prop(); V, F, C = mesh([(ell((0, 0, 0), (.27, .27, .34)), '#e9c9a4')], .018, .01, lambda G, d: d+.0*G[..., 0]+.10*np.clip(G[..., 2], 0, 1)*np.hypot(G[..., 0], G[..., 1])); C = C*(1-.35*(n3(V, 30, 3, 2) > .66)[:, None])*(.92+.12*n3(V, 4, 1, 2))[:, None]; return p.put('ceram', V, F, C)
def sugar():
    p = Prop(); b = .165; f = lambda P: (np.linalg.norm(np.maximum(np.abs(P)-(b-.03), 0), axis=-1)-.03+np.minimum((np.abs(P)-(b-.03)).max(-1), 0)); V, F, C = mesh([((f, np.full(3, -b-.03), np.full(3, b+.03)), '#fbf7ef')], .016, .01, lambda G, d: d+.016*(n3(G, 30, 4, 2)-.5)); return p.put('crust', V, F, C*(.9+.16*n3(V, 40, 3, 2))[:, None])
def tart():
    p = Prop(); V, F = lathe([(0, -.13), (.30, -.13), (.34, -.09), (.41, .05), (.42, .08), (.40, .10), (.37, .07), (0, .06)], 120, 22, .030, lambda z: np.clip((z+.12)/.1, 0, 1)*np.clip((.2-z)/.1, 0, 1)); p.put('crust', V, F, hx('#cf8f45')*(.7+.55*n3(V, 9, 2, 3))[:, None]); V, F = lathe([(.372, .078), (.36, .092), (.2, .105), (0, .108)], 60); p.put('glaze', V, F, hx('#f5c51e')); V, F, C = mesh([(ell((.0, .0, .12), (.12, .12, .05)), '#fff8ea'), (ell((.0, .0, .17), (.08, .08, .05)), '#fff8ea'), (ell((.01, 0, .22), (.04, .04, .05)), '#fff8ea')], .015, .012); p.put('paper', V, F, C)
    for a in np.arange(5)*2*np.pi/5: V, F, C = mesh([(ell((np.cos(a)*.26, np.sin(a)*.26, .13), (.055, .055, .048)), '#b3122e')], .015, .01); p.put('glaze', V, F, C)
    return p
BP = [(0, .24), (.05, .245), (.09, .22), (.12, .15), (.15, .02), (.20, -.12), (.27, -.22), (.33, -.27), (.34, -.30), (.32, -.31), (.27, -.27), (.18, -.14), (.12, .02), (0, .14)]
def bell():
    p = Prop(); V, F = lathe(BP, 72); V[:, :2] *= 1.15; p.put('metal', V, F, hx('#e0a53c')); p.put('metal', *mesh([(torus((0, 0, .31), .055, .020, 1, np.pi/2), '#e0a53c')], .013, .004)); p.put('metal', *mesh([(ell((0, 0, -.32), (.075, .075, .075)), '#8a5a1c')], .015, .004)); V, F, C = mesh([(torus((0, 0, .20), .11, .032, .8), '#c23a2c'), (cone((.05, .10, .19), (.16, .14, .02), .03, .045, (1, .4)), '#c23a2c'), (cone((-.03, .11, .19), (-.12, .15, .04), .03, .045, (1, .4)), '#c23a2c')], .014, .01); return p.put('paper', V, F, C)
def swing(): p = Prop(); V, F = lathe([(r*2.55, z*2.6) for r, z in BP], 96); p.put('metal', V, F, hx('#b8812f')*(.7+.5*n3(V, 2.2, 3, 3))[:, None]); p.put('metal', *mesh([(torus((0, 0, .80), .14, .05, 1, np.pi/2), '#8a5a1c')], .026, .01)); p.put('metal', *mesh([(ell((0, 0, -.80), (.17, .17, .17)), '#5a3a14')], .03, .004)); return p
def hat():
    import cast; t = cast.Toy(1); cast.toque(t, 0, r=.26, h=.42); p = Prop()
    for V, F, C in t.p['hat']['cloth']: p.put('paper', V-np.array([0, -.02+.03, 1.0+.24]), F, C)
    return p
def grand(): p = Prop(); collar(p, '#f3ead6', '#b8862a'); puff(p, '#eda03a', '#c4701e', '#ffe2a0', 8, h=.0165, sugar=.6); p.L = [(V*2.6, F, C, M) for V, F, C, M in p.L]; [p.put('glaze', *mesh([(ell((np.cos(a)*.42, np.sin(a)*.42, .92-.1*(i % 2)), (.10, .10, .095)), '#b3122e')], .024, .01)) for i, a in enumerate(np.arange(6)*np.pi/3+.3)]; return p
def dish(): # the life stack: fluted porcelain, open at the top
    p = Prop(); r = .60; V, F = lathe([(0, 0), (r*.86, 0), (r*.90, .015), (r*.93, .10), (r*.97, .30), (r*.985, .345), (r*1.02, .355), (r*1.03, .385), (r*1.0, .40), (r*.94, .395), (r*.915, .33), (r*.87, .07), (0, .055)], 240, 40, .030, lambda z: np.clip((z-.02)/.03, 0, 1)*np.clip((.352-z)/.02, 0, 1)); q = (np.hypot(V[:, 0], V[:, 1]) < r*.945) & (V[:, 2] > .04); c = np.ones((len(V), 3))*np.where(q, .62, 1.)[:, None]; return p.put('ceram', V, F, c)
def hand(L=1.0, w=.17):  # a clock hand to roll down, along +x
    p = Prop(); b = [(cone((0, 0, 0), (.80*L, 0, 0), w*1.0, w*.55, (1, .55)), '#2c2d33'), (ell((.80*L, 0, 0), (.09, w*.7, w*1.35)), '#c9983c'), (cone((.84*L, 0, 0), (L, 0, 0), w*.5, w*.22, (1, .55)), '#2c2d33'), (cone((0, 0, 0), (-.16*L, 0, 0), w, w*1.25, (1, .55)), '#2c2d33')]; return p.put('metal', *mesh(b, .035, .02))
def hub(): p = Prop(); V, F = lathe([(0, .16), (.10, .15), (.13, .10), (.28, .08), (.30, .02), (.30, -.10)], 60); V = V[:, [0, 2, 1]]; return p.put('metal', V, F[:, ::-1], hx('#c9983c'))
ALL = dict(cheese=cheese, choc=choc, rasp=rasp, mint=mint, gold=gold, burnt=burnt, pot=pot, egg=egg, sugar=sugar, tart=tart, bell=bell, hat=hat, grand=grand, dish=dish, swing=swing, handL=lambda: hand(4.7), hub=hub)
if __name__ == '__main__':
    import json; blob = bytearray(); J = {}
    for k, fn in ALL.items():
        V, F, C, M = fn().flat(); s = 12000 if np.abs(V).max() < 2.6 else 6000; T = V[:, [0, 2, 1]]; N = normals(T, F); o = len(blob); q = np.round(T*s).astype('<i2').tobytes(); blob += q+b'\0'*(-len(q) % 4); blob += np.concatenate([np.round(N*127), M[:, None]], 1).astype(np.int8).tobytes(); blob += np.concatenate([np.round(np.clip(to_srgb(C), 0, 1)*255), np.full((len(V), 1), 255)], 1).astype(np.uint8).tobytes(); w = F.astype('<u4').tobytes(); blob += w; J[k] = dict(o=o, nv=len(V), nf=len(F), s=s); print(k, len(F))
    open('../game/public/models/props.bin', 'wb').write(blob); json.dump(J, open('../game/src/data/props.json', 'w'), separators=(',', ':')); print(len(blob)/1e6)
