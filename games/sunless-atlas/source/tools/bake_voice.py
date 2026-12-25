# Sunless Atlas. Produced by Jack Orville Rose Jr. Speaks every line with Kokoro-82M (Apache 2.0), then shapes each plush voice.
import json,os,subprocess,numpy as np
from kokoro_onnx import Kokoro
from scipy.io import wavfile
K=Kokoro('/home/claude/work/kokoro-v1.0.int8.onnx','/home/claude/work/voices-v1.0.bin'); OUT='/home/claude/work/sunless/public/voice/'; os.makedirs(OUT,exist_ok=True)
SP={'rhea':(1.0,1.10),'dot':(.95,1.06),'percival':(1.08,1.02),'burrow':(.88,.86),'chandelier':(.88,1.12),'undertow':(.86,.90),'choir':(.90,.88),'umber':(.84,.74),'folk':(1.02,1.24)}; D={}
for k,l,v,w in json.load(open('/home/claude/work/lines.json')):
    sp,p=SP[w]; x,sr=K.create(l.replace('ed-','ed'),voice=v,speed=sp/p**.5,lang='en-gb' if v[0]=='b' else 'en-us'); x=np.asarray(x,np.float32); a=np.abs(x)>.012; i=np.argmax(a); j=len(a)-np.argmax(a[::-1]); x=x[max(0,i-600):j+2400]; x=x/np.abs(x).max()*.86
    wavfile.write('/tmp/v.wav',sr,(x*32767).astype(np.int16)); big=w in('burrow','undertow','choir','umber','chandelier'); fx=f'asetrate={int(sr*p)},aresample=44100,highpass=f=90,loudnorm=I=-17:TP=-1.5'+(',aecho=.8:.5:60|130:.22|.12' if big else ',aecho=.8:.35:45:.12')
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/v.wav','-af',fx,'-ac','1','-ar','44100','-codec:a','libmp3lame','-b:a','72k',OUT+k+'.mp3'],check=True); D[k]=round(len(x)/sr/p+.15,2)
json.dump(D,open(OUT+'len.json','w')); print(len(D),'lines',round(sum(D.values())),'s')
