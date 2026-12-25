# Cathedral of Light - the plush cast, sculpted from soft shapes. Produced by Jack Orville Rose Jr
import numpy as np, json, struct, os
from skimage.measure import marching_cubes
import fast_simplification as fs
L=np.linalg.norm
def hexc(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)]); return c**2.2
def rot(rx=0,ry=0,rz=0):
    cx,sx,cy,sy,cz,sz=np.cos(rx),np.sin(rx),np.cos(ry),np.sin(ry),np.cos(rz),np.sin(rz)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
class P: # primitive
    def __init__(s,f,col,fur=1.,mat=0,k=.05): s.f,s.col,s.fur,s.mat,s.k=f,col,fur,mat,k
def ell(c,r,R=None):
    c=np.array(c,float); r=np.array(r,float)
    def f(p):
        q=p-c; q=q@R if R is not None else q; k0=L(q/r,axis=-1); k1=L(q/r**2,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
    return f
def cap(a,b,r1,r2=None):
    a=np.array(a,float); b=np.array(b,float); r2=r1 if r2 is None else r2
    def f(p): t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1); return L(p-a-t[...,None]*(b-a),axis=-1)-(r1+(r2-r1)*t)
    return f
def torus(c,R,r,rx=0,sy=1.,ez=1.):
    c=np.array(c,float); M=rot(rx)
    def f(p): q=(p-c)@M; q=q*np.array([1,1/sy,1/ez]); return L(np.stack([L(q[...,[0,2]],axis=-1)-R,q[...,1]],-1),axis=-1)*min(sy,1)-r
    return f
def dome(c,R,cut,th=0.03):
    c=np.array(c,float)
    def f(p): q=p-c; return np.maximum(L(q,axis=-1)-R,cut-q[...,1])
    return f
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def build(prims,paint=None,vox=.0125,tris=9000,pivot=(0,0,0)):
    pr=prims; lo=np.array([-1.0,-.35,-1.0]); hi=np.array([1.0,1.5,1.0])
    def sdf(p):
        d=None
        for q in pr: e=q.f(p); d=e if d is None else smin(d,e,q.k)
        return d
    # coarse bounds
    g=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],.05) for i in range(3)],indexing='ij'),-1); m=sdf(g)<.06; ii=np.argwhere(m); lo2=lo+ii.min(0)*.05-.06; hi2=lo+ii.max(0)*.05+.06
    ax=[np.arange(lo2[i],hi2[i],vox) for i in range(3)]; g=np.stack(np.meshgrid(*ax,indexing='ij'),-1); v,f,_,_=marching_cubes(sdf(g).astype(np.float32),0,spacing=(vox,)*3); v=v+lo2
    if len(f)>tris: v,f=fs.simplify(v.astype(np.float32),f.astype(np.int32),1-tris/len(f))
    v=np.asarray(v,float); e=2e-3; n=np.stack([sdf(v+np.eye(3)[i]*e)-sdf(v-np.eye(3)[i]*e) for i in range(3)],-1); n/=L(n,axis=1,keepdims=True)+1e-9
    # orient faces outward
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); s=(fn*n[f[:,0]]).sum(1)<0; f=np.array(f); f[s]=f[s][:,::-1]
    D=np.stack([q.f(v) for q in pr],-1); w=np.exp(-(D-D.min(1,keepdims=True))/.008); w/=w.sum(1,keepdims=True)
    c=w@np.array([q.col for q in pr]); fur=w@np.array([q.fur for q in pr]); mat=np.array([q.mat for q in pr])[D.argmin(1)]
    if paint is not None: c,fur=paint(v,n,c,fur,mat)
    # soft contact shading baked in
    ao=np.ones(len(v))
    for h in (.04,.1,.2): ao-=np.clip(h-sdf(v+n*h),0,h)/h*.22
    c=c*np.clip(ao,.25,1)[:,None]
    return dict(v=v-np.array(pivot),n=n,c=c,fur=fur,mat=mat,f=f,pivot=pivot)
def sph(c,r,col,mat=2,sq=(1,1,1),R=None,seg=20):
    u=np.linspace(0,2*np.pi,seg+1); w=np.linspace(0,np.pi,seg//2+1); U,W=np.meshgrid(u,w); q=np.stack([np.sin(W)*np.cos(U),np.cos(W),np.sin(W)*np.sin(U)],-1).reshape(-1,3); s=np.array(sq)*r; v=q*s; n=q/s; n/=L(n,axis=1,keepdims=True)
    if R is not None: v=v@R.T; n=n@R.T
    f=[]; S=seg+1
    for i in range(seg//2):
        for j in range(seg): a=i*S+j; f+=[[a,a+1,a+S],[a+1,a+S+1,a+S]]
    return dict(v=v+np.array(c),n=n,c=np.tile(col,(len(v),1)),fur=np.zeros(len(v)),mat=np.full(len(v),mat),f=np.array(f))
def merge(ms,pivot=(0,0,0)):
    o=dict(v=[],n=[],c=[],fur=[],mat=[],f=[]); k=0
    for i,m in enumerate(ms):
        off=0 if 'pivot' in m else np.array(pivot); o['v'].append(m['v']-off if 'pivot' not in m else m['v']); 
        for q in ('n','c','fur','mat'): o[q].append(m[q])
        o['f'].append(m['f']+k); k+=len(m['v'])
    r={q:np.concatenate(x) for q,x in o.items()}; r['pivot']=pivot; r['ms']=[dict(m,v=m['v']-(0 if 'pivot' in m else np.array(pivot)),pivot=pivot) for m in ms]; return r
def stitches(body,pts,col,r=.0085,ln=.03):
    # little thread stitches laid on the surface
    out=[]; V,N=body['v']+np.array(body['pivot']),body['n']
    for a in pts:
        i=np.argmin(L(V-np.array(a),axis=1)); p=V[i]+N[i]*.022; n=N[i]; t=np.cross(n,[0,1,0]); t/=L(t)+1e-9; R=np.stack([t,np.cross(n,t),n],1); out.append(sph(p,1,col,1,(ln,r,r),R,8))
    return out
def eye(body,x,y,z,r,blk,shine=True):
    V,N=body['v']+np.array(body['pivot']),body['n']; out=[]
    for s in (-1,1):
        i=np.argmin(L(V-np.array([s*x,y,z]),axis=1)); p=V[i]+N[i]*r*.35; out.append(sph(p,r,blk,2,(1,1,.75))); out.append(sph(p+np.array([-.28*r,.38*r,.66*r]),r*.24,np.array([1,1,1.]),5,seg=10))
    return out
BLK=hexc('#0b0708')
sm=lambda a,b,x: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def mixc(c,col,w): return c*(1-w[:,None])+np.array(col)*w[:,None]
chars={}
# ---------- Wren: a round plush wren in a hard hat ----------
br=hexc('#a5683a'); dk=hexc('#6d3f22'); cr=hexc('#f4e2c2'); yl=hexc('#f5b21d'); ro=hexc('#e86f93'); org=hexc('#e88a2e')
def pw(v,n,c,f,m):
    x,y,z=v.T; fz=m==0
    b=sm(.02,.2,z)*sm(.75,.5,y)*sm(.3,.16,np.abs(x)); c=np.where(fz[:,None],mixc(c,cr,b*fz),c)
    e=np.exp(-((y-.885-.25*(np.abs(x)-.1)*-.35)/.022)**2)*sm(.02,.06,np.abs(x))*sm(-.02,.1,z)*fz; c=mixc(c,cr,e); th=np.exp(-(((y-.75)/.06)**2))*sm(.05,.14,z)*sm(.2,.08,np.abs(x))*fz*.8; c=mixc(c,cr,th)
    bars=(np.sin(y*70+np.abs(x)*20)>.55)*sm(.0,-.15,z)*fz*.55; c=mixc(c,dk,bars); return c,f
body=build([P(ell((0,.42,0),(.33,.34,.31)),br),P(ell((0,.79,.02),(.25,.23,.24)),br,k=.12)],pw,tris=9000)
hat=build([P(dome((0,.9,.0),.235,.02),yl,0,4,.01),P(ell((0,.925,.045),(.29,.022,.315)),yl,0,4,.02),P(cap((0,1.0,-.2),(0,1.135,.0),.03),yl,0,4,.02),P(cap((0,1.135,0),(0,1.03,.19),.03),yl,0,4,.02)],tris=4000)
scarf=build([P(torus((0,.635,.005),.225,.052,.08,.9),ro,.25,1,.02),P(cap((.1,.6,.24),(.16,.42,.33),.05,.06),ro,.25,1,.03)],tris=3000)
beak=build([P(cap((0,.775,.2),(0,.755,.385),.05,.012),org,0,1,.01)],tris=900,vox=.009)
tail=build([P(ell((0,.0,.0),(.09,.23,.035)),dk),P(ell((.05,.0,.0),(.06,.2,.03)),br)],None,tris=1800); tail['v']=tail['v']@rot(-.75).T+np.array([0,.68,-.36]); tail['n']=tail['n']@rot(-.75).T
feet=[build([P(ell((s*.12,.045,.09),(.075,.05,.12)),org,.2,1,.03),P(cap((s*.12,.05,0),(s*.12,.16,0),.035),org,.2,1,.03)],tris=900,pivot=(s*.12,.16,0)) for s in (-1,1)]
def wing(s): return build([P(ell((s*.36,.4,.0),(.075,.24,.14)),br),P(ell((s*.375,.3,-.04),(.05,.2,.1)),dk,k=.03)],None,tris=2600,pivot=(s*.29,.6,0))
hd=merge([body,tail,hat,scarf,beak]+eye(body,.105,.815,.22,.042,BLK)+stitches(body,[(0,y,.4) for y in np.arange(.18,.56,.055)],dk)+[sph((0,1.0,.225),.028,hexc('#fff6e0'),4,(1,1,.4))])
chars['wren']=dict(body=hd,armL=wing(-1),armR=wing(1),legL=feet[0],legR=feet[1])
# ---------- Mr. Bellwether: a plush ram ----------
wo=hexc('#efe6d6'); fa=hexc('#b89a80'); hn=hexc('#8c6d4a'); pu=hexc('#6d4a9c'); hf=hexc('#4a3a33'); br2=hexc('#d9a441')
curls=[P(ell((np.cos(a)*.29*np.sin(b),.4+np.cos(b)*.27,np.sin(a)*.29*np.sin(b)),(.115,.115,.115)),wo,1.5,k=.03) for b in (.5,1.0,1.5,2.0) for a in np.arange(0,6.28,6.28/(4+4*np.sin(b)))+b]
body=build([P(ell((0,.4,0),(.33,.31,.3)),wo,1.4)]+curls+[P(ell((0,.8,.06),(.19,.2,.19)),wo,1.4,k=.08),P(ell((0,.775,.2),(.125,.13,.13)),fa,.35,k=.03),P(ell((0,.72,.29),(.085,.07,.06)),fa,.35,k=.04)]+[P(ell((x,.96+dy,.08),(.075,.07,.075)),wo,1.5,k=.03) for x,dy in((-.09,0),(0,.03),(.09,0))]+[P(ell((s*.24,.8,.05),(.1,.035,.055),rot(0,0,-s*.35)),fa,.4,k=.02) for s in(-1,1)],None,tris=12000)
horn=[]
for s in (-1,1):
    pts=[]; 
    for i in range(15): a=i/14*2*np.pi*1.25; r=.155*(1-.55*i/14); pts.append((s*(.17+.09*i/14+.02),.9+np.cos(a)*r-.1,.0+-np.sin(a)*r-.0))
    horn+= [P(cap(pts[i],pts[i+1],.062*(1-i/17),.062*(1-(i+1)/17)),hn*(1 if i%2 else .72),.1,1,.012) for i in range(14)]
horns=build(horn,tris=5000,vox=.011)
stole=build([P(torus((0,.6,.02),.25,.05,.15,.8),pu,.2,1,.02),P(cap((-.13,.55,.3),(-.15,.24,.37),.055),pu,.2,1,.02),P(cap((.13,.55,.3),(.15,.24,.37),.055),pu,.2,1,.02)],tris=3000)
bellp=[sph((0,.555,.345),.06,br2,3),sph((0,.5,.35),.022,br2*.5,3)]
arm=lambda s:build([P(cap((s*.31,.5,.04),(s*.39,.29,.1),.085,.07),wo,1.2),P(ell((s*.4,.24,.12),(.06,.055,.06)),hf,.1,1,.02)],tris=2000,pivot=(s*.28,.52,.03))
leg=lambda s:build([P(cap((s*.14,.2,.03),(s*.14,.09,.04),.09,.08),wo,1.0),P(ell((s*.14,.05,.06),(.085,.055,.1)),hf,.1,1,.02)],tris=1600,pivot=(s*.14,.18,.03))
chars['bellwether']=dict(body=merge([body,horns,stole]+bellp+eye(body,.085,.82,.3,.034,BLK)+[sph((0,.75,.36),.03,hexc('#5b3a3a'),1,(1.2,.8,.6))]),armL=arm(-1),armR=arm(1),legL=leg(-1),legR=leg(1))
# ---------- Sable Quill: a plush raccoon ----------
gr=hexc('#8d8f98'); ms=hexc('#2a2a33'); wh=hexc('#eceaf0'); em=hexc('#f0643c')
def ps(v,n,c,f,m):
    x,y,z=v.T; ax=np.abs(x); fz=m==0
    mask=np.exp(-(((ax-.115)/.085)**2+((y-.775+.35*(ax-.1))/.06)**2)*1.3)*sm(.02,.1,z); c=mixc(c,ms,np.clip(mask*2.2,0,1)*fz)
    brow=np.exp(-(((ax-.12)/.1)**2+((y-.885+.3*(ax-.12))/.032)**2))*sm(.0,.1,z); c=mixc(c,wh,np.clip(brow*1.8,0,1)*fz)
    muz=sm(.17,.09,L(v-np.array([0,.7,.25]),axis=1)); c=mixc(c,wh,muz*fz); st=np.exp(-(x/.025)**2)*sm(.72,.8,y)*sm(.0,.1,z); c=mixc(c,ms,st*fz*.8)
    b=sm(.1,.24,z)*sm(.55,.42,y)*sm(.22,.12,ax); c=mixc(c,wh*.85,b*fz); return c,f
body=build([P(ell((0,.36,0),(.27,.32,.25)),gr),P(ell((0,.77,.02),(.27,.215,.225)),gr,k=.09),P(ell((0,.705,.2),(.1,.075,.1)),wh,.6,k=.05)]+[P(ell((s*.19,.96,0),(.085,.1,.045),rot(0,0,-s*.35)),gr,k=.03) for s in(-1,1)]+[P(ell((s*.19,.955,.032),(.05,.065,.025),rot(0,0,-s*.35)),ms,.5,k=.01) for s in(-1,1)],ps,tris=10000)
def pt(v,n,c,f,m): t=v[:,1]*.75-v[:,2]*.65; return mixc(c,ms,(np.sin(t*24+1.2)>.1)*1.),f
tail=build([P(cap((0,.18,-.2),(0,.26,-.45),.075,.12),gr,1.4),P(cap((0,.26,-.45),(.05,.62,-.58),.12,.11),gr,1.4,k=.08),P(ell((.055,.68,-.57),(.1,.12,.1)),gr,1.4,k=.06)],pt,tris=4000)
scarf=build([P(torus((0,.58,.01),.205,.055,.08,.9),em,.25,1,.02),P(cap((-.12,.55,.2),(-.27,.4,.27),.05,.065),em,.25,1,.03)],tris=3000)
arm=lambda s:build([P(cap((s*.24,.48,.02),(s*.34,.25,.08),.075,.065),gr),P(ell((s*.35,.21,.1),(.065,.06,.065)),ms,.6,k=.02)],tris=2000,pivot=(s*.22,.5,.02))
leg=lambda s:build([P(cap((s*.13,.16,.02),(s*.13,.07,.04),.09,.08),gr),P(ell((s*.13,.05,.09),(.08,.055,.12)),ms,.6,k=.02)],tris=1600,pivot=(s*.13,.16,.02))
chars['sable']=dict(body=merge([body,tail,scarf]+eye(body,.105,.79,.25,.036,BLK)+[sph((0,.735,.31),.034,BLK,2,(1.2,.8,.7))]),armL=arm(-1),armR=arm(1),legL=leg(-1),legR=leg(1))
# ---------- Grumble: a plush gargoyle bat ----------
st=hexc('#7d8ba3'); sd=hexc('#465069'); pk=hexc('#d08a9c'); hr=hexc('#d9cdb4')
def pg(v,n,c,f,m):
    x,y,z=v.T; b=sm(.08,.24,z)*sm(.5,.36,y)*sm(.24,.12,np.abs(x)); c=mixc(c,hexc('#b9c2d0'),b*(m==0)); sp=(np.sin(v@np.array([31,17,23]))*np.sin(v@np.array([-13,29,19]))>.72)*.35; return mixc(c,sd,sp*(m==0)),f
body=build([P(ell((0,.32,0),(.3,.29,.27)),st),P(ell((0,.7,.03),(.29,.23,.24)),st,k=.09),P(ell((0,.63,.23),(.11,.07,.08)),hexc('#a9b4c6'),.6,k=.05)]+[P(cap((s*.09,.86,.17),(s*.2,.9,.14),.032,.024),sd,.9,k=.03) for s in(-1,1)]+[P(ell((s*.27,.92,0),(.12,.2,.05),rot(0,0,-s*.5)),st,k=.03) for s in(-1,1)]+[P(ell((s*.275,.915,.035),(.07,.14,.025),rot(0,0,-s*.5)),pk,.35,k=.01) for s in(-1,1)],pg,tris=11000)
hh=build([P(cap((s*.1,.9,.03),(s*.13,1.02,.0),.034,.008),hr,0,1,.01) for s in(-1,1)],tris=900,vox=.009)
fang=build([P(cap((s*.05,.615,.29),(s*.05,.555,.3),.018,.005),hexc('#fffaf0'),0,1,.003) for s in(-1,1)],tris=500,vox=.006)
def bw(s): return build([P(ell((s*.42,.5,-.1),(.2,.13,.025),rot(0,0,s*.3)),sd,.35,k=.02)]+[P(cap((s*.26,.45,-.09),(s*(.58-.09*i),.62-.16*i,-.11),.022,.012),st,.6,k=.03) for i in range(3)],tris=2600,pivot=(s*.24,.45,-.09))
leg=lambda s:build([P(ell((s*.16,.06,.12),(.1,.065,.13)),sd,.7,k=.03)]+[P(ell((s*.16+dx,.045,.24),(.026,.026,.035)),hr,0,1,.01) for dx in(-.055,0,.055)],tris=1500,pivot=(s*.16,.1,.02))
chars['grumble']=dict(body=merge([body,hh,fang]+eye(body,.115,.74,.26,.046,BLK)+[sph((0,.675,.315),.026,hexc('#3b2a35'),1,(1.4,.9,.7))]+stitches(body,[(0,y,.35) for y in np.arange(.12,.5,.06)],sd)),armL=bw(-1),armR=bw(1),legL=leg(-1),legR=leg(1))
# ---------- the choir mice ----------
mo=hexc('#d8c3a5'); su=hexc('#c8412b')
def pm(v,n,c,f,m): x,y,z=v.T; return mixc(c,wh,sm(.05,.18,z)*sm(.75,.55,y)*(m==0)*.7),f
body=build([P(ell((0,.32,0),(.23,.3,.22)),mo),P(ell((0,.7,.03),(.21,.185,.2)),mo,k=.08),P(ell((0,.665,.19),(.07,.055,.09)),mo,.7,k=.05)]+[P(ell((s*.2,.87,-.01),(.13,.13,.035)),mo,k=.02) for s in(-1,1)]+[P(ell((s*.2,.87,.02),(.09,.09,.02)),pk,.3,k=.01) for s in(-1,1)],pm,tris=7000)
robe=build([P(cap((0,.1,0),(0,.42,0),.265,.2),su,.2,1,.02),P(torus((0,.52,.01),.15,.05,.1,.7),wh,.4,1,.02)],tris=2500)
arm=lambda s:build([P(cap((s*.19,.45,.03),(s*.27,.27,.12),.065,.055),su,.2,1),P(ell((s*.275,.24,.14),(.045,.045,.045)),mo,.6,k=.02)],tris=1300,pivot=(s*.18,.46,.03))
leg=lambda s:build([P(ell((s*.1,.04,.08),(.065,.045,.1)),pk*.9,.3,k=.02)],tris=700,pivot=(s*.1,.08,.02))
chars['mouse']=dict(body=merge([body,robe]+eye(body,.085,.735,.2,.03,BLK)+[sph((0,.68,.29),.026,pk,1)]),armL=arm(-1),armR=arm(1),legL=leg(-1),legR=leg(1))
# ---------- pack ----------
from scipy.spatial import cKDTree
def lod(m,keep):
    if 'ms' in m:
        return merge([lod(x,keep) if len(x['f'])>1500 else x for x in m['ms']])
    if len(m['f'])<1500: return m
    v,f=fs.simplify(m['v'].astype(np.float32),m['f'].astype(np.int32),1-keep); i=cKDTree(m['v']).query(v)[1]; q={k:m[k][i] for k in('n','c','fur','mat')}; f=np.array(f); fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); s=(fn*q['n'][f[:,0]]).sum(1)<0; f[s]=f[s][:,::-1]; q.update(v=v,f=f,pivot=m['pivot']); return q
for n in list(chars): chars[n+'_lo']={k:lod(m,.5) for k,m in chars[n].items()}
blob=b''; idx={}
for name,parts in chars.items():
    idx[name]={}
    for pn,m in parts.items():
        nv=len(m['v']); q=np.round(m['v']*16000).astype('<i2'); n=np.round(m['n']*127).astype('i1'); c=np.round(np.clip(m['c'],0,1)**(1/2.2)*255).astype('u1'); a=np.stack([np.clip(m['fur']*127,0,255),m['mat']*40],1).astype('u1')
        buf=q.tobytes(); buf+=b'\0'*(-len(buf)%4); nb=np.concatenate([n,np.zeros((nv,1),'i1')],1).tobytes(); cb=np.concatenate([c,a[:,:1]],1).tobytes(); mb=a[:,1].tobytes(); mb+=b'\0'*(-len(mb)%4); fb=m['f'].astype('<u2').tobytes(); assert nv<65536; fb+=b'\0'*(-len(fb)%4)
        idx[name][pn]=dict(o=len(blob),nv=nv,nf=len(m['f']),p=[float(x) for x in m['pivot']]); blob+=buf+nb+cb+mb+fb
    print(name,sum(len(p['f']) for p in parts.values()),'triangles')
open('public/models/plush.bin','wb').write(blob); json.dump(idx,open('src/data/plush.json','w')); print(len(blob)//1024,'KB')
