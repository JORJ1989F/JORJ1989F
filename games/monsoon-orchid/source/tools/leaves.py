# Bakes leafy sprays from the scanned leaves of Poly Haven's island_tree_01 (CC0): four sprays in one 2048 sheet, colour + cut-out and normals.
import cv2, numpy as np, math, os, json
S='/home/claude/dl/src/ph/island_tree_01/1k/textures/island_tree_01_leaves_'; R=np.random.default_rng(7)
d=cv2.imread(S+'diff_1k.jpg'); n=cv2.imread(S+'nor_gl_1k.jpg'); g=d.max(2); a=np.clip((g.astype(np.float32)-14)/22,0,1); a=cv2.GaussianBlur(a,(3,3),0)
k,lab,st,_=cv2.connectedComponentsWithStats((a>.5).astype(np.uint8)); leaves=[]
for i in range(1,k):
    x,y,w,h,ar=st[i]
    if ar<4000: continue
    m=(cv2.dilate((lab==i).astype(np.uint8),np.ones((3,3)))[y:y+h,x:x+w]).astype(np.float32)*a[y:y+h,x:x+w]
    c=d[y:y+h,x:x+w].astype(np.float32)/255; nn=n[y:y+h,x:x+w][:,:,::-1].astype(np.float32)/127.5-1
    # trim thin stalk: root is the lowest solid row
    w2=m.sum(1); rows=np.where(w2>w*.12)[0]; r1=rows[-1]; m,c,nn=m[:r1+1],c[:r1+1],nn[:r1+1]; xs=np.where(m[-6:].sum(0)>.5)[0]; rx=float(xs.mean()) if len(xs) else w/2
    leaves.append((c,m,nn,rx))
print(len(leaves),'leaves'); SZ=1024
class Card:
    def __init__(s): s.c=np.zeros((SZ,SZ,3),np.float32); s.a=np.zeros((SZ,SZ),np.float32); s.n=np.zeros((SZ,SZ,3),np.float32); s.n[...,2]=1
    def leaf(s,x,y,ang,L,shade,tint,flat=1.):
        c,m,nn,rx=leaves[R.integers(len(leaves))]; h,w=m.shape; k=L/h; ca,sa=math.cos(ang),math.sin(ang) # ang 0 = leaf points up
        sx=k*flat; M=np.array([[ca*sx,-sa*k,0],[sa*sx,ca*k,0]],np.float32); M[:,2]=[x-(M[0,0]*rx+M[0,1]*(h-1)),y-(M[1,0]*rx+M[1,1]*(h-1))]
        W=lambda q:cv2.warpAffine(q,M,(SZ,SZ),flags=cv2.INTER_AREA if k<.6 else cv2.INTER_LINEAR); al=W(m); cc=W(c)*np.array(tint,np.float32)*shade; q=W(nn); nx=q[...,0]*ca+q[...,1]*sa; ny=-q[...,0]*sa+q[...,1]*ca
        tilt=R.uniform(-.35,.35,2); q=np.dstack([nx+tilt[0],ny+tilt[1],np.maximum(q[...,2],.2)])
        sh=cv2.GaussianBlur(al,(0,0),9); sh=np.roll(sh,(7,4),(0,1)); s.c*=(1-.5*sh*(1-al))[...,None]
        A=al[...,None]; s.c=s.c*(1-A)+cc*A; s.n=s.n*(1-A)+q*A; s.a=np.maximum(s.a,al)
    def twig(s,pts,w0,w1):
        P=np.array(pts); 
        for i in range(len(P)-1): 
            w=max(1,int(round(w0+(w1-w0)*i/len(P)))); p,q=tuple(int(v) for v in P[i]),tuple(int(v) for v in P[i+1]); cv2.line(s.c,p,q,(.13,.2,.27),w,cv2.LINE_AA); cv2.line(s.a,p,q,1.,w,cv2.LINE_AA)
def curve(x,y,ang,L,bend,n=24):
    o=[(x,y)]
    for i in range(n): x+=math.sin(ang)*L/n; y-=math.cos(ang)*L/n; ang+=bend/n; o.append((x,y))
    return o
def tint(): b=R.uniform(.85,1.2); return (R.uniform(.75,1.05)*b,1.02*b,R.uniform(.8,1.12)*b)
def spray(c,x,y,ang,L,bend,n,sz,w=9,depth=1):
    p=curve(x,y,ang,L,bend); c.twig(p,w,2)
    for i in range(n):
        t=.12+.88*i/(n-1); j=min(len(p)-2,int(t*(len(p)-1))); d0=math.atan2(p[j+1][0]-p[j][0],-(p[j+1][1]-p[j][1])); s=1 if i%2 else -1; e=1-.45*abs(t-.45)
        c.leaf(p[j][0],p[j][1],d0+s*(1.05-.55*t)+R.uniform(-.25,.25),sz*e*R.uniform(.8,1.15),R.uniform(.72,1.05)*(.75+.3*t),tint(),R.uniform(.7,1.05))
    c.leaf(p[-1][0],p[-1][1],d0,sz*.8,1.05,tint())
cards=[Card() for _ in range(4)]
c=cards[0]  # broad fan spray
for a0,L,b in((-.66,520,-.3),(.64,520,.3),(-.38,720,-.2),(.36,730,.25),(0,800,.05)): spray(c,512,1000,a0,L,b,13,205)
c=cards[1]  # full cluster, no visible stem
for r,n0 in((330,17),(230,14),(120,9)):
    for i in range(n0): t=i/n0*6.283+R.uniform(-.2,.2); c.leaf(512+math.cos(t)*r*.55,512+math.sin(t)*r*.55,t+1.5708+R.uniform(-.5,.5),R.uniform(200,270)*(.75+r/900),.6+.45*(1-r/420)+R.uniform(-.08,.08),tint(),R.uniform(.75,1.05))
for _ in range(20): c.leaf(512+R.uniform(-130,130),512+R.uniform(-130,130),R.uniform(-3.1,3.1),200,1.05,tint())
c=cards[2]  # hanging garlands
for x,L in((150,900),(330,760),(510,960),(690,700),(870,880)): spray(c,x,18,3.1416+R.uniform(-.06,.06),L,R.uniform(-.25,.25),19,118,7)
c=cards[3]  # palm frond, laid upright
p=curve(512,1015,-.05,800,.16,40); c.twig(p,13,3)
for t in np.linspace(.16,.99,30):
    j=min(len(p)-2,int(t*(len(p)-1))); d0=math.atan2(p[j+1][0]-p[j][0],-(p[j+1][1]-p[j][1]))
    for s in(-1,1): c.leaf(p[j][0],p[j][1],d0+s*(1.2-.75*t)+R.uniform(-.06,.06),370*math.sin(math.pi*min(1,t*.8+.17))**.7+40,R.uniform(.8,1.05),tint(),.3)
os.makedirs('/tmp/texprep',exist_ok=True); C=np.zeros((2048,2048,4),np.uint8); N=np.zeros((2048,2048,4),np.uint8)
for i,c in enumerate(cards):
    # push colour out past the cut-out so edges never show black
    al=c.a[...,None]; acc=c.c*al; out=acc.copy(); w=al.copy(); s=3
    while s<400: b=cv2.blur(acc,(s,s)); bw=cv2.blur(al,(s,s))[...,None]; m=w<.05; out=np.where(m,b,out); w=np.where(m,bw,w); s=s*2+1
    col=np.clip(out/np.maximum(w,1e-3),0,1); q=c.n/np.linalg.norm(c.n,axis=2,keepdims=True); y,x=(i//2)*1024,(i%2)*1024
    C[y:y+1024,x:x+1024]=np.dstack([(col*255),c.a*255]).astype(np.uint8); nx=((q[...,0]*.5+.5)*255).astype(np.uint8); ny=((q[...,1]*.5+.5)*255).astype(np.uint8); N[y:y+1024,x:x+1024]=np.dstack([nx,nx,nx,ny])
cv2.imwrite('/tmp/texprep/spray_c.png',C); cv2.imwrite('/tmp/texprep/spray_n.png',N)
bg=np.full((2048,2048,3),(150,130,110),np.float32); A=C[...,3:]/255.; cv2.imwrite('/tmp/st/spray.jpg',cv2.resize((bg*(1-A)+C[...,:3]*A).astype(np.uint8),(1100,1100),interpolation=cv2.INTER_AREA))
