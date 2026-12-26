# Millrace. Produced by Jack Orville Rose Jr. Everything people built in the valley: the dam, the works, bridges, fences and what marks each course.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from arch import *
M=json.load(open('public/map/map.json')); H=np.load('build/H.npy'); W=2048
def hy(x,z): f=min(max((x+W/2)/2-.5,0),1022.99); g=min(max((z+W/2)/2-.5,0),1022.99); i,j=int(f),int(g); u,v=f-i,g-j; return (H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v
GLASS=(.10,.13,.16); K={}; k=K['dam']=Kit('dam'); top=M['dam']['top']-.12; zc=M['dam']['z']; x0,x1=-128,152
k.extrude([(-4.9,44),(-4.9,top),(4.9,top),(5.2,top-3.2),(24,16),(24,8),(-4.9,8)],(x0,0,zc),(0,0,1),(0,1,0),-(x1-x0) if False else (x1-x0),'conc',(2.0,2.0,1.95),den=1) if False else None
def slab(xa,xb,tz=0,ty=top): # one bay of the wall, downstream towards +z
    P=[(-4.9,40),(4.9,40)]; q=[(-4.9,ty),(4.9+tz,ty),(5.3+tz,ty-3.4),(26+tz,14),(26+tz,4),(-4.9,4)]; k.extrude([(-z,y) for z,y in q],(xa,0,zc),(0,0,-1),(0,1,0),xb-xa,'conc',(1.35,1.42,1.5))
sp0,sp1=2,38 # spillway
slab(x0,sp0); slab(sp1,x1); slab(sp0,sp1,0,top-5.0)
for x in np.arange(x0+6,x1,12.): 
    if sp0-1<x<sp1+1: continue
    k.extrude([(-(5.2),top-3.0),(-(27.4),13),(-(27.4),4),(-(25),4),(-(5.0),top-4.4)],(x-.7,0,zc),(0,0,-1),(0,1,0),1.4,'conc',(1.2,1.27,1.35))
for x in(sp0,14,26,sp1): k.box((x,top-1.6,zc+1.2),(1.6,6.8,11.5),'conc',(1.35,1.42,1.5),b=.05)
k.box(((sp0+sp1)/2,top-.32,zc),(sp1-sp0+2,.64,9.8),'conc',(1.35,1.42,1.5),b=.02)
for a,b in((sp0,14),(14,26),(26,sp1)): k.box(((a+b)/2,top-3.4,zc-3.4),(b-a-1.7,4.4,.35),'paint',RED,b=.02); [k.box((a+1.6+q*(b-a-3.2)/3,top-3.4,zc-3.1),(.25,4.3,.3),'paint',(.3,.06,.04)) for q in range(4)]
for s in(-1,1): # parapets
    for x in np.arange(x0,x1,4.): k.box((x+2,top+.5,zc+s*4.75),(3.9,1.0,.36),'conc',(1.5,1.55,1.6),b=.04); k.box((x+4,top+.6,zc+s*4.75),(.5,1.2,.5),'conc',(1.5,1.55,1.6),b=.04)
for x in(-34,74): # gate towers
    k.box((x,top+2.6,zc-7.4),(6.4,18.,5.2),'conc',(1.4,1.45,1.5),b=.06); k.box((x,top+11.9,zc-7.4),(7.2,.5,6.),'conc',(1.5,1.55,1.6),b=.05); k.extrude([(-3.6,0),(3.6,0),(0,2.6)],(x+3.9,top+12.1,zc-7.4),(0,0,1),(0,1,0),7.8,'slate'); [k.box((x+a,top+8,zc-4.74),(1.1,2.2,.1),'steel',GLASS,b=.01) for a in(-1.7,0,1.7)]; k.box((x,top+1.2,zc-4.74),(1.6,2.4,.1),'oak',(.4,.25,.15))
for x in np.arange(x0+10,x1,20.): 
    k.cyl((x,top+1,zc+4.75),(x,top+4.6,zc+4.75),.06,'paint',DGREEN); k.lathe([(.02,.5),(.20,.45),(.24,.1),(.10,0)],'glow',(1,.8,.5),14,(x,top+4.6,zc+4.75)); k.lathe([(.27,.44),(.04,.62)],'paint',DGREEN,14,(x,top+4.6,zc+4.75))
for x in(52,58): k.pipe([(x,top-9,zc+7),(x,31,zc+26.5),(x+10,28.6,zc+42)],1.1,'paint',(.16,.24,.22),bend=1.5); [k.box((x,hy(x,zc+26)+1.2,zc+q),(3,3.4,1.2),'conc',(2,2,1.9)) for q in(27,)]
sw=Kit('_spill'); [sw.grid(np.array([[(a+.8+(b-a-1.6)*u,y,zc+z) for z,y in((-1,top-4.7),(4.0,top-5.0),(6,top-6.4),(15,37),(26.6,14.8),(33,12.6))] for u in(0,.5,1)]),np.tile(A(0,.5,.86),(3,6,1)),np.array([[(u*2-1,v*9.) for v in range(6)] for u in(0,.5,1)]),'glow',flip=True) for a,b in((sp0,14),(14,26),(26,sp1))]; K['_spill']=sw
# ---- the works
k=K['works']=Kit('works'); X0,Z0,X1,Z1,Y=M['yard']
def wins(k,L,y,w,h,n,z,arch=False,tint=GLASS): # a row of glazed openings on the +z face
    for i in range(n):
        x=-L/2+L*(i+.5)/n; k.box((x,y,z),(w,h,.10),'steel',tint,b=.0); k.box((x,y-h/2-.08,z+.04),(w+.3,.16,.22),'conc',(1.9,1.85,1.75),b=.02); k.box((x,y+h/2+.10,z+.03),(w+.4,.22,.16),'conc',(1.9,1.85,1.75),b=.02)
        for q in range(1,max(2,round(w/.6))): k.box((x-w/2+w*q/max(2,round(w/.6)),y,z+.06),(.05,h,.05),'paint',CREAM,b=0)
        for q in range(1,max(2,round(h/.7))): k.box((x,y-h/2+h*q/max(2,round(h/.7)),z+.06),(w,.05,.05),'paint',CREAM,b=0)
def house(k,x,z,y,yaw,L,W,h,rh,mat,tint,roof='slate',rt=(1,1,1),win=(1.8,2.6),n=6,doorw=3.2,name=None):
    with k.at(x,y,z,yaw):
        k.box((0,h/2-1,0),(L,h+2,W),mat,tint,b=0); k.box((0,.5,0),(L+.3,1.0,W+.3),'soot',(.8,.78,.75),b=.03); o=.5
        for s in(-1,1): a,b=A(-L/2-o,h-.15,s*(W/2+o)),A(-L/2-o,h+rh,0); q=b-a; v=A(L+2*o,0,0); (k.quad(a,v,q,roof,rt) if s>0 else k.quad(a,q,v,roof,rt)); (k.quad(a-A(0,.12,0),q,v,'weather',(.5,.45,.4)) if s>0 else k.quad(a-A(0,.12,0),v,q,'weather',(.5,.45,.4))); k.box((0,h-.12,s*(W/2+o)),(L+2*o,.18,.14),'paint',DGREEN,b=.01)
        for s in(-1,1): k.extrude([(-W/2,h),(W/2,h),(0,h+rh-.1)],(s*L/2-(0.24 if s>0 else 0),0,0),(0,0,-1),(0,1,0),.24,mat,tint)
        wins(k,L-1,h*.56,win[0],win[1],n,W/2+.03)
        with k.at(0,0,0,np.pi): wins(k,L-1,h*.56,win[0],win[1],n,W/2+.03)
        for s in(-1,1):
            with k.at(s*L/2,0,0,s*np.pi/2): k.box((0,1.7,.05),(doorw,3.4,.14),'green',b=.02); k.box((0,3.5,.05),(doorw+.4,.24,.3),'conc',(1.8,1.75,1.65)); k.box((0,h+rh*.35,.05),(1.4,1.4,.1),'steel',GLASS); k.box((0,4.6,.10),(min(W*.5,7),.8,.06),'paint',(.06,.12,.09),b=.02)
def chimney(k,x,z,y,h,r=1.5): k.box((x,y+2,z),(r*3,4.4,r*3),'soot',b=.05); k.lathe([(r*1.25,4),(r*1.2,4.6),(r*1.05,5.2),(r*.72,h-2.2),(r*.95,h-1.9),(r*.98,h-1.2),(r*.78,h-.9),(r*.74,h),(r*.55,h),(r*.55,h-2)],'soot',(1,1,1),24,(x,y,z)); [k.lathe([(r*(1.24-.52*t)+.03,-.08),(r*(1.24-.52*t)+.04,.08)],'iron',(.4,.4,.42),24,(x,y+5+(h-7)*t,z)) for t in(.15,.35,.55,.75)]
hx,hz=82,-184; n=3 # machine hall with its saw tooth roof
with k.at(hx,Y,hz,0):
    k.box((0,2.4,0),(34,6.8,19),'brick',b=0); k.box((0,.5,0),(34.3,1.0,19.3),'soot',(.8,.78,.75),b=.03); wins(k,33,3.1,2.4,3.2,8,9.53)
    with k.at(0,0,0,np.pi): wins(k,33,3.1,2.4,3.2,8,9.53)
    for j in range(3): z1=9.5-6.33*j; z0=z1-6.33; k.quad((-17.2,5.8,z1),(34.4,0,0),(0,1.9,-.4),'steel',GLASS); [k.box((-17.2+34.4*q/16,6.75,z1-.17),(.09,1.9,.1),'paint',CREAM,b=0) for q in range(17)]; k.quad((-17.4,7.75,z1-.35),(34.8,0,0),(0,-2.0,-6.0),'slate'); [k.extrude([(-z1,5.8),(-z0,5.8),(-(z1-.4),7.7)],(s*17-(0 if s<0 else .2),0,0),(0,0,-1),(0,1,0),.2,'brick') for s in(-1,1)]
    for s in(-1,1):
        with k.at(s*17,0,3,s*np.pi/2): k.box((0,1.7,.05),(3.4,3.4,.14),'green',b=.02); k.box((0,4.4,.08),(7,.9,.06),'paint',(.06,.12,.09),b=.02)
house(k,136,-181,Y,0,30,19,7.2,2.6,'soot',(1,.95,.92),n=6); chimney(k,157,-186,Y,30,1.7); chimney(k,117,-196,Y,22,1.2)
house(k,92,-219,Y,0,38,14.5,8,3,'tile',(.96,.95,.9),win=(2.2,4.0),n=7); house(k,148,-217,Y,0,31,16,4.4,5.4,'plaster',(1.0,.94,.80),win=(1.7,1.6),n=7)
# hangar on its own field
px0,pz0,px1,pz1,PY=M['pad']
with k.at((px0+px1)/2,PY,(pz0+pz1)/2,0):
    T=np.linspace(0,np.pi,21); arc=[(12*math.cos(t),1.2+9*math.sin(t)) for t in T]; P=np.array([[(x,y,z) for z,y in arc] for x in(-19,19)]); N_=np.array([[(0,math.sin(t),math.cos(t)) for t in T]]*2); l=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(np.array(arc),axis=0).T))]); uv=np.array([[(q,x) for q in l] for x in(-19,19)]); k.grid(P,N_,uv,'corr',(.9,.92,.88),flip=False); [k.box((0,.6,s*12),(38.2,1.3,.5),'conc',(1.8,1.8,1.7)) for s in(-1,1)]
    for s in(-1,1): k.extrude([(z,y) for z,y in arc]+[(-12,0),(12,0)],(s*18.7-(.2 if s>0 else 0),0,0),(0,0,-1),(0,1,0),.2,'corr',(.9,.92,.88)); k.box((s*19.1,2.9,0),(.2,5.8,15),'green',b=.02); [k.box((s*19.22,2.9,q),(.1,5.8,.2),'paint',DGREEN) for q in(-7.4,-3.7,0,3.7,7.4)]
    for s in(-1,1): k.quad((-18.6,7.6,s*8.35),(37.2,0,0) if s>0 else (37.2,0,0),(0,1.5,-s*2.0),'steel',GLASS) if s>0 else k.quad((-18.6,7.6,-8.35),(0,1.5,2.0),(37.2,0,0),'steel',GLASS)
    k.cyl((22,0,13),(22,7,13),.07,'paint',CREAM); k.lathe([(.50,0),(.42,.6),(.30,1.4),(.18,2.3)],'canvas',(1.6,.5,.2),16,(22.2,6.6,13),(1,-.12,.3))
# yard clutter
for i,(x,z) in enumerate(((62,-172),(64,-173),(104,-172),(118,-171),(152,-171),(110,-206),(70,-205))): [drum(type('L',(),dict(k=k))(),x+1.0*j,z+.3*j,[BLUE,RED,OCHRE][(i+j)%3],Y) for j in range(3)] if i%2 else [k.box((x+1.5*j,Y+.55,z),(1.2,1.1,1.2),'plank',b=.03) for j in range(3)]
for x in np.arange(56,172,14.): k.cyl((x,Y,-167.5),(x,Y+5.4,-167.5),.07,'paint',DGREEN); k.lathe([(.02,.4),(.2,.35),(.25,.05),(.1,0)],'glow',(1,.8,.5),14,(x,Y+5.4,-167.5)); k.lathe([(.29,.34),(.04,.52)],'paint',DGREEN,14,(x,Y+5.4,-167.5))
# ---- roads: bridges, fences, walls
R=M['routes']; k=K['road']=Kit('road')
def fr(r,i): P=r['p']; n=len(P); a,b=P[(i-1)%n] if r['closed'] else P[max(0,i-1)],P[(i+1)%n] if r['closed'] else P[min(n-1,i+1)]; d=A(b[0]-a[0],0,b[1]-a[1]); d/=np.linalg.norm(d); return A(P[i][0],P[i][2],P[i][1]),d,A(-d[2],0,d[0])
b=R[0]['bridge']; runs=[]; 
for i in b: (runs[-1].append(i) if runs and i-runs[-1][-1]<4 else runs.append([i]))
print('bridges',[(r[0],r[-1]) for r in runs])
for r in runs:
    a,e=r[0]-2,r[-1]+2; w=R[0]['w']/2+.5
    for i in range(a,e):
        p,d,s=fr(R[0],i); q,_,_=fr(R[0],i+1); L=np.linalg.norm(q-p)+.02; yaw=math.atan2(d[0],d[2])
        with k.at(*((p+q)/2-A(0,.10,0)),yaw,math.atan2(-(q[1]-p[1]),L)): 
            for j in range(9): k.box((0,-.02,-L/2+L*(j+.5)/9),(w*2,.12,L/9-.03),'oldplank',(1.3,1.2,1.1),b=.01)
            for sx in(-1,1): k.box((sx*(w-.5),-.42,0),(.4,.7,L),'beam',(.8,.7,.6),b=.02); k.box((sx*w,1.05,0),(.16,.16,L),'beam',(1.1,1,.9),b=.02); k.box((sx*w,.55,0),(.12,.12,L),'beam',(1.1,1,.9),b=.02); k.box((sx*w,.45,-L/2),(.2,1.5,.2),'beam',(1.1,1,.9),b=.02)
    for i in(a+1,e-1): p,d,s=fr(R[0],i); g=min(hy(p[0],p[2]),p[1]-2)-2; k.O.append(A(p[0],0,p[2])); k.R.append(rotm(math.atan2(d[0],d[2]))); k.box((0,(g+p[1]-.8)/2,0),(w*2+.6,p[1]-.8-g,1.6),'brick',(.9,.9,.9),b=.0); k.O.pop(); k.R.pop()
KEEP=[(np.array([[a[0],a[1]] for a in R[1]['p']]),R[1]['w']/2+2.6)]
def fence(r,i0,i1,sd,off,mat='beam',h=1.15,tint=(1.2,1.1,1.0)):
    n=len(r['p']); 
    for i in range(i0,i1):
        p,d,s=fr(r,i%n); q,_,s2=fr(r,(i+1)%n); a=p+s*sd*off; c=q+s2*sd*off; a[1]=hy(a[0],a[2]); c[1]=hy(c[0],c[2])
        if any(np.min(np.hypot(Q[:,0]-e[0],Q[:,1]-e[2]))<g for Q,g in KEEP for e in(a,c)): continue
        k.box((a[0],a[1]+h/2-.15,a[2]),(.13,h+.3,.13),mat,tint,b=.01); [k.rod(a+A(0,y,0),c+A(0,y,0),.10,mat,tint,d=.035) for y in(.45,.78,1.08)]
r=R[0]; w=r['w']/2+2.1
for a,b_,sd in((4,34,1),(4,28,-1),(60,96,1),(150,196,-1),(214,262,1),(300,352,-1),(330,372,1),(430,486,1),(520,566,-1),(600,660,1),(640,700,-1)): fence(r,a,b_,sd,w)
r=R[1]; n=len(r['p']); w=r['w']/2+1.1
for i in range(8,n-6): # stone guard blocks where the ground falls away
    p,d,s=fr(r,i)
    if abs(p[2]-zc)<8 and -120<p[0]<148: continue
    for sd in(-1,1):
        a=p+s*sd*(w+3.2); q=p+s*sd*w
        if hy(a[0],a[2])<p[1]-1.1 or (p[2]<-262 and sd*s[0]>0 and i%1==0): 
            g=hy(q[0],q[2]); 
            lo=max(g-.4,p[1]-9)
            with k.at(q[0],0,q[2],math.atan2(d[0],d[2])): k.box((0,p[1]+.45,0),(.5,.95,2.05),'conc',(1.4,1.42,1.45),b=.05); k.box((0,(p[1]+lo)/2,0),(.62,max(.2,p[1]-lo),2.56),'conc',(1.15,1.2,1.25),b=0)
# ---- marks for each course
def gantry(k,r,i,cols,w=None):
    p,d,s=fr(r,i); w=(w or r['w']/2+1.4); yaw=math.atan2(d[0],d[2]); 
    with k.at(p[0],p[1],p[2],yaw):
        for sx in(-1,1):
            for a,b in((-.35,-.35),(.35,-.35),(-.35,.35),(.35,.35)): k.rod((sx*w+a,-1.5,b),(sx*w+a,6.2,b),.07,'paint',CREAM)
            for y in np.arange(.2,6,.8): [k.rod((sx*w-.35,y,b),(sx*w+.35,y+.8,b),.04,'paint',CREAM) for b in(-.35,.35)]; [k.rod((sx*w+a,y,-.35),(sx*w+a,y+.8,.35),.04,'paint',CREAM) for a in(-.35,.35)]
            k.box((sx*w,.2,0),(1.3,.7,1.3),'conc',(2,2,1.9),b=.04)
        k.box((0,5.7,0),(w*2+.8,1.5,.5),'paint',cols[0],b=.03); k.box((0,6.52,0),(w*2+1.0,.14,.62),'paint',cols[1],b=.02); k.box((0,4.88,0),(w*2+1.0,.14,.62),'paint',cols[1],b=.02)
        for j in range(14): 
            for q in range(2): k.box((-w+(j+.5)*w*2/14,5.52+.36*q,.26),(w*2/14-.01,.35,.02),'paint',CREAM if (j+q)%2 else (.03,.03,.03),b=0); k.box((-w+(j+.5)*w*2/14,5.52+.36*q,-.26),(w*2/14-.01,.35,.02),'paint',CREAM if (j+q)%2 else (.03,.03,.03),b=0)
def bale(k,x,z,yaw,y=None): y=hy(x,z) if y is None else y; k.O.append(A(x,y,z)); k.R.append(rotm(yaw)); k.box((0,.34,0),(1.25,.72,.62),'canvas',(1.35,1.02,.46),b=.07); [k.box((a,.34,0),(.03,.74,.64),'canvas',(.8,.3,.12),b=0) for a in(-.3,.3)]; k.O.pop(); k.R.pop()
def curv(r,i,st=8): n=len(r['p']); a,b=fr(r,i%n)[1],fr(r,(i+st)%n if r['closed'] else min(n-1,i+st))[1]; return a[0]*b[2]-a[2]*b[0] # + turns right
def arrow(k,p,yaw,side,cols): 
    with k.at(*p,yaw): [k.cyl((a,-.4,0),(a,1.0,0),.04,'paint',CREAM) for a in(-.7,.7)]; k.box((0,1.25,0),(2.0,.8,.06),'paint',cols[0],b=.01); [k.extrude([(0,-.3),(.24,0),(0,.3),(.2,.3),(.44,0),(.2,-.3)] if side>0 else [(0,-.3),(-.24,0),(0,.3),(-.2,.3),(-.44,0),(-.2,-.3)],(q,1.25,z),(1,0,0) if z>0 else (1,0,0),(0,1,0),.012,'paint',cols[1],caps=True) for q in(-.5,.0,.5) for z in(.032,-.045)]
for ri,cols in((0,((.05,.22,.12),OCHRE)),(1,((.08,.20,.36),CREAM)),(2,((.55,.16,.05),CREAM)),(3,((.45,.05,.05),CREAM)),(4,((.10,.14,.30),(1,.62,.2)))):
    k=K['r%d'%ri]=Kit('r%d'%ri); r=R[ri]; n=len(r['p'])
    if ri<4: gantry(k,r,3 if not r['closed'] else 0,cols); 
    if not r['closed']: gantry(k,r,n-46,cols)
    if ri<4:
        last=-99
        for i in range(6,n-6):
            c=curv(r,i)
            if abs(c)>.55 and i-last>13:
                last=i
                for j in range(-1,5):
                    p,d,s=fr(r,(i+3+j*2)%n); q=p+s*(-1 if c>0 else 1)*(r['w']/2+(2.0 if ri<2 else 2.6)); yaw=math.atan2(d[0],d[2]); y=hy(q[0],q[2]) if ri!=3 else 60.
                    if ri==1 and p[1]>y+1: y=p[1]
                    if j in(0,2,4): arrow(k,(q[0],y,q[2]),yaw+np.pi,-1 if c>0 else 1,cols) if False else arrow(k,(q[0],y,q[2]),yaw,1 if c<0 else -1,cols)
                    elif ri!=3: bale(k,q[0],q[2],yaw+np.pi/2,y); bale(k,q[0]+d[0]*1.3,q[2]+d[2]*1.3,yaw+np.pi/2+.1,y)
                    else: k.lathe([(.9,-.1),(.75,.35),(.4,.62),(.001,.7)],'snow',(1,1,1),12,(q[0],y,q[2]))
    if ri in(2,3): # flags in pairs
        for i in range(8,n-4,9):
            p,d,s=fr(r,i)
            for sd in(-1,1):
                q=p+s*sd*(r['w']/2+.6); y=hy(q[0],q[2]) if ri==2 else 60.; k.cyl((q[0],y-.4,q[2]),(q[0],y+2.6,q[2]),.028,'oak',(1,.8,.6)); c=(.62,.05,.03) if sd<0 else (.9,.55,.06); G=np.array([[(q[0]+(.95*u)*.8,y+2.55-.62*v-.05*u,q[2]+(.95*u)*.6+.10*math.sin(u*6+i)) for v in(0,.5,1)] for u in np.linspace(0,1,6)]); N=np.tile(A(-.6,0,.8),(6,3,1)); uv=G[...,[0,1]]; k.grid(G,N,uv,'canvas',c); k.grid(G,-N,uv,'canvas',c,flip=True)
    if ri==3:
        for x,z in((60,-640),(-60,-520),(-40,-700),(110,-560)): k.box((x,61.2,z),(2.4,2.4,2.0),'plank',(1,.8,.7),b=.02); k.extrude([(-1.5,0),(1.5,0),(0,1.0)],(x+1.4,62.4,z),(0,0,1),(0,1,0),2.8,'snow'); k.cyl((x+.6,62.6,z),(x+.6,64,z),.08,'iron',(.4,.4,.42))
    if ri==2:
        for x,z,yw,rl in((-70,-470,.4,.5),(96,-690,2.2,-.6),(130,-560,1.,.45),(-120,-640,3.,-.4)): # boats left lying on the mud
            y=hy(x,z); 
            with k.at(x,y+.35,z,yw,0,rl):
                G=np.array([[( (1.25*math.sin(math.pi*min(1,.12+u*.95))**.6)*math.sin(t)*1.0, -(.75*math.sin(math.pi*min(1,.15+u*.9))**.5)*math.cos(t)+.75, -3.2+6.4*u) for t in np.linspace(-1.45,1.45,11)] for u in np.linspace(0,1,13)]); N=-np.cross(np.gradient(G,axis=0),np.gradient(G,axis=1)); uv=G[...,[2,1]]; k.grid(G,N,uv,'oldplank',(1.6,.9,.7),flip=True); k.grid(G,-N,uv,'oldplank',(1.2,1.1,1.0)); [k.box((0,.55,z_),(1.9,.05,.3),'oak') for z_ in(-1,.8)]
OUT={n:q for n,q in K.items()}; print({n:sum(len(i) for i in q.ix) for n,q in K.items()}); s=write('public/map/valley.bin',OUT); print(os.path.getsize('public/map/valley.bin')//1024,'KB')
