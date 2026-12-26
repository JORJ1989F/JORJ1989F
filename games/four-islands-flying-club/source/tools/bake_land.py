# Four Islands Flying Club. Produced by Jack Orville Rose Jr. Bakes heights, colour, forests, roads and house plots for each place.
import numpy as np, ctypes, json, sys, os, zlib, cv2, heapq, time
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as DT
N=2048; S=61440.; PX=S/N; L=ctypes.CDLL('./tools/terra.so'); fp=ctypes.POINTER(ctypes.c_float)
P=json.load(open('src/data/places.json')); only=sys.argv[1:] ; out='public/land'; meta={}
def noise(beta,lo,hi,seed,n=N):
    fx=np.fft.rfftfreq(n)*n; fy=np.fft.fftfreq(n)*n; K=np.sqrt(fx[None]**2+fy[:,None]**2); K[0,0]=1; r=np.random.default_rng(seed); a=K**-beta/(1+(lo/K)**6)*np.exp(-(K/hi)**2); a[0,0]=0
    f=np.fft.irfft2(np.fft.rfft2(r.standard_normal((n,n)).astype(np.float32))*a,s=(n,n)); return (f/f.std()).astype(np.float32)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
C=lambda *c:np.array(c,np.float32)/255
mix=lambda a,b,t:a+(b-a)*t[...,None]
yy,xx=np.mgrid[0:N,0:N].astype(np.float32); KX=(xx+.5)*PX/1000-30.72; KZ=(yy+.5)*PX/1000-30.72
px=lambda k:(k*1000+S/2)/PX-.5
def samp(H,x,z): return float(cv2.remap(H,np.float32([[px(x)]]),np.float32([[px(z)]]),cv2.INTER_LINEAR)[0,0])
for pi,p in enumerate(P['places']):
    if only and p['id'] not in only: continue
    t0=time.time(); H=np.zeros((N,N),np.float32); L.make(pi,H.ctypes.data_as(fp),ctypes.c_int([500000,120000,900000,700000,500000][pi]),ctypes.c_float([.8,.25,1.15,1,.9][pi])); L.talus(H.ctypes.data_as(fp),12,ctypes.c_float([30,12,34,36,46][pi]))
    H=G(H,.55)
    for f in p['fields']: # level the airfields
        a=np.radians(f['hdg']); dx=KX-f['x']; dz=KZ-f['z']; u=dx*np.sin(a)-dz*np.cos(a); v=dx*np.cos(a)+dz*np.sin(a); d=np.hypot(np.maximum(0,np.abs(u)-f['len']/2000-.16),np.maximum(0,np.abs(v)-.13)); w=1-ss(.05,.85 if p['id']!='rim' else .45,d); H=H*(1-w)+f['h']*w; e=np.maximum(0,np.abs(u)-f['len']/2000-.1)*1000; lat=np.maximum(0,np.abs(v)*1000-110-e*.16); lid=f['h']+9+e*.036+lat*.75+np.maximum(0,e-2600)*.6; k=5.; H=-k*np.logaddexp(-H/k,-lid/k) if f['id']!='club' else H; H=H*(1-w)+f['h']*w
    for m in p['marks']:
        if m.get('flat'):
            d=np.hypot(KX-m['x'],KZ-m['z']); h=m.get('h',samp(H,m['x'],m['z'])); h=max(h,4); m['h']=h; w=1-ss(m['flat'],m['flat']*2.6+.06,d); H=H*(1-w)+h*w
    H=np.maximum(H,-90); gy,gx=np.gradient(H,PX); slope=np.hypot(gx,gy); sea=H<=0.4; ds=DT(~sea)*PX; dl=DT(sea)*PX
    n1=noise(1.5,3,900,p['seed']); n2=noise(1.1,20,1000,p['seed']+1); n3=noise(1.8,2,60,p['seed']+2); curv=np.clip((G(H,4)-H)/14,-1,1); pid=p['id']
    clear=np.zeros((N,N),np.float32)
    for f in p['fields']: clear=np.maximum(clear,1-ss(.55,.9,np.hypot(KX-f['x'],KZ-f['z'])))
    for t in p['towns']: clear=np.maximum(clear,1-ss(t['r'],t['r']+.25,np.hypot(KX-t['x'],KZ-t['z'])))
    for m in p['marks']: clear=np.maximum(clear,1-ss(.13,.24,np.hypot(KX-m['x'],KZ-m['z'])))
    tree={'ferry':(320,.30,.25),'mill':(400,.2,.75),'cont':(1250,.62,-.25),'ice':(380,.45,.35),'rim':(1150,.5,.1)}[pid]
    F=ss(-.15,.35,n3*.75+n1*.45+curv*.7-tree[2])*(1-ss(tree[0]*.8,tree[0],H+n2*30))*(1-ss(tree[1],tree[1]+.25,slope))*ss(3,9,H)*ss(20,90,ds)*(1-clear)
    if pid=='cont': F*=1-.85*ss(-1.2,-3.4,-(KX+20)*.41+(KZ+8)*.912)
    R=ss({'ferry':.75,'mill':.6,'cont':.62,'ice':.55,'rim':.7}[pid],{'ferry':1.05,'mill':.9,'cont':.95,'ice':.85,'rim':1.1}[pid],slope+n2*.05)
    snl={'cont':1500,'ice':150,'rim':9999}.get(pid,9999); SN=ss(-60,120,H-snl+n1*90-slope*120)*(1-ss(.8,1.15,slope+n2*.06)) if snl<9000 else np.zeros_like(H)
    if pid=='ice': SN=np.maximum(SN*(1-.9*(1-ss(.5,1.6,np.hypot(KX-3,KZ-1)+n1*.12))),.0); 
    F*=1-SN*.8
    grass={'ferry':(C(92,112,52),C(134,140,78)),'mill':(C(96,120,54),C(146,150,82)),'cont':(C(94,98,56),C(142,130,84)),'ice':(C(92,92,66),C(128,120,88)),'rim':(C(88,112,58),C(150,146,92))}[pid]
    col=mix(np.broadcast_to(grass[0],(N,N,3)),grass[1],np.clip(.5+.32*n1+.12*n2-curv*.3,0,1))
    if pid=='cont': dr=ss(-.8,-3.6,-(KX+20)*.41+(KZ+8)*.912); col=mix(col,mix(np.broadcast_to(C(176,132,88),(N,N,3)),C(142,92,62),np.clip(.5+.4*n1+.2*np.sin(H/16),0,1)),dr)
    rock={'ferry':(C(206,204,190),C(164,162,148)),'mill':(C(150,138,112),C(120,112,96)),'cont':(C(118,108,100),C(86,80,78)),'ice':(C(74,76,84),C(48,50,58)),'rim':(C(112,90,82),C(70,58,60))}[pid]
    rk=mix(np.broadcast_to(rock[1],(N,N,3)),rock[0],np.clip(.5+.25*np.sin(H/ (9 if pid!='cont' else 22)+n1*2)+.25*n2,0,1)); 
    # fields: patchwork on gentle low ground
    fr={'ferry':.55,'mill':1.,'cont':.32,'ice':0,'rim':.18}[pid]
    big=cv2.resize(H,(4096,4096),interpolation=cv2.INTER_CUBIC); U=lambda a:cv2.resize(a.astype(np.float32),(4096,4096),interpolation=cv2.INTER_LINEAR)
    fm=U(ss(.10,.05,slope)*ss(4,8,H)*(1-ss(260,420,H))*(1-ss(.1,.4,F))*(1-SN)*ss(1-fr-.35,1-fr+.05,.5+.5*np.tanh(n3)))
    r=np.random.default_rng(p['seed']+9); cell=17 if pid!='mill' else 15; gy4,gx4=np.mgrid[0:4096,0:4096].astype(np.float32); wob=U(n3)*26; ang=.35+pi; ux=(gx4*np.cos(ang)+gy4*np.sin(ang)+wob)/cell; uz=(-gx4*np.sin(ang)+gy4*np.cos(ang)+wob*.7)/(cell*.55)
    iz=np.floor(uz).astype(int); ux=ux+(iz%2)*.5+np.sin(iz*12.9)*.3; ix=np.floor(ux).astype(int); hv=(np.sin(ix*127.1+iz*311.7)*43758.5453)%1; h2=(np.sin(ix*269.5+iz*183.3)*43758.5453)%1; pal=np.stack([C(118,134,58),C(168,160,84),C(196,172,104),C(98,120,48),C(140,112,78),C(152,154,72),C(186,186,98) if pid!='mill' else C(196,92,110),C(108,128,64) if pid!='mill' else C(222,186,70)]); fc=pal[(hv*8).astype(int)]*(.86+.22*h2)[...,None]; fc*=(1+.05*np.sin(ux*46)*(h2>.4))[...,None]; ed=np.minimum(np.minimum(ux%1,1-ux%1)*cell,np.minimum(uz%1,1-uz%1)*cell*.55); hed=ss(1.1,.4,ed)
    fc=mix(fc,C(58,78,36),hed*.8); c4=cv2.resize(col,(4096,4096),interpolation=cv2.INTER_LINEAR); c4=mix(c4,fc,fm)
    fn=U(F)+.18*(noise(.6,150,2000,p['seed']+3,4096))*(U(F)>.1); fc2=mix(np.broadcast_to(C(40,58,30) if pid!='ice' else C(38,52,44),(4096,4096,3)),C(66,86,42) if pid!='ice' else C(62,76,62),np.clip(.4+.3*noise(.8,60,2000,p['seed']+4,4096),0,1)); c4=mix(c4,fc2,ss(.35,.6,fn))
    c4=mix(c4,cv2.resize(rk,(4096,4096),interpolation=cv2.INTER_LINEAR),U(R)); sand={'ferry':C(222,208,168),'mill':C(226,208,162),'cont':C(196,176,136),'ice':C(74,74,78),'rim':C(214,196,164)}[pid]
    bw=ss(75,20,U(ds))*ss(-6,0,big)*(1-ss(.18,.4,U(slope)))*(1-ss(9,16,big)); c4=mix(c4,sand,bw); c4=mix(c4,C(236,242,248) if pid!='ice' else C(226,236,246),U(SN))
    if pid=='ice': c4=mix(c4,C(150,196,222),U(SN*ss(.32,.62,slope)*.65)); c4=mix(c4,C(168,190,150),0*bw)
    # roads: cheapest way between places, over gentle ground
    k=8; cs=cv2.resize(slope,(N//k,N//k),interpolation=cv2.INTER_AREA); hs=cv2.resize(H,(N//k,N//k),interpolation=cv2.INTER_AREA); cost=1+(cs*9)**2+np.where(hs<3,60,0)
    def path(a,b):
        w=N//k; s=(int(px(a[1])/k),int(px(a[0])/k)); e=(int(px(b[1])/k),int(px(b[0])/k)); D={s:0}; prev={}; q=[(0,s)]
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
        L_=[e]
        while L_[-1] in prev: L_.append(prev[L_[-1]])
        pts=np.array([[c[1]*k+k/2,c[0]*k+k/2] for c in L_[::-1]],np.float32)
        for _ in range(3): pts=np.concatenate([pts[:1],np.stack([pts[:-1]*.75+pts[1:]*.25,pts[:-1]*.25+pts[1:]*.75],1).reshape(-1,2),pts[-1:]])
        return pts
    nodes=[(t['x'],t['z']) for t in p['towns']]+[(f['x'],f['z']) for f in p['fields']]+[(m['x'],m['z']) for m in p['marks'] if m.get('flat') and not m.get('sea') and m.get('kind') in('farm','dome','clock','spring','pad','castle','bigmill')][:7]
    roads=[]; done=[nodes[0]]; rest=nodes[1:]
    if pid!='rim':
        while rest:
            a,b=min(((a,b) for a in done for b in rest),key=lambda q:np.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])); rest.remove(b); done.append(b)
            if np.hypot(a[0]-b[0],a[1]-b[1])<16: roads.append(path(a,b))
    rm=np.zeros((4096,4096),np.uint8)
    for q in roads: cv2.polylines(rm,[np.round(q*2*16).astype(np.int32)],False,255,1,cv2.LINE_AA,4)
    c4=mix(c4,C(150,142,128),(rm/255.*.75).astype(np.float32)*(U(H)>1)); sh=1-np.clip(U(curv),0,1)*.22; c4=np.clip(c4*sh[...,None]*(1+.03*noise(.4,300,2000,p['seed']+5,4096))[...,None],0,1)
    cv2.imwrite(f'{out}/{pid}_c.webp',(c4[...,::-1]*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80]); cv2.imwrite(f'{out}/{pid}_c_s.webp',cv2.resize((c4[...,::-1]*255).astype(np.uint8),(2048,2048),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80])
    cv2.imwrite(f'{out}/{pid}_m.webp',np.stack([SN*255,R*255,F*255],-1).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,85])
    lo=-100.; hi=float(H.max())+5; q=np.clip((H-lo)/(hi-lo)*65535,0,65535).astype(np.uint16); d=q.copy(); d[:,1:]=q[:,1:]-q[:,:-1]; b=d.view(np.uint8).reshape(-1,2); b=np.concatenate([b[:,0],b[:,1]]); c=zlib.compressobj(9,zlib.DEFLATED,-15); open(f'{out}/{pid}_h.bin','wb').write(c.compress(b.tobytes())+c.flush())
    # relief picture for the logbook
    lx=-(gx*.55+gy*.55)*[2.2,7,.9,1,1.2][pi]; rl=np.clip(.72+lx*.42,.25,1.25); m2=cv2.resize(c4,(N,N),interpolation=cv2.INTER_AREA); rel=mix(np.broadcast_to(C(150,196,214),(N,N,3)),C(196,222,226),ss(600,0,dl)); rel=np.where((H>0.4)[...,None],(m2*.45+C(232,216,176)*.55)*rl[...,None],rel); crop=rel[384:1664,384:1664]; cv2.imwrite(f'{out}/{pid}_r.webp',cv2.resize((np.clip(crop,0,1)[...,::-1]*255).astype(np.uint8),(1024,1024),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
    houses=[]; r=np.random.default_rng(p['seed']+77)
    for t in p['towns']:
        n=0; tr=0
        while n<t['n'] and tr<9000:
            tr+=1; a=r.random()*6.283; q=t['r']*np.sqrt(r.random()); x=t['x']+np.cos(a)*q; z=t['z']+np.sin(a)*q; h=samp(H,x,z)
            if h<2.5 or samp(slope,x,z)>.38 or any(abs(o[0]-x)<.028 and abs(o[1]-z)<.028 for o in houses): continue
            g=np.arctan2(samp(gy,x,z),samp(gx,x,z)) if samp(slope,x,z)>.05 else ang; houses.append([round(x,4),round(z,4),round(float(g+r.choice([0,1.5708])),2),int(r.integers(0,4))]); n+=1
        t['h']=round(samp(H,t['x'],t['z']),1)
    for m in p['marks']: m['h']=round(m.get('h',0) if m.get('flat') else max(0,samp(H,m['x'],m['z'])),1)
    meta[pid]={**p,'lo':lo,'hi':hi,'houses':houses}
    print(pid,'max',round(float(H.max())),'land km2',round(float((H>0).sum()*PX*PX/1e6)),'houses',len(houses),{m['id']:m['h'] for m in p['marks']},round(time.time()-t0),'s',flush=True)
old=json.load(open('src/data/land.json')) if os.path.exists('src/data/land.json') else {}
old.update(json.loads(json.dumps(meta,default=float))); json.dump(old,open('src/data/land.json','w'))
