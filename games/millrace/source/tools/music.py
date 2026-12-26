# Millrace. Produced by Jack Orville Rose Jr. Original tunes for a small works band, played on CC0 orchestra samples (VSCO 2 CE). Three layers a theme.
import numpy as np, soundfile as sf, glob, re, os, subprocess, sys
from scipy.signal import resample_poly, fftconvolve, butter, sosfilt
SR=44100; V='/home/claude/vsco/'; PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11); rng=np.random.default_rng(4)
def load(f):
    x,r=sf.read(f,dtype='float32',always_2d=True); x=x[:,:2] if x.shape[1]>1 else np.repeat(x,2,1)
    if r!=SR: x=resample_poly(x,SR,r,axis=0)
    m=np.abs(x).max(1); i=np.argmax(m>.02*m.max()); return x[max(0,i-60):i+SR*3]
def f0(x,pc): # find the true octave of a named note
    s=x[2000:2000+32768,0]*np.hanning(min(32768,len(x)-2000)) if len(x)>34768 else x[:,0]; S=np.abs(np.fft.rfft(s,65536)); best=0;bm=60
    for m in range(24+pc,109,12):
        f=440*2**((m-69)/12); e=0
        for h in range(1,7):
            k=f*h*65536/SR; a=int(k*.985); b=int(k*1.015)+2
            if b<len(S): e+=S[a:b].max()/h**.6
        k=f*.5*65536/SR; sub=S[int(k*.985):int(k*1.015)+2].max(); e-=sub*.9
        if e>best: best=e;bm=m
    return bm
class Inst:
    def __init__(s,pat,vel=None,cut=None,fix=None):
        s.n={}; s.cut=cut
        for f in sorted(glob.glob(V+pat)):
            q=re.search(r'_([A-G])(#?)(-?\d)(?:_|\.)',os.path.basename(f)) or re.search(r'([A-G])(#?)(-?\d)',os.path.basename(f))
            if not q or (vel and vel not in f): continue
            pc=PC[q[1]]+(1 if q[2] else 0); nm=pc+12*int(q[3])+12; s.n.setdefault(nm,[]).append(f)
        s.map={}; off=None
        for nm,L in s.n.items():
            x=load(L[0]); m=nm+fix if fix is not None else f0(x,nm%12); s.map.setdefault(m,[]).extend([load(z) for z in L[:3]])
        if fix is None: # trust the most common octave shift
            d=[]; 
            for nm,L in s.n.items(): d.append(round((f0(load(L[0]),nm%12)-nm)/12)*12)
            o=max(set(d),key=d.count); s.map={nm+o:[load(z) for z in L[:3]] for nm,L in s.n.items()}
        s.ks=sorted(s.map); print(pat,s.ks[:3],'..',s.ks[-2:],flush=True)
    def note(s,m,dur,v,sus=False):
        k=min(s.ks,key=lambda q:abs(q-m)); L=s.map[k]; x=L[rng.integers(len(L))]; r=2**((m-k)/12)
        if r!=1: i=np.arange(0,len(x)-1,r); a=i.astype(int); f=(i-a)[:,None]; x=x[a]*(1-f)+x[a+1]*f
        n=min(len(x),int((dur+(.12 if sus else .35))*SR)); x=x[:n].copy(); fo=min(n,int(.09*SR)); x[-fo:]*=np.linspace(1,0,fo)[:,None]; p=np.abs(x).max(); return x/max(p,1e-4)*v
def hit(p): return [load(f) for f in sorted(glob.glob(V+'Percussion/'+p))]
D=dict(sn1=hit('Snare2-HitSN_v5*'),sn2=hit('Snare2-HitSN_v9*'),tap=hit('Snare2-taps_v2*')+hit('Snare2-taps_v3*'),roll=hit('Snare2-rollSN_v3*'),bd=hit('BDrumNewhit_v5*'),clv=hit('Claves1_Hit_v2*'),cow=hit('Cowbell1_Hit_v2*'),gui=hit('Guiro-Hit*'),rat=hit('Ratchet1-Crank*'),brk=hit('BrakeDrum1_Hammer_v2*'),anv=hit('Anvil_Hit1_v1*'),tam=hit('Tamb1-Hit_v2*'),log=hit('LogDrumLo_MedM_v2*'),logh=hit('LogDrumHi_MedM_v2*'),tri=hit('Triangle6-Hit*')[:2])
LEN=dict(sn1=.35,sn2=.5,tap=.2,roll=1.2,bd=.6,clv=.2,cow=.3,gui=.3,rat=.8,brk=.5,anv=.6,tam=.3,log=.4,logh=.3,tri=.9)
I=dict(tuba=Inst('Brass/Tuba/stac/*rr[12]*','v2'),bass=Inst('Strings/Solo Contrabass/Pizz/*rr1*','v3'),vla=Inst('Strings/Viola Section/pizz/*','v2'),spic=Inst('Strings/Violin Section/Spic/*','v2'),cspic=Inst('Strings/Cello Section/spic/*','v2'),bsn=Inst('Woodwinds/Bassoon/stac/*'),clar=Inst('Woodwinds/Clarinet/stac/*','v2'),flute=Inst('Woodwinds/Flute/stac/*','v2'),tpt=Inst('Brass/Trumpet/stac/*','v2'),tbn=Inst('Brass/Tenor Trombone/stac/*','v2'),horn=Inst('Brass/F Horn/stac/*','v2'),xyl=Inst('Percussion/Xylo/*'),glk=Inst('Percussion/Glock/*'),mar=Inst('Percussion/Marimba/*'),pizz=Inst('Strings/Violin Section/Pizz/*','v2'))
MAJ=[0,2,4,5,7,9,11]; MIN=[0,2,3,5,7,8,10]; HAR=[0,2,3,5,7,8,11]
def deg(k,sc,d): d=int(d)-1; return k+sc[d%7]+12*(d//7)
def mel(s): # "5:1 3:.5 -:1" ; ' lifts an octave , lowers it
    o=[]; t=0
    for w in s.split():
        if w=='|': continue
        a,b=w.split(':'); b=float(b)
        if a[0]!='-': n=a.rstrip("',"); o.append((t,b,int(re.sub('[#b]','',n))+7*a.count("'")-7*a.count(','),1 if '#' in n else -1 if 'b' in n else 0))
        t+=b
    return o,t
# A and B tunes are 8 bars each. chords are scale degrees, one a bar.
S=dict(
 menu=dict(k=57,sc=MAJ,bpm=96,bb=4,sw=.6,A="3:1 5:.5 6:.5 5:2 | 1':1 7:.5 6:.5 5:2 | 4:1 6:.5 5:.5 4:1 3:1 | 2:1 3:.5 4:.5 5:2 | 3:1 5:.5 6:.5 5:2 | 1':1 2':.5 1':.5 6:2 | 4:.5 5:.5 6:1 5:1 2:1 | 1:3 -:1",B="6:1.5 5:.5 4:1 6:1 | 5:1.5 3:.5 1:2 | 4:1 4:.5 5:.5 6:1 1':1 | 7:1 6:1 5:2 | 6:1.5 5:.5 4:1 6:1 | 5:1 1':1 3':2 | 2':1 1':.5 7:.5 6:1 7:1 | 1':3 -:1",ca=[1,6,4,5,1,6,5,1],cb=[4,1,4,5,4,1,5,1],lead='clar',up=0,sec='mar',bass='bass',ch='vla',dr='brush',mix=(1,.95,0)),
 hall=dict(k=55,sc=MAJ,bpm=108,bb=4,sw=.55,A="1:.5 3:.5 5:1 5:.5 6:.5 5:1 | 4:.5 3:.5 2:1 2:2 | 2:.5 4:.5 6:1 6:.5 7:.5 6:1 | 5:.5 4:.5 3:1 3:2 | 1:.5 3:.5 5:1 1':.5 7:.5 6:1 | 5:.5 6:.5 5:.5 3:.5 4:2 | 2:.5 3:.5 4:1 7,:.5 1:.5 2:1 | 1:2 -:2",B="6:1 1':1 6:.5 5:.5 4:1 | 5:1 3:1 1:2 | 6:1 1':1 2':.5 1':.5 6:1 | 5:3 -:1 | 4:1 6:1 4:.5 3:.5 2:1 | 3:1 5:1 1':2 | 2':.5 1':.5 7:.5 6:.5 5:1 7:1 | 1':2 -:2",ca=[1,5,2,1,1,4,5,1],cb=[4,1,4,5,2,1,5,1],lead='bsn',up=0,sec='xyl',bass='tuba',ch='clar',dr='forge',mix=(1,.9,0)),
 wind=dict(k=62,sc=MAJ,bpm=116,bb=4,sw=.5,A="5:.5 1':.5 5:.5 1':.5 3':1 2':1 | 1':.5 6:.5 1':.5 6:.5 4:2 | 4:.5 6:.5 4:.5 6:.5 1':1 7:1 | 6:.5 5:.5 6:.5 7:.5 5:2 | 5:.5 1':.5 5:.5 1':.5 3':1 4':1 | 3':.5 2':.5 1':.5 6:.5 4:2 | 2:.5 4:.5 6:.5 1':.5 7:1 2':1 | 1':2 -:2",B="3':1 3':.5 2':.5 1':1 5:1 | 4':1 4':.5 3':.5 2':2 | 2':1 2':.5 1':.5 7:1 5:1 | 3':1 2':.5 1':.5 5:2 | 3':1 3':.5 4':.5 5':1 3':1 | 4':1 3':.5 2':.5 6:2 | 5:.5 6:.5 7:.5 1':.5 2':1 7:1 | 1':3 -:1",ca=[1,4,4,5,1,4,5,1],cb=[1,2,5,1,1,4,5,1],lead='mar',up=0,sec='glk',bass='bass',ch='pizz',dr='tiptoe',mix=(1,.95,0)),
 loft=dict(k=57,sc=MIN,bpm=132,bb=3,sw=.5,A="1:2 3:1 | 5:2 4:1 | 3:1 4:1 3:1 | 2:3 | 2:2 4:1 | 6:2 5:1 | 4:1 3:1 2:1 | 5:3",B="1':2 7:1 | 6:2 5:1 | 4:1 5:1 6:1 | 5:3 | 3:2 4:1 | 5:2 1':1 | 7:1 6:1 7#:1 | 1':3",ca=[1,1,1,5,4,4,7,5],cb=[1,6,4,5,1,1,5,1],lead='flute',up=12,sec='pizz',bass='bass',ch='vla',dr='waltz',mix=(1,1,0)),
 boiler=dict(k=50,sc=MIN,bpm=100,bb=4,sw=.5,A="1:1 1:.5 2:.5 3:1 1:1 | 5:1.5 4:.5 3:2 | 4:1 4:.5 3:.5 2:1 7,:1 | 1:3 -:1 | 1:1 1:.5 2:.5 3:1 5:1 | 6:1.5 5:.5 4:2 | 3:.5 4:.5 5:1 4:.5 3:.5 2:1 | 1:3 -:1",B="6:1 6:.5 7:.5 1':1 6:1 | 5:1.5 3:.5 5:2 | 4:1 4:.5 5:.5 6:1 4:1 | 5:3 -:1 | 1':1 7:.5 6:.5 5:1 3:1 | 4:1.5 5:.5 6:2 | 5:1 4:1 3:1 2:1 | 1:3 -:1",ca=[1,1,4,1,1,4,5,1],cb=[6,3,4,5,1,4,5,1],lead='bsn',up=0,sec='horn',bass='tuba',ch='vla',dr='forge',mix=(1.05,.9,.12)),
 hangar=dict(k=60,sc=MAJ,bpm=104,bb=4,sw=.5,A="1:1.5 5:.5 5:2 | 6:1 5:.5 4:.5 3:2 | 4:1.5 6:.5 1':1 6:1 | 5:3 -:1 | 1:1.5 5:.5 1':2 | 2':1 1':.5 7:.5 6:2 | 5:1 4:1 2:1 7,:1 | 1:3 -:1",B="3':2 2':1 1':1 | 6:1.5 7:.5 1':2 | 4':2 3':1 2':1 | 5:3 -:1 | 3':2 2':1 1':1 | 6:1 1':1 4':2 | 3':1 2':1 7:1 2':1 | 1':3 -:1",ca=[1,4,4,5,1,2,5,1],cb=[1,6,4,5,1,4,5,1],lead='horn',up=0,sec='flute',bass='bass',ch='vla',dr='brush',mix=(1,1,0)),
 race0=dict(k=57,sc=MAJ,bpm=152,bb=4,sw=.5,A="5:.5 5:.5 6:.5 5:.5 1':1 5:1 | 4:.5 4:.5 5:.5 4:.5 3:1 1:1 | 2:.5 3:.5 4:.5 5:.5 6:1 7:1 | 5:1 2':1 5:2 | 5:.5 5:.5 6:.5 5:.5 1':1 3':1 | 2':.5 1':.5 7:.5 6:.5 1':2 | 4:.5 5:.5 6:.5 4:.5 5:1 7:1 | 1':1 1':.5 1':.5 1':2",B="3':1 3':.5 4':.5 3':1 1':1 | 2':1 2':.5 3':.5 2':1 7:1 | 1':1 1':.5 2':.5 1':1 6:1 | 5:.5 6:.5 5:.5 3:.5 5:2 | 4:1 6:1 1':1 4':1 | 3':.5 2':.5 1':.5 5:.5 3':2 | 2':.5 1':.5 7:.5 6:.5 5:1 7:1 | 1':1 5:1 1':2",ca=[1,4,5,5,1,6,5,1],cb=[1,5,6,1,4,1,5,1],lead='tpt',up=0,sec='xyl',bass='tuba',ch='tbn',dr='charge',mix=(1,1,.8)),
 race1=dict(k=52,sc=MIN,bpm=158,bb=4,sw=.5,A="1:.5 5:.5 1':.5 5:.5 7:1 5:1 | 6:.5 5:.5 4:.5 5:.5 3:2 | 1:.5 5:.5 1':.5 5:.5 2':1 1':1 | 7:.5 6:.5 5:.5 4:.5 5:2 | 4:.5 6:.5 1':.5 6:.5 4':1 1':1 | 3':.5 2':.5 1':.5 7:.5 1':2 | 2':.5 1':.5 7#:.5 1':.5 2':1 7#:1 | 1':2 -:2",B="3':1.5 2':.5 1':2 | 7:1.5 1':.5 2':2 | 1':1.5 7:.5 6:2 | 5:1 6:1 7:2 | 3':1.5 4':.5 5':2 | 4':1.5 3':.5 1':2 | 2':1 1':1 7#:1 5:1 | 1':3 -:1",ca=[1,6,1,5,4,1,5,1],cb=[1,7,6,5,3,4,5,1],lead='tpt',up=12,sec='glk',bass='bass',ch='horn',dr='boss',mix=(1,1,.85)),
 race2=dict(k=62,sc=MAJ,bpm=134,bb=4,sw=.5,A="1:1 3:1 5:1 1':1 | 2':1.5 1':.5 5:2 | 6:1 1':1 4':1 3':1 | 2':3 5:1 | 3':1 2':.5 1':.5 5:1 3:1 | 4:1 6:1 1':2 | 7:.5 1':.5 2':1 4':1 7:1 | 1':3 -:1",B="5':2 4':1 3':1 | 4':1.5 3':.5 2':2 | 3':2 2':1 1':1 | 7:1 1':1 2':2 | 5':2 4':1 3':1 | 6':1.5 5':.5 4':2 | 3':1 2':1 1':1 7:1 | 1':3 -:1",ca=[1,5,4,5,1,4,5,1],cb=[1,4,6,5,1,4,5,1],lead='horn',up=0,sec='flute',bass='tuba',ch='vla',dr='charge',mix=(1,1.05,.7)))
for n_,q_ in S.items():
    for p_ in 'AB':
        for b_,w_ in enumerate(q_[p_].split('|')): assert abs(sum(float(z.split(':')[1]) for z in w_.split())-q_['bb'])<1e-6,(n_,p_,b_)
        assert len(q_[p_].split('|'))==len(q_['c'+p_.lower()]),(n_,p_)
def drum(kind,layer,bar,bb):
    H=[]; a=H.append; fill=bar%8==7
    if layer==0:
        if kind in('march','charge','boss'):
            for b in range(bb): a((b,'tap',.5 if b%2 else .34)); a((b+.5,'tap',.2)); 
            if bar%2: a((3.75,'tap',.22))
            a((0,'bd',.42)); a((2,'bd',.3))
        elif kind=='waltz': a((0,'bd',.3)); a((1,'tap',.2)); a((2,'tap',.2)); a((0,'tri',.12)) if bar%4==0 else 0
        elif kind=='forge': a((0,'brk',.34)); a((1.5,'logh',.22)); a((2,'brk',.22)); a((3,'log',.3)); a((3.5,'logh',.2)); [a((b+.5,'tap',.14)) for b in range(4)]
        elif kind=='tiptoe': [a((b,'clv' if b%2 else 'log',.24)) for b in range(4)]; a((3.5,'gui',.2)) if bar%2 else a((1.5,'cow',.12))
        else: [a((b,'tap',.2 if b%2 else .1)) for b in range(4)]; a((2.5,'tap',.12)); a((0,'log',.16))
    if layer==1:
        if kind=='waltz': a((0,'tam',.16)); a((2.5,'tap',.2))
        else: a((1,'sn1',.42)); a((3,'sn1',.42)); a((2.5,'sn1',.18)); a((.5,'tam',.12)); a((1.5,'tam',.12)); a((3.5,'tam',.14))
        if fill: a((bb-1,'roll',.35))
    if layer==2:
        for b in range(bb*2): a((b*.5,'bd' if b%2==0 else 'tap',.6 if b%2==0 else .3))
        a((1,'sn2',.75)); a((bb-1,'sn2',.75)); 
        for q in(.25,.5,.75): a((bb-1+q,'sn1',.34+q*.3))
        if kind in('forge','boss'): a((0,'anv',.24)); a((2,'anv',.14))
        if fill: [a((bb-2+i*.125,'sn1',.25+.03*i)) for i in range(16)]
    return H
def render(name,q):
    spb=60/q['bpm']; A,la=mel(q['A']); B,lb=mel(q['B']); bars=int(round(la/q['bb'])); F=[('A',A,q['ca']),('A',A,q['ca']),('B',B,q['cb']),('A',A,q['ca'])]; tot=bars*4*q['bb']*spb; N=int(tot*SR); L=[np.zeros((N+SR*4,2),np.float32) for _ in range(3)]
    sw=lambda b:(int(b)+((b%1)/.5*q['sw'] if b%1<=.5 else q['sw']+((b%1)-.5)/.5*(1-q['sw'])))
    def put(l,t,x,pan=0): i=int((t+rng.normal(0,.004))*SR); i=max(0,i); e=min(len(L[l]),i+len(x)); g=np.array([min(1,1-pan),min(1,1+pan)],np.float32); L[l][i:e]+=x[:e-i]*g
    for s,(nm,M,C) in enumerate(F):
        b0=s*bars*q['bb']
        for bar in range(bars):
            c=C[bar]; r=deg(q['k'],q['sc'],c); T=[deg(q['k'],q['sc'],c+i) for i in(0,2,4)]; bt=b0+bar*q['bb']; bs=r-12 if q['bass']!='tuba' else r-24+(12 if r<50 else 0)
            while bs>50: bs-=12
            while bs<33: bs+=12
            if q['bb']==3: put(0,bt*spb,I[q['bass']].note(bs,1,.55)); [put(0,(bt+b)*spb,sum_(I[q['ch']],[t+(0 if t>54 else 12) for t in T],.4,.17),.25) for b in(1,2)]
            else:
                f=bs+7 if bs+7<52 else bs-5
                for b,n,v in((0,bs,.55),(2,f,.45)): put(0,(bt+b)*spb,I[q['bass']].note(n,.8,v),-.08)
                if bar%4==3: put(0,(bt+3)*spb,I[q['bass']].note(bs+(2 if q['sc']==MAJ else 3),.6,.35),-.08)
                for b in(1,3): put(0,(bt+b)*spb,sum_(I[q['ch']],[t+(12 if t<54 else 0) for t in T],.35,.17),.25)
            for l in range(3):
                for b,d,v in drum(q['dr'],l,bar+s*bars,q['bb']): x=D[d][rng.integers(len(D[d]))][:int(LEN[d]*SR)].copy(); x*=v/max(1e-4,np.abs(x).max()); k=int(.03*SR); x[-k:]*=np.linspace(1,0,k)[:,None]; put(l,(bt+sw(b))*spb,x,dict(tap=.1,cow=-.4,clv=.35,tam=.4,tri=-.4,gui=-.35).get(d,0))
            # danger layer: driving strings and brass stabs
            st=I['cspic'] if q['lead']!='x' else I['spic']
            for i in range(q['bb']*2): put(2,(bt+i*.5)*spb,st.note([r,r,T[1],r,T[2],r,T[1],r][i%8]-(12 if r>57 else 0),.22,.3 if i%2 else .4),-.3)
            for b in((0,1.5,3) if bar%2 else (0,2.5)): 
                if b<q['bb']: put(2,(bt+b)*spb,sum_(I['tbn'],[t-(12 if t>62 else 0) for t in T],.3,.2),.15); put(2,(bt+b)*spb,I['tpt'].note(T[2]+(12 if T[2]<60 else 0),.25,.16),.3)
        for t,d,g,ac in M:
            n=deg(q['k'],q['sc'],g)+ac+q['up']; v=.5 if (t%q['bb'])<.01 else .42
            ld=I[q['lead']]
            while n>ld.ks[-1]+4: n-=12
            put(1,(b0+sw(t))*spb,ld.note(n,d*spb*.9,v),-.15)
            if s in(1,3) or nm=='B': m2=n+(12 if n<72 else 0); put(1,(b0+sw(t))*spb,I[q['sec']].note(m2,d*spb*.7,.2 if q['sec'] in('glk','xyl') else .24),.35)
            if s==3: put(1,(b0+sw(t))*spb,I['glk'].note(n+24 if n<67 else n+12,.4,.12),.45)
    ir=np.random.default_rng(1).normal(size=(int(.9*SR),2)).astype(np.float32)*np.exp(-np.arange(int(.9*SR))/SR*7.5)[:,None]; ir=sosfilt(butter(2,[250,5200],'band',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0)); out=[]
    for l in range(3):
        x=L[l]; w=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1)[:len(x)]; x=x+w*.20; x[:SR*4]+=x[N:N+SR*4]; out.append(x[:N])
    mx=q['mix']; x=sum(o*m for o,m in zip(out,mx)); x=x/np.abs(x).max()*.95; x=np.tanh(x*1.5)/np.tanh(1.5)*.82; pre=int(.05*SR); y=np.concatenate([x[-pre:],x,x[:pre]]); sf.write(f'/tmp/{name}.wav',y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/{name}.wav','-c:a','libmp3lame','-b:a','120k',f'public/audio/{name}.mp3'],check=True)
    return tot
def sum_(ins,ns,d,v): L=[ins.note(n,d,v) for n in ns]; n=max(map(len,L)); o=np.zeros((n,2),np.float32); [o.__setitem__(slice(0,len(x)),o[:len(x)]+x) for x in L]; return o
def sting(name,k,sc,bpm,s,chords,ld,dr):
    spb=60/bpm; M,l=mel(s); o=np.zeros((int((l*spb+2.5)*SR),2),np.float32)
    def put(t,x): i=int(t*SR); o[i:i+len(x)]+=x[:len(o)-i]
    for t,d,g,ac in M:
        n=deg(k,sc,g)+ac
        for i,(L,oc,v) in enumerate(ld): put(t*spb,I[L].note(n+oc,d*spb*.95,v))
    for t,c,v in chords: put(t*spb,sum_(I['tbn'],[deg(k,sc,c+i)-(12 if deg(k,sc,c+i)>62 else 0) for i in(0,2,4)],.8,v)); put(t*spb,I['tuba'].note(deg(k,sc,c)-12-(12 if k>55 else 0),.8,.5))
    for t,d,v in dr: x=D[d][0][:int(LEN[d]*SR*(1.6 if d=='roll' else 1))]; put(t*spb,x*v/np.abs(x).max())
    o=np.tanh(o*1.1)*.8/max(.5,np.abs(o).max()); sf.write('/tmp/s.wav',o,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/s.wav','-c:a','libmp3lame','-b:a','128k',f'public/audio/music/{name}.mp3'],check=True)
if __name__=='__main__':
    for n,q in S.items():
        if len(sys.argv)<2 or n in sys.argv[1:]: print(n,'%.1fs'%render(n,q),flush=True)
