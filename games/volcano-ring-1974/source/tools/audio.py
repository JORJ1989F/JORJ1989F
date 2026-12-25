# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Writes and plays all the music (original, period funk) and makes every sound effect and engine note.
import numpy as np, subprocess, json, os, sys, random, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; OUT='/home/claude/vr74/public/assets/audio/'; os.makedirs(OUT,exist_ok=True); SFD='/home/claude/cc0/sf/FluidR3_GM/'; T2=2*np.pi; rng=np.random.default_rng(74); NM=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']
def filt(x,kind,f,o=2): return sosfilt(butter(o,np.clip(np.array(f)/(SR/2),1e-4,.999),kind,output='sos'),x)
_c={}
def note(inst,m):
    k=(inst,m)
    if k in _c: return _c[k]
    f=f'{SFD}{inst}-mp3/{NM[m%12]}{m//12-1}.mp3'; p=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout; x=np.frombuffer(p,np.float32).astype(np.float64); i=np.argmax(np.abs(x)>.004*max(1e-6,np.abs(x).max())); _c[k]=x[max(0,i-40):]; return _c[k]
def ir(sec,seed,lo=200,hi=6000): r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR; x=r.standard_normal((2,n))*np.exp(-t*6.9/sec); return np.stack([filt(c,'bandpass',[lo,hi]) for c in x])/np.sqrt(n)*3
class Stem:
    def __init__(s,bpm,bars,sw=.0): s.b=60/bpm; s.n=int(round(s.b*4*bars*SR)); s.d=np.zeros((2,s.n)); s.w=np.zeros((2,s.n)); s.sw=sw
    def put(s,x,beat,g=1,pan=0,w=.2):
        q=beat*4; f=q%1
        if abs((q%2)-1)<.01: beat+=s.sw/4
        i=int(round((beat+rng.normal()*.004)*s.b*SR))%s.n; x=x[:s.n]; ix=(np.arange(len(x))+i)%s.n
        for c,k in((0,np.cos((pan+1)*np.pi/4)*g),(1,np.sin((pan+1)*np.pi/4)*g)): s.d[c,ix]+=x*k; s.w[c,ix]+=x*k*w
    def ins(s,inst,m,beat,dur,g=1,pan=0,w=.2,cut=None,drive=0):
        x=note(inst,int(m)); n=min(len(x),int((dur*s.b+.06)*SR)); x=x[:n].copy(); r=min(n,int(.05*SR)); x[-r:]*=np.linspace(1,0,r)
        if drive: x=np.tanh(x*drive)/np.tanh(drive)*.5
        if cut: x=filt(x,'low',cut)
        s.put(x,beat,g*3.0,pan,w)
    def out(s,I): L=s.n; K=np.zeros((2,L)); K[:,:min(L,I.shape[1])]=I[:,:L]; return s.d+np.fft.irfft(np.fft.rfft(s.w)*np.fft.rfft(K),L)
# drums from maths
def kick(): n=int(.36*SR); t=np.arange(n)/SR; return (np.sin(T2*(50*t+75*(1-np.exp(-t*42))/42))*np.exp(-t*10)*1.1+filt(rng.standard_normal(n),'high',2000)*np.exp(-t*300)*.22)
def snare(g=0): n=int(.26*SR); t=np.arange(n)/SR; return (np.sin(T2*192*t)*np.exp(-t*26)*.55+np.sin(T2*331*t)*np.exp(-t*34)*.25+filt(rng.standard_normal(n),'band',[1500,8500])*np.exp(-t*(20 if not g else 46))*.62)*(1 if not g else .5)
def hat(o=0): n=int((.30 if o else .07)*SR); t=np.arange(n)/SR; x=sum(np.sign(np.sin(T2*f*t)) for f in(3170,4310,5490,6710,8030)); return filt(x*.12+rng.standard_normal(n)*.5,'high',7200)*np.exp(-t*(11 if o else 62))*.42
def conga(f,sl=0): n=int(.32*SR); t=np.arange(n)/SR; return np.sin(T2*(f*t+f*.10*(1-np.exp(-t*40))/40))*np.exp(-t*(13 if not sl else 34))*.7+filt(rng.standard_normal(n),'band',[700,3800])*np.exp(-t*110)*.35
def shaker(): n=int(.07*SR); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'band',[5200,11000])*np.sin(np.pi*np.minimum(1,t/.06))**1.5*.42
def crash(): n=int(1.9*SR); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'high',3600)*np.exp(-t*2.6)*.5
def cow(f=562): n=int(.26*SR); t=np.arange(n)/SR; return filt(np.sign(np.sin(T2*f*t))+np.sign(np.sin(T2*f*1.51*t)),'band',[450,3300])*np.exp(-t*16)*.32
KICK,SN,GH,HH,OH=kick(),snare(),snare(1),hat(),hat(1); CO=[conga(196),conga(262),conga(330,1)]; SH=shaker(); CR=crash(); CW=cow()
CH={'m7':[0,3,7,10],'m9':[0,3,7,10,14],'7':[0,4,7,10],'9':[0,4,7,10,14],'13':[0,4,10,14,21],'maj7':[0,4,7,11],'maj9':[0,4,7,11,14],'7#9':[0,4,10,15],'6':[0,4,7,9],'sus':[0,5,7,10,14]}
# each piece: tempo, swing, chords (root, kind), bass riff [(16th, step, length)], drums, chank pattern, horn hits, lead sound, rhythm of the tune
Z={
'pit':dict(bpm=106,sw=.16,ch=[(48,'9'),(48,'9'),(53,'9'),(48,'9'),(55,'9'),(53,'9'),(48,'9'),(55,'sus')],bass=[(0,0,2),(3,0,1),(4,7,1),(6,10,2),(10,12,1),(11,10,1),(12,7,2),(14,4,1),(15,5,1)],k='x..x..x...x..x..',g='..o....o.o.....o',chank='..xx..x...xx.x..',keys='electric_piano_1',lead='flute',lead2='trumpet',horn=[(0,2),(6,1),(7,2)],mel=[(0,3),(3,1),(4,2),(8,2),(10,2),(12,4)],scale=[0,2,4,5,7,9,10],perc='conga',seed=5,rev=1.2),
'lava':dict(bpm=112,sw=.06,ch=[(50,'m7'),(50,'m7'),(50,'m7'),(53,'7'),(50,'m7'),(50,'m7'),(58,'7'),(57,'7#9')],bass=[(0,0,1),(2,0,1),(3,12,1),(6,10,1),(7,12,1),(8,0,2),(11,3,1),(12,5,1),(13,6,1),(14,7,2)],k='x.x...x.x..x..x.',g='...o..o..o...o.o',chank='x.xx.xx.x.xx.xx.',keys='rock_organ',lead='tenor_sax',lead2='overdriven_guitar',horn=[(0,1),(3,1),(10,2)],mel=[(0,2),(2,1),(3,3),(8,1),(9,1),(10,2),(14,2)],scale=[0,3,5,6,7,10],perc='cow',seed=11,rev=1.0),
'palm':dict(bpm=100,sw=.22,ch=[(45,'m9'),(50,'9'),(45,'m9'),(50,'9'),(48,'maj7'),(50,'9'),(45,'m9'),(52,'7#9')],bass=[(0,0,3),(4,7,1),(6,12,2),(9,10,1),(10,7,2),(13,3,1),(14,4,2)],k='x.....x..x....x.',g='..o.o....o..o..o',chank='...x..x....x..x.',keys='marimba',lead='steel_drums',lead2='muted_trumpet',horn=[(2,2),(8,3)],mel=[(0,2),(3,2),(6,2),(8,1),(9,3),(14,2)],scale=[0,2,3,5,7,9,10],perc='jungle',seed=21,rev=1.8),
'sea':dict(bpm=118,sw=.04,ch=[(43,'m9'),(43,'m9'),(48,'m9'),(48,'m9'),(51,'maj7'),(53,'9'),(43,'m9'),(50,'7#9')],bass=[(0,0,2),(3,12,1),(4,0,1),(7,10,1),(8,0,2),(11,7,1),(12,5,1),(14,3,1),(15,2,1)],k='x...x..xx...x..x',g='...o.....o.o...o',chank='xxxxxxxxxxxxxxxx',keys='electric_piano_1',lead='string_ensemble_1',lead2='flute',horn=[(0,3),(12,1),(14,2)],mel=[(0,4),(4,2),(6,2),(8,6),(14,2)],scale=[0,2,3,5,7,9,10],perc='conga',seed=31,rev=2.0),
'crater':dict(bpm=126,sw=.03,ch=[(40,'m7'),(40,'m7'),(43,'maj7'),(45,'9'),(40,'m7'),(40,'m7'),(48,'9'),(47,'7#9')],bass=[(0,0,1),(2,12,1),(3,0,1),(5,0,1),(6,10,1),(8,0,1),(10,12,1),(11,7,1),(12,10,1),(13,11,1),(14,12,2)],k='x..x..x.x..x..x.',g='..o..o...o.o..o.',chank='x.xxx.xxx.xxx.xx',keys='clavinet',lead='overdriven_guitar',lead2='choir_aahs',horn=[(0,2),(3,1),(6,2),(14,2)],mel=[(0,3),(3,1),(4,3),(8,2),(10,1),(11,1),(12,4)],scale=[0,2,3,5,7,10],perc='cow',seed=43,rev=2.2),
'menu':dict(bpm=88,sw=.26,ch=[(53,'maj9'),(50,'m9'),(55,'m9'),(48,'13'),(53,'maj9'),(57,'m7'),(58,'maj7'),(48,'sus')],bass=[(0,0,4),(6,7,1),(7,9,1),(8,12,2),(11,7,1),(12,4,2),(15,2,1)],k='x......x..x.....',g='....o....o....o.',chank='....x..x....x...',keys='electric_piano_1',lead='vibraphone',lead2='muted_trumpet',horn=[],mel=[(0,3),(3,3),(8,2),(10,3),(14,2)],scale=[0,2,4,5,7,9,11],perc='soft',seed=52,rev=1.8)}
meter=pyln.Meter(SR); meta={'loops':{},'sfx':{}}
def enc(name,x,loop,br='112k'):
    n=x.shape[-1]; x=x if x.ndim==2 else x[None]
    if loop: p=int(.25*SR); x=np.concatenate([x[:,-p:],x,x[:,:p]],1)
    pk=np.abs(x).max(); x=x/pk*.95 if pk>.95 else x; sf.write('/tmp/a.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-c:a','libmp3lame','-b:a',br,OUT+name+'.mp3'],check=True); return round(n/SR,5)
def tune(z,R,bars,variant): # a singable line: chord notes on the strong beats, steps between, the second half answers the first
    out=[]; cur=0; motif=[R.choice([-2,-1,-1,1,1,2,0,3]) for _ in z['mel']]
    for b in range(bars):
        r,k=z['ch'][b%8]; ct=[(r%12+i)%12 for i in CH[k]]; sc=[(z['ch'][0][0]+i)%12 for i in z['scale']]; pool=[m for m in range(67+variant*3,87) if m%12 in set(sc)|set(ct)]
        if b%4==3 and variant==0: hits=z['mel'][:2]
        else: hits=z['mel'] if b%2==0 else z['mel'][:-1]
        for j,(q,l) in enumerate(hits):
            if q%8==0: c=[m for m in pool if m%12 in ct]; tgt=(cur if cur else 74); m=min(c,key=lambda v:abs(v-tgt)+(v-76)**2*.012+R.random())
            else: i=min(range(len(pool)),key=lambda i:abs(pool[i]-cur)); st=motif[j%len(motif)]*(1 if (b//2)%2==0 else -1); m=pool[max(0,min(len(pool)-1,i+st))]
            cur=m; out.append((b*4+q/4,m,l/4))
    return out
def piece(nm):
    z=Z[nm]; R=random.Random(z['seed']); bars=16; I=ir(z['rev'],z['seed']); S=[Stem(z['bpm'],bars,z['sw']) for _ in range(3)]; A,B,C=S; mel=tune(z,R,8,0); mel2=tune(z,R,8,1); soft=nm=='menu'
    for b in range(bars):
        r,k=z['ch'][b%8]; ch=[r%12+i for i in CH[k]]; fill=b%8==7; t0=b*4; low=r if r<=50 else r-12
        for q in range(16):
            t=t0+q/4
            if z['k'][q]=='x' and not(fill and q>11): A.put(KICK,t,.85,0,.03)
            if q in(4,12): A.put(SN,t,.62 if not soft else .34,0,.18)
            if z['g'][q]=='o': A.put(GH,t,.16*(.7+.6*R.random()),.05,.1)
            if not soft or q%2==0: A.put(HH,t,(.30 if q%4==0 else .20 if q%2==0 else .11)*(1 if not soft else .7),.25,.04)
            if q==14 and b%2: A.put(OH,t,.24,.25,.08)
            if fill and q>=12: A.put(SN if q%2 else CO[1],t,.42+.06*(q-12),-.1,.2)
        if b%8==0: A.put(CR,t0,.22,-.3,.3)
        for q,s,l in z['bass']:
            if fill and q>10: continue
            m=low+s; m=m if m<=57 else m-12; A.ins('slap_bass_1' if nm in('lava','crater','sea') else 'electric_bass_finger',m-12 if m-12>=28 else m,t0+q/4,l/4*.9,.50,0,.03)
        voic=sorted(set([(60 if nm!='palm' else 64)+(c-(60 if nm!='palm' else 64))%12 for c in ch]));
        if z['keys'] in('electric_piano_1','rock_organ'):
            for q,l in(((0,6),(7,2),(10,5)) if not soft else ((0,7),(8,3),(11,5))): [A.ins(z['keys'],m,t0+q/4,l/4,.13 if z['keys']!='rock_organ' else .075,-.25+.08*i,.35,cut=3800) for i,m in enumerate(voic)]
        else:
            for q in(0,3,6,8,11,14): [A.ins(z['keys'],m,t0+q/4,.25,.13,-.3+.12*i,.3) for i,m in enumerate(voic[q%2:q%2+3])]
        # tense: guitar, percussion, the tune
        for q in range(16):
            if z['chank'][q]=='x':
                wah=900+1500*(.5+.5*np.sin(b*1.3+q*.8)) if nm in('sea','lava','crater') else 3600; up=q%2; [B.ins('electric_guitar_muted' if (q%4 in(1,3) or nm=='sea') else 'electric_guitar_clean',m+12 if m<62 else m,t0+q/4,.16,.085*(1 if q%4==0 else .75),.45,.12,cut=wah+900) for m in voic[-3:]]
            if z['perc'] in('conga','jungle') and 'x..xx.x...xx.xx.'[q]=='x': B.put(CO[[0,1,2,1][q%4]],t0+q/4,.26,-.45,.2)
            if z['perc']=='cow' and q in(0,4,8,12,14): B.put(CW,t0+q/4,.20,.4,.15)
            if z['perc']!='soft': B.put(SH,t0+q/4,.17 if q%4==2 else .09,-.5,.05)
            if z['perc']=='jungle' and q in(3,7,10): B.ins('woodblock',[72,76,79][q%3],t0+q/4,.2,.12,.6,.35)
        for q,l in z['horn']:
            if b%2==1 or b%8==6: [B.ins('brass_section',m+(12 if m<64 else 0),t0+q/4,l/4,.11,-.15+.1*i,.3) for i,m in enumerate(voic[-3:])]
        # danger: strings, second drums, high lead
        for q in range(16): C.put(HH if q%4 else OH,t0+q/4,.20 if q%2==0 else .13,-.3,.05); (q%2==0) and C.put(CO[q//2%2],t0+q/4,.15,.5,.2)
        for q in(0,8): C.ins('taiko_drum',48,t0+q/4,1,.16,0,.3)
        top=voic[-1]+12; [C.ins('string_ensemble_1',top+d,t0+i,1.0,.10,.3-.6*(i%2),.5) for i,d in enumerate((0,1 if b%2 else 0,3 if k.startswith('m') else 2,2))]
    for t,m,l in mel: B.ins(z['lead'],m-(12 if z['lead'] in('tenor_sax','vibraphone') and m>79 else 0),t+(0),l*.95,.26 if z['lead']!='string_ensemble_1' else .20,.08,.4)
    for t,m,l in mel: (A if soft else B).ins(z['lead'],m-(12 if z['lead'] in('tenor_sax',) and m>79 else 0),t+32,l*.95,.22 if z['lead']!='string_ensemble_1' else .18,.08,.4)
    for t,m,l in mel2: C.ins(z['lead2'],m,t,l*.95,.17,-.12,.45,drive=2.2 if 'over' in z['lead2'] else 0); C.ins(z['lead2'],m,t+32,l*.95,.17,-.12,.45,drive=2.2 if 'over' in z['lead2'] else 0)
    X=[s.out(I) for s in S]; X=[np.stack([filt(c,'high',32) for c in x]) for x in X]; full=X[0]+X[1]+X[2]; g=10**((-15.5-meter.integrated_loudness(full.T))/20); pk=np.abs(full*g).max(); lim=(lambda x,f: x)
    env=np.maximum(np.abs(full[0]*g),np.abs(full[1]*g)); w=int(.006*SR); e=np.convolve(env,np.ones(w)/w,'same'); gr=np.minimum(1,.80/np.maximum(e*1.35,1e-6)); gr=np.convolve(gr,np.hanning(int(.05*SR))/np.hanning(int(.05*SR)).sum(),'same')
    for i,x in enumerate(X): meta['loops'][f'{nm}{i}']=enc(f'{nm}{i}',np.tanh(x*g*gr*.95),1)
    print(nm,'peak',round(float(pk),2),meta['loops'][nm+'0'],'s',flush=True)
def sting(nm,seq,bpm,bars,drums=1):
    s=Stem(bpm,bars+1); I=ir(1.6,9)
    for t,inst,m,l,g,p in seq: s.ins(inst,m,t,l,g,p,.35)
    if drums:
        for b in range(bars):
            for q in range(16): (q in(0,3,6,10)) and s.put(KICK,b*4+q/4,.8); (q in(4,12)) and s.put(SN,b*4+q/4,.6,0,.2); s.put(HH,b*4+q/4,.2,.2)
        s.put(CR,bars*4-4,.4,0,.4); s.put(CR,0,.4,0,.4)
    x=s.out(I); g=10**((-15-meter.integrated_loudness(x.T))/20); x=np.tanh(x*g); r=int(.8*SR); x[:,-r:]*=np.linspace(1,0,r); meta['loops'][nm]=enc(nm,x,0)
def stings():
    q=[]; 
    for b,(r,k) in enumerate([(48,'9'),(53,'9'),(58,'9'),(55,'sus'),(48,'6'),(48,'6')]):
        v=[60+(r%12+i-60)%12 for i in CH[k]][:4]
        for t,l in((0,.75),(1.5,.25),(2,1.5)) if b<4 else ((0,3.6),): q+=[(b*4+t,'brass_section',m,l,.13,-.2+.13*i) for i,m in enumerate(v)]+[(b*4+t,'trumpet',v[-1]+12,l,.16,.1)]
        q+=[(b*4+t/4,'slap_bass_1',r-12+d,.3,.5,0) for t,d in((0,0),(3,12),(6,10),(8,0),(11,7),(14,4))] if b<5 else [(b*4,'slap_bass_1',r-12,3,.5,0)]
    q+=[(i*.5,'flute',m,.5,.2,.3) for i,m in enumerate([76,79,82,84,79,81,84,87,82,86,89,91,86,91,89,86,88,91,96,96])]; sting('victory',q,112,6)
    sting('lose',[(t,'electric_piano_1',m,l,.2,p) for t,l,c in((0,1.5,(62,65,69,72)),(2,1.5,(60,64,67,71)),(4,4,(58,62,65,69))) for p,m in zip((-.3,-.1,.1,.3),c)]+[(t,'electric_bass_finger',m,2,.5,0) for t,m in((0,38),(2,36),(4,34))]+[(t,'muted_trumpet',m,l,.2,.1) for t,m,l in((0,77,1),(1,76,.5),(1.5,74,.5),(2,72,1.5),(4,69,3))],84,2,0)
    sting('award',[(b*2+t,'string_ensemble_1',m,2,.12,p) for b,c in enumerate(((60,64,67,72),(65,69,72,77),(67,71,74,79),(60,67,72,76))) for t in(0,) for p,m in zip((-.4,-.1,.2,.5),c)]+[(i*.5,'trumpet',m,.5 if i<14 else 2,.2,0) for i,m in enumerate([72,72,76,79,77,77,81,84,83,83,86,88,84,84,84])],100,2,1)
# ------------------------------------------------------------------ engines: one looped second at four speeds, pulling and coasting
def engine(kind,cyl,rough,bright,reso):
    for si,rev in enumerate((2400,4600,7200,9800) if kind!='i6' else (1800,3600,5600,7600)):
        cyc=max(1,round(rev/120*1.25)); L=int(round(cyc*120/rev*SR)); N=L; r=np.random.default_rng(si+cyl)
        for load in(1,0):
            x=np.zeros(N); amp=1+rough*r.normal(size=cyl); off=r.normal(size=cyl)*(.10 if kind!='f12' else .03)/cyl
            for c in range(cyc):
                for j in range(cyl):
                    p=((c+(j+.5)/cyl+off[j])*L/cyc)%N; i=int(p); f=p-i; a=amp[j]*(1+(.05 if load else .28)*r.normal()); x[i]+=a*(1-f); x[(i+1)%N]+=a*f
            t=np.arange(int(.05*SR))/SR; h=np.exp(-t*(420 if load else 700))*np.sin(T2*reso[0]*t)+.6*np.exp(-t*(300 if load else 520))*np.sin(T2*reso[1]*t+.4)+bright*(1 if load else .35)*np.exp(-t*900)*np.sin(T2*reso[2]*t)
            K=np.zeros(N); m=min(N,len(h)); K[:m]=h[:m]; X=np.fft.rfft(x)*np.fft.rfft(K); fq=np.fft.rfftfreq(N,1/SR); d=1/(rev/120*cyl)*.5; comb=1+.5*np.exp(-2j*np.pi*fq*.0041)+.3*np.exp(-2j*np.pi*fq*.0093); lp=1/np.sqrt(1+(fq/((5200 if load else 2100)*(1+.35*si)))**4); hp=fq**2/(fq**2+45**2); y=np.fft.irfft(X*comb*lp*hp,N); y/=np.sqrt(np.mean(y*y))
            nz=np.fft.irfft(np.fft.rfft(r.standard_normal(N))*np.exp(-((fq-900-500*si)/900)**2),N); nz/=np.sqrt(np.mean(nz*nz)); e=np.convolve(np.r_[np.abs(y),np.abs(y)],np.ones(60)/60,'same')[:N]; y=y+nz*e*(.32 if load else .20); y=np.tanh(y*(.75 if load else .5))*(.42 if load else .30); y=np.tile(y,1); meta['sfx'][f'{kind}_{si}{"n" if load else "f"}']=dict(l=1,rev=rev); SB.append((f'{kind}_{si}{"n" if load else "f"}',y,1))
SB=[]
def add(n,x,loop=0,g=1): pk=np.abs(x).max(); SB.append((n,x/pk*.8*g,loop)); meta['sfx'][n]=dict(l=loop)
def loopnoise(sec,f): N=int(sec*SR); fq=np.fft.rfftfreq(N,1/SR); return np.fft.irfft(np.fft.rfft(rng.standard_normal(N))*f(fq),N)
bp=lambda c,w:(lambda f:np.exp(-(np.log(np.maximum(f,1)/c)/w)**2))
def per(sec,k,seed=1): N=int(sec*SR); t=np.arange(N)/N; r=np.random.default_rng(seed); return .5+.5*sum(np.sin(T2*(j+1)*t+r.random()*6.28)*r.random() for j in range(k))/k*1.6
def sfx():
    engine('v8',8,.16,.5,(210,620,1900)); engine('v12',12,.07,.9,(260,980,3100)); engine('f12',12,.05,.7,(180,760,2600)); engine('i6',6,.14,.3,(160,430,1300))
    N=2*SR; t=np.arange(N)/SR; fm=np.cumsum(860+46*np.sin(T2*3*t)+30*np.sin(T2*7*t+1))/SR; sq=(np.sin(T2*fm)+.5*np.sin(T2*fm*1.503)+.35*np.sin(T2*fm*2.01))*(.6+.4*per(2,9)); add('squeal',sq*.5+loopnoise(2,bp(1500,.5))*8*np.abs(sq).mean(),1,.7)
    add('gravel',loopnoise(2,bp(1700,.9))*(1+2*(np.maximum(0,loopnoise(2,bp(60,.7)))/.004)*0+per(2,24,3)),1,.8); add('grass',loopnoise(2,bp(520,.8))*per(2,18,4),1,.7); add('snowroll',loopnoise(2,bp(900,.5))*per(2,30,6),1,.6); k=np.zeros(N); [k.__setitem__(slice(i*N//44,i*N//44+900),k[i*N//44:i*N//44+900]+np.exp(-np.arange(900)/160)*np.sin(np.arange(900)*.045)) for i in range(44)]; add('kerb',k+loopnoise(2,bp(180,.6))*2,1,.9); add('wind',loopnoise(4,bp(420,1.0))*(.4+per(4,5,7)),1,.8); add('rush',loopnoise(3,bp(1100,.9))*(.8+.3*per(3,7,8)),1,.7); add('rain',loopnoise(4,bp(4200,.8))*(.8+.2*per(4,9,9))+loopnoise(4,bp(700,.6))*.4,1,.7); add('spray',loopnoise(2,bp(3000,.7)),1,.6)
    add('sea',loopnoise(7,bp(500,1.1))*(np.maximum(0,per(7,2,5))**2+.12),1,.8); add('lava',loopnoise(5,bp(70,.8))*(.5+per(5,7,11))*3+loopnoise(5,bp(300,.5))*(per(5,30,2)>.85)*2,1,.9)
    N=6*SR; j=loopnoise(6,bp(5200,.18))*(.5+.5*np.sign(np.sin(T2*11*np.arange(N)/SR)))*.4; r=np.random.default_rng(4)
    for i in range(26): a=int(r.random()*(N-SR//2)); m=int((.06+.16*r.random())*SR); q=np.arange(m)/SR; f0=1800+2600*r.random(); s=np.sin(T2*(f0*q+(r.random()-.4)*6000*q*q))*np.hanning(m)*(.3+.7*r.random()); [j.__setitem__(slice(a+w*int(m*1.35),a+w*int(m*1.35)+m),j[a+w*int(m*1.35):a+w*int(m*1.35)+m]+s[:max(0,min(m,N-a-w*int(m*1.35)))]*.05*20*np.abs(j).mean()) for w in range(1+int(r.random()*4)) if a+w*int(m*1.35)+m<N]
    add('jungle',j,1,.6); c=np.zeros(5*SR)
    for i in range(90): f0=r.uniform(170,420); a=int(r.random()*len(c)); m=int(r.uniform(.4,1.4)*SR); q=np.arange(m)/SR; ph=np.cumsum(f0*(1+.04*np.sin(T2*5*q+i)+.15*np.sin(np.pi*q/q[-1])))/SR; v=sum(np.sin(T2*ph*h)*np.exp(-((h*f0-r.uniform(600,1100))/500)**2) for h in range(1,9))*np.hanning(m); ix=(np.arange(m)+a)%len(c); c[ix]+=v*r.random()
    add('crowd',c+loopnoise(5,bp(900,.7))*np.std(c)*18,1,.6); e=np.r_[np.linspace(0,1,int(.35*SR)),np.ones(int(1.2*SR)),np.linspace(1,0,int(1.6*SR))]; add('cheer',c[:len(e)]*e*1.3+loopnoise(len(e)/SR,bp(1300,.7))[:len(e)]*e*np.std(c)*30,0,.8)
    def imp(d,fs,dec,nf,ng,sd): n=int(d*SR); q=np.arange(n)/SR; r=np.random.default_rng(sd); return sum(np.sin(T2*f*q+r.random()*6)*np.exp(-q*dc)*a for f,dc,a in zip(fs,dec,(1,.7,.5,.4)))+filt(r.standard_normal(n),'band',nf)*np.exp(-q*ng)
    for i in range(4): add(f'crash{i}',np.tanh(imp(.8,(62+i*7,143+i*11,397+i*31,911+i*47),(9,14,16,20),(300,5200),9+i,i)*1.5),0,1); add(f'bump{i}',imp(.35,(88+i*9,205+i*13,540),(18,24,30),(200,2500),34,10+i),0,.8); add(f'pop{i}',imp(.22,(130+i*20,300+i*30),(30,40),(300,4200),30+i*6,20+i),0,.8); add(f'clack{i}',imp(.10,(820+i*90,1430+i*120,2300),(70,90,110),(900,6000),160,30+i),0,.6)
    add('scrape',(loopnoise(1.5,bp(2300,.35))+.6*loopnoise(1.5,bp(900,.3)))*(.5+.5*per(1.5,20,3)),1,.7); add('shift',imp(.14,(210,640,1700),(40,55,70),(700,5000),90,41),0,.6); add('move',imp(.07,(1250,2100),(90,120),(1500,7000),260,42),0,.4); add('select',np.r_[imp(.06,(980,1900),(80,100),(1200,6000),200,43),imp(.20,(1310,2620),(24,40),(1500,6000),120,44)],0,.6); add('back',np.r_[imp(.06,(900,1500),(80,100),(1200,6000),200,45),imp(.14,(640,1240),(32,50),(1000,5000),120,46)],0,.55); add('tick',imp(.05,(3400,5100),(170,200),(3000,9000),400,47),0,.4); add('watch',np.r_[imp(.04,(2600,4100),(140,160),(2500,9000),300,48),imp(.09,(2100,3300),(80,90),(2500,9000),240,49)],0,.6)
    n=int(1.6*SR); q=np.arange(n)/SR; add('bell',sum(a*np.sin(T2*f*q)*np.exp(-q*d) for f,a,d in((523,1,2.4),(1046,.6,3),(1308,.5,4),(1569,.35,5),(2093,.25,7),(2860,.15,9))),0,.8); add('horn',sum(np.sign(np.sin(T2*f*q[:int(.42*SR)])) for f in(392,494))*np.minimum(1,np.minimum(q[:int(.42*SR)]*60,(.42-q[:int(.42*SR)])*30)),0,.45); add('hornhi',sum(np.sign(np.sin(T2*f*q[:int(.8*SR)])) for f in(523,659,784))*np.minimum(1,np.minimum(q[:int(.8*SR)]*60,(.8-q[:int(.8*SR)])*12)),0,.5)
    n=int(4.5*SR); q=np.arange(n)/SR; [add(f'thunder{i}',filt(np.random.default_rng(60+i).standard_normal(n),'low',260+80*i,2)*np.exp(-q*(1.0+.3*i))*(.4+np.abs(np.interp(q,np.linspace(0,4.5,34),np.random.default_rng(70+i).random(34))))*np.minimum(1,q*30),0,1) for i in range(2)]
    n=int(4*SR); q=np.arange(n)/SR; x=filt(rng.standard_normal(n),'low',420)*np.exp(-q*.8)*np.minimum(1,q*6)
    for i in range(26): a=int(r.random()*2.6*SR); y=imp(.4,(55+r.random()*90,160+r.random()*200),(12,20),(150,2600),22,80+i)*r.uniform(.2,.8); x[a:a+len(y)]+=y*np.std(x)*6
    add('rockfall',x,0,1); n=int(6*SR); q=np.arange(n)/SR; add('eruption',np.tanh(filt(rng.standard_normal(n),'low',170,2)*14*np.minimum(1,q*3)*np.exp(-q*.45)+np.sin(T2*(38*q+9*np.sin(q*3)))*np.exp(-q*.6)),0,1); n=int(3.4*SR); q=np.arange(n)/SR; add('wave',filt(rng.standard_normal(n),'band',[180,5200])*np.minimum(1,q*2.2)**2*np.exp(-np.maximum(0,q-.5)*1.4),0,.9); add('hiss',filt(rng.standard_normal(int(2.4*SR)),'high',2400)*np.exp(-np.arange(int(2.4*SR))/SR*1.6),0,.6)
    n=int(.7*SR); q=np.arange(n)/SR; add('boost',filt(rng.standard_normal(n),'band',[500,4200])*np.hanning(n)+.4*np.sin(T2*(320*q+420*q*q))*np.hanning(n),0,.6); add('part',sum(np.concatenate([np.zeros(int(d*SR)),(np.sin(T2*f*q)+.4*np.sin(T2*2.76*f*q))*np.exp(-q*7),np.zeros(int((.3-d)*SR))]) for f,d in((988,0),(1319,.09),(1760,.18))),0,.6); add('cash',sum(np.concatenate([np.zeros(int(d*SR)),(np.sin(T2*f*q)+.5*np.sin(T2*1.5*f*q))*np.exp(-q*9),np.zeros(int((.3-d)*SR))]) for f,d in((1568,0),(2093,.1))),0,.55); m=int(.5*SR); q=np.arange(m)/SR; [add(f'gull{i}',sum(np.concatenate([np.zeros(int(w*.32*SR)),(lambda ph:np.sin(T2*ph)+.5*np.sin(T2*2*ph)+.3*np.sin(T2*3*ph))(np.cumsum((1150+140*i)*(1+.45*np.sin(np.pi*np.minimum(1,q/.28))))/SR)*np.hanning(m),np.zeros(int((.7-w*.32)*SR))]) for w in range(2+i%2)),0,.5) for i in range(2)]; add('flag',filt(rng.standard_normal(int(.6*SR)),'band',[200,2600])*np.abs(np.sin(np.arange(int(.6*SR))/SR*30))*np.hanning(int(.6*SR)),0,.7)
    # everything short lives in one file; the game cuts it up
    pos=0; parts=[]; gap=int(.06*SR)
    for n,x,l in SB:
        pad=int(.03*SR) if l else 0; y=np.concatenate([x[-pad:],x,x[:pad]]) if l else x; meta['sfx'][n].update(o=round((pos+pad)/SR,5),d=round(len(x)/SR,5)); parts+= [y,np.zeros(gap)]; pos+=len(y)+gap
    meta['bank']=enc('bank',np.concatenate(parts),0,'128k')
w=sys.argv[1:] or [*Z,'st','sfx']
if os.path.exists('/home/claude/vr74/src/data/audio.json'): meta=json.load(open('/home/claude/vr74/src/data/audio.json')); 
if 'sfx' in w: meta['sfx']={}
for n in w: stings() if n=='st' else sfx() if n=='sfx' else piece(n)
json.dump(meta,open('/home/claude/vr74/src/data/audio.json','w')); print({f:os.path.getsize(OUT+f)//1024 for f in sorted(os.listdir(OUT))})
