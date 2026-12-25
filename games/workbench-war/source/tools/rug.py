# Workbench War. Produced by Jack Orville Rose Jr. Weaves the workshop rug: an original kilim of cotton reels, combs and stars.
import cairocffi as C, numpy as np, cv2, math
W,H=3072,2048; s=C.ImageSurface(C.FORMAT_RGB24,W,H); c=C.Context(s)
P=dict(red=(.50,.10,.08),navy=(.10,.14,.24),cream=(.86,.77,.60),ochre=(.76,.50,.17),teal=(.13,.36,.36),brown=(.27,.14,.09))
def col(k): c.set_source_rgb(*P[k])
def poly(p): c.move_to(*p[0]); [c.line_to(*q) for q in p[1:]]; c.close_path(); c.fill()
def step(cx,cy,r,n,k): # stepped diamond, as woven
    col(k); u=r/n
    for i in range(n): w=(i+1)*u; y=r-(i+1)*u; c.rectangle(cx-w,cy-y-u,2*w,u+1); c.rectangle(cx-w,cy+y,2*w,u+1)
    c.fill()
col('red'); c.paint(); m=0
for w,k in((46,'navy'),(16,'cream'),(120,'navy'),(16,'cream'),(26,'ochre'),(70,'brown'),(14,'cream')): col(k); c.rectangle(m,m,W-2*m,H-2*m); c.fill(); m+=w
col('red'); c.rectangle(m,m,W-2*m,H-2*m); c.fill()
def border(y,flipv):
    for i in range(24):
        x=62+i*(W-124)/24; w=(W-124)/24; k=('cream','ochre','teal')[i%3]; poly([(x+8,y+110 if not flipv else y+10),(x+w/2,y+10 if not flipv else y+110),(x+w-8,y+110 if not flipv else y+10)]) if col(k) is None else 0; col('navy'); c.rectangle(x+w/2-9,y+62,18,18); c.fill()
border(62,False); border(H-182,True)
for i in range(14):
    y=190+i*(H-380)/14; w=(H-380)/14
    for x,f in((62,0),(W-182,1)): col(('cream','ochre','teal')[i%3]); poly([(x+(110 if not f else 10),y+8),(x+(10 if not f else 110),y+w/2),(x+(110 if not f else 10),y+w-8)]); col('navy'); c.rectangle(x+52,y+w/2-9,18,18); c.fill()
for i in range(74): x=230+i*(W-460)/74; col(('cream','red')[i%2]); [c.rectangle(x,yy,18,42) for yy in(246,H-288)]; c.fill()
for i in range(44): y=300+i*(H-600)/44; col(('cream','red')[i%2]); [c.rectangle(xx,y,42,16) for xx in(246,W-288)]; c.fill()
for k,(cx,cy) in enumerate([(W*.5,H*.5),(W*.24,H*.5),(W*.76,H*.5)]):
    R=(470,360,360)[k]
    for r,q in((R,'navy'),(R*.88,'cream'),(R*.8,'teal' if k else 'brown'),(R*.62,'ochre'),(R*.5,'red'),(R*.36,'cream'),(R*.27,'navy'),(R*.13,'ochre')): step(cx,cy,r,int(r/20),q)
for cx,cy in[(W*.13,H*.24),(W*.13,H*.76),(W*.87,H*.24),(W*.87,H*.76),(W*.37,H*.24),(W*.37,H*.76),(W*.63,H*.24),(W*.63,H*.76)]:
    for r,q in((150,'cream'),(126,'navy'),(92,'ochre'),(60,'red'),(28,'cream')): step(cx,cy,r,int(r/14),q)
import random; R=random.Random(9)
for _ in range(120):
    x,y=R.uniform(330,W-330),R.uniform(330,H-330)
    a=np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[int(y)-34:int(y)+34,int(x)-34:int(x)+34,:3]
    if a.std()>4: continue
    k=R.choice(['cream','ochre','teal','navy']); col(k); t=R.randrange(3)
    if t==0: c.rectangle(x-22,y-22,44,9); c.rectangle(x-22,y+13,44,9); c.rectangle(x-10,y-22,20,44); c.fill()       # a cotton reel
    elif t==1: c.rectangle(x-24,y-4,48,8); [c.rectangle(x-24+i*10,y-4,5,22) for i in range(5)]; c.fill()          # a comb
    else: step(x,y,24,4,k); step(x,y,10,2,'red')
im=np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[...,:3].astype(np.float32)/255; g=np.random.default_rng(3)
abr=cv2.GaussianBlur(g.random((H,1)).astype(np.float32),(0,0),6); abr=(abr-abr.mean())/abr.std(); im*=1+abr[...,None]*.05                                    # dye changes from row to row
wear=cv2.resize(g.random((12,18)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC); im=im*(1-.22*np.clip(wear-.45,0,1)[...,None]*2)+np.array([.36,.44,.52])*.22*np.clip(wear-.45,0,1)[...,None]
d=(g.random((H//3+1,W//5+1)).astype(np.float32)-.5)*.16; d=cv2.resize(d,(W,H),interpolation=cv2.INTER_NEAREST); im*=1+d[...,None]
j=(g.random((H//3+1,1)).astype(np.float32)-.5)*5; j=np.repeat(j,3,0)[:H]; X=np.tile(np.arange(W,dtype=np.float32),(H,1))+j; Y=np.tile(np.arange(H,dtype=np.float32)[:,None],(1,W)); im=cv2.remap(im.astype(np.float32),X,Y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
cv2.imwrite('public/tex/rug.webp',(np.clip(im,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite('/tmp/rug.jpg',cv2.resize((np.clip(im,0,1)*255).astype(np.uint8),(1024,683)))
