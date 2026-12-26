import json,shutil,os
M='/home/claude/jorj1989f/games/monsoon-orchid/assets/'; O='public/assets/'
props=['fern_02','grass_medium_01','rock_moss_set_01','shrub_02','boulder_01','namaqualand_boulder_02','stone_01','shrub_04']
I=json.load(open(M+'props/index.json')); json.dump({k:I[k] for k in props},open(O+'props/index.json','w')); tex={'Moss002','Rock030','Rock035','Rock058','Rope001','bark_brown_02','bark_willow','brown_planks_09','brown_mud_leaves_01','dark_rock','mud_forest','leaves_forest_ground','curly_teddy_natural','polar_fleece','rough_linen','spray','mossy_rock'}
for k in props:
    shutil.copy(M+f'props/{k}.bin',O+'props/')
    for m in I[k]['mats'].values(): 
        if m.get('tex'): tex.add(m['tex'])
for t in tex:
    for s in '_c','_n':
        shutil.copy(M+f'tex/{t}{s}.ktx2',O+'tex/')
shutil.copy(M+'tex/meta.json',O+'tex/'); 
for f in os.listdir(M+'sky'): shutil.copy(M+'sky/'+f,O+'sky/')
J=json.load(open(M+'plush/index.json')); toys=['leafback','raccoon','moth','puffcap','newt','crab','cricket','goat','ragbat','hornbill','scaleball','scaleback','gale','hornfather','seepmother','otter']
K={}
if os.path.exists(O+'plush/index.json'): K=json.load(open(O+'plush/index.json'))
for t in toys: shutil.copy(M+f'plush/{t}.bin',O+'plush/'); K[t]=J[t]
json.dump(K,open(O+'plush/index.json','w'))
