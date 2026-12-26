cd /home/claude/st/test; bash b.sh; for p in ${1:-yard landing bells clock hall}; do node t2.mjs $p ${2:-22} medium 1280 720 m_$p "${3:-{\}}" "${4:-}"; done
python3 - ${1:-yard landing bells clock hall} <<'P'
import cv2,numpy as np,sys
a=[cv2.imread(f'/home/claude/st/out/s_m_{p}.jpg') for p in sys.argv[1:]]
while len(a)%2: a.append(np.zeros_like(a[0]))
cv2.imwrite('/home/claude/st/out/multi.jpg',np.concatenate([np.concatenate(a[i:i+2],1) for i in range(0,len(a),2)],0),[1,88])
P
