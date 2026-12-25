# tileable stem textures, made from noise. Produced by Jack Orville Rose Jr
import numpy as np; from PIL import Image
r=np.random.RandomState(3); N=512
def noise(ax,ay,b=1.6):
    f=np.fft.fft2(r.randn(N,N)); kx=np.fft.fftfreq(N)*N; ky=np.fft.fftfreq(N)*N; KX,KY=np.meshgrid(kx,ky); k=np.sqrt((KX/ax)**2+(KY/ay)**2)+1; n=np.fft.ifft2(f/k**b).real; return (n-n.min())/(n.max()-n.min())
def nm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; z=np.ones_like(h); l=np.sqrt(dx*dx+dy*dy+1); return np.dstack([(-dx/l+1)/2,(dy/l+1)/2,(z/l+1)/2])
O='/home/claude/gb/game/public/tex/'; import os; os.makedirs(O,exist_ok=True)
S=lambda a,n:Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(O+n,quality=88)
fib=noise(9,1.2,1.9); blot=noise(1,1,2.1); h=fib*.7+blot*.3; ridge=np.abs(np.sin(np.linspace(0,np.pi*6,N,endpoint=False)))[None,:]**.7*np.ones((N,1)); h2=h*.6+ridge*.25
a=np.array([.17,.34,.09]); b=np.array([.55,.74,.27]); t=np.clip((h2-.3)*1.9,0,1)[...,None]; S((a+(b-a)*t)*(.8+.35*blot[...,None]),'vine.webp'); S(nm(h2,14),'vine_n.webp')
bk=noise(5,1,1.5)*.65+noise(2,2,1.2)*.35; a=np.array([.18,.11,.06]); b=np.array([.62,.46,.3]); t=np.clip((bk-.32)*2.4,0,1)[...,None]; S(a+(b-a)*t,'root.webp'); S(nm(bk,26),'root_n.webp')
