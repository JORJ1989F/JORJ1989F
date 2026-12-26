# Cuts the icon to every size Windows asks for. Produced by Jack Orville Rose Jr
import cv2,numpy as np
from PIL import Image
a=cv2.imread('../out/icon.png',cv2.IMREAD_UNCHANGED); ys,xs=np.where(a[...,3]>20); a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]; n=max(a.shape[:2])+8; o=np.zeros((n,n,4),np.uint8); y=(n-a.shape[0])//2; x=(n-a.shape[1])//2; o[y:y+a.shape[0],x:x+a.shape[1]]=a
im=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)); im.resize((512,512),Image.LANCZOS).save('../app/build/icon.png'); im.resize((256,256),Image.LANCZOS).save('../game/public/ui/icon.png')
Z=[16,20,24,32,40,48,64,128,256]; im.resize((256,256),Image.LANCZOS).save('../app/build/icon.ico',sizes=[(z,z) for z in Z],append_images=[im.resize((z,z),Image.LANCZOS) for z in Z[:-1]])
