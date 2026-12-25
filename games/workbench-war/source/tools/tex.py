# Workbench War. Produced by Jack Orville Rose Jr. Shrinks CC0 surfaces and room light for the game, and paints the rug.
import cv2, glob, os, numpy as np, shutil
O='/home/claude/ww/public/tex/'; S='/home/claude/ww/public/sky/'; os.makedirs(O,exist_ok=True); os.makedirs(S,exist_ok=True)
def f(n,k,r): g=glob.glob(f'/home/claude/ph/textures-*/{n}/{r}/{n}_{k}_{r}.jpg'); return cv2.imread(g[0]) if g else None
def w(p,im,q): cv2.imwrite(O+p+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
T=dict(bench='hinoki_planks',shelf='distressed_painted_planks',block='green_metal_rust',attic='weathered_brown_planks',parquet='herringbone_parquet',carpet='dirty_carpet',plate='metal_plate_02',oak='oak_wood_planks')
for k,n in T.items():
    c=f(n,'diff','2k'); w(k+'_c',c,84); w(k+'_n',f(n,'nor_gl','2k'),88); w(k+'_r',cv2.resize(f(n,'arm','2k'),(1024,1024),interpolation=cv2.INTER_AREA),82)
for n in 'plywood coated_pine rough_wood rusty_metal_04 blue_metal_plate concrete_floor_worn_001 curly_teddy_natural poly_wool_herringbone hessian_230 velour_velvet old_planks_02 rust_coarse_01 fine_grained_wood brushed_concrete knitted_fleece rough_linen ribbed_corduroy'.split():
    c=f(n,'diff','1k'); c=f(n,'col','1k') if c is None else c; w(n+'_c',c,82); w(n+'_n',f(n,'nor_gl','1k'),86); w(n+'_r',cv2.resize(f(n,'arm','1k'),(512,512),interpolation=cv2.INTER_AREA),80)
for i,h in enumerate(['carpentry_shop_02','artist_workshop','autoshop_01','lythwood_room','hayloft']):
    d=glob.glob(f'/home/claude/ph/hdris-*/{h}')[0]; shutil.copy(f'{d}/{h}_1k.hdr',S+f'{i}.hdr'); a=cv2.imread(f'{d}/{h}_2k.hdr',cv2.IMREAD_UNCHANGED); lum=np.median(a.mean(2)); m=np.clip(a/(a+1.0),0,1)**(1/2.2); cv2.imwrite(S+f'{i}.webp',(m*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]); print(h,'median',round(float(lum),3),'mean',round(float(a.mean()),3),'max',a.max())
