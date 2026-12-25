# Icebreaker Drift. Speaks every line with the open Kokoro voice model (Apache 2.0), then runs it through a small radio.
import json, subprocess, sys, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
from kokoro_onnx import Kokoro
D=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {RADIO,SCENES,LOGS} from './src/data/story.js';console.log(JSON.stringify({RADIO,SCENES,LOGS}))"]))
V=dict(oren=('am_puck',1.02,1.06),tull=('bm_george',.95,.9),krell=('af_bella',1.03,1.0),wren=('af_sky',1.05,1.12),toll=('am_echo',1.12,1.22),choir=('af_nicole',.95,1.06),haul=('bm_lewis',1.05,.92),lamp=('am_onyx',.86,.84),heart=('am_fenrir',1.05,.93),log=('bf_emma',.98,1.0))
k=Kokoro('dl/kokoro.onnx','dl/voices.bin'); out='public/voice'; os.makedirs(out,exist_ok=True); jobs={}
for key,L in D['RADIO'].items():
    for i,(w,t) in enumerate(L): jobs[f'{key}.{i}']=(w,t,1)
for key,S in D['SCENES'].items():
    n=0
    for sh in S['shots']:
        for w,t in sh['lines']: jobs[f'{key}.{n}']=(w,t,0 if w=='oren' else .6); n+=1
for i,t in enumerate(D['LOGS']): jobs[f'log.{i}']=('log',t,1)
dur={}; rng=np.random.default_rng(3); seen={}
for name,(w,t,radio) in jobs.items():
    voice,sp,pitch=V[w]; a,sr=k.create(t,voice=voice,speed=sp/pitch,lang='en-gb' if voice[0]=='b' else 'en-us'); a=np.asarray(a,np.float32)
    if pitch!=1: a=resample_poly(a,100,int(round(100*pitch)))   # smaller or bigger stuffing
    idx=np.where(np.abs(a)>.01)[0]; a=a[max(0,idx[0]-600):idx[-1]+2400]
    if radio:
        b=sosfilt(butter(3,[260,3900],'band',fs=sr,output='sos'),a); b=np.tanh(b*3.2/max(1e-3,np.abs(b).max()))*.8; hiss=sosfilt(butter(2,[900,5000],'band',fs=sr,output='sos'),rng.standard_normal(len(b)))*.010; a=a*(1-radio)*.8+(b+hiss)*radio
        n=int(.05*sr); tt=np.arange(n)/sr; click=np.sin(2*np.pi*1180*tt)*np.hanning(n)*.10; a=np.concatenate([click,np.zeros(int(.03*sr)),a,np.zeros(int(.03*sr)),click[::-1]*.7])
    a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13; a=np.tanh(a*1.05)*.95; sf.write('/tmp/v.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','56k',f'{out}/{name}.mp3'],check=True); dur[name]=round(len(a)/sr,2)
json.dump(dur,open('src/data/voice.json','w'),indent=0); print(len(dur),'lines',round(sum(dur.values())),'s')
