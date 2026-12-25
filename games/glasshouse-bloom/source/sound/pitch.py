from lib import *
for k in B:
    ks=sorted(B[k]); n=ks[len(ks)//2]; x=load(B[k][n]); x=x[int(.08*SR):int(.08*SR)+16384]; 
    f=np.fft.rfft(x*np.hanning(len(x)),2**17); p=np.abs(f); best=None
    for m in np.arange(20,110,.1):
        h=440*2**((m-69)/12); s=sum(p[int(round(h*q*2**17/SR))]/q**.5 for q in range(1,6) if h*q<SR/2)-.5*sum(p[int(round(h*(q-.5)*2**17/SR))] for q in range(1,4)); 
        if best is None or s>best[0]: best=(s,m)
    print(k,n,round(best[1],1))
