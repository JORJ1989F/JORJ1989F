# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Speaks every line with the open Kokoro voice model (Apache 2.0).
import json,subprocess,os,re,hashlib,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
from kokoro_onnx import Kokoro
D=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {SCENES,RADIO,TAUNT} from './src/data/story.js';console.log(JSON.stringify({SCENES,RADIO,TAUNT}))"],cwd='/home/claude/vr74'))
V=dict(lena=('af_heart',1.06,1.05),tobias=('bm_george',.92,.90),viktor=('bm_lewis',.98,.93),saskia=('af_nicole',1.08,.98),duke=('am_fenrir',1.0,.90),ivo=('am_eric',1.03,1.02),coco=('bf_emma',1.06,1.06),minnow=('af_sky',1.14,1.16))
out='/home/claude/vr74/public/assets/voice'; os.makedirs(out,exist_ok=True); k=Kokoro('/home/claude/dl/kokoro-v1.0.onnx','/home/claude/dl/voices-v1.0.bin'); jobs={}
for s,S in D['SCENES'].items():
    for i,(w,t) in enumerate(S['lines']): jobs[f's_{s}_{i}']=(w,t,0)
for s,L in D['RADIO'].items():
    for i,t in enumerate(L): jobs[f'r_{s}_{i}']=('tobias',t,1)
for w,L in D['TAUNT'].items():
    for i,t in enumerate(L): jobs[f't_{w}_{i}']=(w,t,1)
rng=np.random.default_rng(2); dur={}
for n,(w,t,radio) in jobs.items():
    v,sp,p=V[w]; a,sr=k.create(t,voice=v,speed=sp/p,lang='en-gb' if v[0]=='b' else 'en-us'); a=np.asarray(a,np.float32); a=resample_poly(a,100,int(round(100*p))) if p!=1 else a; ix=np.where(np.abs(a)>.01)[0]; a=a[max(0,ix[0]-500):ix[-1]+2200]
    if radio: b=sosfilt(butter(3,[320,3400],'band',fs=sr,output='sos'),a); b=np.tanh(b*3.0/max(1e-3,np.abs(b).max()))*.8; h=sosfilt(butter(2,[900,5000],'band',fs=sr,output='sos'),rng.standard_normal(len(b)))*.012; m=int(.06*sr); tt=np.arange(m)/sr; c=np.sin(2*np.pi*940*tt)*np.hanning(m)*.12; a=np.concatenate([c,np.zeros(int(.03*sr)),b+h,np.zeros(int(.03*sr)),c[::-1]*.6])
    a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13; a=np.tanh(a*1.05)*.95; sf.write('/tmp/v.wav',a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k',f'{out}/{n}.mp3'],check=True); dur[n]=round(len(a)/sr,2)
json.dump(dur,open('/home/claude/vr74/src/data/voice.json','w')); print(len(dur),'lines',round(sum(dur.values())),'s')
