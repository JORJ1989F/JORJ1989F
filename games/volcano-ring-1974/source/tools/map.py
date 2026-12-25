import json,cv2,numpy as np
D=json.load(open('/tmp/maps.json')); W=480; S=np.full((W*4,W*4,3),40,np.uint8)
for k,d in enumerate(D):
    x,z=np.array(d['x']),np.array(d['z']); cx,cz=(x.min()+x.max())/2,(z.min()+z.max())/2; sc=(W-70)/max(np.ptp(x),np.ptp(z)); f=lambda X,Z:np.stack([(np.array(X)-cx)*sc+W/2+W*(k%4),(np.array(Z)-cz)*sc+W/2+W*(k//4)],1).round().astype(np.int32)
    cv2.polylines(S,[f(x,z)],True,(120,120,120),max(2,int(d['hw']*2*sc)),cv2.LINE_AA)
    for a in d['alts']: cv2.polylines(S,[f(a['x'],a['z'])],False,(0,170,255) if a['kind']=='cut' else (60,60,255),2,cv2.LINE_AA)
    L=f(d['lx'],d['lz']); v=np.array(d['v'])
    for i in range(0,len(L),1): cv2.line(S,L[i],L[(i+1)%len(L)],(int(255*(1-v[i]/82)),int(255*v[i]/82),0),1,cv2.LINE_AA)
    cv2.circle(S,f(x[:1],z[:1])[0],6,(255,255,255),-1); cv2.putText(S,f"{d['name']} {d['L']/1000:.1f}km {d['lap']:.0f}s",(W*(k%4)+10,W*(k//4)+22),0,.55,(255,255,255),1,cv2.LINE_AA)
cv2.imwrite('/tmp/maps.png',S)
