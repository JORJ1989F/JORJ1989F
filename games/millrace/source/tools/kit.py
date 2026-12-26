# Millrace. Produced by Jack Orville Rose Jr. The modelling kit: every wall, girder, gear and gauge in the game is built from these shapes.
import numpy as np, json, gzip, struct, math
A=lambda *a:np.array(a,np.float64)
# name: (metres per repeat, metalness, base roughness)
MATS=dict(brick=(1.15,0,.86),soot=(1.3,0,.84),tile=(1.25,0,.22),worn=(3.2,0,.55),conc=(2.6,0,.78),stain=(3.4,0,.5),quarry=(1.7,0,.42),plank=(1.7,0,.6),oldplank=(1.9,0,.8),weather=(2.0,0,.82),beam=(1.2,0,.78),oak=(1.2,0,.45),green=(2.2,.25,.42),blue=(2.2,.25,.42),paint=(1.6,.15,.4),steel=(1.4,1,.34),iron=(1.7,.75,.5),rust=(1.5,.55,.68),rustsolid=(1.3,.2,.85),chequer=(1.0,.9,.42),corr=(1.5,.7,.5),brass=(.7,1,.26),canvas=(1.5,0,.9),plaster=(2.6,0,.85),hazard=(1.0,.1,.5),dirt=(3.2,0,.95),snow=(3.0,0,.7),slate=(1.6,0,.7),grate=(.7,.8,.5),rubber=(.9,0,.85),glow=(1,0,.5))
MN=list(MATS); MI={k:i for i,k in enumerate(MN)}
def rotm(yaw=0,pitch=0,roll=0):
    cy,sy,cx,sx,cz,sz=math.cos(yaw),math.sin(yaw),math.cos(pitch),math.sin(pitch),math.cos(roll),math.sin(roll)
    return A([cy,0,sy],[0,1,0],[-sy,0,cy])@A([1,0,0],[0,cx,-sx],[0,sx,cx])@A([cz,-sz,0],[sz,cz,0],[0,0,1])
def basis(d): # a frame whose y axis runs along d
    d=np.asarray(d,float); d=d/np.linalg.norm(d); u=A(1,0,0) if abs(d[1])>.9 else A(0,1,0); x=np.cross(u,d); x/=np.linalg.norm(x); z=np.cross(x,d); return np.stack([x,d,z],1)
class Kit:
    def __init__(s,name=''): s.name=name; s.p=[];s.n=[];s.uv=[];s.lm=[];s.c=[];s.mt=[];s.ix=[];s.nv=0; s.charts=[]; s.R=[np.eye(3)]; s.O=[np.zeros(3)]; s.col=[]; s.rng=np.random.default_rng(7); s.gt=[]
    # placing things
    def at(s,x=0,y=0,z=0,yaw=0,pitch=0,roll=0): 
        k=s
        class C:
            def __enter__(c): k.O.append(k.O[-1]+k.R[-1]@A(x,y,z)); k.R.append(k.R[-1]@rotm(yaw,pitch,roll)); return k
            def __exit__(c,*a): k.O.pop(); k.R.pop()
        return C()
    def w(s,p): return (np.asarray(p,float)@s.R[-1].T)+s.O[-1]
    def solid(s,c,size,yaw=0,tag=None): # something to bump into, in the current frame
        o=s.w(A(*c)); f=s.R[-1]@A(0,0,1); y=math.atan2(f[0],f[2])+yaw; s.col.append([*np.round(o,3).tolist(),*[round(float(v)/2,3) for v in size],round(y,4)]+([tag] if tag else []))
    def raw(s,P,N,uv,mat,tint,ch,lu,I):
        P=np.asarray(P,float).reshape(-1,3); N=np.asarray(N,float).reshape(-1,3); n=len(P); s.p.append(P@s.R[-1].T+s.O[-1]); N=N@s.R[-1].T; s.n.append(N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)); s.uv.append(np.asarray(uv,float).reshape(-1,2)/MATS[mat][0]); s.mt.append(np.full(n,MI[mat])); s.c.append(np.tile(np.asarray(tint,float),(n,1)))
        s.lm.append(np.concatenate([np.full((n,1),ch),np.asarray(lu,float).reshape(-1,2) if ch>=0 else np.zeros((n,2))],1)); s.ix.append(np.asarray(I).reshape(-1,3)+s.nv); s.nv+=n
    def chart(s,w,h,d=1.): s.charts.append((w*d,h*d)); return len(s.charts)-1
    def grid(s,P,N,uv,mat,tint=(1,1,1),size=None,den=1.,flip=False): # a sheet of nu by nv points
        P=np.asarray(P,float); nu,nv=P.shape[:2]; ch=-1; lu=None
        if size and min(size)>=.10: ch=s.chart(*size,den); lu=np.stack(np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij'),-1)
        a=(np.arange(nu-1)[:,None]*nv+np.arange(nv-1)).ravel(); q=np.stack([a,a+nv,a+nv+1,a,a+nv+1,a+1],1).reshape(-1,3)
        g=P.reshape(-1,3); nn=np.asarray(N,float).reshape(-1,3); f=np.cross(g[q[:,1]]-g[q[:,0]],g[q[:,2]]-g[q[:,0]]) # always face the way the normals point
        if (f*nn[q].sum(1)).sum()<0: q=q[:,::-1]
        s.raw(P,N,uv,mat,tint,ch,lu,q)
    def quad(s,o,u,v,mat,tint=(1,1,1),uvo=None,den=1.,nu=2,nv=2): # flat panel: corner, two edges, normal is u x v
        o,u,v=map(lambda q:np.asarray(q,float),(o,u,v)); a,b=np.linalg.norm(u),np.linalg.norm(v); n=np.cross(u,v); n/=np.linalg.norm(n); g=np.stack(np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij'),-1); P=o+g[...,:1]*u+g[...,1:]*v
        if uvo is None: W=P@s.R[-1].T+s.O[-1]; U=(s.R[-1]@u)/a; V=(s.R[-1]@v)/b; uv=np.stack([W@U,W@V],-1)
        else: uv=g*A(a,b)+A(*uvo)
        s.grid(P,np.tile(n,(nu,nv,1)),uv,mat,tint,(a,b),den)
    def box(s,c,size,mat='conc',tint=(1,1,1),b=.012,skip='',den=1.,turn=False,solid=False): # chamfered block. skip: any of xXyYzZ (low, high)
        c=np.asarray(c,float); h=np.asarray(size,float)/2; b=min(b,h.min()*.45); r0=s.rng.random(2)*3 if mat in('oak','plank','beam','oldplank','weather') else (0,0)
        F=[('X',0,1),('x',0,-1),('Y',1,1),('y',1,-1),('Z',2,1),('z',2,-1)]; K={}
        for nm,ax,sg in F:
            if nm in skip: continue
            i,j=[(1,2),(2,0),(0,1)][ax]
            if sg<0: i,j=j,i
            n=np.zeros(3); n[ax]=sg; o=c.copy(); o[ax]+=sg*h[ax]; u=np.zeros(3);u[i]=1; v=np.zeros(3); v[j]=1; hi,hj=h[i]-b,h[j]-b; P=np.stack([o-u*hi-v*hj,o-u*hi+v*hj,o+u*hi-v*hj,o+u*hi+v*hj]).reshape(2,2,3)
            # keep planks and bricks running the right way
            W=(P.reshape(-1,3)@s.R[-1].T+s.O[-1]) if not turn else P.reshape(-1,3)
            if mat in('brick','soot','tile','slate','corr') : 
                q=P.reshape(-1,3); uv=np.stack([q[:,2] if ax==0 else q[:,0],q[:,1] if ax!=1 else q[:,2]],1)+(s.O[-1]@s.R[-1])[[2 if ax==0 else 0,1 if ax!=1 else 2]]
            elif mat in('oak','plank','beam','oldplank','weather'):
                q=P.reshape(-1,3); lg=int(np.argmax(h)); e=[k for k in(0,1,2) if k!=ax]; a=lg if lg in e else e[0]; d=[k for k in e if k!=a][0]; uv=np.stack([q[:,d],q[:,a]],1) if mat not in('weather',) else np.stack([q[:,a],q[:,d]],1); uv=uv+r0
            else: q=P.reshape(-1,3)+s.O[-1]@s.R[-1]; uv=np.stack([q[:,i],q[:,j]],1)
            sz=(2*hi,2*hj); ch=-1; lu=None
            if min(sz)>=.10: ch=s.chart(*sz,den); lu=A([0,0],[0,1],[1,0],[1,1])
            s.raw(P,np.tile(n,(4,1)),uv,mat,tint,ch,lu,[[0,2,3],[0,3,1]]); K[nm]=(P,n,uv,ch,lu,u,v)
        if b<.004: 
            if solid: s.solid(c,size)
            return
        E=0
        for nm,(P,n,uv,ch,lu,u,v) in K.items(): # each face owns half the chamfers so the light carries round
            for (a,bb,d,o) in ((2,3,u,1),(0,1,-u,-1),(1,3,v,2),(0,2,-v,-2)):
                ax=int(np.argmax(np.abs(d))); on='xyz'[ax] if d[ax]<0 else 'XYZ'[ax]
                if on in K and 'XxYyZz'.index(on)<'XxYyZz'.index(nm): continue
                p0,p1=P.reshape(-1,3)[a],P.reshape(-1,3)[bb]; m=(n+d); q0,q1=p0+(d-n)*b,p1+(d-n)*b; n2=d if on in K else m
                g=np.stack([p0,p1,q0,q1]); I=[[0,2,3],[0,3,1]]; f=np.cross(g[2]-g[0],g[3]-g[0]); 
                if f@m<0: I=[[0,3,2],[0,1,3]]
                s.raw(g,[n,n,n2,n2],[uv[a],uv[bb],uv[a]+A(b,b),uv[bb]+A(b,b)],mat,tint,ch,None if ch<0 else [lu[a],lu[bb],lu[a],lu[bb]],I)
        if solid: s.solid(c,size)
    def cyl(s,a,b,r,mat='steel',tint=(1,1,1),seg=None,r2=None,caps='ab',den=1.):
        a,b=map(lambda q:np.asarray(q,float),(a,b)); r2=r if r2 is None else r2; L=np.linalg.norm(b-a); B=basis(b-a); R=max(r,r2); seg=seg or (32 if R>.5 else 24 if R>.2 else 16 if R>.07 else 10 if R>.025 else 7); t=np.linspace(0,2*np.pi,seg+1); D=np.stack([np.cos(t),np.zeros(seg+1),-np.sin(t)],1)@B.T
        P=np.stack([a+D*r,b+D*r2],1); sl=(r-r2)/L; N=np.stack([D+B[:,1]*sl]*2,1); uv=np.stack(np.broadcast_arrays((t*R)[:,None],A(0,L)),-1); s.grid(P,N,uv,mat,tint,(2*np.pi*R,L),den)
        for k,(c,rr,sg) in dict(a=(a,r,-1),b=(b,r2,1)).items():
            if k in caps and rr>.004: s.disc(c,B[:,1]*sg,rr,mat,tint,seg,den=den)
    def disc(s,c,n,r,mat,tint=(1,1,1),seg=20,r0=0,den=1.):
        B=basis(n); t=np.linspace(0,2*np.pi,seg+1); D=np.stack([np.cos(t),-np.sin(t)],1); c=np.asarray(c,float); rs=[r0,r]; P=np.stack([c+(D*q)@B[:,[0,2]].T for q in rs],1); uv=np.stack([D*q for q in rs],1); ch=-1; lu=None
        if r>=.07: ch=s.chart(2*r,2*r,den); lu=np.clip(uv/r*.5+.5,0,1)
        a=np.arange(seg)*2; I=np.stack([a,a+1,a+3,a,a+3,a+2],1).reshape(-1,3); g=P.reshape(-1,3); f=np.cross(g[I[0,1]]-g[I[0,0]],g[I[0,2]]-g[I[0,0]]) if r0>0 else np.cross(g[1]-g[0],g[3]-g[0])
        if f@np.asarray(n,float)<0: I=I[:,::-1]
        s.raw(P,np.tile(np.asarray(n,float),(len(g),1)),uv,mat,tint,ch,lu,I)
    def tube(s,pts,r,mat='steel',tint=(1,1,1),seg=None,den=1.,caps=False,closed=False):
        p=np.asarray(pts,float); seg=seg or (16 if r>.09 else 10 if r>.03 else 7); T=np.gradient(p,axis=0)
        if closed: T[0]=T[-1]=p[1]-p[-2]
        T/=np.linalg.norm(T,axis=1,keepdims=True); u=A(0,1,0) if abs(T[0][1])<.9 else A(1,0,0); X=[]
        for k in T: x=u-k*(u@k); x/=np.linalg.norm(x); X.append(x); u=x
        X=np.array(X); Y=np.cross(T,X); t=np.linspace(0,2*np.pi,seg+1); D=X[:,None]*np.cos(t)[None,:,None]+Y[:,None]*np.sin(t)[None,:,None]; rr=np.broadcast_to(np.asarray(r,float).reshape(-1,1,1) if np.ndim(r) else r,(len(p),1,1)); P=p[:,None]+D*rr; l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]); R=float(np.max(r)); uv=np.stack(np.broadcast_arrays((t*R)[None],l[:,None]),-1)
        s.grid(P,D,uv,mat,tint,(l[-1],2*np.pi*R),den,flip=True)
        if caps: s.disc(p[0],-T[0],float(np.ravel(rr)[0]),mat,tint,seg); s.disc(p[-1],T[-1],float(np.ravel(rr)[-1]),mat,tint,seg)
    def pipe(s,pts,r,mat='iron',tint=(1,1,1),bend=2.2,flanges=True): # straight runs with swept elbows and bolted flanges
        p=[np.asarray(q,float) for q in pts]; O=[p[0]]
        for i in range(1,len(p)-1):
            a,b,c=p[i-1],p[i],p[i+1]; d1=(a-b)/np.linalg.norm(a-b); d2=(c-b)/np.linalg.norm(c-b); k=min(r*bend,np.linalg.norm(a-b)*.45,np.linalg.norm(c-b)*.45); q0,q1=b+d1*k,b+d2*k
            for t in np.linspace(0,1,7): O.append((1-t)**2*q0+2*t*(1-t)*b+t*t*q1)
            if flanges and r>.05: s.cyl(q0+d1*.02,q0-d1*.02,r*1.45,mat,tint); s.cyl(q1+d2*.02,q1-d2*.02,r*1.45,mat,tint)
        O.append(p[-1]); s.tube(O,r,mat,tint)
        if flanges and r>.05:
            for i in range(len(p)-1):
                L=np.linalg.norm(p[i+1]-p[i]); d=(p[i+1]-p[i])/L
                for k in range(1,int(L//3)+1): m=p[i]+d*min(L*.5 if L<6 else k*3,L-.5); s.cyl(m-d*.045,m+d*.045,r*1.45,mat,tint); [s.cyl(m-d*.06+q,m+d*.06+q,.014,'steel',seg=6) for q in s.ring(d,r*1.25,8)]
    def ring(s,d,r,n): B=basis(d); return [B[:,0]*math.cos(t)*r+B[:,2]*math.sin(t)*r for t in np.arange(n)*2*np.pi/n]
    def lathe(s,prof,mat='iron',tint=(1,1,1),seg=32,o=(0,0,0),axis=(0,1,0),den=1.,smooth=True): # profile of (radius, height)
        q=np.asarray(prof,float); B=basis(axis); t=np.linspace(0,2*np.pi,seg+1); R=q[:,0].max(); l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))])
        if smooth: T=np.gradient(q,axis=0); idx=np.arange(len(q)); Q=q; Tn=T
        else: Q=np.repeat(q,2,0)[1:-1]; d=np.diff(q,axis=0); Tn=np.repeat(d,2,0); l=np.repeat(l,2)[1:-1]
        Tn=Tn/np.maximum(np.linalg.norm(Tn,axis=1,keepdims=True),1e-9); nr,ny=Tn[:,1],-Tn[:,0]; C=np.stack([np.cos(t),-np.sin(t)],1); L=np.stack([np.stack([Q[:,0]*c[0],Q[:,1],Q[:,0]*c[1]],1) for c in C]); N=np.stack([np.stack([nr*c[0],ny,nr*c[1]],1) for c in C]); uv=np.stack(np.broadcast_arrays((t*R)[:,None],l[None]),-1)
        M=np.stack([B[:,0],B[:,1],B[:,2]],1); s.grid(L@M.T+np.asarray(o,float),N@M.T,uv,mat,tint,(2*np.pi*R*.8,l[-1]),den)
    def extrude(s,poly,o,x,y,L,mat='iron',tint=(1,1,1),caps=True,den=1.,smooth=False): # 2D outline pushed along x cross y
        q=np.asarray(poly,float); 
        if np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1])<0: q=q[::-1]
        o,x,y=map(lambda v:np.asarray(v,float),(o,x,y)); x=x/np.linalg.norm(x); y=y/np.linalg.norm(y); z=np.cross(x,y); q2=np.roll(q,-1,0); e=q2-q; el=np.linalg.norm(e,axis=1); en=np.stack([e[:,1],-e[:,0]],1)/np.maximum(el[:,None],1e-9)
        if smooth: vn=en+np.roll(en,1,0); vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); na,nb=vn,np.roll(vn,-1,0)
        else: na=nb=en
        c=np.concatenate([[0],np.cumsum(el)]); W3=lambda v:v[:,:1]*x+v[:,1:]*y; a,b=o+W3(q),o+W3(q2); P=np.stack([a,a+z*L,b,b+z*L],1); N=np.stack([W3(na)]*2+[W3(nb)]*2,1); uv=np.stack([np.stack([c[:-1],0*el],1),np.stack([c[:-1],0*el+L],1),np.stack([c[1:],0*el],1),np.stack([c[1:],0*el+L],1)],1); ch=-1; lu=None
        if c[-1]>.28 and L>.1: ch=s.chart(c[-1],L,den); lu=uv/A(c[-1],L)
        k=np.arange(len(q))*4; s.raw(P,N,uv,mat,tint,ch,lu,np.stack([k,k+2,k+3,k,k+3,k+1],1).reshape(-1,3))
        if caps:
            tri=earclip(q); lo,hi=q.min(0),q.max(0); sz=hi-lo
            for zz,sg in((0,-1),(L,1)):
                ch=-1;lu=None
                if sz.min()>.1: ch=s.chart(*sz,den); lu=(q-lo)/sz
                s.raw(o+W3(q)+z*zz,np.tile(z*sg,(len(q),1)),q,mat,tint,ch,lu,tri if sg>0 else tri[:,::-1])
    def ibeam(s,a,b,w=.16,h=.28,t=.018,mat='iron',tint=(1,1,1),up=(0,1,0)):
        a,b=np.asarray(a,float),np.asarray(b,float); d=b-a; L=np.linalg.norm(d); d/=L; up=np.asarray(up,float); y=up-d*(up@d); y/=np.linalg.norm(y); x=np.cross(y,d); W,H=w/2,h/2; T=t; s.extrude([(-W,-H),(W,-H),(W,-H+T),(T/2,-H+T),(T/2,H-T),(W,H-T),(W,H),(-W,H),(-W,H-T),(-T/2,H-T),(-T/2,-H+T),(-W,-H+T)],a,x,y,L,mat,tint)
    def rod(s,a,b,w=.05,mat='iron',tint=(1,1,1),d=None): # a square bar between two points
        a,b=np.asarray(a,float),np.asarray(b,float); B=basis(b-a); d=d or w; s.extrude([(-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2)],a,B[:,2],B[:,0],np.linalg.norm(b-a),mat,tint,caps=True)
    def bolt(s,p,n,r=.016,mat='steel',tint=(1,1,1)): p,n=np.asarray(p,float),np.asarray(n,float); s.cyl(p,p+n*r*.9,r,mat,tint,seg=6,caps='b')
    def rivets(s,a,b,n,k,r=.014,mat='iron',tint=(1,1,1)):
        a,b=np.asarray(a,float),np.asarray(b,float)
        for i in range(k): p=a+(b-a)*(i/(max(1,k-1))); q=np.asarray(n,float); s.lathe([(r,0),(r*.8,r*.45),(0.0001,r*.65)],mat,tint,6,p,q)
    def gear(s,c,n,r,teeth,w=.06,mat='brass',tint=(1,1,1),hub=.22,spokes=5,bore=.06,den=1.): # r is the pitch radius
        B=basis(n); m=2*r/teeth; ro,ri=r+m*.9,r-m*1.1; q=[]
        for i in range(teeth):
            a=i*2*np.pi/teeth; p=2*np.pi/teeth
            for f,R in((-.29,ri),(-.24,r-m*.2),(-.12,ro),(.12,ro),(.24,r-m*.2),(.29,ri)): q.append((R*math.cos(a+f*p),R*math.sin(a+f*p)))
        c=np.asarray(c,float); N=B[:,1]; o=c-N*w/2; rim=ri-max(.02,r*.13) if spokes else hub*r; x,y=B[:,2],B[:,0]; q=np.array(q); e=np.roll(q,-1,0)-q; s.extrude(q,o,x,y,w,mat,tint,caps=False,den=den)
        cir=lambda R,k:np.stack([np.cos(k),np.sin(k)],1)*R; k=np.arctan2(q[:,1],q[:,0])
        for zz,sg in((0,-1),(w,1)): # rim faces
            In=cir(rim,k); P=np.concatenate([q,In]); n0=len(q); i=np.arange(n0); j=(i+1)%n0; I=np.stack([i,j,j+n0,i,j+n0,i+n0],1).reshape(-1,3); I=I if sg>0 else I[:,::-1]; s.raw(o+P[:,:1]*x+P[:,1:]*y+N*zz,np.tile(N*sg,(len(P),1)),P,mat,tint,-1,None,I)
        if spokes:
            s.cyl(c+N*w/2,c-N*w/2,rim,mat,tint,seg=36,caps=''); s.ix[-1]=s.ix[-1][:,::-1]; s.n[-1]=-s.n[-1]
            s.cyl(c-N*w*.62,c+N*w*.62,hub*r,mat,tint,seg=20)
            for i in range(spokes): a=2*np.pi*i/spokes; d=x*math.cos(a)+y*math.sin(a); t=np.cross(N,d); s.extrude([(-.07*r,-w*.28),(.07*r,-w*.28),(.07*r,w*.28),(-.07*r,w*.28)],c+d*hub*r*.8,t,N,rim-hub*r*.75,mat,tint,caps=False)
        s.cyl(c-N*w*.8,c+N*w*.8,bore*r+.006,'steel',seg=12)
    def finish(s):
        s.P=np.concatenate(s.p).astype(np.float32); s.N=np.concatenate(s.n).astype(np.float32); s.UV=np.concatenate(s.uv).astype(np.float32); s.LM=np.concatenate(s.lm); s.C=np.concatenate(s.c); s.M=np.concatenate(s.mt).astype(np.uint8); s.I=np.concatenate(s.ix).astype(np.uint32); return s
    def pack(s,res,den): # shelf packing of every chart into one light sheet
        n=len(s.charts); c=np.array(s.charts,float).reshape(-1,2); wh=np.maximum(np.ceil(c*den),2).astype(int); wh=np.minimum(wh,res-4); sw=wh[:,0]<wh[:,1]; W=np.where(sw,wh[:,1],wh[:,0])+3; H=np.where(sw,wh[:,0],wh[:,1])+3; o=np.lexsort((-W,-H)); X=np.zeros(n,int);Y=np.zeros(n,int); x=y=sh=0
        for i in o:
            if x+W[i]>res: y+=sh; x=0; sh=0
            if sh==0: sh=H[i]
            X[i],Y[i]=x,y; x+=W[i]
        if y+sh>res: return None
        ch=s.LM[:,0].astype(int); u,v=s.LM[:,1],s.LM[:,2]; k=np.maximum(ch,0); a=np.where(sw[k],v,u); b=np.where(sw[k],u,v); w=W[k]-3; h=H[k]-3; U=(X[k]+1+.5+a*(w-1))/res; V=(Y[k]+1+.5+b*(h-1))/res; s.L=np.where((ch<0)[:,None],-1,np.stack([U,V],1)).astype(np.float32); return (y+sh)/res
def earclip(q):
    n=len(q); V=list(range(n)); T=[]; cr=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]); g=0
    while len(V)>3 and g<9999:
        g+=1
        for i in range(len(V)):
            a,b,c=V[i-1],V[i],V[(i+1)%len(V)]; A_,B_,C_=q[a],q[b],q[c]
            if cr(A_,B_,C_)<=1e-12: continue
            if any(cr(A_,B_,q[k])>=-1e-12 and cr(B_,C_,q[k])>=-1e-12 and cr(C_,A_,q[k])>=-1e-12 for k in V if k not in(a,b,c)): continue
            T.append((a,b,c)); V.pop(i); break
        else: V.pop()
    if len(V)==3: T.append(tuple(V))
    return np.array(T)
def write(path,kits,meta=None): # quantised, gzipped geometry
    H=dict(meta=meta or {},parts=[]); B=b''
    for name,k in kits.items():
        if not hasattr(k,'P'): 
            if not k.p: continue
            k.finish()
        lo,hi=k.P.min(0),k.P.max(0); sc=np.maximum(hi-lo,1e-4); q=np.round((k.P-lo)/sc*65535).astype(np.uint16); n=len(q); L=getattr(k,'L',None); at=len(B); I=k.I.astype(np.uint32)
        tint=np.clip(np.round(np.sqrt(np.clip(k.C,0,4)/4)*255),0,255).astype(np.uint8)
        blob=np.concatenate([q,np.zeros((n,1),np.uint16)],1).tobytes()+np.concatenate([np.round(k.N*127).astype(np.int8),np.zeros((n,1),np.int8)],1).tobytes()+k.UV.astype(np.float32).tobytes()+np.concatenate([tint,k.M[:,None]],1).tobytes()
        if L is not None: blob+=np.where(L<0,65535,np.round(np.clip(L,0,.9999)*65535)).astype(np.uint16).tobytes()
        blob+=I.tobytes(); blob+=b'\0'*((-len(blob))%8); B+=blob; H['parts'].append(dict(name=name,at=at,v=n,i=I.size,lm=L is not None,lo=lo.round(4).tolist(),sc=sc.round(5).tolist(),pivot=getattr(k,'pivot',None),info=getattr(k,'info',None)))
    j=json.dumps(H,separators=(',',':')).encode(); j+=b' '*((-len(j)-4)%8); d=struct.pack('<I',len(j))+j+B
    with open(path,'wb') as f: f.write(gzip.compress(d,8,mtime=0))
    return len(d)
