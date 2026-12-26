# Goose Gate. Produced by Jack Orville Rose Jr. Writes and plays all the music (one original crossing tune in six coats: banjo, fiddle and tuned car horns) and makes every sound.
import numpy as np, subprocess, json, os, sys, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt
SR=44100; OUT='/home/claude/gg/game/public/audio/'; os.makedirs(OUT,exist_ok=True); SFD='/home/claude/gg/sf/'; T2=2*np.pi; rng=np.random.default_rng(81); NM=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']
def filt(x,kind,f,o=2): return sosfilt(butter(o,np.clip(np.array(f)/(SR/2),1e-4,.999),kind,output='sos'),x)
_c={}
def note(inst,m):
    k=(inst,m)
    if k in _c: return _c[k]
    n=f'{NM[m%12]}{m//12-1}.mp3'; f=f'{SFD}mj/FluidR3_GM/{inst}-mp3/{n}'
    p=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout; x=np.frombuffer(p,np.float32).astype(np.float64); i=np.argmax(np.abs(x)>.004*max(1e-6,np.abs(x).max())); _c[k]=x[max(0,i-40):]; return _c[k]
def ir(sec,seed,lo=200,hi=6000): r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR; x=r.standard_normal((2,n))*np.exp(-t*6.9/sec); return np.stack([filt(c,'bandpass',[lo,hi]) for c in x])/np.sqrt(n)*3
def carhorn(m,dur,kind=0): # a real horn is two reeds a third apart
    n=int(dur*SR); t=np.arange(n)/SR; f=440*2**((m-69)/12); x=np.zeros(n)
    for fr,a in((f,1),(f*(1.26 if kind!=1 else 1.335),.8)): vib=fr*(1+.002*np.sin(T2*31*t)); ph=np.cumsum(vib)/SR; x+=a*sum(np.sin(T2*ph*h+h)/h**(.75 if kind==0 else 1.05)*(1 if h%2 or kind!=2 else .35) for h in range(1,14) if fr*h<9000)
    x=filt(x,'band',[260,4200 if kind==0 else 2600]); e=np.minimum(1,t*70)*np.minimum(1,np.maximum(0,(dur-t)*28)); return np.tanh(x*.55*e)*.5
class Stem:
    def __init__(s,bpm,bars,sw=.0): s.b=60/bpm; s.n=int(round(s.b*4*bars*SR)); s.d=np.zeros((2,s.n)); s.w=np.zeros((2,s.n)); s.sw=sw
    def put(s,x,beat,g=1,pan=0,w=.2):
        f=(beat*2)%1
        if s.sw and abs((beat*2)%2-1)<.01: beat+=s.sw/2
        i=int(round((beat+rng.normal()*.004)*s.b*SR))%s.n; x=x[:s.n]; ix=(np.arange(len(x))+i)%s.n
        for c,k in((0,np.cos((pan+1)*np.pi/4)*g),(1,np.sin((pan+1)*np.pi/4)*g)): s.d[c,ix]+=x*k; s.w[c,ix]+=x*k*w
    def ins(s,inst,m,beat,dur,g=1,pan=0,w=.2,cut=None):
        x=note(inst,int(m)); n=min(len(x),int((dur*s.b+.06)*SR)); x=x[:n].copy(); r=min(n,int(.05*SR)); x[-r:]*=np.linspace(1,0,r); x=filt(x,'low',cut) if cut else x; s.put(x,beat,g*3.0*(.9+.2*rng.random()),pan,w)
    def horn(s,m,beat,dur,g=.3,pan=0,k=0): s.put(carhorn(m,dur*s.b,k),beat,g,pan,.25)
    def out(s,I): L=s.n; K=np.zeros((2,L)); K[:,:min(L,I.shape[1])]=I[:,:L]; return s.d+np.fft.irfft(np.fft.rfft(s.w)*np.fft.rfft(K),L)
def kick(): n=int(.30*SR); t=np.arange(n)/SR; return np.sin(T2*(52*t+60*(1-np.exp(-t*42))/42))*np.exp(-t*12)+filt(rng.standard_normal(n),'high',2000)*np.exp(-t*300)*.15
def snare(): n=int(.22*SR); t=np.arange(n)/SR; return np.sin(T2*205*t)*np.exp(-t*30)*.4+filt(rng.standard_normal(n),'band',[1500,8500])*np.exp(-t*24)*.55
def brush(): n=int(.16*SR); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'band',[2200,9000])*np.sin(np.pi*np.minimum(1,t/.14))*np.exp(-t*9)*.4
def shaker(): n=int(.07*SR); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'band',[5200,11000])*np.sin(np.pi*np.minimum(1,t/.06))**1.5*.42
def clap(): n=int(.2*SR); t=np.arange(n)/SR; x=filt(rng.standard_normal(n),'band',[900,4200]); return x*(np.exp(-t*30)+sum(np.exp(-np.abs(t-d)*400) for d in(.0,.011,.023))*.7)*.6
def wash(): n=int(.25*SR); t=np.arange(n)/SR; return filt(np.abs(np.sin(T2*13*t))*rng.standard_normal(n),'band',[1800,7000])*np.hanning(n)*.7
def crash(): n=int(1.9*SR); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'high',3600)*np.exp(-t*2.6)*.5
KICK,SN,BR,SH,CL,WB,CR=kick(),snare(),brush(),shaker(),clap(),wash(),crash()
MODE=dict(maj=[0,2,4,5,7,9,11],mix=[0,2,4,5,7,9,10],dor=[0,2,3,5,7,9,10],min=[0,2,3,5,7,8,10])
N=None
A=[[(4,.5),(2,.5),(4,.5),(5,.5),(7,1),(4,1)],[(5,.5),(4,.5),(2,.5),(0,.5),(2,2)],[(4,.5),(2,.5),(4,.5),(5,.5),(7,1),(9,1)],[(8,.5),(7,.5),(5,.5),(7,.5),(4,2)],[(9,1),(7,.5),(5,.5),(7,1),(4,1)],[(5,.5),(4,.5),(2,.5),(4,.5),(0,1),(-1,1)],[(0,.5),(2,.5),(4,.5),(5,.5),(4,.5),(2,.5),(-1,.5),(1,.5)],[(0,3),(N,1)]]; AC=[0,0,0,4,3,0,4,0]
B=[[(9,1.5),(8,.5),(7,2)],[(7,.5),(5,.5),(4,1),(2,2)],[(5,1.5),(4,.5),(5,1),(7,1)],[(8,3),(N,1)],[(9,1.5),(8,.5),(7,1),(5,1)],[(4,.5),(5,.5),(7,1),(4,2)],[(5,.5),(4,.5),(2,.5),(1,.5),(2,1),(1,1)],[(0,3),(N,1)]]; BC=[3,0,3,4,3,0,4,0]
C1=[[(0,1),(4,.5),(3,.5),(2,2)],[(1,.5),(2,.5),(3,1),(1,2)],[(2,1),(5,.5),(4,.5),(3,1),(2,1)],[(1,1),(0,.5),(-1,.5),(0,2)],[(4,1),(7,1),(6,.5),(5,.5),(4,1)],[(3,1),(5,1),(4,.5),(3,.5),(2,1)],[(1,.5),(2,.5),(3,.5),(1,.5),(-1,1),(1,1)],[(0,3),(N,1)]]; CC=[0,4,5,4,0,3,4,0]
ROLL=[0,2,1,3,0,2,1,3]; ROLL2=[3,1,2,0,3,1,2,3]
P=dict(
 farm=dict(bpm=116,sw=.12,key=55,mode='maj',tune=(A,AC,B,BC),lead='banjo',lead2='fiddle',pad='acoustic_guitar_steel',bass='acoustic_bass',roll=.16,kit='brush',rev=1.0,hk=0),
 ring=dict(bpm=100,sw=.20,key=50,mode='mix',tune=(C1,CC,A,AC),lead='accordion',lead2='clarinet',pad='pizzicato_strings',bass='tuba',roll=.10,kit='wash',rev=1.8,hk=2),
 toll=dict(bpm=122,sw=.04,key=52,mode='dor',tune=(A,AC,C1,CC),lead='banjo',lead2='muted_trumpet',pad='electric_guitar_muted',bass='slap_bass_1',roll=.15,kit='full',rev=1.4,hk=1),
 night=dict(bpm=92,sw=.16,key=45,mode='min',tune=(C1,CC,B,BC),lead='harmonica',lead2='banjo',pad='acoustic_guitar_nylon',bass='acoustic_bass',roll=.08,kit='soft',rev=2.6,hk=2),
 market=dict(bpm=132,sw=.0,key=48,mode='maj',tune=(B,BC,A,AC),lead='fiddle',lead2='accordion',pad='banjo',bass='tuba',roll=.14,kit='polka',rev=1.3,hk=0),
 menu=dict(bpm=88,sw=.22,key=53,mode='maj',tune=(A,AC,C1,CC),lead='whistle',lead2='harmonica',pad='acoustic_guitar_steel',bass='acoustic_bass',roll=.11,kit='soft',rev=1.7,hk=2))
meter=pyln.Meter(SR); META='/home/claude/gg/game/src/data/audio.json'; meta=json.load(open(META)) if os.path.exists(META) else {'loops':{},'sfx':{}}
def enc(name,x,loop,br='112k'):
    n=x.shape[-1]; x=x if x.ndim==2 else x[None]
    if loop: p=int(.25*SR); x=np.concatenate([x[:,-p:],x,x[:,:p]],1)
    pk=np.abs(x).max(); x=x/pk*.95 if pk>.95 else x; sf.write('/tmp/gg.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/gg.wav','-c:a','libmp3lame','-b:a',br,OUT+name+'.mp3'],check=True); return round(n/SR,5)
def piece(nm):
    z=P[nm]; sc=MODE[z['mode']]; deg=lambda d,o=0:z['key']+12*o+12*(d//7)+sc[d%7]; bars=16; S=[Stem(z['bpm'],bars,z['sw']) for _ in range(3)]; X,Y,Z=S; tu,ch,tu2,ch2=z['tune']; mel=tu+tu2; ch=ch+ch2; soft=z['kit'] in('soft',); kit=z['kit']
    lo=lambda m,a,b:[m:=m+12 if m<a else m-12 if m>b else m for _ in range(4)][-1]
    for b in range(bars):
        c=ch[b]; tri=[deg(c),deg(c+2),deg(c+4)]; t0=b*4; root=lo(tri[0]-12,31,45); fifth=lo(deg(c+4)-24,31,45); v=sorted(lo(m,55,69) for m in tri); hi=sorted(v+[v[0]+12])
        nx=ch[(b+1)%16]; walk=[root,None,fifth,None] if b%4<3 else [root,None,lo(deg(c+2)-12,31,45),lo(deg(nx-1)-12,31,45)]
        for q,m in enumerate(walk): m is not None and X.ins(z['bass'],m,t0+q,.9 if z['bass']!='tuba' else .6,.42,0,.05)
        for q in((1,3) if kit!='soft' else (1,2.5,3.5)): [X.ins(z['pad'],m,t0+q,.35 if not soft else .9,.13,-.3+.1*i,.15) for i,m in enumerate(v)]
        if soft: [X.ins(z['pad'],[v[0],v[1],v[2],v[1]][i],t0+i*.5+(0 if i%2 else 0),1,.09,-.25,.25) for i in range(4)]
        for q in range(8):
            t=t0+q/2
            if kit=='brush': X.put(BR,t,.22 if q%2 else .10,.2,.08); q in(0,4) and X.put(KICK,t,.40,0,.03)
            if kit=='wash': X.put(WB,t,.20 if q%2 else .10,.25,.1); q in(0,3,4) and X.put(KICK,t,.36,0,.03)
            if kit=='full': X.put(SH,t,.20,.3,.05); q in(0,3,5) and X.put(KICK,t,.62,0,.03); q in(2,6) and X.put(SN,t,.34,0,.15)
            if kit=='polka': q in(0,4) and X.put(KICK,t,.48,0,.03); q in(2,6) and X.put(SN,t,.24,0,.12); X.put(SH,t,.12,.3,.05)
            if kit=='soft': X.put(SH,t,.10 if q%2 else .05,.3,.08); q==0 and X.put(KICK,t,.28,0,.03)
        for q in range(8): Y.ins('banjo',hi[(ROLL if b%2==0 else ROLL2)[q]]+(12 if hi[0]<57 else 0),t0+q/2,.6,z['roll'],.35,.12)
        if not soft: [Y.put(CL if kit in('polka','full') else SN,t0+q,.20,-.1,.15) for q in(1,3)]; b%4==3 and [Y.put(SN,t0+3+k/4,.12+.04*k,0,.1) for k in range(4)]
        t=t0
        for d,l in mel[b]:
            if d is not None:
                m=lo(deg(d),66 if z['lead']!='banjo' else 62,86); g=.24 if z['lead']!='banjo' else .30; (X if soft else (X if b>=8 else Y)).ins(z['lead'],m,t,l*.95,g*(1 if not soft else .8),.05,.3); (soft and b>=8) and Y.ins(z['lead2'],m,t,l*.95,.13,-.2,.4)
                if not soft and b<8: X.ins(z['pad'] if z['pad']!='banjo' else 'accordion',m-12 if m>74 else m,t,l*.9,.07,.1,.2)
                h=lo(deg(d+2),64,84); Z.ins(z['lead2'],h,t,l*.95,.17,-.25,.3)
            t+=l
        for q in range(16): Z.ins('banjo',hi[[3,2,1,3,2,0,1,2][q%8]]+12,t0+q/4,.3,.085,-.4,.12); Z.put(SH,t0+q/4,.12 if q%4==2 else .06,-.4,.05)
        for q in(0,1,2,3): Z.put(KICK,t0+q,.34,0,.03)
        # the horns answer
        if b%4 in(1,3): hm=lo(tri[0],62,74); [Z.horn(hm+dm,t0+q,l,.17,p,z['hk']) for q,l,dm,p in(((2,.22,0,-.5),(2.5,.22,0,-.5),(3,.5,0,.5)) if b%4==1 else ((2,.22,0,.5),(2.5,.22,0,.5),(3,.22,0,-.5),(3.5,.4,0,-.5)))]
        if b in(7,15): X.horn(lo(tri[0],60,72),t0+3,.18,.10,-.4,z['hk']); X.horn(lo(tri[0],60,72),t0+3.5,.3,.10,.4,z['hk'])
        if b%8==0: Z.put(CR,t0,.16,-.3,.3)
    I=ir(z['rev'],5); K=[s.out(I) for s in S]; K=[np.stack([filt(c,'high',34) for c in x]) for x in K]; full=sum(K); g=10**((-16-meter.integrated_loudness(full.T))/20); env=np.maximum(np.abs(full[0]*g),np.abs(full[1]*g)); w=int(.006*SR); e=np.convolve(env,np.ones(w)/w,'same'); gr=np.minimum(1,.78/np.maximum(e*1.35,1e-6)); h=np.hanning(int(.05*SR)); gr=np.convolve(gr,h/h.sum(),'same')
    for i,x in enumerate(K): meta['loops'][f'{nm}{i}']=enc(f'{nm}{i}',np.tanh(x*g*gr*.95),1)
    print(nm,meta['loops'][nm+'0'],flush=True)
def sting(nm,bars,bpm,fn):
    s=Stem(bpm,bars+1); fn(s); x=s.out(ir(1.5,9)); g=10**((-16-meter.integrated_loudness(x.T))/20); x=np.tanh(x*g); r=int(.8*SR); x[:,-r:]*=np.linspace(1,0,r); meta['loops'][nm]=enc(nm,x,0)
def stings():
    sc=MODE['maj']; dg=lambda d,k=55:k+12*(d//7)+sc[d%7]
    def win(s):
        t=0
        for d,l in A[0]+A[2]+[(9,.5),(8,.5),(7,.5),(8,.5),(9,2)]: s.ins('banjo',dg(d)+12,t,l,.28,.1); s.ins('fiddle',dg(d)+12,t,l*.95,.18,-.2,.3); t+=l
        for b,c in enumerate((0,4,0)): [s.ins('acoustic_bass',dg(c)-24+(0 if q%2==0 else 7),b*4+q,.8,.4) for q in range(4)]; [s.ins('acoustic_guitar_steel',dg(c+i),b*4+q,.4,.12,-.3) for q in(1,3) for i in(0,2,4)]; [s.put(KICK,b*4+q,.5) for q in(0,2)]; [s.put(CL,b*4+q,.35) for q in(1,3)]
        [s.horn(m,8+q,l,.16,p) for q,l,m,p in((2,.2,67,-.5),(2.5,.2,67,.5),(3,.9,67,0))]; s.put(CR,8,.35)
    def lose(s): [s.ins('clarinet',m,t,l*.95,.24,.1,.3) for t,m,l in((0,67,.75),(.75,66,.25),(1,65,.75),(1.75,64,.25),(2,63,2))]; [s.ins('tuba',m,t,.8,.4) for t,m in((0,43),(1,41),(2,39))]; [s.ins('banjo',m,2.5+i*.12,1,.2,.3) for i,m in enumerate((55,58,63,67))]; s.horn(55,4,.5,.14,0,2)
    def end(s):
        t=0
        for bar in A+[[(7,1),(9,1),(11,2)],[(14,4)]]:
            for d,l in bar: d is not None and (s.ins('fiddle',dg(d)+12,t,l*.95,.18,-.25,.4),s.ins('banjo',dg(d)+12,t,l,.24,.2),s.ins('accordion',dg(d),t,l*.95,.10,.0,.3)); t+=l
        for b,c in enumerate(AC+[3,0]): [s.ins('tuba',dg(c)-24+(0 if q%2==0 else 7),b*4+q,.7,.36) for q in range(0,4)]; [s.ins('acoustic_guitar_steel',dg(c+i),b*4+q,.4,.12,-.3) for q in(1,3) for i in(0,2,4)]; [s.put(KICK,b*4+q,.45) for q in(0,2)]; [s.put(SN,b*4+q,.25) for q in(1,3)]
        [s.horn(m,36+q,l,.14,p,k) for q,l,m,p,k in((0,3.4,55,-.4,0),(0,3.4,62,.4,1),(0,3.4,67,0,2))]; s.put(CR,36,.4)
    sting('win',3,126,win); sting('lose',2,92,lose); sting('ending',10,112,end)
SB=[]
def add(n,x,loop=0,g=1): pk=np.abs(x).max(); SB.append((n,x/pk*.8*g,loop)); meta['sfx'][n]=dict(l=loop)
def loopnoise(sec,f): N=int(sec*SR); fq=np.fft.rfftfreq(N,1/SR); return np.fft.irfft(np.fft.rfft(rng.standard_normal(N))*f(fq),N)
bp=lambda c,w:(lambda f:np.exp(-(np.log(np.maximum(f,1)/c)/w)**2))
def per(sec,k,seed=1): N=int(sec*SR); t=np.arange(N)/N; r=np.random.default_rng(seed); return .5+.5*sum(np.sin(T2*(j+1)*t+r.random()*6.28)*r.random() for j in range(k))/k*1.6
def imp(d,fs,dec,nf,ng,sd,na=1): n=int(d*SR); q=np.arange(n)/SR; r=np.random.default_rng(sd); return sum(np.sin(T2*f*q+r.random()*6)*np.exp(-q*dc)*a for f,dc,a in zip(fs,dec,(1,.7,.5,.4)))+na*filt(r.standard_normal(n),'band',nf)*np.exp(-q*ng)
def seq(*p): n=max(int(t*SR)+len(x) for t,x in p); o=np.zeros(n); [o.__setitem__(slice(int(t*SR),int(t*SR)+len(x)),o[int(t*SR):int(t*SR)+len(x)]+x) for t,x in p]; return o
def honk(f0,dur,sd,bright=1): # a goose: a buzzing reed through a long nose, breaking in the middle
    r=np.random.default_rng(sd); n=int(dur*SR); t=np.arange(n)/SR; u=t/dur; f=f0*(1+.30*np.exp(-((u-.18)/.16)**2)-.18*u+.02*np.sin(T2*27*t)); f=np.where((u>.30)&(u<.36),f*1.35,f); ph=np.cumsum(f)/SR; src=np.sign(np.sin(T2*ph)-.35)*.6+np.sin(T2*ph)*.4+r.standard_normal(n)*.10; x=filt(src,'band',[620,1050])*1.2+filt(src,'band',[1500,2100])*.9*bright+filt(src,'band',[2700,3500])*.35*bright+filt(src,'low',500)*.25; return np.tanh(x*2.2)*np.minimum(1,t*90)*np.minimum(1,(dur-t)*26)*(1-.35*u)
def eng(rev,cyl,reso,rough,sd,sec=1.2): # a looped engine
    r=np.random.default_rng(sd); fire=rev/120*cyl; k=round(sec*fire/cyl)*cyl; N=int(round(k/fire*SR)); x=np.zeros(N); amp=1+rough*r.normal(size=cyl)
    for i in range(k): p=(i+.02*r.normal())*N/k%N; j=int(p); x[j]+=amp[i%cyl]*(1+.1*r.normal())
    t=np.arange(int(.08*SR))/SR; h=sum(np.exp(-t*d)*np.sin(T2*f*t+i)*a for i,(f,d,a) in enumerate(reso)); K=np.zeros(N); K[:min(N,len(h))]=h[:N]; y=np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(K),N); y/=np.sqrt(np.mean(y*y)); nz=np.fft.irfft(np.fft.rfft(r.standard_normal(N))*bp(900,.8)(np.fft.rfftfreq(N,1/SR)),N); nz/=np.sqrt(np.mean(nz*nz)); return np.tanh((y+.25*nz)*.7)
def sfx():
    for i in range(4):
        add(f'grass{i}',imp(.10,(150+i*14,),(60,),(900,5200),46+i*4,i,.9),0,.5); add(f'dirt{i}',imp(.11,(120+i*10,230),(52,70),(400,2600),50,10+i,.8),0,.6); add(f'road{i}',imp(.08,(190+i*16,410),(70,90),(1200,4200),90,20+i,.6),0,.55); add(f'stone{i}',imp(.09,(420+i*30,960+i*40),(70,95),(1800,6000),110,30+i,.5),0,.5); add(f'wood{i}',imp(.16,(210+i*18,470+i*25,860),(34,48,60),(600,3000),90,40+i,.4),0,.65); add(f'snow{i}',imp(.15,(90,),(60,),(1400,6200),24,50+i,1.6)*np.abs(np.sin(np.arange(int(.15*SR))*.09+i)),0,.5)
        add(f'honkg{i}',honk(262*(1+.05*i),.30+.05*(i%2),60+i),0,.8); add(f'honkm{i}',honk(330*(1+.05*i),.24+.05*(i%2),70+i,1.3),0,.75); n=int(.42*SR); q=np.arange(n)/SR; add(f'whoosh{i}',filt(rng.standard_normal(n),'band',[350+60*i,3800])*np.hanning(n)**1.6+.25*np.sin(T2*(190-60*q/.42)*q)*np.hanning(n),0,.85)
        n=int(.16*SR); q=np.arange(n)/SR; add(f'peep{i}',seq((0,np.sin(T2*np.cumsum(2300+300*i+900*np.sin(np.pi*q/.16))/SR)*np.hanning(n)),(.13,np.sin(T2*np.cumsum(2500+300*i+700*np.sin(np.pi*q/.16))/SR)*np.hanning(n)*.8)),0,.5)
        n=int(.5*SR); q=np.arange(n)/SR; add(f'bump{i}',seq((0,imp(.35,(170+i*22,340+i*31,820+i*60),(16,22,30),(300,4200),40,80+i)),(.03,np.sin(T2*np.cumsum(260+i*40+240*np.sin(q*26)*np.exp(-q*5))/SR)*np.exp(-q*7)*.6),(.10,carhorn(62-i*3,.18,i%3)*.7)),0,.95)
    for i in range(2): add(f'ice{i}',imp(.3,(1900+i*300,3100),(18,26),(3000,9000),20,90+i,.8),0,.45); add(f'tin{i}',imp(.25,(330+i*40,710,1290),(18,24,34),(900,5000),70,94+i,.4),0,.6)
    for i,(m,d,k) in enumerate(((62,.32,0),(59,.42,2),(66,.22,1),(55,.6,2),(64,.14,0),(70,.18,1))): add(f'horn{i}',carhorn(m,d,k) if i<4 else seq((0,carhorn(m,d,k)),(d+.07,carhorn(m,d,k))),0,.7)
    for i in range(3): n=int(.7*SR); q=np.arange(n)/SR; add(f'knock{i}',seq((0,imp(.4,(82+i*8,165+i*12),(15,22),(200,2600),26,100+i,1.2)*1.3),(.02,np.sin(T2*np.cumsum(340+i*50+260*np.exp(-q*4)*np.sin(q*48))/SR)*np.exp(-q*5)*.55),(.05,honk(330+i*40,.3,110+i)*.8)),0,1); n=int(.9*SR); q=np.arange(n)/SR; add(f'splash{i}',filt(rng.standard_normal(n),'band',[280,5200])*np.minimum(1,q*70)*np.exp(-q*(5.5-i*.5))+sum(np.roll(np.sin(T2*np.cumsum(500+rng.random()*900+2200*q)/SR)*np.exp(-q*30)*.5,int((.1+.06*j)*SR)) for j in range(6))*np.minimum(1,q*9),0,.95); add(f'squeak{i}',np.sin(T2*np.cumsum(900+200*i+500*np.sin(np.arange(int(.12*SR))/SR*52))/SR)*np.hanning(int(.12*SR)),0,.4)
    n=int(.26*SR); q=np.arange(n)/SR; add('stroke',filt(rng.standard_normal(n),'band',[1500,6500])*np.sin(np.pi*np.minimum(1,q/.2))**.7*(.6+.4*np.sin(q*190)),0,.6); ding=lambda f,d=9:(lambda q:(np.sin(T2*f*q)+.45*np.sin(T2*2.76*f*q)*np.exp(-q*8)+.2*np.sin(T2*5.4*f*q)*np.exp(-q*20))*np.exp(-q*d))(np.arange(int(.7*SR))/SR)
    [add(f'cross{i}',seq((0,ding(f)),(.07,ding(f*1.26)),(.14,ding(f*1.5,6))),0,.6) for i,f in enumerate((784,880,988,1047,1175,1319,1397,1568,1760))]; add('crossr',seq((0,ding(392,10)*.8),(.1,ding(349,8))),0,.4); add('coin',seq((0,ding(988,12)),(.08,ding(1319,8))),0,.5); add('loaf',seq((0,ding(659,10)),(.08,ding(784,10)),(.16,ding(1047,7))),0,.55); add('item',seq((0,imp(.1,(320,640),(40,50),(500,3000),70,130,.6)),(.05,ding(1175,10)*.7)),0,.55); add('home',seq(*[(i*.08,ding(f,7)) for i,f in enumerate((784,988,1175,1568))]),0,.6)
    n=int(1.8*SR); q=np.arange(n)/SR; add('bell',sum(a*np.sin(T2*f*q)*np.exp(-q*d) for f,a,d in((698,1,2.2),(1396,.6,3),(1745,.5,4),(2094,.35,5),(2793,.25,7),(3820,.15,9))),0,.85); n=int(1.5*SR); q=np.arange(n)/SR; scr=(np.sin(T2*np.cumsum(1150-260*q+40*np.sin(q*70))/SR)+.6*np.sin(T2*np.cumsum(1730-380*q)/SR))*np.exp(-q*3.2)*np.minimum(1,q*40)*(.6+.4*np.sin(q*160)); add('gold',seq((0,scr*.55+filt(rng.standard_normal(n),'band',[900,4200])*np.exp(-q*5)*.35),(.30,honk(196,.75,140,1.2)*1.2),(.32,sum(np.sin(T2*f*q)*np.exp(-q*2.2)*a for f,a in((196,1),(294,.7),(392,.6),(494,.5),(587,.4)))*.35)),0,1); add('goldend',seq((0,ding(587,7)),(.12,ding(440,6))),0,.45)
    add('shove0',seq((0,imp(.2,(130,240),(28,36),(300,2200),40,150)),(.04,honk(420,.18,151))),0,.85); add('shove1',seq((0,imp(.2,(140,260),(28,36),(300,2200),40,152)),(.04,honk(480,.16,153))),0,.85); n=int(1.4*SR); q=np.arange(n)/SR; add('siren',sum(np.sin(T2*np.cumsum(f+f*.22*np.sin(q*4.5))/SR) for f in(440,554))*np.minimum(1,q*8)*np.minimum(1,(1.4-q)*6),0,.5); add('truckhorn',seq((0,carhorn(43,.55,2)),(.7,carhorn(43,.9,2))),0,1); n=int(.95*SR); q=np.arange(n)/SR; ph=np.cumsum(16+34*np.minimum(1,q*1.2)**2)/SR; add('rev',np.tanh(filt(np.maximum(0,np.sin(T2*ph))**6*1.0+.3*rng.standard_normal(n)*np.maximum(0,np.sin(T2*ph))**4,'band',[60,1600])*6)*np.minimum(1,q*20),0,.8); n=int(.6*SR); q=np.arange(n)/SR; add('screech',(np.sin(T2*np.cumsum(1250-200*q+50*np.sin(q*90))/SR)+.5*np.sin(T2*np.cumsum(1870-300*q)/SR))*np.exp(-q*5)*np.minimum(1,q*50)+filt(rng.standard_normal(n),'band',[1500,4000])*np.exp(-q*7)*.4,0,.5)
    add('gate',imp(.18,(540,1180,2050),(40,55,70),(900,5000),80,160,.5),0,.4); add('slip',filt(rng.standard_normal(int(.25*SR)),'band',[2600,8000])*np.hanning(int(.25*SR)),0,.35); n=int(.7*SR); q=np.arange(n)/SR; add('sink',sum(np.roll(np.sin(T2*np.cumsum(180+60*j+500*q)/SR)*np.exp(-q*18),int(.07*j*SR)) for j in range(7))*np.minimum(1,(.7-q)*6),0,.7); add('tie',seq(*[(i*.16,carhorn(m,.13 if i<3 else .5,0)) for i,m in enumerate((60,60,60,67))]),0,.8); add('rush',seq((0,ding(880,12)),(.12,ding(880,12)),(.24,ding(1175,7)),(.02,carhorn(57,.3,1)*.5)),0,.7); add('tick',imp(.05,(2400,3600),(120,150),(3000,9000),300,170,.5),0,.4); add('flip',seq(*[(i*.13,imp(.08,(1500,),(70,),(2000,6000),150,171,.3)) for i in range(4)]),0,.4); add('medal',seq(*[(i*.09,ding(f,6)) for i,f in enumerate((1047,1319,1568,2093))],(.0,CR[:int(1.2*SR)]*.25)),0,.65); add('life',seq(*[(i*.10,ding(f,7)) for i,f in enumerate((784,1047,1319))]),0,.6)
    add('move',imp(.05,(900,1500),(110,140),(1500,6000),240,180,.5),0,.35); add('select',seq((0,imp(.06,(620,1240),(70,90),(1000,5000),180,181,.6)),(.03,filt(rng.standard_normal(int(.14*SR)),'band',[1500,6000])*np.hanning(int(.14*SR))*.7)),0,.5); add('back',seq((0,imp(.06,(520,980),(70,90),(900,4000),180,182,.6)),(.05,imp(.07,(390,760),(60,80),(800,3500),180,183,.5))),0,.45); add('deny',seq((0,carhorn(50,.09,2)),(.12,carhorn(47,.12,2))),0,.35); add('start',seq((0,honk(262,.28,60)),(.34,honk(345,.24,71,1.3)),(.66,carhorn(62,.4,0)*.8)),0,.85); add('count',ding(523,14),0,.4); add('go',seq((0,carhorn(67,.5,0))),0,.7)
    add('L_tractor',eng(1050,2,((95,22,1),(210,40,.6),(620,120,.25)),.22,1),1,.8); add('L_car',eng(2700,4,((150,50,1),(420,90,.5),(1100,200,.2)),.08,2),1,.55); add('L_truck',eng(1500,6,((70,24,1),(160,40,.7),(520,110,.3)),.12,3),1,.85); add('L_small',eng(4200,1,((240,60,1),(720,120,.6),(1900,260,.3)),.05,4),1,.5); add('L_fast',eng(5200,6,((190,60,1),(560,110,.8),(1800,260,.4)),.06,5),1,.6); N=int(1.5*SR); t=np.arange(N)/SR; add('L_hum',sum(np.sin(T2*round(f*1.5)/1.5*t)*a for f,a in((118,1),(236,.6),(472,.3),(944,.12)))*(.9+.1*np.sin(T2*6*t))+loopnoise(1.5,bp(1500,.6))*2,1,.4); c=np.zeros(N); [c.__setitem__(slice(i*N//9,i*N//9+1400),c[i*N//9:i*N//9+1400]+np.exp(-np.arange(1400)/300)*np.sin(np.arange(1400)*(.12+.02*(i%3)))) for i in range(9)]; add('L_cart',c+loopnoise(1.5,bp(500,.6))*3,1,.5); add('L_water',loopnoise(5,bp(700,1.0))*(.7+.4*per(5,9,3))+loopnoise(5,bp(2600,.7))*.6*per(5,14,4),1,.6)
    N=8*SR; j=loopnoise(8,bp(300,.8))*.02; r=np.random.default_rng(4)
    for i in range(30):
        a=int(r.random()*(N-SR)); m=int((.05+.12*r.random())*SR); q=np.arange(m)/SR; f0=2200+2600*r.random(); s=np.sin(T2*(f0*q+(r.random()-.4)*7000*q*q))*np.hanning(m)*(.15+.5*r.random())
        for w in range(1+int(r.random()*5)): b=a+w*int(m*1.4); j[b:b+m]+=s[:max(0,min(m,N-b))]
    add('A_birds',j,1,.35); add('A_rain',loopnoise(5,bp(4200,.8))*(.8+.2*per(5,9,9))+loopnoise(5,bp(700,.6))*.4,1,.5); add('A_city',loopnoise(6,bp(210,.8))*(.6+per(6,6,2))+loopnoise(6,bp(900,.6))*.25*per(6,11,6),1,.5); add('A_wind',loopnoise(7,bp(420,.7))*(.3+per(7,5,7))+loopnoise(7,bp(1300,.35))*.5*per(7,4,8)**2,1,.55); c=np.zeros(6*SR)
    for i in range(110): f0=r.uniform(170,420); a=int(r.random()*len(c)); m=int(r.uniform(.3,1.2)*SR); q=np.arange(m)/SR; ph=np.cumsum(f0*(1+.04*np.sin(T2*5*q+i)+.15*np.sin(np.pi*q/q[-1])))/SR; v=sum(np.sin(T2*ph*h)*np.exp(-((h*f0-r.uniform(600,1100))/500)**2) for h in range(1,9))*np.hanning(m); ix=(np.arange(m)+a)%len(c); c[ix]+=v*r.random()
    add('A_crowd',c+loopnoise(6,bp(900,.7))*np.std(c)*14,1,.5); e=np.r_[np.linspace(0,1,int(.15*SR)),np.ones(int(.5*SR)),np.linspace(1,0,int(1.1*SR))]; add('cheer',c[:len(e)]*e*1.3+loopnoise(len(e)/SR+.01,bp(1500,.7))[:len(e)]*e*np.std(c)*34,0,.7); add('aww',c[SR:SR+len(e)]*e*np.exp(-np.arange(len(e))/SR*1.2),0,.4)
    pos=0; parts=[]; gap=int(.06*SR)
    for n,x,l in SB: pad=int(.03*SR) if l else 0; y=np.concatenate([x[-pad:],x,x[:pad]]) if l else x; meta['sfx'][n].update(o=round((pos+pad)/SR,5),d=round(len(x)/SR,5)); parts+=[y,np.zeros(gap)]; pos+=len(y)+gap
    meta['bank']=enc('bank',np.concatenate(parts),0,'128k'); print('sfx',len(SB),meta['bank'],flush=True)
if __name__=='__main__':
    w=sys.argv[1:] or [*P,'st','sfx']
    if 'sfx' in w: meta['sfx']={}
    for n in w: stings() if n=='st' else sfx() if n=='sfx' else piece(n)
    json.dump(meta,open(META,'w')); print({f:os.path.getsize(OUT+f)//1024 for f in sorted(os.listdir(OUT))})
