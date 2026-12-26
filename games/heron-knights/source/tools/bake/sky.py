# Heron Knights. Produced by Jack Orville Rose Jr. sky.py [name ...]. Numbers: sun az, el, sun colour, zenith, horizon, sun glow, cloud ambient, light from below, cover, base m, top m, density, haze, seed, scale, moon, towers, cirrus
import subprocess,sys,time,os; from PIL import Image; import numpy as np
S=dict(
 perch=[-19,8.5, 12,8.4,5.2, .07,.26,.78, .74,.80,.80, 3.0,1.7,.7, .20,.33,.60, .42,.13,.05, .33,1100,6800,.0080,.000014,.13,.8,0,1.0,.9],
 steam=[20,7.5, 13,5.6,1.7, .22,.26,.52, 1.6,.72,.27, 3.6,1.5,.42, .20,.17,.32, .75,.20,.05, .40,900,8200,.0085,.000014,.47,.95,0,1.0,1.0],
 arch=[-8,15, 3.2,3.4,3.9, .13,.17,.25, .50,.55,.64, .55,.6,.7, .15,.18,.26, .36,.10,.05, .62,700,5200,.0085,.000020,.71,1.05,0,.55,0],
 sea=[10,10, 9,6.4,3.4, .46,.38,.32, 1.7,1.18,.68, 2.6,1.7,.8, .26,.21,.20, 1.5,.42,.08, .44,500,9500,.0095,.000019,.29,1.15,0,1.0,.4],
 night=[-17,8.2, 1.5,1.9,2.9, .010,.020,.060, .055,.085,.16, .16,.22,.38, .020,.032,.068, .42,.11,.025, .33,1000,6600,.0080,.000011,.88,.85,1,1.0,.5],
 storm=[-30,12, 1.4,1.6,2.1, .030,.040,.075, .20,.22,.29, .12,.14,.2, .055,.065,.10, .60,.17,.05, .64,500,9800,.0095,.000019,.63,1.2,0,1.0,0])
for k in sys.argv[1:] or S:
    t=time.time(); b=subprocess.run(['/tmp/skyb',*map(str,S[k])],capture_output=True).stdout; im=Image.frombytes('RGB',(5120,1536),b); im.save(f'public/tex/dome_{k}.webp',quality=86,method=4); im.resize((1280,384)).save(f'/tmp/look/dome_{k}.jpg'); print(k,round(time.time()-t),'s',os.path.getsize(f'public/tex/dome_{k}.webp')//1024,'KB',flush=True)
