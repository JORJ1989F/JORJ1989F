# Aurora Hauler. Produced by Jack Orville Rose Jr. Four lit smoke puffs: red = light from the left, green = from above, blue = from the right, alpha = thickness.
import numpy as np, cv2
N=512; out=np.zeros((N*2,N*2,4),np.float32)
def fbm(n,s,b=2.4):
    r=np.random.default_rng(s); f=np.fft.fftfreq(n)*n; k=np.hypot(f[:,None],f[None]); k[0,0]=1; a=np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*k**(-b/2)*(k>2)).real; return a/a.std()
for i in range(4):
    r=np.random.default_rng(40+i); Y,X=np.mgrid[0:N,0:N]; H=np.zeros((N,N),np.float32)
    for k in range(46): a=r.uniform(0,6.28); d=r.uniform(0,.27)*N; R=r.uniform(.07,.17)*N; x=N/2+d*np.cos(a); y=N/2+d*np.sin(a); q=1-((X-x)**2+(Y-y)**2)/R**2; H=np.maximum(H,np.sqrt(np.clip(q,0,1))*R+(1-d/(.3*N))*30)*1.0
    H=cv2.GaussianBlur(H.astype(np.float32),(0,0),3)+fbm(N,i)*3.2*(H>1); H=cv2.GaussianBlur(H.astype(np.float32),(0,0),2); gx=cv2.Sobel(H,cv2.CV_32F,1,0)/8; gy=cv2.Sobel(H,cv2.CV_32F,0,1)/8; nz=1/np.sqrt(gx*gx+gy*gy+1); nx,ny=-gx*nz,gy*nz
    e=1-np.hypot(X-N/2,Y-N/2)/(N*.47); al=np.clip(H/38,0,1)**.8*np.clip(e*3.2,0,1); w=lambda a,b:np.clip(.42+.58*(a*nx+b*ny)+.12*nz,0,1)
    out[(i//2)*N:(i//2+1)*N,(i%2)*N:(i%2+1)*N]=np.dstack([w(1,.2),w(0,-1)*0+np.clip(.40+.6*ny+.15*nz,0,1),w(-1,.2),al])
o=(np.clip(out,0,1)*255).astype(np.uint8); cv2.imwrite('public/tex/smoke.png',cv2.resize(o,(768,768),interpolation=cv2.INTER_AREA))
