# Workbench War. Produced by Jack Orville Rose Jr. Speaks every line with the Kokoro voice model (Apache 2.0), then makes each toy sound its size.
import json, numpy as np, subprocess, soundfile as sf, os
from kokoro_onnx import Kokoro
K=Kokoro('/tmp/kok.onnx','/tmp/kv.bin'); V=dict(olive=('bf_emma',1.10,1.13,'en-gb'),rafe=('bm_george',1.0,.97,'en-gb'),nana=('bf_isabella',.98,1.0,'en-gb'),wick=('bm_fable',1.10,1.08,'en-gb'),hob=('am_onyx',.95,1.02,'en-us'),midge=('af_nicole',1.08,1.18,'en-us'),pock=('am_puck',1.02,1.08,'en-us')); info={}
for k,w,t in json.load(open('/tmp/lines.json')):
    v,sp,pit,la=V[w]; x,sr=K.create(t,voice=v,speed=sp/pit*1.04,lang=la); f=f'public/audio/voice/{k}.mp3'; sf.write('/tmp/v.wav',x,sr); radio='highpass=f=120,' ; subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af',f'asetrate={int(sr*pit)},aresample=44100,{radio}silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2:LRA=7','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','64k',f],check=True); info[k]=round(float(subprocess.run(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout),2)
json.dump(info,open('src/data/voice.json','w')); print(len(info),sum(info.values()))
