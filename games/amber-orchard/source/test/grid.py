import cv2,sys,numpy as np
c=int(sys.argv[1]); a=[cv2.imread(f'/home/claude/ao/out/s_{n}.png') for n in sys.argv[2:]]; w=1800//c; h=w*a[0].shape[0]//a[0].shape[1]; a=[cv2.resize(i,(w,h),interpolation=cv2.INTER_AREA) for i in a]
while len(a)%c: a.append(np.zeros_like(a[0]))
cv2.imwrite('/tmp/v.jpg',np.vstack([np.hstack(a[i:i+c]) for i in range(0,len(a),c)]),[1,88])
