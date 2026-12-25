# Aurora Hauler. Produced by Jack Orville Rose Jr. Speaks every line with the open Kokoro voice model (Apache 2.0). Road lines go through a small radio.
import json,subprocess,os,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
from kokoro_onnx import Kokoro
D=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {RADIO,SCENES} from './src/data/story.js';console.log(JSON.stringify({RADIO,SCENES}))"]))
V=dict(nell=('af_heart',1.06,1.12),dov=('am_puck',1.10,1.16),oona=('bf_isabella',.98,.94),moss=('bm_george',1.0,.88),cass=('af_bella',1.08,1.0),gran=('bf_emma',.90,1.04),burl=('am_fenrir',1.05,.86),madge=('bf_alice',1.10,.95),lune=('af_nicole',1.0,1.06),quill=('bm_lewis',1.08,1.04),osk=('am_onyx',.88,.80))
k=Kokoro('dl/kokoro.onnx','dl/voices.bin'); out='public/voice'; os.makedirs(out,exist_ok=True); jobs={}
for key,L in D['RADIO'].items():
    for i,(w,t) in enumerate(L): jobs[f'{key}.{i}']=(w,t,1 if w not in('nell','dov','oona') else .35)
for key,S in D['SCENES'].items():
    n=0
    for sh in S['shots']:
        for w,t in sh[1]: jobs[f's.{key}.{n}']=(w,t,.8 if w=='moss' or (w=='cass' and key=='z4') else 0); n+=1
dur={}; rng=np.random.default_rng(3); buf=[]; at=0; SR=24000
for name,(w,t,radio) in jobs.items():
    v,sp,pitch=V[w]; a,sr=k.create(t,voice=v,speed=sp/pitch,lang='en-gb' if v[0]=='b' else 'en-us'); a=np.asarray(a,np.float32)
    if pitch!=1: a=resample_poly(a,100,int(round(100*pitch)))
    ix=np.where(np.abs(a)>.01)[0]; a=a[max(0,ix[0]-400):ix[-1]+2000]
    if radio:
        b=sosfilt(butter(3,[280,3700],'band',fs=sr,output='sos'),a); b=np.tanh(b*3/max(1e-3,np.abs(b).max()))*.8; b+=sosfilt(butter(2,[900,5000],'band',fs=sr,output='sos'),rng.standard_normal(len(b)))*.007; a=a*(1-radio)*.9+b*radio
        if radio>.9: n=int(.045*sr); tt=np.arange(n)/sr; c=np.sin(2*np.pi*1320*tt)*np.hanning(n)*.09; a=np.concatenate([c,np.zeros(int(.02*sr)),a,c*.6])
    a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13; a=np.tanh(a*1.05)*.95; dur[name]=[round(at/SR,3),round(len(a)/SR,3)]; buf+=[a,np.zeros(int(.12*SR))]; at+=len(a)+int(.12*SR)
x=np.concatenate(buf); sf.write('/tmp/voice.wav',x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/voice.wav','-ac','1','-c:a','libmp3lame','-b:a','56k','public/audio/voice.mp3'],check=True); json.dump(dur,open('public/audio/voice.json','w'),separators=(',',':')); print(len(dur),'lines',round(at/SR),'s')
