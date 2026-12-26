# Four Islands Flying Club. Produced by Jack Orville Rose Jr. Breezy fusion, engines, wind and paper, all made from maths.
import numpy as np, subprocess, json, os, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt
SR=44100; out='public/audio'; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(21); T2=2*np.pi
def filt(x,k,f,o=2): return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
tt=lambda n:np.arange(n)/SR
hz=lambda m:440*2**((m-69)/12)
def rel(x,r): n=min(len(x),int(r*SR)); x=x.copy(); x[-n:]*=np.linspace(1,0,n)**1.5; return x
def ep(m,d,v=1): n=int(d*SR); t=tt(n); f=hz(m); mod=np.sin(T2*f*14*t)*np.exp(-t*24)*.32*v+np.sin(T2*f*t)*np.exp(-t*2.4)*1.15*v; x=np.sin(T2*f*t+mod)*np.exp(-t*1.25)+.22*np.sin(T2*f*2.003*t)*np.exp(-t*3); return rel(x*(1+.16*np.sin(T2*4.6*t))*np.minimum(1,t*300),.06)
def vibe(m,d=2.): n=int(d*SR); t=tt(n); f=hz(m); return rel((np.sin(T2*f*t)*np.exp(-t*1.9)+.3*np.sin(T2*f*4*t)*np.exp(-t*7)+.06*np.sin(T2*f*10*t)*np.exp(-t*24))*(1+.28*np.sin(T2*5.4*t)),.1)
def flute(m,d): n=int(d*SR); t=tt(n); f=hz(m)*(1+.0045*np.sin(T2*5.2*t)*np.clip((t-.16)*5,0,1)); p=T2*np.cumsum(f)/SR; e=np.minimum(1,t/.05)*np.clip((d-t)/.09,0,1); b=filt(rng.standard_normal(n),'band',[hz(m)*.9,min(hz(m)*3,12000)])*.12; return (np.sin(p)+.26*np.sin(2*p)+.09*np.sin(3*p)+b)*e*(.85+.15*np.sin(T2*5.2*t))
def bass(m,d,v=1): n=int(d*SR); t=tt(n); f=hz(m); x=sum(np.sin(T2*f*h*t)/h*np.exp(-t*(1.6+h*1.4)) for h in range(1,11)); x+=filt(rng.standard_normal(n),'band',[900,3800])*np.exp(-t*170)*.35*v; return rel(np.tanh(x*1.2)*np.minimum(1,t*400),.03)
def gtr(m,d=.35): n=int(d*SR); N=int(SR/hz(m)); b=rng.uniform(-1,1,N); y=np.zeros(n); 
def pluck(m,d=.5): # soft muted guitar
    n=int(d*SR); t=tt(n); f=hz(m); return rel(sum(np.sin(T2*f*h*(1+.0004*h*h)*t+h)*np.exp(-t*(5+h*2.6))/h**1.1 for h in range(1,13)),.02)*np.minimum(1,t*500)
def kick(): t=tt(int(.3*SR)); return np.sin(T2*(48*t+80*(1-np.exp(-t*40))/40))*np.exp(-t*12)+filt(rng.standard_normal(len(t)),'high',2500)*np.exp(-t*300)*.12
def snr(v=1): t=tt(int(.24*SR)); return (filt(rng.standard_normal(len(t)),'band',[900,8500])*np.exp(-t*19)*.7+np.sin(T2*196*t)*np.exp(-t*28)*.6)*v
def rim(): t=tt(int(.07*SR)); return np.sin(T2*1720*t)*np.exp(-t*90)+filt(rng.standard_normal(len(t)),'band',[1500,6000])*np.exp(-t*130)*.6
def hat(d): t=tt(int(d*5*SR)); return filt(rng.standard_normal(len(t)),'high',7500)*np.exp(-t/d)*.5
def shk(): t=tt(int(.09*SR)); return filt(rng.standard_normal(len(t)),'band',[4500,11000])*np.sin(np.pi*t/.09)**2*.5
def conga(f): t=tt(int(.3*SR)); return np.sin(T2*(f*t+f*.3*(1-np.exp(-t*50))/50))*np.exp(-t*15)+filt(rng.standard_normal(len(t)),'band',[600,3000])*np.exp(-t*110)*.25
def pad(ms,d): n=int(d*SR); t=tt(n); x=0
    
def strings(m,d): n=int(d*SR*1.1); t=tt(n); x=sum(sum(np.sin(T2*hz(m)*(1+q)*h*t+rng.random()*6)/h for h in range(1,9)) for q in(-.004,0,.0045))/3; return filt(x,'low',1500)*np.minimum(1,t/.5)*np.clip((n/SR-t)/.5,0,1)
def ir(sec,lo,hi): n=int(sec*SR); x=rng.standard_normal((2,n))*np.exp(-tt(n)*6.9/sec); return np.stack([filt(c,'band',[lo,hi]) for c in x])/np.sqrt(n)*3
class Loop:
    def __init__(s,bpm,bars,sw=.0): s.b=60/bpm; s.sw=sw; s.n=int(round(s.b*4*bars*SR)); s.d=np.zeros((2,s.n)); s.w=np.zeros((2,s.n))
    def put(s,x,beat,g=1,pan=0,w=.25,hum=.006):
        q=beat*4; o=(int(round(q))%2)*s.sw/4 if abs(q-round(q))<1e-6 else 0; i=int(round(((beat+o)*s.b+rng.normal(0,hum))*SR))%s.n; x=x[:s.n]; ix=(np.arange(len(x))+i)%s.n
        for c,k in((0,np.cos((pan+1)*np.pi/4)),(1,np.sin((pan+1)*np.pi/4))): np.add.at(s.d[c],ix,x*k*g) if len(x)>s.n else s.d[c].__setitem__(ix,s.d[c][ix]+x*k*g); s.w[c][ix]+=x*k*g*w
    def out(s,I): F=np.fft.rfft(s.w,s.n); K=np.fft.rfft(np.pad(I[:,:s.n],((0,0),(0,max(0,s.n-I.shape[1])))),s.n); return s.d+np.fft.irfft(F*K,s.n)
M=pyln.Meter(SR); meta={}
def save(n,x,l):
    x=x*10**((l-M.integrated_loudness(x.T))/20); x=np.tanh(x/.95)*.88 if np.abs(x).max()>.88 else x; L=x.shape[1]; p=int(.5*SR); x=np.concatenate([x[:,-p:],x,x[:,:p]],1); sf.write(f'/tmp/f_{n}.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/f_{n}.wav','-c:a','libmp3lame','-b:a','112k',f'{out}/{n}.mp3'],check=True); meta[n]=round(L/SR,5); print(n,flush=True)
# chords: root offset and voicing
Q={'maj9':[4,7,11,14],'m9':[3,7,10,14],'13':[4,10,14,21],'sus':[5,7,10,14],'6':[4,7,9,14],'m11':[3,7,10,17],'lyd':[4,6,11,14]}
Z={ # bpm, key, swing, chords (4 bars each cycle, two halves), lead notes as (beat, note, length)
 'ferry':(104,53,.34,[(0,'maj9'),(9,'m9'),(5,'maj9'),(7,'13'),(4,'m9'),(9,'m9'),(2,'m9'),(7,'sus')],[(0,12,1),(1.5,14,.5),(2,16,1.4),(4,19,1),(5.5,16,.5),(6,14,1.8),(9,12,.5),(9.5,14,.5),(10,16,.75),(11,19,2),(16,21,1),(17.5,19,.5),(18,16,1.5),(20.5,14,.5),(21,12,.8),(22,9,2),(25,11,.5),(26,14,1),(27.5,12,2.4)]),
 'mill':(88,50,.5,[(0,'6'),(5,'maj9'),(0,'6'),(7,'13'),(9,'m9'),(5,'maj9'),(2,'m9'),(7,'sus')],[(0,7,.7),(.75,9,.7),(1.5,12,1.4),(3.5,9,.5),(4,16,1.4),(6,14,1.6),(8.5,12,.5),(9,9,.9),(10,7,1.8),(13,4,.5),(13.5,7,.5),(14,9,1.6),(16,12,.7),(17,16,.7),(18,19,1.8),(21,16,.6),(22,14,1.8),(26,12,.8),(27,14,2.6)]),
 'cont':(98,45,.2,[(0,'m9'),(5,'13'),(0,'m9'),(8,'maj9'),(3,'maj9'),(10,'13'),(5,'m9'),(7,'sus')],[(1,15,.5),(1.5,19,1.2),(3.5,17,.5),(4,15,1.6),(7,14,.5),(8,12,2),(11,10,.5),(12,15,.8),(13,19,2.4),(17,22,.7),(18,19,1.3),(20,17,1),(21.5,15,.5),(22,14,2),(25,12,.5),(26,14,.8),(27,19,2.6)]),
 'ice':(80,52,.14,[(0,'lyd'),(2,'maj9'),(0,'lyd'),(-3,'m9'),(4,'m9'),(-3,'m9'),(5,'maj9'),(7,'sus')],[(0,23,2),(2.5,18,1.2),(4,19,2.6),(8,16,1.6),(10,14,2),(13,18,2.6),(16,23,1.4),(18,26,2),(21,21,1.4),(23,19,3),(27,18,1),(28,16,3)]),
 'rim':(84,55,.3,[(0,'maj9'),(4,'m9'),(5,'maj9'),(7,'13'),(9,'m9'),(4,'m9'),(5,'maj9'),(7,'sus')],[(0,16,1.4),(2,19,.8),(3,23,2.6),(6,21,1.6),(8.5,19,.5),(9,16,1.6),(11,14,.8),(12,12,2.6),(16,24,1.4),(18,23,.8),(19,19,2.4),(22,21,1.8),(24.5,16,.5),(25,19,.8),(26,21,.8),(27,23,1),(28,24,3)])}
def theme(z,o=None):
    bpm,key,sw,ch,ld=Z[z]; bars=16; I=ir({'ice':4.2,'rim':3.6}.get(z,2.2),180,7000)
    A=Loop(bpm,bars,sw)
    for k in range(16):
        r,q=ch[k%8]; b=k*4; v=[key+r+n for n in Q[q]]; v=[m-12 if m>key+20 else m for m in v]
        for i,m in enumerate(v): A.put(ep(m,A.b*2.4,.8),b,.20,(i-1.5)*.22,.35); A.put(ep(m,A.b*.8,1),b+2.5,.15,(i-1.5)*.22,.3); (k%2) and A.put(ep(m+12,A.b*.4,1),b+3.5,.07,.3,.4)
        root=key+r-24; root+=12 if root<28 else 0; A.put(bass(root,A.b*1.4),b,.34,0,.04); A.put(bass(root+7 if q!='lyd' else root+12,A.b*.45),b+1.75,.22,0,.04); A.put(bass(root,A.b*.9),b+2.5,.30,0,.04); A.put(bass(root+(10 if q in('m9','13','sus','m11') else 11),A.b*.3),b+3.5,.2,0,.04)
        for s in range(8): A.put(shk(),b+s/2,.10 if s%2 else .05,.45,.1)
        for s in (0,2.5): A.put(kick()*.6,b+s,.26,0,.03)
        for s in (1,3): A.put(rim(),b+s,.10,-.25,.35)
    save(z+'_1',A.out(I),-20)
    B=Loop(bpm,bars,sw)
    for h in (0,32):
        for (bt,n,d) in ld: B.put(flute(key+12+n if z!='cont' else key+12+n,d*B.b) if h==0 or z in('mill','ice') else vibe(key+12+n,max(1.2,d*B.b*1.4)),h+bt,.21 if h==0 else .24,-.15 if h==0 else .25,.5)
    for k in range(16):
        r,q=ch[k%8]; b=k*4; v=[key+r+n for n in Q[q]]
        for s,i in zip((.5,1.25,1.5,2.75,3.25),(0,2,1,3,2)): B.put(pluck(v[i]+(0 if v[i]<key+14 else -12)+12,.4),b+s,.10,.55,.25)
        for s in (.75,1.5,2.25,3.5,3.75): B.put(conga([210,280][int(s*4)%2]),b+s,.12,-.5,.2)
    save(z+'_2',B.out(I),-20)
    C=Loop(bpm,bars,sw)
    for k in range(16):
        r,q=ch[k%8]; b=k*4; v=[key+r+n for n in Q[q]]
        for m in v[:3]: C.put(strings(m+12,C.b*4),b,.06,rng.uniform(-.6,.6),.5)
        for s in range(16): C.put(hat(.018 if s%4!=2 else .06),b+s/4,.13 if s%4==0 else .08,.3,.05)
        for s in (0,.75,2,2.75): C.put(kick(),b+s,.42,0,.03)
        for s in (1,3): C.put(snr(),b+s,.30,.05,.25)
        if k%4==3: [C.put(snr(.5+.1*i),b+3+i/4,.2,-.2+i*.15,.2) for i in range(1,4)]
        for s in range(8): C.put(bass(key+r-12+(12 if s%4==3 else 0),C.b*.3),b+s/2,.13,0,.04)
    save(z+'_3',C.out(I),-19)
for z in Z: theme(z)
def small(n,bpm,key,ch,ld,l,drum):
    I=ir(3,160,7000); A=Loop(bpm,16,.3)
    for k in range(16):
        r,q=ch[k%len(ch)]; b=k*4; v=[key+r+m for m in Q[q]]
        for i,m in enumerate(v): A.put(ep(m,A.b*3.2,.6),b+i*.06,.21,(i-1.5)*.25,.45); A.put(vibe(m+12,2),b+2+i*.5,.07,.4-i*.2,.6)
        root=key+r-24; root+=12 if root<28 else 0; A.put(bass(root,A.b*2),b,.3,0,.05); A.put(bass(root+7,A.b*1),b+2.5,.2,0,.05)
        if drum:
            for s in (0,2.5): A.put(kick(),b+s,.36)
            for s in (1,3): A.put(snr(.7),b+s,.22,0,.25)
            for s in range(8): A.put(hat(.03),b+s/2,.10,.3)
        else:
            for s in range(8): A.put(shk(),b+s/2,.06,.4)
    for h in range(0,64,32):
        for (bt,nn,d) in ld: A.put(flute(key+12+nn,d*A.b) if h==0 else vibe(key+12+nn,1.8),h+bt,.2,0,.5)
    save(n,A.out(I),l)
small('menu',76,53,[(0,'maj9'),(5,'lyd'),(2,'m9'),(7,'sus')],[(0,16,2),(2.5,19,1.4),(5,21,2.5),(9,19,1),(10.5,16,2.6),(16,14,1.6),(18,17,1.6),(20,21,2.8),(25,19,.8),(26,16,.8),(27,14,3)],-20,0)
small('victory',108,55,[(0,'maj9'),(5,'maj9'),(9,'m9'),(7,'13')],[(0,12,.5),(.5,14,.5),(1,16,.5),(1.5,19,1.4),(4,21,.5),(4.5,19,.5),(5,16,2),(8,17,.5),(8.5,19,.5),(9,21,.5),(9.5,24,2),(12,23,1),(13,21,1),(14,19,2),(16,24,3),(20,21,1),(21,19,2),(24,21,.7),(25,23,.7),(26,26,1),(27.5,24,4)],-17,1)
A=Loop(116,16,.1); I=ir(2.4,150,6000) # trouble: something has failed
for k in range(16):
    r=[0,0,1,-2][k//4]; b=k*4
    for s in range(16): A.put(bass(33+r+[0,0,12,0,0,10,0,7][s%8],A.b*.24),b+s/4,.17,0,.03); A.put(hat(.02),b+s/4,.09,.3)
    for s in (0,1.5,2,3.5): A.put(kick(),b+s,.42)
    for s in (1,3): A.put(snr(),b+s,.28,0,.3)
    for m in ([0,3,7,13] if k%2 else [0,3,7,10]): A.put(ep(57+r+m,A.b*.5,1.4),b+.75,.13,.2,.4); A.put(ep(57+r+m,A.b*.5,1.4),b+2.75,.12,-.2,.4); A.put(strings(57+r+m,A.b*4),b,.05,0,.5)
save('danger',A.out(I),-18)
# ---- effects
S=[]; idx={}
def add(n,fn,v=4,g=1.):
    for q in range(v): x=np.asarray(fn(1+(q-1.5)*.04 if v>1 else 1.,q),float); x=x/(np.abs(x).max()+1e-9)*.85*g; k=int(.004*SR); x[-k:]*=np.linspace(1,0,k); S.append((n,x))
t=lambda d:tt(int(d*SR)); nz=lambda d,lo,hi:filt(rng.standard_normal(int(d*SR)),'band',[lo,hi]); ex=np.exp
def loopn(n,x): return x[:n]*np.linspace(0,1,n)**.5+x[n:2*n]*np.linspace(1,0,n)**.5
def engine(f0,cyl,rough,lo,hi,d=3.): # firing pulses at a steady rate, looped on a whole number of turns
    cyc=round(f0*d); n=int(d*SR); ph=np.arange(n)/n*cyc; x=np.zeros(n); 
    for c in range(cyl): p=(ph+c/cyl+[0,.012,-.009,.006,-.01,.008,.0][c%7])%1; x+=np.exp(-p*13)*np.sin(p*T2*(5.5+c*.23))*(1-.12*(c%3))
    h=loopn(n,filt(rng.standard_normal(2*n),'band',[300,3500]))*(.5+.5*np.abs(np.sin(np.pi*ph*cyl/2)))*rough; prop=np.sin(T2*ph*2)*.5+np.sin(T2*ph*4)*.25; y=np.tile(x+h+prop*.6,3); y=filt(filt(y,'low',hi),'high',lo); return y[n:2*n]
n3=int(3*SR); add('eng_dab',lambda p,v:engine(38,4,.05,40,1500),1,.8); add('eng_puddle',lambda p,v:engine(34,9,.07,34,1300),1,.85); add('eng_marma',lambda p,v:engine(40,7,.09,40,2200),1,.85); add('eng_teacup',lambda p,v:engine(62,2,.08,60,3000),1,.7)
add('eng_kettle',lambda p,v:np.tanh(loopn(n3,filt(rng.standard_normal(2*n3),'band',[70,900]))*3)+loopn(n3,filt(rng.standard_normal(2*n3),'band',[1500,6000]))*.35+np.sin(T2*440*tt(n3))*.03,1,.8)
add('wind',lambda p,v:loopn(n3,filt(rng.standard_normal(2*n3),'band',[180,1500]))+loopn(n3,filt(rng.standard_normal(2*n3),'band',[2000,7000]))*.12,1,.8)
add('rotor',lambda p,v:(lambda q:np.tile(q,1))(loopn(n3,filt(rng.standard_normal(2*n3),'band',[60,700]))*np.maximum(0,np.sin(T2*6*tt(n3)))**3),1,.8)
add('rain',lambda p,v:loopn(n3,filt(rng.standard_normal(2*n3),'band',[900,9000])*(1+.6*(rng.random(2*n3)>.997))),1,.6); add('sea',lambda p,v:loopn(n3,filt(rng.standard_normal(2*n3),'band',[120,1400]))*(1+.5*np.sin(T2*tt(n3)/3)),1,.6)
add('stall',lambda p,v:np.tanh(np.sin(T2*620*t(.5))*2+np.sin(T2*934*t(.5)))*np.minimum(1,t(.5)*60),1,.42)
add('gate',lambda p,v:sum(np.sin(T2*f*p*np.maximum(0,t(1)-d))*ex(-np.maximum(0,t(1)-d)*5.5)*(t(1)>=d) for f,d in((659,0),(988,.07),(1319,.14))),4,.5); add('miss',lambda p,v:np.sin(T2*np.cumsum(420-260*t(.4))/SR)*ex(-t(.4)*7),1,.4)
add('snap',lambda p,v:np.concatenate([nz(.05,1500,9000)*ex(-t(.05)*90),np.zeros(int(.05*SR)),nz(.08,900,6000)*ex(-t(.08)*60)]),4,.5); add('snapok',lambda p,v:(np.sin(T2*1319*t(.5))+np.sin(T2*1976*t(.5))*.6)*ex(-t(.5)*8),1,.4)
add('drop',lambda p,v:nz(.3,200,2200)*ex(-t(.3)*14)+np.sin(T2*(260*t(.3)-300*t(.3)**2))*ex(-t(.3)*12)*.5,4,.5); add('thud',lambda p,v:np.sin(T2*(70*p*t(.4)-40*t(.4)**2))*ex(-t(.4)*12)+nz(.4,100,1600)*ex(-t(.4)*24),4,.7); add('splash',lambda p,v:nz(1.2,300,7000)*ex(-t(1.2)*4)*(1-ex(-t(1.2)*40)),4,.7)
add('tyre',lambda p,v:nz(.32,900,5000)*np.sin(np.pi*np.minimum(1,t(.32)/.32))**.5*ex(-t(.32)*9)+np.sin(T2*880*p*t(.32))*ex(-t(.32)*18)*.25+np.sin(T2*62*t(.32))*ex(-t(.32)*13),4,.6); add('crash',lambda p,v:nz(1.3,90,2400)*ex(-t(1.3)*5)+sum(nz(1.3,400,4000)*ex(-np.maximum(0,t(1.3)-d)*22)*(t(1.3)>d) for d in(.12,.27,.44))*.7+np.sin(T2*50*t(1.3))*ex(-t(1.3)*5),2,.9); add('squeak',lambda p,v:np.sin(T2*np.cumsum(900*p+500*np.sin(np.pi*t(.22)/.22))/SR)*np.sin(np.pi*t(.22)/.22),4,.4)
add('thunder',lambda p,v:filt(rng.standard_normal(int(4*SR)),'low',420)*ex(-t(4)*1.1)*(.4+.6*np.abs(filt(rng.standard_normal(int(4*SR)),'low',5)*30)).clip(0,1.6)+nz(4,300,3500)*ex(-t(4)*9)*.6,3,1.); add('engfail',lambda p,v:np.concatenate([np.tanh(np.sin(T2*np.cumsum(110-60*t(1.2)/1.2)/SR)*2)*(np.sin(T2*13*t(1.2))>-.2)*ex(-t(1.2)*1.6),np.zeros(1000),nz(.2,200,1500)*ex(-t(.2)*20)]),1,.8)
add('bell',lambda p,v:sum(a*np.sin(T2*220*r*t(5))*ex(-t(5)*k) for r,a,k in((.5,.6,.5),(1,1,.7),(1.19,.6,.9),(1.5,.4,1.2),(2,.5,1.5),(2.74,.25,2.4),(4.1,.15,4))),1,.9); add('kite',lambda p,v:nz(.4,500,5000)*(np.sin(T2*22*t(.4))>0)*ex(-t(.4)*6)+np.sin(T2*1175*p*t(.4))*ex(-t(.4)*9)*.5,4,.45); add('light',lambda p,v:nz(.7,300,3000)*ex(-t(.7)*7)*.7+sum(np.sin(T2*f*t(.7))*ex(-t(.7)*4) for f in(523,784,1047))*.3,1,.5)
add('gust',lambda p,v:nz(2,150,1200)*np.sin(np.pi*t(2)/2)**2,2,.6); add('flap',lambda p,v:nz(.32,120,1500)*np.sin(np.pi*t(.32)/.32)**2+np.sin(T2*68*t(.32))*np.sin(np.pi*t(.32)/.32)*.4,4,.6); add('gear',lambda p,v:np.tanh(np.sin(T2*140*t(1.3))*2)*nz(1.3,200,2500)*np.minimum(1,t(1.3)*8)+np.concatenate([np.zeros(int(1.1*SR)),nz(.2,200,2000)*ex(-t(.2)*30)*2])[:int(1.3*SR)],1,.4)
add('move',lambda p,v:nz(.06,2500,9000)*ex(-t(.06)*70)+np.sin(T2*900*p*t(.06))*ex(-t(.06)*110)*.3,4,.2); add('page',lambda p,v:nz(.32,1500,9000)*np.sin(np.pi*t(.32)/.32)**1.5*(.7+.3*np.sin(T2*31*t(.32))),4,.4); add('ok',lambda p,v:np.sin(T2*110*t(.16))*ex(-t(.16)*30)+nz(.16,800,5000)*ex(-t(.16)*60)*.7+np.sin(T2*1568*t(.16))*ex(-t(.16)*30)*.3,1,.5); add('back',lambda p,v:nz(.2,900,5000)*np.sin(np.pi*t(.2)/.2)**2+np.sin(T2*140*t(.2))*ex(-t(.2)*30)*.5,1,.35); add('stamp',lambda p,v:np.sin(T2*75*t(.35))*ex(-t(.35)*22)+nz(.35,300,4500)*ex(-t(.35)*42),1,.9); add('feather',lambda p,v:sum(np.sin(T2*f*np.maximum(0,t(1.4)-d))*ex(-np.maximum(0,t(1.4)-d)*4)*(t(1.4)>=d) for f,d in((784,0),(988,.1),(1175,.2),(1568,.32))),1,.5); add('hud',lambda p,v:np.sin(T2*1240*p*t(.07))*ex(-t(.07)*60)+nz(.07,2500,8000)*ex(-t(.07)*90)*.3,2,.14)
buf=[np.zeros(int(.1*SR)),np.array([.95,-.95]*6),np.zeros(int(.2*SR))]; pos=sum(map(len,buf)); base=int(.1*SR); off={}
for n,x in S: off.setdefault(n,[]).append([round((pos-base)/SR,5),round(len(x)/SR,5)]); buf+=[x,np.zeros(int(.06*SR))]; pos+=len(x)+int(.06*SR)
y=np.concatenate(buf); sf.write('/tmp/fsfx.wav',y.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/fsfx.wav','-ac','1','-c:a','libmp3lame','-b:a','128k',f'{out}/sfx.mp3'],check=True); json.dump({'loops':meta,'sfx':off},open('src/data/sound.json','w')); print('done',len(off),round(len(y)/SR),'s')
