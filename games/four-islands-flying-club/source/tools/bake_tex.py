# Four Islands Flying Club. Produced by Jack Orville Rose Jr. Extra surfaces: turf, stony ground, sea ripples.
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
N=1024; fx=np.fft.rfftfreq(N)*N; fy=np.fft.fftfreq(N)*N
def noise(b,lo,hi,s,ax=1,ay=1):
    r=np.random.default_rng(s); k=np.sqrt((fx[None]*ax)**2+(fy[:,None]*ay)**2); k[0,0]=1; a=k**-b/(1+(lo/k)**6)*np.exp(-(k/hi)**2); a[0,0]=0; f=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*a,s=(N,N)); return f/f.std()
def nrm(h,s): dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; l=np.sqrt(dx*dx+dy*dy+1); return -dx/l*.5+.5,-dy/l*.5+.5
def save(n,a,h,s,r): x,y=nrm(h,s); Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(f'public/tex/{n}_a.webp',quality=84); Image.fromarray((np.clip(np.stack([x,y,np.broadcast_to(r,x.shape)],-1),0,1)*255).astype('uint8')).save(f'public/tex/{n}_n.webp',quality=88)
C=lambda *c:np.array(c)/255.
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[...,None]
b=sum(noise(.5,60,500,3+i,np.cos(a)*.3+1,np.sin(a)*.8+.35) for i,a in enumerate((0,.7,1.5,2.3)))/2; c=noise(1.3,3,60,9); f=noise(.2,250,700,10)
save('turf',mix(np.broadcast_to(C(84,104,46),(N,N,3)),C(148,150,82),.45+.22*b+.2*c)*(1+.08*f[...,None]),b*.03+c*.03,9,.9)
p=noise(1.1,12,400,21); q=noise(1.6,2,90,22); save('dirt',mix(np.broadcast_to(C(104,92,74),(N,N,3)),C(168,154,128),.5+.25*p+.2*q),p*.04+q*.05,10,.92)
# sea: wind waves with a leaning spectrum
r=np.random.default_rng(5); KX=fx[None]; KY=fy[:,None]; k=np.sqrt(KX**2+KY**2); k[0,0]=1; ang=np.arctan2(KY,KX); S=np.exp(-(5/k)**2)*k**-1.75*(np.abs(np.cos(ang-.5))**2*.85+.15)*np.exp(-(k/380)**2); h=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*S,s=(N,N)); h/=h.std(); x,y=nrm(h,5.5); foam=np.clip((h-1.35)*.9,0,1); Image.fromarray((np.clip(np.stack([x,y,foam],-1),0,1)*255).astype('uint8')).save('public/tex/sea.webp',quality=90)
# clean painted cloth and metal for the club's aircraft: weave, ribs, rivet lines, a little dust. No rust: these are loved.
Y,X=np.mgrid[0:N,0:N]/N; w=noise(.1,200,512,31); d=noise(1.7,2,40,32); e=noise(1.2,20,260,33); rib=np.exp(-((((X*4+.5)%1)-.5)/.012)**2); tape=(np.abs(((X*4+.5)%1)-.5)<.04).astype(float); seam=np.exp(-((((Y*2+.5)%1)-.5)/.004)**2); rv=np.exp(-(((((Y*64)%1)-.5)/.22)**2+((((X*4+.5)%1)-.5)*4/.05*.25)**2))
a=np.clip(.86+.016*w+.035*d-.05*np.clip(e-1.3,0,1)-.06*seam+.02*tape,0,1); save('dope',np.stack([a,a*.99,a*.965],-1),w*.0025+rib*.05+tape*.012-seam*.05+rv*.03+d*.006,9,np.clip(.44+.05*d+.06*np.clip(e,-1,2)+.02*w,.2,.9))
# lime-washed walls with faint courses
c=noise(1.4,3,120,41); g=noise(.6,60,420,42); co=np.exp(-((((Y*10+.5+.02*c)%1)-.5)/.05)**2); a=np.clip(.82+.05*c+.035*g-.10*co-.1*np.clip(noise(1.5,2,60,43)-1.2,0,1),0,1); save('wall',np.stack([a,a*.985,a*.95],-1),c*.02+g*.02-co*.05,9,np.clip(.88+.03*g,.6,1))
