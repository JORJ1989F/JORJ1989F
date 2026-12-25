# A small sampler and mixer. Notes: VSCO 2 Community Edition (CC0). Produced by Jack Orville Rose Jr
import numpy as np, subprocess, re, os, wave, io
SR=44100; V='/tmp/vsco/'; rs=np.random.RandomState(4)
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    if not isinstance(n,str): return n
    m=re.match(r'([A-G])([#b]?)(-?\d)',n); return NN[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def git(*a): return subprocess.run(['git','-C',V,*a],capture_output=True)
FILES=git('ls-tree','-r','--name-only','HEAD').stdout.decode().split('\n')
def load(p):
    c='/tmp/smp/'+p.replace('/','_')+'.npy'
    if os.path.exists(c): return np.load(c)
    b=git('show','HEAD:'+p).stdout; r=subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=b,capture_output=True).stdout; x=np.frombuffer(r,np.float32).copy(); i=np.argmax(np.abs(x)>np.abs(x).max()*.03); x=x[max(0,i-60):]; x/=np.abs(x).max()+1e-9; os.makedirs('/tmp/smp',exist_ok=True); np.save(c,x); return x
def bank(rx,shift=0):
    o={}
    for f in FILES:
        m=re.search(rx,f)
        if m: k=midi(m[1].replace('s','#'))+shift; o.setdefault(k,f)
    return o
B=dict(mar=bank(r'Marimba/.*_([A-G]\d)_loud_01',12*0),glk=bank(r'Glock/glock_medium_([A-G]\d)'),harp=bank(r'Strings/Harp/.*_([A-G]\d)_(?:mf|f)'),bass=bank(r'Contrabass/Pizz/.*_([A-G]#?\d)_v[12].*rr1'),vcp=bank(r'Cello Section/pizzT/.*_([A-G]#?\d)_v[12].*1'),cls=bank(r'Clarinet/stac/.*_([A-G]#?\d)_v[12].*1'),bsn=bank(r'Bassoon/stac/.*_([A-G]#?\d)_v[12].*1'),flu=bank(r'Flute/(?:susvib|expvib)/.*_([A-G]#?\d)_v1'),vln=bank(r'Violin Section/Pizz/.*_([A-G]#?\d)_v[12].*1'))
for _k in ('mar','glk','bass','vcp','cls','bsn','flu','vln'): B[_k]={n+12:f for n,f in B[_k].items()}
def note(inst,n,dur=2.,vel=1.,rel=.12):
    b=B[inst]; n=midi(n); k=min(b,key=lambda q:abs(q-n)); x=load(b[k]); r=2**((n-k)/12); L=min(int(len(x)/r)-2,int((dur+rel)*SR)); t=np.arange(max(1,L))*r; y=np.interp(t,np.arange(len(x)),x); f=int(rel*SR); 
    if len(y)>f: y[-f:]*=np.linspace(1,0,f)**1.5
    return y*vel
PC={}
def perc(k,v=1.,p=1.):
    f={'logh':'Percussion/LogDrumHi','logl':'Percussion/LogDrumLo','conga':'Percussion/Conga-HitN','tumba':'Percussion/Tumba-HitN','quinto':'Percussion/Quinto-HitN','tri':'Percussion/Triangle3-HitM','tri2':'Percussion/Triangle6-HitM','tamb':'Percussion/Tamb1-Hit','bd':'Percussion/BDrumNewhit','clave':'Percussion/Claves1','cow':'Percussion/Cowbell1','guiro':'Percussion/Guiro-Hit','cym':'Percussion/cymbal-crash1_mf','bell':'Percussion/BellTree','rat':'Percussion/Ratchet1-Crank','anv':'Percussion/Anvil','snare':'Percussion/Snare2-HitSN'}[k]
    if k not in PC: PC[k]=[load(q) for q in FILES if q.startswith(f)][:4]
    x=PC[k][rs.randint(len(PC[k]))]; 
    if p!=1: x=np.interp(np.arange(int(len(x)/p)-1)*p,np.arange(len(x)),x)
    return x*v
def drip(f=900,v=.5,up=1.7,d=.07):
    t=np.arange(int(SR*.16))/SR; ph=2*np.pi*np.cumsum(f*(1+(up-1)*(1-np.exp(-t/.018))))/SR; return np.sin(ph)*np.exp(-t/d*3)*np.minimum(1,t/.002)*v
def shaker(v=.2,d=.05): n=int(SR*d*3); x=rs.randn(n); x=np.diff(np.diff(x,prepend=0),prepend=0); return x*np.exp(-np.arange(n)/SR/d*2)*np.minimum(1,np.arange(n)/200)*v*.3
class Mix:
    def __init__(s,sec): s.n=int(sec*SR); s.a=np.zeros((s.n+SR*6,2),np.float32); s.w=np.zeros_like(s.a)
    def put(s,t,x,g=1.,pan=0.,wet=.25):
        i=int(t*SR)%s.n; e=min(len(x),len(s.a)-i); l=np.cos((pan+1)*np.pi/4)*g*1.2; r=np.sin((pan+1)*np.pi/4)*g*1.2; y=x[:e]; s.a[i:i+e,0]+=y*l; s.a[i:i+e,1]+=y*r; s.w[i:i+e,0]+=y*l*wet; s.w[i:i+e,1]+=y*r*wet
    def out(s,rev=1.6,loop=True,g=1.):
        from scipy.signal import fftconvolve
        n=int(rev*SR*1.6); t=np.arange(n)/SR; ir=rs.randn(n,2)*np.exp(-t/rev*5)[:,None]*np.minimum(1,t/.012)[:,None]; k=np.ones(24)/24; ir=np.stack([np.convolve(ir[:,c],k,'same')*.5+ir[:,c]*.18 for c in(0,1)],1)*.06
        w=np.stack([fftconvolve(s.w[:,c],ir[:,c]) for c in(0,1)],1); y=np.zeros((max(len(w),len(s.a)),2)); y[:len(s.a)]+=s.a; y[:len(w)]+=w
        if loop:
            o=np.zeros((s.n,2)); 
            for q in range(0,len(y),s.n): p=y[q:q+s.n]; o[:len(p)]+=p
            return o*g
        return y*g
def mp3(y,path,peak=.8,br='128k',pad=.1):
    if pad: p=int(pad*SR); y=np.vstack([y[-p:],y,y[:p*3]])
    y=np.tanh(y*1.1)/1.1; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a',br,'-metadata','artist=Produced by Jack Orville Rose Jr',path],input=np.clip(y,-1,1).astype(np.float32).tobytes(),check=True)
