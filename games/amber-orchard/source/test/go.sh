#!/bin/bash
# go.sh "x0:x1,y0:y1" args... : build, film, crop to /tmp/v.jpg
cd /home/claude/ao/game && npx vite build 2>&1 | grep -iE "error|warn"; cd ../test; C=$1; shift; timeout 280 node a1.mjs "$@" | grep -v Driver; python3 - "$C" "$3" <<'P'
import cv2,sys,glob,numpy as np
fs=sorted(glob.glob(f'/home/claude/ao/out/s_{sys.argv[2]}_*.png'),key=lambda f:__import__('os').path.getmtime(f)); import time,os
fs=[f for f in fs if time.time()-os.path.getmtime(f)<200]; a=[eval('cv2.imread(f)['+sys.argv[1]+']') for f in fs]
if len(a)>1:
    if len(a)%2: a.append(np.zeros_like(a[0]))
    a=[np.vstack([np.hstack(a[i:i+2]) for i in range(0,len(a),2)])]
i=a[0]; k=min(1,1560/i.shape[1]); cv2.imwrite('/tmp/v.jpg',cv2.resize(i,None,fx=k,fy=k,interpolation=cv2.INTER_AREA),[1,88])
P
