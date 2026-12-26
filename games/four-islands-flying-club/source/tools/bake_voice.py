# Four Islands Flying Club. Speaks every line with the open Kokoro voice model (Apache 2.0). Radio lines get a small radio.
import json, subprocess, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
from kokoro_onnx import Kokoro
J=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {LINE_IDS} from './src/data/story.js';import {MISSIONS} from './src/data/missions.js';console.log(JSON.stringify(LINE_IDS(MISSIONS)))"]))
V=dict(poppy=('bf_lily',1.04,1.10),strutt=('bm_fable',.96,.95),wick=('bf_emma',.88,.90),moss=('am_puck',1.08,1.14),nettle=('bf_isabella',1.06,1.04)); D='../icebreaker/dl/'
k=Kokoro(D+'kokoro.onnx',D+'voices.bin'); out='public/voice'; dur=json.load(open('src/data/voice.json')) if os.path.exists('src/data/voice.json') else {}; rng=np.random.default_rng(3); txt=json.load(open('/tmp/vtxt.json')) if os.path.exists('/tmp/vtxt.json') else {}
bp=lambda x,lo,hi,sr,o=3:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
for n,(w,t) in J.items():
    if txt.get(n)==t and os.path.exists(f'{out}/{n}.mp3'): continue
    v,sp,pi=V[w]; a,sr=k.create(t,voice=v,speed=sp/pi,lang='en-gb' if v[0]=='b' else 'en-us'); a=np.asarray(a,np.float32); a=resample_poly(a,100,int(round(100*pi))); i=np.where(np.abs(a)>.01)[0]; a=a[max(0,i[0]-500):i[-1]+2200]
    if '.b' not in n and '.w' not in n and not any(n.startswith(s+'.') for s in('opening','mill','cont','ice','rim','ending')): b=np.tanh(bp(a,280,3600,sr)*3/max(1e-3,np.abs(a).max()))*.7; e=int(.045*sr); c=np.sin(np.arange(e)/sr*2*np.pi*1050)*np.hanning(e)*.09; a=np.concatenate([c,np.zeros(900),b+bp(rng.standard_normal(len(b)),800,4500,sr,2)*.008,np.zeros(500),c*.6])
    a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13; a=np.tanh(a*1.05)*.95; f=f'/tmp/v{os.getpid()}.wav'; sf.write(f,a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','48k',f'{out}/{n}.mp3'],check=True); dur[n]=round(len(a)/sr,2); txt[n]=t
    if len(txt)%25==0: print(len(txt),flush=True); json.dump(dur,open('src/data/voice.json','w')); json.dump(txt,open('/tmp/vtxt.json','w'))
json.dump({n:dur[n] for n in J},open('src/data/voice.json','w'),indent=0); json.dump(txt,open('/tmp/vtxt.json','w')); print('done',len(J),round(sum(dur.values())),'s')
