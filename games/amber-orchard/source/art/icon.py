# The program icon: the amber wall, bitten through to the heart. Produced by Jack Orville Rose Jr
import sys, cv2, numpy as np; sys.path.insert(0,'/home/claude/ao/art'); from lib_noise import fbm
N=1024; y,x=np.mgrid[0:N,0:N].astype(np.float32)/N; rng=np.random.default_rng(5)
u,v=x-.52,y-.5; r=np.hypot(u,v); a=np.arctan2(v,u); wob=.030*np.sin(a*5+1)+.022*np.sin(a*9+2)+.012*np.sin(a*14)
d=.455+wob-(np.abs(u)**3.2+np.abs(v)**3.2)**(1/3.2)*1.02          # the lump
tun=np.maximum(np.abs(v+.02*np.sin(x*18))-(.105+.022*np.sin(x*31)),x-.50); d=np.minimum(d,tun)   # the tunnel in from the left
d=np.minimum(d,r-.205)                                              # room around the heart
for bx,by,br in ((.05,.24,.10),(.07,.80,.085),(.24,.985,.07)): d=np.minimum(d,np.hypot(x-bx,y-by)-br)
m=np.clip(d*N/2.2+.5,0,1); t=np.clip(d/.11,0,1); th=np.sqrt(np.clip(1-(1-t)**2,0,1))
f=fbm(x*2.4+3,y*2.4,6,3); f=np.clip((f-f.min())/(f.max()-f.min()),0,1); s=np.clip((f-.2)*1.5,0,1)[...,None]
c=(1-s)*np.array([.52,.13,.010])+s*np.array([1.0,.50,.06]); gl=np.exp(-((r-.2)/.13).clip(0)**1)[...,None]; c=c*(.75+.25*th[...,None])+gl*np.array([.65,.36,.06])
gy,gx=np.gradient(cv2.GaussianBlur(th.astype(np.float32),(0,0),9)); nl=(-gx*.6-gy*1.0)*32; c+=np.clip(-nl,0,1)[...,None]*-.25*c; c+=(np.clip(nl,0,1.2)**2.2)[...,None]*np.array([1,.85,.55])*.9
c+=np.exp(-((d-.006)/.012)**2)[...,None]*np.array([1,.66,.18])*.75
for i in range(46):
    R=rng.uniform(5,17); cx,cy=rng.uniform(60,N-60,2); q=np.hypot(x*N-cx,y*N-cy)/R; k=np.exp(-((q-.85)/.16)**2)+np.exp(-((x*N-cx+R*.35)**2+(y*N-cy+R*.35)**2)/(R*.22)**2); c+=(k*t)[...,None]*np.array([1,.75,.35])*.55
bg=np.array([.10,.082,.07])*(1.15-.5*r)[...,None]+np.exp(-r/.16)[...,None]*np.array([.75,.30,.04]); img=bg*(1-m[...,None])+c*m[...,None]
sh=cv2.GaussianBlur(m.astype(np.float32),(0,0),16)
R1=.150; ring=np.exp(-((r-R1)/.017)**4); lit=.55+.75*np.clip((-u-v)/r/1.5+.2,0,1); img=img*(1-ring[...,None])+(ring*lit)[...,None]*np.array([1.0,.70,.24])
co=np.clip((.112-r)*N/2,0,1); g=np.clip(1-r/.115,0,1); core=np.array([1,.40,.10])*(.8+.5*g[...,None])+(g**1.5)[...,None]*np.array([.6,.75,.55]); img=img*(1-co[...,None])+core*co[...,None]
e=np.minimum.reduce([x,y,1-x,1-y]); fr=np.clip((.022-e)*N/2,0,1)[...,None]; img=img*(1-fr)+np.array([.90,.67,.25])*fr
o=(np.clip(img,0,1)**.95*255).astype(np.uint8)[...,::-1]; o=cv2.resize(o,(512,512),interpolation=cv2.INTER_AREA); cv2.imwrite('/home/claude/ao/out/icon.png',o)
import os; os.makedirs('/home/claude/ao/app/build',exist_ok=True); cv2.imwrite('/home/claude/ao/app/build/icon.png',o); cv2.imwrite('/home/claude/ao/game/public/ui/icon.png',cv2.resize(o,(192,192),interpolation=cv2.INTER_AREA))
from PIL import Image; im=Image.fromarray(o[...,::-1]); im.save('/home/claude/ao/app/build/icon.ico',sizes=[(16,16),(24,24),(32,32),(48,48),(64,64),(128,128),(256,256)])
p=np.zeros((512,900,3),np.uint8); p[:]=60; p[:,:512]=o
for s,X,Y in ((256,540,20),(48,820,20),(32,820,90),(16,820,140)): p[Y:Y+s,X:X+s]=cv2.resize(o,(s,s),interpolation=cv2.INTER_AREA)
cv2.imwrite('/tmp/v.jpg',p,[1,92])
