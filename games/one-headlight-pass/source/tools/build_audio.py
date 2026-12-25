# All music and sound, synthesised from scratch. Produced by Jack Orville Rose Jr
import numpy as np, subprocess, os, wave, sys
from numba import njit
from scipy.signal import butter, sosfilt, fftconvolve, sosfiltfilt
SR=44100;OUT=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../public/audio/');R=np.random.default_rng(7)
def bp(x,lo,hi,o=2,sr=SR): 
    if lo and hi: s=butter(o,[lo,hi],'band',fs=sr,output='sos')
    elif hi: s=butter(o,hi,'low',fs=sr,output='sos')
    else: s=butter(o,lo,'high',fs=sr,output='sos')
    return sosfilt(s,x,axis=0)
@njit(cache=True)
def ks(f,n,damp,bright,seed,pos,sr=44100.):
    np.random.seed(seed);per=sr/f;L=int(per);fr=per-L-.5
    if fr<0: L-=1;fr+=1
    d=np.zeros(L+2);ex=np.random.uniform(-1,1,L)
    s=0.
    for i in range(L): s+=bright*(ex[i]-s);d[i]=s
    p=max(1,int(L*pos));e=d.copy()
    for i in range(L): d[i]=e[i]-e[(i-p)%L]*.9
    o=np.zeros(n);k=0;ap=0.;lx=0.;C=(1-fr)/(1+fr);last=0.
    for i in range(n):
        x=d[k];y=damp*(.5*(x+last));last=x
        a=C*y+lx-C*ap;lx=y;ap=a;d[k]=a;o[i]=x;k+=1
        if k>=L:k=0
    return o
M=lambda m:440*2**((m-69)/12)
def room(sec=1.6,seed=1,lp=4200,sp=1.):
    n=int(sec*SR);r=np.random.default_rng(seed);t=np.arange(n)/SR;h=r.standard_normal((n,2))*np.exp(-t*4.6/sec)[:,None];h=bp(h,160,lp);h[:int(.012*SR)]=0;return h/np.sqrt((h**2).sum(0))*.5*sp
def spring(seed=2): # drippy tank
    n=int(1.4*SR);t=np.arange(n)/SR;o=np.zeros(n)
    for k in range(1,14):
        d=.037*k;i=int(d*SR);m=int(.05*SR);tt=np.arange(m)/SR;c=np.sin(2*np.pi*(3400*tt-26000*tt**2))*np.exp(-tt*60);o[i:i+m]+=c[:max(0,min(m,n-i))]*(.72**k)*(-1)**k
    o=np.stack([o,np.roll(o,210)],1);return o/np.sqrt((o**2).sum(0))*.35
class Song:
    def __init__(s,bpm,bars): s.b=60/bpm;s.L=int(round(bars*4*s.b*SR));s.tail=int(4*SR);s.t={}
    def tr(s,n): 
        if n not in s.t: s.t[n]=np.zeros((s.L+s.tail,2))
        return s.t[n]
    def put(s,tr,beat,x,g=1.,pan=0.):
        T=s.tr(tr);i=int(max(0,beat)*s.b*SR);x=x[:len(T)-i];T[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.2;T[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
    def pluck(s,tr,beat,m,dur=2.,g=1.,pan=0.,br=.5,damp=None,pos=.18):
        beat+=R.normal(0,.008);n=int(min(6,dur*s.b+.35)*SR);f=M(m);d=damp or (.9965 if m<52 else .9955);x=ks(f,n,d,br*R.uniform(.9,1.1),int(R.integers(1e6)),pos);e=np.ones(n);k=int(.12*SR);st=int(dur*s.b*SR)
        if st<n: e[st:]=np.exp(-np.arange(n-st)/(.05*SR))
        e[-k:]*=np.linspace(1,0,k);s.put(tr,beat,x*e,g*R.uniform(.9,1.08),pan)
    def bass(s,beat,m,dur,g=.6):
        n=int((dur*s.b+.1)*SR);x=ks(M(m),n,.9975,.16,int(R.integers(1e6)),.3);t=np.arange(n)/SR;x=x+.5*np.sin(2*np.pi*M(m)*t)*np.exp(-t*2.2);x[-1500:]*=np.linspace(1,0,1500);s.put('bass',beat,bp(x,None,900),g)
    def drum(s,kind,beat,g=1.,pan=0.):
        n=int(.5*SR);t=np.arange(n)/SR;w=R.standard_normal(n)
        if kind=='kick': x=np.sin(2*np.pi*(48*t+ 34*(1-np.exp(-t*34))/34*1.9))*np.exp(-t*9)*1.1+bp(w,None,300)*np.exp(-t*90)*.6
        elif kind=='brush': x=bp(w,900,6500)*(np.exp(-t*17)*.4+np.exp(-((t-.03)/.03)**2)*.25)
        elif kind=='snare': x=bp(w,700,7500)*np.exp(-t*19)*.55+np.sin(2*np.pi*185*t)*np.exp(-t*26)*.4
        elif kind=='hat': x=bp(w,6500,14000)*np.exp(-t*55)*.35
        elif kind=='tom': x=np.sin(2*np.pi*(96*t+16*(1-np.exp(-t*18))/18*2))*np.exp(-t*7.5)*.9+bp(w,200,900)*np.exp(-t*40)*.3
        elif kind=='tick': x=bp(w,2200,5200)*np.exp(-t*110)*.5
        elif kind=='shaker': x=bp(w,5000,11000)*np.exp(-((t-.035)/.022)**2)*.25
        s.put('drum',beat,x,g,pan)
    def organ(s,tr,beat,ms,dur,g=.12):
        n=int((dur*s.b+.5)*SR);t=np.arange(n)/SR;x=np.zeros((n));
        for m in ms:
            f=M(m)
            for h,a in((1,1),(2,.5),(3,.28),(4,.12),(.5,.4)): x+=a*np.sin(2*np.pi*f*h*t+.12*np.sin(2*np.pi*5.6*t+h)+h)
        e=np.minimum(1,t/.25)*np.minimum(1,np.maximum(0,(n/SR-t)/.5));s.put(tr,beat,x*e,g,0)
    def fin(s,names,verb,trem=0,gain=1.,hp=70):
        o=sum((s.tr(n) for n in names),np.zeros((s.L+s.tail,2)))
        if trem: t=np.arange(len(o))/SR;o=o*(1-.42*(.5+.5*np.sin(2*np.pi*t/(s.b/trem))))[:,None]
        w=np.stack([fftconvolve(o[:,c],verb[:,c])[:len(o)] for c in(0,1)],1);o=o+w;o=bp(o,hp,9000)
        L=o[:s.L].copy();T=o[s.L:];L[:len(T)]+=T;return L*gain
def norm(ls,peak=.8):
    p=max(np.abs(sum(ls)).max(),1e-6);return[np.tanh(l/p*1.25)/1.25*peak*1.25 for l in ls]
def save(name,x,loop=False,br='112k'):
    if loop: a=int(.25*SR);x=np.concatenate([x[-a:],x,x[:a]])
    x=np.clip(x,-1,1);f='/tmp/a.wav';w=wave.open(f,'wb');ch=1 if x.ndim==1 else 2;w.setnchannels(ch);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-b:a',br,'-ac',str(ch),OUT+name+'.mp3'],check=True)
# ---- chords as (root, notes) on guitar strings
G={'D':[38,50,57,62,66],'Bm':[47,54,59,62,66],'G':[43,50,55,59,67],'A':[45,52,57,61,64],'Em':[40,52,55,59,64],'Am':[45,52,57,60,64],'C':[48,52,55,60,64],'F':[41,53,57,60,65],'E':[40,52,56,59,64],'Dm':[38,50,57,62,65],'F#m':[42,54,57,61,66],'Fmaj':[41,53,57,60,64],'Cadd':[48,55,62,64,67],'Gsus':[43,50,60,62,67],'B':[47,54,59,63,66],'Asus':[45,52,57,62,64],'Dsus':[38,50,57,62,67],'Am7':[45,52,55,60,64],'E7':[40,50,56,59,64],'F#':[42,54,58,61,66],'Bb':[46,53,58,62,65],'G/B':[47,50,55,62,67]}
PAT={'travis':[(0,0,1),(.5,3,.5),(1,1,.7),(1.5,4,.6),(2,0,.9),(2.5,2,.5),(3,1,.7),(3.5,3,.55)],'roll':[(0,0,1),(.5,2,.6),(1,3,.7),(1.5,4,.75),(2,3,.6),(2.5,2,.6),(3,3,.6),(3.5,2,.5)],'sparse':[(0,0,1),(1.5,2,.6),(2.5,3,.6),(3,4,.7)],'drive':[(0,0,1),(.5,1,.6),(.75,1,.4),(1,2,.8),(1.5,1,.5),(2,0,.95),(2.5,1,.6),(2.75,1,.4),(3,3,.8),(3.5,2,.6)],'waltzy':[(0,0,1),(.66,2,.55),(1.33,3,.6),(2,1,.85),(2.66,3,.55),(3.33,4,.6)]}
def theme(name,bpm,ch,pat,mel,style,trem=0,br=.5,mel2=None,pad=None):
    bars=len(ch);s=Song(bpm,bars)
    for b,c in enumerate(ch):
        cs=c.split('/')if c not in G else [c]
        for q,i,g in PAT[pat]:
            n=G[cs[0] if q<2 or len(cs)<2 else cs[1]];s.pluck('pick',b*4+q,n[i],2.2 if pat!='sparse' else 3.5,.42*g,-.25+.12*i,br)
        n=G[cs[0]];rt=n[0] if n[0]<46 else n[0]-12
        s.pluck('pick',b*4,n[0]-0,3.6,.2,-.1,.3)
        # tense layer: bass and brushes
        if style=='swing': [s.bass(b*4+q,rt+o,d,.62) for q,o,d in((0,0,1.4),(1.5,7,.45),(2,12,1.2),(3.5,7,.4))]
        elif style=='drive': [s.bass(b*4+q*.5,rt+(12 if q in(3,7) else 0),.42,.55) for q in range(8)]
        elif style=='half': [s.bass(b*4+q,rt+o,d,.62) for q,o,d in((0,0,2.6),(3,7,.8))]
        else: [s.bass(b*4+q,rt+o,d,.6) for q,o,d in((0,0,1.8),(2,7,.9),(3,12,.8))]
        for q in range(4):
            if style=='half':
                if q==0:s.drum('kick',b*4,.7)
                if q==2:s.drum('brush',b*4+2,.95,.1)
                s.drum('shaker',b*4+q+.5,.5,.4);s.drum('hat',b*4+q,.25,-.4)
            else:
                if q%2==0:s.drum('kick',b*4+q,.75)
                else:s.drum('snare' if style=='drive' else 'brush',b*4+q,.85,.1)
                for h in(0,.5):s.drum('shaker' if h else 'hat',b*4+q+h,.45 if h else .3,.35)
        if b%4==3: [s.drum('brush',b*4+3+k*.25,.4+.12*k,.2) for k in range(4)]
        # danger layer: toms, low tremolo, stabs
        for q in(0,.75,1.5,2,2.75,3.5): s.drum('tom',b*4+q,.55 if q in(0,2) else .34,-.3 if q<2 else .3)
        for q in np.arange(0,4,.25): s.drum('tick',b*4+q,.35 if q%1 else .55,.5)
        for q in np.arange(0,4,.25): s.pluck('low',b*4+q,rt+12 if rt<40 else rt,.24,.24 if q%1 else .34,.0,.28,.985)
        for q in(1.5,3): [s.pluck('stab',b*4+q,m+0,.35,.17,.45*(-1)**k,.8,.99) for k,m in enumerate(n[2:])]
        if pad: s.organ('pad',b*4,[m if m>54 else m+12 for m in n[1:4]],3.9,.030)
    for bt,m,d in mel: s.pluck('lead',bt,m,d,.40,.28,.62,.9972,.12)
    for bt,m,d in (mel2 or []): s.pluck('lead2',bt,m,d,.34,.4,.8,.997,.09)
    sp,rm=spring(),room(1.5)
    A=s.fin(['pick','lead'],sp*.9+np.pad(rm,((0,max(0,len(sp)-len(rm))),(0,0)))[:len(sp)]*.6,trem);
    if pad: A+=s.fin(['pad'],rm*.8,0,1.)
    B=s.fin(['bass','drum'],rm*.35,0,.85,38);C=s.fin(['drum2'] if 0 else ['low','stab','lead2'],sp*.7,4,.95);
    D=Song(bpm,bars);C+=0
    a,b,c=norm([A,B,C],.82)
    for k,x in zip('abc',(a,b,c)): save('m_'+name+'_'+k,x,True)
    print(name,round(s.L/SR,3),'s');return s.L/SR
def mel(txt,base): # "beat:deg:len ..." with semitone offsets
    o=[]
    for q in txt.split(): b,m,d=q.split(':');o.append((float(b),base+int(m),float(d)))
    return o
def music():
    L={}
    L['village']=theme('village',92,['D','D','G','D','Bm','Bm','G','A','D','D','G','Em','G','A','D','Asus'],'travis',mel('2:0:1 3:2:1 4:4:2.5 7:2:.8 8:7:2 10.5:4:.5 11:2:1 12:0:3 16:-3:1.5 18:0:1 19:2:1 20:4:3 24:2:2 26:0:1.5 28:-3:3 34:4:1 35:7:1 36:9:2.5 39:7:.8 40:7:1.5 42:4:1 43:2:1 44:2:3 48:0:1 49:2:1 50:4:1.5 52:-1:2 54:2:1.5 56:0:5',74),'swing',0,.5,mel('0:12:.5 .5:9:.5 1:7:1 8:12:.5 8.5:9:.5 9:7:1 16:12:.5 16.5:9:.5 17:7:1 24:14:.5 24.5:12:.5 25:9:1 32:12:.5 32.5:9:.5 33:7:1 40:12:.5 40.5:9:.5 41:7:1 48:16:.5 48.5:14:.5 49:12:1 56:12:.5 56.5:14:.5 57:12:2',74))
    L['pine']=theme('pine',106,['Am','Am','G','G','F','F','E','E','Am','Am','C','G','F','E','Am','E'],'drive',mel('0:0:1.5 2:3:.5 2.5:5:1 4:3:2 7:0:.5 7.5:-2:.5 8:-2:3 12:2:1 13:3:1 14:2:2 16:-4:1.5 18:0:1 19:3:1 20:5:2 22:3:1 23:0:1 24:-1:3.5 32:7:1.5 34:5:.5 34.5:3:1.5 36:0:3 40:3:1 41:5:1 42:7:1.5 44:5:3 48:3:1 49:0:1 50:-4:1.5 52:-1:3 56:0:4 60:-1:1 61:2:1 62:4:1.5',69),'swing',0,.6,mel('0:12:.4 .5:12:.4 1.5:10:.4 2:12:1 8:10:.4 8.5:10:.4 9.5:7:.4 10:10:1 16:8:.4 16.5:8:.4 17.5:7:.4 18:8:1 24:7:.4 24.5:8:.4 25.5:11:.4 26:7:1 32:12:.4 32.5:12:.4 33.5:15:.4 34:12:1 40:15:.4 40.5:12:.4 41.5:10:.4 42:7:1 48:8:.4 48.5:12:.4 49.5:11:.4 50:8:1 56:12:3',69))
    L['cliff']=theme('cliff',118,['Em','Em','F','Em','Em','Em','G','F','Am','Am','Em','Em','F','F','Em','B'],'drive',mel('0:0:.5 .5:1:.5 1:0:.5 1.5:-4:.5 2:0:2 8:1:.5 8.5:3:.5 9:1:.5 9.5:0:.5 10:1:2 12:0:3 16:7:.5 16.5:8:.5 17:7:.5 17.5:5:.5 18:7:2 24:7:1 25:5:1 26:3:1 27:1:1 28:1:3 32:5:.5 32.5:7:.5 33:8:1 34:7:1 35:5:1 36:3:2 40:0:3.5 48:1:.5 48.5:3:.5 49:5:1 50:8:2 52:7:1 53:5:1 54:3:1 55:1:1 56:0:3 60:-1:1 61:2:1 62:-1:1.5',76),'drive',4,.72,mel('0:12:.25 .25:12:.25 .5:12:.25 .75:12:.25 1:13:.5 1.5:12:.5 8:13:.25 8.25:13:.25 8.5:13:.25 9:15:.5 9.5:13:.5 16:12:.25 16.25:12:.25 16.5:12:.25 17:13:.5 17.5:12:.5 24:15:.5 24.5:13:.5 25:12:1 32:17:.5 32.5:15:.5 33:12:1 40:12:.25 40.25:12:.25 40.5:12:.25 41:13:.5 41.5:12:.5 48:13:.5 48.5:15:.5 49:17:1 56:12:2',76))
    L['summit']=theme('summit',80,['Bm','Bm','G','G','D','A','Em','F#','Bm','Bm','G','Em'],'sparse',mel('2:0:2 5:3:1 6:7:2 8:5:3 14:3:2 16:7:2 19:5:1 20:2:3 24:5:1.5 26:3:1 27:2:1 28:-1:3.5 34:7:1 35:10:1 36:12:3 40:10:2 42:7:1.5 44:5:3.5',71),'half',0,.42,mel('0:12:.5 1:12:.5 2:14:1 8:12:.5 9:12:.5 10:10:1 16:15:.5 17:14:.5 18:12:1 24:17:.5 25:15:.5 26:14:1 32:12:.5 33:15:.5 34:19:1 40:17:.5 41:15:.5 42:12:1',71),pad=1)
    L['hospital']=theme('hospital',98,['G','D','Em','C','G','D','C','D','Em','Bm','C','G','C','D','G','D'],'roll',mel('0:4:1.5 2:7:1 3:9:1 4:7:2.5 7:4:1 8:4:1.5 10:2:1 11:0:1 12:0:3 16:4:1.5 18:7:1 19:12:1 20:11:2 22:9:1.5 24:7:1.5 26:9:1 27:7:1 28:4:1 29:2:2.5 32:4:1 33:7:1 34:9:1.5 36:7:2 38:6:1.5 40:4:1.5 42:7:1 43:9:1 44:7:3 48:9:1 49:12:1 50:14:1.5 52:12:1 53:11:1 54:9:1.5 56:7:5',67),'swing',0,.55,mel('0:16:.5 .5:14:.5 1:12:1 4:18:.5 4.5:14:.5 5:11:1 8:19:.5 8.5:16:.5 9:14:1 16:16:.5 16.5:14:.5 17:12:1 24:16:.5 24.5:12:.5 25:9:1 32:19:.5 32.5:16:.5 33:12:1 40:16:.5 40.5:12:.5 41:9:1 48:16:.5 48.5:19:.5 49:16:1 56:19:3',67),pad=1)
    # menu: one slow guitar on a late radio
    s=Song(70,8);ch=['D','G/B','Em','Asus','D','Bm','G','A']
    for b,c in enumerate(ch):
        for q,i,g in PAT['waltzy']: s.pluck('p',b*4+q,G[c][i],3,.42*g,-.2+.1*i,.42)
    for bt,m,d in mel('1:0:1 2:4:2 5:7:1.5 7:4:1 8:2:3 13:-3:1 14:-1:2 16:0:1 17:4:1 18:9:2 21:7:1 22:4:2 24:7:2 26:5:1 27:4:1 28:2:3.5',74): s.pluck('l',bt,m,d,.4,.25,.5,.9975,.12)
    x=s.fin(['p','l'],spring()+0*spring(),0);n=R.standard_normal((len(x),2))*.004;x=norm([x],.7)[0]+bp(n,400,5000);save('m_menu_a',x,True);L['menu']=s.L/SR;print('menu',s.L/SR)
    s=Song(104,4);[s.pluck('p',b*4+q,G[c][i],2.5,.5*g,-.2+.1*i,.6) for b,c in enumerate(['G','C','D','G']) for q,i,g in PAT['drive']]
    for bt,m,d in mel('0:0:.5 .5:4:.5 1:7:1 2:12:2 4:12:.5 4.5:9:.5 5:12:1 6:16:2 8:14:.5 8.5:11:.5 9:14:1 10:18:2 12:19:4',67): s.pluck('l',bt,m,d,.45,.2,.7,.9975,.12)
    for b in range(4):
        for q in range(4): s.drum('kick' if q%2==0 else 'snare',b*4+q,.6);s.drum('hat',b*4+q+.5,.4)
        s.bass(b*4,[43,36,38,43][b],1.8,.6);s.bass(b*4+2,[43,36,38,43][b]+7,1.6,.55)
    o=sum(s.tr(k) for k in('p','l','drum','bass'));v=spring();w=np.stack([fftconvolve(o[:,c],v[:,c])[:len(o)] for c in(0,1)],1);save('m_win',norm([bp(o+w,45,9500)],.82)[0])
    # defeat: three tired notes
    s=Song(80,2);[s.pluck('p',a,m,4,.5,0,.4) for a,m in((0,62),(0,57),(1,61),(1,54),(2,59),(2,50),(2.1,43))];o=s.tr('p');w=np.stack([fftconvolve(o[:,c],v[:,c])[:len(o)] for c in(0,1)],1);save('m_lose',norm([o+w],.6)[0])
    import json;json.dump(L,open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../src/data/music.json'),'w'));print(L)
def wav(name,x,sr=22050):
    x=np.clip(x,-1,1);w=wave.open(OUT+name+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def engines():
    sr=22050
    V={'twin':(2,[0,.5],[1,.82],(95,240,620),.9),'four':(4,[0,.25,.5,.75],[1,.93,.97,.9],(120,330,900),1.),'six':(6,[0,.168,.333,.5,.667,.835],[1,.9,.96,.93,1,.88],(80,210,560),.8),'boxer':(4,[0,.21,.5,.79],[1,.72,.95,.70],(88,205,520),.95)}
    for v,(cyl,ph,am,res,br) in V.items():
        for k,rpm in enumerate((900,1900,3200,4700,6400)):
            cyc=rpm/120;nc=max(4,int(round(.9*cyc)));n=int(round(nc/cyc*sr));t=np.arange(n)/sr;x=np.zeros(n);r=np.random.default_rng(k+len(v))
            for c in range(nc):
                for p,a in zip(ph,am):
                    t0=(c+p)/cyc;g=a*r.uniform(.93,1.07);d=(t-t0)%(n/sr);L=.0011+.35/rpm*2;x+=g*(d/L)*np.exp(1-d/L)*np.exp(-d*170)*np.where(d<.06,1,0)
            f=np.fft.rfft(x);fr=np.fft.rfftfreq(n,1/sr);h=np.ones(len(fr))*.10
            for i,q in enumerate(res): h+=[1.5,1.1,.7][i]/(1+((fr-q*(1+.05*k))/(q*.28))**2)
            h*=1/(1+(fr/(1500+900*k)*(1/br))**2)*np.clip(fr/45,0,1)**2;f=f*h;ns=np.fft.rfft(r.standard_normal(n));f+=ns*h*np.abs(f).max()*.0016*(1+k)
            x=np.fft.irfft(f,n);x=np.tanh(x/np.abs(x).max()*2.2)*.62;wav(f'e_{v}_{k}',x,sr)
def loopn(x,f=.4,sr=SR): m=int(f*sr);a=x[:-m].copy();w=np.linspace(0,1,m);w=np.sqrt(w);a[:m]=a[:m]*w+x[-m:]*np.sqrt(1-w**2);return a
def sfx():
    T=lambda s:np.arange(int(s*SR))/SR;W=lambda s,seed=0:np.random.default_rng(seed).standard_normal(int(s*SR));N=lambda x,p=.8:x/np.abs(x).max()*p
    S=lambda n,x,p=.8,l=False:save(n,N(loopn(x) if l else x,p),l,'96k')
    t=T(3);w=W(3,1);sq=np.cumsum(780+60*bp(W(3,2),None,6)*30);S('skid',(bp(w,500,2600)*.5+np.sin(2*np.pi*sq/SR)*.5*(1+.6*bp(W(3,3),None,30)*8)+.35*np.sin(2*np.pi*sq*1.51/SR)),.6,True)
    g=W(3,4);cr=(W(3,5)>3.3)*1.;S('gravel',bp(g,180,2600)*.4+bp(fftconvolve(cr,np.exp(-np.arange(400)/60))[:len(t)]*W(3,6),600,6000)*2.2,.7,True)
    S('snowt',bp(W(3,7),120,1400)*(1+.5*bp(W(3,8),None,14)*9)+.35*bp(W(3,9),2500,7000)*(W(3,10)>1.6),.6,True)
    S('roll',bp(W(3,11),50,420)+.2*bp(W(3,12),400,1500),.6,True);S('wetr',bp(W(3,13),1500,9000)*.8+bp(W(3,14),100,600)*.4,.55,True)
    u=W(8,15);e=.55+.45*bp(W(8,16),None,.5)*12;S('wind',bp(u,120,700)*e+.3*bp(u,700,1700)*np.clip(e-.4,0,2),.65,True)
    d=np.zeros(8*SR);r=np.random.default_rng(17)
    for k in range(5200): i=r.integers(len(d)-900);L=r.integers(80,600);d[i:i+L]+=r.uniform(.05,.6)**2*np.sin(2*np.pi*r.uniform(900,5200)*np.arange(L)/SR)*np.exp(-np.arange(L)/(L*.18))
    S('rain',d+.05*bp(W(8,18),900,8000),.55,True)
    cr=np.zeros(8*SR);
    for k in range(9): # crickets
        f=r.uniform(3900,4700);p=r.uniform(.42,.7);o=r.uniform(0,p);tt=T(8);env=((tt-o)%p<.11)*(.5+.5*np.sin(2*np.pi*31*tt))**2;cr+=r.uniform(.2,1)*np.sin(2*np.pi*f*tt)*env
    S('a_village',cr*.12+.4*bp(W(8,19),80,400)*.5,.35,True)
    ow=np.zeros(12*SR);
    for a in(1.2,1.62,1.95,7.8,8.2): q=T(.38);i=int(a*SR);ow[i:i+len(q)]+=np.sin(2*np.pi*(372*q-40*q*q))*np.sin(np.pi*q/.38)**1.4*(1 if a in(1.95,8.2) else .6)
    vb=room(2.2,5,2500);ow=fftconvolve(ow,vb[:,0])[:len(ow)]*.8+ow*.3;S('a_pine',ow+.35*bp(W(12,20),200,900)*(.5+.5*bp(W(12,21),None,.4)*10),.45,True)
    dr=np.zeros(8*SR)
    for a in np.sort(r.uniform(0,7.5,15)): q=T(.12);i=int(a*SR);f=r.uniform(900,2100);dr[i:i+len(q)]+=np.sin(2*np.pi*(f*q+f*2.5*q*q))*np.exp(-q*42)*r.uniform(.3,1)
    dr=dr*.5+fftconvolve(dr,room(2.8,6,4000)[:,0])[:len(dr)];S('a_cliff',dr+.12*bp(W(8,22),60,260),.5,True)
    h=T(10);S('a_summit',bp(W(10,23),240,900)*(.5+.5*bp(W(10,24),None,.35)*12)+.5*np.sin(2*np.pi*(310*h+14*np.sin(2*np.pi*.13*h)))*np.clip(bp(W(10,25),None,.3)*9,0,1)*.3,.5,True)
    bd=np.zeros(10*SR)
    for k in range(34):
        a=r.uniform(0,9.4);q=T(r.uniform(.05,.16));i=int(a*SR);f=r.uniform(2300,4600);bd[i:i+len(q)]+=np.sin(2*np.pi*(f*q+r.uniform(-9000,9000)*q*q))*np.sin(np.pi*q/q[-1])*r.uniform(.2,.8)
    S('a_hospital',bd*.35+fftconvolve(bd,vb[:,0])[:len(bd)]*.5+.10*bp(W(10,26),100,500),.35,True)
    S('river',bp(W(6,27),250,2400)*(.7+.3*bp(W(6,28),None,3)*9),.4,True)
    for k in range(4):
        r=np.random.default_rng(30+k);t=T(.5);S(f'post{k}',np.sin(2*np.pi*r.uniform(300,420)*t)*np.exp(-t*26)+.6*np.sin(2*np.pi*r.uniform(900,1300)*t)*np.exp(-t*40)+bp(W(.5,31+k),300,5000)*np.exp(-t*70)*1.2,.75)
        t=T(.8);S(f'wall{k}',np.sin(2*np.pi*(70+r.uniform(-8,8))*t)*np.exp(-t*13)*1.2+bp(W(.8,41+k),150,3200)*np.exp(-t*17)+sum(np.sin(2*np.pi*f*t)*np.exp(-t*r.uniform(9,20))*.12 for f in r.uniform(500,2600,6)),.9)
        S(f'car{k}',np.sin(2*np.pi*(95+r.uniform(-10,10))*t)*np.exp(-t*17)+sum(np.sin(2*np.pi*f*t)*np.exp(-t*r.uniform(8,22))*.2 for f in r.uniform(380,3100,9))+bp(W(.8,51+k),400,5000)*np.exp(-t*28)*.8,.8)
        t=T(.28);f0=r.uniform(620,900);S(f'squeak{k}',np.sin(2*np.pi*(f0*t+f0*.9*np.sin(np.pi*t/.28)*.05*np.pi))*np.sin(np.pi*t/.28)**.7*(1+.4*np.sin(2*np.pi*f0*2*t)),.5)
        t=T(.10);S(f'shift{k}',bp(W(.1,61+k),300,2400)*np.exp(-t*70)+np.sin(2*np.pi*(160+20*k)*t)*np.exp(-t*60)*.7,.5)
    t=T(.09);S('ui_move',np.sin(2*np.pi*520*t)*np.exp(-t*70)+.5*bp(W(.09,70),1500,6000)*np.exp(-t*160),.4)
    t=T(.35);S('ui_ok',bp(W(.35,71),100,1700)*np.exp(-t*45)*1.5+np.sin(2*np.pi*110*t)*np.exp(-t*28)+.25*np.sin(2*np.pi*880*t)*np.exp(-t*22),.7)
    t=T(.32);S('ui_back',bp(W(.32,72),1200,7500)*(np.exp(-((t-.05)/.03)**2)+.7*np.exp(-((t-.16)/.05)**2)),.35)
    t=T(.5);S('stamp',np.sin(2*np.pi*(78*t+3*np.exp(-t*30)))*np.exp(-t*20)*1.3+bp(W(.5,73),90,1500)*np.exp(-t*50),.9)
    for k,(f,l) in enumerate(((196,.5),(392,1.2))): t=T(l+.4);x=sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*d) for h,a,d in((1,1,4),(2.01,.6,6),(2.99,.35,9),(4.2,.2,14)));S(f'count{k}',x,.6)
    t=T(4);x=sum(a*np.sin(2*np.pi*165*h*t+h)*np.exp(-t*d) for h,a,d in((.5,.7,.6),(1,1,.9),(1.19,.6,1.1),(1.5,.45,1.4),(2,.5,1.8),(2.7,.3,2.6),(4.1,.15,4)));S('bell',x+.3*bp(W(4,74),900,4000)*np.exp(-t*50),.7)
    t=T(1.3);S('horn',(np.sign(np.sin(2*np.pi*233*t))*.4+np.sign(np.sin(2*np.pi*294*t))*.4+np.sin(2*np.pi*233*t))*np.minimum(1,t*40)*np.minimum(1,(1.3-t)*12),.45)
    for k in range(2):
        t=T(5);x=bp(W(5,80+k),25,240)*(np.exp(-t*.9)*(1+.8*np.sin(2*np.pi*(1.3+k*.4)*t+k)**2))+bp(W(5,82+k),300,3000)*np.exp(-t*(7-3*k))*.7;S(f'thunder{k}',x,.9)
    t=T(3.4);x=np.zeros_like(t)
    for a in np.concatenate([np.linspace(0,.9,16)**.8,[1.0,1.05]]): i=int(a*SR);q=np.arange(3000)/SR;x[i:i+3000]+=bp(np.random.default_rng(int(a*999)).standard_normal(3000),500,4500)*np.exp(-q*120)*(.3+a)
    i=int(1.25*SR);q=t[:len(t)-i];x[i:]+=2.4*np.sin(2*np.pi*(46*q+2*np.exp(-q*9)))*np.exp(-q*3)+bp(W(5,90),120,1800)[:len(q)]*np.exp(-q*3.2)*1.4;S('tree',x,.95)
    x=bp(W(4,91),30,300)*np.exp(-((T(4)-1.2)/1.0)**2)*1.5;r=np.random.default_rng(92)
    for k in range(70): a=r.beta(2,3)*3.2;i=int(a*SR);q=np.arange(7000)/SR;x[i:i+7000][:len(x)-i]+=(r.uniform(.2,1.2)*(np.sin(2*np.pi*r.uniform(60,240)*q)*np.exp(-q*22)+bp(r.standard_normal(7000),300,3500)*np.exp(-q*45)))[:max(0,len(x)-i)]
    S('rocks',x,.95);S('slide',bp(W(4,93),60,900)*np.exp(-((T(4)-1.3)/1.0)**2)+.4*bp(W(4,94),2000,8000)*np.exp(-((T(4)-1.6)/.8)**2),.8)
    t=T(1.6);S('power',np.sin(2*np.pi*(100*t-28*t*t))*np.exp(-t*1.8)*.7+np.sign(np.sin(2*np.pi*50*t))*np.exp(-t*3)*.25+bp(W(1.6,95),200,3000)*np.exp(-t*45)*2,.7)
    t=T(3.2);ch=np.zeros_like(t);r=np.random.default_rng(96)
    for k in range(70):
        f=r.uniform(480,1150);a=r.uniform(0,2.3);q=T(r.uniform(.25,.8));i=int(a*SR);y=np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(np.pi*q/q[-1])+.02*np.sin(40*q)))/SR);ch[i:i+len(q)]+=(y+.3*np.sign(y))*np.sin(np.pi*q/q[-1])*r.uniform(.2,.8)
    for k in range(260): i=int(r.uniform(0,2.9)*SR);ch[i:i+700]+=bp(r.standard_normal(700),300,1500)*np.exp(-np.arange(700)/120)*.8
    S('cheer',ch*np.sin(np.pi*t/3.2)**.5,.6)
    t=T(.9);S('boost',bp(W(.9,97),300,3500)*np.exp(-((t-.12)/.12)**2)+np.sin(2*np.pi*(90*t+70*t*t))*np.exp(-t*4)*.6,.5)
    t=T(.8);x=np.zeros_like(t)
    for a in(0,.13,.2,.38,.44): i=int(a*SR);q=np.arange(5000)/SR;x[i:i+5000]+=np.sin(2*np.pi*62*q)*np.exp(-q*34)+bp(np.random.default_rng(int(a*100)).standard_normal(5000),100,900)*np.exp(-q*50)
    S('cough',x,.7);S('radio',bp(W(1.2,98),700,3200)*(.5+.5*(bp(W(1.2,99),None,14)*9>0))*np.minimum(1,(1.2-T(1.2))*8),.25)
    t=T(1.2);S('whoosh',bp(W(1.2,100),180,1500)*np.exp(-((t-.45)/.17)**2),.5)
    t=T(.35);S('ding',np.sin(2*np.pi*1318*t)*np.exp(-t*9)+.5*np.sin(2*np.pi*1976*t)*np.exp(-t*12),.4)
if __name__=='__main__':
    a=sys.argv[1:] or ['music','engines','sfx']
    for k in a: globals()[k]()
    os.system('du -sh '+OUT+'; ls '+OUT+' | wc -l')
