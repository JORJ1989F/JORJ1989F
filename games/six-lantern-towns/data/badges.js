// Long-term goals. test(stats) runs after every run and after every wave. unlock = colour set for bursts.
const g=(id,name,text,test,unlock)=>({id,name,text,test,unlock});
export const PALETTES = {
  honey:{name:'Honey',a:'#ffd27a',b:'#ff7a2a'}, aurora:{name:'Aurora',a:'#b8ffd9',b:'#1fc4a0'}, rose:{name:'Fjord rose',a:'#ffd3dc',b:'#ff4f7d'},
  ice:{name:'Ice',a:'#e6f7ff',b:'#4aa8ff'}, violet:{name:'Heather',a:'#f0dcff',b:'#a466ff'}, white:{name:'White star',a:'#ffffff',b:'#ffe9c2'}, ember:{name:'Ember',a:'#ffc0a0',b:'#ff3a1a'},
};
export const BADGES = [
  g('first','First light','Clear your first wave',s=>s.waves>=1),
  g('z0','South Fjord','Beat The Drover',s=>s.bosses[0]>0,'rose'), g('z1','Twin Bays','Beat Hark and Hush',s=>s.bosses[1]>0,'aurora'),
  g('z2','Glacier Mouth','Beat The White Calf',s=>s.bosses[2]>0,'ice'), g('z3','Island Ring','Beat The Ember Crown',s=>s.bosses[3]>0,'ember'),
  g('z4','Supper time','Beat The Loom and see the ending',s=>s.wins>=1,'violet'),
  g('one','One credit','Finish the story with no continues',s=>s.oneCredit>=1,'white'),
  g('hard','Hard winter','Finish the story on hard',s=>s.winsHard>=1), g('brutal','The longest night','Finish the story on brutal',s=>s.winsBrutal>=1),
  g('six','All six','Finish any boss with six lit towns',s=>s.sixBoss>=1), g('sixall','Not one lamp','Finish the story with six lit towns',s=>s.sixWin>=1),
  g('chain10','Quick hands','Chain 10 rocks',s=>s.bestChain>=10), g('chain25','Falling chorus','Chain 25 rocks',s=>s.bestChain>=25), g('chain50','Avalanche','Chain 50 rocks',s=>s.bestChain>=50),
  g('multi5','Five in one','Break 5 rocks with one shell',s=>s.bestMulti>=5), g('multi8','Eight in one','Break 8 rocks with one shell',s=>s.bestMulti>=8),
  g('ferry5','Harbour pilot','Bring 5 ferries home',s=>s.ferries>=5), g('ferry25','Ferry captain','Bring 25 ferries home',s=>s.ferries>=25),
  g('pairs20','Both ends','Break 20 linked pairs together',s=>s.pairs>=20), g('lamp50','Keeper of the lamp','Burn 50 rocks with the Great Lamp',s=>s.lampKills>=50),
  g('snuff30','Hands off','Stop 30 snuffers',s=>s.kills.snuffer>=30), g('ice','Cold shoulder','Let icebergs stop 25 rocks',s=>s.bergSaves>=25),
  g('k1000','A thousand stones','Break 1,000 rocks',s=>s.total>=1000), g('k5000','Five thousand stones','Break 5,000 rocks',s=>s.total>=5000), g('k20000','The sky is thinner','Break 20,000 rocks',s=>s.total>=20000),
  g('s50','A hundred thousand','Score 100,000 in one run',s=>s.bestScore>=100000), g('s200','Half a million','Score 500,000 in one run',s=>s.bestScore>=500000), g('s500','Two million','Score 2,000,000 in one run',s=>s.bestScore>=2000000),
  g('e15','Watchkeeper','Reach wave 15 in Endless',s=>s.bestEndless>=15), g('e30','Night watch','Reach wave 30 in Endless',s=>s.bestEndless>=30), g('e60','Polar night','Reach wave 60 in Endless',s=>s.bestEndless>=60),
  g('rush','Five in a row','Finish Boss Rush',s=>s.rush>=1), g('attack','Three good minutes','Score 100,000 in Score Attack',s=>s.bestAttack>=100000),
  g('coop','Two observers','Beat a boss with two players',s=>s.coopBoss>=1), g('miss','Every shell counts','Clear a wave without a wasted shell',s=>s.perfectWaves>=1), g('miss10','Steady hands','Clear 10 waves without a wasted shell',s=>s.perfectWaves>=10),
  g('peace','Let them fall','Fire no shells for a whole wave and keep a lamp lit',s=>s.peace>=1),
  g('secret1','What was that?','Find a secret',s=>s.secrets.length>=1), g('secret5','Nothing escapes you','Find all five secrets',s=>s.secrets.length>=5),
  g('hours10','Supper is cold','Play for 10 hours',s=>s.seconds>=36000),
];
