# Heron Knights. Produced by Jack Orville Rose Jr. Soft-toy kit: shapes, stitches, button eyes, felt feathers, bones.
import numpy as np, ctypes, json, os, struct
H=os.path.dirname(os.path.abspath(__file__)); C=ctypes.CDLL(H+'/sdf.so'); fp=ctypes.POINTER(ctypes.c_float); ip=ctypes.POINTER(ctypes.c_int)
V=lambda *a:np.array(a,float)
def hexc(c): return ((c>>16)&255,(c>>8)&255,c&255)
def rot(rx=0,ry=0,rz=0):
    cx,sx,cy,sy,cz,sz=np.cos(rx),np.sin(rx),np.cos(ry),np.sin(ry),np.cos(rz),np.sin(rz)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
def to(d): # rotation taking +y to d
    d=np.asarray(d,float); d=d/np.linalg.norm(d); y=V(0,1,0); v=np.cross(y,d); c=y@d
    if c<-.9999: return np.diag([1.,-1.,-1.])
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
class Toy:
    def __init__(s): s.P=[]; s.cols=[]; s.ci={}; s.bones=[]; s.bi={}; s.X=[]; s.bn=None
    def bone(s,name,parent,pos): s.bi[name]=len(s.bones); s.bones.append(dict(n=name,p=s.bi[parent] if parent else -1,o=[round(float(x),4) for x in pos])); s.bn=name; return s
    def c(s,col,fur=1.,rough=1.,glow=0.,metal=0.):
        k=(col,fur,rough,glow,metal)
        if k not in s.ci: s.ci[k]=len(s.cols); s.cols.append(k)
        return s.ci[k]
    def _p(s,t,op,k,b,col,bias,a,bb,r,m): s.P.append([t,op,k,s.bi[b or s.bn] if op!=2 else 0,col,bias,*a,*bb,*r,*np.asarray(m).T.reshape(-1)]); return s
    def ell(s,p,r,col,b=None,k=.06,R=None,op=0,bias=0,**m): r=(r,r,r) if np.isscalar(r) else r; return s._p(0,op,k,b,s.c(col,**m),bias,p,(0,0,0),r,(R if R is not None else np.eye(3)))
    def cone(s,a,b2,ra,rb,col,b=None,k=.05,op=0,bias=0,**m): return s._p(1,op,k,b,s.c(col,**m),bias,a,b2,(ra,rb,0),np.eye(3))
    def box(s,p,h,rd,col,b=None,k=.03,R=None,op=0,bias=0,**m): return s._p(2,op,k,b,s.c(col,**m),bias,p,(rd,0,0),h,(R if R is not None else np.eye(3)))
    def tor(s,p,R0,r,col,b=None,k=.03,R=None,op=0,bias=0,**m): return s._p(3,op,k,b,s.c(col,**m),bias,p,(0,0,0),(R0,r,0),(R if R is not None else np.eye(3)))
    def paint(s,p,r,col,R=None,**m): return s.ell(p,r,col,op=2,R=R,b=s.bones[0]['n'],**m)
    def path(s,pts,rad,col,bones,k=.05,**m):
        n=len(pts)-1
        for i in range(n): s.cone(pts[i],pts[i+1],rad[i],rad[i+1],col if np.isscalar(col) else col[i],b=bones[min(i,len(bones)-1)],k=k,**m)
        return s
    # ---- hard extras, kept out of the blend
    def tri(s,v,n,ix,col,b,W=None,ao=1.):
        v=np.asarray(v,float); n=np.asarray(n,float); ci=s.c(*col) if isinstance(col,tuple) else s.c(col,0,.6)
        if W is None: bi=np.zeros((len(v),4),int); bi[:,0]=s.bi[b]; bw=np.zeros((len(v),4)); bw[:,0]=1
        else: bi,bw=W
        s.X.append((v,n,np.full(len(v),ci),bi,bw,np.full(len(v),ao) if np.isscalar(ao) else np.asarray(ao),np.asarray(ix).reshape(-1))); return s
    def ball(s,p,r,col,b=None,R=None,n=14):
        r=np.array([r]*3 if np.isscalar(r) else r,float); u,v=np.meshgrid(np.linspace(0,2*np.pi,n*2+1),np.linspace(0,np.pi,n+1)); d=np.stack([np.sin(v)*np.cos(u),np.cos(v),np.sin(v)*np.sin(u)],-1).reshape(-1,3); q=d*r; nn=d/r; nn/=np.linalg.norm(nn,axis=1)[:,None]; R=np.eye(3) if R is None else R
        ix=[]; w=n*2+1
        for i in range(n):
            for j in range(n*2): a=i*w+j; ix+=[a,a+1,a+w,a+1,a+w+1,a+w]
        return s.tri(q@R.T+p,nn@R.T,ix,col,b or s.bn)
    def lathe(s,prof,p,col,b=None,R=None,n=20,cap=True): # profile: (radius, height) along local y
        R=np.eye(3) if R is None else R; pr=np.array(prof,float); v=[];nn=[];ix=[]
        for i in range(len(pr)-1):
            a,c=pr[i],pr[i+1]; t=c-a; nr=np.array([t[1],-t[0]]); nr/=np.linalg.norm(nr)+1e-9; o=len(v)
            for q in(a,c):
                for j in range(n+1): th=j/n*2*np.pi; v.append((q[0]*np.cos(th),q[1],q[0]*np.sin(th))); nn.append((nr[0]*np.cos(th),nr[1],nr[0]*np.sin(th)))
            for j in range(n): ix+=[o+j,o+n+1+j,o+j+1,o+j+1,o+n+1+j,o+n+2+j]
        return s.tri(np.array(v)@R.T+p,np.array(nn)@R.T,ix,col,b or s.bn)
    def rod(s,a,b2,ra,rb,col,b=None,n=10): a=np.asarray(a,float); d=np.asarray(b2,float)-a; L=np.linalg.norm(d); return s.lathe([(0,0),(ra,0),(rb,L),(0,L)],a,col,b,to(d),n)
    def ring(s,p,R0,r,col,b=None,R=None,n=24,m=8,arc=1.):
        R=np.eye(3) if R is None else R; v=[];nn=[];ix=[]
        for i in range(n+1):
            t=i/n*2*np.pi*arc; c=np.array([np.cos(t),0,np.sin(t)])
            for j in range(m+1): q=j/m*2*np.pi; d=c*np.cos(q)+np.array([0,np.sin(q),0]); v.append(c*R0+d*r); nn.append(d)
        for i in range(n):
            for j in range(m): a=i*(m+1)+j; ix+=[a,a+1,a+m+1,a+1,a+m+2,a+m+1]
        return s.tri(np.array(v)@R.T+p,np.array(nn)@R.T,ix,col,b or s.bn)
    def tube(s,pts,r,col,b=None,n=6,seg=20):
        pts=np.array(pts,float); t=np.linspace(0,len(pts)-1,seg+1); q=[]
        for u in t: i=int(min(u,len(pts)-2)); f=u-i; p0,p1,p2,p3=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(i+2,len(pts)-1)]; q.append(.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f**3))
        for i in range(seg): s.rod(q[i],q[i+1],r,r,col,b,n)
        return s
    def eye(s,p,r,b,iris=None,out=(1,0,0)): # button eye with a glint, sewn on
        o=np.asarray(out,float); o/=np.linalg.norm(o); R=to(o); p=np.asarray(p,float); s.ball(p,(r,r*.55,r),(0x0b0809,0,.12) if iris is None else (iris,0,.1),b,R,12)
        if iris is not None: s.ball(p+o*r*.28,(r*.62,r*.34,r*.62),(0x070606,0,.08),b,R,10)
        up=V(0,1,0); side=np.cross(up,o); s.ball(p+o*r*.5+up*r*.36+side*r*.24,r*.19,(0xffffff,0,.1,.7),b,None,6); return s
    def stitch(s,pts,n,b=None,col=0x2a1c16,w=.0075,cross=False,off=.004): # little stitches that follow the skin
        P=s.arr(); pts=np.array(pts,float); L=np.linspace(0,len(pts)-1,n*2+1); Q=[]
        for u in L:
            i=int(min(u,len(pts)-2)); f=u-i; p0,p1,p2,p3=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(i+2,len(pts)-1)]; q=.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f**3); Q.append(s.on(P,q))
        for i in range(n):
            a,na,W=Q[i*2]; c,nc,_=Q[i*2+1]
            if cross: d=np.cross(na,c-a); d/=np.linalg.norm(d)+1e-9; m=(a+c)/2; l=np.linalg.norm(c-a)*.7; a,c=m-d*l,m+d*l; a,na,W=s.on(P,a); c,nc,_=s.on(P,c)
            a=a+na*off; c=c+nc*off; k=len(s.X); s.rod(a,c,w,w,(col,0,.9),s.bones[0]['n'],5); v=s.X[k]; s.X[k]=(*v[:3],np.tile(W[0],(len(v[0]),1)),np.tile(W[1],(len(v[0]),1)),*v[5:])
        return s
    def arr(s): return np.array(s.P,np.float32)
    def on(s,P,q,wk=.05):
        q=np.array(q,np.float32); n=np.zeros(3,np.float32); C.snap(P.ctypes.data_as(ctypes.c_void_p),len(P),q.ctypes.data_as(ctypes.c_void_p),n.ctypes.data_as(ctypes.c_void_p)); col=ctypes.c_int(); bi=np.zeros(4,np.int32); bw=np.zeros(4,np.float32); ao=ctypes.c_float()
        C.attrs(P.ctypes.data_as(ctypes.c_void_p),len(P),q.ctypes.data_as(ctypes.c_void_p),n.ctypes.data_as(ctypes.c_void_p),ctypes.c_float(wk),ctypes.byref(col),bi.ctypes.data_as(ctypes.c_void_p),bw.ctypes.data_as(ctypes.c_void_p),ctypes.byref(ao)); return q.astype(float),n.astype(float),(bi.copy(),bw.astype(float).copy())
    def feather(s,p,d,nr,L,w,col,tip,bw,seg=6,curl=.12,th=.014,tipk=.7): # a padded felt feather
        d=np.asarray(d,float); d/=np.linalg.norm(d); nr=np.asarray(nr,float); nr=nr-d*(nr@d); nr/=np.linalg.norm(nr); sd=np.cross(d,nr); v=[];n=[];ix=[];cc=[]; K=5; ca=s.c(*col); cb=s.c(*tip)
        for i in range(seg+1):
            t=i/seg; wd=w*np.sin(np.pi*min(1,(t*.86+.14))**.62)**.75 if t<1 else 0; wd=max(wd,w*.0); c=np.asarray(p)+d*L*t-nr*curl*L*t*t
            for j in range(K): x=(j/(K-1)-.5)*2; z=th*(1-x*x)*(1.2-t*.7)+.002; v.append(c+sd*wd*x*.5+nr*z); n.append(nr+sd*x*.35); cc.append(cb if t>tipk else ca)
            for j in range(K): x=(j/(K-1)-.5)*2; z=th*(1-x*x)*(1.2-t*.7)+.002; v.append(c+sd*wd*x*.5-nr*z); n.append(-nr+sd*x*.35); cc.append(cb if t>tipk else ca)
        for i in range(seg):
            for j in range(K-1):
                a=i*K*2+j; ix+=[a,a+1,a+K*2,a+1,a+K*2+1,a+K*2]; a+=K; ix+=[a,a+K*2,a+1,a+1,a+K*2,a+K*2+1]
        v=np.array(v); n=np.array(n); n/=np.linalg.norm(n,axis=1)[:,None]; m=len(v); bi=np.zeros((m,4),int); bb=np.zeros((m,4))
        for k,(b,x) in enumerate(bw): bi[:,k]=s.bi[b]; bb[:,k]=x
        # make winding agree with normals
        ix=np.array(ix).reshape(-1,3); s.X.append((v,n,np.array(cc),bi,bb,np.full(m,.95),ix.reshape(-1))); return s
    # ---- bake
    def bake(s,h,wk=.05,extras=True):
        parts=[]; s.sdfn=0
        if s.P:
            P=s.arr(); lo=np.full(3,9.);hi=-lo
            for q in s.P:
                if q[1]>=1: continue
                a=np.array(q[6:9]); b=np.array(q[9:12]); r=np.array(q[12:15])
                if q[0]==1: lo=np.minimum(lo,np.minimum(a-r[0],b-r[1])); hi=np.maximum(hi,np.maximum(a+r[0],b+r[1]))
                else: R=np.linalg.norm(r) if q[0]==2 else (max(r) if q[0]==0 else r[0]+r[1]); lo=np.minimum(lo,a-R); hi=np.maximum(hi,a+R)
            lo-=h*3; hi+=h*3; N=np.ceil((hi-lo)/h).astype(np.int32)+1; mv=600000; vo=np.zeros((mv,3),np.float32);no=vo.copy();co=np.zeros(mv,np.int32);bi=np.zeros((mv,4),np.int32);bw=np.zeros((mv,4),np.float32);ao=np.zeros(mv,np.float32);ix=np.zeros(mv*6,np.int32);ni=ctypes.c_int(); l=lo.astype(np.float32); pt=lambda a:a.ctypes.data_as(ctypes.c_void_p)
            nv=C.mesh(pt(P),len(P),pt(l),pt(N),ctypes.c_float(h),ctypes.c_float(wk),pt(vo),pt(no),pt(co),pt(bi),pt(bw),pt(ao),mv,pt(ix),mv*6,ctypes.byref(ni)); assert nv>0,('mesh',nv,N)
            s.sdfn=nv; parts.append((vo[:nv],no[:nv],co[:nv],bi[:nv],bw[:nv],ao[:nv],ix[:ni.value]))
        if extras: parts+=s.X
        o=0;A=[[] for _ in range(7)]
        for v,n,c,bi,bw,ao,ix in parts:
            ix=np.array(ix).reshape(-1,3); f=np.cross(v[ix[:,1]]-v[ix[:,0]],v[ix[:,2]]-v[ix[:,0]]); fl=(f*n[ix[:,0]]).sum(1)<0; ix[fl]=ix[fl][:,[0,2,1]]; ar=np.linalg.norm(f,axis=1)>1e-10; ix=ix[ar]
            for a,x in zip(A,(v,n,c,bi,bw,ao,ix+o)): a.append(x)
            o+=len(v)
        return [np.concatenate(a) for a in A]
    def save(s,name,h,out,meta=None,wk=.05,extras=True):
        v,n,c,bi,bw,ao,ix=s.bake(h,wk,extras); T=np.array([[*hexc(k[0])] for k in s.cols],np.uint8); M=np.array([[k[1],k[2],k[3],k[4]] for k in s.cols]); m=len(v); ix=ix.astype(np.uint32)
        Cf=(T[c]/255.)**2.2; Mf=M[c].astype(float); k0=s.sdfn
        if k0:
            e=ix[(ix<k0).all(1)].astype(int); a=np.concatenate([e[:,0],e[:,1],e[:,2],e[:,1],e[:,2],e[:,0]]); b=np.concatenate([e[:,1],e[:,2],e[:,0],e[:,0],e[:,1],e[:,2]]); dg=np.bincount(a,minlength=k0)[:,None]+1e-9
            for _ in range(2): # sewn edges, not pixel steps
                for A in(Cf,Mf): A[:k0]=A[:k0]*.4+.6*np.stack([np.bincount(a,A[b,j],minlength=k0) for j in range(A.shape[1])],1)/dg
        col=np.zeros((m,4),np.uint8); col[:,:3]=np.round(np.clip(Cf,0,1)**(1/2.2)*255); col[:,3]=np.clip(ao*255,0,255); mat=np.zeros((m,4),np.uint8); mat[:]=np.clip(Mf*[255,255,100,255],0,255); w=np.round(bw/bw.sum(1)[:,None]*255).astype(int); w[:,0]+=255-w.sum(1); nn=np.zeros((m,4),np.int8); nn[:,:3]=np.round(n/(np.linalg.norm(n,axis=1)[:,None]+1e-9)*127)
        v=np.asarray(v,float); sc=float(np.abs(v).max())*1.0001; big=m>65535; hd=json.dumps(dict(v=m,i=len(ix)*3,s=round(sc,6),u=4 if big else 2,bones=s.bones,meta=meta or {})).encode(); hd+=b' '*((4-len(hd)%4)%4)
        with open(f'{out}/{name}.bin','wb') as f: f.write(struct.pack('<4sI',b'HKT1',len(hd))); f.write(hd); q=np.zeros((m,4),'<i2'); q[:,:3]=np.round(v/sc*32767); f.write(q.tobytes()); f.write(nn.tobytes()); f.write(col.tobytes()); f.write(mat.tobytes()); f.write(bi.astype(np.uint8).tobytes()); f.write(w.astype(np.uint8).tobytes()); f.write(ix.astype('<u4' if big else '<u2').tobytes())
        return m,len(ix)
