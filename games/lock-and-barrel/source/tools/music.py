# Lock and Barrel. Produced by Jack Orville Rose Jr. Original score for tuba, clarinet, bassoon, plucked strings and dripping pipes.
# Players: VSCO 2 Community Edition samples (CC0). Every tune, bass line and rhythm is written here for this game.
import numpy as np, soundfile as sf, glob, re, os, subprocess, json, sys
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
import pyloudnorm as pyln
V=os.environ.get('VSCO','dl/vsco/') # github.com/sgossner/VSCO-2-CE; SR=44100; os.makedirs('public/audio',exist_ok=True); rng=np.random.default_rng(5); NN={n:i for i,n in enumerate('C C# D D# E F F# G G# A A# B'.split())}
def f0(x):
    x=x[2000:2000+16384]; x=x-x.mean(); 
    if len(x)<8000: return 0
    n=len(x); X=np.fft.rfft(x*np.hanning(n),4*n); r=np.fft.irfft(np.abs(X)**2)[:n]; r/=r[0]+1e-9; lo=int(SR/1400); hi=int(SR/28); d=np.arange(lo,min(hi,n-2)); pk=[i for i in d if r[i]>r[i-1] and r[i]>=r[i+1]]; 
    if not pk: return 0
    m=max(r[i] for i in pk); i=next(i for i in pk if r[i]>.86*m); return SR/i
class Inst:
    def __init__(s,pat,flt=None,oct=None):
        s.S={}; 
        for f in sorted(glob.glob(V+pat)):
            b=os.path.basename(f); m=re.search(r'_([A-G]#?)(-?\d)(?=[_.])',b)
            if not m or (flt and not re.search(flt,b)): continue
            x,sr=sf.read(f); x=x.mean(1) if x.ndim>1 else x; x=resample_poly(x,SR,sr) if sr!=SR else x; a=np.abs(x); t=np.argmax(a>a.max()*.04); x=x[max(0,t-60):]; s.S.setdefault(NN[m[1]]+12*(int(m[2])+1),[]).append(x/ (a.max()+1e-9))
        if oct is None:
            o=[]
            for k,L in s.S.items():
                f=f0(L[0]); 
                if f: o.append((69+12*np.log2(f/440)-k)/12)
            oct=int(round(np.median(o))) if o else 0
        s.S={k+12*oct:v for k,v in s.S.items()}; s.i=0; print(pat[:34],'notes',min(s.S),max(s.S),'octave shift',oct,flush=True)
    def note(s,m,dur,vel=1,rel=.09,bend=0):
        k=min(s.S,key=lambda q:abs(q-m)+(.3 if q>m else 0)); L=s.S[k]; s.i+=1; x=L[s.i%len(L)]; r=2**((m-k)/12); n=int(min(dur*SR+rel*SR*4,len(x)/r-2)); p=np.arange(n)*r
        if bend: tt=np.arange(n)/SR; p=np.cumsum(r*2**(bend*np.exp(-tt*9)/12))
        p=p[p<len(x)-2]; i=p.astype(int); f=p-i; y=x[i]*(1-f)+x[i+1]*f; e=np.ones(len(y)); a=int(dur*SR)
        if a<len(y): e[a:]=np.exp(-np.arange(len(y)-a)/(rel*SR))
        return y*e*vel
def filt(x,k,f,o=2): return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
tuba=Inst('Brass/Tuba/stac/*.wav','_v2_'); tubaL=Inst('Brass/Tuba/sus/*.wav','_v2_'); clar=Inst('Woodwinds/Clarinet/stac/*.wav','_v2_'); clarL=Inst('Woodwinds/Clarinet/susLong/*.wav','_v2_'); bass=Inst('Woodwinds/Bassoon/stac/*.wav','_v2_'); piz=Inst('Strings/Violin Section/Pizz/*.wav','_v2_'); cpiz=Inst('Strings/Cello Section/pizzT/*.wav','_v2_'); harp=Inst('Strings/Harp/*.wav'); glock=Inst('Percussion/Glock/*.wav',oct=0); mar=Inst('Percussion/Marimba/*.wav',oct=0); xyl=Inst('Percussion/Xylo/*.wav',oct=0); tbn=Inst('Brass/OldTrombone/Short/*.wav','_v2_'); fall=Inst('Brass/OldTrombone/Fall/*.wav'); horn=Inst('Brass/F Horn/stac/*.wav','_v2_'); hornL=Inst('Brass/F Horn/sus/*.wav','_v2_'); trem=Inst('Strings/Cello Section/trem/*.wav','_v1_')
def one(p): x,sr=sf.read(glob.glob(V+p)[0]); x=x.mean(1) if x.ndim>1 else x; x=resample_poly(x,SR,sr) if sr!=SR else x; a=np.abs(x); t=np.argmax(a>a.max()*.05); return x[max(0,t-40):t+int(1.6*SR)]/a.max()
snr=[one(f'VSCO 1 Percussion/drums/snare/drum1/snare1_{q}.wav') for q in('f_1','f_2','ff_1','ff_2')]; snp=[one(f'VSCO 1 Percussion/drums/snare/drum1/snare1_{q}.wav') for q in('mp_1','mp_2')]; clk=[one(f'VSCO 1 Percussion/drums/snare/drum1/snare1_click{q}.wav') for q in('','2','3','4')]; bdr=[one('VSCO 1 Percussion/drums/bass/bdrum3_fff_1.wav'),one('VSCO 1 Percussion/drums/bass/bdrum3_mp_1.wav')]; tim=[one(f'Percussion/Timpani/Timpani{i}_Hit_v3_rr1_Sum.wav') for i in(1,2,3,4,5)]; tri=[one('VSCO 1 Percussion/varMetal/triangle/1/*.wav')]
def drip(f,d=.16): # a water drop landing in a pipe
    n=int(SR*.5); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(f*(1+.9*np.clip(t/.035,0,1)))/SR; x=np.sin(ph)*np.exp(-t/.035)*.8; r=sum(a*np.sin(2*np.pi*f*q*t+q)*np.exp(-t/dd) for q,a,dd in((.5,.35,d),(1.51,.22,d*.7),(2.67,.12,d*.5))); return x+r*np.clip(t/.01,0,1)*.7
def clank(f): n=int(SR*.9); t=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*q*t+q*3)*np.exp(-t/dd) for q,a,dd in((1,.5,.28),(2.76,.4,.16),(5.4,.25,.09),(8.93,.18,.05)))+filt(rng.standard_normal(n),'high',2500)*np.exp(-t/.006)*.5
def shak(): n=int(SR*.09); t=np.arange(n)/SR; return filt(rng.standard_normal(n),'band',[4200,11000])*np.minimum(1,t/.012)*np.exp(-t/.025)
def ir(sec,lo,hi,sd): r=np.random.default_rng(sd); n=int(sec*SR); t=np.arange(n)/SR; return np.stack([filt(r.standard_normal(n),'band',[lo,hi])*np.exp(-t*6.9/sec)*np.minimum(1,t/.008) for _ in(0,1)])/np.sqrt(n)*5
class Mix:
    def __init__(s,bpm,beats,sw=0): s.b=60/bpm; s.n=int(round(s.b*beats*SR)); s.beats=beats; s.dry=np.zeros((2,s.n)); s.wet=np.zeros((2,s.n)); s.sw=sw
    def at(s,b): i=np.floor(b*2)/2; f=(b-i)*2; q=np.floor(b); h=b-q; return q+(h/.5*(.5+s.sw*.167) if h<=.5 else (.5+s.sw*.167)+(h-.5)/.5*(.5-s.sw*.167))
    def put(s,x,beat,g=1,pan=0,w=.25):
        i=int(round(s.at(beat)*s.b*SR+rng.normal(0,.0025)*SR))%s.n; x=x[:s.n]; ix=(np.arange(len(x))+i)%s.n
        for c,k in((0,np.cos((pan+1)*np.pi/4)),(1,np.sin((pan+1)*np.pi/4))): s.dry[c,ix]+=x*k*g; s.wet[c,ix]+=x*k*g*w
    def out(s,I): 
        K=np.zeros((2,s.n)); m=min(s.n,I.shape[1]); K[:,:m]=I[:,:m]; return s.dry+np.fft.irfft(np.fft.rfft(s.wet)*np.fft.rfft(K),s.n)
SC=dict(maj=[0,2,4,5,7,9,11],min=[0,2,3,5,7,8,10],dor=[0,2,3,5,7,9,10],mix=[0,2,4,5,7,9,10],phr=[0,1,3,5,7,8,10],hmin=[0,2,3,5,7,8,11],lyd=[0,2,4,6,7,9,11])
def tune(s,sc): # "5e 3e 1q r e |": degree, octave marks + -, accidental #, length w h q e s t(triplet) d=dotted q
    L=dict(w=4,h=2,q=1,e=.5,s=.25,t=1/3,d=1.5,l=.75); b=0; out=[]; s=re.sub(r'\br ([whqestdl])\b',r'r\1',s)
    for bar in s.split('|'):
        for k in bar.split():
            m=re.match(r'(r|-?\d+)([+\-]*)(#?)([whqestdl])(\!?)',k); d=L[m[4]]
            if m[1]!='r': g=int(m[1])-1; o=m[2].count('+')-m[2].count('-'); out.append((b,d,SC[sc][g%7]+12*(g//7+o)+(1 if m[3] else 0),1.2 if m[5] else 1))
            b+=d
    return out,b
# every place: speed, key, mode, swing, chord root for each bar, the tune, its answer, and who plays
TH=dict(
 p0=dict(bpm=104,key=46,sc='maj',sw=1,ch=[1,1,4,1,6,2,5,1,1,3,4,2,1,5,4,1],a='5e 6e 5e 3e 1q r e 3e|2e 3e 4e 6e 5h|r e 1+e 7e 6e 5e 6e 4q|3e 5e 2e 3e 1h|6e 6e 5e 6e 1+q 6q|4e 4e 3e 4e 6q 4q|5s 6s 5s 4s 3e 2e 5e 7e 2+q|1+q 5e 3e 1h',b='3+e 2+e 1+e 5e 3h|5e 7e 2+e 7e 5q 7q|1+e 6e 4e 6e 1+q 2+q|2+e 1+e 6e 4e 2h|1e 3e 5e 1+e 3+q 1+q|2+e 7e 5e 4e 2e 4e 5q|6t 5t 4t 6t 5t 4t 3q 2q|1h r h',lead=clar,lo=70,ans=bass,ansk=58,pat='oom',rv=1.6,col='wood'),
 p1=dict(bpm=116,key=48,sc='dor',sw=.6,ch=[1,1,1,7,1,1,4,5,1,1,3,7,4,4,5,1],a='1e r e 1e 3e r e 5e 4q|3e 1e r e 7-e 1h|1e r e 3e 5e r e 7e 6q|5e 4e 3e 2e 7-h|1e r e 1e 3e r e 5e 1+q|7e 5e r e 4e 5h|6e 4e 6e 1+e 7e 6e 4q|5e 4#e 5e 7e 5h',b='1+q 7e 5e 7q 5q|4e 5e 7e 5e 3h|3s 4s 5e 3s 4s 5e 7q 5q|2+e 7e 5e 4e 2h|4e 6e 1+e 6e 4q 6q|1+e 6e 4e 3e 1h|5e 5e 7e 5e 2+q 7q|1+h r h',lead=bass,lo=60,ans=xyl,ansk=84,pat='walk',rv=2.6,col='metal'),
 p2=dict(bpm=96,key=52,sc='dor',sw=0,ch=[1,1,4,4,7,7,1,1,3,3,4,4,1,7,1,1],a='5h 1+d 7e|6q 5q 3h|4d 5e 6q 1+q|6h r h|2+d 1+e 7q 5q|4q 5q 7h|5d 4e 3q 1q|1w',b='3+d 2+e 1+q 5q|7q 1+q 3+h|1+d 7e 6q 4q|6q 1+q 2+h|5+d 3+e 1+q 5q|7h 2+h|1+w|r w',lead=glock,lo=88,ans=clarL,ansk=76,pat='ice',rv=4.6,col='glass'),
 p3=dict(bpm=124,key=50,sc='mix',sw=1,ch=[1,1,7,7,1,1,4,1,1,5,7,4,1,7,4,1],a='1e 3e 5e 5e 6e 5e 3q|5e 5e 6e 1+e 5h|7-e 2e 4e 4e 5e 4e 2q|4e 5e 4e 2e 7-h|1e 3e 5e 5e 6e 5e 3e 5e|1+q 1+e 7e 5h|6e 6e 5e 4e 3e 4e 6q|5q 3q 1h',b='1+e 1+e 7e 1+e 2+q 1+q|7e 5e 7e 2+e 5h|4e 4e 5e 7e 6q 4q|6e 1+e 6e 4e 1h|3+e 2+e 1+e 2+e 3+q 1+q|2+e 1+e 7e 6e 7h|6e 4e 6e 1+e 7e 6e 5e 4e|1h r h',lead=clar,lo=74,ans=tbn,ansk=62,pat='jig',rv=2.2,col='wood'),
 p4=dict(bpm=112,key=43,sc='hmin',sw=0,ch=[1,1,4,5,1,6,4,5,1,3,6,4,5,5,1,1],a='1d 2e 3q 1q|5d 4e 3h|4d 3e 4q 6q|5h r h|1+d 7e 1+q 5q|6d 5e 4q 3q|4q 6e 4e 2q 4q|5w',b='5e 5e 5q 1+q 5q|3+d 2+e 1+h|6e 6e 6q 1+q 6q|4d 5e 6h|7e 7e 7q 2+q 4+q|2+q 7q 5h|1+q 5q 3q 5q|1h r h',lead=horn,lo=67,ans=tbn,ansk=55,pat='march',rv=3.2,col='metal'),
 p5=dict(bpm=132,key=42,sc='phr',sw=.4,ch=[1,1,2,1,1,7,2,1,4,4,3,2,1,2,7,1],a='1e 1e 2e 1e 5e 1e 2e 1e|3e 2e 1e 7-e 1h|2e 2e 3e 2e 6e 5e 4e 3e|2e 3e 2e 7-e 1h|5e 5e 6e 5e 1+e 5e 6e 5e|4e 3e 2e 7-e 4q 2q|6e 5e 4e 3e 2e 3e 4e 2e|1q 1q 1h',b='1+e 1+e 7e 6e 5q 4q|6e 5e 4e 3e 4h|5e 7e 5e 3e 5q 3q|6s 5s 4s 3s 2e 3e 4e 6e 2q|1+q r e 5e 6e 5e 3q|2+q r e 6e 4e 2e 6q|7e 4e 2e 4e 7q 2+q|1+q 5q 1h',lead=bass,lo=62,ans=clar,ansk=74,pat='walk',rv=2.8,col='metal'),
 menu=dict(bpm=88,key=46,sc='maj',sw=1,ch=[1,6,2,5,1,6,4,5,4,5,3,6,2,5,1,1],a='3q 5e 3e 6h|5e 4e 3e 1e 6-h|2q 4e 2e 6q 4q|5e 4e 2e 7-e 5-h|3q 5e 3e 1+h|7e 1+e 6e 3e 5h|6e 6e 1+e 6e 5e 4e 3q|2q 5q 5h',b='6q 1+e 6e 4q 6q|7q 2+e 7e 5h|5e 3e 5e 7e 5q 3q|1+e 7e 6e 5e 3h|4e 6e 1+e 2+e 1+q 6q|5e 4e 3e 2e 7-q 2q|1h 3h|1w',lead=clarL,lo=70,ans=tubaL,ansk=46,pat='oom',rv=2.2,col='wood'),
 boss=dict(bpm=138,key=45,sc='hmin',sw=0,ch=[1,1,1,1,6,6,5,5,1,1,4,4,2,2,5,5],a='1e 1e r e 1e 3e 1e r e 5e|4e 3e 2e 7-e 1h|1e 1e r e 1e 3e 5e r e 1+e|7e 6e 5e 4e 5h|6e 6e r e 6e 1+e 6e r e 3+e|2+e 1+e 7e 6e 1+h|5e 5e r e 7e 2+e 7e r e 4+e|3+e 2+e 1+e 7e 5h',b='1+q 1+e 7e 1+q 5q|6e 5e 4#e 5e 3h|4e 4e 6e 4e 1+q 6q|2+e 1+e 6e 4e 6h|4e 4e 6e 4e 2+q 1+q|6e 5e 4e 2e 4h|5e 7e 2+e 4+e 3+q 2+q|7q 5q 5h',lead=tbn,lo=57,ans=horn,ansk=69,pat='chase',rv=2.4,col='metal'),
 chase=dict(bpm=144,key=50,sc='min',sw=0,ch=[1,1,6,7,1,1,4,5,6,6,7,7,1,3,4,5],a='1+e 1+e 5e 1+e 3+e 2+e 1+e 7e|1+q 5q 1h|6e 1+e 6e 4e 6e 1+e 3+q|2+e 7e 5e 7e 2+h|1+e 1+e 5e 1+e 3+e 4+e 5+q|3+e 2+e 1+e 5e 1+h|4+e 3+e 1+e 6e 4e 6e 1+q|7e 5e 7e 2+e 5h',b='6e 6e 1+e 6e 3+q 1+q|6e 5e 3e 5e 6h|7e 7e 2+e 7e 4+q 2+q|7e 5e 4e 5e 7h|1+s 2+s 3+e 1+s 2+s 3+e 5+q 3+q|3+e 5+e 3+e 7e 5h|4+e 3+e 2+e 1+e 6q 4q|5q 7q 2+h',lead=xyl,lo=86,ans=clar,ansk=74,pat='chase',rv=1.8,col='metal'))
def theme(nm):
    t=TH[nm]; B=64; key=t['key']; sc=t['sc']; S=SC[sc]; I=ir(t['rv'],220,6500,len(nm)*7+key); M=[Mix(t['bpm'],B,t['sw']) for _ in range(3)]; b=M[0].b
    def ch(bar): r=t['ch'][bar%16]-1; return [key+S[r%7]+12*(r//7)]+[key+S[(r+k)%7]+12*((r+k)//7) for k in(2,4)]
    def low(n): 
        while n>47: n-=12
        while n<30: n+=12
        return n
    col=lambda: clank(rng.choice([420,560,690])) if t['col']=='metal' else drip(rng.choice([1900,2400,3100]),.3) if t['col']=='glass' else drip(rng.choice([620,840,1100]))
    for bar in range(16):
        c=ch(bar); r=low(c[0]); f=low(c[2]) if low(c[2])<r else low(c[2])-0; o=bar*4; p=t['pat']; up=[n for n in(c[0],c[1],c[2])]; U=[(n-1)%12+61 for n in up]
        # calm: tuba, soft chords, drips
        if p in('oom','jig'):
            for k,n in((0,r),(2,f)): M[0].put(tuba.note(n,b*.8),o+k,.62,0,.16)
            for k in(1,3): [M[0].put(piz.note(n,b*.4),o+k,.2,.35-.3*i,.3) for i,n in enumerate(U)]
            if bar%4==3: M[0].put(tuba.note(f+2,b*.4),o+3.5,.45,0,.16)
        elif p=='walk':
            wk=[r,ch(bar)[1]%12+36 if ch(bar)[1]%12+36<50 else ch(bar)[1]%12+24,f,low(ch(bar+1)[0])+(1 if bar%2 else -1)]
            for k,n in enumerate(wk): M[0].put(tuba.note(low(n),b*.7),o+k,.58,0,.16)
            for k in(.5,2.5) if bar%2 else (1.5,3.5): [M[0].put(cpiz.note(n-12,b*.35),o+k,.24,.3-.3*i,.3) for i,n in enumerate(U)]
        elif p=='ice':
            M[0].put(tubaL.note(r,b*3.6,rel=.3),o,.4,0,.4)
            for k in range(8): n=[c[0],c[2],c[1]+12,c[0]+12,c[2]+12,c[0]+12,c[1]+12,c[2]][k]; M[0].put(harp.note(n+12,b*1.5,rel=.4),o+k*.5,.34,.5*np.sin(k),.6)
        elif p=='march':
            for k,n in((0,r),(1.5,r),(2,f),(3,r)): M[0].put(tuba.note(n,b*.6),o+k,.6,0,.2)
            for k in(1,3): [M[0].put(cpiz.note(n-12,b*.4),o+k,.24,.3-.3*i,.3) for i,n in enumerate(U)]
        else:
            for k in range(8): M[0].put(tuba.note([r,r,r+12 if r<38 else r,r,f,r,r,f][k],b*.34),o+k*.5,.5+.12*(k%4==0),0,.12)
        for k in((1.75,3.25) if bar%2 else (.75,2.5,3.75)): 
            if rng.random()<.85: M[0].put(col(),o+k,.10 if t['col']!='metal' else .055,rng.uniform(-.8,.8),.8)
        for k in(1,3): M[0].put(clk[(bar+k)%4],o+k,.13,-.2,.2)
        # tense: tune and light drums
        for k in range(8): M[1].put(shak(),o+k*.5,.075 if k%2 else .045,.4,.1)
        M[1].put(bdr[1],o,.4,0,.12); M[1].put(bdr[1],o+2,.32,0,.12)
        for k in(1,3): M[1].put(snp[(bar+k)%2],o+k,.24,-.15,.2)
        if bar%4==3: [M[1].put(snp[k%2],o+3+k*.25,.13+.05*k,-.15,.2) for k in range(4)]
        # danger: brass, timpani, full snare
        M[2].put(tim[(bar*2)%3],o,.62,0,.3); M[2].put(tim[(bar+1)%3],o+2.5,.4,0,.3)
        for k in(1,3): M[2].put(snr[(bar+k)%4],o+k,.4,.1,.25)
        for k in((.5,1.5,3.5) if bar%2 else (.5,2,2.5)): [M[2].put(tbn.note(n-12 if n>64 else n,b*.3),o+k,.26,.35-.2*i,.3) for i,n in enumerate(U)]
        [M[2].put(trem.note(n-12,b*3.8,rel=.2),o,.12,.4*(i-1),.4) for i,n in enumerate(U[:2])]
        if bar%8==7: M[2].put(fall.note(U[0]-12,b*1.6),o+2.5,.4,-.3,.4); 
        for k in range(16): 
            if rng.random()<.4: M[2].put(clank(rng.choice([900,1300,1750])),o+k*.25,.022,rng.uniform(-.8,.8),.4)
    for part,o in((t['a'],0),(t['b'],32)):
        N,L=tune(part,sc)
        if abs(L-32)>.01: print('!!',nm,'tune length',L)
        for be,d,n,v in N:
            m=key+n; 
            while m<t['lo']-6: m+=12
            while m>t['lo']+13: m-=12
            who=t['lead'] if o==0 else t['ans']; base=t['lo'] if o==0 else t['ansk']; m2=m
            while m2>base+13: m2-=12
            while m2<base-8: m2+=12
            long=who in(clarL,tubaL,hornL); bend=-1.2 if who is tbn and d>=1 and v>1 else (-.5 if who in(clar,clarL) and d>=1 and rng.random()<.4 else 0); g=.55 if who in(glock,) else .5 if who is xyl else .62
            M[1].put(who.note(m2,d*b*(.94 if long else .8),v*rng.uniform(.88,1.05),bend=bend),be+o,g,-.22 if o==0 else .22,.35)
            if d>=1: # soft harmony under long notes
                h=m2-(3 if (n%12) in(4,9,11) else 4 if n%12 in(0,5,7) else 5); s2=[q+key%12 for q in S]; h=min(range(h-1,h+2),key=lambda q:0 if (q-key)%12 in S else 9); M[1].put(cpiz.note(h-12 if h>66 else h,d*b*.6),be+o,.2,.3,.35)
            if o==32 and nm not in('menu','p2'): M[2].put(horn.note(m2 if 50<=m2<=74 else m2-12 if m2>74 else m2+12,d*b*.7),be+o,.3,.1,.35)
            elif o==0 and nm in('boss','chase','p4','p5'): M[2].put(tbn.note(m2-12 if m2-12>44 else m2,d*b*.6),be+o,.28,-.1,.3)
    return [m.out(I) for m in M],M[0].b*B
meter=pyln.Meter(SR); meta={}
def save(n,x,g,loop):
    x=x*g; pk=np.abs(x).max(); x=np.tanh(x/.95)*.93 if pk>.9 else x; pad=int(.25*SR)
    if loop: x=np.concatenate([x[:,-pad:],x,x[:,:pad]],1)
    sf.write(f'/tmp/{n}.wav',x.T.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/{n}.wav','-c:a','libmp3lame','-b:a','128k',f'public/audio/{n}.mp3'],check=True)
only=sys.argv[1:]
for nm in TH:
    if only and nm not in only: continue
    L,sec=theme(nm); full=sum(L); g=10**((-17-meter.integrated_loudness(full.T))/20); 
    if nm=='menu': save('menu',L[0]+L[1]*.9,g*1.25,True); meta['menu']=sec
    elif nm in('boss','chase'): save(nm,full,g,True); meta[nm]=sec
    else:
        for i,x in enumerate(L): save(f'{nm}_{i}',x,g,True)
        meta[nm]=sec
    print(nm,round(sec,2),flush=True)
# little fanfares
def jing(n,bpm,key,sc,s,beats,ch,sad=False):
    M=Mix(bpm,beats,.6); b=M.b; I=ir(2.2,220,6500,3); N,_=tune(s,sc)
    for be,d,n0,v in N: m=key+n0; M.put((bass if sad else clar).note(m+(12 if sad else 24),d*b*.85),be,.55,-.2,.35); M.put(tbn.note(m+12,d*b*.7),be,.35 if not sad else .5,.2,.35,); M.put(glock.note(m+36,d*b),be,.0 if sad else .3,.3,.4)
    for be,r in ch: M.put(tuba.note(key-12+r if key-12+r>28 else key+r,b*.9),be,.7,0,.2); M.put(tim[0],be,.4,0,.3)
    x=M.out(I); x=x[:,:M.n]; e=np.ones(M.n); q=int(.6*SR); e[-q:]=np.linspace(1,0,q); save(n,x*e,10**((-16-meter.integrated_loudness(x.T))/20),False)
if not only or 'jing' in only:
    jing('win',126,46,'maj','1e 3e 5e 1+e 5e 1+e 3+q|2+e 1+e 7e 2+e 1+h|r w',12,((0,0),(2,7),(4,5),(5,7),(6,0))); jing('room',126,46,'maj','5e 6e 7e 1+q|r h r d',6,((0,7),(1.5,0))); jing('lose',92,45,'min','5q 4q 3q 2q|1w|r w',12,((0,0),(2,-5),(4,0)),True); jing('secret',120,53,'lyd','1e 3e 4#e 7e 2+h|r h',8,((2,0),))
    m=json.load(open('src/data/music.json')) if os.path.exists('src/data/music.json') else {}; m.update(meta); json.dump(m,open('src/data/music.json','w'))
