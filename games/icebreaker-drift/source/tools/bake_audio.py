# Icebreaker Drift. Produced by Jack Orville Rose Jr. Writes all the music and sound effects from maths. No samples, no outside tunes.
import numpy as np, subprocess, json, os, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt
SR=44100; out='public/audio'; os.makedirs(out,exist_ok=True); rng=np.random.default_rng(11); T2=2*np.pi
def filt(x,kind,f,o=2): return sosfilt(butter(o,np.array(f)/(SR/2),kind,output='sos'),x)
def env(n,a,d,s=0,r=0):
    t=np.arange(n)/SR; L=n/SR; e=np.minimum(1,t/max(a,1e-4))*(s+(1-s)*np.exp(-np.maximum(0,t-a)/max(d,1e-4))); 
    if r: e*=np.clip((L-t)/r,0,1)
    return e
def saw(f,n,det=0.,ph=0): p=(np.arange(n)/SR*f*(1+det)+ph)%1; k=max(1,int(9000/f)); return sum(np.sin(T2*p*h)/h for h in range(1,min(k,34)+1))*.55
def sine(f,n,ph=0): return np.sin(T2*np.arange(n)/SR*f+ph)
hz=lambda m:440*2**((m-69)/12)
def ir(sec,lo,hi,seed): r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR; x=r.standard_normal((2,n))*np.exp(-t*6.9/sec); return np.stack([filt(c,'bandpass',[lo,hi]) for c in x])/np.sqrt(n)*3.2
class Loop:
    def __init__(s,bpm,bars): s.b=60/bpm; s.n=int(round(s.b*4*bars*SR)); s.dry=np.zeros((2,s.n)); s.wet=np.zeros((2,s.n)); s.bars=bars
    def put(s,x,beat,g=1,pan=0,w=.3):
        i=int(round(beat*s.b*SR))%s.n; x=x[:s.n]; idx=(np.arange(len(x))+i)%s.n; L=np.cos((pan+1)*np.pi/4)*g; R=np.sin((pan+1)*np.pi/4)*g
        for c,k in((0,L),(1,R)): s.dry[c,idx]+=x*k; s.wet[c,idx]+=x*k*w
    def out(s,I):
        F=np.fft.rfft(s.wet,s.n); K=np.fft.rfft(np.pad(I[:,:s.n],((0,0),(0,max(0,s.n-I.shape[1])))),s.n); return s.dry+np.fft.irfft(F*K,s.n)
def pad(m,beats,b,br=1200,vib=.003): n=int(beats*b*SR*1.12); x=sum(saw(hz(m)*(1+d),n,ph=rng.random()) for d in(-.006,-.002,.003,.007))/4; x=filt(x,'low',br,2); return x*env(n,b*1.2,99,1,b*1.1)
def pulse(m,dur,cut,res=1): n=int(dur*SR); x=saw(hz(m),n)+.6*saw(hz(m)*1.004,n,ph=.3); e=env(n,.003,dur*.35); return (filt(x,'low',cut)*.6+filt(x,'low',cut*2.4)*np.exp(-np.arange(n)/SR*22)*.6)*e*env(n,.002,99,1,.01)
def bell(m,d=2.4): n=int(d*SR); f=hz(m); return sum(a*np.sin(T2*np.arange(n)/SR*f*r+rng.random()*6)*np.exp(-np.arange(n)/SR*k) for r,a,k in((1,.6,1.6),(2.01,.28,2.8),(3.02,.14,4.2),(5.43,.10,7)))*env(n,.002,99,1,.1)
def kick(): n=int(.42*SR); t=np.arange(n)/SR; return np.tanh(np.sin(T2*(44*t+92*(1-np.exp(-t*34))/34))*np.exp(-t*8.5)*1.7)+filt(rng.standard_normal(n),'high',2500)*np.exp(-t*240)*.18
def tom(f): n=int(.5*SR); t=np.arange(n)/SR; return np.sin(T2*(f*t+f*.9*(1-np.exp(-t*26))/26))*np.exp(-t*8)+filt(rng.standard_normal(n),'band',[200,1600])*np.exp(-t*30)*.25
def hat(d=.05): n=int((d*4)*SR); return filt(rng.standard_normal(n),'high',7000)*np.exp(-np.arange(n)/SR/d)*.4
def clang(): n=int(.5*SR); t=np.arange(n)/SR; return sum(np.sin(T2*f*t)*np.exp(-t*k) for f,k in((211,12),(537,16),(913,22),(1490,28)))*.22+filt(rng.standard_normal(n),'band',[900,4200])*np.exp(-t*26)*.5
meter=pyln.Meter(SR); meta={}
def save(name,x,lufs,loop=True):
    g=10**((lufs-meter.integrated_loudness(x.T))/20); x=x*g; x=np.tanh(x/.92)*.88 if np.abs(x).max()>.88 else x; n=x.shape[1]
    if loop: p=int(.5*SR); x=np.concatenate([x[:,-p:],x,x[:,:p]],1)
    sf.write(f'/tmp/a_{name}.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/a_{name}.wav','-c:a','libmp3lame','-b:a','112k',f'{out}/{name}.mp3'],check=True); meta[name]=round(n/SR,5)
Z={ # bpm, root, chords (offsets), arp steps, bell notes, reverb seconds
 'outer':(92,38,[[0,7,14,16],[-4,3,10,15],[-7,5,9,17],[-2,5,14,17]],[0,7,12,14,7,12,16,14],[26,28,31,33,38],3.2),
 'shards':(104,40,[[0,7,11,18],[4,11,14,19],[-3,4,11,16],[2,9,14,18]],[0,11,7,14,18,14,11,7],[31,35,38,42,43],4.6),
 'wreck':(86,36,[[0,7,10,15],[1,8,13,17],[-2,5,10,14],[-4,3,8,15]],[0,0,12,0,10,0,7,3],[24,27,31,34,36],2.2),
 'veil':(98,35,[[0,6,10,15],[-2,5,10,13],[3,10,13,18],[1,6,13,17]],[0,10,6,13,10,15,13,6],[27,30,34,37,39],5.2),
 'core':(120,33,[[0,7,12,13],[-4,3,8,15],[1,8,13,17],[-2,5,8,14]],[0,12,1,12,0,12,3,1],[24,25,31,32,36],3.6)}
for z,(bpm,root,ch,arp,bl,rv) in Z.items():
    bars=16; I=ir(rv,180,5200,hash(z)%99 if 0 else len(z)*7)
    a=Loop(bpm,bars); b=a.b
    for k in range(4):
        c=ch[k]
        for m in c: a.put(pad(root+12+m,16,b,900+80*k),k*16,.17,rng.uniform(-.6,.6),.55)
        n=int(16*b*SR); a.put(sine(hz(root+c[0]),n)*env(n,.6,99,1,.6)*(1+.25*sine(.5/b,n)),k*16,.34,0,.05)
        for j in range(5): a.put(bell(root+bl[(j*2+k)%5]+12),k*16+[1,4.5,7,10.5,13][j],.12,rng.uniform(-.7,.7),.9)
    save(z+'_1',a.out(I),-20)
    a=Loop(bpm,bars)
    for i in range(bars*16):
        c=ch[(i//64)%4]; m=root+c[0]+arp[(i//(2 if z!='core' else 1))%8]
        if i%2==0 or z in('core','shards'): a.put(pulse(m+(12 if i%16>11 else 0),b*.24,320+900*(.5+.5*np.sin(i/128*T2))),i/4,.30,.35*np.sin(i*.7),.2)
        if i%4==2: a.put(hat(.03),i/4,.16,.3,.15)
        if i%8==0: a.put(kick()*.7,i/4,.42 if z!='veil' else .3,0,.05)
        if z=='wreck' and i%16 in(6,13): a.put(clang(),i/4,.20,rng.uniform(-.5,.5),.5)
        if z=='shards' and i%8 in(3,6): a.put(bell(root+36+arp[i%8],.8),i/4,.07,-.4,.8)
    save(z+'_2',a.out(I),-18.5)
    a=Loop(bpm,bars); lead=[0,None,7,None,12,None,None,10,None,7,None,5,3,None,2,None] if z!='shards' else [0,None,11,None,14,None,18,None,16,None,14,None,11,None,7,None]
    for i in range(bars*16):
        c=ch[(i//64)%4]
        if i%16 in(0,6,10): a.put(kick(),i/4,.55,0,.05)
        if i%16 in(4,12): a.put(clang(),i/4,.26,.1,.35)
        if i%2==0: a.put(hat(.022 if i%4 else .06),i/4,.17,-.25,.1)
        if i%64>=56 and i%2==0: a.put(tom(150-9*(i%64-56)),i/4,.33,(i%8-4)*.12,.3)
        if i%8==0: a.put(pulse(root+c[0]+12,b*1.6,700),i/4,.22,0,.2)
    for i in range(bars*4):
        m=lead[i%16]
        if m is not None: n=int(b*1.3*SR); x=filt(saw(hz(root+24+ch[(i//16)%4][0]*0+m),n)+saw(hz(root+24+m)*1.006,n),'low',2400)*env(n,.03,.7,.35,.1); a.put(x,i,.17,.2*np.sin(i),.5)
    save(z+'_3',a.out(I),-17.5)
I=ir(3.4,160,6000,5)
a=Loop(132,16); b=a.b; r=33 # danger: the boss theme
for i in range(16*16):
    s=[0,0,1,-2][(i//64)%4]; a.put(pulse(r+s+[0,0,12,0,0,13,0,12][i%8],b*.22,500+700*(i%64)/64),i/4,.34,.2*np.sin(i),.1)
    if i%4==0: a.put(kick(),i/4,.6,0,.04)
    if i%8==4: a.put(clang(),i/4,.34,0,.35)
    if i%2==0: a.put(hat(.025),i/4,.17,.3,.1)
    if i%32>=26: a.put(tom(170-10*(i%32-26)),i/4,.34,.3,.3)
for k in range(16):
    s=[0,0,1,-2][k//4]
    for m in(0,7,13 if k%2 else 12): a.put(pad(r+24+s+m,4,b,1500),k*4,.13,rng.uniform(-.6,.6),.5)
    n=int(b*2*SR); a.put(filt(saw(hz(r+s),n),'low',900)*env(n,.01,.9),k*4,.4,0,.4)
for i,m in enumerate([24,25,24,31,30,24,25,36]*2): n=int(b*3.4*SR); a.put(filt(saw(hz(r+m),n)+saw(hz(r+m)*1.008,n),'low',2600)*env(n,.05,2,.4,.3),i*4,.15,0,.6)
save('boss',a.out(I),-16.5)
a=Loop(76,16); b=a.b; I=ir(5,150,5000,9) # menu
for k,c in enumerate([[0,7,14,16],[-3,4,12,16],[-7,5,9,16],[-5,2,9,14]]):
    for m in c: a.put(pad(50+m,16,b,1100),k*16,.15,rng.uniform(-.7,.7),.6)
    n=int(16*b*SR); a.put(sine(hz(38+c[0]),n)*env(n,.8,99,1,.8),k*16,.32,0,0)
    for j,(q,m) in enumerate(zip([0,1.5,3,5,6,8,9.5,11,13],[2,0,3,1,2,3,0,2,1])): a.put(bell(62+c[m],3),k*16+q,.15,rng.uniform(-.5,.5),.8)
save('menu',a.out(I),-19)
a=Loop(100,16); b=a.b # victory
for k,c in enumerate([[0,7,12,16],[5,9,12,17],[-3,4,9,12],[-5,2,7,14]]*1):
    for m in c: a.put(pad(50+m,16,b,1700),k*16,.17,rng.uniform(-.7,.7),.5)
    for i in range(64):
        a.put(pulse(38+c[0]+[0,12,7,12][i%4],b*.24,900),k*16+i/4,.2,0,.15)
        if i%8==0: a.put(kick(),k*16+i/4,.4)
        if i%8==4: a.put(hat(.08),k*16+i/4,.25,.2)
    for j,m in enumerate([16,19,24,None,23,19,None,16,17,21,24,None,26,24,None,19]): 
        if m is not None: a.put(bell(62+m-(0 if k<2 else 5),2.2),k*16+j,.22,0,.6)
save('victory',a.out(I),-17)
# ---- effects, four versions each, packed into one file
S=[]; idx={}
def add(name,fn,n=4,g=1.):
    idx[name]=[]
    for v in range(n):
        x=np.asarray(fn(1+(v-1.5)*.04 if n>1 else 1.,v),float); x=x/(np.abs(x).max()+1e-9)*.85*g; k=min(len(x),int(.006*SR)); x[-k:]*=np.linspace(1,0,k); idx[name].append([len(x)]); S.append((name,v,x))
t=lambda d:np.arange(int(d*SR))/SR
nz=lambda d,lo,hi:filt(rng.standard_normal(int(d*SR)),'band',[lo,hi])
sweep=lambda d,f0,f1,k=1.:np.sin(T2*np.cumsum(f1+(f0-f1)*np.exp(-t(d)*k/d*4))/SR)
def boom(d,f,br,p): q=t(d); return np.tanh((np.sin(T2*np.cumsum(f*(1+3*np.exp(-q*22)))/SR*p)*np.exp(-q*4.2/d)*1.3+filt(rng.standard_normal(len(q)),'low',br)*np.exp(-q*5.5/d)*2.6+nz(d,1200,6500)*np.exp(-q*26/d)*.8)*1.4)
def ice(d,p,n): 
    x=np.zeros(int(d*SR)); 
    for _ in range(n): f=rng.uniform(1500,6200)*p; q=t(.09); i=int(rng.exponential(d*.14)*SR); g=np.sin(T2*f*q)*np.exp(-q*70)*rng.uniform(.2,1); 
    for _ in range(n):
        f=rng.uniform(1300,6200)*p; q=t(.10); i=min(len(x)-len(q)-1,int(rng.exponential(d*.15)*SR)); x[i:i+len(q)]+=np.sin(T2*f*q)*np.exp(-q*rng.uniform(40,110))*rng.uniform(.15,.7)
    return x
add('cut',lambda p,v:sweep(.13,2300*p,420*p,1.4)*np.exp(-t(.13)*26)+nz(.13,1800,8000)*np.exp(-t(.13)*60)*.8+sweep(.13,190*p,90,1)*np.exp(-t(.13)*24)*.9,g=.5)
add('drift',lambda p,v:sweep(.17,3100*p,520*p,1.2)*np.exp(-t(.17)*19)+np.sin(T2*1660*p*t(.17))*np.exp(-t(.17)*22)*.4+nz(.17,1500,8000)*np.exp(-t(.17)*50)*.7+sweep(.17,230*p,95,1)*np.exp(-t(.17)*18),g=.55)
add('wide',lambda p,v:sweep(.12,1700*p,380*p,1.2)*np.exp(-t(.12)*24)+nz(.12,900,6000)*np.exp(-t(.12)*36),g=.5)
add('strong',lambda p,v:np.tanh(sweep(.26,1300*p,120*p,1.4)*np.exp(-t(.26)*12)*2+nz(.26,400,4000)*np.exp(-t(.26)*28)*1.4),g=.65)
add('chip',lambda p,v:nz(.07,1400,7000)*np.exp(-t(.07)*70)+ice(.12,p,3)[:int(.07*SR)],g=.35)
add('ice1',lambda p,v:nz(.3,900,6000)*np.exp(-t(.3)*26)+ice(.3,p*1.2,9)*.8,g=.5)
add('ice2',lambda p,v:nz(.5,400,5000)*np.exp(-t(.5)*15)+ice(.5,p,15)*.8+np.sin(T2*120*p*t(.5))*np.exp(-t(.5)*14)*.6,g=.65)
add('ice3',lambda p,v:boom(.9,58,700,p)*.7+ice(.9,p*.85,26)*.7+nz(.9,300,3500)*np.exp(-t(.9)*8)*.8,g=.85)
add('metal',lambda p,v:sum(np.sin(T2*f*p*t(.6))*np.exp(-t(.6)*k) for f,k in((183,8),(422,11),(777,14),(1320,20)))*.5+nz(.6,300,4000)*np.exp(-t(.6)*16),g=.65)
add('clean',lambda p,v:(np.sin(T2*1318*p*t(.4))+.6*np.sin(T2*1976*p*t(.4)))*np.exp(-t(.4)*11),g=.4)
add('hit',lambda p,v:nz(.09,600,5000)*np.exp(-t(.09)*50)+np.sin(T2*310*p*t(.09))*np.exp(-t(.09)*40),g=.4)
add('ping',lambda p,v:sum(np.sin(T2*f*p*t(.16))*np.exp(-t(.16)*28) for f in(1870,2790,4120)),g=.28)
add('boom1',lambda p,v:boom(.7,72,1300,p),g=.7); add('boom2',lambda p,v:boom(1.4,48,900,p),g=.9); add('boom3',lambda p,v:boom(3.2,34,600,p),2,1.)
add('gas',lambda p,v:np.tanh(filt(rng.standard_normal(int(1.5*SR)),'band',[60,1500])*np.exp(-t(1.5)*3)*(1-np.exp(-t(1.5)*30))*4)+boom(1.5,42,500,p)*.6,g=.9)
add('eshot',lambda p,v:sweep(.13,880*p,300*p,1)*np.exp(-t(.13)*24)+nz(.13,500,2500)*np.exp(-t(.13)*50)*.5,g=.26)
add('tell',lambda p,v:np.sin(T2*(520*p*t(.22)+900*t(.22)**2))*np.minimum(1,t(.22)*30)*np.exp(-t(.22)*6),g=.34)
add('warn',lambda p,v:np.sign(np.sin(T2*740*p*t(.3)))*(np.sin(T2*11*t(.3))>0)*.4+np.sin(T2*1480*t(.3))*.2,2,.3)
add('charge',lambda p,v:np.sin(T2*np.cumsum(90*p+420*(t(.8)/.8)**2)/SR)*(t(.8)/.8)**.7+nz(.8,300,2600)*(t(.8)/.8)**2*.6,2,.5)
add('beam',lambda p,v:np.tanh(sum(saw(f*p,int(.8*SR)) for f in(82,123.5,165))*1.3)*env(int(.8*SR),.01,.5,.4,.2)+nz(.8,1500,7000)*np.exp(-t(.8)*6)*.5,2,.6)
add('spring',lambda p,v:sweep(.4,240*p,1100*p,-.7)*np.exp(-t(.4)*8)+nz(.4,500,5000)*np.exp(-t(.4)*14),g=.55)
add('rattle',lambda p,v:nz(.6,900,4000)*(np.sin(T2*24*p*t(.6))>.3)*np.minimum(1,t(.6)*4)*.8,g=.5)
add('enter',lambda p,v:sweep(.6,160*p,520*p,-.6)*np.sin(np.pi*t(.6)/.6)**2*(1+.5*np.sin(T2*27*t(.6))),g=.32)
add('comet',lambda p,v:nz(1.3,200,3000)*np.sin(np.pi*np.clip(t(1.3)/1.3,0,1))**2*2+sweep(1.3,620*p,140*p,1)*np.sin(np.pi*t(1.3)/1.3)**2*.5,g=.6)
add('shave',lambda p,v:nz(.2,2500,11000)*np.sin(np.pi*t(.2)/.2)**3+np.sin(T2*2400*p*t(.2))*np.exp(-t(.2)*22)*.3,g=.34)
add('jump',lambda p,v:sweep(.5,180*p,1700*p,-.8)*np.sin(np.pi*np.minimum(1,t(.5)/.5))**.6*.8+nz(.5,800,9000)*np.exp(-t(.5)*9)+boom(.5,60,400,p)*.5,g=.75)
add('save',lambda p,v:sum(np.sin(T2*f*np.maximum(0,t(1.1)-d))*np.exp(-np.maximum(0,t(1.1)-d)*5)*(t(1.1)>=d) for f,d in((784,0),(1175,.07),(1568,.14),(2349,.21))),1,.6)
add('ready',lambda p,v:(np.sin(T2*988*t(.18))+np.sin(T2*1482*t(.18)))*np.exp(-t(.18)*20),1,.25)
add('deny',lambda p,v:np.sign(np.sin(T2*130*t(.12)))*np.exp(-t(.12)*18),1,.2)
add('brink',lambda p,v:np.sin(T2*np.cumsum(110-60*t(.6))/SR)*np.exp(-t(.6)*4)+nz(.6,100,600)*np.exp(-t(.6)*6),1,.8)
add('pickup',lambda p,v:sum(np.sin(T2*f*np.maximum(0,t(.6)-d))*np.exp(-np.maximum(0,t(.6)-d)*9)*(t(.6)>=d) for f,d in((587,0),(880,.06),(1319,.12))),1,.5)
add('crew',lambda p,v:sum(np.sin(T2*np.cumsum(f*(1+.25*np.sin(np.pi*np.clip((t(.42)-d)/.12,0,1))))/SR)*((t(.42)>=d)&(t(.42)<d+.13))*np.sin(np.pi*np.clip((t(.42)-d)/.13,0,1)) for f,d in((880*p,0),(1170*p,.14),(1560*p,.28))),g=.45)
add('drop',lambda p,v:np.sin(T2*1760*t(.5))*np.exp(-t(.5)*7)*(.5+.5*np.sin(T2*13*t(.5))),1,.32)
add('death',lambda p,v:boom(1.9,44,900,p)+sweep(1.9,900,60,1)*np.exp(-t(1.9)*2.6)*.4,2,1.)
add('plate',lambda p,v:sum(np.sin(T2*f*t(.6))*np.exp(-t(.6)*9) for f in(440,1108,1760))+nz(.6,1000,6000)*np.exp(-t(.6)*18),1,.7)
add('scrape',lambda p,v:nz(.3,500,4200)*np.exp(-t(.3)*12)+np.sin(T2*147*p*t(.3))*np.exp(-t(.3)*16)*.8,g=.5)
add('prism',lambda p,v:sum(np.sin(T2*f*p*t(.5))*np.exp(-t(.5)*(7+i*2)) for i,f in enumerate((1047,1568,2093,3136)))*.6,g=.35)
add('sing',lambda p,v:sum(np.sin(T2*[523,587,659,784,880][min(v,4)]*h*t(1.1))/h for h in(1,2,3))*np.sin(np.pi*t(1.1)/1.1)**.7,5,.42)
add('beat',lambda p,v:np.sin(T2*np.cumsum(38+42*np.exp(-t(.6)*20))/SR)*np.exp(-t(.6)*6)+np.concatenate([np.zeros(int(.17*SR)),(np.sin(T2*np.cumsum(34+36*np.exp(-t(.6)*20))/SR)*np.exp(-t(.6)*7)*.7)[:int(.6*SR)-int(.17*SR)]]),1,1.)
add('cable',lambda p,v:np.tanh(saw(100*p,int(.9*SR))*2)*(rng.random(int(.9*SR))*.5+.5)*env(int(.9*SR),.005,.5,.3,.2),2,.42)
add('cablew',lambda p,v:nz(.5,2000,9000)*(rng.random(int(.5*SR))>.93)*3+np.sin(T2*100*t(.5))*(t(.5)/.5)*.4,1,.34)
add('latch',lambda p,v:np.concatenate([nz(.06,500,4000)*np.exp(-t(.06)*50),np.sin(T2*1000*t(.5))*(np.sin(T2*9*t(.5))>0)*.4]),1,.5)
add('ship',lambda p,v:sum(np.sin(T2*f*np.maximum(0,t(.9)-d))*np.exp(-np.maximum(0,t(.9)-d)*6)*(t(.9)>=d) for f,d in((523,0),(659,.09),(784,.18),(1047,.27))),1,.5)
add('siren',lambda p,v:np.tanh(saw(1,8)[0]*0+np.sin(T2*np.cumsum(330+130*np.sin(T2*.9*t(2.6)))/SR)*1.8)*env(int(2.6*SR),.1,99,1,.4),1,.42)
add('down',lambda p,v:boom(4,30,520,1)+np.concatenate([np.zeros(int(.5*SR)),boom(3.5,38,800,1)*.8]),1,1.)
add('move',lambda p,v:np.sin(T2*1400*p*t(.045))*np.exp(-t(.045)*90)+nz(.045,3000,9000)*np.exp(-t(.045)*140)*.4,g=.22)
add('ok',lambda p,v:(np.sin(T2*880*t(.16))+np.sin(T2*1320*t(.16))*.6)*np.exp(-t(.16)*20),1,.32); add('back',lambda p,v:np.sin(T2*np.cumsum(700-1500*t(.13))/SR)*np.exp(-t(.13)*18),1,.3)
add('goal',lambda p,v:sum(np.sin(T2*f*np.maximum(0,t(1.4)-d))*np.exp(-np.maximum(0,t(1.4)-d)*4)*(t(1.4)>=d) for f,d in((659,0),(988,.1),(1319,.2),(1976,.32))),1,.45)
n=int(4*SR); add('thrust',lambda p,v:(lambda x:(x[:n]*np.linspace(0,1,n)**.5+x[n:]*np.linspace(1,0,n)**.5))(filt(rng.standard_normal(2*n),'band',[45,520],2)+filt(rng.standard_normal(2*n),'band',[900,2600],2)*.18),1,.7)
buf=[np.zeros(int(.1*SR)),np.array([.95,-.95]*6),np.zeros(int(.2*SR))]; pos=sum(map(len,buf)); base=int(.1*SR); off={}
for name,v,x in S: off.setdefault(name,[]).append([round((pos-base)/SR,5),round(len(x)/SR,5)]); buf+=[x,np.zeros(int(.06*SR))]; pos+=len(x)+int(.06*SR)
y=np.concatenate(buf); sf.write('/tmp/sfx.wav',y.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sfx.wav','-ac','1','-c:a','libmp3lame','-b:a','128k',f'{out}/sfx.mp3'],check=True)
json.dump({'loops':meta,'sfx':off},open('src/data/sound.json','w')); print(len(off),'effects',round(len(y)/SR),'s'); print(meta)
