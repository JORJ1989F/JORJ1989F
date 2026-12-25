# Volcano Ring 1974. Produced by Jack Orville Rose Jr. Packs photographed surfaces (ambientCG, CC0): colour, and normal x, normal y, roughness.
import cv2,glob,numpy as np,os
CC='/home/claude/cc0/'; OUT='/home/claude/vr74/public/assets/m/'; os.makedirs(OUT,exist_ok=True); tot=0
# name: (repo, asset, res, size, tone, saturation)
T={'asphalt':(.62,.62),'asphaltold':(.66,.5),'cobble':(.8,.6),'pave':(.85,.8),'planks':(.9,.8),'board':(1,.9),'grass':(.9,.8),'lush':(1.1,.85),'drygrass':(.95,.75),'leaf':(.9,.8),'blacksand':(.55,.45),'cinder':(.5,.5),'crust':(.42,.4),'lavarock':(.45,.4),'ashg':(.8,.4),'snow':(1,1),'rockdark':(.75,.5),'rockmoss':(.85,.8),'rocklight':(.9,.8),'rockgrey':(.8,.5),'rockwet':(.75,.6),'sulphur':(1.25,1.0),'gravel':(.7,.6),'sand':(.92,.8),'soil':(.8,.8)}
for l in open('/home/claude/vr74/tools/art/mats.txt'):
    n,r,a,k=l.split(); L=glob.glob(f'{CC}ambientcg-materials-{r}/{a}/{k}-JPG/*.jpg'); g=lambda s:next((f for f in L if s in f),None)
    if not g('_Color'): print('miss',n); continue
    S=2048 if n in('asphalt','cobble','board') else 1024; c=cv2.resize(cv2.imread(g('_Color')),(S,S),interpolation=3).astype(np.float32); t,s=T.get(n,(1,1)); m=c.mean(2,keepdims=True); c=np.clip((m+(c-m)*s)*t,0,255)
    ao=g('_AmbientOcclusion')
    if ao: c*=(.45+.55*cv2.resize(cv2.imread(ao,0),(S,S),interpolation=3)/255)[...,None]
    nn=cv2.resize(cv2.imread(g('_NormalGL')),(S,S),interpolation=3); ro=cv2.resize(cv2.imread(g('_Roughness'),0),(S,S),interpolation=3); o=np.dstack([ro,nn[...,1],nn[...,2]])
    cv2.imwrite(OUT+n+'_c.webp',c.astype(np.uint8),[64,86]); cv2.imwrite(OUT+n+'_n.webp',o,[64,86]); tot+=os.path.getsize(OUT+n+'_c.webp')+os.path.getsize(OUT+n+'_n.webp'); print(n,c.mean((0,1))[::-1].round(),ro.mean().round())
print(tot//1024,'KB')
