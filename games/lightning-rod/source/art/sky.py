import numpy as np, subprocess, sys, cv2, os
os.chdir('/home/claude/lr'); N=['lake','rows','dust','night','heart','calm']; W,H=int(sys.argv[1]),int(sys.argv[2]); ids=[int(i) for i in sys.argv[3:]] or range(6)
r=np.random.default_rng(1)
def enc(a): v=(a/(1+a))**(1/2.2)*255+r.uniform(-.5,.5,a.shape); return np.clip(v+.5,0,255).astype(np.uint8)[...,::-1]
for i in ids:
    subprocess.run(['./art/sky',str(i),str(W),str(H),'0','/tmp/s%d.f'%i],check=True); a=np.fromfile('/tmp/s%d.f'%i,np.float32).reshape(H,W,3)
    if W>2000: a=cv2.resize(cv2.bilateralFilter(a,5,.08,1.2),(4096,round(4096*H/W)),interpolation=cv2.INTER_CUBIC).clip(0,40)
    e=enc(a); n=N[i]
    if W>2000:
        cv2.imwrite(f'game/public/sky/{n}_4k.webp',e,[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite(f'game/public/sky/{n}_2k.webp',cv2.resize(e,(2048,e.shape[0]//2),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
        subprocess.run(['./art/sky',str(i),'512','256','1','/tmp/e%d.f'%i],check=True); b=np.fromfile('/tmp/e%d.f'%i,np.float32).reshape(256,512,3); cv2.imwrite(f'game/public/sky/{n}_env.webp',enc(b),[cv2.IMWRITE_WEBP_QUALITY,90])
    cv2.imwrite(f'out/sky_{n}.jpg',(np.clip(a*.8/(1+a*.55),0,1)**(1/2.2)*255).astype(np.uint8)[...,::-1])
    print(n,flush=True)
