# Cathedral of Light - every note and sound is synthesised here. Produced by Jack Orville Rose Jr
import numpy as np, subprocess, os, sys, json, wave
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; rng=np.random.default_rng(5); OUT='public/audio'; os.makedirs(OUT,exist_ok=True)
TAU=2*np.pi
def mtof(m): return 440*2**((m-69)/12)
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),min(.99,hi/(SR/2))],'band',output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,min(.99,f/(SR/2)),output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
def T(d): return np.arange(int(d*SR))/SR
def env(n,a,r): e=np.ones(n); a=min(int(a*SR),n//2) or 1; r=min(int(r*SR),n-a) or 1; e[:a]=.5-.5*np.cos(np.linspace(0,np.pi,a)); e[-r:]*=.5+.5*np.cos(np.linspace(0,np.pi,r)); return e
VOW={'a':[(700,1,110),(1150,.5,120),(2700,.22,160),(3400,.12,200)],'o':[(400,1,80),(800,.45,100),(2600,.08,160),(3300,.05,200)],'u':[(320,1,70),(700,.18,90),(2500,.03,160)],'e':[(480,1,90),(1750,.35,120),(2550,.22,160)]}
_tab={}
def table(f,v):
    k=(round(f),v)
    if k in _tab: return _tab[k]
    N=2048; x=np.arange(N)/N; y=np.zeros(N)
    for h in range(1,60):
        fh=f*h
        if fh>9000: break
        a=sum(g*np.exp(-.5*((fh-c)/(b*1.25))**2) for c,g,b in VOW[v])+.03/(h**.5)
        y+=a/h**.55*np.sin(TAU*h*x+h*h*.7)
    y/=np.sqrt(np.mean(y**2))+1e-9; _tab[k]=np.append(y,y[0]); return _tab[k]
def choir(m,d,v='a',n=5,att=.35,rel=.7,vib=.12):
    f=mtof(m); t=T(d+rel); out=np.zeros((2,len(t))); tb=table(f,v)
    for i in range(n):
        det=(rng.random()-.5)*.16; vr=4.7+rng.random()*1.1; ph=rng.random()*TAU; fade=np.clip(t/.8,0,1)
        wob=np.interp(t,np.linspace(0,t[-1]+.01,max(3,int(d*3))),rng.normal(0,.03,max(3,int(d*3))))
        c=np.cumsum(f*2**((det+vib*fade*np.sin(TAU*vr*t+ph)+wob)/12))/SR+rng.random()
        y=np.interp((c%1)*2048,np.arange(2049),tb); y*=1+.12*np.sin(TAU*vr*t+ph+1); p=(i+.5)/n*.8+.1
        out[0]+=y*np.cos(p*np.pi/2); out[1]+=y*np.sin(p*np.pi/2)
    nz=bp(rng.normal(0,1,len(t)),2500,7000)*.05; out+=nz
    return out*env(len(t),att,rel)/n**.6*.3
def glass(m,d=2.4,g=1,hard=.6):
    f=mtof(m); t=T(d); y=np.zeros(len(t))
    for r,a,dc in ((1,1,1),(2.76,.42*hard+.1,.55),(5.4,.25*hard,.3),(8.93,.13*hard,.17),(1.004,.5,1)): 
        if f*r<16000: y+=a*np.sin(TAU*f*r*t+rng.random()*6)*np.exp(-t/(d*.28*dc))
    k=int(.003*SR); y[:k]*=np.linspace(0,1,k); y+=hp(rng.normal(0,1,len(t)),5000)*np.exp(-t*220)*.12*hard
    return y*g*.32*np.clip((d-t)*20,0,1)
def bell(m,d=4,g=1):
    f=mtof(m); t=T(d); y=np.zeros(len(t))
    for r,a,dc in ((.5,.45,1.2),(1,1,1),(1.19,.55,.7),(1.5,.4,.6),(2,.6,.55),(2.52,.25,.35),(3.01,.22,.28),(4.1,.16,.18),(5.4,.1,.12)): y+=a*np.sin(TAU*f*r*t+rng.random()*6)*np.exp(-t/(d*.3*dc))
    y+=bp(rng.normal(0,1,len(t)),1200,6000)*np.exp(-t*90)*.4; return y*g*.2*np.clip((d-t)*10,0,1)
def organ(m,d,g=1,bright=.5):
    f=mtof(m); t=T(d+.25); y=np.zeros(len(t))
    for r,a in ((.5,.35),(1,1),(2,.55),(3,.28*bright),(4,.4*bright),(6,.14*bright),(8,.2*bright)): 
        if f*r<9000: y+=a*np.sin(TAU*f*r*t*(1+.0006*np.sin(r))+r)
    y+=bp(rng.normal(0,1,len(t)),f*1.5,min(f*6,12000))*.03; return y*env(len(t),.05,.22)*g*.14
def harmonica(m,d,g=1):
    f=mtof(m); t=T(d+.8); y=np.sin(TAU*f*t+.02*np.sin(TAU*5*t))+.12*np.sin(TAU*2*f*t)+.05*np.sin(TAU*3.01*f*t); y*=1+.1*np.sin(TAU*4.3*t+rng.random()*6); return y*env(len(t),.5,.9)*g*.16
def drum(f=62,d=.8,g=1,n=.25):
    t=T(d); y=np.sin(TAU*(f*t+f*.35*(1-np.exp(-t*28))/28*3))*np.exp(-t*6.5); y+=lp(rng.normal(0,1,len(t)),900)*np.exp(-t*45)*n*3; return y*g*.8
def pluck(m,d=.7,g=1):
    f=mtof(m); t=T(d); y=sum(a*np.sin(TAU*f*r*t)*np.exp(-t*(6+r*4)) for r,a in ((1,1),(2,.5),(3,.35),(4,.2),(5,.1))); return y*g*.25
def tick(g=1,f=3000): t=T(.09); return bp(rng.normal(0,1,len(t)),f*.7,f*1.4)*np.exp(-t*90)*g*.5
def ir(d,dark=5000,seed=1):
    r=np.random.default_rng(seed); t=T(d); x=r.normal(0,1,(2,len(t)))*np.exp(-t*6.9/d); x=np.array([lp(c,dark,1) for c in x]); x[:,:int(.012*SR)]*=.1; return x/np.sqrt((x**2).sum(1,keepdims=True))
class Loop:
    def __init__(s,bpm,beats): s.b=60/bpm; s.n=int(round(beats*s.b*SR)); s.x=np.zeros((2,s.n)); s.dry=np.zeros((2,s.n))
    def add(s,beat,y,g=1,pan=.5,wet=1):
        i=int(beat*s.b*SR)
        if y.ndim==1: y=np.array([y*np.cos(pan*np.pi/2),y*np.sin(pan*np.pi/2)])*1.3
        y=y*g; idx=(i+np.arange(y.shape[1]))%s.n
        for c in (0,1): np.add.at(s.x[c],idx,y[c]*wet); np.add.at(s.dry[c],idx,y[c])
    def out(s,rv,mix=.35):
        o=np.zeros_like(s.x)
        for c in (0,1): r=np.zeros(s.n); L=min(len(rv[c]),s.n); r[:L]=rv[c][:L]; o[c]=s.dry[c]+mix*np.fft.irfft(np.fft.rfft(s.x[c])*np.fft.rfft(r),s.n)*1.0
        return o
def rms(x): return np.sqrt(np.mean(x**2))
def soft(x): return np.tanh(x*.95)/np.tanh(.95)
def save_loop(name,x,target):
    x=x*(target/(rms(x)+1e-9)); x=soft(np.clip(x,-3,3)); pk=np.abs(x).max(); x=x if pk<.89 else x*.89/pk
    k=int(.5*SR); y=np.concatenate([x[:,-k:],x,x[:,:k]],1); enc(name,y,'112k'); return x.shape[1]/SR
def enc(name,y,br='112k'):
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a',br,f'{OUT}/{name}.mp3'],stdin=subprocess.PIPE); p.communicate(y.T.astype('<f4').tobytes())
# ---------------- music ----------------
def theme(name,bpm,beats,chords,fn,rv,mix):
    ls=[Loop(bpm,beats) for _ in range(3)]; fn(ls,chords); return [l.out(rv,mix) for l in ls]
def M_crypt(L,ch):  # D dorian, slow drips
    mel=[(0,74),(3,77),(5,76),(8,72),(12,69),(15,72),(17,74),(20,67),(24,74),(27,79),(29,77),(32,76),(35,72),(36,74),(41,69),(44,69)]
    for i,c in enumerate(ch):
        b=i*6
        for m in c[1:3]: L[0].add(b,choir(m,6*L[0].b,'u'),.8)
        L[0].add(b,harmonica(c[0]+12,5.5*L[0].b),.5,.4)
        for k,m in enumerate(c): L[1].add(b+k*1.5,pluck(m+12,1.1),.5,.3+.12*k); L[1].add(b+3+k*.75,glass(m+24,1.6,.35,.3),1,.7-.1*k)
        L[1].add(b,drum(50,1.2),.55); L[1].add(b+3,drum(58,.8),.3)
        for m in c: L[2].add(b,choir(m+(12 if m<55 else 0),5.6*L[2].b,'a'),.62)
        for k in range(6): L[2].add(b+k,drum(55 if k%3==0 else 80,.5),.55 if k%3==0 else .22)
    for b,m in mel: L[0].add(b,glass(m+12,3,.8,.35),1,.6); L[2].add(b,choir(m,2*L[2].b,'a',4,.12),.42)
def M_nave(L,ch):
    mel=[(0,72,2),(2,77,1),(3,79,1),(4,81,3),(7,79,1),(8,77,2),(10,76,1),(11,74,1),(12,76,4),(16,74,2),(18,77,1),(19,79,1),(20,82,3),(23,81,1),(24,79,2),(26,77,1),(27,76,1),(28,77,4),(32,81,2),(34,82,1),(35,81,1),(36,79,2),(38,77,2),(40,76,3),(43,74,1),(44,72,4),(48,70,2),(50,74,2),(52,77,3),(55,79,1),(56,81,2),(58,79,1),(59,76,1),(60,77,4)]
    for i,c in enumerate(ch):
        b=i*4
        for m in c: L[0].add(b,organ(m,3.9*L[0].b,1,.35),.62,.35+.1*(m%4))
        for m in c[1:]: L[0].add(b,choir(m,3.8*L[0].b,'o'),.35)
        for k in range(8): L[1].add(b+k*.5,organ(c[[1,2,3,2,1,3,2,3][k]]+12,.32*L[1].b,1,.8),.5,.3+.05*k)
        for k in (0,2): L[1].add(b+k,drum(58,.6),.42); 
        L[1].add(b,organ(c[0]-12,3.8*L[1].b,1,.1),.8)
        for m in c[1:]: L[2].add(b,choir(m+12 if m<62 else m,3.7*L[2].b,'a'),.5)
        for k in range(4): L[2].add(b+k,drum(60 if k%2==0 else 90,.5),.5)
        for k in range(8): L[2].add(b+k*.5,tick(.35,5200),.7,.7)
    for b,m,d in mel: L[0].add(b,glass(m+12,2.4,.75,.4),1,.65); L[0].add(b,harmonica(m,d*L[0].b),.55,.4); L[2].add(b,choir(m,d*L[2].b,'a',4,.1,.4),.5)
def M_rose(L,ch):
    for i,c in enumerate(ch):
        b=i*6; ar=[c[1],c[2],c[3],c[1]+12,c[3],c[2]]
        for k in range(12): L[0].add(b+k*.5,glass(ar[k%6]+12+(12 if k==6 else 0),1.7,.42,.35),1,.2+.05*k)
        L[0].add(b,harmonica(c[0]+12,5.6*L[0].b),.7,.5)
        for m in c[1:]: L[0].add(b,choir(m,5.6*L[0].b,'u',4,.8),.35)
        for k in range(6): L[1].add(b+k,pluck(c[[0,2,3,0,2,1][k]]+(0 if k%3 else -0),.6),.7,.4+.06*k); L[1].add(b+k+.5,tick(.3,6500),.6,.3)
        L[1].add(b,drum(60,.7),.45); L[1].add(b+3,drum(70,.6),.35)
        for m in c[1:]: L[2].add(b,choir(m+12,2.8*L[2].b,'a',4,.08,.3),.36); L[2].add(b+3,choir(m+12,2.7*L[2].b,'e',4,.08,.3),.34)
        for k in range(6): L[2].add(b+k,drum(64 if k%3==0 else 95,.45),.5 if k%3==0 else .28)
    for b,m,d in [(0,76,3),(3,81,2),(5,80,1),(6,78,4),(10,76,2),(12,73,3),(15,76,3),(18,74,3),(21,78,2),(23,76,1),(24,76,3),(27,81,2),(29,83,1),(30,85,4),(34,83,2),(36,81,3),(39,80,3),(42,81,6),(48,85,3),(51,83,3),(54,81,4),(58,80,2),(60,78,3),(63,81,3),(66,80,6),(72,76,2),(74,78,1),(75,80,3),(78,81,4),(82,83,2),(84,86,3),(87,85,3),(90,81,6)]: L[0].add(b,harmonica(m,d*L[0].b),.75,.6); L[2].add(b,choir(m,d*L[2].b,'a',4,.1,.4),.48)
def M_loft(L,ch):  # real change ringing: plain hunt on six bells
    row=[0,1,2,3,4,5]; sc=[88,86,83,81,79,76]; b=0
    for r in range(16):
        for k in range(6): L[0].add(b+k*.5,bell(sc[row[k]]-12,2.2),.42,.15+.12*k)
        j=r%2
        for a in range(j,5,2): row[a],row[a+1]=row[a+1],row[a]
        b+=3 if r%2==0 else 5
    for i,c in enumerate(ch):
        b=i*4
        for m in c[1:3]: L[0].add(b,choir(m,3.8*L[0].b,'u',4,.6),.5)
        for k in range(8): L[1].add(b+k*.5,pluck(c[[0,3,2,3,0,3,1,2][k]]+(12 if k%4 else 0),.4),.75,.35+.04*k); L[1].add(b+k*.5,tick(.5 if k%2 else .8,2400 if k%2 else 1700),.6,.6)
        L[1].add(b,drum(56,.6),.5); L[1].add(b+2.5,drum(56,.5),.35)
        for m in c[1:]: 
            for k in (0,1.5,3): L[2].add(b+k,choir(m+12 if m<64 else m,.9*L[2].b,'a',4,.05,.25),.42)
        for k in range(4): L[2].add(b+k,drum(58 if k%2==0 else 88,.45),.6); L[2].add(b+k+.5,tick(.6,7000),.5,.7)
    for b,m,d in [(0,71,3),(4,74,2),(6,76,2),(8,79,3),(12,78,4),(16,76,3),(20,79,2),(22,81,2),(24,83,6),(32,83,3),(36,81,2),(38,79,2),(40,78,3),(44,74,4),(48,76,3),(52,79,2),(54,78,2),(56,76,7)]: L[2].add(b,choir(m,d*L[2].b,'a',4,.08,.4),.5); L[0].add(b,harmonica(m,d*L[0].b),.42,.35)
def M_dome(L,ch):
    for i,c in enumerate(ch):
        b=i*4
        for m in c: L[0].add(b,choir(m,3.9*L[0].b,'o',5,.6),.5)
        L[0].add(b,harmonica(c[3]+12,3.8*L[0].b),.5); L[0].add(b+2,glass(c[2]+24,2.6,.5,.4),1,.7); L[0].add(b+3,glass(c[3]+24,2.6,.45,.4),1,.3)
        for k in range(16): L[1].add(b+k*.25,pluck(c[[0,2,3,2,1,2,3,2][k%8]]+(12 if k%8 else 0),.3),.55 if k%4==0 else .38,.25+.03*k)
        for k in (0,1.5,2,3.5): L[1].add(b+k,drum(52,.9),.55)
        for m in c[1:]: L[2].add(b,choir(m+12,1.9*L[2].b,'a',5,.07,.3),.42); L[2].add(b+2,choir(m+12,1.8*L[2].b,'a',5,.07,.3),.42)
        for k in range(8): L[2].add(b+k*.5,drum(54 if k%4==0 else 92,.5),.65 if k%4==0 else .3)
        L[2].add(b,bell(c[0]+12,3.5),.8)
    for b,m,d in [(0,75,2),(2,79,2),(4,80,3),(7,79,1),(8,77,2),(10,75,2),(12,74,4),(16,75,2),(18,82,2),(20,84,3),(23,82,1),(24,80,2),(26,79,2),(28,79,4),(32,87,3),(35,86,1),(36,84,3),(39,82,1),(40,80,2),(42,84,2),(44,83,4),(48,84,2),(50,82,2),(52,80,2),(54,79,2),(56,77,2),(58,74,2),(60,72,4)]: L[2].add(b,choir(m,d*L[2].b,'a',5,.08,.4),.55); L[0].add(b,harmonica(m-12,d*L[0].b),.5,.6)
def M_menu(L,ch):
    for i,c in enumerate(ch):
        b=i*4
        for m in c: L[0].add(b,choir(m,3.9*L[0].b,'u' if i%2 else 'o',5,.9,1.0),.48)
        for k,m in enumerate([c[1],c[3],c[2],c[3]+12]): L[0].add(b+k,glass(m+12,3.2,.6,.3),1,.3+.13*k)
    for b,m,d in [(0,79,3),(3,81,1),(4,83,4),(8,81,2),(10,78,2),(12,79,4),(16,76,3),(19,78,1),(20,79,2),(22,83,2),(24,81,3),(27,78,1),(28,79,4)]: L[0].add(b,harmonica(m,d*L[0].b),.8,.6)
D=dict(
 crypt=(66,48,[[38,57,62,65],[43,55,62,67],[45,57,60,64],[38,57,62,65],[41,57,60,65],[43,55,59,62],[46,58,62,65],[45,57,61,64]],M_crypt,ir(3.6,3200,1),.75),
 nave=(84,64,[[41,57,60,65],[43,59,62,67],[46,58,62,65],[41,57,60,65],[38,57,62,65],[43,58,62,67],[48,58,60,64],[41,57,60,65],[38,57,62,65],[43,58,62,67],[48,60,64,67],[41,57,60,65],[46,58,62,65],[43,58,62,67],[48,58,60,64],[41,57,60,65]],M_nave,ir(3.4,5500,2),.55),
 rose=(104,96,[[45,61,64,69],[42,61,66,69],[50,62,66,69],[40,59,64,68],[45,61,64,69],[49,61,64,68],[50,62,66,71],[40,59,64,68],[42,61,66,69],[47,59,62,66],[50,62,66,69],[40,59,64,68],[42,61,66,69],[50,62,66,71],[40,59,64,68],[45,61,64,69]],M_rose,ir(2.6,8000,3),.5),
 loft=(118,64,[[40,59,64,67],[40,59,64,67],[36,60,64,67],[43,59,62,67],[45,60,64,69],[45,60,64,69],[47,59,63,66],[47,59,63,66],[40,59,64,67],[38,57,62,66],[36,60,64,67],[38,57,62,66],[40,59,64,67],[43,59,62,67],[45,57,60,64],[47,59,63,66]],M_loft,ir(2.2,6000,4),.4),
 dome=(100,64,[[36,60,63,67],[36,60,63,67],[44,60,63,68],[43,59,62,67],[36,60,63,67],[46,58,62,65],[44,60,63,68],[43,59,62,67],[39,58,63,67],[46,58,62,65],[44,60,63,68],[43,59,62,67],[44,60,63,68],[41,60,65,68],[43,59,62,65],[36,60,63,67]],M_dome,ir(3.8,6500,5),.5),
 menu=(70,32,[[43,59,62,67],[40,59,64,67],[42,57,62,66],[43,59,62,67],[48,60,64,67],[45,57,60,64],[50,57,60,66],[43,59,62,67]],M_menu,ir(4,6000,6),.7))
info={}
def music():
    for n,(bpm,beats,ch,fn,rv,mix) in D.items():
        o=theme(n,bpm,beats,ch,fn,rv,mix)
        if n=='menu': info[n]=dict(len=save_loop('m_menu',o[0],.085),layers=1); continue
        for i,x in enumerate(o): L=save_loop(f'm_{n}{i}',x,(.075,.06,.085)[i])
        info[n]=dict(len=L,bar=60/bpm*(6 if n in('crypt','rose') else 4),layers=3)
        # victory and glory in the place's own key
        c=ch[0]; maj=[c[0]+12,c[0]+16,c[0]+19,c[0]+24]; v=Loop(100,20)
        for k,m in enumerate([maj[0]+24,maj[1]+24,maj[2]+24,maj[3]+24]): v.add(k*.5,glass(m,3,.8,.6),1,.2+.2*k); v.add(k*.5,pluck(m-12,.8),.7)
        for m in maj+[c[0]+28,c[0]+31]: v.add(2,choir(m+12,6*v.b,'a',6,.12,1.6),.5)
        v.add(2,bell(maj[0]+12,6),1.2); v.add(2,drum(50,1.4),1); v.add(0,drum(60,.8),.5)
        y=v.out(rv,.5); y=soft(y/np.abs(y).max()*1.1)*.8; y[:,-SR//4:]*=np.linspace(1,0,SR//4); enc(f'v_{n}',y,'128k')
        g=Loop(60,7)
        for m in [c[1]+12,c[2]+12,c[3]+12,c[1]+24,c[3]+24]: g.add(.05,choir(m,3.4,'a',6,.9,1.6),.5)
        for k in range(14): g.add(.1+k*.13,glass([c[1],c[2],c[3]][k%3]+24+12*(k//6),1.8,.35,.4),1,rng.random())
        y=g.out(rv,.7); y=soft(y/np.abs(y).max()*1.1)*.7; y[:,-SR:]*=np.linspace(1,0,SR); enc(f'g_{n}',y,'128k')
        print(n,round(L,2))
    json.dump(info,open('src/data/music.json','w'))
# ---------------- sounds ----------------
S={}
def put(n,y,pk=.8,room=.12,rd=.9,dark=6000):
    y=np.asarray(y,float)
    if room: r=ir(rd,dark,9)[0]; w=fftconvolve(y,r)*room; w[:len(y)]+=y; y=w
    y=y/np.abs(y).max()*pk; k=min(len(y),int(.03*SR)); y[-k:]*=np.linspace(1,0,k)
    e=np.where(np.abs(y)>.0015)[0]; y=y[:e[-1]+1] if len(e) else y; S[n]=y
    w=wave.open(f'{OUT}/{n}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype('<i2').tobytes()); w.close()
def ov(d,*parts):
    y=np.zeros(int(d*SR))
    for t,x,g in parts: i=int(t*SR); x=x[:max(0,len(y)-i)]; y[i:i+len(x)]+=x*g
    return y
def noise(d): return rng.normal(0,1,int(d*SR))
def modal(fs,d,dec,g=None): t=T(d); return sum((g[i] if g else 1/(i+1))*np.sin(TAU*f*t+rng.random()*6)*np.exp(-t*(dec*(1+i*.5))) for i,f in enumerate(fs))
def shatter(d,n,lo,hi,body=0):
    y=np.zeros(int(d*SR)); t=T(d)
    y+=hp(noise(d),2500)*np.exp(-t*38)*.7
    for _ in range(n):
        s=rng.exponential(.09); f=np.exp(rng.uniform(np.log(lo),np.log(hi))); dd=rng.uniform(.05,.3); x=modal([f,f*2.76,f*5.2],dd,9/dd*.6,[1,.5,.3])*rng.uniform(.1,.6)*np.exp(-s*5); i=int(s*SR)
        if i<len(y): x=x[:len(y)-i]; y[i:i+len(x)]+=x
    if body: y[:int(.2*SR)]+=np.sin(TAU*body*T(.2))*np.exp(-T(.2)*30)*.8
    return y
def squeak(f0,f1,d,g=1,v='e'):
    t=T(d); f=f0+(f1-f0)*np.sin(np.pi*np.clip(t/d,0,1)**.7); c=np.cumsum(f)/SR; y=np.interp((c%1)*2048,np.arange(2049),table(f0,v)); return y*env(len(t),.012,d*.5)*g*.3
def sfx():
    for i in range(4):
        put(f'glass{i}',shatter(.7,26,2200,9500,300+40*i),.75,.2)
        put(f'lead{i}',ov(.3,(0,shatter(.3,5,2500,7000),.6),(0,modal([420+30*i,980,1650],.25,26),.8)),.55,.12)
        put(f'iron{i}',modal([610+35*i,1430+20*i,2510,3890],.7,9,[1,.7,.5,.3])+ov(.7,(0,noise(.01),.8)),.55,.18)
        put(f'stone{i}',ov(.25,(0,modal([190+14*i,410,760],.2,38),1),(0,bp(noise(.05),900,3500)*np.exp(-T(.05)*90),.5)),.5,.25,1.4,3500)
        put(f'wood{i}',ov(.35,(0,modal([235+10*i,480+8*i,905,1380],.3,24,[1,.6,.4,.2]),1),(0,modal([1900+40*i,3100],.12,40),.25),(0,lp(noise(.02),2500),.4)),.75,.14)
        put(f'regrow{i}',ov(1.1,(0,harmonica(79+[0,3,7,10][i],.6)*np.linspace(0,1,int(1.4*SR)),1),(.55,glass(91+[0,3,7,10][i],.5,.5,.8),1)),.35,.3)
    for i in range(3):
        put(f'rail{i}',modal([880+60*i,2350,4100],.35,16,[.8,.6,.4]),.35,.2)
        put(f'bell{i}',bell([76,79,83][i],2.6),.6,.25,1.6); 
        put(f'guard{i}',ov(.4,(0,squeak([520,610,740][i],[900,1040,1300][i],.24),1),(0,lp(noise(.09),500)*np.exp(-T(.09)*40),1.2)),.6,.1)
    put('great',bell(52,5.5),.8,.4,2.6)
    for i,m in enumerate((65,67,69,72,77)): put(f'pipe{i}',organ(m,.7,1,.8),.5,.35,2)
    put('heart',ov(1.6,(0,glass(81,1.5,1,.7),1),(.08,glass(85,1.4,1,.7),.8),(.16,glass(88,1.3,1,.7),.7)),.6,.3)
    t=T(1.15); put('ramp',(bp(noise(1.15),180,900)*(.5+.5*np.sin(TAU*(14+10*t)*t))*.9+np.sin(TAU*np.cumsum(260+420*t)/SR)*.12)*env(len(t),.08,.25),.5,.25)
    put('rampout',ov(.5,(0,modal([720,1650,2900],.4,14),1),(0,noise(.01),.5)),.5,.3)
    put('font',ov(1.6,(0,glass(69,1.6,1,.5),1),(.12,glass(76,1.4,1,.4),.7),(0,np.sin(TAU*np.cumsum(500+900*np.exp(-T(.18)*22))/SR)*np.exp(-T(.18)*20),.5)),.6,.35,2)
    put('eject',ov(.4,(0,np.sin(TAU*np.cumsum(180+900*T(.3)**.7)/SR)*env(int(.3*SR),.01,.15),1),(0,modal([500,1200],.2,25),.6)),.5,.2)
    put('nap',ov(1,(0,squeak(620,380,.7,1,'o'),1),(.65,squeak(330,250,.3,1,'u'),.5)),.5,.12)
    put('wake',ov(.6,(0,squeak(420,820,.25),1),(.25,squeak(500,1000,.2),.8)),.5,.1)
    put('heavy',ov(1.6,(0,drum(48,1.2),1.2),(0,modal([310,790,1480,2350],1.4,5,[.8,.6,.4,.3]),.5),(0,hp(noise(.05),3000)*np.exp(-T(.05)*80),.4)),.9,.3,1.8)
    put('swing',bp(noise(.22),500,2400)*np.sin(np.pi*T(.22)/.22)**2,.3,.05)
    put('launch',ov(.6,(0,modal([240,520,980],.3,22),1),(0,modal([1320,3300],.5,8),.35),(0,bp(noise(.25),700,3000)*np.exp(-T(.25)*14),.4)),.65,.18)
    put('catch',ov(.3,(0,lp(noise(.08),700)*np.exp(-T(.08)*50),1.5),(0,modal([300,610],.15,35),.5)),.5,.1)
    put('token',ov(.5,(0,glass(84,.5,1,.3),.7),(.05,glass(91,.45,1,.3),.6)),.35,.2)
    for n,ms in dict(wide=(72,76,79,84),twin=(76,83,88),honey=(67,71,74),heavyup=(48,55,60,67),slow=(84,79,74,67),net=(74,77,81),button=(79,84,88,91)).items(): put('t_'+n,ov(.9+.07*len(ms),*[(k*.07,pluck(m,.7)+glass(m+12,.7,.8,.4),1) for k,m in enumerate(ms)]),.55,.2)
    put('key',ov(2.2,(0,shatter(1.4,60,1200,8000,140),1),(0,drum(45,1.3),1.4),(.05,bell(64,2),.8),(.12,bell(71,2),.6)),.9,.3,2)
    put('chime',ov(1.8,(0,shatter(.8,30,2000,9000),.7),*[(k*.045,glass(m,1.5,1,.7),.7) for k,m in enumerate((84,88,91,96,100))]),.75,.3,1.6)
    put('prism',ov(1.5,(0,shatter(.5,16,3000,9000),.5),*[(k*.06,ov(1.4,(0,harmonica(m,.5),1),(0,glass(m+12,1.1,1,.5),1)),.8) for k,m in enumerate((79,83,86,90))]),.65,.3,1.6)
    put('ember',bp(noise(.9),2500,9000)*np.exp(-T(.9)*4)*(.6+.4*np.sign(np.sin(np.cumsum(rng.random(int(.9*SR))*.02)))),.35,.1)
    put('singe',ov(.8,(0,bp(noise(.7),1500,8000)*np.exp(-T(.7)*6),1),(0,squeak(700,1100,.25),.9),(0,drum(70,.3),.6)),.6,.1)
    put('emberout',bp(noise(.35),3000,9000)*np.exp(-T(.35)*13),.2,.1)
    t=T(3.2); y=lp(noise(3.2),900,1)*np.exp(-t*1.3)*(.4+np.abs(lp(noise(3.2),9,1))*28); y[:int(.25*SR)]+=hp(noise(.25),1500)*np.exp(-T(.25)*16)*1.4; put('lightning',y,.9,.3,2.4,2500)
    put('warn',ov(1.1,(0,harmonica(70,.35),1),(.35,harmonica(76,.4),1)),.45,.25); put('warnstone',lp(bp(noise(1.1),300,2200)*(np.abs(lp(noise(1.1),14,1))*30),2500)*env(int(1.1*SR),.3,.3),.35,.2)
    t=T(2.8); put('wind',bp(noise(2.8),250,1100,1)*np.sin(np.pi*t/2.8)**1.3*(1+.4*np.sin(TAU*1.3*t)),.45,.1)
    put('drain',ov(1,(0,np.sin(TAU*np.cumsum(520*np.exp(-T(.6)*2.4))/SR)*env(int(.6*SR),.02,.3),.5),(.1,squeak(560,430,.4,1,'o'),1)),.5,.25)
    put('saved',ov(.9,(0,squeak(520,900,.18),.6),(.1,pluck(72,.5),1),(.18,pluck(79,.5),1),(.26,pluck(84,.6),1)),.55,.2)
    put('netbounce',ov(.7,(0,modal([150,310,470],.5,12),1),(.0,pluck(67,.6),.7)),.55,.2)
    put('lost',ov(2,(0,choir(62,1,'o',4,.05,.5).sum(0),1),(.45,choir(58,1.1,'o',4,.05,.6).sum(0),1)),.5,.35,1.8)
    put('extra',ov(2,*[(k*.09,bell(m,1.6),1) for k,m in enumerate((72,76,79,84,88))]),.65,.3)
    put('goal',ov(2,(0,bell(72,1.8),.8),(.1,bell(79,1.8),.9),(0,choir(72,.8,'a',4,.05,.6).sum(0),.6),(0,choir(79,.8,'a',4,.05,.6).sum(0),.6)),.7,.3,1.8)
    put('hidden',ov(2.6,*[(k*.11,glass(m,2,1,.6),.9) for k,m in enumerate((74,78,81,86,90,93))],(.3,choir(74,1.4,'a',5,.2,.8).sum(0),.7),(.3,choir(81,1.4,'a',5,.2,.8).sum(0),.7)),.75,.35,2)
    put('day',ov(4,(0,drum(42,2),1.6),(0,bell(60,4),1.2),(0,bell(67,4),.8),*[(.05,choir(m,2.4,'a',6,.1,1.2).sum(0),.55) for m in (60,64,67,72,76,79)],*[(.1+k*.06,glass(84+[0,4,7,12,16,19,24][k%7],1.5,1,.6),.4) for k in range(20)]),.95,.35,2.6)
    put('lastlight',ov(2.4,(0,harmonica(76,1.4),1),(.2,harmonica(83,1.4),.8),(.4,glass(95,1.8,1,.4),.7)),.45,.4,2.2)
    put('tilt',ov(1.2,(0,drum(40,.9),1.3),(0,modal([140,220,333],1,5),.8)),.7,.2); put('nudge',ov(.3,(0,drum(70,.25),1),(0,modal([260,600],.2,28),.5)),.5,.1)
    put('knock',ov(.5,(0,modal([150,330,520],.35,17),1),(0,lp(noise(.05),1500)*np.exp(-T(.05)*70),.8)),.75,.4,1.8,2500)
    put('sweep',glass(96,.9,1,.5),.3,.3); 
    for i,m in enumerate((67,71,74,79)): put(f'tone{i}',choir(m,.35,'a',4,.03,.4).sum(0),.55,.3)
    put('chord',sum(choir(m,1.4,'a',5,.05,1).sum(0) for m in (67,71,74,79)),.7,.4,2)
    put('ui_move',ov(.12,(0,glass(88,.12,1,.4),1)),.22,.1); put('ui_ok',ov(.6,(0,glass(79,.5,1,.5),1),(.06,glass(86,.5,1,.5),1)),.4,.2); put('ui_back',ov(.5,(0,glass(82,.4,1,.4),1),(.06,glass(75,.4,1,.4),1)),.35,.2); put('ui_slide',glass(91,.1,1,.6),.2,0); put('ui_no',modal([190,240],.18,18),.35,.05); put('count',pluck(84,.12)+tick(.4,4000)[:int(.12*SR)] if False else pluck(84,.12),.25,.05); put('pause',ov(.6,(0,glass(74,.5,1,.3),1)),.35,.2); put('star',ov(1.2,(0,glass(84,1.1,1,.7),1),(.05,glass(91,1.1,1,.7),.8),(.0,bell(84,1),.4)),.55,.3)
    def crowd(ms,v,d,bend,n=9): 
        y=np.zeros(int((d+1)*SR))
        for _ in range(n): x=squeak(mtof(rng.choice(ms)+rng.uniform(-.6,.6)),mtof(rng.choice(ms)+bend),d*rng.uniform(.7,1.1),1,v); i=int(rng.uniform(0,.12)*SR); y[i:i+len(x)]+=x[:len(y)-i]
        return y
    put('crowd_ooh',crowd((64,67,71),'u',.9,5),.5,.4,1.8); put('crowd_yay',crowd((67,71,74,79),'e',.8,7,14),.6,.4,1.8); put('crowd_aww',crowd((67,64,62),'o',1.0,-5),.5,.4,1.8)
    for n,b,v,sp in (('wren',76,'e',.09),('bell',53,'o',.15),('sable',65,'a',.10),('grum',60,'u',.12),('mouse',84,'e',.07)):
        for i in range(5): put(f'v_{n}{i}',squeak(mtof(b+[0,2,-2,4,1][i]),mtof(b+[3,5,1,2,-3][i]),sp,1,v),.45,.05)
    put('steps',lp(noise(.05),600)*np.exp(-T(.05)*70),.25,0)
def amb():
    n=int(14*SR); t=np.arange(n)/SR
    def cyc(lo,hi,seed): r=np.random.default_rng(seed); X=np.fft.rfft(r.normal(0,1,n)); f=np.fft.rfftfreq(n,1/SR); X*=1/(1+(f/hi)**4)**.5*(f/lo)**2/(1+(f/lo)**2); return np.fft.irfft(X,n)
    def lfo(k,ph): return .5+.5*np.sin(TAU*k*t/14+ph)
    A={}
    x=np.array([cyc(60,260,1),cyc(60,260,2)])*.5
    for k in range(13): p=int(rng.random()*n); y=np.sin(TAU*np.cumsum(900+rng.random()*900+1400*np.exp(-T(.12)*40))/SR)*np.exp(-T(.12)*32); w=fftconvolve(y,ir(2,3000,3)[0])*1.2; w[:len(y)]+=y; idx=(p+np.arange(len(w)))%n; pan=rng.random(); x[0][idx]+=w*.35*(1-pan); x[1][idx]+=w*.35*pan
    A['crypt']=x
    x=np.array([cyc(150,700,3)*lfo(2,0),cyc(150,700,4)*lfo(2,1)])*.35
    for k in range(9):
        p=int(rng.random()*n); f=2600+rng.random()*1500
        for j in range(4): y=np.sin(TAU*np.cumsum(f+600*np.sin(TAU*9*T(.09)+j))/SR)*env(int(.09*SR),.01,.05)*.06; idx=(p+int(j*.13*SR)+np.arange(len(y)))%n; x[k%2][idx]+=y
    A['nave']=x
    A['rose']=np.array([cyc(200,900,5)*(.4+lfo(1,0)),cyc(200,900,6)*(.4+lfo(1,2))])*.4
    A['loft']=np.array([cyc(250,1400,7)*(.3+lfo(3,0)),cyc(250,1400,8)*(.3+lfo(2,2))])*.4
    A['dome']=np.array([cyc(500,6000,9)*.35+cyc(40,160,10)*.9*lfo(1,0),cyc(500,6000,11)*.35+cyc(40,160,12)*.9*lfo(1,1)])*.5
    for k,x in A.items(): save_loop('a_'+k,x,.05)
if __name__=='__main__':
    w=sys.argv[1:] or ['music','sfx','amb']
    for k in w: globals()[k]()
    if 'sfx' in w: json.dump(sorted(S),open('src/data/sfx.json','w')); print(len(S),'sounds')
