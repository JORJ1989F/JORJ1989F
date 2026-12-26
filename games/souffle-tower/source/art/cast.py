# The kitchen's plush cast, in parts that turn at their seams. x right, y towards you, z up. Produced by Jack Orville Rose Jr
from sculpt import *
PARTS = ['body', 'head', 'armL', 'armR', 'legL', 'legR', 'tail', 'browL', 'browR', 'jaw', 'hat', 'lid']; MATS = ['fur', 'felt', 'gloss', 'metal', 'cloth', 'scarf', 'ivory']
DK = '#17120f'; HD = np.array([0, .03, 1.0])
class Toy:
    def __init__(s, hq=1): s.p = {}; s.piv = {}; s.hq = hq
    def add(s, part, mat, prims, h=.019, k=.022, carve=None, at=None):
        h = h/1.45 if s.hq > 1 else h*1.24 if h > .0155 else h*1.08
        V, F, C = mesh(prims, h, k, carve); fs = [p[0][0] for p in prims]
        if at is not None: V = V+np.array(at)
        s.p.setdefault(part, {}).setdefault(mat, []).append((V, F, C))
    def pivot(s, part, c): s.piv[part] = tuple(float(x) for x in c)
S2 = (-1, 1)
def eyes(t, x, y, z, r=(.046, .032, .053), col=DK, shine=True):
    t.add('head', 'gloss', [(ell((s*x, y, z), r), col) for s in S2], .010, .004, at=HD)
    if shine: t.add('head', 'ivory', [(ell((s*x-.014, y+r[1]*.80, z+r[2]*.40), (.0125, .010, .0135)), '#ffffff') for s in S2], .006, .002, at=HD)
def lids(t, x, y, z, r, col): t.add('lid', 'felt', [(ell((s*x, y+.004, z), (r[0]+.010, r[1]+.010, r[2]+.008)), col) for s in S2], .012, .004, at=HD); t.pivot('lid', HD+np.array([0, y-.03, z]))
def brows(t, x, y, z, col, w=.062, th=.018, tilt=.0):
    for s, p in ((-1, 'browL'), (1, 'browR')): t.add(p, 'felt', [(cone((s*(x-w), y+.012, z-tilt), (s*(x+w), y-.012, z+tilt), th, th*.8), col)], .010, .004, at=HD); t.pivot(p, HD+np.array([s*x, y, z]))
def jaw(t, y, z, w, col='#6e1420', tongue='#d8606c'): t.add('jaw', 'felt', [(ell((0, y-.012, z), (w, .030, w*.62)), col), (ell((0, y+.004, z-w*.28), (w*.62, .026, w*.30)), tongue)], .011, .004, at=HD); t.pivot('jaw', HD+np.array([0, y-.02, z+w*.4]))
def body(t, coat, limb, paw, scarf, big=1.0, belly=None, apron=None, buttons=2, legs=None, arm=1.0, sleeve=True, foot=None, tall=1.0):
    legs = legs or limb; foot = foot or paw; P = [(ell((0, 0, .47), (.232*big, .200*big, .235)), coat), (ell((0, -.005, .64), (.200*big, .168*big, .15)), coat)]
    hem = lambda G, d: seam(0, 0, .006, .010, lambda G: (G[..., 1] < 0))(G, d)+.012*np.exp(-((G[..., 2]-.30)/.008)**2)+.004*np.sin(np.arctan2(G[..., 0], G[..., 1])*11+G[..., 2]*5)*np.clip((.50-G[..., 2])/.2, 0, 1)
    t.add('body', 'cloth', P, .019, .03, hem); t.add('body', 'fur', [(ell((0, 0, .335), (.225*big, .195*big, .11)), legs)], .020, .02)
    if apron: t.add('body', 'cloth', [(ell((0, .035*big, .46), (.200*big, .185*big, .215)), apron), (cone((-.10*big, .165*big, .66), (.10*big, .165*big, .66), .03, .03, (1, .6)), apron)], .018, .012)
    if buttons == 2: t.add('body', 'metal', [(ell((s*.065*big, .196*big+.004-(.60-z)**2*.0, z), (.019, .012, .019)), '#c0913a') for s in S2 for z in (.60, .51, .42)], .009, .003)
    elif buttons == 1: t.add('body', 'gloss', [(ell((0, .200*big, z), (.018, .012, .018)), '#5a3a26') for z in (.58, .47)], .009, .003)
    R = .168*big; t.add('body', 'scarf', [(torus((0, .005, .765), R*.93, .050, .85, .12), scarf), (torus((0, .02, .735), R, .042, .8, -.10), scarf), (ell((0, R+.045, .715), (.046, .036, .040)), scarf), (cone((-.02, R+.05, .70), (-.085, R+.060, .585), .026, .046, (1, .45)), scarf), (cone((.02, R+.05, .70), (.075, R+.062, .60), .026, .044, (1, .45)), scarf)], .017, .008)
    for s, a, l in ((-1, 'armL', 'legL'), (1, 'armR', 'legR')):   # arms hang; the seam is at the shoulder
        o = np.array([s*.185*big, .0, .675]); e = o+np.array([s*.075, .035, -.17*arm]); w = o+np.array([s*.085, .075, -.315*arm]); C = [(cone(o, e, .083, .078), coat if sleeve else limb), (cone(e, o+(w-o)*.86, .078, .080), coat if sleeve else limb)]
        t.add(a, 'cloth' if sleeve else 'fur', C, .018, .02); sleeve and t.add(a, 'cloth', [(torus((0, 0, 0), .062, .020, 1, .0), coat)], .014, .006, at=o+(w-o)*.80); t.add(a, 'fur', [(ell(w+np.array([0, .01, -.035]), (.078, .078, .080)), paw), (ell(w+np.array([-s*.058, .040, -.010]), (.030, .032, .036)), paw)], .016, .014); t.pivot(a, o)
        c = np.array([s*.118*big, .0, .27]); t.add(l, 'fur', [(cone(c, c+np.array([0, .01, -.16]), .098, .088), legs), (ell((c[0], .055, .068), (.092, .140, .070)), foot)], .019, .02); t.add(l, 'felt', [(ell((c[0], .180, .072), (.048, .022, .038)), '#d9a58f')], .012, .004); t.pivot(l, c)
    t.pivot('body', (0, 0, .30)); t.pivot('head', (0, 0, .79)); t.pivot('tail', (0, -.17*big, .36)); t.pivot('hat', (0, 0, 1.2)); return t
def toque(t, z=.20, tilt=.0, r=.175, h=.30, col='#f4efe4', part='hat'):
    o = HD+np.array([0, -.02, z]); P = [(cone((0, 0, 0), (0, 0, .15), r*.98, r*1.0), col)]; puff = [(ell((0, 0, h), (r*1.22, r*1.20, .125)), col)]+[(ell((np.cos(a)*r*.80, np.sin(a)*r*.80, h-.02+.02*np.sin(a*3)), (r*.52, r*.52, .125)), col) for a in np.arange(7)*2*np.pi/7+.3]
    band = lambda G, d: d+.005*np.cos(np.arctan2(G[..., 0], G[..., 1])*20)*np.clip((.17-G[..., 2])/.05, 0, 1)
    V = [(P, .016, .008, band), (puff, .019, .020, None)]
    for pr, hh, kk, cv in V: t.add(part, 'cloth', pr, hh, kk, cv, at=o)
    t.add(part, 'cloth', [(torus((0, 0, .155), r*.99, .014, 1), '#ddd5c4')], .013, .004, at=o); t.pivot('hat', o)
def remy(hq=1):
    R, C, D = '#b4501e', '#f3e4cc', '#2a1712'; t = body(Toy(hq), '#ece3d0', D, D, '#f4f4f4', 1.0, buttons=1, legs=D); P = [(ell((0, 0, 0), (.300, .255, .240)), R), (ell((0, .01, .09), (.215, .20, .165)), R)]
    for s in S2:
        P += [(ell((s*.215, .055, -.075), (.115, .115, .100), roty(s*.5)), C), (ell((s*.105, .165, .125), (.058, .055, .034), roty(-s*.35)), C), (cone((s*.115, .19, -.01), (s*.215, .10, -.15), .036, .030), R), (ell((s*.215, -.03, .215), (.092, .055, .098), roty(s*.4)), R), (ell((s*.215, -.005, .215), (.060, .046, .068), roty(s*.4)), C)]
    P += [(ell((0, .165, -.075), (.115, .115, .080)), C)]
    t.add('head', 'fur', P, .018, .018, seam(0, 0, where=lambda G: (G[..., 1] < .14)), at=HD); t.add('head', 'gloss', [(ell((0, .280, -.045), (.040, .026, .028)), DK)], .010, .004, at=HD); eyes(t, .118, .222, .022, (.050, .034, .058)); lids(t, .118, .222, .022, (.050, .034, .058), R); brows(t, .118, .232, .118, '#4a2010', .040, .013, .006); jaw(t, .262, -.112, .042)
    pts = [(0, -.10, .36), (.05, -.24, .30), (.14, -.34, .34), (.24, -.36, .46), (.31, -.33, .60), (.33, -.29, .72)]; rr = [.06, .095, .120, .125, .112, .055]; T = []
    for i in range(5):
        for j in range(2): a, b = (j/2, (j+1)/2); p, q = np.array(pts[i]), np.array(pts[i+1]); T.append((cone(p+(q-p)*a, p+(q-p)*b, rr[i]+(rr[i+1]-rr[i])*a, rr[i]+(rr[i+1]-rr[i])*b), D if i == 4 and j else ('#d98a4a' if j else R)))
    t.add('tail', 'fur', T, .020, .012); toque(t, .19, r=.165); return t
def valdo(hq=1):
    B, L, H = '#4a2a1c', '#c99c7c', '#2a1610'; t = body(Toy(hq), '#efe9dc', B, H, '#b3261e', 1.34, buttons=2, legs='#33363d', foot='#1c1512', arm=1.12); P = [(ell((0, 0, .02), (.310, .270, .250)), B), (ell((0, .11, -.10), (.225, .190, .150)), B), (ell((0, .225, -.115), (.205, .125, .120)), L), (ell((0, .03, .235), (.130, .110, .075)), H), (ell((.03, .13, .205), (.085, .070, .060)), H)]
    for s in S2: P += [(ell((s*.355, -.02, .055), (.120, .040, .062), roty(-s*.25)), B), (ell((s*.350, .012, .052), (.080, .024, .038), roty(-s*.25)), L)]
    t.add('head', 'fur', P, .019, .020, seam(0, 0, where=lambda G: (G[..., 1] < .10)), at=HD)
    t.add('head', 'felt', [(ell((s*.082, .338, -.085), (.030, .018, .024)), '#5a2f22') for s in S2], .010, .004, at=HD); t.add('head', 'metal', [(torus((0, .340, -.150), .052, .0125, 1, 1.35), '#c9983c')], .009, .003, at=HD)
    hn = []
    for s in S2:
        q = [np.array(p) for p in ((s*.22, .0, .17), (s*.36, .01, .20), (s*.455, .02, .29), (s*.475, .03, .41))]; rr = [.066, .058, .040, .014]
        for i in range(3): hn.append((cone(q[i], q[i+1], rr[i], rr[i+1]), '#e9dcc0' if i < 2 else '#7a5c40'))
    t.add('head', 'ivory', hn, .015, .010, at=HD); eyes(t, .135, .232, .055, (.040, .030, .046)); lids(t, .135, .232, .055, (.040, .030, .046), B); brows(t, .135, .268, .135, '#120b08', .082, .029, -.012); jaw(t, .322, -.205, .078); t.pivot('jaw', HD+np.array([0, .28, -.17]))
    t.add('tail', 'fur', [(cone((0, -.24, .40), (.10, -.36, .28), .030, .024), B), (ell((.13, -.39, .22), (.05, .05, .075)), H)], .018, .012); toque(t, .235, r=.185, h=.36); return t
def odile(hq=1):
    W, O, G = '#f1eee6', '#e98324', '#c9c6bd'; t = body(Toy(hq), W, W, W, '#2f5fa8', 1.08, apron='#3d6ea5', buttons=0, legs=O, foot=O, sleeve=False, arm=1.05); P = [(ell((0, .0, .13), (.200, .195, .185)), W), (cone((0, -.02, -.20), (0, -.01, .08), .120, .130), W), (ell((.0, -.03, .31), (.050, .05, .055)), W)]
    t.add('head', 'fur', P, .018, .03, at=HD); t.add('head', 'felt', [(cone((0, .13, .105), (0, .335, .085), .085, .048, (2, .62)), O), (ell((0, .13, .15), (.055, .07, .05)), O)], .013, .016, at=HD); t.add('jaw', 'felt', [(cone((0, .12, .060), (0, .305, .050), .070, .040, (2, .42)), '#d06d18'), (cone((0, .14, .072), (0, .27, .066), .046, .026, (2, .4)), '#8e2430')], .012, .006, at=HD); t.pivot('jaw', HD+np.array([0, .13, .07]))
    eyes(t, .118, .135, .185, (.036, .028, .042)); lids(t, .118, .135, .185, (.036, .028, .042), W); brows(t, .115, .165, .245, '#5a5a62', .044, .013, .006); t.add('hat', 'cloth', [(ell((0, -.045, .20), (.222, .200, .160)), '#3d6ea5'), (ell((.0, -.235, .10), (.06, .05, .045)), '#3d6ea5')], .018, .016, lambda G, d: np.maximum(d, .0+(G[..., 1]-.075)*.85-(G[..., 2]-.20)*.55), at=HD); t.pivot('hat', HD+np.array([0, 0, .2]))
    t.add('tail', 'fur', [(cone((0, -.16, .40), (s*.09, -.34, .50), .10, .035), W if s else G) for s in (-1, 0, 1)], .020, .02); return t
def bunny(hq=1):
    A, C = '#c89b6a', '#f5ead6'; t = body(Toy(hq), '#ece3d0', A, C, '#f4f4f4', 1.0, buttons=1, legs=A, foot=C); P = [(ell((0, 0, 0), (.275, .250, .235)), A), (ell((0, .15, -.075), (.135, .110, .090)), C)]
    for s in S2: P += [(ell((s*.17, .10, -.09), (.095, .10, .085)), A), (cone((s*.105, -.03, .18), (s*.150, -.05, .40), .066, .078, (1, .5)), A), (cone((s*.150, -.05, .40), (s*.205 if s < 0 else s*.29, -.02, .56 if s < 0 else .50), .078, .040, (1, .5)), A), (cone((s*.108, .004, .20), (s*.150, -.014, .42), .036, .044, (1, .4)), '#e9b7a4')]
    t.add('head', 'fur', P, .018, .018, seam(0, 0, where=lambda G: (G[..., 1] < .14)), at=HD); t.add('head', 'felt', [(ell((0, .262, -.045), (.028, .018, .020)), '#d4707a')], .009, .004, at=HD); t.add('head', 'ivory', [(ell((s*.014, .252, -.125), (.014, .010, .022)), '#fffaf0') for s in S2], .007, .002, at=HD); eyes(t, .118, .212, .025, (.046, .032, .056)); lids(t, .118, .212, .025, (.046, .032, .056), A); brows(t, .118, .222, .115, '#7a5530', .036, .011, .006); jaw(t, .238, -.125, .036); t.add('tail', 'fur', [(ell((0, -.24, .36), (.085, .08, .085)), C)], .018, .01); toque(t, .19, r=.16); return t
def pig(hq=1):
    P1, P2 = '#e8a19c', '#d77f80'; t = body(Toy(hq), '#ece3d0', P1, P1, '#f4f4f4', 1.12, buttons=1, legs=P1, foot='#8a4a48'); P = [(ell((0, 0, 0), (.300, .260, .240)), P1), (ell((0, .10, -.10), (.19, .14, .11)), P1)]
    for s in S2: P += [(cone((s*.17, .02, .17), (s*.265, .085, .265), .085, .030, (1, .5)), P1), (cone((s*.175, .055, .18), (s*.255, .115, .245), .05, .016, (1, .4)), P2)]
    t.add('head', 'fur', P, .018, .018, seam(0, 0, where=lambda G: (G[..., 1] < .14)), at=HD); t.add('head', 'felt', [(ell((0, .262, -.055), (.090, .045, .066)), P2)], .013, .01, lambda G, d: np.maximum(d, -np.minimum(*[np.sqrt(((G-np.array([s*.032, .305, -.052]))**2/np.array([1, 1, 2.2])).sum(-1))-.014 for s in S2])), at=HD); eyes(t, .128, .215, .045, (.042, .030, .048)); lids(t, .128, .215, .045, (.042, .030, .048), P1); brows(t, .128, .225, .128, '#8a4a48', .040, .012, .006); jaw(t, .232, -.150, .048); tw = [(np.cos(a)*.035, -.25-.012*a, .38+np.sin(a)*.035) for a in np.linspace(0, 9, 12)]; t.add('tail', 'felt', [(cone(tw[i], tw[i+1], .016, .015), P2) for i in range(11)], .011, .006); toque(t, .19, r=.165); return t
def frog(hq=1):
    G1, G2 = '#5f8f3a', '#cfdc98'; t = body(Toy(hq), '#ece3d0', G1, G1, '#f4f4f4', 1.0, buttons=1, legs=G1); P = [(ell((0, 0, -.02), (.315, .250, .200)), G1), (ell((0, .06, -.115), (.255, .180, .105)), G2)]
    for s in S2: P += [(ell((s*.165, .06, .170), (.100, .095, .095)), G1)]
    t.add('head', 'fur', P, .018, .018, seam(0, 0, where=lambda G: (G[..., 1] < .14)), at=HD); eyes(t, .165, .135, .180, (.056, .034, .060)); lids(t, .165, .135, .180, (.056, .034, .060), G1); brows(t, .165, .130, .272, '#33521d', .038, .012, .004); jaw(t, .232, -.080, .070); t.add('head', 'felt', [(cone((s*.0, .243, -.055), (s*.12, .222, -.047), .008, .008), '#33521d') for s in S2]+[(cone((s*.12, .222, -.047), (s*.20, .165, -.020), .008, .007), '#33521d') for s in S2]+[(ell((s*.035, .245, .02), (.009, .007, .008)), '#33521d') for s in S2], .007, .003, at=HD); t.add('tail', 'fur', [(ell((0, -.18, .34), (.04, .03, .04)), G1)], .02, .01); toque(t, .22, r=.15); return t
def pigeon(hq=1):
    t = Toy(hq); A, B, W = '#8a92a3', '#4d5a72', '#d9dbe0'; t.add('body', 'fur', [(ell((0, 0, .32), (.20, .24, .19)), A), (ell((0, .10, .40), (.13, .12, .15)), '#4f7a78'), (cone((0, -.18, .32), (0, -.46, .30), .11, .07, (2, .4)), B)], .017, .03); t.add('head', 'fur', [(ell((0, .17, .60), (.120, .120, .115)), A)], .015, .02); t.add('head', 'felt', [(cone((0, .28, .585), (0, .355, .565), .028, .010), '#e0a24a'), (ell((0, .285, .612), (.026, .02, .016)), W)], .009, .006); t.add('head', 'gloss', [(ell((s*.085, .235, .620), (.026, .022, .028)), '#1a1010') for s in S2], .008, .003); t.add('head', 'ivory', [(ell((s*.085-.006, .256, .630), (.007, .006, .008)), '#ffffff') for s in S2], .005, .002)
    for s, a in ((-1, 'armL'), (1, 'armR')): t.add(a, 'fur', [(cone((s*.17, .02, .40), (s*.44, -.04, .40), .105, .085, (2, .30)), A), (cone((s*.44, -.04, .40), (s*.66, -.14, .40), .085, .035, (2, .30)), B)], .016, .015); t.pivot(a, (s*.15, .0, .40))
    t.add('body', 'scarf', [(torus((0, .125, .50), .115, .026, .8, .5), '#c23a34')], .012, .006); t.add('body', 'cloth', [(ell((0, .245, .30), (.075, .035, .06)), '#a5764a')], .012, .006); t.add('legL', 'felt', [(cone((-.06, .02, .15), (-.06, .05, .03), .014, .014), '#c96a5a')], .010, .004); t.add('legR', 'felt', [(cone((.06, .02, .15), (.06, .05, .03), .014, .014), '#c96a5a')], .010, .004); t.pivot('legL', (-.06, .02, .16)); t.pivot('legR', (.06, .02, .16)); t.pivot('body', (0, 0, .3)); t.pivot('head', (0, .12, .5)); return t
def guest(hq, fur, face, ear, coat, scarf, nose=DK, kind='bear'):
    t = body(Toy(hq), coat, fur, fur, scarf, 1.04, buttons=1); P = [(ell((0, 0, 0), (.285, .250, .240)), fur)]
    if kind == 'lamb': P = [(ell((0, .07, -.02), (.205, .205, .195)), face)]+[(ell(v*np.array([.215, .17, .20])+np.array([0, -.05, .06]), (.088,)*3), fur) for v in [np.array([np.cos(a)*np.sqrt(1-z*z), np.sin(a)*np.sqrt(1-z*z), z]) for z in np.linspace(-.5, .95, 6) for a in np.linspace(0, 6.28, 9)[:-1]+z*2] if v[1] < .45 or v[2] > .75]
    else: P += [(ell((0, .165, -.075), (.130, .115, .095)), face)]
    for s in S2:
        if ear == 'round': P += [(ell((s*.205, -.02, .195), (.090, .05, .090)), fur), (ell((s*.205, .010, .195), (.056, .036, .056)), face)]
        elif ear == 'big': P += [(ell((s*.300, -.02, .120), (.135, .055, .135)), fur), (ell((s*.300, .018, .120), (.090, .036, .090)), face)]
        elif ear == 'cat': P += [(cone((s*.155, -.02, .165), (s*.205, -.03, .325), .085, .016, (1, .5)), fur), (cone((s*.158, .012, .17), (s*.200, .0, .285), .050, .012, (1, .4)), face)]
        elif ear == 'side': P += [(cone((s*.20, .0, .06), (s*.36, .03, -.01), .055, .040, (1, .6)), face)]
        elif ear == 'flop': P += [(cone((s*.21, .02, .14), (s*.325, .05, -.13), .075, .085, (0, .55)), nose if nose != DK else '#6b4a33')]
    if kind == 'duck': t.add('head', 'felt', [(cone((0, .20, -.05), (0, .36, -.065), .085, .070, (2, .45)), '#ea8f2c')], .013, .01, at=HD); P = [(ell((0, 0, 0), (.260, .245, .245)), fur), (cone((0, -.02, .20), (0, -.09, .33), .045, .015), fur)]
    else: t.add('head', 'gloss', [(ell((0, .272, -.045), (.060 if kind == 'koala' else .040, .030, .055 if kind == 'koala' else .028)), DK)], .010, .004, at=HD)
    t.add('head', 'fur', P, .019, .018, at=HD); eyes(t, .115, .212, .03, (.042, .030, .048)); lids(t, .115, .212, .03, (.042, .030, .048), fur if kind != 'lamb' else face); jaw(t, .245 if kind != 'duck' else .30, -.130, .042); t.add('tail', 'fur', [(ell((0, -.2, .36), (.06, .06, .06)), fur)], .02, .01); return t
CAST = dict(remy=remy, valdo=valdo, odile=odile, bunny=bunny, pig=pig, frog=frog, pigeon=pigeon,
    g_bear=lambda q=1: guest(q, '#7a5233', '#d9b98c', 'round', '#8c3b30', '#e8bf32'), g_cat=lambda q=1: guest(q, '#6f737c', '#dcdde0', 'cat', '#33597a', '#e2552d'), g_lamb=lambda q=1: guest(q, '#f0e9da', '#3a302c', 'side', '#6d7f4a', '#c23a34', kind='lamb'), g_koala=lambda q=1: guest(q, '#9aa0a6', '#d8dade', 'big', '#a8743a', '#2f9488', kind='koala'), g_duck=lambda q=1: guest(q, '#f0cf5a', '#f0cf5a', 'none', '#4d7f8c', '#d9628a', kind='duck'), g_dog=lambda q=1: guest(q, '#e6d3b0', '#f6ecd8', 'flop', '#5a4a78', '#6fae62'))
def flat(t, part):
    """one part as arrays: V, F, C(linear), material index, fur length"""
    out = []; off = 0
    for m, L in t.p.get(part, {}).items():
        for V, F, C in L: out.append((V, wind(V, F)+off, C, np.full(len(V), MATS.index(m)))); off += len(V)
    return tuple(np.concatenate([o[i] for o in out]) for i in range(4)) if out else None
def wind(V, F):
    """faces turned so they look outward once y and z are swapped for the game"""
    T = V[:, [0, 2, 1]]-V[:, [0, 2, 1]].mean(0); v = np.einsum('ij,ij->i', T[F[:, 0]], np.cross(T[F[:, 1]], T[F[:, 2]])).sum(); return F if v > 0 else F[:, ::-1]
def gnorm(V, F): return normals(V, F)
def normals(V, F): n = np.zeros_like(V); f = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); [np.add.at(n, F[:, i], f) for i in range(3)]; return n/(np.linalg.norm(n, axis=1, keepdims=True)+1e-12)
def furlen(t, V, M):
    E = [v[0] for p in ('head',) for m in ('gloss', 'felt') for v in t.p.get(p, {}).get(m, [])]; d = np.full(len(V), 9.)
    if E: from scipy.spatial import cKDTree; d = cKDTree(np.concatenate(E)).query(V)[0]
    return np.clip(.28+(d-.012)*7, .28, 1)*np.array([1, .14, 0, 0, .10, .16, 0])[M]
def to_srgb(c): return np.where(c <= .0031308, c*12.92, 1.055*np.power(np.maximum(c, 1e-9), 1/2.4)-.055)
if __name__ == '__main__':
    import json, sys; blob = bytearray(); J = {}
    for name, fn in CAST.items():
        t = fn(1); E = {}; tot = 0
        for part in PARTS:
            r = flat(t, part)
            if r is None: continue
            V, F, C, M = r; L = furlen(t, V, M); T = V[:, [0, 2, 1]]; F2 = F; N = normals(T, F2); o = len(blob); q = np.clip(np.round(T*12000), -32767, 32767).astype('<i2').tobytes(); blob += q+b'\0'*(-len(q) % 4); n4 = np.concatenate([np.round(N*127), M[:, None]], 1).astype(np.int8); blob += n4.tobytes(); blob += np.concatenate([np.round(np.clip(to_srgb(C), 0, 1)*255), np.round(L*255)[:, None]], 1).astype(np.uint8).tobytes(); w = F2.astype('<u2' if len(V) < 65536 else '<u4').tobytes(); blob += w+b'\0'*(-len(w) % 4); p = t.piv.get(part, (0, 0, 0)); E[part] = dict(o=o, nv=len(V), nf=len(F), p=[p[0], p[2], p[1]]); tot += len(F)
        J[name] = E; print(name, tot, flush=True)
    open('../game/public/models/cast.bin', 'wb').write(blob); json.dump(J, open('../game/src/data/cast.json', 'w'), separators=(',', ':')); print(len(blob)/1e6, 'MB')
