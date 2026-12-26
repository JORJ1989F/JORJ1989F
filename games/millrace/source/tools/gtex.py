# Millrace. Produced by Jack Orville Rose Jr. Ground surfaces for the valley (CC0 photographs), colour + normal + roughness.
import cv2,numpy as np,os
G='/home/claude/jorj1989f/games/'; H=G+'headcam-simulators/tex/'; FL=G+'first-loaf/assets/'; GG=G+'goose-gate/tex/'; O='public/tex/'
S=[('turf',H+'turf_a.jpg',H+'turf_n.jpg'),('soil',GG+'soil_c.webp',GG+'soil_n.webp'),('cliff',H+'cliff_a.jpg',H+'cliff_n.jpg'),('dirt',H+'dirt_a.jpg',H+'dirt_n.jpg'),('gravel',FL+'gravel_c.webp',FL+'gravel_n.webp'),('mud',H+'rock_a.jpg',H+'rock_n.jpg'),('snow',H+'snow_a.jpg',H+'snow_n.jpg'),('asphalt',GG+'asphalt_c.webp',GG+'asphalt_n.webp'),('litter',FL+'litter_c.webp',FL+'litter_n.webp')]
for n,c,m in S:
    c=cv2.resize(cv2.imread(c)[:,:,:3],(1024,1024),interpolation=cv2.INTER_AREA); m=cv2.resize(cv2.imread(m)[:,:,:3],(1024,1024),interpolation=cv2.INTER_AREA); l=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; r=np.clip(.5+(l.mean()-l)*.9,0,1); f=c.astype(np.float32); lo=cv2.GaussianBlur(f,(0,0),110); f=np.clip(f-(lo-lo.reshape(-1,3).mean(0))*.8,0,255) # even out the big blotches
    cv2.imwrite(O+f'g_{n}_c.webp',f.astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(O+f'g_{n}_n.webp',np.stack([r*255,m[:,:,1],m[:,:,2]],2).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,85]); print(n,(f.reshape(-1,3).mean(0)[::-1]/255).round(2),end=' ')
