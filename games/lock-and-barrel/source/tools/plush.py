# Lock and Barrel. Produced by Jack Orville Rose Jr. Sews every plush animal: soft shapes, seams, stitched-on parts, bones and stuffing shade.
import numpy as np, json, os, sys
from numba import njit, prange
from skimage.measure import marching_cubes
hx=lambda h:np.array([((int(h[i:i+2],16)/255)/12.92 if int(h[i:i+2],16)/255<=.04045 else ((int(h[i:i+2],16)/255+.055)/1.055)**2.4) for i in(1,3,5)],np.float32)
@njit(parallel=True,fastmath=True,cache=True)
def ev(P,T,A,B,R,K):  # signed distance of every point to every part
    n=P.shape[0]; m=T.shape[0]; D=np.empty((n,m),np.float32)
    for i in prange(n):
        x,y,z=P[i]
        for j in range(m):
            t=T[j]; px,py,pz=x-A[j,0],y-A[j,1],z-A[j,2]
            if t==0: # stretched ball: A centre, B radii, R rotation
                r=R[j]; a=r[0]*px+r[1]*py+r[2]*pz; b=r[3]*px+r[4]*py+r[5]*pz; c=r[6]*px+r[7]*py+r[8]*pz
                a1,b1,c1=a/B[j,0],b/B[j,1],c/B[j,2]; k0=np.sqrt(a1*a1+b1*b1+c1*c1)+1e-9; a2,b2,c2=a1/B[j,0],b1/B[j,1],c1/B[j,2]; k1=np.sqrt(a2*a2+b2*b2+c2*c2)+1e-9; d=k0*(k0-1)/k1
            elif t==1: # limb: A to B, radii K0 K1
                bx,by,bz=B[j,0]-A[j,0],B[j,1]-A[j,1],B[j,2]-A[j,2]; h=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-12); h=min(1.,max(0.,h)); dx,dy,dz=px-bx*h,py-by*h,pz-bz*h; d=np.sqrt(dx*dx+dy*dy+dz*dz)-(K[j,0]+(K[j,1]-K[j,0])*h)
            elif t==2: # ring: B = radii (R, r), local y axis
                r=R[j]; a=r[0]*px+r[1]*py+r[2]*pz; b=r[3]*px+r[4]*py+r[5]*pz; c=r[6]*px+r[7]*py+r[8]*pz; q=np.sqrt(a*a+c*c)-B[j,0]; d=np.sqrt(q*q+b*b)-B[j,1]
            elif t==3: # round-edged box
                r=R[j]; a=abs(r[0]*px+r[1]*py+r[2]*pz)-B[j,0]+K[j,0]; b=abs(r[3]*px+r[4]*py+r[5]*pz)-B[j,1]+K[j,0]; c=abs(r[6]*px+r[7]*py+r[8]*pz)-B[j,2]+K[j,0]; d=np.sqrt(max(a,0.)**2+max(b,0.)**2+max(c,0.)**2)+min(max(a,b,c),0.)-K[j,0]
            else: # tin or barrel: B0 radius, B1 half height, K0 rounding, K1 bulge
                r=R[j]; a=r[0]*px+r[1]*py+r[2]*pz; b=r[3]*px+r[4]*py+r[5]*pz; c=r[6]*px+r[7]*py+r[8]*pz; u=b/B[j,1]; rr=B[j,0]+K[j,1]*(1-u*u); q=np.sqrt(a*a+c*c)-rr+K[j,0]; v=abs(b)-B[j,1]+K[j,0]; d=np.sqrt(max(q,0.)**2+max(v,0.)**2)+min(max(q,v),0.)-K[j,0]
            D[i,j]=d
    return D
def rot(rx=0,ry=0,rz=0):
    a,b,c=np.radians([rx,ry,rz]); X=np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]]); Y=np.array([[np.cos(b),0,np.sin(b)],[0,1,0],[-np.sin(b),0,np.cos(b)]]); Z=np.array([[np.cos(c),-np.sin(c),0],[np.sin(c),np.cos(c),0],[0,0,1]]); return (Y@X@Z).T
METAL={'#d8a440','#e0b04a','#a9b2b8','#c4ccd0','#8d979d','#6d767c','#7d7468','#b8863a','#8f6526','#c98a3a','#a08446'}
class Toy:
    def __init__(s,name): s.name=name; s.bones=[]; s.parts={'fur':[],'cloth':[],'gloss':[],'metal':[]}; s.paint=[]; s.seams=[]; s.vox=.014; s.k=.05
    def bone(s,n,p,par=None): s.bones.append((n,p,par)); return s
    def add(s,g,t,a,b,col,bone,r=(0,0,0),k=(0,0),mir=False,bl=None):
        if g=='gloss' and col in METAL: g='metal'
        s.parts[g].append(dict(t=t,a=a,b=b,r=rot(*r),k=k,c=hx(col),bone=bone,bl=bl))
        if mir:
            m=lambda v:(-v[0],v[1],v[2]); bn=bone[:-1]+'R' if bone.endswith('L') else bone
            s.parts[g].append(dict(t=t,a=m(a),b=m(b) if t==1 else b,r=rot(r[0],-r[1],-r[2]),k=k,c=hx(col),bone=bn,bl=bl))
    def ball(s,g,c,r,col,bone,rt=(0,0,0),mir=False,bl=None): s.add(g,0,c,r if np.ndim(r) else (r,r,r),col,bone,rt,(0,0),mir,bl)
    def limb(s,g,a,b,r1,r2,col,bone,mir=False,bl=None): s.add(g,1,a,b,col,bone,(0,0,0),(r1,r2),mir,bl)
    def ring(s,g,c,R,r,col,bone,rt=(0,0,0),mir=False): s.add(g,2,c,(R,r,0),col,bone,rt,(0,0),mir)
    def box(s,g,c,h,rd,col,bone,rt=(0,0,0),mir=False): s.add(g,3,c,h,col,bone,rt,(rd,0),mir)
    def tin(s,g,c,R,h,rd,col,bone,rt=(0,0,0),bulge=0,mir=False): s.add(g,4,c,(R,h,0),col,bone,rt,(rd,bulge),mir)
def arr(L): return (np.array([p['t'] for p in L],np.int64),np.array([p['a'] for p in L],np.float32),np.array([p['b'] for p in L],np.float32),np.array([p['r'].ravel() for p in L],np.float32),np.array([p['k'] for p in L],np.float32))
def smin(D,k):
    m=D.min(1); return m-k*np.log(np.exp(-(D-m[:,None])/k).sum(1))
def bake(t):
    out=[]; bi={b[0]:i for i,b in enumerate(t.bones)}; allp=sum(t.parts.values(),[]); FA=arr(allp)
    for g in('fur','cloth','gloss','metal'):
        L=t.parts[g]
        if not L: continue
        A=arr(L); lo=np.min([np.minimum(p['a'],p['b'] if p['t']==1 else p['a'])-(max(p['k']) if p['t']==1 else max(np.abs(p['b']))*1.02+(p['b'][1] if p['t']==2 else 0)+p['k'][1]) for p in L],0)-.05; hi=np.max([np.maximum(p['a'],p['b'] if p['t']==1 else p['a'])+(max(p['k']) if p['t']==1 else max(np.abs(p['b']))*1.02+(p['b'][1] if p['t']==2 else 0)+p['k'][1]) for p in L],0)+.05
        v=t.vox*(1 if g=='fur' else .72 if g=='cloth' else .8); n=np.ceil((hi-lo)/v).astype(int)+1; ax=[lo[i]+np.arange(n[i])*v for i in range(3)]; k=t.k*(1 if g=='fur' else .28 if g=='cloth' else .08)
        def field(P):
            d=smin(ev(P,*A),k*.42)
            if g=='fur':
                for f,w,dp in t.seams: q=f(P); d=d+dp*np.exp(-(q/w)**2)
            return d
        F=np.empty(n,np.float32); yz=np.stack(np.meshgrid(ax[1],ax[2],indexing='ij'),-1).reshape(-1,2).astype(np.float32); bs=max(1,int(4e5/len(yz)))
        for i in range(0,n[0],bs):
            xs=ax[0][i:i+bs]; P=np.concatenate([np.concatenate([np.full((len(yz),1),x,np.float32),yz],1) for x in xs]); F[i:i+bs]=field(P).reshape(len(xs),n[1],n[2])
        V,I,_,_=marching_cubes(F,0,spacing=(v,v,v)); V=(V+lo).astype(np.float32); e=.006; N=np.stack([field(V+np.eye(3,dtype=np.float32)[a]*e)-field(V-np.eye(3,dtype=np.float32)[a]*e) for a in range(3)],1); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        tri=V[I]; fn=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]); 
        if (np.einsum('ij,ij->i',fn,N[I[:,0]])<0).mean()>.5: I=I[:,::-1]
        D=ev(V,*A); W=np.exp(-(D-D.min(1,keepdims=True))/(.018 if g=='fur' else .003)); W/=W.sum(1,keepdims=True); C=W@np.array([p['c'] for p in L],np.float32)
        for gg,f in t.paint:
            if gg==g: C=f(V,C,N)
        BW=np.exp(-(D-D.min(1,keepdims=True))/(.05 if g=='fur' else .006)); S=np.zeros((len(V),len(t.bones)),np.float32)
        for j,p in enumerate(L):
            if p['bl']: 
                for b,w in p['bl'](V): S[:,bi[b]]+=BW[:,j]*w
            else: S[:,bi[p['bone']]]+=BW[:,j]
        ix=np.argsort(-S,1)[:,:4]; sw=np.take_along_axis(S,ix,1); 
        if ix.shape[1]<4: ix=np.pad(ix,((0,0),(0,4-ix.shape[1]))); sw=np.pad(sw,((0,0),(0,4-sw.shape[1])))
        sw/=sw.sum(1,keepdims=True); ao=np.ones(len(V),np.float32)
        for h,wt in((.03,.5),(.07,.5),(.14,.45),(.25,.35)): ao-=wt*np.clip((h-ev(V+N*h,*FA).min(1))/h,0,1)*.62
        out.append((g,V,N,np.clip(C,0,1),np.clip(ao,.22,1),ix.astype(np.uint8),sw,I.astype(np.uint32)))
    return out
TOYS={}
def toy(f): TOYS[f.__name__]=f; return f
mix=lambda C,c,m:C+(hx(c)-C)*np.clip(m,0,1)[:,None]
sst=lambda x,a,b:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
def body(t,h,fur,belly,hr=.31,fat=1.,leg=.15,arm=.24,foot=None):  # shared stuffed-animal frame, h is hip height
    hy=h+.62; t.hy=hy
    t.bone('root',(0,0,0)).bone('hips',(0,h,0),'root').bone('chest',(0,h+.24,0),'hips').bone('head',(0,hy-.2,.01),'chest').bone('armL',(.19*fat,h+.32,.02),'chest').bone('armR',(-.19*fat,h+.32,.02),'chest').bone('handL',(.33*fat,h+.18,.06),'armL').bone('handR',(-.33*fat,h+.18,.06),'armR').bone('legL',(.11*fat,h-.02,0),'hips').bone('legR',(-.11*fat,h-.02,0),'hips').bone('footL',(.115*fat,.09,.02),'legL').bone('footR',(-.115*fat,.09,.02),'legR').bone('tail',(0,h+.02,-.2*fat),'hips')
    t.ball('fur',(0,h+.05,0),(.235*fat,.22,.215*fat),fur,'hips'); t.ball('fur',(0,h+.26,.0),(.19*fat,.2,.175*fat),fur,'chest'); t.limb('fur',(.18*fat,h+.31,.02),(.335*fat,h+.17,.07),.078,.07,fur,'armL',True); t.ball('fur',(.355*fat,h+.14,.085),(.085,.08,.085),foot or fur,'handL',(0,0,0),True); t.limb('fur',(.11*fat,h,0),(.115*fat,.12,.01),.1,.085,fur,'legL',True); t.ball('fur',(.12*fat,.075,.055),(.092,.075,.14),foot or fur,'footL',(0,0,0),True)
    t.seams.append((lambda P:np.where((P[:,1]<h+.45)&(P[:,2]>0),P[:,0],9),.008,.012))
    if belly: t.paint.append(('fur',lambda V,C,N:mix(C,belly,sst(V[:,2],.05,.13)*sst(.17*fat-np.hypot(V[:,0]*1.0,(V[:,1]-h-.12)*.62),0,.03)*(V[:,1]<h+.42)*(np.abs(V[:,0])<.2*fat))))
def eyes(t,x,y,z,r=.045,g='gloss',col='#0a0706',lid=None,b='head',white=None):
    if white: t.ball(g,(x,y,z-r*.35),(r*1.5,r*1.65,r*.9),white,b,(0,0,0),True)
    t.ball(g,(x,y,z),(r,r*1.12,r*.8),col,b,(0,0,0),True); t.ball(g,(x+r*.3,y+r*.42,z+r*.62),(r*.24,)*3,'#ffffff',b); t.ball(g,(-x+r*.3,y+r*.42,z+r*.62),(r*.24,)*3,'#ffffff',b)
@toy
def gus():
    t=Toy('gus'); t.vox=.0125; body(t,.36,'#5d5a5b','#dcd3c2',fat=1.12,foot='#2b2829'); hy=t.hy
    t.ball('fur',(0,hy,.01),(.3,.27,.27),'#e9e2d3','head'); t.ball('fur',(0,hy-.075,.25),(.135,.11,.15),'#f0eadc','head'); t.ball('fur',(.235,hy+.19,-.03),(.075,.08,.045),'#f0eadc','head',(0,20,-25),True); t.ball('fur',(.232,hy+.185,0),(.045,.05,.035),'#3a3536','head',(0,20,-25),True); t.limb('fur',(0,.38,-.22),(0,.36,-.4),.07,.05,'#e6dfcf','tail')
    t.paint.append(('fur',lambda V,C,N:mix(C,'#262324',(V[:,1]>hy-.26)*sst(.078-np.abs(np.abs(V[:,0])-.128-.035*(V[:,1]-hy)),0,.016)*sst(V[:,1]-hy+.17+.28*np.maximum(0,V[:,2]-.18),0,.03)*(np.abs(V[:,0])<.23)*sst(.34-V[:,2],0,.02)))); t.seams.append((lambda P:np.where(P[:,1]>hy+.02,P[:,0],9),.008,.010))
    t.ball('gloss',(0,hy-.025,.392),(.052,.042,.036),'#141011','head'); eyes(t,.128,hy+.045,.238,.042)
    # flat cap, waistcoat, brass buttons, whistle
    t.ball('cloth',(0,hy+.215,-.03),(.275,.095,.26),'#7a4f2c','head',(-10,0,0)); t.ball('cloth',(0,hy+.185,.2),(.19,.024,.12),'#6a4224','head',(12,0,0)); t.ball('cloth',(0,hy+.31,-.045),(.025,.018,.025),'#54331b','head')
    t.ball('cloth',(.105,.585,.0),(.135,.215,.222),'#1d5a6d','chest',(0,0,6),True); t.ball('cloth',(.1,.46,.0),(.17,.12,.258),'#1d5a6d','hips',(0,0,0),True)
    for y in(.44,.53,.62): t.ball('gloss',(.03,y,.247-.12*max(0,y-.5)),(.02,.02,.012),'#d8a440','hips' if y<.5 else 'chest')
    t.tin('gloss',(-.07,.63,.205),.022,.03,.006,'#e0b04a','chest',(80,0,0)); return t
@toy
def etta():
    t=Toy('etta'); t.vox=.0125; body(t,.36,'#c9945f','#f6ead4',fat=.95,foot='#f3e4ca'); hy=t.hy
    t.bone('earL',(.095,hy+.21,-.02),'head').bone('earR',(-.095,hy+.21,-.02),'head').bone('tipL',(.15,hy+.47,-.04),'earL').bone('tipR',(-.15,hy+.47,-.04),'earR').bone('sc1',(-.12,.72,-.13),'chest').bone('sc2',(-.2,.7,-.3),'sc1')
    t.ball('fur',(0,hy,.01),(.275,.265,.255),'#cf9a65','head'); t.ball('fur',(.068,hy-.085,.215),(.095,.078,.08),'#f6ead4','head',(0,0,0),True); t.ball('fur',(0,hy-.15,.185),(.07,.05,.07),'#f6ead4','head')
    t.limb('fur',(.095,hy+.2,-.02),(.15,hy+.47,-.04),.066,.078,'#c58f5a','earL',True); t.limb('fur',(.15,hy+.47,-.04),(.19,hy+.69,-.05),.076,.045,'#a87444','tipL',True); t.ball('fur',(0,.4,-.25),(.1,.1,.1),'#fbf3e2','tail')
    t.paint.append(('fur',lambda V,C,N:mix(C,'#e79a94',(V[:,1]>hy+.25)*sst(N[:,2],.35,.7)*sst(.05-np.abs(np.abs(V[:,0])-(.095+(V[:,1]-hy-.2)*.2)),0,.012)))); t.paint.append(('fur',lambda V,C,N:mix(C,'#f8eedb',(V[:,1]>hy-.2)*(V[:,1]<hy+.2)*sst(V[:,2],.12,.2)*sst(.05-np.abs(V[:,0])+(hy-V[:,1])*.25,0,.03)*.9)))
    t.ball('gloss',(0,hy-.035,.292),(.036,.026,.024),'#d9716a','head'); eyes(t,.122,hy+.035,.226,.045); t.box('cloth',(0,hy-.125,.268),(.028,.026,.008),.006,'#fffaf0','head')
    t.ring('cloth',(0,.755,0),.158,.052,'#e0573f','chest',(6,0,0)); t.limb('cloth',(-.12,.72,-.13),(-.2,.7,-.3),.05,.052,'#e0573f','sc1'); t.limb('cloth',(-.2,.7,-.3),(-.25,.66,-.5),.052,.058,'#d24a34','sc2'); t.box('cloth',(0,.46,.0),(.232,.115,.222),.1,'#33506e','hips'); t.box('cloth',(0,.585,.165),(.1,.075,.02),.015,'#33506e','chest',(-14,0,0)); t.limb('cloth',(.09,.64,.155),(.12,.72,-.05),.022,.022,'#33506e','chest',True); t.ball('gloss',(.082,.635,.187),(.02,.02,.01),'#d8a440','chest',(0,0,0),True); return t
@toy
def pip():
    t=Toy('pip'); t.vox=.011; body(t,.2,'#c98d4f','#fbeeda',fat=.72); hy=t.hy-.16; t.bones[3]=('head',(0,hy-.16,.01),'chest'); t.ball('fur',(0,hy,.01),(.235,.215,.215),'#d39a5b','head'); t.ball('fur',(0,hy-.06,.18),(.09,.075,.09),'#fbeeda','head'); t.ball('fur',(.18,hy+.17,-.02),(.11,.115,.04),'#d39a5b','head',(0,15,-20),True); t.ball('fur',(.18,hy+.17,.008),(.075,.08,.03),'#eeb0a4','head',(0,15,-20),True); t.limb('fur',(0,.2,-.15),(0,.42,-.33),.06,.1,'#b87b3f','tail'); t.ball('gloss',(0,hy-.03,.27),(.026,.022,.02),'#4a2a24','head'); eyes(t,.095,hy+.03,.19,.04)
    t.ball('cloth',(0,hy+.17,0),(.17,.1,.17),'#f0b92e','head'); t.tin('cloth',(0,hy+.13,.0),.2,.014,.012,'#f0b92e','head'); t.tin('gloss',(0,hy+.19,.16),.04,.02,.008,'#fff2b8','head',(75,0,0)); t.ring('cloth',(0,.47,0),.105,.032,'#2f7a55','chest'); return t
@toy
def quillon():
    t=Toy('quillon'); t.vox=.0135; t.bone('root',(0,0,0)).bone('hips',(0,.42,0),'root').bone('chest',(0,.6,.04),'hips').bone('neck',(0,.78,.1),'chest').bone('head',(0,1.16,.14),'neck').bone('armL',(.22,.66,.0),'chest').bone('armR',(-.22,.66,.0),'chest').bone('handL',(.27,.45,-.06),'armL').bone('handR',(-.27,.45,-.06),'armR').bone('legL',(.1,.3,.02),'hips').bone('legR',(-.1,.3,.02),'hips').bone('footL',(.1,.05,.05),'legL').bone('footR',(-.1,.05,.05),'legR').bone('tail',(0,.5,-.3),'hips'); t.hy=1.24
    t.ball('fur',(0,.5,-.03),(.27,.26,.34),'#f4f1e8','hips'); t.ball('fur',(0,.64,.07),(.2,.2,.2),'#f4f1e8','chest'); t.limb('fur',(0,.76,.1),(0,1.16,.14),.105,.085,'#f7f4ec','neck'); t.ball('fur',(0,1.24,.15),(.15,.145,.16),'#f7f4ec','head'); t.ball('fur',(.255,.56,-.04),(.07,.17,.24),'#e4dfd2','armL',(-20,0,0),True); t.limb('fur',(0,.55,-.3),(0,.64,-.46),.1,.03,'#e9e4d8','tail'); t.limb('cloth',(.1,.3,.02),(.1,.06,.03),.03,.028,'#ee9a2c','legL',True); t.box('cloth',(.1,.03,.09),(.075,.022,.11),.02,'#ee9a2c','footL',(0,0,0),True)
    t.ball('cloth',(0,1.225,.32),(.068,.032,.12),'#f0982a','head',(6,0,0)); t.ball('cloth',(0,1.19,.3),(.055,.022,.095),'#d97f1a','head',(10,0,0)); eyes(t,.1,1.28,.25,.03); t.ring('gloss',(.105,1.28,.262),.05,.008,'#d8a440','head',(78,20,0)); t.ball('cloth',(0,1.41,.12),(.135,.115,.135),'#23262b','head'); t.tin('cloth',(0,1.355,.12),.2,.013,.011,'#23262b','head'); t.ring('cloth',(0,1.375,.12),.132,.017,'#a33b34','head'); t.box('cloth',(0,.79,.235),(.085,.036,.02),.016,'#a33b34','chest',(-20,0,0)); t.ball('cloth',(0,.79,.25),(.024,)*3,'#7d2822','chest'); return t
def folk(t,fur,belly,hd,**k): body(t,.27,fur,belly,**k); hy=t.hy-.1; t.bones[3]=('head',(0,hy-.18,.01),'chest'); t.hy=hy; t.ball('fur',(0,hy,.01),hd,fur,'head'); return hy
@toy
def tibbs():
    t=Toy('tibbs'); hy=folk(t,'#8fa35c','#dfd9a8',(.2,.19,.2),fat=1.0); t.ball('fur',(0,hy-.05,.16),(.12,.08,.09),'#9db069','head'); t.ball('cloth',(0,.44,-.13),(.32,.33,.2),'#7a5a34','chest'); 
    t.paint.append(('cloth',lambda V,C,N:mix(C,'#4b361d',(V[:,2]<-.05)*(V[:,1]<.8)*sst(np.cos(V[:,0]*30)*np.cos(V[:,1]*26),.5,.2)*.0+(V[:,2]<-.1)*(V[:,1]<.8)*sst(np.maximum(np.cos(V[:,0]*28),np.cos(V[:,1]*28)),.9,.97)))); eyes(t,.095,hy+.04,.175,.03); t.ball('cloth',(0,hy+.09,-.03),(.215,.15,.2),'#b85c74','head'); t.ring('cloth',(0,hy+.05,-.01),.2,.03,'#d98a9c','head',(12,0,0)); t.ring('gloss',(.1,hy+.035,.205),.05,.007,'#d8a440','head',(85,10,0),True); return t
@toy
def otis():
    t=Toy('otis'); hy=folk(t,'#d9b48a','#f3e3c6',(.21,.19,.2),fat=.95); t.limb('fur',(0,hy-.04,.15),(0,hy-.05,.3),.09,.04,'#ecd3ae','head'); t.ball('gloss',(0,hy-.04,.34),(.034,)*3,'#17100e','head'); eyes(t,.09,hy+.04,.17,.032); rng=np.random.default_rng(4)
    for i in range(70):
        a=rng.uniform(.15,np.pi-.15); b=rng.uniform(-.2,1.); d=np.array([np.cos(a),b*.9,-np.sin(a)*.95-.05]); d/=np.linalg.norm(d); hd=i%2; c=np.array([0,hy+.02,-.0]) if hd else np.array([0,.42,0]); r=.19; p=c+d*r; q=c+d*(r+.15)+np.array([0,.02,-.03]); t.limb('fur',tuple(p),tuple(q),.038,.012,'#7a5233' if i%3 else '#5e3c24','head' if hd else 'chest')
    t.ring('cloth',(0,hy-.19,.0),.13,.035,'#3f79b5','chest'); return t
@toy
def bram():
    t=Toy('bram'); hy=folk(t,'#3d3a44','#6b6672',(.21,.2,.2),fat=1.05,foot='#e9a59a'); t.limb('fur',(0,hy-.04,.14),(0,hy-.02,.31),.1,.045,'#4a4652','head'); t.ball('gloss',(0,hy-.02,.355),(.045,.04,.035),'#e8837c','head'); eyes(t,.075,hy+.055,.185,.014); t.ball('cloth',(0,hy+.14,-.02),(.2,.09,.2),'#c9732d','head'); t.tin('cloth',(0,hy+.115,.0),.225,.014,.012,'#c9732d','head'); return t
@toy
def fern():
    t=Toy('fern'); hy=folk(t,'#66a54a','#e3edb4',(.235,.17,.2),fat=.95); t.ball('fur',(.12,hy+.14,.05),(.08,.08,.08),'#66a54a','head',(0,0,0),True); eyes(t,.125,hy+.155,.115,.04,white='#fff8d8'); t.limb('cloth',(-.12,hy-.05,.175),(.12,hy-.05,.175),.012,.012,'#2f5a22','head'); t.ring('cloth',(0,hy-.17,.0),.13,.04,'#f0c23c','chest'); t.ball('cloth',(0,.36,0),(.265,.2,.25),'#f0c23c','hips'); return t
@toy
def wink():
    t=Toy('wink'); hy=folk(t,'#d9682e','#f7c766',(.18,.16,.19),fat=.85); t.ball('fur',(0,hy-.03,.15),(.13,.08,.1),'#e27a3c','head'); eyes(t,.1,hy+.06,.14,.036); t.limb('fur',(0,.27,-.18),(0,.12,-.5),.09,.03,'#d9682e','tail')
    for i in range(6): t.ball('fur',(0,hy+.16-.012*i*i,-.02-.055*i),(.02,.05,.045),'#8e3417','head' if i<3 else 'chest')
    t.box('cloth',(0,hy+.17,0),(.11,.07,.11),.03,'#2a4b7c','head'); t.tin('cloth',(0,hy+.115,.03),.17,.012,.01,'#22406b','head'); return t
# ---- pests: crabs, eels and their friends ----
def crab(t,col,bel,w=.42,h=.27,eye=.12,claw=1.,dark='#7e2417'):
    t.vox=.0145; t.bone('root',(0,0,0)).bone('hips',(0,.36,0),'root').bone('head',(0,.55,.12),'hips').bone('armL',(w*.85,.4,.12),'hips').bone('armR',(-w*.85,.4,.12),'hips').bone('handL',(w*1.2,.5,.26),'armL').bone('handR',(-w*1.2,.5,.26),'armR').bone('jawL',(w*1.2,.56,.3),'handL').bone('jawR',(-w*1.2,.56,.3),'handR')
    for i in range(3): t.bone(f'l{i}L',(w*.7,.3,-.12+.12*i-.05),'hips').bone(f'l{i}R',(-w*.7,.3,-.12+.12*i-.05),'hips')
    t.ball('fur',(0,.36,0),(w,h,.3),col,'hips'); t.ball('fur',(0,.27,.02),(w*.86,.18,.27),bel,'hips'); t.limb('fur',(w*.8,.4,.1),(w*1.17,.46,.22),.07,.065,col,'armL',True); t.ball('fur',(w*1.24,.52,.3),(.13*claw,.125*claw,.12*claw),col,'handL',(0,0,0),True); t.limb('fur',(w*1.3,.58,.35),(w*1.2,.72*claw+.02,.4),.066*claw,.03,dark,'jawL',True); t.limb('fur',(w*1.36,.52,.36),(w*1.42,.68*claw+.02,.4),.066*claw,.028,col,'handL',True)
    for i in range(3): z=-.17+.12*i; t.limb('fur',(w*.68,.3,z),(w*1.06,.24,z*1.4),.05,.045,dark,f'l{i}L',True); t.limb('fur',(w*1.06,.24,z*1.4),(w*1.12,.035,z*1.6),.045,.03,dark,f'l{i}L',True)
    t.limb('fur',(eye,.55,.17),(eye*1.15,.72,.2),.04,.04,col,'head',True); t.ball('gloss',(eye*1.15,.77,.22),(.075,.08,.07),'#fff6e0','head',(0,0,0),True); t.ball('gloss',(eye*1.1,.775,.276),(.036,.042,.025),'#100b0b','head',(0,0,0),True); t.seams.append((lambda P:np.abs(P[:,1]-.3-.03),.01,.012)); t.limb('cloth',(-.09,.34,.285),(.09,.34,.285),.012,.012,'#3a120c','hips')
@toy
def P(): t=Toy('P'); crab(t,'#d8472f','#f3c9a0'); t.paint.append(('fur',lambda V,C,N:mix(C,'#f09a55',(V[:,1]>.45)*(np.abs(V[:,0])<.4)*sst(np.cos(V[:,0]*24)*np.cos(V[:,2]*24),.55,.75)))); return t
@toy
def S():
    t=Toy('S'); crab(t,'#4f7fa8','#d9e4ea',w=.44,claw=1.15,dark='#2d5273'); t.bone('bucket',(0,.56,0),'hips'); t.tin('gloss',(0,.74,-.02),.3,.17,.02,'#a9b2b8','bucket',bulge=-.0); t.ring('gloss',(0,.6,-.02),.31,.022,'#c4ccd0','bucket'); t.ring('gloss',(0,.88,-.02),.295,.016,'#8d979d','bucket'); t.limb('gloss',(.31,.62,-.02),(.33,.42,.1),.012,.012,'#6d767c','bucket',True); return t
@toy
def I():
    t=Toy('I'); crab(t,'#8fc4e6','#f2fbff',w=.44,dark='#5b97c4'); rng=np.random.default_rng(3)
    for i in range(11): a=rng.uniform(0,6.28); r=rng.uniform(.05,.3); x,z=np.cos(a)*r,np.sin(a)*r*.7-.03; t.limb('gloss',(x,.55,z),(x*1.35,.72+rng.uniform(0,.16),z*1.3),.06,.012,'#d9f3ff','hips')
    return t
@toy
def R():
    t=Toy('R'); crab(t,'#c9703a','#f2cfa0',w=.34,h=.22,dark='#8a4320'); t.bone('barrel',(0,.55,-.1),'hips'); t.tin('cloth',(0,.6,-.12),.27,.38,.03,'#9a6a3a','barrel',(0,0,90),bulge=.09)
    t.paint.append(('cloth',lambda V,C,N:mix(C,'#5e3b1c',(V[:,1]>.3)*sst(np.cos(np.arctan2(V[:,1]-.6,V[:,2]+.12)*14),.9,.98)*.9)))
    for x in(-.24,.24): t.ring('gloss',(x,.6,-.12),.337,.022,'#7d7468','barrel',(0,0,90))
    return t
@toy
def H():
    t=Toy('H'); t.vox=.012; t.bone('root',(0,0,0)).bone('hips',(0,.3,-.05),'root').bone('chest',(0,.42,.05),'hips').bone('head',(0,.55,.12),'chest').bone('tail',(0,.24,-.2),'hips').bone('antL',(.06,.68,.18),'head').bone('antR',(-.06,.68,.18),'head').bone('legL',(.1,.24,0),'hips').bone('legR',(-.1,.24,0),'hips')
    t.ball('fur',(0,.56,.12),(.19,.2,.2),'#f0855a','head'); 
    for i,(y,z,r) in enumerate([(.4,.02,.19),(.3,-.09,.17),(.21,-.2,.14)]): t.ball('fur',(0,y,z),(r,r*.85,r*.8),'#f0855a' if i%2==0 else '#ffd2b0','chest' if i==0 else 'hips' if i==1 else 'tail')
    t.ball('fur',(.09,.14,-.33),(.1,.04,.1),'#e0613a','tail',(-20,30,0),True)
    for s in(.02,.1): t.limb('fur',(.12,.26,s-.02),(.17,.035,s+.03),.035,.03,'#c24f2c','legL',True)
    t.limb('cloth',(.06,.7,.2),(.13,.92,.2),.014,.01,'#b8401f','antL',True); t.limb('cloth',(.13,.92,.2),(.3,.98,.1),.01,.007,'#b8401f','antL',True); eyes(t,.1,.61,.27,.052); t.ball('fur',(0,.5,.3),(.06,.045,.06),'#ffd2b0','head'); return t
def eel(t,col,bel,fin,n=6,L=1.55,r=.2):
    t.vox=.0135; t.bone('root',(0,0,0)).bone('hips',(0,.24,.45),'root').bone('head',(0,.27,.5),'hips'); xs=np.linspace(.42,-L+.5,n+1)
    for i in range(n): t.bone(f's{i}',(0,.22,xs[i]),f's{i-1}' if i else 'hips')
    for i in range(n): a,b=1-i/n*.72,1-(i+1)/n*.72; t.limb('fur',(0,.21,xs[i]),(0,.2,xs[i+1]),r*a,r*b,col,f's{i}'); t.limb('fur',(0,.17,xs[i]),(0,.16,xs[i+1]),r*a*.86,r*b*.86,bel,f's{i}')
    for i in range(n*3): f=i/(n*3); z=.3+(xs[-1]-.3)*f; t.ball('fur',(0,.22+r*(1-f*.72)*.98,z),(.02,.075,.06),fin,f's{min(n-1,int(f*n))}')
    t.ball('fur',(0,.29,.56),(.215,.19,.25),col,'head'); t.ball('fur',(0,.225,.68),(.165,.095,.16),bel,'head'); t.ball('gloss',(.14,.4,.64),(.075,.08,.07),'#fff6e0','head',(0,0,0),True); t.ball('gloss',(.15,.41,.695),(.036,.043,.025),'#100b0b','head',(0,0,0),True); t.ball('fur',(.2,.27,.42),(.03,.07,.12),fin,'head',(0,30,0),True); t.limb('cloth',(-.1,.25,.8),(.1,.25,.8),.012,.012,'#1a2418','head')
@toy
def E(): t=Toy('E'); eel(t,'#4f7d4a','#dfe3a4','#e0a83a'); return t
@toy
def Z(): t=Toy('Z'); eel(t,'#3d4b9e','#c9d2ff','#ffe14d'); t.paint.append(('fur',lambda V,C,N:mix(C,'#ffe14d',sst(np.abs((V[:,2]*4+.5*np.sign(np.sin(V[:,1]*40)))%1-.5),.12,.05)*(V[:,1]>.2)*(V[:,2]<.4)))); return t
@toy
def F():
    t=Toy('F'); t.vox=.014; t.bone('root',(0,0,0)).bone('hips',(0,.45,0),'root').bone('head',(0,.45,.1),'hips').bone('armL',(.36,.45,.05),'hips').bone('armR',(-.36,.45,.05),'hips').bone('tail',(0,.45,-.36),'hips'); t.ball('fur',(0,.45,0),(.4,.38,.38),'#f0b53c','hips'); t.paint.append(('fur',lambda V,C,N:mix(C,'#fff3d2',sst(.42-V[:,1],0,.08)))); t.paint.append(('fur',lambda V,C,N:mix(C,'#a4651c',(V[:,1]>.5)*sst(np.sin(V[:,0]*17+2)*np.sin(V[:,2]*17+V[:,1]*9),.55,.7))))
    t.ball('fur',(.46,.45,.02),(.13,.09,.03),'#e88a2a','armL',(0,20,15),True); t.ball('fur',(0,.47,-.46),(.03,.14,.13),'#e88a2a','tail'); eyes(t,.19,.55,.31,.055,white='#fff6e0'); t.ring('fur',(0,.38,.37),.05,.028,'#e8745c','head',(90,0,0)); rng=np.random.default_rng(2)
    for i in range(34): d=rng.normal(size=3); d/=np.linalg.norm(d); 
    for i in range(46):
        d=rng.normal(size=3); d/=np.linalg.norm(d)
        if d[2]>.62: continue
        c=np.array([0,.45,0]); t.limb('fur',tuple(c+d*.36),tuple(c+d*.47),.03,.01,'#fff3d2','hips')
    return t
@toy
def T():
    t=Toy('T'); t.vox=.014; t.bone('root',(0,0,0)).bone('hips',(0,.2,0),'root').bone('jaw',(0,.26,-.3),'hips'); 
    for y,s,b in((.2,1,'hips'),(.42,-1,'jaw')):
        t.ball('fur',(0,y,0),(.5,.17,.38),'#a08bc0',b)
        for i in range(7): a=(i-3)*.36; t.limb('fur',(np.sin(a)*.12,y-.05*s,-.25+.05),(np.sin(a)*.5,y-.02*s,np.cos(a)*.38),.05,.075,'#8b74ae' if i%2 else '#b7a3d4',b)
    t.ball('fur',(0,.31,.02),(.4,.075,.3),'#f2a7ae','hips'); t.ball('gloss',(0,.35,.16),(.09,)*3,'#fdf8ef','hips'); t.limb('fur',(.18,.5,.2),(.2,.66,.24),.04,.04,'#a08bc0','jaw',True); eyes(t,.2,.7,.265,.045,white='#fff6e0',b='jaw'); return t
@toy
def U():
    t=Toy('U'); t.vox=.013; t.bone('root',(0,0,0)).bone('hips',(0,.45,0),'root'); t.ball('fur',(0,.45,0),(.29,.28,.29),'#54306e','hips'); g=(1+5**.5)/2
    for i in range(54):
        y=1-2*(i+.5)/54; r=np.sqrt(1-y*y); a=i*2*np.pi/g; d=np.array([np.cos(a)*r,y,np.sin(a)*r])
        if d[2]>.72 and abs(d[1])<.5: continue
        c=np.array([0,.45,0]); t.limb('fur',tuple(c+d*.24),tuple(c+d*.5),.05,.011,'#8a4fb0' if i%3 else '#e05c8a','hips')
    eyes(t,.105,.51,.262,.05,white='#fff6e0',b='hips'); t.limb('cloth',(-.06,.375,.285),(.06,.375,.285),.012,.012,'#1c0d28','hips'); return t
@toy
def L():
    t=Toy('L'); t.vox=.0145; t.bone('root',(0,0,0)).bone('hips',(0,.45,0),'root').bone('head',(0,.45,.1),'hips').bone('jaw',(0,.36,.05),'hips').bone('armL',(.32,.4,0),'hips').bone('armR',(-.32,.4,0),'hips').bone('tail',(0,.45,-.38),'hips').bone('rod',(0,.76,.1),'hips'); t.ball('fur',(0,.48,-.02),(.34,.33,.4),'#2f5d66','hips'); t.ball('fur',(0,.31,.14),(.31,.14,.3),'#3f7780','jaw'); t.ball('fur',(0,.39,.2),(.25,.05,.2),'#c94f5a','jaw')
    for i in range(7): x=(i-3)*.075; t.limb('cloth',(x,.41,.395-abs(x)*.25),(x,.5,.41-abs(x)*.25),.024,.007,'#fff6e0','jaw')
    t.ball('fur',(.36,.4,-.05),(.12,.09,.03),'#4f8b94','armL',(0,25,20),True); t.ball('fur',(0,.48,-.47),(.03,.17,.14),'#4f8b94','tail'); eyes(t,.17,.62,.28,.05,white='#fff6e0'); t.limb('cloth',(0,.78,.1),(0,1.0,.3),.02,.015,'#2f5d66','rod'); t.limb('cloth',(0,1.0,.3),(0,.96,.5),.015,.012,'#2f5d66','rod'); t.ball('gloss',(0,.92,.54),(.075,)*3,'#ffd873','rod'); return t
@toy
def N():
    t=Toy('N'); crab(t,'#7c3f8e','#e8c8ef',w=.33,h=.22,claw=1.25,dark='#4e2560'); t.bone('tail',(0,.34,-.26),'hips')
    for i in range(3): t.ball('fur',(0,.33-.03*i,-.3-.13*i),(.24-.05*i,.15-.03*i,.11),'#7c3f8e' if i%2 else '#a765b8','tail')
    t.ball('fur',(.1,.26,-.7),(.1,.03,.1),'#4e2560','tail',(0,30,0),True); t.box('cloth',(0,.765,.262),(.23,.05,.045),.03,'#15131a','head'); t.ball('gloss',(.13,.775,.315),(.036,.042,.02),'#fff6e0','head',(0,0,0),True); t.ball('gloss',(.135,.775,.333),(.018,.024,.012),'#100b0b','head',(0,0,0),True); return t
# ---- bosses ----
@toy
def clamp():
    t=Toy('clamp'); crab(t,'#b93a26','#efc190',w=.5,h=.34,claw=1.5,dark='#6d1f14'); t.k=.07; t.tin('gloss',(0,.7,-.08),.2,.05,.015,'#b8863a','hips'); t.ring('gloss',(0,.74,-.08),.2,.022,'#d8a440','hips')
    for i in range(6): a=i*np.pi/3; t.tin('gloss',(np.cos(a)*.15,.765,-.08+np.sin(a)*.15),.024,.018,.005,'#8f6526','hips')
    for x in(.18,): t.limb('cloth',(x-.07,.88,.22),(x+.08,.83,.25),.03,.024,'#3a120c','head',True)
    t.paint.append(('fur',lambda V,C,N:mix(C,'#e8894a',(V[:,1]>.5)*sst(np.cos(V[:,0]*15)*np.cos(V[:,2]*15),.6,.8)))); return t
@toy
def frost():
    t=Toy('frost'); crab(t,'#a8d4ee','#ffffff',w=.4,h=.26,claw=1.25,dark='#6aa6d0'); t.bone('shell',(0,.5,-.12),'hips'); rng=np.random.default_rng(8)
    for i in range(9): f=i/8; a=i*.75; t.ball('gloss',(np.cos(a)*.1*(1-f)-.0,.55+.42*f,-.16+np.sin(a)*.1*(1-f)),(.38*(1-f*.85),.16*(1-f*.5),.34*(1-f*.85)),'#bfe6fa' if i%2 else '#e9f8ff','shell')
    for i in range(16): a=rng.uniform(0,6.28); h=rng.uniform(.5,.85); r=.36*(1.05-(h-.5)); x,z=np.cos(a)*r,-.16+np.sin(a)*r; t.limb('gloss',(x*.8,h,z*.9),(x*1.4,h+.13,z*1.3),.06,.01,'#d9f3ff','shell')
    t.ring('cloth',(0,.5,.18),.2,.04,'#dfe9f5','hips',(70,0,0)); t.limb('cloth',(.1,.86,.2),(.24,.9,.2),.02,.016,'#4a78a0','head',True); return t
@toy
def volt():
    t=Toy('volt'); eel(t,'#2c3aa0','#b9c6ff','#ffe14d',n=6,L=1.7,r=.24); t.paint.append(('fur',lambda V,C,N:mix(C,'#ffe14d',sst(np.abs((V[:,2]*3+.5*np.sign(np.sin(V[:,1]*30)))%1-.5),.14,.06)*(V[:,2]<.4)))); t.limb('cloth',(.05,.52,.7),(.22,.47,.68),.022,.018,'#10153f','head',True)
    for i in range(3): t.ring('gloss',(0,.22,.2-.5*i),.235-.03*i,.03,'#c98a3a',f's{i*2 if i else 0}',(90,0,0))
    return t
@toy
def knot():
    t=Toy('knot'); t.vox=.016; t.bone('root',(0,0,0)).bone('head',(0,.4,0),'root').bone('jaw',(0,.3,.0),'head'); t.ball('fur',(0,.47,.1),(.42,.36,.5),'#3f7a52','head'); t.ball('fur',(0,.44,-.4),(.4,.38,.4),'#3f7a52','head'); t.ball('fur',(0,.26,.3),(.35,.16,.42),'#d8e0a0','jaw'); t.ball('fur',(0,.36,.42),(.27,.05,.26),'#c2495a','jaw')
    for i in range(8): x=(i-3.5)*.07; t.limb('cloth',(x,.36,.66-abs(x)*.4),(x,.46,.68-abs(x)*.4),.026,.008,'#fff6e0','jaw')
    for i in range(7): t.ball('fur',(0,.82-.012*i,.25-.15*i),(.03,.14,.1),'#e0a83a','head')
    t.ball('gloss',(.25,.72,.3),(.13,.14,.12),'#ffefb0','head',(0,0,0),True); t.ball('gloss',(.262,.73,.4),(.05,.085,.03),'#100b0b','head',(0,0,0),True); t.limb('cloth',(.1,.86,.38),(.36,.84,.32),.035,.03,'#1d3f28','head',True); t.ball('fur',(.4,.42,-.05),(.05,.16,.22),'#e0a83a','head',(0,25,0),True); return t
@toy
def bung():
    t=Toy('bung'); crab(t,'#8c2f3c','#f0c79c',w=.42,h=.28,claw=1.55,dark='#4e1620'); t.bone('barrel',(0,.6,-.1),'hips'); t.tin('cloth',(0,.62,-.12),.33,.36,.03,'#7d5128','barrel',(20,0,0),bulge=.1); t.paint.append(('cloth',lambda V,C,N:mix(C,'#3f2510',(V[:,1]>.2)*(V[:,2]<.25)*sst(np.cos(np.arctan2(V[:,0],V[:,2]+.12)*13),.88,.97)*.9)))
    for y in(-.24,.24): t.ring('gloss',(0,.62+y*.94,-.12+y*.34),.4,.028,'#a08446','barrel',(20,0,0))
    t.limb('cloth',(0,.94,-.02),(0,1.12,.04),.09,.075,'#c79a62','barrel'); t.limb('cloth',(.05,.9,.24),(.24,.86,.24),.034,.024,'#2c0c12','head',True); t.ring('gloss',(.14,.775,.28),.085,.012,'#d8a440','head',(85,8,0)); return t
if __name__=='__main__':
    only=sys.argv[1:]; os.makedirs('public/models',exist_ok=True); meta={}; blob=bytearray(); tot=0
    for n,f in TOYS.items():
        if only and n not in only: continue
        t=f(); t.vox*=1.0 if n in('gus','etta','bung','clamp','frost','knot') else 1.3; subs=[]
        for g,V,N,C,ao,ix,sw,I in bake(t):
            lo,hi=V.min(0),V.max(0); q=np.round((V-lo)/(hi-lo)*65535).astype(np.uint16); q=np.pad(q,((0,0),(0,1))); nn=np.pad(np.round(N*127).astype(np.int8),((0,0),(0,1))); cc=np.concatenate([np.sqrt(C),ao[:,None]],1); cc=np.round(cc*255).astype(np.uint8); w=np.round(sw*255).astype(np.int32); w[:,0]+=255-w.sum(1); w=np.clip(w,0,255).astype(np.uint8); o=len(blob); big=len(V)>65535; I2=I.astype(np.uint32 if big else np.uint16)
            for a in(q,nn,cc,ix,w): blob+=a.tobytes()
            io=len(blob); blob+=I2.tobytes(); blob+=b'\0'*((4-len(blob)%4)%4); subs.append(dict(g=g,o=o,n=len(V),io=io,i=int(I.size),big=big,lo=[round(float(x),5) for x in lo],hi=[round(float(x),5) for x in hi])); tot+=len(I)
        meta[n]=dict(bones=[[b[0],[round(float(x),4) for x in b[1]],b[2]] for b in t.bones],subs=subs); print(n,[(s['g'],s['i']//3) for s in subs],flush=True)
    open('public/models/toys.bin','wb').write(blob); json.dump(meta,open('public/models/toys.json','w'),separators=(',',':')); print('triangles',tot,'MB',len(blob)/1e6)
