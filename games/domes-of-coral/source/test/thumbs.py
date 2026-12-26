import cv2,glob,os
U='/home/claude/dc/game/public/ui/'; O='/home/claude/dc/out/s_'
for f in glob.glob(O+'z_*.jpg'): cv2.imwrite(U+os.path.basename(f)[2:],cv2.resize(cv2.imread(f),(560,350),interpolation=cv2.INTER_AREA),[1,88])
def cut(src,n,x,y):
    a=cv2.imread(O+src+'.jpg'); k=a.shape[1]/1280; w,h=176,110; x=min(max(x-w/2,0),1280-w); y=y-h/2; b=a[int(y*k):int((y+h)*k),int(x*k):int((x+w)*k)]; cv2.imwrite(U+'dome_'+n+'.jpg',b,[1,88])
for n,x,y in (('nursery',77,583),('bakery',322,600),('library',477,607),('lantern',640,604),('garden',802,607),('workshop',957,600),('belfry',1202,583)): cut('dall',n,x,y)
cut('dnone','none',640,604)
