import sys; from PIL import Image
f=sys.argv[2:]; c=2; a=[Image.open(x).convert('RGB') for x in f]; w=min(960,a[0].width); a=[x.resize((w,x.height*w//x.width)) for x in a]; h=max(x.height for x in a); o=Image.new('RGB',(w*c,h*((len(a)+c-1)//c)))
for i,x in enumerate(a): o.paste(x,(i%c*w,i//c*h))
o.save(sys.argv[1],quality=87)
