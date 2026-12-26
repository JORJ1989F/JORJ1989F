import cv2, numpy as np, json, os, glob
S='/home/claude/dl/src'; idx=json.load(open('public/assets/props/index.json')); jobs=[]; meta={}
def fill(d,al):
    a=al[...,None].astype(np.float32); acc=d.astype(np.float32)*a; w=a.copy(); out=acc.copy(); ww=w.copy(); s=2
    while s<256:
        k=(s*2+1,s*2+1); b=cv2.blur(acc,k); bw=cv2.blur(w,k)[...,None] if w.ndim==3 else cv2.blur(w,k); m=(ww<.02); out=np.where(m,b,out); ww=np.where(m,bw,ww); s*=2
    return np.clip(out/np.maximum(ww,1e-3),0,255)
def pack(name,d,n,rough,ao,al,size):
    d=cv2.resize(d,(size,size),interpolation=cv2.INTER_AREA); n=cv2.resize(n,(size,size),interpolation=cv2.INTER_AREA)
    rough=cv2.resize(rough,(size,size),interpolation=cv2.INTER_AREA) if rough is not None else np.full((size,size),200,np.uint8)
    if ao is not None: ao=cv2.resize(ao,(size,size),interpolation=cv2.INTER_AREA); d=np.clip(d.astype(np.float32)*(0.35+0.65*ao[...,None]/255.),0,255)
    if al is not None:
        al=cv2.resize(al,(size,size),interpolation=cv2.INTER_AREA)/255.; d=fill(d,al); a=(al*255).astype(np.uint8)
    else: a=rough
    cv2.imwrite(f'/tmp/texprep/{name}_c.png',np.dstack([d.astype(np.uint8),a]),[cv2.IMWRITE_PNG_COMPRESSION,1])
    nx=n[:,:,2]; ny=n[:,:,1]; cv2.imwrite(f'/tmp/texprep/{name}_n.png',np.dstack([nx,nx,nx,ny]),[cv2.IMWRITE_PNG_COMPRESSION,1]); jobs.append((name,size)); meta[name]={'cut':al is not None,'rough':float(rough.mean()/255)}
R=lambda p:cv2.imread(p)
small={'moss_01','shrub_sorrel_01','grass_medium_02','planter_pot_clay','trowel_01','vintage_oil_lamp_flame','vintage_oil_lamp_glass','bark_debris_01','dry_branches_medium_01','wooden_ladder','hand_truck'}
seen=set(); OLD=json.load(open('public/assets/tex/meta.json'))
for p,v in idx.items():
    for mt in v['mats'].values():
        t=mt['tex']
        if not t or t in seen or t+'' in OLD: continue
        seen.add(t); b=f'{S}/ph/{p}/1k/textures/{t}'; d=R(b+'_diff_1k.jpg'); n=R(b+'_nor_gl_1k.jpg'); arm=R(b+'_arm_1k.jpg')
        if arm is None: arm=R(b+'_rough_1k.jpg'); rough=arm[:,:,1] if arm is not None else None; ao=None; metal=0
        else: rough,ao=arm[:,:,1],arm[:,:,2]; metal=float(arm[:,:,0].mean()/255)
        if n is None: n=np.dstack([np.full(d.shape[:2],255,np.uint8),np.full(d.shape[:2],128,np.uint8),np.full(d.shape[:2],128,np.uint8)])
        al=cv2.imread(f'{S}/alpha/{t}.png',0) if os.path.exists(f'{S}/alpha/{t}.png') else None
        pack(t,d,n,rough,ao,al,512 if t in small else 1024); meta[t]['metal']=round(metal,2)
W='coast_sand_01 square_tiles_03 coral_stone_wall blue_painted_planks distressed_painted_planks floor_tiles_06 corrugated_iron_02 blue_metal_plate metal_plate container_side box_profile_metal_sheet river_small_rocks bamboo_wall dark_wooden_planks rock_face_03 grass_ground mossy_cobblestone mossy_stone_wall volcanic_herringbone_01 volcanic_rock_tiles rusty_metal marble_01 granite_tile_03 dark_paneled_wood diagonal_parquet floor_pattern_02 rock_boulder_dry slab_tiles'.split()
for w in W:
    b=f'{S}/tex/{w}/2k/{w}'; arm=R(b+'_arm_2k.jpg'); r=arm[:,:,1] if arm is not None else (R(b+'_rough_2k.jpg')[:,:,1] if os.path.exists(b+'_rough_2k.jpg') else None)
    if not os.path.exists(b+'_diff_2k.jpg'): print('MISSING',w); continue
    pack(w,R(b+'_diff_2k.jpg'),R(b+'_nor_gl_2k.jpg'),r,arm[:,:,2] if arm is not None else None,None,2048 if w in('coast_sand_01','coral_stone_wall','rock_face_03','rock_boulder_dry','marble_01','mossy_cobblestone','slab_tiles','grass_ground') else 1024)
for w in ['Lava004','Lava001']:
    b=f'{S}/tex/{w}/2K-JPG/{w}_2K-JPG_'; e=R(b+'Emission.jpg'); pack(w,R(b+'Color.jpg'),R(b+'NormalGL.jpg'),e.max(2),None,None,1024)
meta={**OLD,**meta}; json.dump(jobs,open('/tmp/texprep/jobs.json','w')); json.dump(meta,open('public/assets/tex/meta.json','w')); print(len(jobs))
