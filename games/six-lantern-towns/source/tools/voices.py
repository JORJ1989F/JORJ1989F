import json,subprocess,numpy as np,soundfile as sf,os
from kokoro_onnx import Kokoro
P='/home/claude/probe/';k=Kokoro(P+'kokoro.onnx',P+'voices.bin')
V={'tove':('bf_emma',1.0),'iver':('bm_george',1.06),'rask':('bf_isabella',1.04)}
for key,(who,text) in json.load(open('/tmp/lines.json')).items():
    v,sp=V[who]; t=text
    for a,b in [('Smedvik','Smed-vick'),('Klokkenes','Klock-en-ness'),('Fergesund','Fair-guh-soond'),('Garnholm','Garn-holm'),('Oljehavn','Ol-yuh-hahvn'),('Stjernvik','Shairn-vick'),('Tove','Toe-vuh'),('Iver','Eever')]: t=t.replace(a,b)
    s,r=k.create(t,voice=v,speed=sp,lang='en-gb'); sf.write('/tmp/v.wav',s,r)
    # Iver and Rask come over a radio, Tove is close
    f='highpass=f=260,lowpass=f=3900,acompressor=threshold=-20dB:ratio=4,' if who!='tove' else 'highpass=f=90,'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af',f+'loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1','-b:a','72k',f'/home/claude/six/web/assets/voice/{key}.mp3'])
print(len(os.listdir('/home/claude/six/web/assets/voice')))
