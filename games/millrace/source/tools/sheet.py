import sys
from PIL import Image
a=sys.argv[1:]; c=2; w=960
if a[0].startswith('-'): c=int(a[0][1:]); a=a[1:]; w=1920//c
f=a[1:]; I=[Image.open(p).convert('RGB') for p in f]; h=round(w*I[0].height/I[0].width); S=Image.new('RGB',(c*w,h*((len(f)+c-1)//c)))
for i,p in enumerate(I): S.paste(p.resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h))
S.save(a[0],quality=86)
