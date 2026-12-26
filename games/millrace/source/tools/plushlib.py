# Workbench War. Produced by Jack Orville Rose Jr. The plush sewing kit, shared with Ironbeam Rescue.
import numpy as np, json, struct, os, sys
from skimage.measure import marching_cubes
J=dict(hips=(0,.52,0),spine=(0,.62,0),chest=(0,.78,0),head=(0,1.0,.0),armL=(.155,.90,0),foreL=(.285,.775,0),handL=(.39,.67,.01),armR=(-.155,.90,0),foreR=(-.285,.775,0),handR=(-.39,.67,.01),legL=(.105,.50,0),shinL=(.118,.30,.012),footL=(.125,.11,0),legR=(-.105,.50,0),shinR=(-.118,.30,.012),footR=(-.125,.11,0),earL=(.12,1.42,0),earR=(-.12,1.42,0),tail0=(0,.52,-.15),tail1=(0,.56,-.30),tail2=(0,.68,-.43),tail3=(0,.84,-.50))
PAR=dict(hips=None,spine='hips',chest='spine',head='chest',armL='chest',foreL='armL',handL='foreL',armR='chest',foreR='armR',handR='foreR',legL='hips',shinL='legL',footL='shinL',legR='hips',shinR='legR',footR='shinR',earL='head',earR='head',tail0='hips',tail1='tail0',tail2='tail1',tail3='tail2')
BN=list(J); BI={b:i for i,b in enumerate(BN)}
A=lambda *a:np.array(a,np.float32)
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ell(P,c,r):
    q=(P-A(*c))/A(*r); l=np.linalg.norm(q,axis=-1); g=np.linalg.norm(q/A(*r),axis=-1); return l*(l-1)/np.maximum(g,1e-6)
def cap(P,a,b,ra,rb,sq=None):
    a,b=A(*a),A(*b); d=b-a; w=P-a
    if sq is not None: # flatten along a direction
        n=A(*sq[0]); n=n/np.linalg.norm(n); k=sq[1]; w=w+ (w@n)[...,None]*n*(1/k-1)
    t=np.clip((w@d)/(d@d),0,1); return np.linalg.norm(w-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def chain(P,bones,w=.07): # weights along a limb, softly bending at the joints
    js=[A(*J[b]) for b in bones]; W=np.zeros(P.shape[:-1]+(len(BN),),np.float32); rem=np.ones(P.shape[:-1],np.float32)
    for i,b in enumerate(bones):
        if i+1<len(bones):
            d=js[i+1]-js[i]; d=d/np.linalg.norm(d); t=ss((P-js[i+1])@d,-w,w); W[...,BI[b]]=rem*(1-t); rem=rem*t
        else: W[...,BI[b]]=rem
    return W
class Toy:
    def __init__(s,name): s.name=name; s.pr=[]; s.cl=[]; s.extra=[]; s.marks=[]; s.paints=[]; s.vox=.0125
    def add(s,f,col,bones,fur=.012,k=.035,grp='body',w=.07): s.pr.append(dict(f=f,col=hexc(col),bones=bones,fur=fur,k=k,grp=grp,w=w))
    def paint(s,f,col,soft=.006): s.paints.append((f,hexc(col),soft))
    def sd(s,P,grps=None):
        d=None
        for p in s.pr:
            if grps and p['grp'] not in grps: continue
            v=p['f'](P); d=v if d is None else smin(d,v,p['k'])
        return d
    def weights(s,P,fur=False):
        W=np.zeros(P.shape[:-1]+(len(BN),),np.float32); C=np.zeros(P.shape[:-1]+(3,),np.float32); F=np.zeros(P.shape[:-1],np.float32); tot=np.zeros(P.shape[:-1],np.float32); tc=tot.copy(); ds=[p['f'](P) for p in s.pr]
        for p,d in zip(s.pr,ds):
            e=np.exp(-np.maximum(d,-.02)/.022); W+=e[...,None]*chain(P,p['bones'],p['w']); tot+=e; e2=np.exp(-np.maximum(d,-.004)/.0035); C+=e2[...,None]*A(*p['col']); F+=e2*p['fur']; tc+=e2
        C=C/np.maximum(tc,1e-12)[...,None]
        for f,c,sf in s.paints: k=ss(-f(P),-sf,sf)[...,None]; C=C*(1-k)+A(*c)*k
        return W/np.maximum(tot,1e-12)[...,None],C,F/np.maximum(tc,1e-12)
    def mesh(s,f,vox,lo=(-.62,-.03,-.75),hi=(.62,1.95,.55)):
        lo,hi=A(*lo),A(*hi); n=np.ceil((hi-lo)/vox).astype(int)+1; ax=[lo[i]+vox*np.arange(n[i],dtype=np.float32) for i in range(3)]; P=np.stack(np.meshgrid(*ax,indexing='ij'),-1); D=np.empty(P.shape[:-1],np.float32)
        for i in range(0,n[0],24): D[i:i+24]=f(P[i:i+24])
        if D.min()>0: raise Exception('empty '+s.name)
        v,t,_,_=marching_cubes(D,0,spacing=(vox,)*3); v=v+lo; e=.004; N=np.stack([f(v+A(*(e if i==k else 0 for i in range(3))))-f(v-A(*(e if i==k else 0 for i in range(3)))) for k in range(3)],-1); N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9); return v.astype(np.float32),N,t[:,::-1].astype(np.uint32)
    def onto(s,p,f=None,it=12): # slide a point onto the toy's surface
        f=f or s.sd; p=np.array(p,np.float32).reshape(-1,3)
        for _ in range(it):
            d=f(p); e=.004; g=np.stack([f(p+A(*(e if i==k else 0 for i in range(3))))-f(p-A(*(e if i==k else 0 for i in range(3)))) for k in range(3)],-1)/(2*e); g/=np.maximum((g*g).sum(-1,keepdims=True),.2); p=p-g*d[:,None]*.9
        n=g/np.maximum(np.linalg.norm(g,axis=-1,keepdims=True),1e-6); return p.astype(np.float32),n
def tube(pts,r,seg=6): # small tube mesh through points
    pts=np.asarray(pts,np.float32); n=len(pts); T=np.gradient(pts,axis=0); T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-6); up=A(0,1,0.13); V=[];N=[];F=[]
    for i in range(n):
        a=np.cross(T[i],up); a/=max(np.linalg.norm(a),1e-6); b=np.cross(T[i],a); rr=r if np.isscalar(r) else r[i]
        for k in range(seg): th=2*np.pi*k/seg; d=np.cos(th)*a+np.sin(th)*b; V.append(pts[i]+d*rr); N.append(d)
    for i in range(n-1):
        for k in range(seg): a,b,c,d=i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+k,(i+1)*seg+(k+1)%seg; F+=[(a,c,b),(b,c,d)]
    for e,i in ((0,0),(1,(n-1)*seg)):
        for k in range(1,seg-1): F.append((i,i+k,i+k+1) if not e else (i,i+k+1,i+k))
    return np.array(V,np.float32),np.array(N,np.float32),np.array(F,np.uint32)
def base(name,c,o={}):
    t=Toy(name); fur=o.get('fur',.012); b,l,d=c['body'],c['light'],c['dark']; fat=o.get('fat',1); g='body'
    t.add(lambda P:ell(P,(0,.60,.0),(.185*fat,.185,.165*fat)),b,['hips','spine'],fur); t.add(lambda P:ell(P,(0,.80,0),(.165*fat,.165,.14*fat)),b,['spine','chest'],fur,k=.06)
    t.add(lambda P:ell(P,(0,.72,.055*fat),(.12*fat,.18,.105*fat)),l,['hips','spine','chest'],fur,k=.02)
    for s,S in ((1,'L'),(-1,'R')):
        q=lambda p,s=s:(p[0]*s,p[1],p[2]); arm=['arm'+S,'fore'+S,'hand'+S]; leg=['leg'+S,'shin'+S,'foot'+S]
        t.add(lambda P,q=q:cap(P,q((.13,.895,0)),q((.36,.70,.005)),.062,.052),b,arm,fur,k=.03,grp='arm',w=.06); t.add(lambda P,q=q:ell(P,q((.41,.655,.012)),(.066,.07,.06)),c.get('paw',d),arm,fur*.7,k=.02,grp='arm',w=.06); t.add(lambda P,q=q:cap(P,q((.40,.70,.045)),q((.395,.675,.075)),.026,.024),c.get('paw',d),arm,fur*.7,k=.015,grp='arm',w=.06)
        t.add(lambda P,q=q:cap(P,q((.10,.52,0)),q((.12,.15,0)),.095*min(1.12,fat),.072),b,leg,fur,k=.035,grp='leg',w=.075); t.add(lambda P,q=q:ell(P,q((.125,.065,.04)),(.075,.066,.115)),c.get('paw',d),leg,fur*.7,k=.02,grp='leg',w=.05)
    h=o.get('head',(.275,.238,.235)); t.H=h; t.add(lambda P:ell(P,(0,1.215,.01),h),b,['head'],fur*.9,k=.035,grp='head'); t.add(lambda P:cap(P,(0,.92,0),(0,1.06,0),.09,.10),b,['chest','head'],fur,k=.05,grp='neck'); return t
E1=lambda s:'earL' if s>0 else 'earR'
def ear_tri(t,c,inn,x=.135,y=1.35,h=.17,r=.075,tilt=.055,tip=None,z=-.01):
    for s in (1,-1):
        t.add(lambda P,s=s:cap(P,(s*x,y,z),(s*(x+tilt),y+h,z-.01),r,.018,sq=((0,.05,1),.42)),c,['head',E1(s)],.009,k=.025,grp='ear',w=.03); t.add(lambda P,s=s:cap(P,(s*(x+.004),y+.02,z+.022),(s*(x+tilt),y+h*.72,z+.006),r*.55,.012,sq=((0,.05,1),.35)),inn,['head',E1(s)],.006,k=.008,grp='ear',w=.03)
        if tip: t.add(lambda P,s=s:cap(P,(s*(x+tilt*.75),y+h*.72,z-.008),(s*(x+tilt*1.03),y+h*1.03,z-.01),r*.36,.016,sq=((0,.05,1),.46)),tip,['head',E1(s)],.009,k=.01,grp='ear',w=.03)
def ear_round(t,c,inn,x=.17,y=1.37,r=.085,z=-.01):
    for s in (1,-1): t.add(lambda P,s=s:ell(P,(s*x,y,z),(r,r,.035)),c,['head',E1(s)],.010,k=.03,grp='ear',w=.02); t.add(lambda P,s=s:ell(P,(s*x,y-.004,z+.026),(r*.66,r*.66,.018)),inn,['head',E1(s)],.006,k=.01,grp='ear',w=.02)
def muzzle(t,c,tip,r=.10,rt=.048,z0=.13,y0=1.155,k=.03): t.add(lambda P:cap(P,(0,y0,z0),tip,r,rt),c,['head'],.008,k=k,grp='head')
def tail_curl(t,c,tip=None,r=(.05,.10,.085),fur=.03):
    pts=[J['tail0'],J['tail1'],J['tail2'],(0,.93,-.53)]; bones=['tail0','tail1','tail2','tail3']; R=[r[0],r[1],r[1]*1.02,r[2]*.45]
    for i in range(3): t.add(lambda P,i=i:cap(P,pts[i],pts[i+1],R[i],R[i+1]),c if not(tip and i==2) else c,bones,fur,k=.03,grp='tail',w=.09)
    if tip: t.add(lambda P:cap(P,(0,.83,-.505),(0,.955,-.525),R[2]*1.0,R[3]*1.1),tip,bones,fur,k=.012,grp='tail',w=.09)
def tail_stub(t,c,r=.06,y=.56): t.add(lambda P:ell(P,(0,y,-.17),(r,r,r)),c,['hips','tail0'],.02,k=.02,grp='tail')
def tail_thin(t,c,r=.022): 
    pts=[J['tail0'],J['tail1'],J['tail2'],(0,.86,-.46)]
    for i in range(3): t.add(lambda P,i=i:cap(P,pts[i],pts[i+1],r*1.2,r),c,['tail0','tail1','tail2','tail3'],.007,k=.02,grp='tail',w=.09)
def eyes(t,x=.098,y=1.225,z=.2,r=.034,lid=None): t.eyes=dict(x=x,y=y,r=r); p,n=t.onto([(x,y,z),(-x,y,z)]); t.eyes['p']=p.tolist(); t.eyes['n']=n.tolist(); t.eyes['lid']=lid
def nose(t,c='#2a1d1a',r=(.03,.022,.02),p=None): q,_=t.onto([p or (0,1.18,.42)]); q=q[0]; t.extra.append(('nose',c,'gloss',lambda P:ell(P,(q[0],q[1]+.004,q[2]),r),'head'))
def cloth(t,mat,col,off,grps,region,bone=None,vox=None,thick=.03): t.cl.append(dict(mat=mat,col=col,off=off,grps=grps,region=region,bone=bone,vox=vox,thick=thick))
def stitch(t,pts,col='#f0e6d0',r=.0035,ln=.55,off=.004,f=None,bone=None,mat='thread'): # dashed hand stitches
    p,n=t.onto(pts,f); p=p+n*off
    for i in range(0,len(p)-1):
        a,b=p[i],p[i]+(p[i+1]-p[i])*ln; m=(a+b)/2+(n[i])*r*.8; t.marks.append((mat,col,np.array([a-n[i]*r,m,b-n[i]*r]),r,bone))
def curve(t,pts,col,r=.004,off=.002,bone='head',mat='thread',f=None): p,n=t.onto(pts,f); t.marks.append((mat,col,p+n*off,r,bone))
def smile(t,z=.45,y=1.115,w=.055,c='#3a2420'): x=np.linspace(-w,w,9); curve(t,[(a,y-.012*(1-(a/w)**2)*1.0+ (abs(a)/w)**2*.012,z) for a in x],c); curve(t,[(0,y-.01+.05*i/4,z) for i in range(5)],c)
def seam(t): stitch(t,[(0,1.215+.3*np.sin(a),.01+.3*np.cos(a)) for a in np.linspace(.75,2.6,19)],t.seamc,.003)
def patch(t,c,p,u,v,col,s=.045):
    c=A(*c); u,v=A(*u),A(*v)
    for a,b in (((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))): stitch(t,[c+s*(u*(a[0]+(b[0]-a[0])*i/5)+v*(a[1]+(b[1]-a[1])*i/5)) for i in range(6)],col,.004,.6)
# clothes regions: negative inside
yb=lambda P,a,b:np.maximum(a-P[...,1],P[...,1]-b)
def overalls(t,col,bib='#',btn='#c9a24a',leg=.13,mat='denim'):
    def reg(P): x,y,z=P[...,0],P[...,1],P[...,2]; legs=yb(P,leg,.70); bibr=np.maximum(np.maximum(yb(P,.66,.885),np.abs(x)-.105),-z+.02); back=np.maximum(np.maximum(yb(P,.66,.80),np.abs(x)-.10),z+.02); return np.minimum(legs,np.minimum(bibr,back))
    cloth(t,mat,col,.017,('body','leg'),reg)
    body=lambda P:t.sd(P,('body','leg'))-.024
    for s in (1,-1):
        p,n=t.onto([(s*(.085+.012*np.sin(a*np.pi)),.80+.2*np.sin(a*np.pi),.16*np.cos(a*np.pi)+.0) for a in np.linspace(.02,.98,14)],lambda P:t.sd(P,('body','neck'))-.02); t.marks.append((mat,col,p,.017,'chest+flat')); q,_=t.onto([(s*.082,.868,.2)],body); t.extra.append(('btn'+str(s),btn,'brass',lambda P,q=q[0]:ell(P,q,(.019,.019,.010)),'chest'))
    y=np.linspace(-.085,.085,9); stitch(t,[(a,.872,.2) for a in y],'#e0b05a',.0028,.6,.002,body); stitch(t,[(a,.76,.25) for a in np.linspace(-.05,.05,6)],'#e0b05a',.0028,.6,.002,body); stitch(t,[(a,.69,.25) for a in np.linspace(-.05,.05,6)],'#e0b05a',.0028,.6,.002,body)
    for s in (1,-1): stitch(t,[(s*.05,b,.25) for b in np.linspace(.69,.76,5)],'#e0b05a',.0028,.6,.002,body); stitch(t,[(s*.23,b,0) for b in np.linspace(.16,.62,20)],'#e0b05a',.0028,.6,.002,body)
def belt(t,col,y=.655,off=.036,pouch=True):
    cloth(t,'leather',col,off,('body','leg'),lambda P:yb(P,y-.022,y+.022)); q,_=t.onto([(0,y,.3)],lambda P:t.sd(P,('body','leg'))-off); q=q[0]; t.extra.append(('buckle','#c9a24a','brass',lambda P:np.maximum(ell(P,q,(.036,.030,.014)),-ell(P,q+A(0,0,.012),(.022,.017,.014))),'hips'))
    if pouch:
        for x,z,r in ((.19,.05,.05),(-.19,.05,.05),(-.12,-.15,.045)): 
            q2,_=t.onto([(x*1.4,y-.05,z*1.4)],lambda P:t.sd(P,('body','leg'))-off-.02); q2=q2[0]; t.extra.append(('pouch','#6a4424','leather',lambda P,q2=q2,r=r:(((np.abs(P-(q2+A(0,-.02,0)))/A(r,r*1.15,r*.8))**4).sum(-1)**.25-1)*r*.7,'hips'))
def vest(t,col,mat='wool',open=.05,lo=.56,hi=.92,sleeve=False,tails=0,btn=True):
    def reg(P): x,y,z=P[...,0],P[...,1],P[...,2]; v=np.where(z>0,open+np.maximum(0,(y-.74))*.55-np.abs(x),-1.0); r=np.maximum(yb(P,lo-tails*(z<0)*.12,hi),v); return r if not sleeve else np.minimum(r,np.maximum(np.maximum(.10-np.abs(x),np.abs(x)-.335),.6-y))
    cloth(t,mat,col,.018,('body','arm','leg') if sleeve else ('body',),reg)
    if btn:
        for y in (.64,.71): q,_=t.onto([(open+.03,y,.3)],lambda P:t.sd(P,('body',))-.02); t.extra.append(('b','#d8b45c','brass',lambda P,q=q[0]:ell(P,q,(.013,.013,.008)),'spine'))
def boots(t,col): cloth(t,'leather',col,.014,('leg',),lambda P:P[...,1]-.15); 
def scarf_head(t,col): # a headscarf knotted at the back
    cloth(t,'cotton',col,.017,('head',),lambda P:1.285+.40*P[...,2]-P[...,1],vox=.0085,thick=.022); 
    for s in (1,-1): t.extra.append(('knot',col,'cotton',lambda P,s=s:cap(P,(s*.012,1.215,-.255),(s*.075,1.135,-.30),.022,.034,sq=((0,.5,1),.45)),'head'))
    t.extra.append(('knot',col,'cotton',lambda P:ell(P,(0,1.225,-.245),(.034,.03,.028)),'head'))
def neckerchief(t,col): cloth(t,'cotton',col,.024,('neck','body'),lambda P:np.maximum(yb(P,.905,.985),-1)); t.extra.append(('nk',col,'cotton',lambda P:cap(P,(0,.945,.125),(0,.855,.17),.035,.012,sq=((0,.2,1),.5)),'chest'))
def lathe_hat(t,col,prof,y,tilt=0,z=0,mat='felt',band=None):
    def f(P):
        q=P-A(0,y,z); c,s=np.cos(tilt),np.sin(tilt); Y=q[...,1]*c-q[...,2]*s; Z=q[...,1]*s+q[...,2]*c; R=np.sqrt(q[...,0]**2+Z**2); return prof(R,Y)
    t.extra.append(('hat',col,mat,f,'head'))
    if band: t.extra.append(('band',band,'cotton',lambda P:np.maximum(f(P)-.004,np.abs((P-A(0,y,z))[...,1]*np.cos(tilt)-(P-A(0,y,z))[...,2]*np.sin(tilt)-.03)-.018),'head'))
bowler=lambda R,Y:np.minimum(np.maximum(np.sqrt((R/.155)**2+(np.maximum(Y,0)/.15)**2)*.15-.15,-Y-.01),np.sqrt(np.maximum(np.abs(R-.10)-.10,0)**2+(Y-.012*(R/.2)**2)**2)-.010)
flatcap=lambda R,Y:np.minimum(np.sqrt((R/.225)**2+((Y-.045)/.062)**2)*.06-.06,np.sqrt(np.maximum(np.abs(R-.10)-.09,0)**2+Y**2)-.012)
def finish(t):
    out=dict(name=t.name,parts=[],eyes=t.eyes); f=lambda P:t.sd(P); V,N,F=t.mesh(f,t.vox); W,C,U=t.weights(V)
    # hide fur under clothes
    hid=np.zeros(len(V),bool)
    for c in t.cl: sdg=t.sd(V,c['grps']); hid|=(c['region'](V)<-.014)&(sdg>-.012)&(sdg<c['off']-.004)
    keep=~hid[F].all(1); F=F[keep]; U=np.where(hid,.0,U); near=np.zeros(len(V),bool)
    out['parts'].append(('fur',None,V,N,F,W,C,U))
    for c in t.cl:
        g=lambda P,c=c:np.maximum(t.sd(P,c['grps'])-c['off'],np.maximum(c['region'](P),-(t.sd(P,c['grps'])-c['off']+c['thick'])))
        try: V,N,F=t.mesh(g,c['vox'] or .0125)
        except Exception as e: print('skip',e); continue
        W,_,_=t.weights(V); out['parts'].append((c['mat'],c['col'],V,N,F,W,None,None))
    for n,col,mat,g,bone in t.extra:
        V,N,F=t.mesh(g,.0075 if n in('hat','band','bill','mo','knot','pouch') else .0055); W=np.zeros((len(V),len(BN)),np.float32); W[:,BI[bone]]=1; out['parts'].append((mat,col,V,N,F,W,None,None))
    for mat,col,pts,r,bone in t.marks:
        V,N,F=tube(pts,r,6 if len(pts)<5 else 8)
        if bone and 'flat' in bone: bone=None
        if bone: W=np.zeros((len(V),len(BN)),np.float32); W[:,BI[bone]]=1
        else: W,_,_=t.weights(V)
        out['parts'].append((mat,col,V,N,F,W,None,None))
    # merge by material
    M={}
    for mat,col,V,N,F,W,C,U in out['parts']:
        if C is None: C=np.tile(A(*hexc(col)),(len(V),1))
        if U is None: U=np.zeros(len(V))
        M.setdefault(mat,[]).append((V,N,F,W,C,U))
    blob=b''; hdr=dict(name=t.name,eyes=t.eyes,mats=[])
    for mat,L in M.items():
        off=0; Fs=[]
        for V,N,F,W,C,U in L:
            c=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); F=F if (c*N[F[:,0]]).sum()>0 else F[:,::-1]; Fs.append(F+off); off+=len(V)
        V=np.concatenate([l[0] for l in L]); N=np.concatenate([l[1] for l in L]); W=np.concatenate([l[3] for l in L]); C=np.concatenate([l[4] for l in L]); U=np.concatenate([l[5] for l in L]); F=np.concatenate(Fs)
        idx=np.argsort(-W,axis=1)[:,:4]; w=np.take_along_axis(W,idx,1); w/=np.maximum(w.sum(1,keepdims=True),1e-9); w8=np.round(w*255).astype(np.int32); w8[:,0]+=255-w8.sum(1)
        P=np.round((V+A(1,0.2,1))/3*65535).astype(np.uint16); cc=np.round(np.clip(C,0,255)).astype(np.uint8)
        rec=[np.concatenate([P,np.zeros((len(P),1),np.uint16)],1).tobytes(),np.concatenate([np.round(N*127).astype(np.int8),np.zeros((len(N),1),np.int8)],1).tobytes(),np.concatenate([cc,np.round(np.clip(U/.06,0,1)*255).astype(np.uint8)[:,None]],1).tobytes(),idx.astype(np.uint8).tobytes(),w8.astype(np.uint8).tobytes(),F.astype(np.uint32).tobytes()]
        hdr['mats'].append(dict(mat=mat,v=len(V),t=len(F),at=len(blob))); blob+=b''.join(rec)
    return hdr,blob
