import sys; sys.path.insert(0,'/home/claude/ao/art')
from exr import *; import subprocess
def clouds(d):
    h,w=d['rgb'].shape[:2]; z=np.minimum(d['z'],1e5); np.concatenate([d['rgb'],z[...,None]],2).astype(np.float32).tofile('/tmp/ci.f32'); subprocess.run(['/tmp/clouds',str(w),str(h),'/tmp/ci.f32','/tmp/co.f32'],check=True); return np.fromfile('/tmp/co.f32',np.float32).reshape(h,w,3)
if __name__=='__main__':
    x=clouds(load(sys.argv[1])); cv2.imwrite('/tmp/c.jpg',cv2.resize(tone(x,.6)[...,::-1],(1400,560)))
