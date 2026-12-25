# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Writes meshes to one small binary file: positions, normals, uv, four colour bytes, index.
import numpy as np, json, struct
class Pack:
    def __init__(s): s.idx={}; s.buf=b''
    def add(s,name,P,N,UV,C,I,extra=None,M=None):
        P=np.asarray(P,np.float32); N=np.asarray(N,np.float32); N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-6); n=len(P)
        n8=np.zeros((n,4),np.int8); n8[:,:3]=np.round(N*127); uv=np.round(np.clip(np.asarray(UV if UV is not None else np.zeros((n,2))),0,1)*65535).astype(np.uint16); c=np.clip(np.round(np.asarray(C)*255),0,255).astype(np.uint8); I=np.asarray(I).ravel(); it=np.uint32 if n>65535 else np.uint16; i=I.astype(it).tobytes(); i+=b'\0'*(-len(i)%4)
        o=len(s.buf); s.buf+=P.tobytes()+n8.tobytes()+uv.tobytes()+c.tobytes()+(b'' if M is None else np.clip(np.round(np.asarray(M)*255),0,255).astype(np.uint8).tobytes())+i; extra={**(extra or {}),**({} if M is None else {'m':1})}; s.idx[name]=dict(o=o,n=n,i=len(I),w=4 if it==np.uint32 else 2,**(extra or {}))
    def save(s,path):
        h=json.dumps(s.idx,separators=(',',':')).encode(); h+=b' '*(-len(h)%4); open(path,'wb').write(struct.pack('<I',len(h))+h+s.buf); print(path,len(s.buf)//1024,'KB',{k:(v['n'],v['i']//3) for k,v in s.idx.items()})
