import subprocess,sys,numpy as np,cv2,time
md=sys.argv[1]; W,H=(960,540) if md=='orbit' else (1536,308); R=[]
for p in (sys.argv[2].split(',') if len(sys.argv)>2 else ['moss','glass','isles','ice','ember','new']):
    t=time.time(); subprocess.run(['./world',p,md,str(W),str(H),'1','/tmp/w.raw'],check=True); a=np.fromfile('/tmp/w.raw','<u2').reshape(H,W,3); R.append((a>>8).astype(np.uint8)[...,::-1]); print(p,round(time.time()-t,1))
C=2 if md=='orbit' else 1
while len(R)%C: R.append(R[0]*0)
rows=[np.concatenate(R[i:i+C],1) for i in range(0,len(R),C)]; im=np.concatenate(rows,0); cv2.imwrite('/tmp/sheet_%s.jpg'%md,im)
