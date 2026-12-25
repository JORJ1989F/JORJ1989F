# Small solid-modelling kit: distance fields -> smooth meshes -> GLB. Produced by Jack Orville Rose Jr
import numpy as np, json, struct
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification as fs
f32=np.float32
def V(*a): return np.array(a,f32)
class Grid:
    def __init__(s,lo,hi,h):
        s.lo=np.array(lo,f32);s.h=h;s.n=[int(np.ceil((b-a)/h))+1 for a,b in zip(lo,hi)]
        s.x,s.y,s.z=[(s.lo[i]+np.arange(s.n[i],dtype=f32)*h).reshape([-1 if j==i else 1 for j in range(3)]) for i in range(3)]
def rot(P,c,ang):  # rotate points about c, degrees XYZ
    x,y,z=P[0]-c[0],P[1]-c[1],P[2]-c[2]
    for ax,a in zip('xyz',ang):
        if not a: continue
        k,s=np.cos(np.radians(-a)),np.sin(np.radians(-a))
        if ax=='x': y,z=y*k-z*s,y*s+z*k
        elif ax=='y': x,z=x*k+z*s,-x*s+z*k
        else: x,y=x*k-y*s,x*s+y*k
    return x,y,z
def ell(P,c,r,ang=None):
    x,y,z=rot(P,c,ang) if ang else (P[0]-c[0],P[1]-c[1],P[2]-c[2])
    k0=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);k1=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)
    return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(P,a,b,ra,rb=None):
    rb=ra if rb is None else rb;a=np.array(a,f32);b=np.array(b,f32);d=b-a;L=float(d@d)+1e-9
    px,py,pz=P[0]-a[0],P[1]-a[1],P[2]-a[2];t=np.clip((px*d[0]+py*d[1]+pz*d[2])/L,0,1)
    return np.sqrt((px-t*d[0])**2+(py-t*d[1])**2+(pz-t*d[2])**2)-(ra+(rb-ra)*t)
def box(P,c,b,r=0.0,ang=None):
    x,y,z=rot(P,c,ang) if ang else (P[0]-c[0],P[1]-c[1],P[2]-c[2])
    qx,qy,qz=np.abs(x)-(b[0]-r),np.abs(y)-(b[1]-r),np.abs(z)-(b[2]-r)
    return np.sqrt(np.maximum(qx,0)**2+np.maximum(qy,0)**2+np.maximum(qz,0)**2)+np.minimum(np.maximum(qx,np.maximum(qy,qz)),0)-r
def tor(P,c,R,r,axis='z',ang=None):
    x,y,z=rot(P,c,ang) if ang else (P[0]-c[0],P[1]-c[1],P[2]-c[2])
    if axis=='x': x,z=z,x
    if axis=='y': y,z=z,y
    q=np.sqrt(x*x+y*y)-R;return np.sqrt(q*q+z*z)-r
def cyl(P,c,R,h,axis='y',r=0.0,ang=None):
    x,y,z=rot(P,c,ang) if ang else (P[0]-c[0],P[1]-c[1],P[2]-c[2])
    if axis=='x': x,y=y,x
    if axis=='z': z,y=y,z
    a=np.sqrt(x*x+z*z)-(R-r);b=np.abs(y)-(h-r);return np.minimum(np.maximum(a,b),0)+np.sqrt(np.maximum(a,0)**2+np.maximum(b,0)**2)-r
def smin(a,b,k):
    if k<=0: return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def hexc(h): h=h.lstrip('#');c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def mesh(F,G,tris=None,mirror=False):
    F=np.broadcast_to(F,G.n).astype(f32)
    if F.min()>0: return None
    if mirror: # field is x>=0 half with one cell of overlap below 0
        pass
    F=np.pad(F,1,constant_values=.05)
    v,f,_,_=marching_cubes(F,0.0,allow_degenerate=False)
    if tris and len(f)>tris: v,f=fs.simplify(v.astype(f32),f.astype(np.int32),target_count=int(tris),agg=7)
    g=[map_coordinates(d,v.T,order=1,mode='nearest') for d in np.gradient(F)]
    n=np.stack(g,1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    p=(v-1)*G.h+G.lo
    a=p[f[:,1]]-p[f[:,0]];b=p[f[:,2]]-p[f[:,0]];fn=np.cross(a,b);s=(fn*(n[f].sum(1))).sum(1)
    if (s<0).mean()>.5: f=f[:,::-1]
    return p.astype(f32),n.astype(f32),f.astype(np.uint32)
def merge(ms):
    ms=[m for m in ms if m is not None];o=0;P=[];N=[];I=[];C=[]
    for m in ms:
        P.append(m[0]);N.append(m[1]);I.append(m[2]+o);o+=len(m[0]);C.append(m[3] if len(m)>3 else np.ones((len(m[0]),4),f32))
    return np.concatenate(P),np.concatenate(N),np.concatenate(I),np.concatenate(C)
def flipx(m):
    return (m[0]*V(-1,1,1),m[1]*V(-1,1,1),m[2][:,::-1])+tuple(m[3:])
class Glb:
    def __init__(s): s.buf=b'';s.views=[];s.acc=[];s.meshes=[];s.nodes=[]
    def add(s,data,comp,typ,target,norm=False,mm=None):
        while len(s.buf)%4: s.buf+=b'\0'
        b=data.tobytes();v={'buffer':0,'byteOffset':len(s.buf),'byteLength':len(b),'target':target}
        if target==34962: v['byteStride']=data.strides[0]
        s.views.append(v);s.buf+=b;a={'bufferView':len(s.views)-1,'componentType':comp,'count':len(data) if typ!='SCALAR' else data.size,'type':typ}
        if norm:a['normalized']=True
        if mm:a['min'],a['max']=mm
        s.acc.append(a);return len(s.acc)-1
    def mesh(s,name,m):
        P,N,I=m[:3];C=m[3] if len(m)>3 else None
        lo,hi=P.min(0),P.max(0);c=(lo+hi)/2;e=float((hi-lo).max()/2)+1e-6
        q=np.zeros((len(P),4),np.int16);q[:,:3]=np.round((P-c)/e*32767);at={}
        at['POSITION']=s.add(q,5122,'VEC3',34962,True,(q[:,:3].min(0).tolist(),q[:,:3].max(0).tolist()))
        n=np.zeros((len(P),4),np.int8);n[:,:3]=np.round(np.clip(N,-1,1)*127);at['NORMAL']=s.add(n,5120,'VEC3',34962,True)
        if C is not None: at['COLOR_0']=s.add(np.round(np.clip(C,0,1)*255).astype(np.uint8),5121,'VEC4',34962,True)
        I=I.reshape(-1);ix=s.add(I.astype(np.uint16),5123,'SCALAR',34963) if len(P)<65536 else s.add(I.astype(np.uint32),5125,'SCALAR',34963)
        s.meshes.append({'name':name,'primitives':[{'attributes':at,'indices':ix}]})
        s.nodes.append({'name':name,'mesh':len(s.meshes)-1,'translation':[float(x) for x in c],'scale':[e]*3});print('   ',name,len(P),'v',len(I)//3,'t')
    def save(s,path):
        j={'asset':{'version':'2.0','generator':'One Headlight Pass','copyright':'Produced by Jack Orville Rose Jr'},'extensionsUsed':['KHR_mesh_quantization'],'extensionsRequired':['KHR_mesh_quantization'],'scene':0,'scenes':[{'nodes':list(range(len(s.nodes)))}],'nodes':s.nodes,'meshes':s.meshes,'accessors':s.acc,'bufferViews':s.views,'buffers':[{'byteLength':len(s.buf)}]}
        J=json.dumps(j,separators=(',',':')).encode();J+=b' '*(-len(J)%4);B=s.buf+b'\0'*(-len(s.buf)%4)
        open(path,'wb').write(struct.pack('<III',0x46546C67,2,28+len(J)+len(B))+struct.pack('<II',len(J),0x4E4F534A)+J+struct.pack('<II',len(B),0x004E4942)+B);print(path,(28+len(J)+len(B))//1024,'KB')
