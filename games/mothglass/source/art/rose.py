# The Great Window: 40 panes, one shared design for the ending, the last boss and the goals screen.
# Produced by Jack Orville Rose Jr
import math, json, numpy as np, cairocffi as cairo
from math import pi, sin, cos
P = lambda r, a: (r*cos(a), r*sin(a))
C = dict(red='#D8281C', ember='#F0643C', lemon='#FFE14D', gold='#F2A71B', blue='#1C5FD6', sky='#4FB6F0', teal='#0FA58C', violet='#7A35C8', rose='#E2487F', bone='#EFE6D2')
def arc(r, a0, a1, n=10): return [P(r, a0+(a1-a0)*i/n) for i in range(n+1)]
def panes():
    out = []; g = .012
    w = 2*pi/8
    for i in range(8):   # inner petals
        a = i*w-pi/2; pts = [P(.155, a-.30)]+[(P(.155+(.40-.155)*t, a+(-1)*.36*math.sin(pi*min(1, .32+t*.68))**.8)) for t in [k/10 for k in range(1, 10)]]+[P(.415, a)]+[(P(.155+(.40-.155)*t, a+.36*math.sin(pi*min(1, .32+t*.68))**.8)) for t in [k/10 for k in range(9, 0, -1)]]+[P(.155, a+.30)]
        out.append(dict(c=['red', 'gold'][i % 2], p=pts))
    for i in range(8):   # small darts between the petals
        a = (i+.5)*w-pi/2; pts = [P(.265, a), P(.36, a-.16), P(.445, a-.30), P(.475, a), P(.445, a+.30), P(.36, a+.16)]; out.append(dict(c='blue' if i % 2 else 'violet', p=pts))
    for i in range(8):   # moon rounds
        a = i*w-pi/2; cx, cy = P(.585, a); out.append(dict(c=['sky', 'teal'][i % 2], p=[(cx+.118*cos(k*pi/9), cy+.118*sin(k*pi/9)) for k in range(18)]))
    w = 2*pi/16
    for i in range(16):  # outer flames
        a = (i+.5)*w-pi/2; r0 = .66; pts = [P(r0+.012, a-w*.10)]+[P(.74, a-w*.36)]+arc(.945, a-w*.44, a+w*.44, 8)+[P(.74, a+w*.36)]+[P(r0+.012, a+w*.10)]
        out.append(dict(c=['ember', 'lemon', 'rose', 'blue'][i % 4], p=pts))
    return out
def hexrgb(h): return tuple(int(h[i:i+2], 16)/255 for i in (1, 3, 5))
def fill_fields(ctx):  # dark blue field glass between the panes
    ctx.arc(0, 0, .955, 0, 2*pi); ctx.set_source_rgba(.035, .07, .20, 1); ctx.fill()
def path(ctx, pts):
    ctx.move_to(*pts[0]); [ctx.line_to(*q) for q in pts[1:]]; ctx.close_path()
def draw(size, lead=True, colour=True):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); x = cairo.Context(s); x.translate(size/2, size/2); x.scale(size/2, size/2)
    x.set_line_join(cairo.LINE_JOIN_ROUND)
    if colour:
        fill_fields(x)
        for i in range(16):
            a = i*2*pi/16-pi/2; x.move_to(*P(.44, a)); x.line_to(*P(.95, a-.2)); x.line_to(*P(.95, a+.2)); x.close_path(); x.set_source_rgba(.03, .16, .42 if i % 2 else .30, 1); x.fill()
        for q in panes(): path(x, q['p']); x.set_source_rgb(*hexrgb(C[q['c']])); x.fill()
        x.arc(0, 0, .15, 0, 2*pi); x.set_source_rgb(*hexrgb(C['lemon'])); x.fill()
    if lead:
        col = (.02, .02, .025) if colour else (1, 1, 1)
        x.set_source_rgb(*col); x.set_line_width(.017)
        for q in panes(): path(x, q['p']); x.stroke()
        x.set_line_width(.009)
        for q in panes():   # ribs that divide each pane
            pts = q['p']; cx = sum(a for a, _ in pts)/len(pts); cy = sum(b for _, b in pts)/len(pts)
            for k in range(0, len(pts), max(3, len(pts)//4)): x.move_to(cx, cy); x.line_to(*pts[k])
            x.stroke()
        for i in range(16):
            a = i*2*pi/16-pi/2; x.move_to(*P(.70 if i % 2 == 0 else .47, a)); x.line_to(*P(.95, a)); x.stroke()
        x.set_line_width(.02); x.arc(0, 0, .155, 0, 2*pi); x.stroke()
        for i in range(8): x.move_to(0, 0); x.line_to(*P(.15, i*pi/4)); 
        x.set_line_width(.01); x.stroke(); x.set_line_width(.045); x.arc(0, 0, .97, 0, 2*pi); x.stroke()
    a = np.ndarray((size, size, 4), np.uint8, s.get_data())[..., [2, 1, 0, 3]].copy(); return a
if __name__ == '__main__':
    import cv2
    cv2.imwrite('../out/rose.png', cv2.cvtColor(draw(2048), cv2.COLOR_RGBA2BGRA))
    cv2.imwrite('../out/rose_lead.png', draw(2048, True, False)[..., 0])
    json.dump([dict(c=C[q['c']], p=[[round(a, 4), round(b, 4)] for a, b in q['p']]) for q in panes()], open('../game/src/data/rose.json', 'w'), separators=(',', ':'))
