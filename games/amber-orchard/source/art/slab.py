# The slab of amber the menus are cut from. Produced by Jack Orville Rose Jr
import sys, cv2, numpy as np; sys.path.insert(0,'/home/claude/ao/art'); from lib_noise import fbm
W,H=2000,226; y,x=np.mgrid[0:H,0:W].astype(np.float32)/H; rng=np.random.default_rng(8)
w1=fbm(x*.9,y*.9,3,3); f=fbm(x*.55+w1*1.5,y*1.1+w1*1.1,6,3); f=np.clip((f-f.min())/(f.max()-f.min()),0,1); h=.55*f+.45*fbm(x*1.5,y*1.7,9,2)
gy,gx=np.gradient(cv2.GaussianBlur(h.astype(np.float32),(0,0),5)*30); l=1+.55*(gx-gy)
s=np.clip((f-.22)*1.55,0,1)**1.3; s=s[...,None]
c=(1-s)*np.array([.34,.075,.006])+s*np.array([1.0,.52,.07]); c*=np.clip(l,.4,1.8)[...,None]
band=np.exp(-((y-.72-.1*(w1-.5))/.20)**2); c+=band[...,None]*np.array([.55,.28,.03])*.55      # light gathered along the bottom
def flake(cx,cy,r,a,col):
    pts=[]; 
    for t in np.linspace(0,1,14): pts.append((r*(2*t-1),r*.34*np.sin(t*np.pi)))
    p=np.array(pts+[(-u,-v) for u,v in pts]); R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]); p=(p@R.T+[cx,cy]); m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[(p*16).astype(np.int32)],255,cv2.LINE_AA,4); m=cv2.GaussianBlur(m,(0,0),1.3).astype(np.float32)/255; return m[...,None]*.62,np.array(col)
for i in range(16): m,k=flake(rng.uniform(0,W),rng.uniform(40,H-40),rng.uniform(11,26),rng.uniform(0,6.3),[.20,.035,.004]); c=c*(1-m)+k*m
for i in range(230):
    r=rng.gamma(1.6,1.9)+1.2; cx,cy=rng.uniform(0,W),rng.uniform(8,H-8); x0,x1,y0,y1=max(0,int(cx-r*2)),min(W,int(cx+r*2)+2),max(0,int(cy-r*2)),min(H,int(cy+r*2)+2); Y,X=np.mgrid[y0:y1,x0:x1]; d=np.hypot(X-cx,Y-cy)/r; e=np.exp(-((d-.86)/.17)**2); g=np.clip(1-d,0,1); q=c[y0:y1,x0:x1]; q*=(1-.30*(d<.95))[...,None]; q+=(e*(.35+.65*np.clip((Y-cy)/r*.6+.4,0,1)))[...,None]*np.array([1,.62,.22])*.75; q+=np.exp(-((X-cx+r*.35)**2+(Y-cy+r*.38)**2)/(r*.20)**2)[...,None]*np.array([1,.95,.8])
sp=np.exp(-((y-.13-.025*np.sin(x*1.7)-.02*(f-.5))/.022)**2)*np.clip(fbm(x*.8+4,y*0,5,2)*2.2-.55,0,1); c+=sp[...,None]*np.array([1,.9,.7])*.85; c+=np.exp(-((y-.17)/.10)**2)[...,None]*np.array([.30,.17,.05])*.6
e=np.minimum(y,1-y); c*=(.45+.55*np.clip(e*9,0,1))[...,None]
cv2.imwrite('/home/claude/ao/game/public/ui/slab.webp',(np.clip(c,0,1)**.92*255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,90])
