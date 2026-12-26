# Four Islands Flying Club. Produced by Jack Orville Rose Jr. The icon: a brass-cornered logbook with a raised map of the first island.
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np
S=1024; o=Image.new('RGBA',(S,S)); d=ImageDraw.Draw(o)
sh=Image.new('RGBA',(S,S)); ImageDraw.Draw(sh).rounded_rectangle((110,120,950,980),60,fill=(10,20,40,150)); o.alpha_composite(sh.filter(ImageFilter.GaussianBlur(26)))
d.rounded_rectangle((120,86,930,940),46,fill=(247,240,223)); 
for i in range(5): d.line((900-i*0,110+0,900,910),fill=(200,190,165),width=2)
for i in range(6): d.rounded_rectangle((120,86,928-i*7,940-i*7),46,outline=(214,204,180),width=3)
d.rounded_rectangle((84,60,892,906),54,fill=(20,40,75)); d.rounded_rectangle((84,60,190,906),54,fill=(13,27,54)); d.rectangle((150,60,190,906),fill=(13,27,54))
R=Image.open('/home/claude/flying/public/land/ferry_r.webp').convert('RGB').crop((150,170,830,850)).resize((620,620),Image.LANCZOS)
a=np.asarray(R).astype(float); land=(np.abs(a-a[4,4]).sum(-1)>46)&(a[...,2]<a[...,0]+18); m=Image.fromarray((land*255).astype('uint8')).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(1.2))
px,py=226,170; d.rounded_rectangle((px-16,py-16,px+636,py+636),30,fill=(199,154,69)); d.rounded_rectangle((px,py,px+620,py+620),20,fill=(140,203,234))
wh=Image.new('RGB',(620,620),(247,240,223)); hh=m.filter(ImageFilter.MaxFilter(21)); o.paste(wh,(px,py),hh); dk=Image.new('RGB',(620,620),(74,47,32)); o.paste(dk,(px+10,py+14),m)
g=np.asarray(R).astype(float); lum=g.mean(-1,keepdims=True)/110; col=np.clip(np.array([112,150,70])*lum*1.15,0,255).astype('uint8'); o.paste(Image.fromarray(col),(px,py),m)
B=(199,154,69); H=(242,210,122)
for x,y,sx,sy in((84,60,1,1),(892,60,-1,1),(84,906,1,-1),(892,906,-1,-1)): d.polygon([(x,y+sy*30),(x+sx*30,y),(x+sx*170,y),(x,y+sy*170)],fill=B); d.line([(x+sx*150,y+sy*8),(x+sx*8,y+sy*150)],fill=H,width=10); d.ellipse((x+sx*52-15,y+sy*52-15,x+sx*52+15,y+sy*52+15),fill=H)
# a little brass plane over the island
def pl(pts,f): d.polygon([(px+470+u*1.5,py+140+v*1.5) for u,v in pts],fill=f)
for q,f in((10,(20,40,75)),(0,(247,240,223))): pl([(x+ (q and 0),y+q) for x,y in [(-90,16),(90,-44),(98,-24),(-82,40)]],f); pl([(x,y+q) for x,y in [(-16,-62),(6,-66),(34,72),(18,78)]],f); pl([(x,y+q) for x,y in [(-10,78),(50,56),(54,68),(-6,92)]],f)
o.save('/home/claude/flying/electron/icon.png'); o.resize((256,256),Image.LANCZOS).save('/home/claude/flying/public/icon.png'); o.save('/home/claude/flying/electron/icon.ico',sizes=[(s,s) for s in(16,24,32,48,64,128,256)])
o.resize((420,420)).save('/tmp/ic.png')
