import json,sys,glob,os,numpy as np
def mat(n):
    if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
    m=np.eye(4); s=n.get('scale',[1,1,1]); q=n.get('rotation',[0,0,0,1]); t=n.get('translation',[0,0,0]); x,y,z,w=q
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]); m[:3,:3]=R*np.array(s); m[:3,3]=t; return m
for f in sorted(glob.glob('/home/claude/ph/models-*/*/1k/*.gltf')):
    g=json.load(open(f)); out=[]
    def walk(i,M):
        n=g['nodes'][i]; M=M@mat(n)
        if 'mesh' in n:
            lo=np.full(3,1e9); hi=-lo; tr=0
            for p in g['meshes'][n['mesh']]['primitives']:
                a=g['accessors'][p['attributes']['POSITION']]; tr+=g['accessors'][p['indices']]['count']//3
                for c in range(8):
                    v=np.array([(a['min'],a['max'])[c>>k&1][k] for k in range(3)]+[1]); v=(M@v)[:3]; lo=np.minimum(lo,v); hi=np.maximum(hi,v)
            out.append((n.get('name'),lo,hi,tr))
        for c in n.get('children',[]): walk(c,M)
    for r in g['scenes'][0]['nodes']: walk(r,np.eye(4))
    lo=np.min([o[1] for o in out],0); hi=np.max([o[2] for o in out],0); f3=lambda a:' '.join('%.2f'%x for x in a)
    print(f.split('/')[-3],'| size',f3(hi-lo),'| min',f3(lo),'| tris',sum(o[3] for o in out),'| n',len(out))
    if 1<len(out)<14: print('   ',' ; '.join(f"{o[0]}[{f3(o[2]-o[1])}]" for o in out))
