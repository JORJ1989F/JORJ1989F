import sys,glob; from PIL import Image,ImageDraw
f=sys.argv[2:]; n=int(8); w=240; im=Image.new('RGB',(n*w,((len(f)+n-1)//n)*w)); d=ImageDraw.Draw(im)
for i,p in enumerate(f): im.paste(Image.open(p).convert('RGB').resize((w,w)),(i%n*w,i//n*w)); d.text((i%n*w+4,i//n*w+4),p.split('/')[-1][2:-4],fill='white')
im.save(sys.argv[1],quality=88)
