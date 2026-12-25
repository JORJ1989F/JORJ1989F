# Keeps only what the game uses, then writes the arcade folder and the Windows app folder.
import json,os,shutil,re
os.chdir('/home/claude/mo'); src=open('src/render/flora.js').read()+open('src/render/mats.js').read()+open('src/data/dress.js').read()+open('src/data/places.js').read()+open('src/render/view.js').read()+open('src/render/stage.js').read()+open('src/render/plush.js').read()+open('src/data/orchids.js').read()
idx=json.load(open('dist/assets/props/index.json')); names=set(re.findall(r"'([A-Za-z0-9_]+)'",src)); keep={n for n in idx if n in names}; used={m['tex'] for n in keep for m in idx[n]['mats'].values() if m['tex']}|names
gone=0
for f in os.listdir('dist/assets/props'):
    if f.endswith('.bin') and f[:-4] not in keep: os.remove('dist/assets/props/'+f); gone+=1
for f in os.listdir('dist/assets/tex'):
    if f.endswith('.ktx2') and f[:-7] not in used: os.remove('dist/assets/tex/'+f); gone+=1
json.dump({n:idx[n] for n in idx if n in keep},open('dist/assets/props/index.json','w')); print('removed',gone,'kept',len(keep),'models',sum(len(idx[n]['vars']) for n in keep),'pieces'); json.dump([sorted(keep),sorted(used)],open('/tmp/used.json','w'))
