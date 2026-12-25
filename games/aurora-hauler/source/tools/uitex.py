# Aurora Hauler. Produced by Jack Orville Rose Jr. Draws the frosted steel, the melting frost, the emblem and the icon.
import numpy as np, cv2, os
os.makedirs('public/ui',exist_ok=True); N=512; rng=np.random.default_rng(4)
def fbm(n,b,s,ax=(1,1),lo=1): r=np.random.default_rng(s); f=np.fft.fftfreq(n)*n; k=np.hypot(f[:,None]*ax[1],f[None]*ax[0]); k[0,0]=1; a=np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*k**(-b/2)*(k>=lo)).real; return a/a.std()
br=fbm(N,.9,1,(.05,1)); cl=fbm(N,2.4,2); v=.262+.012*br+.016*cl; st=np.dstack([v*1.19,v*1.0,v*.83]); st=np.clip(st,0,1) # bgr slate 35404A
cv2.imwrite('public/ui/steel.webp',(st*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
# frost ferns: many branching needles
F=np.zeros((N*3,N*3),np.float32)
def needle(x,y,a,L,w,d):
    x2,y2=x+np.cos(a)*L,y+np.sin(a)*L; 
    for ox in(-N,0,N):
        for oy in(-N,0,N): cv2.line(F,(int((x+N+ox)*8),int((y+N+oy)*8)),(int((x2+N+ox)*8),int((y2+N+oy)*8)),float(w),1,cv2.LINE_AA,3)
    if d>0:
        for t in np.linspace(.15,.95,int(4+L/9)): 
            for s in(-1,1): needle(x+np.cos(a)*L*t,y+np.sin(a)*L*t,a+s*rng.uniform(.75,1.05),L*rng.uniform(.18,.34)*(1.1-t*.6),w*.75,d-1)
for k in range(30): needle(rng.uniform(0,N),rng.uniform(0,N),rng.uniform(0,6.28),rng.uniform(60,190),.95,2)
f=F[N:2*N,N:2*N]; f=np.clip(f+cv2.GaussianBlur(f,(0,0),3)*.25,0,1); m=np.clip(.07+.9*f,0,1); im=np.dstack([np.full((N,N),.97),np.full((N,N),.93),np.full((N,N),.86),m*.92]); cv2.imwrite('public/ui/frost.webp',(im*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
# emblem: a strip of road between two holes, a rover over it, a curtain of light
import cairocffi as C
def emblem(S):
    s=C.ImageSurface(C.FORMAT_ARGB32,S,S); c=C.Context(s); c.scale(S/256,S/256)
    def rr(x,y,w,h,r): c.new_path(); c.arc(x+w-r,y+r,r,-1.5708,0); c.arc(x+w-r,y+h-r,r,0,1.5708); c.arc(x+r,y+h-r,r,1.5708,3.1416); c.arc(x+r,y+r,r,3.1416,4.7124); c.close_path()
    rr(6,6,244,244,52); g=C.LinearGradient(0,0,0,256); g.add_color_stop_rgb(0,.25,.31,.36); g.add_color_stop_rgb(1,.13,.16,.20); c.set_source(g); c.fill_preserve(); c.save(); c.clip()
    for i,(a,b,al) in enumerate(((30,.55,.55),(74,.8,.8),(120,1,.95),(166,.8,.75),(206,.5,.5))): g=C.LinearGradient(0,140,0,30-10*b); g.add_color_stop_rgba(0,.30,1,.72,al*.9); g.add_color_stop_rgba(.5,.25,.75,.80,al*.5); g.add_color_stop_rgba(1,.3,.5,1,0); c.set_source(g); c.move_to(a-20,140); c.curve_to(a-26,100,a-4,70,a-14,14); c.line_to(a+18,14); c.curve_to(a+28,70,a+6,100,a+16,140); c.fill()
    c.restore(); c.set_source_rgb(.81,.91,.95); c.move_to(20,176); c.line_to(76,176); c.curve_to(84,214,172,214,180,176); c.line_to(236,176); c.line_to(236,198); c.line_to(192,198); c.curve_to(176,240,80,240,64,198); c.line_to(20,198); c.close_path(); c.fill()
    c.save(); c.translate(128,122); c.rotate(-.16); c.set_source_rgb(.94,.39,.235); c.move_to(-62,8); c.line_to(-62,-20); c.line_to(-34,-20); c.line_to(-26,-34); c.line_to(4,-34); c.line_to(10,-18); c.line_to(48,-14); c.line_to(66,8); c.close_path(); c.fill(); c.set_source_rgb(.81,.91,.95); c.arc(22,-16,15,3.1416,0); c.fill(); rr(-56,-44,20,26,5); c.set_source_rgb(1,.80,.50); c.fill(); c.set_source_rgb(.94,.39,.235); c.rectangle(-10,-56,7,24); c.fill()
    for x in(-42,2,46): c.set_source_rgb(.10,.12,.15); c.arc(x,18,18,0,6.2832); c.fill(); c.set_source_rgb(.81,.91,.95); c.arc(x,18,7,0,6.2832); c.fill()
    c.restore(); rr(6,6,244,244,52); c.set_line_width(7); c.set_source_rgba(.81,.91,.95,.85); c.stroke(); return s
from PIL import Image; import io
def pil(S): b=io.BytesIO(); emblem(S).write_to_png(b); b.seek(0); return Image.open(b).convert('RGBA')
pil(512).save('public/icon.png'); os.makedirs('electron',exist_ok=True); pil(256).save('electron/icon.ico',sizes=[(16,16),(24,24),(32,32),(48,48),(64,64),(128,128),(256,256)])
