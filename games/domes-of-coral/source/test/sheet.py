import cv2,numpy as np,sys
o=sys.argv[1]; a=[cv2.imread(f'/home/claude/dc/out/s_{n}.jpg') for n in sys.argv[2:]]; w=max(x.shape[1] for x in a if x is not None); h=max(x.shape[0] for x in a if x is not None)
a=[np.zeros((h,w,3),np.uint8) if x is None else (x if x.shape[:2]==(h,w) else cv2.resize(x,(w,h))) for x in a]
if len(a)%2: a.append(a[0]*0)
cv2.imwrite(o,np.vstack([np.hstack(a[i:i+2]) for i in range(0,len(a),2)]))
