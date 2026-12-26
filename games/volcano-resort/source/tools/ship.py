# Keeps only the models and materials the game asks for. Produced by Jack Orville Rose Jr
import json,os,re,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
src=''.join(open(f).read() for f in glob.glob('src/data/places.js')+glob.glob('src/render/*.js')+glob.glob('src/ui/*.js')+['src/main.js'])
names=set(re.findall(r"['\"`]([A-Za-z0-9_]+)['\"`]",src))|set(re.findall(r"\b([A-Za-z0-9_]+): \[",open('src/render/dress.js').read()))
idx=json.load(open('dist/assets/props/index.json')); keep={n for n in idx if n in names}
used={m['tex'] for n in keep for m in idx[n]['mats'].values() if m.get('tex')}|names
gone=0
for f in os.listdir('dist/assets/props'):
    if f.endswith('.bin') and f[:-4] not in keep: os.remove('dist/assets/props/'+f); gone+=1
tx=set()
for f in os.listdir('dist/assets/tex'):
    if f.endswith('.ktx2'):
        if f[:-7] in used: tx.add(f[:-7])
        else: os.remove('dist/assets/tex/'+f); gone+=1
json.dump({n:idx[n] for n in idx if n in keep},open('dist/assets/props/index.json','w'),separators=(',',':'))
json.dump({'props':sorted(keep),'tex':sorted(tx)},open('/tmp/used_vr.json','w'))
print('removed',gone,'kept',len(keep),'models',len(tx),'materials')
