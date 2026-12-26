# Little stained-glass windows: the lives in the wall, the charms, the icons and the program icon.
# Produced by Jack Orville Rose Jr
import cairocffi as cairo, math, numpy as np, cv2, os, json
from math import pi, sin, cos
from lib_noise import fbm
H = lambda h: tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5)); O = '/home/claude/mg/game/public/tex/'; UI = '/home/claude/mg/game/public/ui/'; os.makedirs(UI, exist_ok=True)
def P(x, pts): x.move_to(*pts[0]); [x.line_to(*p) for p in pts[1:]]; x.close_path()
def fill(x, c): x.set_source_rgb(*H(c)); x.fill_preserve(); x.set_source_rgb(0, 0, 0); x.stroke()
def poly(x, pts, c): P(x, pts); fill(x, c)
def disc(x, cx, cy, r, c, a0=0, a1=2*pi): x.new_sub_path(); x.arc(cx, cy, r, a0, a1); x.close_path(); fill(x, c)
def curve(x, segs, c): x.move_to(*segs[0]); [x.curve_to(*s) for s in segs[1:]]; x.close_path(); fill(x, c)
def rays(x, cx, cy, n, cols, r=2): [poly(x, [(cx, cy), (cx+r*cos(i*2*pi/n), cy+r*sin(i*2*pi/n)), (cx+r*cos((i+1)*2*pi/n), cy+r*sin((i+1)*2*pi/n))], cols[i % len(cols)]) for i in range(n)]
def d_moth(x): 
    rays(x, .5, .5, 12, ['#123a8c', '#1c5fd6'])
    for s in (-1, 1): q = lambda a, b: (.5+s*a, b); curve(x, [q(.02, .5), (*q(.12, .12), *q(.42, .10), *q(.43, .26)), (*q(.42, .42), *q(.2, .52), *q(.02, .55))], '#F2A71B'); curve(x, [q(.02, .55), (*q(.2, .52), *q(.36, .62), *q(.30, .80)), (*q(.22, .92), *q(.08, .78), *q(.02, .64))], '#F0643C'); disc(x, .5+s*.27, .29, .062, '#4FB6F0'); disc(x, .5+s*.20, .70, .05, '#FFE14D')
    curve(x, [(.5, .30), (.56, .36, .55, .66, .5, .78), (.45, .66, .44, .36, .5, .30)], '#EFE6D2')
def d_light(x):
    rays(x, .5, .24, 16, ['#1c5fd6', '#123a8c', '#3558b8']); poly(x, [(.5, .24), (1.1, .02), (1.1, .42)], '#FFE14D'); poly(x, [(.5, .24), (-.1, .02), (-.1, .42)], '#FFE14D'); poly(x, [(0, .84), (1, .84), (1, 1), (0, 1)], '#0FA58C')
    for i in range(4): a, b = i/4, (i+1)/4; w = lambda t: .11+.07*t; y = lambda t: .36+.48*t; poly(x, [(.5-w(a), y(a)), (.5+w(a), y(a)), (.5+w(b), y(b)), (.5-w(b), y(b))], ['#D8281C', '#EFE6D2'][i % 2])
    poly(x, [(.40, .20), (.60, .20), (.60, .36), (.40, .36)], '#FFF3B0'); poly(x, [(.36, .20), (.64, .20), (.5, .06)], '#7A35C8')
def d_wave(x):
    poly(x, [(0, 0), (1, 0), (1, 1), (0, 1)], '#4FB6F0'); disc(x, .70, .30, .15, '#FFE14D')
    for i, c in enumerate(('#1C5FD6', '#0FA58C', '#123A8C')): y = .46+i*.18; curve(x, [(-.1, 1.1), (-.1, 1, -.1, y, -.1, y), (.15, y-.16, .30, y-.16, .45, y), (.60, y+.16, .75, y+.14, .80, y), (.85, y-.10, 1.0, y-.12, 1.1, y), (1.1, 1, 1.1, 1.1, 1.1, 1.1)], c)
def d_star(x):
    rays(x, .5, .5, 10, ['#3A1D7A', '#5A2AA8']); disc(x, .5, .5, .40, '#1c2f7a'); poly(x, [(.5+(.38 if i % 2 == 0 else .15)*sin(i*pi/8), .5-(.38 if i % 2 == 0 else .15)*cos(i*pi/8)) for i in range(16)], '#FFE14D'); disc(x, .5, .5, .10, '#F0643C')
def d_fox(x):
    rays(x, .5, .55, 12, ['#0FA58C', '#0b7a68']); 
    for s in (-1, 1): q = lambda a, b: (.5+s*a, b); poly(x, [q(.06, .34), q(.30, .10), q(.34, .46)], '#D8581C'); poly(x, [q(.14, .32), q(.27, .19), q(.29, .40)], '#3A1D12')
    curve(x, [(.16, .44), (.22, .26, .78, .26, .84, .44), (.86, .60, .62, .80, .5, .90), (.38, .80, .14, .60, .16, .44)], '#E8702A')
    for s in (-1, 1): q = lambda a, b: (.5+s*a, b); curve(x, [q(.34, .47), (*q(.30, .60), *q(.12, .78), *q(0, .90)), (*q(.02, .74), *q(.12, .58), *q(.34, .47))], '#EFE6D2'); disc(x, .5+s*.15, .48, .042, '#141018')
    disc(x, .5, .84, .05, '#141018')
def d_bell(x):
    rays(x, .5, .45, 14, ['#8c1f4a', '#E2487F']); curve(x, [(.5, .12), (.62, .12, .68, .24, .69, .42), (.70, .60, .76, .66, .84, .74), (.6, .80, .4, .80, .16, .74), (.24, .66, .30, .60, .31, .42), (.32, .24, .38, .12, .5, .12)], '#F2A71B'); poly(x, [(.29, .52), (.71, .52), (.73, .60), (.27, .60)], '#FFE14D'); disc(x, .5, .83, .065, '#EFE6D2')
def d_boat(x):
    poly(x, [(0, 0), (1, 0), (1, 1), (0, 1)], '#F2C7A0'); poly(x, [(0, 0), (.6, 0), (0, .5)], '#F0A070'); curve(x, [(-.1, .74), (.2, .66, .4, .82, .6, .74), (.8, .66, 1, .74, 1.1, .74), (1.1, 1, 1.1, 1.1, 1.1, 1.1), (.5, 1.1, -.1, 1.1, -.1, 1.1)], '#1C5FD6'); poly(x, [(.14, .62), (.88, .62), (.74, .80), (.28, .80)], '#D8281C'); poly(x, [(.50, .10), (.50, .58), (.18, .58)], '#EFE6D2'); poly(x, [(.54, .18), (.54, .58), (.80, .58)], '#FFE14D')
def d_sun(x): rays(x, .5, .5, 18, ['#F0643C', '#F2A71B', '#D8281C']); disc(x, .5, .5, .26, '#FFE14D'); disc(x, .5, .5, .14, '#FFF3B0')
def d_plain(x):
    poly(x, [(0, 0), (1, 0), (1, 1), (0, 1)], '#5b6b7a')
    for i in range(-4, 5):
        for j in range(-4, 5): cx, cy = .5+(i+j)*.125*1.0, .5+(i-j)*.166; poly(x, [(cx, cy-.166), (cx+.125, cy), (cx, cy+.166), (cx-.125, cy)], ['#6f8294', '#5b6b7a', '#7d8fa0'][(i*3+j) % 3])
def d_hook(x): rays(x, .5, .5, 8, ['#26324f', '#1d2742']); x.set_line_width(.10); x.set_source_rgb(0, 0, 0); x.arc(.5, .62, .16, 0, pi*1.05); x.stroke(); x.move_to(.66, .62); x.line_to(.66, .2); x.stroke(); x.set_line_width(.055); x.set_source_rgb(*H('#8fa0b5')); x.arc(.5, .62, .16, 0, pi*1.05); x.stroke(); x.move_to(.66, .62); x.line_to(.66, .2); x.stroke(); x.set_line_width(.026)
def d_putty(x): rays(x, .5, .5, 10, ['#0b7a68', '#0FA58C']); poly(x, [(.22, .20), (.78, .20), (.78, .80), (.22, .80)], '#4FB6F0'); poly(x, [(.22, .20), (.5, .20), (.36, .5), (.22, .42)], '#EFE6D2'); poly(x, [(.5, .20), (.78, .20), (.78, .55), (.36, .5)], '#F2A71B'); poly(x, [(.36, .5), (.78, .55), (.78, .80), (.44, .80)], '#1C5FD6')
def d_shoe(x): 
    rays(x, .5, .5, 12, ['#7A35C8', '#5A2AA8']); x.set_line_width(.24); x.set_source_rgb(0, 0, 0); x.arc_negative(.5, .46, .24, pi*.92, pi*.08) if False else x.arc(.5, .46, .24, pi*.95, pi*2.05); x.line_to(.70, .80); x.move_to(.262, .50); x.line_to(.30, .80); x.stroke(); x.set_line_width(.185); x.set_source_rgb(*H('#D8281C')); x.arc(.5, .46, .24, pi*.95, pi*2.05); x.line_to(.70, .72); x.move_to(.262, .50); x.line_to(.30, .72); x.stroke(); x.set_line_width(.026); poly(x, [(.205, .70), (.395, .70), (.40, .82), (.21, .82)], '#EFE6D2'); poly(x, [(.605, .70), (.795, .70), (.79, .82), (.60, .82)], '#EFE6D2')
def d_fork(x): rays(x, .5, .3, 12, ['#123A8C', '#1C5FD6']); poly(x, [(.34, .10), (.42, .10), (.43, .46), (.57, .46), (.58, .10), (.66, .10), (.65, .54), (.55, .60), (.55, .92), (.45, .92), (.45, .60), (.35, .54)], '#EFE6D2')
def d_match(x): rays(x, .5, .34, 14, ['#3a1408', '#5c1f0c']); curve(x, [(.5, .06), (.72, .28, .68, .52, .5, .56), (.32, .52, .28, .28, .5, .06)], '#F0643C'); curve(x, [(.5, .22), (.60, .34, .60, .48, .5, .52), (.40, .48, .40, .34, .5, .22)], '#FFE14D'); poly(x, [(.46, .52), (.54, .52), (.54, .94), (.46, .94)], '#EFE6D2')
D = dict(moth=d_moth, light=d_light, wave=d_wave, star=d_star, fox=d_fox, bell=d_bell, boat=d_boat, sun=d_sun, plain=d_plain, none=d_hook, putty=d_putty, magnet=d_shoe, tuning=d_fork, match=d_match)
def paint(name, N, rim=True, seed=3):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, N, N); x = cairo.Context(s); x.scale(N, N); x.set_line_join(cairo.LINE_JOIN_ROUND); x.set_line_width(.026); x.rectangle(0, 0, 1, 1); x.clip(); D[name](x)
    if rim: x.set_source_rgb(0, 0, 0); x.set_line_width(.07); x.rectangle(0, 0, 1, 1); x.stroke()
    a = np.ndarray((N, N, 4), np.uint8, s.get_data())[..., [2, 1, 0]].astype(np.float32)/255; Y, X = np.mgrid[0:N, 0:N]/N; L = (a.max(-1) < .06).astype(np.uint8); L = cv2.GaussianBlur(L.astype(np.float32), (0, 0), N/700); d = cv2.distanceTransform((L < .4).astype(np.uint8), cv2.DIST_L2, 5)/N; di = cv2.distanceTransform((L >= .4).astype(np.uint8), cv2.DIST_L2, 5)/N
    st = fbm(X*4+seed, Y*14, 5, seed); mo = fbm(X*18, Y*18, 4, seed+1); g = a*(.62+.55*st)[..., None]*(.8+.4*mo)[..., None]*(.38+.62*np.clip(d/.02, 0, 1)**.6)[..., None]; g += (.35*np.clip(st-.6, 0, 1))[..., None]*(1-a); lead = np.array([.105, .11, .125])*(.6+.8*fbm(X*30, Y*30, 3, 4))[..., None]; k = np.clip(L*1.4, 0, 1)[..., None]; C = g*(1-k)+lead*k
    Hh = np.where(L > .4, .5+.8*np.sqrt(np.clip(di/.012, 0, 1)), .3*np.clip(d/.02, 0, 1)**.5+.16*mo).astype(np.float32); Hh = cv2.GaussianBlur(Hh, (0, 0), max(.6, N/900)); gx = cv2.Sobel(Hh, cv2.CV_32F, 1, 0)*4; gy = cv2.Sobel(Hh, cv2.CV_32F, 0, 1)*4; n = np.stack([-gx, gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return C.clip(0, 1), L.clip(0, 1), n*.5+.5
def lit(C, L, n):   # flat picture of a window with light behind it, for menus
    l = np.array([-.4, .6, .7]); l /= np.linalg.norm(l); nn = n*2-1; sh = np.clip((nn*l).sum(-1), 0, 1); N = C.shape[0]; Y, X = np.mgrid[0:N, 0:N]/N; glow = 1.15+.55*np.exp(-((X-.5)**2+(Y-.45)**2)*5); o = np.where(L[..., None] > .4, np.array([.16, .17, .20])*(.35+1.5*sh[..., None]**2), C*glow[..., None]**1.0+.10*(sh[..., None]**14)); return np.clip(o, 0, 1)
if __name__ == '__main__':
    A = np.zeros((1024, 2048+512, 3), np.float32); names = ['moth', 'light', 'wave', 'star', 'fox', 'bell', 'boat', 'sun', 'plain', 'plain']; B = np.zeros_like(A)
    for i, nm in enumerate(names): C, L, n = paint(nm, 512, True, i*3+2); y, x = divmod(i, 5); s = np.s_[y*512:(y+1)*512, x*512:(x+1)*512]; A[s] = C[..., ::-1]; B[s] = np.dstack([L, n[..., 1], n[..., 0]])
    cv2.imwrite(O+'panes.webp', (A*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90]); cv2.imwrite(O+'panes_n.webp', (B*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
    for nm in D: o = lit(*paint(nm, 512)); cv2.imwrite(UI+f'pane_{nm}.webp', cv2.resize((o[..., ::-1]*255).astype(np.uint8), (256, 256), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])
    # program icon: the lighthouse window in a square lead frame over a row of panes
    N = 1024; o = lit(*paint('light', N)); 
    def small(sz):
        b = np.zeros((N, N, 3)); b[...] = np.array([.04, .06, .12]); top = cv2.resize(o, (N, int(N*.74)), interpolation=cv2.INTER_AREA) if False else o[:int(N*.74)]; b[:int(N*.74)] = top; w = N//4
        for i, nm in enumerate(('sun', 'wave', 'moth', 'star')): q = lit(*paint(nm, w)); y0 = int(N*.755); hh = N-y0; b[y0:, i*w:(i+1)*w] = q[:hh] if False else cv2.resize(q, (w, hh), interpolation=cv2.INTER_AREA)
        return cv2.resize(b.astype(np.float32), (sz, sz), interpolation=cv2.INTER_AREA)
    from PIL import Image; os.makedirs('/home/claude/mg/app/build', exist_ok=True); ims = [Image.fromarray((small(s).clip(0, 1)*255).astype(np.uint8)).convert('RGBA') for s in (256, 128, 64, 48, 32, 24, 16)]; ims[0].save('/home/claude/mg/app/build/icon.ico', sizes=[(i.width, i.width) for i in ims], append_images=ims[1:]); Image.fromarray((small(512).clip(0, 1)*255).astype(np.uint8)).save('/home/claude/mg/app/build/icon.png'); Image.fromarray((small(180).clip(0, 1)*255).astype(np.uint8)).save(UI+'icon.png')
    sh = np.hstack([cv2.resize(cv2.imread(UI+f'pane_{k}.webp'), (150, 150)) for k in D]); cv2.imwrite('/home/claude/mg/out/sheet.png', np.vstack([sh, cv2.copyMakeBorder(cv2.resize(cv2.imread('/home/claude/mg/app/build/icon.png'), (300, 300)), 0, 0, 0, sh.shape[1]-300, cv2.BORDER_CONSTANT)]))
