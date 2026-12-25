import numpy as np, cv2, sys
O='/home/claude/six/web/assets/terrain/'; pv=[]
for z in range(5):
    a=np.fromfile(f'/tmp/t{z}.raw',np.uint8).reshape(1024,1024,6)
    cv2.imwrite(O+f'h{z}.png',np.dstack([np.zeros_like(a[...,0]),a[...,1],a[...,0]]))   # R=high G=low
    cv2.imwrite(O+f'm{z}.png',np.dstack([np.where(a[...,5]>0,255,a[...,4]//2),a[...,3],a[...,2]]))  # R=AO G=sun B=flow or ice
    H=(a[...,0].astype(np.float32)*256+a[...,1])/40-100
    big=cv2.resize(H,(2048,2048),interpolation=cv2.INTER_CUBIC); s=3600/2047
    gx=cv2.Sobel(big,cv2.CV_32F,1,0,ksize=3,scale=1/8/s); gy=cv2.Sobel(big,cv2.CV_32F,0,1,ksize=3,scale=1/8/s); l=np.sqrt(gx*gx+gy*gy+1)
    cv2.imwrite(O+f'n{z}.jpg',np.dstack([(gy/l*.5+.5)*255,1/l*255,(-gx/l*.5+.5)*255]).astype(np.uint8),[1,93])  # RGB = nx ny nz(world, z grows toward camera)
    sh=np.clip((-gx*.6+.7)/l,0,1); pv.append(cv2.resize((sh*255*np.where(big<=0.5,.25,1)).astype(np.uint8),(480,480)))
cv2.imwrite('/tmp/terr.png',np.hstack(pv))
