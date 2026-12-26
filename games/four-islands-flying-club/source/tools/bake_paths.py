# Four Islands Flying Club. Produced by Jack Orville Rose Jr. Finds the lines that things travel on: roads, a railway, boat rounds. Reads the finished heights, changes nothing in them.
import numpy as np, json, zlib, cv2, heapq
from scipy.ndimage import distance_transform_edt as DT, gaussian_filter as G
N=2048; S=61440.; PX=S/N; P=json.load(open('src/data/places.json'))['places']; LD=json.load(open('src/data/land.json')); out={}
def load(p):
    b=np.frombuffer(zlib.decompress(open(f'public/land/{p}_h.bin','rb').read(),-15),np.uint8); n=N*N; v=(b[:n].astype(np.uint16)|(b[n:].astype(np.uint16)<<8)).reshape(N,N); v=np.cumsum(v,1,dtype=np.uint64)&65535; m=LD[p]; return (v/65535.*(m['hi']-m['lo'])+m['lo']).astype(np.float32)
def path(cost,k,a,b,smooth=3):
    w=N//k; g=lambda q:(int(((q[1]*1000+S/2)/PX-.5)/k),int(((q[0]*1000+S/2)/PX-.5)/k)); s,e=g(a),g(b); D={s:0}; prev={}; q=[(0,s)]
    while q:
        d,c=heapq.heappop(q)
        if c==e: break
        if d>D[c]: continue
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                if not(dx or dy): continue
                o=(c[0]+dy,c[1]+dx)
                if not(0<=o[0]<w and 0<=o[1]<w): continue
                nd=d+np.hypot(dx,dy)*(cost[o]+cost[c])/2
                if nd<D.get(o,1e18): D[o]=nd; prev[o]=c; heapq.heappush(q,(nd,o))
    L=[e]
    while L[-1] in prev: L.append(prev[L[-1]])
    pts=np.array([[c[1]*k+k/2,c[0]*k+k/2] for c in L[::-1]],np.float32)
    for _ in range(smooth): pts=np.concatenate([pts[:1],np.stack([pts[:-1]*.75+pts[1:]*.25,pts[:-1]*.25+pts[1:]*.75],1).reshape(-1,2),pts[-1:]])
    return pts
km=lambda p:((p+.5)*PX-S/2)/1000
def resample(p,step,closed=False):
    if closed: p=np.concatenate([p,p[:1]])
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; n=max(2,int(d[-1]/step)); t=np.linspace(0,d[-1],n+1); q=np.stack([np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1])],1); return q[:-1] if closed else q
fl=lambda q:[round(float(v),3) for v in q.reshape(-1)]
for p in P:
    pid=p['id']; H=load(pid); gy,gx=np.gradient(H,PX); sl=np.hypot(gx,gy); k=8; cs=cv2.resize(sl,(N//k,N//k),interpolation=cv2.INTER_AREA); hs=cv2.resize(H,(N//k,N//k),interpolation=cv2.INTER_AREA); o=out[pid]={'roads':[],'sea':[]}
    cost=1+(cs*9)**2+np.where(hs<3,60,0)
    nodes=[(t['x'],t['z']) for t in p['towns']]+[(f['x'],f['z']) for f in p['fields']]+[(m['x'],m['z']) for m in p['marks'] if m.get('flat') and not m.get('sea') and m.get('kind') in('farm','dome','clock','spring','pad','castle','bigmill')][:7]
    if pid!='rim':
        done=[nodes[0]]; rest=nodes[1:]
        while rest:
            a,b=min(((a,b) for a in done for b in rest),key=lambda q:np.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])); rest.remove(b); done.append(b)
            if np.hypot(a[0]-b[0],a[1]-b[1])<16:
                q=km(path(cost,k,a,b)); L=float(np.hypot(*np.diff(q,axis=0).T).sum())
                if L>.7: o['roads'].append(fl(resample(q,.045)))
    dw=DT(H<=(.05 if pid=='cont' else -1.5))*PX # how far each patch of sea is from land
    for lv in((380,900) if pid!='rim' else (260,)):
        cs_,_=cv2.findContours((dw>lv).astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
        for c in sorted(cs_,key=len,reverse=True)[:4]:
            q=km(c[:,0].astype(np.float32)); 
            if len(q)<60: continue
            if np.abs(q).max()>26: # a coast that runs off the map: go along it and come back
                ok=np.abs(q).max(1)<25; r=np.flatnonzero(~ok); q=np.roll(q,-r[0]-1,0); ok=np.roll(ok,-r[0]-1); ed=np.flatnonzero(np.diff(np.r_[0,ok.astype(int),0]))

                for i,j in zip(ed[::2],ed[1::2]):
                    if j-i>300: g=q[i:j]; g=np.stack([G(g[:,0],9),G(g[:,1],9)],1); nn=np.gradient(g,axis=0); nn/=np.hypot(*nn.T)[:,None]+1e-6; back=g+np.stack([-nn[:,1],nn[:,0]],1)*.12; f=np.concatenate([g,back[::-1]]); f=np.stack([G(f[:,0],4,mode='wrap'),G(f[:,1],4,mode='wrap')],1); o['sea'].append(fl(resample(f,.12,True)))
                continue
            f=np.stack([G(q[:,0],9,mode='wrap'),G(q[:,1],9,mode='wrap')],1); o['sea'].append(fl(resample(f,.09,True)))
    if pid=='cont': # a railway round the valleys, on trestles where the ground drops away
        c0=1+(cs*16)**2+np.where(hs<4,14,0)+np.clip(hs-150,0,None)*.012; KX=(np.mgrid[0:N//k,0:N//k][1]+.5)*k*PX/1000-30.72; KZ=(np.mgrid[0:N//k,0:N//k][0]+.5)*k*PX/1000-30.72
        for t in p['towns']: c0=c0+(np.hypot(KX-t['x'],KZ-t['z'])<t['r']+.12)*150
        for f in p['fields']: an=np.radians(f['hdg']); u_=(KX-f['x'])*np.sin(an)-(KZ-f['z'])*np.cos(an); v_=(KX-f['x'])*np.cos(an)+(KZ-f['z'])*np.sin(an); c0=c0+((np.abs(u_)<f['len']/2000+1.6)&(np.abs(v_)<.42))*150
        T={t['id']:(t['x'],t['z']) for t in p['towns']}; F={f['id']:(f['x'],f['z']) for f in p['fields']}
        off=lambda q,dx,dz:(q[0]+dx,q[1]+dz); st=[off(T['iron'],.75,.35),off(F['cold'],.2,1.0),off(T['red'],-.9,.2)]; a=path(c0,k,st[0],st[1],1); b=path(c0,k,st[1],st[2],1); one=np.concatenate([a,b]); m=np.zeros((N//k,N//k),np.uint8); cv2.polylines(m,[np.round(one/k).astype(np.int32)],False,255,9); c1=c0+m/255.*np.where(np.hypot(*(np.mgrid[0:N//k,0:N//k][::-1]*k*PX/1000-30.72-np.array(st[0])[:,None,None]))<1.2,0,22); c1=c1+m/255.*0; r=path(c1,k,st[2],st[0],1); q=km(np.concatenate([one,r])); f=np.stack([G(q[:,0],7,mode='wrap'),G(q[:,1],7,mode='wrap')],1); q=resample(f,.02,True); q=np.stack([G(q[:,0],6,mode='wrap'),G(q[:,1],6,mode='wrap')],1); q=resample(q,.04,True)
        u=(q*1000+S/2)/PX-.5; h=cv2.remap(H,u[None,:,0].astype(np.float32),u[None,:,1].astype(np.float32),cv2.INTER_LINEAR)[0]; h=np.maximum(h,2.); y=G(h,14,mode='wrap'); y=np.maximum(y,G(np.maximum(h-y,0),8,mode='wrap')*1.6+y)
        for _ in range(6): y=np.maximum(G(np.maximum(y,h+.8),4,mode='wrap'),h-3.) 
        
        for f in p['fields']: an=np.radians(f['hdg']); u_=(q[:,0]-f['x'])*np.sin(an)-(q[:,1]-f['z'])*np.cos(an); v_=(q[:,0]-f['x'])*np.cos(an)+(q[:,1]-f['z'])*np.sin(an); near=(np.abs(u_)<f['len']/2000+1.2); print('  field',f['id'],'nearest track to the approach line, m',int(np.abs(v_[near]).min()*1000) if near.any() else 'none')
        print('rail km',len(q)*.04,'grade max',np.abs(np.diff(y)/40).max().round(3),'trestle max',(y-h).max().round(1),'cut max',(h-y).max().round(1)); o['rail']=[round(float(v),3) for v in np.concatenate([q,y[:,None]],1).reshape(-1)]; o['stops']=[list(s) for s in st]
    print(pid,'roads',len(o['roads']),[len(r)//2 for r in o['roads']],'sea',[len(s)//2 for s in o['sea']])
json.dump(out,open('src/data/life.json','w'),separators=(',',':')); import os; print(os.path.getsize('src/data/life.json')//1024,'KB')
