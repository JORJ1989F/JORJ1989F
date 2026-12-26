# Millrace. Produced by Jack Orville Rose Jr. Reads each scanned prop's shape so the light bake can see it.
import json,struct,sys,glob,os,numpy as np
src,out=sys.argv[1:3]; os.makedirs(out,exist_ok=True); info={}
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC=dict(SCALAR=1,VEC2=2,VEC3=3,VEC4=4)
def quat(q): x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def local(n):
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    M=np.eye(4); M[:3,:3]=quat(n.get('rotation',[0,0,0,1]))*np.array(n.get('scale',[1,1,1])); M[:3,3]=n.get('translation',[0,0,0]); return M
def load(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[20+n+8:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=CT[a['componentType']]; c=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride') or c*t().itemsize
        r=np.lib.stride_tricks.as_strided(np.frombuffer(B,np.uint8,offset=o)[:],(a['count'],c*t().itemsize),(s,1)).copy().view(t).reshape(a['count'],c)
        return r/float(np.iinfo(t).max) if a.get('normalized') else r
    P=[];I=[];o=0
    def go(i,M):
        nonlocal o
        nd=j['nodes'][i]; M=M@local(nd)
        if 'mesh' in nd:
            for p in j['meshes'][nd['mesh']]['primitives']:
                q=acc(p['attributes']['POSITION']).astype(float); q=(M[:3,:3]@q.T).T+M[:3,3]; ix=acc(p['indices']).ravel() if 'indices' in p else np.arange(len(q)); P.append(q); I.append(ix.astype(np.uint32)+o); o+=len(q)
        for c in nd.get('children',[]): go(c,M)
    for r in j['scenes'][j.get('scene',0)]['nodes']: go(r,np.eye(4))
    return np.concatenate(P).astype(np.float32),np.concatenate(I).reshape(-1,3)
L=[]
for f in sorted(glob.glob(src+'/*.glb')):
    k=os.path.basename(f)[:-4]
    try: P,I=load(f)
    except Exception as e: print(k,'failed',str(e)[:80]); continue
    np.savez(f'{out}/{k}.npz',P=P,I=I); lo,hi=P.min(0),P.max(0); info[k]=dict(t=len(I),lo=lo.round(3).tolist(),hi=hi.round(3).tolist()); L.append(f"{k} {len(I)//100/10}k {'x'.join('%.2f'%v for v in hi-lo)}"+('' if abs(lo[1])<.02 else ' y%.2f'%lo[1]))
json.dump(info,open(out+'/info.json','w')); print(' | '.join(L))
