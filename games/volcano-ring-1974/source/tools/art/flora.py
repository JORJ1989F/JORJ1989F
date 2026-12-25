# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Builds every plant and rock: a shared picture atlas, near models and their packed data.
import bpy, numpy as np, cv2, math, random, sys, os
sys.path.insert(0,os.path.dirname(__file__)); from pack import Pack
CC='/home/claude/cc0/'; OUT='/home/claude/vr74/public/assets/'; os.makedirs(OUT,exist_ok=True); U=512; AW,AH=8*U,5*U
C=np.zeros((AH,AW,4),np.uint8); Nn=np.full((AH,AW,3),(255,128,128),np.uint8); cell={}
def rd(p,f=1): im=cv2.imread(p,f); assert im is not None,p; return im
def put(name,c,n,x,y,w,h,pad=4,tone=(1,1,1),crop=None,sat=1):
    X,Y,W,H=int(x*U),int(y*U),int(w*U),int(h*U)
    if crop: 
        a,b,e,d=crop; hh,ww=c.shape[:2]; s=np.s_[int(b*hh):int(d*hh),int(a*ww):int(e*ww)]; c=c[s]; n=n[s]
    iw,ih=W-2*pad,H-2*pad; c=cv2.resize(c,(iw,ih),interpolation=cv2.INTER_AREA); n=cv2.resize(n,(iw,ih),interpolation=cv2.INTER_AREA); f=c[...,:3].astype(np.float32); g=f.mean(2,keepdims=True); f=(g+(f-g)*sat)*np.array(tone[::-1])
    a=c[...,3] if c.shape[2]==4 else np.full((ih,iw),255,np.uint8); a=np.where((f.max(2)<16)&(c.shape[2]==4),0,a).astype(np.uint8); f=np.clip(f,0,255).astype(np.uint8)
    # push leaf colour out under the cut-out edge so mipmaps never show a dark rim
    m=(a>120).astype(np.uint8); cur=f*m[...,None]; nn=n[...,:3]*m[...,None]
    for k in range(22):
        if m.all(): break
        w1=cv2.blur(m.astype(np.float32),(5,5)); cc=cv2.blur(cur.astype(np.float32),(5,5))/np.maximum(w1,1e-3)[...,None]; q=cv2.blur(nn.astype(np.float32),(5,5))/np.maximum(w1,1e-3)[...,None]; new=(w1>0)&(m==0); cur[new]=cc[new]; nn[new]=q[new]; m[new]=1
    if (m==0).any(): cur[m==0]=f[a>120].mean(0) if (a>120).any() else 90; nn[m==0]=(255,128,128)
    s=np.s_[Y+pad:Y+pad+ih,X+pad:X+pad+iw]; C[s]=np.dstack([cur,a]); Nn[s]=nn
    if c.shape[2]==3 or pad==0 or name.startswith('bark'): # solid pieces bleed to the cell edge
        r=C[Y:Y+H,X:X+W]; q=Nn[Y:Y+H,X:X+W]; r[:]=cv2.copyMakeBorder(r[pad:-pad,pad:-pad],pad,pad,pad,pad,cv2.BORDER_REPLICATE); q[:]=cv2.copyMakeBorder(q[pad:-pad,pad:-pad],pad,pad,pad,pad,cv2.BORDER_REPLICATE)
    cell[name]=((X+pad)/AW,(Y+pad)/AH,iw/AW,ih/AH)
def card(n,*a,src=None,**k): s=src or n; put(n,rd(f'/tmp/cards/{s}_c.png',-1),rd(f'/tmp/cards/{s}_n.png'),*a,**k)
i=0
for n,t,s in [('olive0',(.95,.98,1.0),.8),('olive1',(.95,.98,1),.8),('olive3',(.95,.98,1),.8),('scrub0',(.9,.95,.9),.9),('scrub1',(.9,.95,.9),.9),('scrub2',(.9,.95,.9),.9),('leafy0',(.72,.80,.75),.85),('leafy1',(.72,.80,.75),.85),('leafy2',(.62,.72,.66),.85),('heart0',(.58,.70,.62),.8),('heart1',(.58,.70,.62),.8),('ohia0',(.85,.9,.85),.8),('ohia1',(.85,.9,.85),.8),('fir0',(.72,.82,.8),.7),('fir1',(.72,.82,.8),.7),('bush0',(.8,.86,.8),.85),('bush1',(.8,.86,.8),.85),('cane0',(.9,.95,.85),.85),('bamboo0',(.8,.9,.8),.85),('reed0',(1,1,1),.8)]:
    card(n,i%8,i//8,1,1,tone=t,sat=s); i+=1
card('grass0',4,2,1,1,crop=(0,0,1,.52),sat=.9); card('grass1',5,2,1,1,crop=(0,0,1,.52),sat=.9); card('dry0',6,2,1,1,src='grass0',crop=(0,0,1,.52),tone=(1.5,1.18,.92),sat=.8); card('dry1',7,2,1,1,src='grass1',crop=(0,0,1,.52),tone=(1.5,1.18,.92),sat=.8)
card('frond0',0,3,4,.5,crop=(0,0.14,1,.86),tone=(.95,1,.9),sat=.9); card('frond1',0,3.5,4,.5,crop=(0,.14,1,.86),tone=(.95,1,.9),sat=.9); card('banana0',4,3,2,.5,crop=(0,.10,1,.90),tone=(.9,.95,.9),sat=.85)
def tex(n,p,x,y,w=1,h=1,q=None,**k):
    c=rd(p+'diff_1k.jpg'); g=rd(p+'nor_gl_1k.jpg'); a=None
    if q: a=rd(q,0); c=np.dstack([c,cv2.resize(a,c.shape[1::-1])])
    put(n,c,g,x,y,w,h,pad=2,**k)
M1=CC+'polyhaven-models-nature/'; M2=CC+'polyhaven-models-nature-2/'
import glob; print(glob.glob(M1+'fern_02/1k/textures/*')+glob.glob(M1+'calathea_orbifolia_01/1k/textures/*')+glob.glob(M1+'anthurium_botany_01/1k/textures/*'))
def alpha(m): L=glob.glob(M1+m+'/1k/textures/*alpha*'); return L[0] if L else None
tex('fern',M1+'fern_02/1k/textures/fern_02_',6,3,q=alpha('fern_02'),tone=(.9,.95,.9)); tex('cala',M1+'calathea_orbifolia_01/1k/textures/calathea_orbifolia_01_',7,3,q=alpha('calathea_orbifolia_01')); tex('anth',M1+'anthurium_botany_01/1k/textures/anthurium_botany_01_',0,4,q=alpha('anthurium_botany_01'))
tex('trunkA',M2+'island_tree_01/1k/textures/island_tree_01_',1,4); tex('trunkB',M2+'island_tree_02/1k/textures/island_tree_02_',2,4); tex('log',M1+'dead_tree_trunk_02/1k/textures/dead_tree_trunk_02_',3,4)
bk=CC+'ambientcg-materials-bark/'; b=lambda n:(rd(glob.glob(bk+n+'/1K-JPG/*Color.jpg')[0]),rd(glob.glob(bk+n+'/1K-JPG/*NormalGL.jpg')[0]))
c,g=b('Bark014'); put('bark',c,g,4,4,1,1,pad=2,tone=(.75,.72,.7),sat=.7)
c,g=b('Bark002'); r=np.sin(np.linspace(0,2*np.pi*14,c.shape[0]))[:,None,None]; put('barkpalm',np.clip(c*(.66+.17*r),0,255).astype(np.uint8),np.clip(g.astype(float)+np.dstack([r*0,-np.cos(np.linspace(0,2*np.pi*14,c.shape[0]))[:,None,None]*50*np.ones_like(r),r*0]),0,255).astype(np.uint8),5,4,1,1,pad=2,sat=.6)
for k,(s,x) in enumerate((('heart0',6),('leafy1',7))): # bougainvillea: the same leaves, turned magenta where the light hits
    im=rd(f'/tmp/cards/{s}_c.png',-1); f=im.astype(float); l=f[...,:3].mean(2); rng=np.random.default_rng(k); bl=cv2.GaussianBlur(rng.random(l.shape).astype(np.float32),(0,0),14); w=(bl>np.quantile(bl,.32))[...,None]; pk=np.dstack([l*1.25,l*.42,l*1.75]); im[...,:3]=np.clip(np.where(w,pk,f[...,:3]*.7),0,255); put(f'bloom{k}',im,rd(f'/tmp/cards/{s}_n.png'),x,4,1,1)
cv2.imwrite(OUT+'flora_c.webp',C,[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(OUT+'flora_n.webp',Nn,[cv2.IMWRITE_WEBP_QUALITY,84]); print({k:os.path.getsize(OUT+k)//1024 for k in('flora_c.webp','flora_n.webp')})
# ------------------------------------------------------------------ meshes. y is up in the game, so x,y,z here are already game axes
pk=Pack(); R=random.Random(7); NR=np.random.default_rng(7)
class M:
    def __init__(s): s.P=[];s.N=[];s.U=[];s.C=[];s.I=[]
    def quad(s,c,right,up,cl,nrm,ao=1,sway=1,flip=False,bend=0,seg=1):
        x,y,w,h=cell[cl]; b=len(s.P); c=np.asarray(c,float); right=np.asarray(right,float); up=np.asarray(up,float); f=np.cross(right,up); f/=np.linalg.norm(f)+1e-9
        for j in range(seg+1):
            for i in range(2):
                u=i if not flip else 1-i; v=j/seg; s.P.append(c+right*(i*2-1)+up*(v*2-1)+f*bend*(v*v)); s.N.append(nrm+f*.25*np.sign(np.dot(f,nrm)+1e-6)); s.U.append((x+w*u,y+h*(1-v))); s.C.append((ao,sway,1,R.random()))
        for j in range(seg): a=b+j*2; s.I+=[a,a+1,a+3,a,a+3,a+2]
    def tube(s,pts,rad,cl,n=8,vr=3.0,ao0=.5,sway=0):
        x,y,w,h=cell[cl]; pts=np.asarray(pts,float); b=len(s.P); L=0
        for k,p in enumerate(pts):
            t=pts[min(k+1,len(pts)-1)]-pts[max(k-1,0)]; t/=np.linalg.norm(t); a=np.cross(t,[0,0,1] if abs(t[2])<.9 else [1,0,0]); a/=np.linalg.norm(a); c=np.cross(t,a); L+=0 if k==0 else np.linalg.norm(p-pts[k-1]); v=(L/vr)%2; v=v if v<=1 else 2-v
            for i in range(n+1): q=2*math.pi*i/n; d=a*math.cos(q)+c*math.sin(q); s.P.append(p+d*rad[k]); s.N.append(d); u=(i/n)*2; u=u if u<=1 else 2-u; s.U.append((x+w*u,y+h*v)); s.C.append((min(1,ao0+.12*k),sway*(k/len(pts))**2,0,.5))
        for k in range(len(pts)-1):
            for i in range(n): a=b+k*(n+1)+i; s.I+=[a,a+1,a+n+2,a,a+n+2,a+n+1]
    def raw(s,P,N,U,I,cl,ao=1,sway=0,leaf=0):
        x,y,w,h=cell[cl]; b=len(s.P); U=np.asarray(U); s.P+=list(P); s.N+=list(N); s.U+=[(x+w*(u%1.0001),y+h*(1-(v%1.0001))) for u,v in U]; hh=max(1e-3,max(p[1] for p in P)); s.C+=[(ao,sway*max(0,p[1]/hh)**2,leaf,.5) for p in P]; s.I+=[b+int(i) for i in I]
    def save(s,name,**e): P=np.array(s.P); pk.add(name,P,s.N,s.U,s.C,s.I,dict(h=round(float(P[:,1].max()),2),r=round(float(np.hypot(P[:,0],P[:,2]).max()),2),**e))
def foliage(m,pts,centre,size,cells,outer,aoR,sway=1,flat=0,droop=0): # leaf clusters, lit as one soft ball
    for p in pts:
        d=(p-centre)/outer; r=np.linalg.norm(d); n=d/(r+1e-6); n=np.array([n[0],n[1]*.8+.35,n[2]]); a=R.random()*6.28; tilt=R.uniform(-.7,.7) if not flat else R.uniform(1.0,1.45); rt=np.array([math.cos(a),0,math.sin(a)]); up=np.array([-math.sin(a)*math.sin(tilt),math.cos(tilt),math.cos(a)*math.sin(tilt)]); s=size*R.uniform(.75,1.2); m.quad(p,rt*s,up*s,R.choice(cells),n,ao=min(1,.32+.68*max(0,r)**aoR),sway=.35+.65*min(1,r),flip=R.random()<.5)
def gltf(path,name): bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=path); return [o for o in bpy.data.objects if o.type=='MESH']
nm_weld=[0]
def grab(o,ratio=None,mats=None,target=None,loc=True,cut=None):
    import bmesh
    if mats is not None or cut is not None:
        bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if (mats is not None and f.material_index not in mats) or (cut and not cut(f.calc_center_median()))],context='FACES'); bm.to_mesh(o.data); bm.free()
    bpy.context.view_layer.objects.active=o; n=len(o.data.polygons)
    if nm_weld[0]: bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0008); bm.to_mesh(o.data); bm.free()
    if target and n>target: md=o.modifiers.new('d','DECIMATE'); md.ratio=target/n; bpy.ops.object.modifier_apply(modifier='d')
    me=o.data; me.calc_loop_triangles(); T=np.array([t.loops[:] for t in me.loop_triangles]); uv=np.empty(len(me.loops)*2); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); vi=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); nr=np.empty(len(me.loops)*3); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)
    key=np.concatenate([vi[:,None],np.round(uv*4096),np.round(nr*6)],1); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); g=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1); return g(co[vi[ix]]),g(nr[ix]),uv[ix],inv.ravel()[T].ravel()
# scanned trees: the real trunk, with leaf clusters where the real leaves were
for src,nm,cells,k,sz,tk in (('island_tree_01','olive',['olive0','olive1','olive3'],170,.50,'trunkA'),('island_tree_02','scrubtree',['scrub0','scrub1','scrub2'],140,.46,'trunkB')):
    o=gltf(f'{M2}{src}/1k/{src}_1k.gltf',src)[0]; ms=[x.name for x in o.data.materials]; lf=[i for i,x in enumerate(ms) if 'leaves' in x][0]; n=len(o.data.polygons); c=np.empty(n*3); o.data.polygons.foreach_get('center',c); c=c.reshape(-1,3); mi=np.empty(n,int); o.data.polygons.foreach_get('material_index',mi); L=c[mi==lf]; L=np.stack([L[:,0],L[:,2],-L[:,1]],1); L=L[NR.choice(len(L),20000)]
    _,_,cen=cv2.kmeans(L.astype(np.float32),k,None,(3,12,.01),1,cv2.KMEANS_PP_CENTERS); P,N,Uv,I=grab(o,mats=[i for i,x in enumerate(ms) if x==src],target=1500); m=M(); m.raw(P,N,Uv,I,tk,ao=.8); ct=cen.mean(0); foliage(m,cen,ct,sz,cells,np.ptp(cen,0)/2+.2,1.1); foliage(m,cen[::3]*[1.04,1.03,1.04],ct,sz*.8,cells,np.ptp(cen,0)/2+.2,1.1); m.save(nm)
def limb(m,a,b,r0,r1,cl,wob=.1,n=7,seg=5,vr=2.5): a,b=np.array(a,float),np.array(b,float); L=np.linalg.norm(b-a); pts=[a+(b-a)*t+np.array([R.uniform(-1,1),R.uniform(-.3,.3),R.uniform(-1,1)])*wob*L*.18*math.sin(math.pi*t) for t in np.linspace(0,1,seg)]; m.tube(pts,[r0+(r1-r0)*t for t in np.linspace(0,1,seg)],cl,n=n,vr=vr); return pts
# jungle tree
for q in range(2):
    m=M(); h=9+q*2.5; limb(m,(0,-.4,0),(.5,h*.72,.2),.42,.2,'bark',.12,9,7,4)
    for b in range(5): a=b*1.256+R.random(); m.tube([(math.cos(a)*1.15,-.2,math.sin(a)*1.15),(math.cos(a)*.5,.5,math.sin(a)*.5),(math.cos(a)*.18,1.7,math.sin(a)*.18)],[.13,.16,.1],'bark',n=5)
    cs=[]; 
    for b in range(8): a=b*.785+R.random()*.5; rr=R.uniform(1.8,3.6); y=h*R.uniform(.66,.95); limb(m,(.4,h*.55+b*.12,.15),(math.cos(a)*rr,y,math.sin(a)*rr),.12,.04,'bark',.3,5,4); cs.append(np.array([math.cos(a)*rr,y+.2,math.sin(a)*rr]))
    cs.append(np.array([.4,h*1.0,.2])); pts=np.concatenate([c+NR.normal(size=(34,3))*[.95,.60,.95] for c in cs]); foliage(m,pts,np.array([.3,h*.74,.1]),.92,['scrub0','scrub1','scrub2','olive1'] if q==0 else ['olive0','scrub1','leafy2','olive3'],np.array([4.4,h*.36,4.4]),1.0); m.save(f'jungle{q}')
# palms
def frond(m,base,az,el,L,cl,curl=1.1,w=.52,ao=1):
    x,y,wd,ht=cell[cl]; d=np.array([math.cos(az),0,math.sin(az)]); s=np.array([-d[2],0,d[0]]); n=9; p=np.array(base,float); a=el; b=len(m.P)
    for i in range(n+1):
        u=i/n; t=d*math.cos(a)+np.array([0,math.sin(a),0]); nn=np.cross(s,t); nn*=np.sign(nn[1]) if abs(nn[1])>.02 else 1; vee=.40*w*(1-.3*u)
        for k,j in enumerate((-1,0,1)): m.P.append(p+s*j*w-nn*abs(j)*vee); m.N.append(nn+s*j*.35+np.array([0,.3,0])); m.U.append((x+wd*u,y+ht*(.5-.5*j))); m.C.append((ao*(.6+.4*u),.15+.85*u,1,R.random()))
        p=p+t*L/n; a-=curl/n*(1+.8*u)
    for i in range(n):
        for k in range(2): q=b+i*3+k; m.I+=[q,q+1,q+4,q,q+4,q+3]
for q,(h,lean) in enumerate(((9.5,1.6),(7.0,2.8),(12.0,.8))):
    m=M(); T=[np.array([lean*(t**1.8),h*t,lean*.3*math.sin(t*2.4)]) for t in np.linspace(-.04,1,11)]; T[0][0]=0; m.tube(T,[.30 if k==0 else .21-.075*k/10 for k in range(11)],'barkpalm',n=8,vr=2.2); top=T[-1]
    for k in range(18): u=k/18; frond(m,top+np.array([0,.05,0]),k*2.399,1.15-1.75*u+R.uniform(-.1,.1),R.uniform(3.2,3.9),f'frond{k%2}',curl=1.0+.5*(1-u),ao=1-.35*u)
    for k in range(7): a=k*.9; c=top+np.array([math.cos(a)*.24,-.22,math.sin(a)*.24]); m.tube([c+[0,.13,0],c+[0,.08,0],c,c-[0,.09,0],c-[0,.14,0]],[.01,.09,.125,.09,.01],'bark',n=6)
    m.save(f'palm{q}')
m=M(); limb(m,(0,-.1,0),(.15,2.3,0),.17,.12,'barkpalm',.1,8,5)
for k in range(9): frond(m,(.15,2.3,0),k*2.399,1.25-1.35*k/9,R.uniform(1.9,2.6),'banana0',curl=1.2,w=.36)
m.save('banana')
# fir, cypress, umbrella pine
m=M(); limb(m,(0,-.3,0),(0,12.5,0),.26,.04,'bark',.03,7,6)
for y in np.linspace(1.4,12.4,22):
    rr=3.1*(1-y/13.2)**.85+.25; n=max(3,int(rr*3.4))
    for k in range(n): a=k/n*6.28+y*1.7; dn=np.array([math.cos(a),0,math.sin(a)]); c=dn*rr*.55+np.array([0,y-rr*.12,0]); s=np.array([-dn[2],0,dn[0]]); m.quad(c,s*rr*.42,(dn*.92-np.array([0,.36,0]))*rr*.62,R.choice(['fir0','fir1']),dn*.8+np.array([0,.75,0]),ao=.55+.45*(y/12),sway=.4); m.quad(c+[0,.1,0],dn*rr*.55,np.array([0,1,0])*rr*.28,R.choice(['fir0','fir1']),dn*.6+np.array([0,.6,0]),ao=.5+.45*(y/12),sway=.4)
m.save('fir')
m=M(); limb(m,(0,-.2,0),(0,2,0),.16,.12,'bark',.05,6,3); pts=np.array([[math.cos(a)*r*f,y,math.sin(a)*r*f] for y in np.linspace(.6,9,30) for r in [.95*math.sin(math.pi*min(1,(y+.8)/10.4))**.7+.08] for a,f in [(R.random()*6.28,R.uniform(.55,1)) for _ in range(6)]]); foliage(m,pts,np.array([0,4.6,0]),.62,['scrub0','scrub2','olive1'],np.array([1.1,5,1.1]),.8,sway=.4); m.save('cypress')
m=M(); T=limb(m,(0,-.3,0),(.9,6.4,.2),.34,.2,'bark',.25,8,7,3); cs=[]
for b in range(9): a=b*.7+R.random()*.3; rr=R.uniform(1.6,3.7); limb(m,T[-2 if b%2 else -1],(.9+math.cos(a)*rr,8+R.random()*.6,.2+math.sin(a)*rr),.11,.04,'bark',.25,5,4); cs.append(np.array([.9+math.cos(a)*rr,8.5+.5*(1-rr/4),.2+math.sin(a)*rr]))
cs.append(np.array([.9,9.1,.2])); pts=np.concatenate([c+NR.normal(size=(19,3))*[.95,.28,.95] for c in cs]); foliage(m,pts,np.array([.9,8,.2]),.85,['fir0','fir1','scrub1'],np.array([5,1.8,5]),.7); m.save('pine')
# bare tree, bushes, small plants
m=M(); 
def grow(a,d,L,r,k):
    b=a+d*L; limb(m,a,b,r,r*.6,'log' if k>2 else 'bark',.35,6 if k>1 else 4,4)
    if k==0: return
    for _ in range(3 if k>1 else 2): e=d+np.array([R.uniform(-1,1),R.uniform(-.25,.7),R.uniform(-1,1)])*.85; grow(b,e/np.linalg.norm(e),L*R.uniform(.55,.8),r*.58,k-1)
grow(np.array([0,-.2,0.]),np.array([.1,1,.05]),2.1,.22,4); m.save('dead')
def bush(name,cells,n,sz,rx,ry,extra=None): m=M(); pts=np.array([[math.cos(a)*r*rx,.1+ry*abs(R.gauss(.5,.28)),math.sin(a)*r*rx] for a,r in [(R.random()*6.28,math.sqrt(R.random())) for _ in range(n)]]); foliage(m,pts,np.array([0,ry*.25,0]),sz,cells,np.array([rx+.2,ry,rx+.2]),.8,sway=.5); m.save(name)
bush('bush',['scrub0','scrub1','olive1'],46,.55,1.2,1.2); bush('fatbush',['leafy0','heart0','leafy2'],40,.60,1.2,1.3); bush('bloom',['bloom0','bloom1','bloom0','leafy1'],46,.52,1.2,1.4); bush('ohia',['ohia0','ohia1','scrub1'],52,.60,1.3,2.1)
def cross(name,cells,w,h,n=3,sw=1,tilt=.12): 
    m=M()
    for k in range(n): a=k/n*math.pi+.2; c=np.array([R.uniform(-.12,.12)*w,h/2-.04,R.uniform(-.12,.12)*w]); t=R.uniform(-tilt,tilt); m.quad(c,np.array([math.cos(a),0,math.sin(a)])*w/2,np.array([-math.sin(a)*t,1,math.cos(a)*t])*h/2,cells[k%len(cells)],np.array([0,1,0.]),ao=1,sway=0); 
    P=np.array(m.P); m.C=[(.35+.65*min(1,max(0,p[1])/h*1.6),max(0,p[1])/h*sw,1,c[3]) for p,c in zip(P,m.C)]; m.save(name)
cross('grass',['grass0','grass1'],1.3,.62,3); cross('drygrass',['dry0','dry1'],1.3,.7,3); cross('cane',['cane0'],2.5,3.5,3); cross('bamboo',['bamboo0'],5,7.5,4,.6); cross('reed',['reed0'],1.7,2.2,3); cross('shrub',['bush0','bush1'],1.9,1.8,3,.5)
for src,cl,nm,ids in (('fern_02','fern','fern',('_b','_d')),('calathea_orbifolia_01','cala','cala',('_a',)),('anthurium_botany_01','anth','anth',('_b',))):
    for i in ids:
        L=gltf(f'{M1}{src}/1k/{src}_1k.gltf',src); o=[x for x in L if x.name.endswith(i)][0]; P,N,Uv,I=grab(o,target=1500); m=M(); m.raw(P*1.0,N+np.array([0,.8,0]),Uv,I,cl,ao=.9,sway=.5,leaf=1); m.save(nm+(i if len(ids)>1 else ''))
# agave: thick blue-green blades
m=M()
for k in range(26):
    a=k*2.399; e=1.35-1.15*k/26; L=.85; d=np.array([math.cos(a)*math.cos(e),math.sin(e),math.sin(a)*math.cos(e)]); s=np.array([-math.sin(a),0,math.cos(a)]); x,y,w,h=cell['banana0']; b=len(m.P); nn=np.cross(s,d); nn*=np.sign(nn[1]+1e-6)
    for i in range(6):
        u=i/5; hw=.085*(1-u**2.5)*(.7+.5*math.sin(u*3)); p=d*L*u+np.array([0,-.12*u*u,0])
        for j in(-1,0,1): m.P.append(p+s*j*hw+nn*abs(j)*.03); m.N.append(nn+s*j*.5); m.U.append((x+w*(.15+.6*u),y+h*(.5+.3*j))); m.C.append((.4+.6*u,.05*u,1,R.random()))
    for i in range(5):
        for j in range(2): q=b+i*3+j; m.I+=[q,q+1,q+4,q,q+4,q+3]
m.save('agave')
import json; pk.idx['_cells']={k:[round(v,5) for v in c] for k,c in cell.items()}
idx=dict(pk.idx); cells=pk.idx.pop('_cells'); json.dump(cells,open(OUT+'flora_cells.json','w')); pk.save(OUT+'flora.bin')
# ------------------------------------------------------------------ rocks
nm_weld[0]=1; rp=Pack(); RW=1024; A=np.zeros((RW*2,RW*4,3),np.uint8); B=A.copy()
def rock(src,nm,x,y,tgts,cut=None,recentre=True,texonly=False):
    if not texonly:
        t=f'{M1}{src}/1k/textures/{src}_'; A[y*RW:(y+1)*RW,x*RW:(x+1)*RW]=cv2.resize(rd(t+'diff_1k.jpg'),(RW,RW)); B[y*RW:(y+1)*RW,x*RW:(x+1)*RW]=cv2.resize(rd(t+'nor_gl_1k.jpg'),(RW,RW))
    for l,tg in enumerate(tgts):
        o=gltf(f'{M1}{src}/1k/{src}_1k.gltf',src)[0]; P,N,Uv,I=grab(o,target=tg,cut=cut)
        if recentre: P=P-[(P[:,0].min()+P[:,0].max())/2,P[:,1].min(),(P[:,2].min()+P[:,2].max())/2]
        uv=np.stack([(x+np.clip(Uv[:,0],0,1))/4,(y+1-np.clip(Uv[:,1],0,1))/2],1); hh=np.ptp(P[:,1]); ao=np.clip(.45+.55*P[:,1]/(hh*.5),0,1); rp.add(f'{nm}{l}',P,N,uv,np.stack([ao,ao*0,ao*0,ao*0+.5],1),I,dict(h=round(float(P[:,1].max()),2),r=round(float(np.hypot(P[:,0],P[:,2]).max()),2)))
rock('boulder_01','boulder',0,0,(1800,260)); rock('coast_rocks_05','rocks',1,0,(3200,420)); rock('coastal_cliff_02','cliff',2,0,(5200,700)); rock('coast_land_rocks_02','outcrop',3,0,(3200,500)); rock('dead_tree_trunk_02','logm',0,1,(900,200))
for k,(a,b) in enumerate(((-46,-16),(-16,14),(14,46))): rock('coastal_cliff_01',f'crag{k}_',1,1,(3000,420),cut=lambda c,a=a,b=b:a<c.x<b,texonly=k>0)
rp.save(OUT+'rocks.bin'); cv2.imwrite(OUT+'rocks_c.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(OUT+'rocks_n.webp',B,[cv2.IMWRITE_WEBP_QUALITY,82]); print({k:os.path.getsize(OUT+k)//1024 for k in os.listdir(OUT)})
