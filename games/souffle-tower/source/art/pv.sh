python3 exr.py yard 17 1.3 30; python3 exr.py landing 17 1.2 30; python3 exr.py bells 17 1.6 30; python3 exr.py clock 17 ${1:-3} ${2:-3}; python3 exr.py hall 17 4 7; cd ../out; python3 -c "
import cv2,numpy as np
a=[cv2.imread(f'v_{p}.jpg') for p in ['yard','landing','bells','clock','hall']]
cv2.imwrite('v1.jpg',np.concatenate([np.concatenate(a[:2],1),np.concatenate(a[2:4],1)],0)); cv2.imwrite('v3.jpg',a[4])"
