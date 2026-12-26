import cv2,numpy as np,glob,os
os.chdir('/home/claude/st/game/public/ui')
def sheet(fs,w,h,c,o):
    if not fs: return
    a=[cv2.resize(cv2.imread(f),(w,h)) for f in fs]
    while len(a)%c: a.append(a[0]*0)
    cv2.imwrite(o,np.concatenate([np.concatenate(a[i:i+c],1) for i in range(0,len(a),c)],0),[1,85])
sheet(sorted(glob.glob('[pkci]_*.webp')),220,220,8,'/home/claude/st/out/th1.jpg'); sheet(sorted(glob.glob('[dezqw]_*.webp')),360,202,5,'/home/claude/st/out/th2.jpg')
