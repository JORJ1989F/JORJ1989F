# several pictures in one sheet: name=query ...
i=0; L=""; for q in "$@"; do i=$((i+1)); node pic.mjs "http://127.0.0.1:5199/gametest.html?$q" /tmp/s$i.png ${W:-1280} ${H:-720} | grep -v -E "ReadPixels|404" ; L="$L /tmp/s$i.png"; done; python3 - $L <<'P'
import sys,cv2,numpy as np
a=[cv2.imread(f) for f in sys.argv[1:]]; C=2 if a[0].shape[1]>a[0].shape[0] else 4
while len(a)%C: a.append(a[0]*0)
cv2.imwrite('/tmp/sheet.jpg',cv2.resize(np.concatenate([np.concatenate(a[i:i+C],1) for i in range(0,len(a),C)],0),None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA),[1,88])
P
