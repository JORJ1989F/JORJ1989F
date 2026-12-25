# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Builds the cars: hand-shaped 1970s open-wheelers, all original designs. z is forwards, x is the car's left, y is up, 0 is the road.
import sys,os,math,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import *; from pack import Pack
from scipy.interpolate import PchipInterpolator as PI
FZ,RZ,TR=1.411,-1.109,.76
PAINT=Mat('#ffffff',.28,0,1); BLACK=Mat('#17181a',.55); DARK=Mat('#26282b',.7); STEEL=Mat('#a9adb0',.34,1); ALU=Mat('#c9ccce',.42,1); CHROME=Mat('#e6e8ea',.12,1); IRON=Mat('#4b4c4e',.5,1); GOLD=Mat('#c99b45',.3,1); RUB=Mat('#1a1a1b',.86); TYRE=Mat('#202021',.9); GLASS=Mat('#bcd3dc',.05,0,2); COPPER=Mat('#a3643b',.35,1); LEATH=Mat('#3a2a20',.7); RED=Mat('#a8261f',.45); CREAM=Mat('#e9e2cf',.6); LAMP=Mat('#fff1c4',.2,0,0,1); RAIL=Mat('#7c4a25',.6); SOOT=Mat('#5b4a40',.5,1); FOIL=Mat('#d3c7a8',.35,.9); TAIL=Mat('#d02a1c',.25,0,0,.55)
def orient(m,P,mat,**k): # turn the faces outwards
    P=np.asarray(P,float); a,b=P[:-1,:-1],P[1:,:-1]; c=P[:-1,1:]; n=np.cross(c-a,b-a); ce=P.reshape(-1,3).mean(0) if 'ce' not in k else k.pop('ce'); s=(n*(a-ce)).sum(); return m.grid(P,mat,flip=s<0,**k)
class Body:
    def __init__(s,st,ck=None,n=30): # st rows: z, half width, bottom, top, squareness; ck: cockpit front, back, half width, floor
        st=np.array(st,float); st=st[np.argsort(st[:,0])]; s.f=[PI(st[:,0],st[:,i]) for i in range(1,5)]; s.z0,s.z1=st[0,0],st[-1,0]; s.ck=ck; s.n=n
    def ring(s,z,lid):
        hw,yb,yt,e=[float(f(z)) for f in s.f]; yc,h=(yb+yt)/2,(yt-yb)/2; cw=min(s.ck[2] if s.ck else .2,hw*.86); pw=2/e
        t=np.linspace(0,math.pi/2,400); X=hw*np.cos(t)**pw; Y=h*np.sin(t)**pw; i=int(np.argmin(np.abs(X-cw)))
        if lid: x=np.linspace(cw,-cw,23); y=np.interp(np.abs(x),X[::-1],Y[::-1]); return np.stack([x,yc+y,np.full(23,z)],1)
        d=np.r_[0,np.cumsum(np.hypot(np.diff(X),np.diff(Y)))]; q=np.interp(np.linspace(0,d[i],s.n//2+1),d,t); qx,qy=hw*np.cos(q)**pw,h*np.sin(q)**pw; q2=np.interp(np.linspace(0,d[-1],s.n+1),d,t); bx,by=hw*np.cos(q2)**pw,-h*np.sin(q2)**pw
        x=np.r_[qx[::-1],bx[1:],-bx[::-1][1:],-qx[1:]]; y=np.r_[qy[::-1],by[1:],by[::-1][1:],qy[1:]]; return np.stack([x,yc+y,np.full(len(x),z)],1)
    def build(s,m,paint=PAINT,step=.045,caps=True):
        z=np.unique(np.r_[np.arange(s.z0,s.z1,step),s.z1,*( [s.ck[0],s.ck[0]-.03,s.ck[0]-.06,s.ck[1],s.ck[1]+.03,s.ck[1]+.06] if s.ck else [])]); z=z[np.r_[True,np.diff(z)>.004]]; orient(m,[s.ring(q,0) for q in z],paint)
        if not s.ck: orient(m,[s.ring(q,1) for q in z],paint,ce=np.array([0,-5,0])); 
        else:
            f,b=s.ck[0],s.ck[1]; orient(m,[s.ring(q,1) for q in z if q>=f-1e-6],paint,ce=np.array([0,-5,0])); orient(m,[s.ring(q,1) for q in z if q<=b+1e-6],paint,ce=np.array([0,-5,0])); zz=[q for q in z if b-1e-6<=q<=f+1e-6]; T=[]
            for q in zz: r=s.ring(q,1); t=np.abs(r[:,0])/r[0,0]; w=np.clip((1-t)/.16,0,1); w=w*w*(3-2*w); k=min(1,max(0,min(f-q,q-b)/.05)); r[:,1]-=(r[:,1]-s.ck[3])*w*k; T.append(r)
            orient(m,T,LEATH,ce=np.array([0,-5,0])); e=[s.ring(q,1) for q in zz]; L=[r[0] for r in e]+[p for p in e[-1][1:-1]]+[r[-1] for r in e[::-1]]+[p for p in e[0][::-1][1:-1]]; m.tube(np.array(L+[L[0]])+[0,.004,0],.012,BLACK,n=6,caps=False)
        if caps:
            for q,fl in((s.z0,0),(s.z1,1)): r=np.vstack([s.ring(q,0),s.ring(q,1)[::-1][1:-1]]); m.cap(r,paint,flip=bool(fl))
        return s
def wing(m,z,y,span,chord,ang,mat=PAINT,thick=.028,camber=.07,ends=None,hollow=0,plate=PAINT,px=None):
    t=np.linspace(0,1,15); cam=-camber*chord*4*t*(1-t); th=thick*2.4*np.sqrt(t)*(1-t)**.8+.003; up=np.stack([t*chord,cam+th],1); lo=np.stack([t*chord,cam-th*.5],1); pr=np.vstack([up[::-1],lo[1:]]); c,s=math.cos(ang),math.sin(ang); pr=np.stack([pr[:,0]*c-pr[:,1]*s*0-0*pr[:,0],pr[:,0]*s+pr[:,1]*c],1); xs=np.linspace(-span/2,span/2,9) if not hollow else None
    def sheet(a,b): 
        P=[[(x,y+q,z-p) for p,q in pr] for x in np.linspace(a,b,7)]; orient(m,P,mat); m.cap(P[0],mat,True); m.cap(P[-1],mat)
    if hollow: sheet(-span/2,-hollow); sheet(hollow,span/2)
    else: sheet(-span/2,span/2)
    if ends: # end plates: length ahead, behind, below, above
        a,b,lo_,hi=ends
        for sg in(-1,1): m.box((sg*(span/2+.008),y+(hi-lo_)/2+math.sin(ang)*chord*.5,z-chord/2+(a-b)/2),(.014,hi+lo_,chord+a+b),plate,b=.006,seg=1)
def spring(m,a,b,r,mat=RED,turns=7): a,b=np.array(a,float),np.array(b,float); d=b-a; L=np.linalg.norm(d); d/=L; u=np.cross(d,[0,0,1]); u/=np.linalg.norm(u); v=np.cross(d,u); m.tube([a+d*L*t+(u*math.cos(t*turns*6.283)+v*math.sin(t*turns*6.283))*r for t in np.linspace(.12,.88,turns*9)],.007,mat,n=5); m.tube([a,b],.014,CHROME,n=8); m.tube([a,a+d*L*.45],.024,BLACK,n=10)
def susp(m,front,ti,yb=.17,yt=.42,lay=.18):
    z=FZ if front else RZ; r=.30 if front else .34; h=TR-(.17 if front else .24)
    for sg in(-1,1):
        up=(sg*h,r+.13,z); lo=(sg*h,r-.13,z); m.tube([up,lo],.028,IRON,n=8); m.box((sg*h,r,z),(.05,.12,.09),IRON,b=.015)
        for y,o in((yt,up),(yb,lo)): m.tube([(sg*ti,y,z+lay),o],.012,CHROME,n=7); m.tube([(sg*ti,y,z-lay*1.1),o],.012,CHROME,n=7)
        spring(m,(sg*(ti+.02),yt+.10 if front else yt+.16,z-.05),(sg*(h-.07),r-.08,z-.05),.036)
        if front: m.tube([(sg*ti,yt-.09,z+.24),(sg*h,r-.02,z+.12)],.010,STEEL,n=6); m.lathe([(-.012,.125),(.012,.125),(.012,.05),(-.012,.05),(-.012,.125)],STEEL,o=(sg*(h+.03),r,z),n=28); m.box((sg*(h+.03),r+.04,z-.11),(.055,.09,.05),GOLD,b=.01)
        else: m.tube([(sg*.10,.33,z),(sg*h,r,z)],.021,STEEL,n=10); m.lathe([(-.03,.05),(.03,.05)],RUB,o=(sg*.17,.33,z),n=14); m.tube([(sg*(ti+.02),.20,z+.95),(sg*h,r-.10,z+.03)],.013,CHROME,n=7); m.tube([(sg*(ti+.02),.40,z+.85),(sg*h,r+.10,z+.03)],.011,CHROME,n=7); m.lathe([(-.011,.12),(.011,.12),(.011,.05),(-.011,.05),(-.011,.12)],STEEL,o=(sg*.135,.33,z),n=26)
def v8(m,z=-.62,y=.36,top=.70,stacks=True,pipes='low',n=4):
    m.box((0,y,z),(.30,.30,.62),ALU,b=.03); m.box((0,y-.16,z),(.26,.06,.58),IRON,b=.02)
    for sg in(-1,1):
        m.box((sg*.17,y+.16,z),(.15,.15,.60),ALU,b=.03,rot=(0,0,-sg*.75)); m.box((sg*.225,y+.215,z),(.13,.055,.58),BLACK,b=.02,rot=(0,0,-sg*.75))
        for i in range(n):
            q=z+.23-i*.46/(n-1); m.tube([(sg*.225+sg*.03,y+.26,q+.03),(sg*.20,y+.30,q+.03)],.008,RED,n=5)
            if stacks: m.lathe([(0,.026),(.12,.026),(.17,.034),(.19,.046),(.186,.043),(.16,.030),(.02,.022)],ALU,axis='y',o=(sg*.065,y+.22,q),n=14)
            x0=sg*.26; e=z-.42-(.0 if pipes=='low' else .02); yy=y-.02 if pipes=='low' else y+.12; m.tube([(x0,y+.10,q),(sg*.35,y+.06,q-.02),(sg*.375,yy-.03+.02*i,q-.10),(sg*(.33-.01*i),yy-.02+.012*(i%2),q-.22 if q-.22>e else e),(sg*(.27),yy,e-.10)],.019,SOOT,n=8)
        m.tube([(sg*.27,yy,z-.50),(sg*.25,yy+.02,z-.66),(sg*.235,yy+.05,z-.86),(sg*.23,yy+.06,z-1.02)],[.036,.036,.046,.056],SOOT,n=14,caps=False); m.tube([(sg*.23,yy+.06,z-1.02),(sg*.235,yy+.05,z-.9)],[.053,.04],BLACK,n=14,caps=False)
    m.box((0,y+.21,z),(.16,.05,.56),IRON,b=.01); m.lathe([(0,.0),(0,.05),(.09,.05),(.09,0)],BLACK,axis='y',o=(0,y+.24,z-.27),n=16); 
    for sg in(-1,1): m.tube([(sg*.12,y-.10,z+.34),(sg*.24,y-.05,z+.20),(sg*.30,y-.10,z-.05)],.02,RUB,n=8)
def box5(m,z=-1.18,y=.33): # gearbox, oil cooler and rear frame
    m.box((0,y,z+.10),(.24,.26,.34),ALU,b=.04); m.box((0,y-.01,z-.18),(.18,.20,.24),ALU,b=.04); m.lathe([(0,.0),(0,.11),(.03,.12),(.05,.09),(.05,0)],IRON,axis='x',o=(.10,y,z+.07),n=20); m.lathe([(-.05,0),(-.05,.09),(-.03,.12),(0,.11),(0,0)],IRON,axis='x',o=(-.10,y,z+.07),n=20)
    for i in range(5): m.box((0,y+.135,z+.22-i*.06),(.22,.02,.012),IRON,b=.004,seg=1)
    m.box((0,y+.20,z-.24),(.30,.12,.05),BLACK,b=.01); [m.box((0,y+.15+.02*i,z-.268),(.27,.006,.006),ALU,b=.001,seg=1) for i in range(6)]
    m.box((0,y+.02,z-.34),(.07,.07,.03),TAIL,b=.01); m.tube([(-.2,y+.13,z+.02),(.2,y+.13,z+.02)],.016,CHROME,n=8)
def cockpit(m,ck,ytop,screen=.15,wheel=True,hoop=True,sw=.31,hz=None):
    f,b,cw,fl=ck; P=[]
    if screen:
        for a in np.linspace(-1.12,1.12,25): x=math.sin(a)*sw; z=f+.02+(math.cos(a)-1)*.34; P.append([(x*.94,ytop+screen*(.75+.25*math.cos(a)),z-.09),(x,ytop-.03,z)])
        m.grid(np.array(P)[::-1],GLASS); m.tube([p[0] for p in P],.005,BLACK,n=5)
    m.box((0,fl+.18,b+.16),(cw*1.5,.42,.07),LEATH,b=.03,rot=(-.32,0,0)); m.box((0,fl+.04,b+.34),(cw*1.5,.06,.36),LEATH,b=.025)
    for sg in(-1,1): m.box((sg*.09,fl+.24,b+.225),(.045,.36,.012),RED,b=.005,seg=1,rot=(-.32,0,0))
    m.box((0,ytop-.10,f-.05),(cw*1.7,.13,.03),BLACK,b=.01)
    for i,x in enumerate((-.13,-.045,.045,.13)): m.lathe([(0,.03 if i in(1,2) else .024),(.008,.032 if i in(1,2) else .026),(.010,.027 if i in(1,2) else .021)],CHROME,axis='z',o=(x,ytop-.09,f-.075),n=18); m.lathe([(0,0),(0,.027 if i in(1,2) else .021),(.002,.028 if i in(1,2) else .022)],CREAM,axis='z',o=(x,ytop-.09,f-.069),n=18)
    if hoop:
        h=hz or b-.03; m.tube([(-.20,ytop-.12,h),(-.18,ytop+.22,h-.02),(-.10,ytop+.33,h-.03),(.10,ytop+.33,h-.03),(.18,ytop+.22,h-.02),(.20,ytop-.12,h)],.017,CHROME,n=8); m.tube([(0,ytop+.33,h-.03),(0,ytop-.05,h-.36)],.014,CHROME,n=7)
def mirrors(m,x,y,z):
    for sg in(-1,1): m.tube([(sg*(x-.13),y-.12,z+.02),(sg*x,y,z)],.007,CHROME,n=6); m.box((sg*(x+.03),y+.01,z),(.13,.065,.045),PAINT,b=.02); m.box((sg*(x+.03),y+.01,z-.0235),(.115,.05,.004),CHROME,b=.002,seg=1)
def pod(m,x0,x1,z0,z1,yb,yt,inlet=1,taper=.75):
    for sg in(-1,1):
        B=Body([(z0,(x1-x0)/2*taper,yb+.02,yt-.05,4),(z0+(z1-z0)*.4,(x1-x0)/2,yb,yt,5),(z1-.05,(x1-x0)/2,yb,yt,5),(z1,(x1-x0)/2-.012,yb+.012,yt-.012,5)]); q=Mesh(); B.build(q,step=.09); m.merge(q,off=(sg*(x0+x1)/2,0,0)); 
        if inlet: m.box((sg*(x0+x1)/2,(yb+yt)/2,z1+.001),((x1-x0)*.80,(yt-yb)*.76,.012),BLACK,b=.004,seg=1); [m.box((sg*(x0+x1)/2,yb+(yt-yb)*(.2+.1*i),z1+.009),((x1-x0)*.76,.006,.006),ALU,b=.001,seg=1) for i in range(7)]
def airbox(m,y0,y1,z,w=.16,d=.5,mouth=.11):
    P=[]; 
    for u in np.linspace(0,1,12): y=y0+(y1-y0)*u; hw=w*(.75+.35*u-.25*u*u); dl=d*(1-.52*u); zc=z-.06*u; t=np.linspace(0,2*math.pi,29); P.append([(math.copysign(abs(math.cos(a))**.8,math.cos(a))*hw,y,zc-dl/2+math.copysign(abs(math.sin(a))**.8,math.sin(a))*dl/2) for a in t])
    orient(m,P,PAINT); m.cap(np.array(P[-1][:-1]),PAINT,flip=True); hw=w*.98
    t=np.linspace(0,2*math.pi,25); ym=y1-mouth*.62; O=[(math.cos(a)*hw*1.05,ym+math.sin(a)*mouth*.62,z+.075) for a in t]; I=[(math.cos(a)*hw*.88,ym+math.sin(a)*mouth*.50,z+.07) for a in t]; Bk=[(math.cos(a)*hw*.8,ym+math.sin(a)*mouth*.42,z-.12) for a in t]; Q=[(math.cos(a)*hw*.92,ym-.01+math.sin(a)*mouth*.60,z-.10) for a in t]; orient(m,[Q,O],PAINT); m.grid([I,O],PAINT); m.grid([Bk,I],BLACK); m.cap(np.array(Bk[:-1]),BLACK,flip=True)
def rearwing(m,z,y,span,chord=.42,ang=.20,post=True,two=False):
    wing(m,z,y,span,chord,ang,ends=(.05,.10,.12,.17),thick=.034,camber=.09); wing(m,z-chord*.94,y+math.sin(ang)*chord+.045,span-.01,.12,ang+.55,thick=.014)
    if post: m.box((0,(y+.42)/2,z-chord*.45),(.035,y-.40,.20),ALU,b=.012); [m.tube([(sg*.12,.45,z-.02),(sg*.16,y,z-.12)],.011,CHROME,n=6) for sg in(-1,1)]
def exhaustcover(m): pass
SPEC={}
def special(m,mk=1):
    ck=(.30,-.42,.25,.22); B=Body([(2.02,.10,.20,.33,3.2),(1.86,.155,.165,.375,3.4),(1.45,.215,.135,.45,4),(1.0,.27,.12,.53,4.4),(.62,.325,.115,.60,4.6),(.30,.36,.115,.64,4.6),(-.10,.37,.115,.645,4.6),(-.36,.36,.115,.67,4.4),(-.50,.33,.13,.66,4.2),(-.56,.29,.16,.60,4)],ck); B.build(m); 
    wing(m,1.98,.185,1.46,.33,.10,hollow=.135,ends=(.02,.05,.05,.09),thick=.022,camber=.06); 
    pod(m,.35,.62,-.62,.12 if mk==1 else .22,.13,.43); susp(m,1,.20); susp(m,0,.17,.17,.44); v8(m); box5(m); airbox(m,.60,1.10 if mk==1 else 1.17,-.40,w=.15 if mk==1 else .17,d=.52,mouth=.11); rearwing(m,-1.46,.80 if mk==1 else .86,1.02 if mk==1 else 1.12,ang=.18); cockpit(m,ck,.64); mirrors(m,.44,.76,.34)
    if mk==1: [m.box((sg*.352,.40,.05),(.012,.13,.22),Mat('#8d9093',.5,.8),b=.004,seg=1) for sg in(-1,1)]; m.tube([(.33,.62,.0),(.33,.66,-.02),(.33,.66,-.2)],.012,COPPER,n=6)
    else: m.box((0,.115,1.94),(.42,.012,.30),PAINT,b=.004,seg=1)
def werke(m,mk=1): # wide shovel nose, flat-12 low and broad
    ck=(.34,-.40,.25,.22); B=Body([(2.10,.30,.150,.185,2.6),(2.02,.44,.115,.235,3),(1.84,.47,.10,.30,3.4),(1.62,.40,.10,.365,3.4),(1.38,.29,.11,.44,3.6),(1.0,.30,.11,.52,4),(.6,.36,.11,.60,4.2),(.34,.38,.11,.645,4.2),(-.1,.39,.11,.655,4.2),(-.40,.37,.11,.685,4),(-.75,.24,.36,.69,3.4),(-1.05,.13,.46,.64,3)],ck); B.build(m)
    [m.box((sg*.485,.20,1.86),(.014,.17,.52),PAINT,b=.006,seg=1) for sg in(-1,1)]; pod(m,.38,.68,-.75,.10,.12,.40); m.box((0,.29,-.70),(.62,.17,.56),ALU,b=.03)
    for sg in(-1,1):
        m.box((sg*.345,.29,-.70),(.10,.13,.54),BLACK,b=.03)
        for i in range(6): q=-.47-i*.09; m.tube([(sg*.36,.24,q),(sg*.42,.17,q-.03),(sg*.40,.15,q-.12),(sg*.31,.17,min(q-.2,-1.02))],.016,SOOT,n=7)
        m.tube([(sg*.30,.18,-1.02),(sg*.26,.25,-1.22),(sg*.25,.28,-1.45),(sg*.25,.29,-1.62)],[.035,.034,.044,.055],SOOT,n=14,caps=False)
    susp(m,1,.21); susp(m,0,.17,.17,.44); box5(m); airbox(m,.62,1.12 if mk==1 else 1.02,-.42,w=.20,d=.62,mouth=.10); rearwing(m,-1.50,.82,1.18,.44,.17); cockpit(m,ck,.65); mirrors(m,.46,.77,.36)
def oiler(m): # blunt chisel nose, tall square airbox
    ck=(.32,-.42,.26,.22); B=Body([(2.00,.25,.18,.30,5),(1.90,.265,.145,.345,5.4),(1.4,.29,.12,.47,5.6),(.95,.34,.115,.565,5.6),(.55,.40,.115,.625,5.6),(.2,.43,.115,.655,5.6),(-.2,.43,.115,.665,5.6),(-.44,.40,.12,.69,5.4),(-.56,.33,.16,.62,5)],ck); B.build(m); m.box((0,.25,2.005),(.40,.10,.012),BLACK,b=.004,seg=1); [m.box((0,.21+.014*i,2.013),(.38,.005,.005),ALU,b=.001,seg=1) for i in range(6)]
    wing(m,1.90,.20,1.50,.36,.13,hollow=.24,ends=(.03,.06,.06,.12),thick=.024); pod(m,.42,.70,-.66,-.02,.12,.50); susp(m,1,.25); susp(m,0,.18,.17,.45); v8(m); box5(m); airbox(m,.62,1.24,-.40,w=.21,d=.60,mouth=.14); rearwing(m,-1.44,.88,1.06,.46,.24); cockpit(m,ck,.655); mirrors(m,.50,.78,.34)
def arrow(m): # needle nose, hip radiators
    ck=(.26,-.44,.235,.22); B=Body([(2.22,.035,.235,.29,2.2),(2.08,.10,.195,.335,2.4),(1.75,.165,.16,.39,2.6),(1.35,.215,.135,.455,2.8),(.9,.26,.12,.53,3),(.5,.31,.115,.60,3.2),(.26,.335,.115,.635,3.2),(-.15,.345,.115,.645,3.2),(-.42,.32,.12,.675,3),(-.60,.25,.17,.61,3)],ck); B.build(m)
    wing(m,1.92,.205,1.42,.34,.09,hollow=.15,ends=(.02,.04,.04,.07),thick=.020); pod(m,.34,.64,-.80,-.28,.13,.46,taper=.6); susp(m,1,.19); susp(m,0,.16,.17,.43); v8(m,n=6); box5(m); airbox(m,.60,1.06,-.42,w=.13,d=.66,mouth=.095); rearwing(m,-1.52,.78,1.00,.40,.14); cockpit(m,ck,.635); mirrors(m,.42,.75,.30)
def wedge(m):
    ck=(.36,-.40,.25,.21); B=Body([(2.16,.42,.115,.14,4),(2.05,.46,.10,.175,4.4),(1.6,.40,.10,.28,4.6),(1.1,.36,.10,.415,4.8),(.7,.42,.10,.53,5),(.36,.54,.10,.62,5),(-.1,.62,.10,.64,5),(-.42,.62,.10,.655,5),(-.8,.50,.12,.60,4.6),(-1.0,.30,.28,.56,4)],ck); B.build(m); [m.box((sg*.475,.20,1.92),(.014,.20,.60),PAINT,b=.006,seg=1) for sg in(-1,1)]; wing(m,2.10,.275,.95,.22,.22,thick=.02)
    for sg in(-1,1): m.box((sg*.47,.38,.30),(.20,.20,.02),BLACK,b=.01,rot=(.35,0,0)); [m.tube([(sg*.30,.18,-1.0),(sg*.27,.26,-1.25),(sg*.26,.30,-1.60)],[.036,.04,.056],SOOT,n=14,caps=False)]
    susp(m,1,.23); susp(m,0,.17,.17,.42); box5(m); airbox(m,.60,.98,-.42,w=.24,d=.70,mouth=.075); rearwing(m,-1.46,.86,1.26,.46,.16); cockpit(m,ck,.635); mirrors(m,.50,.76,.40)
def grand(m): # 1961: a long green cigar, wire wheels, no wings
    ck=(.22,-.50,.25,.26); B=Body([(2.02,.13,.27,.43,2.1),(1.90,.20,.21,.51,2.2),(1.55,.27,.165,.60,2.3),(1.0,.325,.15,.70,2.4),(.5,.365,.15,.76,2.5),(.2,.375,.15,.78,2.5),(-.2,.37,.15,.78,2.5),(-.52,.35,.15,.80,2.4),(-.9,.315,.17,.76,2.3),(-1.35,.23,.22,.66,2.2),(-1.72,.12,.30,.54,2.1),(-1.86,.04,.37,.47,2)],ck); B.build(m); t=np.linspace(0,6.283,33); O=[(math.cos(a)*.155,.35+math.sin(a)*.115,2.035) for a in t]; I=[(math.cos(a)*.12,.35+math.sin(a)*.085,1.9) for a in t]; m.grid([I,O],BLACK); m.tube(O,.014,CHROME,n=8,caps=False); m.cap(np.array(I[:-1]),BLACK); [m.tube([(-.13,.29+.025*i,2.0),(.13,.29+.025*i,2.0)],.004,CHROME,n=5) for i in range(6)]
    for sg in(-1,1):
        m.tube([(sg*.34,.36,.55),(sg*.42,.30,.35),(sg*.43,.28,-.6),(sg*.43,.28,-1.9)],[.03,.036,.036,.040],SOOT,n=12,caps=False) if sg>0 else None
        for z in(1.05,-.72): m.box((sg*.375 if z>0 else sg*.345,.50,z),(.012,.03,.42),LEATH,b=.006,seg=1); m.box((sg*.38 if z>0 else sg*.35,.50,z),(.012,.045,.05),CHROME,b=.004,seg=1)
    [m.box((sg*.18,.735-.03*i*.2,.95-.055*i),(.13,.016,.02),BLACK,b=.005,seg=1) for sg in(-1,1) for i in range(8)]
    susp(m,1,.27,.20,.45); susp(m,0,.24,.20,.46); cockpit(m,ck,.78,screen=.19,hoop=False); B2=Body([(-.52,.10,.6,.93,2.2),(-.62,.15,.6,.98,2.2),(-.95,.12,.6,.88,2.2),(-1.35,.03,.58,.66,2)]); B2.build(m); mirrors(m,.44,.88,.24)
def club(m):
    ck=(.26,-.46,.25,.24); B=Body([(2.05,.10,.21,.36,2.5),(1.92,.16,.175,.41,2.7),(1.4,.24,.145,.52,3),(.9,.295,.14,.62,3.2),(.45,.345,.14,.69,3.4),(.2,.355,.14,.71,3.4),(-.3,.355,.14,.72,3.4),(-.52,.33,.14,.70,3.2),(-.60,.28,.17,.64,3)],ck); B.build(m); m.lathe([(0,0),(0,.075),(.03,.09)],BLACK,axis='z',o=(0,.285,2.02),n=20)
    m.box((0,.38,-.82),(.26,.34,.46),ALU,b=.03); m.box((.03,.58,-.82),(.14,.09,.44),BLACK,b=.02); [m.lathe([(0,.024),(.10,.026),(.13,.036)],ALU,axis='x',o=(.13,.50,-.68-i*.10),n=12) for i in range(3)]; m.tube([(-.14,.46,-.66),(-.30,.34,-.80),(-.31,.27,-1.2),(-.30,.28,-1.62)],[.028,.032,.032,.040],SOOT,n=12,caps=False); susp(m,1,.22); susp(m,0,.19,.17,.44); box5(m); m.tube([(-.3,.30,-1.60),(.3,.30,-1.60)],.012,STEEL,n=6); cockpit(m,ck,.71,screen=.16); mirrors(m,.42,.82,.30)
def marshal(m): # open course wagon with a lamp and a broom
    ck=(.42,-.40,.34,.30); B=Body([(2.00,.36,.26,.62,5),(1.90,.40,.22,.70,5),(1.2,.44,.20,.80,5),(.6,.50,.19,.86,5),(.42,.53,.19,.88,5),(-.1,.54,.19,.88,5),(-.45,.54,.19,.88,5),(-1.0,.50,.24,.82,5),(-1.85,.48,.34,.80,5),(-1.92,.46,.36,.78,5)],ck); B.build(m)
    for sg in(-1,1): m.lathe([(0,.0),(0,.085),(.02,.095),(-.05,.10)],LAMP,axis='z',o=(sg*.25,.52,2.0),n=22); m.lathe([(-.01,.088),(.015,.10),(-.06,.105)],CHROME,axis='z',o=(sg*.25,.52,2.01),n=22); m.box((sg*.30,.52,-1.925),(.12,.08,.02),TAIL,b=.01)
    [m.box((0,.40+.03*i,1.99),(.26,.012,.02),CHROME,b=.004,seg=1) for i in range(8)]; m.tube([(-.52,.30,2.06),(.52,.30,2.06)],.03,CHROME,n=10); m.tube([(-.42,.88,-.50),(-.40,1.34,-.52),(.40,1.34,-.52),(.42,.88,-.50)],.024,BLACK,n=10); m.lathe([(0,.07),(.10,.07),(.13,.04),(.13,0)],Mat('#f0a51e',.2,0,0,1),axis='y',o=(0,1.37,-.52),n=18); m.lathe([(0,.085),(.02,.085)],BLACK,axis='y',o=(0,1.355,-.52),n=18)
    m.box((0,.86,-1.25),(.82,.05,1.05),RAIL,b=.01); [m.tube([(sg*.42,.86,-1.75),(sg*.42,1.02,-1.75),(sg*.42,1.02,-.76),(sg*.42,.86,-.76)],.014,BLACK,n=6) for sg in(-1,1)]; m.tube([(.30,.92,-1.85),(.16,.96,-.5)],.016,RAIL,n=7); m.box((.31,.92,-1.94),(.30,.07,.16),Mat('#c9a24b',.95),b=.02); m.lathe([(0,.10),(.24,.13)],Mat('#d9552b',.6),axis='y',o=(-.2,.88,-1.0),n=18); m.box((-.15,.95,-1.45),(.34,.18,.24),RED,b=.02)
    susp(m,1,.34); susp(m,0,.34,.17,.44); cockpit(m,ck,.88,screen=.24,hoop=False,sw=.42); mirrors(m,.58,1.0,.42)
def wheel(rear,kind='slick'):
    r=.34 if rear else .30; w=.42 if rear else .27; rr=.175 if rear else .172
    if kind=='thin': w=.20 if rear else .17; rr=.225
    if kind=='club': w=.27 if rear else .21; rr=.175
    m=Mesh(); h=w/2; sh=min(.05,h*.4); tr=[(-h+sh*.15,r-sh*.62),(-h+sh*.5,r-sh*.2),(-h+sh,r-.006),(-h*.5,r),(0,r+.001),(h*.5,r),(h-sh,r-.006),(h-sh*.5,r-sh*.2),(h-sh*.15,r-sh*.62)]
    if kind!='slick': tr=tr[:3]+[q for i in range(6) for x in [-h+sh+(w-2*sh)*(i+.15)/6] for q in((x,r),(x+(w-2*sh)*.10,r),(x+(w-2*sh)*.105,r-.007),(x+(w-2*sh)*.145,r-.007))]+tr[-3:]
    m.lathe(tr,TYRE,n=56)
    for sg in(-1,1): # sidewall with lettering
        P=[];U=[]
        for t in np.linspace(0,2*math.pi,57):
            row=[];ur=[]
            for u in np.linspace(0,1,7): q=rr+.004+(r-sh*.62-rr-.004)*u; x=sg*(h-sh*.15+.012*math.sin(u*math.pi)-(.02)*(1-u)**2); row.append((x,q*math.cos(t),q*math.sin(t))); ur.append((t/(2*math.pi) if sg<0 else 1-t/(2*math.pi),1-u))
            P.append(row);U+=ur
        m.out(P,Mat('#222223',.82,0,4),ce=(0,0,0),U=U)
    m.lathe([(-h*.92,rr+.012),(-h*.88,rr-.004),(-h*.6,rr-.02),(h*.55,rr-.02),(h*.86,rr-.004),(h*.93,rr+.012)],ALU,n=40,flip=True); m.lathe([(-h*.92,rr+.012),(-h*.95,rr+.002),(-h*.9,rr-.01)],ALU,n=40); m.lathe([(h*.93,rr+.012),(h*.96,rr+.002),(h*.9,rr-.01)],ALU,n=40)
    if kind=='thin':
        for i in range(36): a=i/36*6.283; b=a+(.5 if i%2 else -.5); m.tube([(.045 if i%4<2 else -.03,.04*math.cos(b),.04*math.sin(b)),(.01,(rr-.015)*math.cos(a),(rr-.015)*math.sin(a))],.0028,CHROME,n=4,caps=False)
        m.lathe([(-.06,0),(-.06,.035),(.05,.04),(.07,.03),(.075,0)],CHROME,n=20)
    else:
        d=h*.30
        for i in range(4 if kind=='slick' else 6):
            a=i*2*math.pi/(4 if kind=='slick' else 6)+.4; c,s=math.cos(a),math.sin(a); V=[]; 
            for u in np.linspace(0,1,7): q=.045+(rr-.062)*u; ww=(.052-.018*math.sin(u*math.pi)+.03*u*u); V.append([(d+.02-.03*u,q*c-k*ww*s,q*s+k*ww*c) for k in(-1,-.8,.8,1)]); 
            V=np.array(V); V[:,[0,3],0]-=.022; m.grid(V,GOLD if rear or 1 else ALU,flip=True); m.grid(V-np.array([.03,0,0]),IRON)
        m.lathe([(-h*.3,0),(-h*.3,.055),(d+.012,.062),(d+.03,.05),(d+.035,.03),(d+.07,.026),(d+.075,0)],ALU,n=24); m.lathe([(d+.03,.034),(d+.062,.034),(d+.066,0)],RED if rear else Mat('#2b63a8',.4),n=6)
        for i in range(4): a=i*1.5708+1.18; m.lathe([(0,.0),(0,.008),(.012,.008),(.014,0)],CHROME,o=(d+.022,.046*math.cos(a),.046*math.sin(a)),n=6)
        m.lathe([(-h*.15,rr-.05),(-h*.05,rr-.05),(-h*.05,.05)],STEEL,n=30)
    return m
def steer(): m=Mesh(); t=np.linspace(0,6.283,33); m.tube([(math.cos(a)*.135,math.sin(a)*.135,0) for a in t],.0145,LEATH,n=8,caps=False); [m.box((math.cos(a)*.065,math.sin(a)*.065,-.004),(.13,.024,.006),ALU,b=.003,seg=1,rot=(0,0,a)) for a in(-.2,math.pi+.2,-math.pi/2)]; m.lathe([(0,0),(0,.032),(.014,.028),(.016,0)],BLACK,axis='z',o=(0,0,-.012),n=18); return m
def paintuv(a): # lay the paint on from the sides and the top
    V,N,U,C,M,F=a; V=V.copy(); isP=np.round(M[:,2]*16)==1; fp=isP[F].all(1); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-9); cl=np.where(np.abs(fn[:,0])>np.maximum(np.abs(fn[:,1])*.95,.32),np.where(fn[:,0]>0,1,2),0); cl[~fp]=3; K=(F*4+cl[:,None]); u,inv=np.unique(K.ravel(),return_inverse=True); vi,c=u//4,u%4; P=V[vi]; uv=U[vi].copy(); f=(P[:,2]+2.45)/4.9; T=c==0; uv[T]=np.stack([f[T],.25+P[T,0]/1.1*.245],1); L=c==1; uv[L]=np.stack([1-f[L],.75-P[L,1]/1.4*.25],1); Rr=c==2; uv[Rr]=np.stack([f[Rr],1-P[Rr,1]/1.4*.25],1); return P,N[vi],uv,C[vi],M[vi],inv.reshape(-1,3)
pk=Pack(); B={'special':lambda m:special(m,1),'special2':lambda m:special(m,2),'werke':werke,'oiler':oiler,'arrow':arrow,'wedge':wedge,'grand':grand,'club':club,'marshal':marshal}
def out(name,m,lods,fl=0.,dist=.6,uv=True,aoon=True):
    a=m.arr(); A=ao(a[0],a[1],(a[0],a[5]),36,dist,fl) if aoon else np.ones(len(a[0])); a[3][:,3]=A
    for l,r in enumerate(lods): b=a if r==1 else decimate(a,r); b=paintuv(b) if uv else b; V,N,U,C,M,F=b; pk.add(f'{name}{l}',V,N,np.clip(U,0,1),C,F,None,M); print(name,l,len(V),len(F),flush=True)
only=sys.argv[1:]
for n,f in B.items():
    if only and n not in only: continue
    m=Mesh(); f(m); out(n,m,(1,.22,.05))
for n,re,k in(('wf',0,'slick'),('wr',1,'slick'),('wfthin',0,'thin'),('wrthin',1,'thin'),('wfclub',0,'club'),('wrclub',1,'club')): out(n,wheel(re,k),(1,.2,.05),None,.12,False)
out('steer',steer(),(1,.2),None,.1,False,False)
if not only: pk.save('/home/claude/vr74/public/assets/cars.bin')
