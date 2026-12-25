# Punch-card icon, drawn new at each size. Produced by Jack Orville Rose Jr.
from PIL import Image, ImageDraw
import struct, io
def draw(s):
    k=8 if s<64 else 4; S=s*k; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); u=S/32
    R=lambda x0,y0,x1,y1,c: d.rectangle([round(x0*u),round(y0*u),round(x1*u)-1,round(y1*u)-1],fill=c)
    R(0,0,32,32,'#2B2F36'); R(5,2,27,30,'#EFE6D2')
    n=4 if s>=32 else 3; w=22/(n+.6)
    for r in range(3):
        for c in range(n):
            x=5+w*.3+c*w+w*.14; y=5+r*6
            if r*n+c< n*2+1: R(x,y,x+w*.62,y+4,'#2B2F36')
            else: R(x,y,x+w*.62,y+4,'#d5c8a8')
    # needle in the red
    d.polygon([(8*u,27.4*u),(9.2*u,24.2*u),(24.6*u,21.6*u),(10*u,28.4*u)],fill='#F0643C'); R(6.6,24,10.4,28,'#2B2F36')
    return im.resize((s,s),Image.LANCZOS)
sz=[16,20,24,32,48,64,128,256]; ims=[]
for s in sz: b=io.BytesIO(); draw(s).save(b,'PNG'); ims.append(b.getvalue())
off=6+16*len(sz); h=struct.pack('<HHH',0,1,len(sz)); body=b''
for s,b in zip(sz,ims): h+=struct.pack('<BBBBHHII',s%256,s%256,0,0,1,32,len(b),off+len(body)); body+=b
open('windows-app/icon.ico','wb').write(h+body); draw(512).save('windows-app/icon.png'); draw(256).save('public/icon.png')
