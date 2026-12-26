import sys, numpy as np, cv2
from exr import load, tone
W = dict(kelp=((.034,.014,.016),(.018,.10,.082),(.20,.50,.36)), garden=((.028,.015,.011),(.040,.105,.17),(.36,.50,.66)), reactor=((.016,.010,.008),(.010,.030,.048),(.04,.10,.15)), trench=((.028,.014,.009),(.004,.018,.060),(.045,.16,.36)), storm=((.030,.015,.012),(.016,.052,.075),(.16,.27,.33)), title=((.030,.013,.011),(.012,.062,.095),(.13,.38,.48)))
def fogged(name, d):
    k, lo, hi = [np.array(q, np.float32) for q in W[name]]; z = np.nan_to_num(d['z'], posinf=1e9); h, w = z.shape; y = np.linspace(1, 0, h)[:, None, None]; g = np.clip((y-.18)/.95, 0, 1)**1.35; wc = lo*(1-g)+hi*g
    T = np.exp(-np.maximum(z-19, 0)[..., None]*k*1.25); return d['rgb']*T+wc*(1-T)
if __name__ == '__main__':
    for n in sys.argv[1:]:
        nm = n.split('_')[0]; d = load(f'/home/claude/dc/out/{n}_prev.exr'); c = fogged(nm, d); cv2.imwrite(f'/home/claude/dc/out/{n}_prev.jpg', tone(c, 1.0)[..., ::-1])
