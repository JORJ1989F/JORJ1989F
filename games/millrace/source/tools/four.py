import sys; from PIL import Image
n=int(sys.argv[2]) if len(sys.argv)>2 else 4; S=Image.new('RGB',(1920,540*((n+1)//2)))
for i in range(n): S.paste(Image.open(f'/tmp/{sys.argv[1]}{i}.jpg').resize((960,540)),((i%2)*960,(i//2)*540))
S.save(f'/tmp/{sys.argv[1].upper()}.jpg',quality=86)
