# Wing cloth for the moths and the bat: painted scales, veins and eyespots. Produced by Jack Orville Rose Jr
import numpy as np, cv2
from lib_noise import *
N = 1024; y, x = np.mgrid[0:N, 0:N]/N; v = 1-y; u = x
def fb(f, s, o=5): return fbm(u*f+s, v*f+s*.7, o, s) if 'fbm' in globals() else 0
def ss(a, b, t): t = np.clip((t-a)/(b-a), 0, 1); return t*t*(3-2*t)
def curve(pts): p = np.array(pts); return np.interp(u, p[:, 0], p[:, 1])
from scipy.interpolate import PchipInterpolator as PI
def cv(pts): p = np.array(pts); return PI(p[:, 0], p[:, 1])(u)
def finish(col, a, name, h):
    col = col*(1+.20*(h[..., None]-.5)); g = np.random.default_rng(1).normal(0, 1, (N, N)); g = cv2.GaussianBlur(g, (0, 0), .8)*1.4; col = col*(1+.10*g[..., None]); im = np.dstack([np.clip(col, 0, 1)[..., ::-1], np.clip(a, 0, 1)]); im = (im*255).astype(np.uint8)
    for _ in range(12): m = im[..., 3] > 8; d = cv2.dilate(im[..., :3]*m[..., None].astype(np.uint8), np.ones((3, 3), np.uint8)); im[..., :3] = np.where(m[..., None], im[..., :3], d); im[..., 3] = np.where(m, im[..., 3], 0); 
    cv2.imwrite(f'/home/claude/ao/out/wing_{name}.png', im)
H = lambda h: np.array([int(h[i:i+2], 16)/255 for i in (1, 3, 5)])
def lay(c, m, h): return c*(1-m[..., None])+H(h)*m[..., None]
n1 = fbm(u*7, v*7, 6, 3); n2 = fbm(u*26, v*26, 4, 9)
# hawk moth: long swept forewing above, small hindwing below. u runs from the body out
top = cv([(0, .66), (.2, .82), (.5, .93), (.85, .985), (1, .97)]); low = cv([(0, .46), (.15, .44), (.45, .52), (.75, .70), (.93, .86), (1, .95)]); e = .006
fw = ss(-e, e, top-v)*ss(-e, e, v-low+.012*np.sin(u*40)*(u > .2)); hl = cv([(0, .22), (.2, .10), (.42, .16), (.58, .34), (.66, .52), (1, .6)]); hw = ss(-e, e, v-hl)*ss(-e, e, .60-v+.1*u)*(u < .66)*(1-fw)
c = np.ones((N, N, 3))*H('#7C6A4E'); q = (v-low)/(top-low+1e-6); c = lay(c, ss(.35, .75, n1)*.7, '#574733'); d = u+.10*(q-.5)+.05*(n1-.5)
for k, w, h in ((.30, .035, '#D9C6A0'), (.36, .02, '#332821'), (.58, .045, '#D98E95'), (.64, .02, '#332821'), (.80, .03, '#E7D6B2'), (.90, .05, '#4A3A2D')): c = lay(c, np.exp(-((d-k)/w)**2)*.85, h)
c = lay(c, np.exp(-((q-.98)/.10)**2)*.8, '#3A2D24'); c = lay(c, np.exp(-(((u-.46)/.022)**2+((q-.62)/.10)**2)), '#F3E8CC'); vein = np.min([np.abs(q-k-.06*np.sin(u*3)) for k in (.15, .32, .5, .7, .86)], 0); c = lay(c, np.exp(-(vein/.012)**2)*.35, '#241B16')
hc = np.ones((N, N, 3))*H('#E58C93'); r = np.hypot(u-.0, v-.62); hc = lay(hc, ss(.40, .50, r)*.95, '#3A2A28'); hc = lay(hc, np.exp(-((r-.34)/.03)**2)*.7, '#F6D9C6'); hc = lay(hc, ss(.55, .8, n1)*.3, '#8C4850'); er = np.hypot(u-.30, (v-.36)); hc = lay(hc, ss(.085, .075, er), '#1E1A22'); hc = lay(hc, ss(.055, .045, er), '#5FA7D6'); hc = lay(hc, ss(.025, .018, er), '#1E1A22')
hc = lay(hc, ss(.014, .004, (v-hl)*(1-0))*.8, '#F3E3C8'); c = np.where((fw > .5)[..., None], c, hc); edge = ss(.022, .006, np.minimum(top-v, v-low))*(fw > .5); c = lay(c, edge*.8, '#D9C6A0'); finish(c, np.maximum(fw, hw), 'sable', .5*n1+.5*n2)
# luna moth: pale green with a tail
top = cv([(0, .70), (.25, .90), (.6, .97), (.9, .93), (1, .86)]); low = cv([(0, .50), (.3, .50), (.6, .56), (.85, .70), (1, .84)]); fw = ss(-e, e, top-v)*ss(-e, e, v-low); hl = cv([(0, .30), (.18, .16), (.30, .02), (.40, .01), (.48, .12), (.56, .34), (.72, .56), (1, .6)]); hw = ss(-e, e, v-hl)*ss(-e, e, .62-v)*(u < .74)*(1-fw)
c = np.ones((N, N, 3))*H('#BFE8AE'); c = lay(c, ss(.3, .8, n1)*.5, '#93CF8E'); q = (v-low)/(top-low+1e-6); c = lay(c, np.exp(-((q-.97)/.06)**2), '#8A4A63'); c = lay(c, ss(.03, .008, np.minimum(v-low, 9))*(fw > .5)*.8, '#F1E7A8')
for (a, b), s in (((.48, .76), 1), ((.27, .38), .8)): r = np.hypot(u-a, v-b); c = lay(c, ss(.050*s, .042*s, r), '#E9C24E'); c = lay(c, ss(.034*s, .028*s, r), '#7A3F5B'); c = lay(c, ss(.016*s, .011*s, r), '#F6F2D8')
vein = np.min([np.abs(v-.5-(u*k)) for k in (.10, .28, .46, -.2, -.6, -1.3)], 0); c = lay(c, np.exp(-(vein/.006)**2)*.3, '#6FAF78'); finish(c, np.maximum(fw, hw), 'bib', .5*n1+.5*n2)
# bat: soft leather between long fingers
top = cv([(0, .62), (.18, .86), (.32, .97), (.7, .93), (1, .80)]); sc = .22+.20*u+.11*np.abs(np.sin(u*3.14159*3.5+.4))**.8*(1); low = np.where(u < .06, .30, sc); a = ss(-e, e, top-v)*ss(-e, e, v-low); c = np.ones((N, N, 3))*H('#6E3B2A'); c = lay(c, ss(.3, .75, n1)*.6, '#4A251C'); wr = (.32, .95)
for tx, ty in ((1, .79), (.80, .36), (.50, .29), (.22, .27)): L = np.hypot(tx-wr[0], ty-wr[1]); t = np.clip(((u-wr[0])*(tx-wr[0])+(v-wr[1])*(ty-wr[1]))/L/L, 0, 1); d = np.hypot(u-wr[0]-t*(tx-wr[0]), v-wr[1]-t*(ty-wr[1])); c = lay(c, np.exp(-(d/.016)**2)*.95, '#2C1712'); c = lay(c, np.exp(-((d-.022)/.012)**2)*.4, '#B87455')
c = lay(c, ss(.02, .006, top-v), '#2C1712'); c = lay(c, ss(.014, .004, v-low)*.7, '#2C1712'); finish(c, a, 'quill', .5*n1+.5*n2)
import os; os.makedirs('/home/claude/ao/game/public/tex', exist_ok=True)
for k in ('sable', 'bib', 'quill'): im = cv2.imread(f'/home/claude/ao/out/wing_{k}.png', -1); cv2.imwrite(f'/home/claude/ao/game/public/tex/wing_{k}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 90])
bg = lambda i: (i[..., :3]*(i[..., 3:]/255.)+90*(1-i[..., 3:]/255.)).astype(np.uint8); cv2.imwrite('/tmp/w.jpg', np.hstack([cv2.resize(bg(cv2.imread(f'/home/claude/ao/out/wing_{k}.png', -1)), (460, 460)) for k in ('sable', 'bib', 'quill')]))
