# Sunless Atlas. Produced by Jack Orville Rose Jr. Writes and performs the score on real recorded instruments, then makes every sound effect.
import numpy as np, os, re, glob, subprocess, sys, wave
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
SR=44100; VS='/home/claude/work/vsco/'; OUT='/home/claude/work/sunless/public/audio/'; os.makedirs(OUT,exist_ok=True); rng=np.random.RandomState(3)
NOTE={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def load(p):
    if p.endswith('.mp3'):
        raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout; return np.frombuffer(raw,'<f4').reshape(-1,2).copy()
    try: sr,x=wavfile.read(p)
    except Exception:
        raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout; return np.frombuffer(raw,'<f4').reshape(-1,2).copy()
    x=x.astype(np.float32)/(32768. if x.dtype==np.int16 else 2147483648. if x.dtype==np.int32 else 1.); x=x[:,None].repeat(2,1) if x.ndim==1 else x[:,:2]
    if sr!=SR: from math import gcd; g=gcd(sr,SR); x=resample_poly(x,SR//g,sr//g,axis=0)
    return x.astype(np.float32)
def f0(x):
    s=x[int(.12*SR):int(.12*SR)+16384].mean(1); s=s-s.mean(); S=np.abs(np.fft.rfft(s*np.hanning(len(s)),65536)); ac=np.fft.irfft(S**2); lo,hi=int(SR/2100),int(SR/32); k=lo+np.argmax(ac[lo:hi]*np.linspace(1,.72,hi-lo)); return SR/k
class Inst:
    def __init__(s,pat,trim=True,maxlen=9,oct=0):
        s.n={}
        for p in sorted(glob.glob(VS+pat)):
            m=re.search(r'_([A-G])(#?)(-?\d)_',os.path.basename(p)) or re.search(r'_([A-G])(#?)(-?\d)\.wav',os.path.basename(p))
            if not m: continue
            x=load(p); nm=12*(int(m[3])+1+oct)+NOTE[m[1]]+(1 if m[2] else 0)
            if trim: a=np.abs(x).max(1); i=np.argmax(a>a.max()*.02); x=x[max(0,i-100):]
            x=x[:int(maxlen*SR)]; x=x/(np.abs(x[:SR]).max()+1e-6)*.7; s.n[nm]=x
        ks=sorted(s.n); d=[round(12*np.log2(f0(s.n[k])/(440*2**((k-69)/12)))/12) for k in ks if 45<=k<=84]; sh=int(np.median(d))*12 if d else 0
        if sh: s.n={k+sh:v for k,v in s.n.items()}
        print(pat.split('/')[-2],len(s.n),'octave shift',sh,min(s.n),max(s.n),flush=True)
    def note(s,m,dur,vel=1,rel=.35,atk=0):
        k=min(s.n,key=lambda q:abs(q-m)); r=2**((m-k)/12); x=s.n[k]; n=int(min((dur+rel)*SR,(len(x)-2)/r)); i=np.arange(n)*r; j=i.astype(int); f=(i-j)[:,None].astype(np.float32); y=x[j]*(1-f)+x[j+1]*f; e=np.ones(n,np.float32); q=min(int(rel*SR),n); e[-q:]*=np.linspace(1,0,q)**1.6
        if atk: a=min(n,int(atk*SR)); e[:a]*=np.linspace(0,1,a)
        return y*e[:,None]*vel
def lp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),output='sos'),x,axis=0)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x,axis=0)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a/(SR/2),b/(SR/2)],'band',output='sos'),x,axis=0)
def cave(sec=3.4,bright=4200,pre=.028):
    n=int(sec*SR); t=np.arange(n)/SR; x=rng.randn(n,2)*np.exp(-t*6.9/sec)[:,None]; x=lp(x,bright)*.6+lp(x,bright*.35)*.9
    for d,g in ((.041,.5),(.067,.42),(.103,.36),(.151,.3),(.212,.24)): i=int(d*SR); x[i,rng.randint(2)]+=g*14
    x[:int(.008*SR)]*=.2; return np.concatenate([np.zeros((int(pre*SR),2)),x]).astype(np.float32)/np.sqrt((x**2).sum())*1.5
def mp3(name,x,br='112k'):
    p=OUT+name+'.wav'; x=np.clip(x,-1,1); wavfile.write(p,SR,(x*32767).astype(np.int16)); subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-codec:a','libmp3lame','-b:a',br,OUT+name+'.mp3'],check=True); os.remove(p)
MODES={'maj':[0,2,4,5,7,9,11],'lyd':[0,2,4,6,7,9,11],'dor':[0,2,3,5,7,9,10],'min':[0,2,3,5,7,8,10],'har':[0,2,3,5,7,8,11],'phd':[0,1,4,5,7,8,10],'mix':[0,2,4,5,7,9,10]}
class Song:
    def __init__(s,bpm,beats,root,mode,ir,wet=.3,swing=0): s.b=60/bpm; s.L=int(beats*s.b*SR); s.beats=beats; s.root=root; s.m=MODES[mode]; s.ir=ir; s.wet=wet; s.lay={}
    def deg(s,d,o=0): return s.root+12*(o+d//7)+s.m[d%7]
    def put(s,lay,t,y,pan=0,wet=1):
        B=s.lay.setdefault(lay,[np.zeros((s.L+SR*12,2),np.float32) for _ in range(2)]); i=int((t%s.beats)*s.b*SR); g=np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)],np.float32)*1.25; n=min(len(y),len(B[0])-i); B[0][i:i+n]+=y[:n]*g; B[1][i:i+n]+=y[:n]*g*wet
    def out(s,name,gains):
        tot=None; R={}
        for l,(d,w) in s.lay.items():
            x=d+fftconvolve(w,s.ir,axes=0)[:len(d)]*s.wet; y=x[:s.L].copy(); k=s.L
            while k<len(x): n=min(s.L,len(x)-k); y[:n]+=x[k:k+n]; k+=s.L
            R[l]=y*gains[l]
        mix=sum(R.values()); g=.80/np.abs(mix).max(); rms=np.sqrt((mix*g)[:].mean(1).std()**2); 
        for l,y in R.items(): y=np.tanh(y*g*1.25)/1.1; pad=int(.25*SR); mp3(f'{name}_{l}',np.concatenate([y[-pad:],y,y[:pad]])); 
        print(name,round(s.L/SR,2),'s','layers',list(R),'rms',round(float(rms),3),flush=True); LOOP[name]=[round(.125,3),s.L/SR]
LOOP={}
def compose():
    H=Inst('Strings/Harp/*.wav'); G=Inst('Percussion/Glock/*.wav',maxlen=4); M=Inst('Percussion/Marimba/*.wav',maxlen=3); C=Inst('Strings/Cello Section/susvib/*.wav',maxlen=7); V=Inst('Strings/Violin Section/susVib/*.wav',maxlen=7); F=Inst('Woodwinds/Flute/susvib/*.wav',maxlen=6); P=Inst('Strings/Solo Contrabass/Pizz/*.wav',maxlen=3,oct=1); T=Inst('Strings/Viola Section/trem/*.wav',maxlen=6)
    tp=[load(p) for p in sorted(glob.glob(VS+'Percussion/Timpani/Timpani[1-5]_Hit_v3_rr1*.wav'))]; tl=[load(p) for p in sorted(glob.glob(VS+'Percussion/Timpani/Timpani[1-5]_Hit_v1_rr1*.wav'))]; bell=[load(p) for p in sorted(glob.glob(VS+'Miscellania Raw/Misc 2/NepaleseBells/fx1_short*.wav'))[:6]]; gong=load(VS+'VSCO 1 Percussion/varMetal/Gong/gong/hit_light2.mp3')
    IR=cave(3.6); BIG=cave(5.2,3600); SM=cave(2.2,5200)
    def drip(t0=0): n=int(.5*SR); t=np.arange(n)/SR; f=rng.uniform(700,1500)*(1+.5*np.exp(-t*60)); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*24))[:,None].repeat(2,1).astype(np.float32)*.12
    def shaker(v=.1,d=.06): n=int(d*SR); return hp(rng.randn(n,2).astype(np.float32),5200)*np.exp(-np.arange(n)/n*5)[:,None].astype(np.float32)*v
    def arp(s,lay,ch,pat,step,o=0,vel=.5,inst=H,dur=2.6,pan=.25):
        for bar,c in enumerate(ch):
            for i,p in enumerate(pat):
                if p is None: continue
                t=bar*s.bar+i*step; s.put(lay,t+rng.uniform(-.012,.012),inst.note(s.deg(c+p,o),dur,vel*rng.uniform(.8,1.08)*(1.12 if i==0 else 1)),pan*np.sin(i*1.3))
    def pad(s,lay,ch,vo,o=-1,vel=.16,inst=C,pan=0):
        for bar,c in enumerate(ch):
            for j,p in enumerate(vo): s.put(lay,bar*s.bar-.1,inst.note(s.deg(c+p,o),s.bar*s.b*1.02,vel,rel=.9,atk=.7),pan+(j-1)*.35)
    def tune(s,lay,notes,inst=F,o=1,vel=.3,pan=.1,atk=.05,leg=1.02):
        t=0
        for d,l in notes:
            if d is not None: s.put(lay,t+.01,inst.note(s.deg(d,o),l*s.b*leg,vel*rng.uniform(.9,1.05),rel=.3,atk=atk),pan)
            t+=l
        return t
    # the "line" motif: up a second, a leap to the fifth, and a fall. Every place bends it its own way
    # 1 Sinkhole: morning, 6/8, D lydian
    s=Song(96,48,50,'lyd',IR,.30); s.bar=3; ch=[0,0,4,4,5,5,1,1,0,0,2,2,3,3,4,4]; arp(s,'1',ch,[0,4,7,9,11,9],.5,0,.42); pad(s,'1',ch[::2] and ch,[0,4],-1,.10)
    tune(s,'1',[(0,1),(1,1),(4,2.5),(None,1.5),(3,1),(2,1),(1,3),(None,1),(5,1),(4,1),(2,2),(1,1),(0,3),(None,2),(2,1),(4,1),(6,2),(5,1),(4,2),(2,1),(3,1),(2,1),(1,1),(2,3),(None,2),(4,1),(1,1),(0,4)],F,1,.26)
    for b,c in enumerate(ch): s.put('2',b*3,P.note(s.deg(c,-1),1.2,.62)); s.put('2',b*3+2,P.note(s.deg(c+4,-1),.7,.4)); [s.put('2',b*3+i*.5,M.note(s.deg(c+q,1),.6,.20),.4) for i,q in enumerate([0,2,4,2,7,4])]
    pad(s,'3',ch,[0,2,4],0,.13,T); [s.put('3',b*1.5,tl[b%2]*.55) for b in range(32)]; [s.put('3',b*.5+.25,shaker(.09)) for b in range(96)]; s.out('sink',{'1':1,'2':.9,'3':.8})
    # 2 Gypsum Hall: E dorian, glass and dust
    s=Song(84,64,52,'dor',SM,.34); s.bar=4; ch=[0,3,0,3,5,4,0,0,2,3,5,4,3,1,0,0]; arp(s,'1',ch,[0,4,7,9,8,7,4,2],.5,0,.40); arp(s,'1',ch,[None,11,None,14,None,13,None,11],.5,0,.16,G,2,.6); pad(s,'1',ch,[0,4],-1,.08)
    tune(s,'1',[(4,1.5),(5,.5),(8,2),(7,1),(5,1),(4,2),(None,2),(3,1),(4,1),(6,1.5),(5,.5),(4,2),(2,2),(None,2),(4,1.5),(5,.5),(8,2),(9,1),(8,1),(7,2),(5,2),(4,1),(3,1),(2,1),(1,1),(0,4),(None,2)],V,0,.17,-.2,.25)
    for b,c in enumerate(ch): [s.put('2',b*4+t,P.note(s.deg(c+q,-1),.8,v)) for t,q,v in ((0,0,.6),(1.5,4,.4),(2.5,7,.45))]; [s.put('2',b*4+i*.5+.25,M.note(s.deg(c+q,1),.4,.16),-.4) for i,q in enumerate([4,2,7,4,2,4,7,9])]
    pad(s,'3',ch,[0,2,4],0,.12,T); [s.put('3',b*2,tl[(b*3)%3]*.6) for b in range(32)]; [s.put('3',b*.5,shaker(.10 if b%2 else .05)) for b in range(128)]; [s.put('3',b*8+7,G.note(s.deg(7+b%3,2),1.5,.25),.5) for b in range(8)]; s.out('gyp',{'1':1,'2':.9,'3':.85})
    # 3 Underground Lake: slow water, F sharp minor
    s=Song(66,48,54,'min',BIG,.52); s.bar=4; ch=[0,5,3,4,0,5,1,4,0,5,3,0]; arp(s,'1',ch,[0,4,7,9,11,14,11,9],.5,-1,.46,H,3.6,.5); pad(s,'1',ch,[0,4,9],-1,.13)
    tune(s,'1',[(0,2),(1,1),(4,3),(3,2),(2,4),(None,2),(1,1),(2,1),(5,3),(4,1),(2,4),(None,2),(0,2),(1,1),(4,3),(6,2),(5,3),(4,1),(2,2),(1,2),(0,6)],C,1,.24,-.1,.2); [s.put('1',rng.uniform(0,48),drip(),rng.uniform(-.9,.9),2.5) for _ in range(26)]
    for b,c in enumerate(ch): s.put('2',b*4,P.note(s.deg(c,-1),2.5,.6)); s.put('2',b*4+2.5,P.note(s.deg(c+4,-1),1.2,.35)); [s.put('2',b*4+i,G.note(s.deg(c+q,1),2,.14),.5) for i,q in enumerate([7,4,9,8])]
    pad(s,'3',ch,[0,2,4],0,.15,T); [s.put('3',b*2,tl[b%2]*.7) for b in range(24)]; tune(s,'3',[(7,2),(8,2),(11,3),(9,1)]*6,V,0,.10,.3,.4); s.out('lake',{'1':1,'2':.85,'3':.9})
    # 4 Bat Cathedral: a crooked waltz, C harmonic minor
    s=Song(118,72,48,'har',BIG,.36); s.bar=3; ch=[0,0,4,4,0,0,3,3,5,5,1,1,4,4,0,0,3,3,0,0,5,1,4,0]; arp(s,'1',ch,[0,None,4,7,None,9],.5,0,.44,H,2.2); [s.put('1',b*3+t,M.note(s.deg(c+q,1),.8,.2),.4) for b,c in enumerate(ch) for t,q in ((1,2),(2,4))]; pad(s,'1',ch,[0,4],-1,.09)
    tune(s,'1',[(4,2),(5,1),(7,3),(6,2),(4,1),(5,3),(4,2),(2,1),(3,2),(1,1),(0,3),(None,3),(7,2),(8,1),(9,3),(8,2),(7,1),(6,3),(5,1),(4,1),(3,1),(4,2),(6,1),(7,6),(9,1),(8,1),(7,1),(5,3),(4,1),(3,1),(1,1),(2,3),(None,3)],V,0,.19,.15,.10)
    for b,c in enumerate(ch): s.put('2',b*3,P.note(s.deg(c,-1),1,.66)); [s.put('2',b*3+t,P.note(s.deg(c+q,0),.4,.32),.2) for t,q in ((1,2),(2,4))]; b%4==0 and s.put('2',b*3,bell[b//4%6]*.35,.5,2)
    pad(s,'3',ch,[0,2,4],0,.14,T); [s.put('3',b*3,tp[b%2]*.6) for b in range(24)]; [s.put('3',b*3+t,tl[1]*.45) for b in range(24) for t in (1.5,2.25)]; [s.put('3',b*.5+.25,shaker(.08)) for b in range(144)]; s.out('bat',{'1':1,'2':.9,'3':.85})
    # 5 Desert Spring: D, hand drums and heat
    s=Song(104,64,50,'phd',SM,.26); s.bar=4; ch=[0,0,1,0,0,3,1,0,3,3,0,0,6,1,0,0]; arp(s,'1',ch,[0,7,4,None,8,7,None,4],.5,0,.46,H,1.8)
    tune(s,'1',[(4,1),(5,.5),(4,.5),(2,1),(1,1),(0,3),(None,1),(1,.5),(2,.5),(4,1),(5,1),(7,1),(5,.5),(4,.5),(5,3),(None,.0),(7,1),(8,.5),(7,.5),(5,1),(4,1),(2,1.5),(1,.5),(2,2),(4,.5),(2,.5),(1,1),(0,1),(1,1),(0,3),(None,1),(7,2),(5,1),(4,1),(8,2),(7,2),(5,1),(4,1),(2,1),(1,1),(0,6),(None,2)],F,1,.27,-.15)
    def hand(f,v): n=int(.35*SR); t=np.arange(n)/SR; return ((np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*50))/50))*np.exp(-t*13)+rng.randn(n)*np.exp(-t*110)*.35)*v)[:,None].repeat(2,1).astype(np.float32)
    for b in range(16):
        for t,f,v in ((0,82,.5),(1,190,.2),(1.5,82,.34),(2.5,82,.42),(3,190,.26),(3.5,240,.16)): s.put('2',b*4+t,hand(f,v),.1,.4)
        s.put('2',b*4,P.note(s.deg(ch[b],-1),1.4,.55)); s.put('2',b*4+2.5,P.note(s.deg(ch[b]+4,-1),.9,.4))
    pad(s,'2',ch,[0,4],-1,.10); pad(s,'3',ch,[0,4,7],0,.13,T); [s.put('3',b*.25,shaker(.12 if b%4==2 else .05)) for b in range(256)]; [s.put('3',b*2+q,tl[1]*.5) for b in range(32) for q in (0,.75)]; s.out('spring',{'1':1,'2':.9,'3':.8})
    # 6 Moonmilk: light feet, G
    s=Song(116,64,55,'maj',IR,.36); s.bar=4; ch=[0,5,3,4,0,2,3,4,5,3,0,4,3,4,0,0]; arp(s,'1',ch,[0,4,7,9,11,9,7,4],.5,0,.36,H,2); arp(s,'1',ch,[None,7,None,9,None,11,None,7],.5,1,.15,G,1.6,.5); tune(s,'1',[(0,.5),(1,.5),(4,1.5),(2,.5),(1,1),(None,4),(2,.5),(4,.5),(7,1.5),(5,.5),(4,1),(None,4)]*4,F,1,.22)
    for b,c in enumerate(ch): [s.put('2',b*4+t,P.note(s.deg(c+q,-1),.5,.5)) for t,q in ((0,0),(1.5,4),(2,7),(3,4))]; [s.put('2',b*4+i*.5+.25,M.note(s.deg(c+q,1),.4,.18),-.4) for i,q in enumerate([4,7,2,4,7,9,7,4])]
    pad(s,'3',ch,[0,2,4],0,.11,T); [s.put('3',b*.5,shaker(.08)) for b in range(128)]; [s.put('3',b*2,tl[2]*.4) for b in range(32)]; s.out('milk',{'1':1,'2':.9,'3':.8})
    # menu: the motif at rest
    s=Song(70,48,50,'maj',BIG,.46); s.bar=4; ch=[0,4,5,3,0,2,3,4,5,3,1,4]; arp(s,'1',ch,[0,4,7,9,11,9,8,7],.5,0,.42,H,3.4); pad(s,'1',ch,[0,4,9],-1,.12); tune(s,'1',[(0,1),(1,1),(4,4),(None,2),(3,1),(2,1),(1,4),(None,2),(0,1),(1,1),(4,2),(7,3),(5,1),(4,4),(2,2),(1,1),(2,1),(0,6),(None,2),(4,1),(5,1),(4,4)],C,1,.24,-.1,.2); [s.put('1',rng.uniform(0,48),drip(),rng.uniform(-.9,.9),2) for _ in range(16)]; s.out('menu',{'1':1})
    # chase and boss: 132 beats a minute, the collapse falls on the beat
    for nm,root,mode,prog in (('chase',50,'min',[0,0,5,5,3,3,4,4,0,0,2,2,5,3,4,4]),('boss',48,'har',[0,0,0,1,0,0,5,4,3,3,0,0,1,1,4,4])):
        s=Song(132,64,root,mode,SM,.22); s.bar=4; ch=prog
        for b,c in enumerate(ch): [s.put('1',b*4+i*.5,P.note(s.deg(c+q,-1),.35,.62 if i%2==0 else .42)) for i,q in enumerate([0,0,7,0,4,0,7,6])]; [s.put('1',b*4+t,tp[q]*v) for t,q,v in ((0,0,.75),(1.5,0,.5),(2,1,.7),(3,0,.55),(3.5,1,.55))]; [s.put('1',b*4+i*.25,M.note(s.deg(c+q,1),.25,.17),.4) for i,q in enumerate([0,4,7,4]*4)]; b%4==0 and s.put('1',b*4,gong*.28,0,.6)
        arp(s,'1',ch,[0,4,7,11,9,7,4,2],.5,0,.42,H,1.2); pad(s,'1',ch,[0,2,4],0,.15,T); [s.put('1',b*.5,shaker(.12 if b%2 else .06)) for b in range(128)]
        tune(s,'1',([(0,1),(1,.5),(4,2.5),(3,1),(2,1),(1,2),(None,0),(2,1),(3,.5),(6,2.5),(5,1),(4,1),(2,2)]*4) if nm=='chase' else ([(7,1.5),(6,.5),(5,1),(4,1),(7,1.5),(8,.5),(6,2),(4,1.5),(3,.5),(1,1),(2,1),(0,4)]*4),V,0,.22,-.15,.06); s.out(nm,{'1':1})
    # victory, sad and happy ending pieces
    s=Song(108,20,50,'maj',IR,.34); s.bar=4; [s.put('1',i*.25,H.note(s.deg(d,0),2.5,.5),(i%5-2)*.2) for i,d in enumerate([0,2,4,7,9,11,14,16,18,21])]; tune(s,'1',[(None,2.5),(4,.5),(5,.5),(8,1.5),(7,.5),(9,.5),(11,4)],V,0,.26); [s.put('1',2.5+t,P.note(s.deg(q,-1),1.2,.6)) for t,q in ((0,0),(1,3),(2,4),(3,0))]; [s.put('1',t,tp[q]*.6) for t,q in ((2.5,1),(5.5,0))]; pad(s,'1',[0,0],[0,2,4],0,.12,V); [s.put('1',5.5+i*.12,G.note(s.deg(d,1),2,.24),.4) for i,d in enumerate([0,2,4,7])]; d,w=s.lay['1']; x=(d+fftconvolve(w,IR,axes=0)[:len(d)]*.34)[:int(9.5*SR)]; x*=np.minimum(1,np.linspace(9.5/2.5,0,len(x)))[:,None]; mp3('victory',x/np.abs(x).max()*.85)
    s=Song(60,64,50,'maj',BIG,.5); s.bar=4; ch=[0,4,5,3,0,4,3,3,5,2,3,4,3,4,0,0]; arp(s,'1',ch,[0,4,7,9,11,14,11,9],.5,0,.44,H,3.6); pad(s,'1',ch,[0,4,9],-1,.14); pad(s,'1',ch[8:],[0,2,4],0,.0,V); tune(s,'1',[(0,1),(1,1),(4,4),(None,2),(3,1),(2,1),(1,4),(None,2),(0,1),(1,1),(4,2),(7,4),(5,2),(4,2),(3,4),(4,1),(5,1),(9,4),(8,2),(7,2),(6,1),(5,1),(4,4),(3,1),(5,1),(7,3),(8,1),(7,8)],V,0,.24,-.1,.15); s.out('end',{'1':1})
    import json; json.dump(LOOP,open(OUT+'loops.json','w')); print(LOOP)
if __name__=='__main__' and 'sfx' not in sys.argv: compose()
