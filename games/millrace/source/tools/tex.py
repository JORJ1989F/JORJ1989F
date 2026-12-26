# Millrace. Produced by Jack Orville Rose Jr. Gathers the photographed surfaces (CC0) and packs colour, normal and roughness.
import cv2,numpy as np,json,os,sys,glob
G='/home/claude/jorj1989f/games/'; from kit import MATS,MN; OUT='public/tex/'; os.makedirs(OUT,exist_ok=True)
H=G+'headcam-simulators/tex/'; W=G+'workbench-war/tex/'; F=G+'foundry-nine/assets/tex/'; LB=G+'lock-and-barrel/tex/'; FL=G+'first-loaf/assets/'; IB=G+'ironbeam-rescue/tex/'
S=dict(brick=(H+'brick_a.jpg',H+'brick_n.jpg'),soot=(FL+'brick_c.webp',FL+'brick_n.webp'),tile=(LB+'metro_c.webp',LB+'metro_n.webp'),worn=(F+'01a.jpg',F+'01n.jpg',F+'01m.jpg'),conc=(W+'brushed_concrete_c.webp',W+'brushed_concrete_n.webp',W+'brushed_concrete_r.webp'),stain=(F+'00a.jpg',F+'00n.jpg',F+'00m.jpg'),quarry=(LB+'quarry_c.webp',LB+'quarry_n.webp'),plank=(F+'10a.jpg',F+'10n.jpg',F+'10m.jpg'),oldplank=(W+'old_planks_02_c.webp',W+'old_planks_02_n.webp',W+'old_planks_02_r.webp'),weather=(W+'attic_c.webp',W+'attic_n.webp',W+'attic_r.webp'),beam=(W+'rough_wood_c.webp',W+'rough_wood_n.webp',W+'rough_wood_r.webp'),oak=(W+'oak_c.webp',W+'oak_n.webp',W+'oak_r.webp'),green=(W+'block_c.webp',W+'block_n.webp',W+'block_r.webp'),blue=(W+'blue_metal_plate_c.webp',W+'blue_metal_plate_n.webp',W+'blue_metal_plate_r.webp'),paint=(F+'03a.jpg',F+'03n.jpg',F+'03m.jpg'),steel=(F+'03a.jpg',F+'03n.jpg',F+'03m.jpg'),iron=(W+'plate_c.webp',W+'plate_n.webp',W+'plate_r.webp'),rust=(W+'rusty_metal_04_c.webp',W+'rusty_metal_04_n.webp',W+'rusty_metal_04_r.webp'),rustsolid=(W+'rust_coarse_01_c.webp',W+'rust_coarse_01_n.webp',W+'rust_coarse_01_r.webp'),chequer=(F+'02a.jpg',F+'02n.jpg',F+'02m.jpg'),corr=(FL+'tin_c.webp',FL+'tin_n.webp'),brass=(LB+'brass_c.webp',LB+'brass_n.webp'),canvas=(W+'hessian_230_c.webp',W+'hessian_230_n.webp',W+'hessian_230_r.webp'),plaster=(H+'stucco_a.jpg',H+'stucco_n.jpg'),hazard=(F+'11a.jpg',F+'11n.jpg',F+'11m.jpg'),dirt=(H+'dirt_a.jpg',H+'dirt_n.jpg'),snow=(H+'snow_a.jpg',H+'snow_n.jpg'),slate=(F+'07a.jpg',F+'07n.jpg',F+'07m.jpg'),grate=(F+'08a.jpg',F+'08n.jpg',F+'08m.jpg'),rubber=(FL+'asphalt_c.webp',FL+'asphalt_n.webp'),glow=None)
DESAT=dict(quarry=(.5,1.05),brick=(.30,1.1),soot=(.2,1.25),plank=(.25,1.15),oak=(.25,1.05),floor=(0,1))
FLAT=dict(worn=.5,stain=.75,plaster=.7)
WHITEN=dict(paint=.82,steel=.80,brass=None,iron=.42,slate=.30,rubber=.10,canvas=.62) # neutral surfaces that the kit tints
avg={}; N=1024
for i,m in enumerate(MN):
    q=S[m]
    if q is None: avg[m]=[.8,.8,.8]; continue
    c=cv2.imread(q[0])[:,:,:3]; n=cv2.imread(q[1])[:,:,:3]; c=cv2.resize(c,(N,N),interpolation=cv2.INTER_AREA); n=cv2.resize(n,(N,N),interpolation=cv2.INTER_AREA); lum=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
    if m in WHITEN and WHITEN[m]: # keep the wear, lose the hue
        g=lum/max(lum.mean(),1e-3); g=1+(g-1)*(.55 if m in('paint','steel') else 1); v=np.clip(g*WHITEN[m],0,1); k=.0 if m!='iron' else .25; hue=c.astype(np.float32)/255/np.maximum(lum[...,None],.02); c=np.clip(v[...,None]*(1-k+k*hue)*255,0,255).astype(np.uint8)
    if m in DESAT: d,g=DESAT[m]; f=c.astype(np.float32); f=(f+(lum[...,None]*255-f)*d)*g; c=np.clip(f,0,255).astype(np.uint8)
    if m in FLAT: f=c.astype(np.float32); mu=f.reshape(-1,3).mean(0); c=np.clip(mu+(f-mu)*FLAT[m],0,255).astype(np.uint8)
    if m=='brass': g=lum/lum.mean(); c=np.clip(np.stack([g*118,g*188,g*226],2),0,255).astype(np.uint8)
    if len(q)>2:
        r=cv2.imread(q[2])
        if r.ndim==3: s=[r[:,:,j].std() for j in range(3)]; r=r[:,:,1]
        r=cv2.resize(r,(N,N),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    else: g=cv2.GaussianBlur(lum,(0,0),1.2); r=.5+(g.mean()-g)*.9
    r=np.clip(.5+(r-r.mean()),0,1) # stored round the middle; the kit gives each surface its level
    o=np.stack([r*255,n[:,:,1],n[:,:,2]],2).astype(np.uint8) # B=rough G=ny R=nx
    cv2.imwrite(f'{OUT}{m}_c.webp',c,[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(f'{OUT}{m}_n.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86]); a=((c.astype(np.float32)/255)**2.2).reshape(-1,3).mean(0)[::-1]; avg[m]=[round(float(x),4) for x in a]
props={}
avg['props']=props; os.makedirs('build',exist_ok=True); json.dump(avg,open('build/avg.json','w')); print({k:v for k,v in avg.items() if k!='props'}); print(sum(os.path.getsize(f) for f in glob.glob(OUT+'*'))//1024,'KB')
