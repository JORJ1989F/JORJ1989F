(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const nh="Produced by Jack Orville Rose Jr",pu="Ridge Runner Nine",ih="1.0.0",mu=1,ht={dt:1/120,worldW:720,ceil:23,viewH:26,camLead:.3,player:{speed:14,accelTime:.25,stopTime:.1,turnTime:.15,bodyLen:3,hitFrac:.4,catchR:1.6,fireRate:8,shotSpeed:62,shotLife:.62,lives:3,respawn:1.1,invuln:2.5,maxPower:5,burstStart:2,burstMax:3,burstR:30,burstTime:1.1,burstDmg:6,rescuePerBurst:3,bufferTime:.12,extraLifeEvery:1e5},loadouts:{swift:{speed:1,fire:1,lives:0,carry:2,burst:0},packhorse:{speed:.88,fire:.9,lives:1,carry:4,burst:1}},weapons:{bolt:{dmg:1,count:[1,1,2,2,3],spread:0,pierce:0,speed:1},wide:{dmg:.7,count:[3,3,5,5,7],spread:.11,pierce:0,speed:.95},strong:{dmg:2.2,count:[1,1,1,2,2],spread:0,pierce:2,speed:1.15,rate:.6},homing:{dmg:.8,count:[1,2,2,3,4],spread:.3,pierce:0,speed:.7,turn:5.5,life:1.3}},chain:{breakAfter:2,perStep:5,maxMult:8},score:{catch:500,deliver:250,zoneShepherd:1e3,shotCancel:10,crate:150},crate:{every:[40,60],cycle:1.5,fall:1.6,kinds:["power","wide","strong","homing","bolt"]},shepherd:{count:10,fall:6.5,gravity:9,safeDrop:9,walk:.5,liftSpeed:3.1,bossPip:.07},zone:{waveGap:1.6,waveCap:26,rest:5.5,bossWarn:3,clearHold:4.5,maxAlive:26},boss:{warn:.7,phaseBreak:1.3,reengage:30,fastSpeed:22},hitstop:{light:.04,heavy:.1,finale:.2,slowmo:.6},loop:{speedUp:.12},difficulty:{easy:{shotSpeed:.78,fireRate:.65,warn:1.25,hp:.85,lives:2,shield:1,lead:0,crate:.8,continues:99,behave:0,count:.8},normal:{shotSpeed:1,fireRate:1,warn:1,hp:1,lives:0,shield:0,lead:0,crate:1,continues:99,behave:0,count:1},hard:{shotSpeed:1.18,fireRate:1.3,warn:.85,hp:1.1,lives:0,shield:0,lead:1,crate:1.15,continues:3,behave:0,count:1.15},brutal:{shotSpeed:1.28,fireRate:1.45,warn:.75,hp:1.1,lives:-1,shield:0,lead:1,crate:1.3,continues:0,behave:1,count:1.25}},scoreAttackTime:180},Ke={gleaner:{r:.95,hp:2,score:150,speed:7.5,fire:3.4,entry:0},skitter:{r:.75,hp:1,score:100,speed:9.5,fire:2.6,entry:1},lobber:{r:1.1,hp:4,score:250,speed:5,fire:2.4,entry:2},shieldwing:{r:1.15,hp:4,score:300,speed:8,fire:3.6,entry:3,flip:1.4},bramble:{r:1.2,hp:5,score:300,speed:3.2,fire:2.5,entry:4,mines:6},thresher:{r:.6,hp:1,score:80,speed:6.5,fire:0,entry:5},lancer:{r:.9,hp:3,score:350,speed:40,fire:3.2,entry:6},kite:{r:.85,hp:3,score:200,speed:4.5,fire:0,entry:7,span:8},burrower:{r:1,hp:4,score:300,speed:8.5,fire:4,entry:8,up:2.2},warden:{r:1.5,hp:14,score:800,speed:3.5,fire:3,entry:9},mine:{r:.55,hp:1,score:20,speed:1.6,fire:0,life:14},roller:{r:1.1,hp:99,score:0,speed:7,fire:0,life:12}},gu=["gleaner","skitter","lobber","shieldwing","bramble","thresher","lancer","kite","burrower","warden"],qs={orb:{speed:9.5,r:.32},dart:{speed:13,r:.24},arc:{speed:9,r:.36,g:9},big:{speed:6.5,r:.6}},Ee=[{id:"salt",name:"Salt Flats",ceil:23,ground:{base:2.2,amp:[.5,.3,.15],k:[2,5,11]},secret:"The buried survey marker: hover over the lone cairn for five seconds.",waves:[[[0,"gleaner",2]],[[0,"gleaner",2],[3,"skitter",3]],[[0,"skitter",5],[5,"gleaner",2]],[[0,"gleaner",3],[2,"skitter",3],[7,"skitter",3]],[[0,"lobber",1],[1,"gleaner",3],[6,"skitter",4]],[[0,"lobber",2],[2,"gleaner",3],[6,"skitter",5]],[[0,"skitter",6],[4,"gleaner",4],[8,"lobber",1]],[[0,"gleaner",4],[1,"lobber",2],[5,"skitter",6]]],mini:"foreman",boss:"saltgrinder"},{id:"canyon",name:"Red Canyons",ceil:23,ground:{base:3.2,amp:[1.6,.9,.35],k:[3,7,13]},secret:"The swallow arch: fly under the low stone arch without firing.",waves:[[[0,"shieldwing",1],[.5,"gleaner",2]],[[0,"lobber",2],[1,"shieldwing",2]],[[0,"gleaner",3],[1,"shieldwing",2],[6,"skitter",4]],[[0,"lancer",1],[2,"lobber",2],[3,"shieldwing",2]],[[0,"gleaner",4],[1,"shieldwing",3],[7,"lancer",2]],[[0,"lobber",3],[1,"shieldwing",3],[6,"skitter",5]],[[0,"lancer",2],[2,"gleaner",4],[3,"shieldwing",2],[9,"skitter",4]],[[0,"lobber",3],[1,"shieldwing",4],[5,"lancer",2],[8,"gleaner",3]]],mini:"keel",boss:"augers"},{id:"valley",name:"Grass Valley",ceil:16.5,ground:{base:2.6,amp:[1,.5,.2],k:[2,6,12]},secret:"The bell tree: ring the old bell by flying past it at full speed.",waves:[[[0,"bramble",1],[1,"gleaner",2]],[[0,"burrower",2],[2,"gleaner",2]],[[0,"bramble",2],[2,"skitter",4],[6,"burrower",1]],[[0,"thresher",6],[3,"gleaner",3]],[[0,"bramble",2],[1,"burrower",2],[5,"thresher",6],[8,"gleaner",2]],[[0,"thresher",8],[2,"bramble",2],[6,"gleaner",3]],[[0,"burrower",3],[1,"shieldwing",2],[4,"gleaner",4],[9,"skitter",5]],[[0,"bramble",3],[2,"thresher",8],[5,"burrower",2],[8,"gleaner",4]]],hazards:{rollers:9},mini:"foreman",boss:"baler"},{id:"snow",name:"Snow Pass",ceil:23,ground:{base:4,amp:[2.2,1,.4],k:[2,5,9]},secret:"The frozen flag line: thaw all seven flags with your engine wash.",waves:[[[0,"warden",1],[2,"gleaner",2]],[[0,"lobber",3],[2,"skitter",5]],[[0,"warden",1],[1,"shieldwing",2],[4,"gleaner",3]],[[0,"lancer",3],[3,"lobber",2],[6,"gleaner",3]],[[0,"warden",2],[3,"skitter",6],[7,"gleaner",3]],[[0,"warden",2],[1,"lobber",3],[6,"lancer",2]],[[0,"thresher",8],[2,"warden",1],[4,"gleaner",4],[9,"lancer",2]],[[0,"warden",3],[2,"lobber",3],[5,"shieldwing",3],[9,"gleaner",4]]],burstCrates:!0,mini:"keel",boss:"whiteout"},{id:"hive",name:"Drone Hive",ceil:21,ground:{base:2.8,amp:[1.2,.8,.4],k:[3,8,14]},secret:"The dead cell: one dark hive cell holds the first drone ever built.",waves:[[[0,"kite",2],[1,"gleaner",3]],[[0,"kite",2],[1,"lancer",2],[4,"skitter",5]],[[0,"bramble",2],[1,"kite",2],[3,"burrower",2],[6,"gleaner",3]],[[0,"warden",1],[1,"kite",4],[5,"thresher",8]],[[0,"lobber",2],[1,"shieldwing",3],[3,"lancer",2],[6,"gleaner",4],[9,"kite",2]],[[0,"warden",2],[2,"kite",4],[5,"burrower",3],[8,"skitter",6]],[[0,"thresher",10],[1,"bramble",2],[3,"lancer",3],[6,"gleaner",4],[9,"lobber",2]],[[0,"warden",2],[1,"kite",4],[2,"shieldwing",3],[5,"burrower",2],[7,"lancer",2],[9,"gleaner",5]]],mini:"foremanpair",boss:"loom"}],Zs={foreman:{name:"Foreman",crew:"Shift boss of the swarm.",hp:140,r:1.9,score:3e3,move:"hover",mini:!0,parts:[{ox:0,oy:0,r:1.9,weak:!0}],phases:[{until:.5,loop:[["fan",{n:5,spread:.7,kind:"orb"},1.6],["summon",{type:"skitter",n:2},2.2]]},{until:0,loop:[["ring",{n:12,gap:3,kind:"orb"},1.6],["fan",{n:7,spread:.9,kind:"dart"},1.4],["summon",{type:"gleaner",n:2},2]]}]},foremanpair:{name:"Foreman Pair",crew:"Two shift bosses, one plan.",hp:280,r:1.8,score:6e3,move:"pair",mini:!0,parts:[{ox:-5,oy:0,r:1.8,weak:!0},{ox:5,oy:0,r:1.8,weak:!0}],phases:[{until:.5,loop:[["fan",{n:5,spread:.6,kind:"orb",from:0},.7],["fan",{n:5,spread:.6,kind:"dart",from:1},1.6],["summon",{type:"kite",n:2},2.4]]},{until:0,loop:[["ring",{n:14,gap:3,kind:"orb",from:0},.9],["ring",{n:14,gap:3,kind:"orb",from:1},1.5],["link",{time:2.2},2.8]]}]},keel:{name:"Brandt Keel",crew:"Keel Salvage. He wants the drone cores.",hp:170,r:1.6,score:5e3,move:"duel",mini:!0,flees:!0,parts:[{ox:0,oy:0,r:1.6,weak:!0}],phases:[{until:.55,loop:[["fan",{n:3,spread:.25,kind:"dart"},1.1],["dash",{speed:30},1.8]]},{until:0,loop:[["fan",{n:5,spread:.4,kind:"dart"},.9],["mines",{n:3},1.2],["dash",{speed:36},1.5]]}]},saltgrinder:{name:"Saltgrinder",crew:"No crew. It drives itself.",hp:340,r:4.2,score:2e4,move:"crawl",parts:[{ox:0,oy:1.6,r:3.6},{ox:-4.2,oy:.6,r:2.2},{ox:4.2,oy:.6,r:2.2},{ox:0,oy:4.6,r:1.5,weak:!0}],phases:[{until:.66,loop:[["lob",{n:4,kind:"arc"},1.7],["fan",{n:5,spread:.8,kind:"orb",up:!0},1.7]]},{until:.33,loop:[["beam",{sweep:.9,time:1.3},2],["lob",{n:6,kind:"arc"},1.5],["summon",{type:"skitter",n:3},1.8]]},{until:0,loop:[["columns",{n:5},1.5],["beam",{sweep:-1.2,time:1.4},1.6],["lob",{n:7,kind:"arc"},1.2],["summon",{type:"gleaner",n:3},1.6]]}]},augers:{name:"The Twin Augers",crew:"Two drill ships. One always guards the other.",hp:400,r:2.6,score:3e4,move:"twins",shieldSwap:4.2,parts:[{ox:-6,oy:0,r:2.6,weak:!0},{ox:6,oy:0,r:2.6,weak:!0}],phases:[{until:.66,loop:[["fan",{n:5,spread:.6,kind:"dart",from:0},1],["lob",{n:4,kind:"arc",from:1},1.6]]},{until:.33,loop:[["ring",{n:14,gap:3,kind:"orb",from:0},.9],["fan",{n:7,spread:.8,kind:"dart",from:1},1.2],["columns",{n:4},1.6],["summon",{type:"shieldwing",n:2},1.5]]},{until:0,loop:[["link",{time:2.6},1],["ring",{n:16,gap:3,kind:"orb",from:1},1],["dash",{speed:26},1.4],["lob",{n:6,kind:"arc",from:0},1.2]]}]},baler:{name:"The Baler",crew:"It rolls the valley up and takes it away.",hp:560,r:3.8,score:4e4,move:"low",parts:[{ox:0,oy:0,r:3.4},{ox:0,oy:3,r:1.6,weak:!0},{ox:-3.6,oy:-.8,r:1.8},{ox:3.6,oy:-.8,r:1.8}],phases:[{until:.66,loop:[["rollers",{n:2},1.8],["fan",{n:6,spread:.9,kind:"orb"},1.5]]},{until:.33,loop:[["mines",{n:5},1.3],["rollers",{n:3},1.4],["spiral",{arms:3,time:2,kind:"orb"},2.4],["summon",{type:"burrower",n:2},1.6]]},{until:0,loop:[["dash",{speed:24},1],["rollers",{n:4},1],["ring",{n:18,gap:3,kind:"orb"},1.2],["mines",{n:6},1.2],["spiral",{arms:4,time:2.2,kind:"dart"},2.4]]}]},whiteout:{name:"Whiteout",crew:"An ice-armoured gunship. It brings the mountain down.",hp:640,r:3.6,score:5e4,move:"hover",giveBurst:!0,parts:[{ox:0,oy:0,r:3.2},{ox:0,oy:-2.6,r:1.5,weak:!0},{ox:-4.4,oy:.6,r:1.6},{ox:4.4,oy:.6,r:1.6}],phases:[{until:.66,loop:[["ring",{n:18,gap:3,kind:"orb"},1.4],["columns",{n:5},1.6],["fan",{n:7,spread:1,kind:"dart"},1.3]]},{until:.33,loop:[["ring",{n:22,gap:3,kind:"orb"},.8],["ring",{n:22,gap:3,kind:"orb",turn:.5},1.4],["columns",{n:7},1.5],["summon",{type:"warden",n:1},1.6]]},{until:0,loop:[["spiral",{arms:5,time:2.6,kind:"orb"},1.6],["columns",{n:8},1.2],["beam",{sweep:1.4,time:1.5},1.4],["ring",{n:26,gap:3,kind:"big"},1.5]]}]},loom:{name:"The Loom",crew:"The hive mind. It holds every shepherd ever taken.",hp:900,r:4.5,score:1e5,move:"loom",final:!0,parts:[{ox:0,oy:0,r:3,weak:!0},{ox:7,oy:0,r:1.8},{ox:-7,oy:0,r:1.8},{ox:0,oy:7,r:1.8},{ox:0,oy:-7,r:1.8}],phases:[{until:.7,loop:[["fan",{n:4,spread:.5,kind:"dart",from:1},.5],["fan",{n:4,spread:.5,kind:"dart",from:2},1.2],["ring",{n:16,gap:3,kind:"orb"},1.4],["summon",{type:"kite",n:2},1.6]]},{until:.38,loop:[["spiral",{arms:4,time:2.4,kind:"orb"},1.4],["beam",{sweep:1.6,time:1.6},1.4],["summon",{type:"gleaner",n:4},1.4],["columns",{n:6},1.4]]},{until:0,loop:[["ring",{n:24,gap:3,kind:"orb"},.7],["ring",{n:24,gap:3,kind:"orb",turn:.5},1.2],["beam",{sweep:-1.8,time:1.6},1],["spiral",{arms:6,time:2.6,kind:"dart"},1.4],["lob",{n:8,kind:"arc"},1],["summon",{type:"lancer",n:2},1.2]]}]}},fr=["foreman","saltgrinder","keel","augers","foreman","baler","keel","whiteout","foremanpair","loom"],sh={salt:{sun:[.25,.92,.3],sunCol:16774368,sunI:2.5,sky:[3108808,12179186],fog:11849190,fogFar:1500,ground:[13223356,11774618,9998208],env:1,music:0},canyon:{sun:[-.75,.28,.35],sunCol:16756848,sunI:3.6,sky:[4874158,16758400],fog:15246458,fogFar:800,ground:[11948847,9321250,14191189],env:.9,music:1},valley:{sun:[.55,.62,.4],sunCol:16773320,sunI:3,sky:[5214168,14478578],fog:13624274,fogFar:900,ground:[5208622,3692831,8022597],env:1,music:2},snow:{sun:[-.85,.2,.25],sunCol:16767408,sunI:3.2,sky:[3758236,15911348],fog:12175590,fogFar:650,ground:[15922939,13227754,7173250],env:1.1,music:3},hive:{sun:[.2,.9,.35],sunCol:16756832,sunI:1.5,sky:[329224,723464],fog:263172,fogFar:86,ground:[3814962,2499103,5916198],env:.5,music:4,cave:!0}},vu={day:{sunMul:1,skyMul:1,fogMul:1},night:{sunMul:.22,skyMul:.12,fogMul:1.2,sunCol:10467583},storm:{sunMul:.4,skyMul:.32,fogMul:2,rain:!0,sunCol:13160668}},Pi=[["first_catch","Soft hands","Catch a falling shepherd in mid-air.",["catches",1]],["catch_25","Safety net","Catch 25 shepherds.",["catches",25]],["catch_100","Nobody falls","Catch 100 shepherds.",["catches",100]],["catch_300","The long arm","Catch 300 shepherds.",["catches",300]],["deliver_50","Door to door","Set 50 shepherds back on the ground.",["delivered",50]],["deliver_250","Valley taxi","Set 250 shepherds back on the ground.",["delivered",250]],["kills_100","Scrap heap","Destroy 100 drones.",["kills",100]],["kills_1000","Scrap yard","Destroy 1,000 drones.",["kills",1e3]],["kills_5000","Scrap mountain","Destroy 5,000 drones.",["kills",5e3]],["chain_20","Warm streak","Reach a chain of 20.",["bestChain",20]],["chain_50","Hot streak","Reach a chain of 50.",["bestChain",50]],["chain_100","White heat","Reach a chain of 100.",["bestChain",100]],["zone_salt","Salt Flats cleared","Beat Saltgrinder.",["boss_saltgrinder",1],"Unlocks the Packhorse loadout."],["zone_canyon","Red Canyons cleared","Beat the Twin Augers.",["boss_augers",1],"Unlocks the wide shot as a starting weapon."],["zone_valley","Grass Valley cleared","Beat the Baler.",["boss_baler",1],"Unlocks the strong shot as a starting weapon."],["zone_snow","Snow Pass cleared","Beat Whiteout.",["boss_whiteout",1],"Unlocks the homing shot as a starting weapon."],["zone_hive","Drone Hive cleared","Beat the Loom and bring them home.",["boss_loom",1],"Unlocks Boss Rush."],["keel_2","Rival","Drive off Brandt Keel twice.",["boss_keel",2]],["loom_5","Unraveller","Beat the Loom five times.",["boss_loom",5]],["clear_easy","Home safe","Finish the campaign on any difficulty.",["clears",1]],["clear_hard","Hard road home","Finish the campaign on hard.",["clear_hard",1]],["clear_brutal","Brutal honesty","Finish the campaign on brutal.",["clear_brutal",1]],["one_credit","One-credit badge","Finish the campaign without a continue.",["oneCredit",1],"The one-credit badge shows on your pilot file."],["no_loss_zone","Full count","Clear a zone without losing a shepherd.",["zonesNoLoss",1]],["no_loss_5","Good shepherd","Clear 5 zones without losing a shepherd.",["zonesNoLoss",5]],["no_loss_25","Perfect watch","Clear 25 zones without losing a shepherd.",["zonesNoLoss",25]],["no_death_zone","Clean wings","Clear a zone without losing a jet.",["zonesNoDeath",1]],["no_death_10","Untouched","Clear 10 zones without losing a jet.",["zonesNoDeath",10]],["burst_25","Thunderhead","Use the storm burst 25 times.",["bursts",25]],["cancel_1000","Rain stopper","Clear 1,000 enemy shots with storm bursts.",["cancelled",1e3]],["crates_50","Supply line","Collect 50 supply crates.",["crates",50]],["deflect_200","Wrong side","Bounce 200 shots off Shieldwings. Then learn to reverse.",["deflects",200]],["secret_1","Sharp eyes","Find a zone secret.",["secrets",1]],["secret_5","Surveyor","Find all five zone secrets.",["secrets",5]],["score_100k","Six figures","Score 100,000 in one run.",["bestScore",1e5]],["score_500k","Half a million","Score 500,000 in one run.",["bestScore",5e5]],["score_1m","Seven figures","Score 1,000,000 in one run.",["bestScore",1e6]],["endless_2","Night flyer","Reach the night loop in Endless.",["bestLoop",1]],["endless_3","Storm flyer","Reach the storm loop in Endless.",["bestLoop",2]],["endless_5","No end in sight","Reach the fifth loop in Endless.",["bestLoop",4]],["rush_clear","Ten down","Finish Boss Rush.",["rushClears",1]],["attack_all","Record book","Set a Score Attack record in all five zones.",["attackZones",5]],["coop","Wingmates","Clear a zone with a second player.",["coopZones",1]],["hours_2","Logged hours","Fly for 2 hours in total.",["playtime",7200]],["hours_10","Veteran of the ridge","Fly for 10 hours in total.",["playtime",36e3]]],Vr={packhorse:"zone_salt",wide:"zone_canyon",strong:"zone_valley",homing:"zone_snow",bossrush:"zone_hive"},xu={suri:"Suri",lantern:"Lantern",keel:"Keel",loom:"The Loom"},_u=[["Captain Suri Vale","A plush snow leopard and pilot of rescue jet Runner Nine. She wants every shepherd home."],['Tamsin "Lantern" Okoro',"A plush owl on the radio at Ridge Station. The voice in your ear."],["Brandt Keel","A plush badger and salvage pilot. He wants the drone cores, not the flock."],["The plush shepherds","Bears, bunnies, foxes, pups and cats who tend the wool flocks of the high valleys."],["The boss crews","Saltgrinder, the Twin Augers, the Baler, Whiteout and the Loom."]],Ll=["bear","bunny","fox","pup","cat"],yu=["Plush shepherds have kept wool flocks here for a thousand years.","This spring the harvest drones came down for the shepherds instead.","Ridge Station has one rescue jet left. Runner Nine.","Captain Suri Vale wants one simple thing: everyone home."],Mu=["The Loom falls silent. The hive lets go.","They fall like seeds. Suri catches every one she can.","By evening the flocks are moving on the salt again.","Every shepherd is back in the valley."],ti=[{start:[["lantern","Nine, drones over the salt. Shepherds below."],["suri","Then nobody gets taken today."]],first:[["lantern","Shoot the Gleaner, then catch who falls."]],rest:[["lantern","Breathe. Crate coming down to you."]],mini:[["lantern","Big one inbound. A Foreman."]],boss:[["lantern","Something is driving across the flats."],["suri","It is eating the ground."]],clear:[["suri","Flats are clear. Count them, Lantern."]]},{start:[["lantern","Canyons next. Shields in front, guns behind."],["suri","So I come from behind."]],first:[["lantern","Shieldwings only block one side. Reverse!"]],rest:[["lantern","Station took a hit. I lost the east mast."]],mini:[["keel","Vale. Those cores are mine. Back off."],["suri","Shepherds first, Keel."]],miniEnd:[["keel","Fine. Keep your sheep."]],boss:[["lantern","Two drill ships. One guards, one fires."]],clear:[["suri","We paid for that one."]]},{start:[["lantern","They strung a net over the valley."],["suri","Low and careful, then."]],first:[["lantern","Watch the ground. Burrowers."]],rest:[["lantern","Suri. The drone serials. They are Keel Agri."],["suri","His own harvesters. Runaways."]],mini:[["lantern","Another Foreman. Mines with it."]],boss:[["lantern","The Baler. It is rolling up the valley."]],clear:[["suri","Keel knows how to stop them. Find him."]]},{start:[["lantern","Storm on the pass. Heavy fire ahead."],["suri","Save the burst for the worst."]],first:[["lantern","Rings have a gap. Fly the gap."]],rest:[["lantern","Power is failing. You may lose me."]],mini:[["keel","I cannot shut them down, Vale!"],["suri","Then stop shooting at me!"]],miniEnd:[["keel","The hive. The Loom runs them all."]],boss:[["suri","Lantern? Lantern, answer."],["suri","Alone, then."]],clear:[["lantern","Still here. Barely. Go end it."]]},{start:[["lantern","Inside the hive. I can hear them."],["suri","So can I. They are alive."]],first:[["lantern","Do not cross the Kite beams."]],rest:[["keel","Vale. Let me help. Please."],["suri","Then fly on my wing."]],mini:[["lantern","Two Foremen. Together."]],boss:[["loom","RETURN THE HARVEST."],["suri","They were never yours."]],phase3:[["keel","On your wing, Vale. Firing."]],clear:[["suri","Catch them. Catch them all."]]}],yi={taken:[["lantern","Gleaner has one! Above you!"],["lantern","They are lifting someone!"]],lost:[["lantern","We lost one. The boss grows stronger."]],caught:[["suri","Got you. Hold on."],["suri","I have you."]],delivered:[["lantern","Safe on the ground. Good."]],lowLives:[["lantern","Last jet, Suri. Fly clean."]],burst:[["suri","Storm burst!"]],loop:[["lantern","They are coming back faster. Night flying."]]},z={start:"Start",cont:"Continue",newGame:"New campaign",modes:"Game modes",loadout:"Loadout",scores:"High scores",logbook:"Logbook",settings:"Settings",pilots:"Pilot files",credits:"Credits",quit:"Quit to desktop",backDos:"Back to DOS",backLib:"Back to the library",back:"Back",tagline:"Mountain rescue. Both ways. Nobody left behind.",campaign:"Campaign",endless:"Endless",score:"Score Attack",bossrush:"Boss Rush",modeDesc:{campaign:"Five zones, five bosses, one ending.",endless:"The zones loop, faster, by night and in storms.",score:"Three minutes in one zone. Best score wins.",bossrush:"All ten bosses, back to back."},difficulty:"Difficulty",diffNames:{easy:"Easy",normal:"Normal",hard:"Hard",brutal:"Brutal"},diffDesc:{easy:"Slower shots, longer warnings, a spare shield.",normal:"The game as designed.",hard:"Faster, and drones lead their shots. 3 continues.",brutal:"Drones feint, pair up and shoot back when they die. No continues."},craft:"Craft",weapon:"Starting weapon",crafts:{swift:"Swift",packhorse:"Packhorse"},craftDesc:{swift:"Fast and light. Carries 3.",packhorse:"Slower, tougher. Carries 5, one extra jet and burst."},weapons:{bolt:"Bolt",wide:"Wide",strong:"Strong",homing:"Homing"},weaponDesc:{bolt:"Straight and quick.",wide:"A fan of light shots.",strong:"Slow heavy shots that punch through.",homing:"Darts that curve to the target."},locked:"Locked",lockedBy:"Unlock in the Logbook: ",paused:"Paused",resume:"Resume",restart:"Restart zone",toTitle:"Quit to title",help:"How to play",confirmRestart:"Restart this zone? Your score goes back to zero.",confirmTitle:"Quit to the title screen? This run will end.",confirmErase:"Erase this pilot file for good?",yes:"Yes",no:"No",gameOver:"Run over",won:"Every shepherd is back in the valley",timeUp:"Time!",rushWon:"All ten bosses down",retry:"Retry",continueRun:"Continue from this zone",continuesLeft:"continues left",newRecord:"New record!",stats:{kills:"Drones destroyed",catches:"Mid-air catches",delivered:"Set down safe",lost:"Shepherds lost",chain:"Best chain",time:"Time",zone:"Reached"},newGoals:"Logbook",loading:"Reading the valley…",warning:"WARNING",waveN:"Wave",zoneClear:"clear",safe:"safe",joined:"Player 2 joined",hintKeys:"Move WASD/arrows · Fire Space · Reverse K · Burst L",hintPad:"Move stick · Fire A · Reverse X · Burst B",hintTouch:"Left thumb flies · Right thumb fires",hintMouse:"Fly to the pointer · Click to fire · Reverse K · Burst L",hintCatch:"Shoot the Gleaner, then fly into whoever falls.",hintDeliver:"Fly low to set them down.",hintCrate:"Crates change letter. Grab the one you want.",hintShield:"Shield in the way? Fly past and reverse.",tabs:{game:"Game",video:"Picture",sound:"Sound",controls:"Controls",help:"Help"},set:{hints:"Hints and markers",autoTurn:"Turn with the stick",showHit:"Show hit area",shake:"Screen shake",vibration:"Vibration",text:"Text size",quality:"Quality",display:"Display",uncapped:"Frame rate",fps:"Show frame rate",bright:"Brightness",dynamic:"Automatic quality",music:"Music",sfx:"Effects",voice:"Radio",menu:"Menus",touchMode:"Touch steering",mouseSteer:"Fly to the mouse pointer",resetKeys:"Reset controls",padBtn:"Controller"},on:"On",off:"Off",auto:"Auto",displays:{fullscreen:"Full screen",window:"Window",borderless:"Borderless window"},capped:"Match the screen",uncappedV:"Uncapped",touchModes:{stick:"Thumb stick",drag:"Drag to steer"},pressKey:"Press a key or button…",appOnly:"In the Windows app",helpText:["Fly both ways over the valley. Shoot the harvest drones before they carry the shepherds off.","Shoot a Gleaner that is lifting someone, then fly into the falling shepherd to catch them. Fly low to set them down.","Every shepherd lost makes the zone boss tougher. Every three you set down charges a storm burst.","Hold fire to keep facing one way while you move. Reverse flips you at once.","Storm burst clears every shot around you and makes you safe for a moment.","Supply crates cycle through letters: P power, W wide, S strong, H homing, B bolt. Losing a jet costs one power level.","Second player: press Enter (arrows, / , .) or Menu on a second controller. With one controller, View hands it to player 2.","Mods: in the Windows app, JSON files in the mods folder next to your saves override game numbers."],pilot:"Pilot",empty:"Empty",erase:"Erase",use:"Fly as this pilot",playtime:"Flight time",goalsDone:"goals",cast:"Who is who",secrets:"Zone secrets",creditsLines:["RIDGE RUNNER NINE","","Produced by Jack Orville Rose Jr","","Design, code, art, models, music and sound","built for this game. Every character, name, level,","tune and drawing is original.","",'Captain Suri Vale · Tamsin "Lantern" Okoro · Brandt Keel',"and the plush shepherds of the high valleys","","Made with three.js (MIT licence)","Fonts: Chakra Petch and Exo 2 (SIL Open Font Licence)","Packaged with Electron (MIT licence)","","No ads. No tracking. No sign-in. No internet.","","Thank you for flying.","","Produced by Jack Orville Rose Jr"],skip:"Hold any button to skip"},Su=["up","down","left","right","fire","reverse","burst","pause"],bu={up:"Fly up",down:"Fly down",left:"Fly left",right:"Fly right",fire:"Fire",reverse:"Reverse direction",burst:"Storm burst",pause:"Pause"},js={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],fire:["Space"],reverse:["KeyK"],burst:["KeyL"],pause:["Escape"]},wu={up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],fire:["Numpad0","Slash"],reverse:["Numpad1","Comma"],burst:["Numpad2","Period"],pause:[]},Eu=["NumpadEnter","Enter"],tr={fire:0,reverse:2,burst:1,pause:9},Tu=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","Up","Down","Left","Right"],Ds={deadzone:.22,menuRepeat:.19,menuFirst:.34,join:9,handOver:8},Au={stickRadius:.11},Cu=s=>s.replace(/^Key/,"").replace(/^Digit/,"").replace("Arrow","").replace("Space","Space").replace("Escape","Esc").replace("Numpad","Num "),ei={dorian:[0,2,3,5,7,9,10],hijaz:[0,1,4,5,7,8,10],mixo:[0,2,4,5,7,9,10],aeolian:[0,2,3,5,7,8,10],phrygian:[0,1,3,5,7,8,10],harmonic:[0,2,3,5,7,8,11],major:[0,2,4,5,7,9,11]},rh={menu:{bpm:92,root:50,scale:ei.dorian,chords:[0,0,3,3,5,5,4,0],drums:["D.....k.D...k...","D.....k.D..kk..."],ost:"0.2.4.2.",mel:["4---2-..","3---0-..","5---4-2-","4-------","7---5-..","4---2-..","3-4-2-0-","0-------"],layers:1,echo:.3},zone0:{bpm:120,root:50,scale:ei.dorian,chords:[0,0,6,6,3,3,4,4],drums:["D..tk.D.tk..D.t.","D..tk.D.tk.tD.tk"],ost:"0242",mel:["4-5-7-5-","4-2-0---","6-7-9-7-","6-4-2---","3-5-7-9-","8-7-5---","4-5-4-2-","1-2-0---"],echo:.12},zone1:{bpm:126,root:52,scale:ei.hijaz,chords:[0,0,1,0,3,3,1,0],drums:["D.kt..D.Dkt.k.t.","D.kt.kD.Dkt.t.tk"],ost:"0120",mel:["0-1-2-1-","0---4-2-","1-2-4-5-","4-2-1-0-","4-5-6-5-","4-2-4---","2-1-0-1-","0-------"],echo:.32},zone2:{bpm:132,root:55,scale:ei.mixo,chords:[0,3,0,4,5,3,6,0],drums:["D.t.k.t.D.tkk.t.","D.t.k.tkD.tkt.tk"],ost:"0402",mel:["2-4-7-4-","5-4-2---","2-4-7-9-","8-7-4---","9-7-5-4-","5-7-5-2-","6-5-4-2-","0---0---"],echo:.08},zone3:{bpm:124,root:47,scale:ei.aeolian,chords:[0,5,3,4,0,5,6,4],drums:["D...k.D...t.k...","D..tk.D...t.k.tk"],ost:"0.4.2.4.",mel:["4---7---","5-4-2---","3---5---","4-2-1---","4---7-9-","8-7-5---","6-5-4-2-","4-------"],echo:.22},zone4:{bpm:138,root:49,scale:ei.phrygian,chords:[0,1,0,6,0,1,3,4],drums:["D.tkD.t.kDt.D.tk","D.tkD.tkkDt.DttK"],ost:"0101",mel:["0-1-0-4-","3-1-0---","0-1-3-4-","6-4-3-1-","7-6-4-3-","4-3-1-0-","1-3-1-0-","0-.-0-.-"],echo:.45},danger:{bpm:146,root:45,scale:ei.harmonic,chords:[0,0,5,4,0,3,5,4],drums:["D.tkD.tkD.tkDktk","DktkD.tkDktkDttk"],ost:"0404",mel:["7-6-4-6-","7-9-8-7-","5-4-2-4-","6-4-6-8-","7-6-4-2-","3-4-5-7-","5-6-8-9-","8-6-4---"],echo:.25},victory:{bpm:108,root:50,scale:ei.major,chords:[0,3,4,0,5,3,4,0],drums:["D..k..t.D..k.tk.","D..k..t.D.tk.tk."],ost:"0242",mel:["0-2-4-7-","5-4-2---","4-5-7-9-","7-------","9-7-5-4-","5-4-2-0-","1-2-4-1-","0-------"],layers:1,echo:.2}},Ru=["zone0","zone1","zone2","zone3","zone4"],dr={master:.8,musicDuck:.63,sfxPitchVar:.06,variants:4},En=ht.worldW,fn=Math.PI*2,ee=s=>(s%En+En)%En,kt=(s,t)=>{let e=(s-t)%En;return e>En/2?e-=En:e<-En/2&&(e+=En),e},_e=(s,t,e)=>s<t?t:s>e?e:s,Fn=s=>s<0?-1:1;function $o(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zo(s,t){const e=Ee[s].ground;let n=e.base;for(let i=0;i<e.k.length;i++)n+=e.amp[i]*Math.sin(fn*e.k[i]*t/En+i*1.7+s);return n}class Dl{constructor(t){this.o=t,this.mode=t.mode||"campaign",this.diffName=t.difficulty||"normal",this.diff=ht.difficulty[this.diffName],this.R=$o(t.seed||12345),this.time=0,this.ev=[],this.nextId=1,this.zi=t.zone||0,this.loop=t.loop||0,this.state="play",this.enemies=[],this.pshots=[],this.eshots=[],this.shepherds=[],this.crates=[],this.columns=[],this.boss=null,this.ally=null,this.groups=[],this.stats={kills:0,byType:{},catches:0,delivered:0,lost:0,bursts:0,crates:0,maxChain:0,bosses:[],deaths:0,continues:t.continues||0,cancelled:0,zonesNoLoss:0,zonesNoDeath:0,zonesCleared:0,time:0,deflects:0,secret:0},this.totalLost=0,this.zoneLost=0,this.zoneDeaths=0,this.players=(t.players||[{}]).map((e,n)=>this.makePlayer(e,n)),this.crateT=this.rr(...ht.crate.every)/this.diff.crate*.5,this.rollerT=6,this.bossIdx=0,this.timeLeft=this.mode==="score"?ht.scoreAttackTime:0,this.hitstop=0,this.slow=0,this.secretT=0,this.startZone(!0)}rr(t,e){return t+(e-t)*this.R()}pick(t){return t[Math.floor(this.R()*t.length)]}emit(t,e){const n=e||{};n.t=t,this.ev.push(n)}say(t){if(t)for(const[e,n]of t)this.emit("radio",{who:e,line:n})}get zone(){return Ee[this.zi]}get speedMul(){return 1+this.loop*ht.loop.speedUp}ground(t){return Zo(this.zi,t)}get ceil(){return this.zone.ceil}makePlayer(t,e){const n=ht.loadouts[t.loadout||"swift"],i=ht.player;return{i:e,lo:n,loadout:t.loadout||"swift",x:0,y:12+e*3,vx:0,vy:0,face:1,turnT:0,fireCd:0,alive:!0,out:!1,lives:Math.max(0,i.lives+n.lives+this.diff.lives),power:1,weapon:t.weapon||"bolt",burst:i.burstStart+n.burst,burstProg:0,inv:i.invuln,respawn:0,shield:this.diff.shield,score:0,chain:0,chainT:0,nextLife:i.extraLifeEvery,carry:[],bufRev:0,bufBurst:0,burstT:0,hitR:i.bodyLen*i.hitFrac*.5,joined:!0}}addPlayer(t){const e=this.makePlayer(t,this.players.length),n=this.players[0];return e.x=n.x,e.y=_e(n.y+3,6,this.ceil-1),this.players.push(e),this.emit("join",{i:e.i}),e}startZone(t){this.enemies.length=0,this.eshots.length=0,this.crates.length=0,this.columns.length=0,this.groups.length=0,this.boss=null,this.ally=null,this.zoneLost=0,this.zoneDeaths=0,this.shepherds.length=0;const e=this.mode==="bossrush"?4:ht.shepherd.count;for(let n=0;n<e;n++){const i=ee((n+.5)*En/e+this.rr(-18,18));this.shepherds.push({id:this.nextId++,x:i,y:this.ground(i),home:i,st:"ground",vy:0,wt:this.rr(0,6),dir:1,holder:null,claim:0,fallFrom:0})}for(const n of this.players)n.carry.length=0,t&&(n.x=0);this.dir={phase:"intro",t:2.6,wave:0,queue:[],waveT:0,saidFirst:!1,sweep:0},this.mode==="bossrush"?(this.dir.phase="rushGap",this.dir.t=2.5):this.say(ti[this.zi].start),this.loop>0&&this.zi===0&&this.mode!=="bossrush"&&this.say(yi.loop),this.emit("zone",{zi:this.zi,loop:this.loop})}variant(){return this.loop===0?"day":this.loop%2?"night":"storm"}aliveCount(){let t=0;for(const e of this.enemies)e.counts&&t++;return t}queueWave(t){const e=this.zone.waves[t%this.zone.waves.length],n=this.mode==="score"?Math.floor(t/8):this.loop;this.dir.queue=e.map(([i,r,a])=>({t:i,type:r,n:Math.max(1,Math.round(a*this.diff.count*(this.players.length>1?1.3:1))+(r==="warden"?0:n))})),this.dir.waveT=0,this.emit("wave",{n:t+1}),!this.dir.saidFirst&&t===1&&(this.dir.saidFirst=!0,this.say(ti[this.zi].first))}stepDirector(t){const e=this.dir,n=this.zone;switch(e.t-=t,e.phase){case"intro":e.t<=0&&(e.phase="wave",e.wave=0,this.queueWave(0));break;case"wave":{e.waveT+=t;for(const r of e.queue)!r.done&&e.waveT>=r.t&&this.aliveCount()<ht.zone.maxAlive&&(r.done=!0,this.spawnGroup(r.type,r.n));(e.queue.every(r=>r.done)&&this.aliveCount()===0||e.waveT>ht.zone.waveCap)&&(e.phase="gap",e.t=ht.zone.waveGap,this.emit("waveClear",{n:e.wave+1}));break}case"gap":e.t<=0&&(e.wave++,this.mode==="score"?(e.phase="wave",this.queueWave(e.wave)):e.wave===5&&!e.miniDone?(e.phase="rest",e.t=ht.zone.rest,this.say(ti[this.zi].rest),this.dropCrate()):e.wave>=8?(e.phase="bossWarn",e.t=ht.zone.bossWarn,this.say(ti[this.zi].boss),this.emit("bossWarn",{id:n.boss})):(e.phase="wave",this.queueWave(e.wave)));break;case"rest":e.t<=0&&(e.phase="miniWarn",e.t=2,this.say(ti[this.zi].mini),this.emit("bossWarn",{id:n.mini,mini:!0}));break;case"miniWarn":e.t<=0&&(e.phase="mini",this.spawnBoss(n.mini));break;case"mini":this.boss||(e.miniDone=!0,e.phase="gap",e.t=2.5,e.wave=4,this.dropCrate());break;case"bossWarn":e.t<=0&&(e.phase="boss",this.spawnBoss(n.boss));break;case"boss":this.boss||(Zs[n.boss].final&&this.mode==="campaign"?(e.phase="finale",e.t=14,this.releaseCaptives()):(e.phase="clear",e.t=ht.zone.clearHold,this.zoneClear()));break;case"finale":{if(!this.shepherds.some(r=>r.st==="falling"||r.st==="carried")||e.t<=0){for(const r of this.shepherds)(r.st==="falling"||r.st==="carried")&&(r.st="ground",r.y=this.ground(r.x));for(const r of this.players)r.carry.length=0;e.phase="clear",e.t=ht.zone.clearHold,this.zoneClear()}break}case"clear":e.t<=0&&(this.mode==="campaign"&&this.zi===Ee.length-1?(this.state="won",this.emit("won")):(this.zi++,this.zi>=Ee.length&&(this.zi=0,this.loop++),this.startZone(!1),this.emit("autosave")));break;case"rushGap":if(e.t<=0){if(this.bossIdx>=fr.length){this.state="won",this.emit("won");break}const i=Math.floor(this.bossIdx/2);i!==this.zi&&(this.zi=i,this.emit("zone",{zi:i,loop:this.loop})),this.emit("bossWarn",{id:fr[this.bossIdx],mini:!!Zs[fr[this.bossIdx]].mini}),e.phase="rushWarn",e.t=2.2}break;case"rushWarn":e.t<=0&&(e.phase="rush",this.spawnBoss(fr[this.bossIdx]));break;case"rush":this.boss||(this.bossIdx++,e.phase="rushGap",e.t=3.5,this.dropCrate());break}this.mode==="score"&&(this.timeLeft-=t,this.timeLeft<=0&&this.state==="play"&&(this.state="won",this.emit("won"))),(e.phase==="wave"||e.phase==="boss"||e.phase==="mini"||e.phase==="rush")&&(this.crateT-=t,this.crateT<=0&&(this.crateT=this.rr(...ht.crate.every)/this.diff.crate,this.dropCrate())),n.hazards&&n.hazards.rollers&&e.phase==="wave"&&(this.rollerT-=t,this.rollerT<=0&&(this.rollerT=n.hazards.rollers/this.speedMul,this.spawnRoller()))}zoneClear(){const t=this.shepherds.filter(e=>e.st!=="lost").length;for(const e of this.players)e.out||this.addScore(e,t*ht.score.zoneShepherd/this.players.length,!1);this.stats.zonesCleared++,this.zoneLost===0&&this.stats.zonesNoLoss++,this.zoneDeaths===0&&this.stats.zonesNoDeath++,this.mode!=="bossrush"&&this.say(ti[this.zi].clear),this.emit("zoneClear",{zi:this.zi,safe:t,total:this.shepherds.length,lost:this.zoneLost})}releaseCaptives(){const t=this.target(),e=Math.max(6,this.totalLost);for(let n=0;n<e;n++){const i=ee(t.x+this.rr(-20,20));this.shepherds.push({id:this.nextId++,x:i,y:this.ceil+this.rr(0,16),home:i,st:"falling",vy:-2.6,slow:!0,wt:0,dir:1,holder:null,claim:0,fallFrom:0})}this.emit("captives",{n:e})}dropCrate(){const t=this.target();if(!t)return;const e=ht.crate.kinds.slice();(this.zone.burstCrates||this.boss&&this.boss.def.giveBurst)&&e.push("burst","burst"),this.crates.push({id:this.nextId++,x:ee(t.x+t.face*this.rr(10,18)),y:this.ceil+2,k:Math.floor(this.R()*e.length),kinds:e,t:0,life:26}),this.emit("crateDrop")}target(t){let e=null,n=1e9;for(const i of this.players)if(i.alive&&!i.out){const r=t?Math.abs(kt(i.x,t.x)):this.R();r<n&&(n=r,e=i)}return e||this.players[0]}spawnPos(t){const e=this.target(),n=this.R()<.5?-1:1,i=ee(e.x+n*this.rr(27,40));let r=this.rr(8,this.ceil-2);return t==="lobber"&&(r=this.ceil-2.5),t==="burrower"&&(r=this.ground(i)-1.2),{x:i,y:_e(r,this.ground(i)+3,this.ceil-1)-(t==="burrower"?99:0)}}spawnEnemy(t,e,n,i){const r=Ke[t],a=Object.assign({id:this.nextId++,type:t,x:ee(e),y:n,vx:0,vy:0,hp:Math.max(1,Math.round(r.hp*(t==="mine"||t==="roller"?1:this.diff.hp))),r:r.r,t:0,think:this.R()*.12,st:"seek",fireT:r.fire?this.rr(.6,1.2)*r.fire/this.diff.fireRate:0,spawnT:.6,flash:0,face:1,counts:t!=="mine"&&t!=="roller",ph:this.R()*fn,warn:0},i);return this.enemies.push(a),a}spawnGroup(t,e){if(this.emit("entry",{type:t}),t==="thresher"){const n=this.spawnPos(t),i={cx:n.x,cy:_e(n.y,9,this.ceil-7),ang:0,n:e,alive:e,t:0};this.groups.push(i);for(let r=0;r<e;r++)this.spawnEnemy(t,n.x,n.y,{g:i,gi:r,st:"ring"});return}if(t==="kite"){for(let n=0;n<Math.ceil(e/2);n++){const i=this.spawnPos(t),r={cx:i.x,cy:_e(i.y,8,this.ceil-6),ang:this.rr(0,fn),a:null,b:null,spin:this.R()<.5?-1:1};r.a=this.spawnEnemy(t,i.x,i.y,{g:r,gi:0,st:"pair"}),r.b=this.spawnEnemy(t,i.x,i.y,{g:r,gi:1,st:"pair"}),this.groups.push(r)}return}for(let n=0;n<e;n++){const i=this.spawnPos(t),r=this.spawnEnemy(t,i.x,t==="burrower"?this.ground(i.x)-1.5:i.y,{spawnT:.6+n*.12});t==="burrower"&&(r.st="under"),t==="lancer"&&(r.st="line")}}spawnRoller(){const t=this.target(),e=this.R()<.5?-1:1,n=ee(t.x+e*36);this.spawnEnemy("roller",n,this.ground(n)+1.1,{vx:-e*Ke.roller.speed*this.speedMul,spawnT:0,life:Ke.roller.life}),this.emit("roller")}spawnBoss(t){const e=Zs[t],n=this.target(),i=n.face,r=this.zoneLost,a=e.hp*this.diff.hp*(1+r*ht.shepherd.bossPip)*(this.players.length>1?1.5:1)*(1+this.loop*.25),o=ee(n.x+i*34);this.boss={id:t,def:e,x:o,y:e.move==="crawl"?this.ground(o):13,vx:0,vy:0,hp:a,hpMax:a,phase:0,t:0,pi:0,wait:1.6,warnT:0,act:null,breakT:0,side:i,sideT:6,ang:0,shield:0,shieldT:e.shieldSwap||0,ringRot:0,beam:null,link:0,flash:0,pips:r,pp:e.parts.map(l=>({x:0,y:0,r:l.r,weak:!!l.weak,shield:!1})),spread:1,dashT:0},this.layoutBoss(this.boss),this.emit("bossIn",{id:t,name:e.name})}eshot(t,e,n,i,r){const a=qs[i],o=a.speed*this.diff.shotSpeed*this.speedMul*(r||1);this.eshots.push({x:ee(t),y:e,vx:Math.cos(n)*o,vy:Math.sin(n)*o,g:0,r:a.r,kind:i,life:7})}aimAng(t,e,n,i){let r=kt(n.x,t),a=n.y-e;if(this.diff.lead){const o=qs[i].speed*this.diff.shotSpeed*this.speedMul,l=Math.hypot(r,a)/o;r+=n.vx*l*.8,a+=n.vy*l*.8}return Math.atan2(a,r)}lob(t,e,n,i,r){const a=qs.arc.g,o=kt(n,t);this.eshots.push({x:ee(t),y:e,vx:o/r,vy:(i-e)/r+.5*a*r,g:a,r:qs.arc.r,kind:"arc",life:r+1.5})}playerFire(t){const e=ht.weapons[t.weapon],n=e.count[t.power-1],i=ht.player;for(let r=0;r<n;r++){let a=0,o=0;e.spread?a=(r-(n-1)/2)*e.spread:o=(r-(n-1)/2)*.55;const l=i.shotSpeed*e.speed;this.pshots.push({x:ee(t.x+t.face*1.6),y:t.y+o,vx:Math.cos(a)*l*t.face+t.vx*.3,vy:Math.sin(a)*l,dmg:e.dmg,pierce:e.pierce,life:e.life||i.shotLife,owner:t.i,kind:t.weapon,turn:e.turn||0,seekT:0,tgt:null,last:0})}t.fireCd=1/(i.fireRate*t.lo.fire*(e.rate||1)),this.emit("shot",{x:t.x,y:t.y,k:t.weapon,i:t.i})}addScore(t,e,n=!0){if(!t)return;const i=n?Math.min(ht.chain.maxMult,1+Math.floor(t.chain/ht.chain.perStep)):1;for(t.score+=Math.round(e*i);t.score>=t.nextLife;)t.nextLife+=ht.player.extraLifeEvery,t.lives++,this.emit("extraLife",{i:t.i})}bumpChain(t){t&&(t.chain++,t.chainT=ht.chain.breakAfter,t.chain>this.stats.maxChain&&(this.stats.maxChain=t.chain))}step(t,e){if(this.state==="play"){this.time+=t,this.stats.time+=t;for(const n of this.players)this.stepPlayer(n,e[n.i]||{},t);this.stepDirector(t);for(const n of this.groups)this.stepGroup(n,t);for(const n of this.enemies)this.stepEnemy(n,t);this.boss&&this.stepBoss(this.boss,t),this.ally&&this.stepAlly(t),this.stepShots(t),this.stepShepherds(t),this.stepCrates(t),this.stepColumns(t),this.enemies=this.enemies.filter(n=>!n.dead),this.groups=this.groups.filter(n=>!n.dead),this.players.every(n=>n.out)&&(this.state="over",this.emit("over"))}}stepPlayer(t,e,n){const i=ht.player;if(t.out)return;if(!t.alive){if(t.respawn-=n,t.respawn<=0){if(t.lives<0){t.out=!0;return}t.alive=!0,t.inv=i.invuln,t.vx=t.vy=0,t.y=_e(t.y,this.ground(t.x)+4,this.ceil-3),t.shield=this.diff.shield,this.emit("respawn",{i:t.i}),t.lives===0&&this.say([this.pick(yi.lowLives)])}return}e.rev&&(t.bufRev=i.bufferTime),e.burst&&(t.bufBurst=i.bufferTime);let r=e.mx||0,a=e.my||0;const o=Math.hypot(r,a);o>1&&(r/=o,a/=o);const l=i.speed*t.lo.speed*(1+this.loop*.05),c=r*l,h=a*l,u=l/(Math.abs(r)>.05?i.accelTime:i.stopTime)*n,f=l/(Math.abs(a)>.05?i.accelTime:i.stopTime)*n;t.vx+=_e(c-t.vx,-u,u),t.vy+=_e(h-t.vy,-f,f),t.x=ee(t.x+t.vx*n),t.y+=t.vy*n;const d=this.ground(t.x)+.9;if(t.y<d&&(t.y=d,t.vy<0&&(t.vy=0)),t.y>this.ceil&&(t.y=this.ceil,t.vy>0&&(t.vy=0)),this.players.length>1){const g=this.players[1-t.i];if(g&&g.alive&&!g.out){const v=kt(t.x,g.x);Math.abs(v)>34&&(t.x=ee(g.x+Fn(v)*34))}}if(t.turnT>0&&(t.turnT-=n),t.bufRev>0?(t.bufRev=0,t.face=-t.face,t.turnT=i.turnTime,this.emit("turn",{i:t.i})):e.autoTurn&&!e.fire&&Math.abs(r)>.35&&Fn(r)!==t.face&&(t.face=Fn(r),t.turnT=i.turnTime),t.fireCd-=n,e.fire&&t.fireCd<=0&&t.turnT<=0&&this.playerFire(t),t.bufBurst>0&&(t.bufBurst-=n,t.burst>0&&t.burstT<=0&&(t.bufBurst=0,t.burst--,t.burstT=i.burstTime,this.stats.bursts++,this.emit("burst",{x:t.x,y:t.y,i:t.i}),this.say([this.pick(yi.burst)]),this.doBurst(t))),t.burstT>0&&(t.burstT-=n),t.inv>0&&(t.inv-=n),t.chainT>0&&(t.chainT-=n,t.chainT<=0&&(t.chain>=5&&this.emit("chainBreak",{i:t.i,n:t.chain}),t.chain=0)),t.carry.length&&t.y<this.ground(t.x)+2.4){const g=t.carry.pop();g.st="ground",g.x=ee(t.x+this.rr(-1,1)),g.y=this.ground(g.x),g.home=g.x,this.stats.delivered++,this.addScore(t,ht.score.deliver),this.emit("deliver",{x:g.x,y:g.y,i:t.i}),this.stats.delivered%4===1&&this.say([this.pick(yi.delivered)]),t.burstProg++,t.burstProg>=i.rescuePerBurst&&(t.burstProg=0,t.burst<i.burstMax&&(t.burst++,this.emit("burstGain",{i:t.i})))}t.i===0&&Math.abs(kt(t.x,En*.37))<3&&t.y<this.ground(t.x)+4&&this.stats.secret!==this.zi+1+this.loop*10?(this.secretT+=n,this.secretT>5&&(this.stats.secret=this.zi+1+this.loop*10,this.addScore(t,5e3,!1),this.emit("secret",{zi:this.zi,x:t.x,y:t.y}))):t.i===0&&(this.secretT=0)}doBurst(t){const e=ht.player.burstR**2;let n=0;this.eshots=this.eshots.filter(i=>{const r=kt(i.x,t.x);return r*r+(i.y-t.y)**2<e?(n++,!1):!0}),this.stats.cancelled+=n,this.addScore(t,n*ht.score.shotCancel,!1);for(const i of this.enemies){const r=kt(i.x,t.x);r*r+(i.y-t.y)**2<e&&i.spawnT<=0&&i.st!=="under"&&this.hurt(i,ht.player.burstDmg,t)}if(this.boss){const i=this.boss,r=kt(i.x,t.x);r*r+(i.y-t.y)**2<e*1.6&&this.hurtBoss(i,ht.player.burstDmg*4,t)}this.columns.length=0}killPlayer(t,e){if(!(!t.alive||t.inv>0||t.burstT>0)){if(t.shield>0){t.shield--,t.inv=1.2,this.emit("shieldPop",{x:t.x,y:t.y,i:t.i});return}t.alive=!1,t.lives--,t.respawn=ht.player.respawn,t.power=Math.max(1,t.power-1),t.chain=0,this.stats.deaths++,this.zoneDeaths++;for(const n of t.carry)n.st="falling",n.vy=0,n.fallFrom=0,n.x=t.x,n.y=t.y-1;t.carry.length=0,this.emit("playerDie",{x:t.x,y:t.y,i:t.i,why:e}),this.hitstop=Math.max(this.hitstop,ht.hitstop.heavy)}}steer(t,e,n,i,r,a=4){const o=kt(e,t.x),l=n-t.y,c=Math.hypot(o,l)||1,h=Math.min(i,c*3);t.vx+=(o/c*h-t.vx)*Math.min(1,a*r),t.vy+=(l/c*h-t.vy)*Math.min(1,a*r)}move(t,e,n=1.4){t.x=ee(t.x+t.vx*e),t.y+=t.vy*e;const i=this.ground(t.x)+n;t.y<i&&(t.y=i),t.y>this.ceil+.5&&t.st!=="lift"&&(t.y=this.ceil+.5)}stepGroup(t,e){const n=this.target({x:t.cx});if(t.t=(t.t||0)+e,t.n){const i=Ke.thresher.speed*this.speedMul,r=kt(n.x,t.cx),a=n.y-t.cy,o=Math.hypot(r,a)||1;t.cx=ee(t.cx+r/o*i*e),t.cy=_e(t.cy+a/o*i*.6*e,6,this.ceil-3),t.ang+=1.5*e,t.rad=4.3+1.9*Math.cos(t.t*1.5),t.alive<=0&&(t.dead=!0)}else{const i=Ke.kite.speed*this.speedMul,r=kt(n.x,t.cx),a=n.y-t.cy,o=Math.hypot(r,a)||1;o>3&&(t.cx=ee(t.cx+r/o*i*e),t.cy=_e(t.cy+a/o*i*.7*e,6,this.ceil-3)),t.ang+=.55*t.spin*e*(this.diff.behave?1.6:1),(!t.a||t.a.dead)&&(!t.b||t.b.dead)&&(t.dead=!0)}}stepEnemy(t,e){const n=Ke[t.type],i=this.speedMul,r=this.target(t);if(t.t+=e,t.flash>0&&(t.flash-=e),t.spawnT>0){t.spawnT-=e;return}const a=kt(r.x,t.x),o=r.y-t.y,l=Math.hypot(a,o),c=Math.abs(a)<27;t.think-=e;const h=t.think<=0;switch(h&&(t.think=.12),t.type){case"gleaner":this.aiGleaner(t,e,r,h,c);break;case"skitter":{t.face=Fn(a);let u=t.face;this.diff.behave&&Math.sin(t.t*1.3+t.ph)>.8&&(u=-u),t.vx+=(u*n.speed*i-t.vx)*Math.min(1,3*e);const f=r.y+Math.sin(t.t*3+t.ph)*4.5;t.vy+=((f-t.y)*2.2-t.vy)*Math.min(1,4*e),this.move(t,e),t.fireT-=e,t.fireT<=0&&Math.abs(o)<1.6&&Math.abs(a)<22&&Math.abs(a)>5&&(t.fireT=n.fire/this.diff.fireRate,this.eshot(t.x,t.y,t.face>0?0:Math.PI,"dart"),this.emit("eshot",{x:t.x,y:t.y,k:"dart"}));break}case"lobber":{const u=a>0?-1:1;if(this.steer(t,r.x+u*14,Math.min(this.ceil-2.5,this.ground(t.x)+15)+Math.sin(t.t*1.4+t.ph),n.speed*i,e,2),this.move(t,e),t.fireT-=e,t.fireT<=0&&c){t.fireT=n.fire/this.diff.fireRate;const f=2+(this.loop>0||this.diff.behave?1:0);for(let d=0;d<f;d++)this.lob(t.x,t.y,r.x+(d-(f-1)/2)*4.5+(this.diff.lead?r.vx*.9:0),r.y,1.5+d*.12);this.emit("eshot",{x:t.x,y:t.y,k:"arc"})}break}case"shieldwing":{if(h){let f=null,d=40;for(const g of this.enemies)if(g!==t&&g.counts&&g.type!=="shieldwing"&&!g.dead){const v=Math.abs(kt(g.x,t.x))+Math.abs(g.y-t.y);v<d&&(d=v,f=g)}t.ward=f}const u=Fn(a);if(t.sface||(t.sface=u),u!==t.sface?(t.flipT=(t.flipT||0)+e,t.flipT>n.flip*(this.diff.behave?.55:1)&&(t.sface=u,t.flipT=0)):t.flipT=0,t.ward&&!t.ward.dead?this.steer(t,t.ward.x+u*3.6,t.ward.y,n.speed*i,e,5):this.steer(t,r.x-u*10,r.y+Math.sin(t.t*2+t.ph)*3,n.speed*.7*i,e,3),this.move(t,e),t.face=t.sface,t.fireT-=e,t.fireT<=0&&c&&l>7){t.fireT=n.fire/this.diff.fireRate;const f=this.aimAng(t.x,t.y,r,"dart");this.eshot(t.x,t.y,f-.12,"dart"),this.eshot(t.x,t.y,f+.12,"dart"),this.emit("eshot",{x:t.x,y:t.y,k:"dart"})}break}case"bramble":{if(this.steer(t,r.x,_e(r.y+Math.sin(t.t*.9+t.ph)*5,7,this.ceil-3),n.speed*i,e,1.5),this.move(t,e),t.fireT-=e,t.fireT<=0&&c){t.fireT=n.fire/this.diff.fireRate;let u=0;for(const f of this.enemies)f.type==="mine"&&f.owner===t.id&&!f.dead&&u++;u<n.mines&&(this.spawnEnemy("mine",t.x,t.y-1,{owner:t.id,spawnT:.3,life:Ke.mine.life}),this.emit("mine",{x:t.x,y:t.y}))}break}case"mine":{if(t.life-=e,t.life<=0){t.dead=!0,this.emit("fizz",{x:t.x,y:t.y});break}l<7.5?this.steer(t,r.x,r.y,n.speed*i*(this.diff.behave?1.7:1),e,2):(t.vx*=1-e,t.vy=Math.sin(t.t*2+t.ph)*.4),this.move(t,e,.8);break}case"roller":{if(t.life-=e,t.life<=0){t.dead=!0,this.emit("fizz",{x:t.x,y:t.y});break}t.x=ee(t.x+t.vx*e),t.y=this.ground(t.x)+1.1;break}case"thresher":{const u=t.g;if(t.st==="ring"&&u.alive>2){const f=u.ang+t.gi*fn/u.n;this.steer(t,u.cx+Math.cos(f)*u.rad,u.cy+Math.sin(f)*u.rad,22,e,9),this.move(t,e)}else t.st="loose",t.vx+=(Fn(a)*n.speed*1.3*i-t.vx)*Math.min(1,3*e),t.vy+=((r.y+Math.sin(t.t*4+t.ph)*3-t.y)*2.5-t.vy)*Math.min(1,4*e),this.move(t,e);break}case"lancer":this.aiLancer(t,e,r,a);break;case"kite":{const u=t.g,f=t.gi?u.a:u.b;if(f&&!f.dead){const d=t.gi?-1:1,g=n.span/2;this.steer(t,u.cx+Math.cos(u.ang)*g*d,u.cy+Math.sin(u.ang)*g*d,20,e,8),this.move(t,e)}else t.st="loose",this.steer(t,r.x,r.y,n.speed*1.5*i,e,1.6),this.move(t,e);break}case"burrower":this.aiBurrower(t,e,r,a);break;case"warden":{const u=a>0?-1:1;if(this.steer(t,r.x+u*13,_e(r.y*.4+8+Math.sin(t.t+t.ph)*2,7,this.ceil-4),n.speed*i,e,1.5),this.move(t,e),t.warn>0){if(t.warn-=e,t.warn<=0){t.rot=(t.rot||0)+.9;for(let d=0;d<(this.diff.behave?2:1);d++)for(let g=3;g<14;g++)this.eshot(t.x,t.y,t.rot+d*.22+g*fn/14,"orb",1-d*.25);this.emit("eshot",{x:t.x,y:t.y,k:"ring"})}}else t.fireT-=e,t.fireT<=0&&c&&(t.fireT=n.fire/this.diff.fireRate,t.warn=ht.boss.warn*this.diff.warn,this.emit("warn",{x:t.x,y:t.y}));break}}if(!(t.dead||t.st==="under")){for(const u of this.players)if(u.alive&&!u.out){const f=kt(u.x,t.x),d=t.r*.8+u.hitR;f*f+(u.y-t.y)**2<d*d&&u.inv<=0&&u.burstT<=0&&(this.killPlayer(u,t.type),t.type==="mine"&&(t.dead=!0,this.emit("boom",{x:t.x,y:t.y,s:1})))}}}aiGleaner(t,e,n,i,r){const a=Ke.gleaner,o=this.speedMul,l=ht.shepherd;if(t.st==="seek"){if(i&&(!t.tg||t.tg.st!=="ground"||t.tg.claim!==t.id)){let c=null,h=1e9;for(const u of this.shepherds)if(u.st==="ground"&&(!u.claim||u.claim===t.id)){const f=Math.abs(kt(u.x,t.x));f<h&&(h=f,c=u)}c?(c.claim=t.id,t.tg=c):(t.tg=null,t.st="prowl")}if(t.tg){const c=t.tg,h=kt(c.x,t.x),u=Math.abs(h)<3.5;this.steer(t,c.x+Math.sin(t.t*2+t.ph)*(u?0:4),u?c.y+2.3:Math.max(c.y+8,11)+Math.sin(t.t*1.7+t.ph)*2,a.speed*o,e,3),this.move(t,e,2.2),Math.abs(h)<.9&&t.y-c.y<2.8&&(t.st="grab",t.gt=.65,t.vx=t.vy=0,this.emit("grab",{x:t.x,y:t.y}))}}else if(t.st==="grab")t.gt-=e,!t.tg||t.tg.st!=="ground"?(t.st="seek",t.tg=null):t.gt<=0&&(t.tg.st="held",t.tg.holder=t,t.st="lift",this.emit("taken",{x:t.x,y:t.y}),this.R()<.6&&this.say([this.pick(yi.taken)]));else if(t.st==="lift"){t.vx=Math.sin(t.t*2+t.ph)*1.2,t.vy=l.liftSpeed*o,t.x=ee(t.x+t.vx*e),t.y+=t.vy*e;const c=t.tg;c.x=t.x,c.y=t.y-2.2,t.y>this.ceil+2.5&&(c.st="lost",c.holder=null,this.loseShepherd(c),t.dead=!0)}else this.steer(t,n.x+Math.cos(t.t*.8+t.ph)*12,_e(n.y+Math.sin(t.t*1.1+t.ph)*6,6,this.ceil-2),a.speed*o,e,2),this.move(t,e),i&&this.shepherds.some(c=>c.st==="ground"&&!c.claim)&&(t.st="seek");t.st!=="lift"&&t.st!=="grab"&&(t.fireT-=e,t.fireT<=0&&r&&(t.fireT=a.fire/this.diff.fireRate,this.eshot(t.x,t.y,this.aimAng(t.x,t.y,n,"orb"),"orb"),this.emit("eshot",{x:t.x,y:t.y,k:"orb"})))}loseShepherd(t){this.zoneLost++,this.totalLost++,this.stats.lost++,this.emit("lost",{x:t.x,y:t.y}),this.R()<.7&&this.say(yi.lost),this.boss&&this.boss.pips++}aiLancer(t,e,n,i){const r=Ke.lancer,a=this.speedMul;if(t.st==="line"){const o=i>0?-1:1;t.face=-o,this.steer(t,n.x+o*19,n.y,12*a,e,4),this.move(t,e),t.fireT-=e,t.fireT<=0&&Math.abs(Math.abs(i)-19)<5&&(t.st="warn",t.warn=ht.boss.warn*this.diff.warn,t.vx=t.vy=0,t.chainN=this.diff.behave?1:0,this.emit("warn",{x:t.x,y:t.y,line:1}))}else t.st==="warn"?(t.warn-=e,t.warn<=0&&(t.st="dash",t.dt=1.05,t.vx=t.face*r.speed*a,this.emit("dash",{x:t.x,y:t.y}))):t.st==="dash"&&(t.x=ee(t.x+t.vx*e),t.dt-=e,t.dt<=0&&(t.vx=0,t.chainN>0?(t.chainN--,t.face=Fn(kt(n.x,t.x)),t.st="warn",t.warn=ht.boss.warn*this.diff.warn*.8,t.y+=_e(n.y-t.y,-3,3),this.emit("warn",{x:t.x,y:t.y,line:1})):(t.st="line",t.fireT=r.fire/this.diff.fireRate)))}aiBurrower(t,e,n,i){const r=Ke.burrower,a=this.speedMul,o=this.ground(t.x);if(t.st==="under")t.x=ee(t.x+Fn(i)*Math.min(r.speed*a,Math.abs(i)*3)*e),t.y=this.ground(t.x)-1.5,t.ut=(t.ut||0)+e,(Math.abs(i)<2.5||t.ut>4.5)&&(t.st="warn",t.warn=ht.boss.warn*this.diff.warn,t.ut=0,this.emit("warn",{x:t.x,y:o+.5,dust:1}));else if(t.st==="warn")t.warn-=e,t.warn<=0&&(t.st="up",t.upT=r.up,t.shots=2,t.fireT=.3,this.emit("burst_up",{x:t.x,y:o}));else if(t.st==="up"){if(t.y+=(o+1.7-t.y)*Math.min(1,12*e),t.upT-=e,t.fireT-=e,t.fireT<=0&&t.shots>0){t.shots--,t.fireT=.8;const l=5;for(let c=0;c<l;c++)this.eshot(t.x,t.y+.6,Math.PI*(.22+.56*(c+(t.shots?0:.5))/l),"dart",.8);this.emit("eshot",{x:t.x,y:t.y,k:"dart"})}t.upT<=0&&(t.st="under",this.emit("dig",{x:t.x,y:o}))}}hurt(t,e,n){if(!(t.dead||t.type==="roller")){if(t.hp-=e,t.flash=.08,t.hp>0){this.emit("hit",{x:t.x,y:t.y});return}if(t.dead=!0,this.stats.kills++,this.stats.byType[t.type]=(this.stats.byType[t.type]||0)+1,t.g&&t.g.n&&t.g.alive--,t.type==="gleaner"&&t.tg){const i=t.tg;i.claim=0,i.st==="held"&&(i.st="falling",i.vy=0,i.holder=null,i.fallFrom=i.y-this.ground(i.x),this.emit("dropped",{x:i.x,y:i.y}))}if(n&&(this.bumpChain(n),this.addScore(n,Ke[t.type].score)),this.diff.behave&&t.counts&&this.R()<.5){const i=this.target(t);this.eshot(t.x,t.y,this.aimAng(t.x,t.y,i,"orb"),"orb",1.1)}this.emit("kill",{x:t.x,y:t.y,type:t.type,r:t.r}),this.hitstop=Math.max(this.hitstop,t.type==="warden"?ht.hitstop.heavy:ht.hitstop.light),t.type==="warden"&&this.R()<.5&&this.dropCrate()}}layoutBoss(t){const e=t.def,n=e.parts;for(let i=0;i<n.length;i++){let r=n[i].ox,a=n[i].oy;if(e.move==="twins"||e.move==="pair"){const o=i?1:-1,l=(t.link>0?7.5:Math.abs(n[i].ox))*t.spread;r=Math.cos(t.ang)*l*o,a=Math.sin(t.ang)*l*o}else if(e.move==="loom"&&i>0){const o=t.ang+(i-1)*fn/4;r=Math.cos(o)*7,a=Math.sin(o)*7}else e.move==="crawl"&&(r*=(t.side>=0,1));t.pp[i].x=ee(t.x+r),t.pp[i].y=t.y+a,t.pp[i].shield=!!e.shieldSwap&&t.shield===i}}stepBoss(t,e){const n=t.def,i=this.target(t);this.speedMul,t.t+=e,t.flash>0&&(t.flash-=e);const r=kt(i.x,t.x);t.sideT-=e,t.sideT<=0&&(t.sideT=this.rr(5,8),t.side=-t.side);const a=Math.abs(r)>ht.boss.reengage;let o=i.x-t.side*15,l=13+Math.sin(t.t*.7)*4,c=a?ht.boss.fastSpeed:7;if(t.dashT>0)t.dashT-=e,t.x=ee(t.x+t.vx*e),t.y=_e(t.y+t.vy*e,this.ground(t.x)+(n.move==="crawl"?0:3),this.ceil-1);else if(n.move==="crawl")o=i.x-t.side*11,t.vx+=(_e(kt(o,t.x)*2,-c,c)-t.vx)*Math.min(1,2*e),t.x=ee(t.x+t.vx*e),t.y=this.ground(t.x);else{n.move==="low"&&(l=this.ground(t.x)+6+Math.sin(t.t)*1.2),n.move==="duel"&&(o=i.x-t.side*16,l=_e(i.y+Math.sin(t.t*1.3)*5,6,this.ceil-2),c=a?26:13),n.move==="loom"&&(o=i.x-t.side*6,l=11.5,c=a?ht.boss.fastSpeed:3),l=_e(l,this.ground(t.x)+n.r+1,this.ceil-2);const u=kt(o,t.x),f=l-t.y;t.vx+=(_e(u*1.5,-c,c)-t.vx)*Math.min(1,2.5*e),t.vy+=(_e(f*1.5,-c,c)-t.vy)*Math.min(1,2.5*e),t.x=ee(t.x+t.vx*e),t.y+=t.vy*e}if((n.move==="twins"||n.move==="pair")&&(t.ang+=.45*e),n.move==="loom"&&(t.ang+=(t.phase===2?.9:.5)*e),n.shieldSwap&&(t.shieldT-=e,t.shieldT<=0&&(t.shieldT=n.shieldSwap*(this.diff.behave?.7:1),t.shield=1-t.shield,this.emit("swap",{x:t.x,y:t.y}))),this.layoutBoss(t),t.breakT>0){t.breakT-=e;return}const h=n.phases[t.phase];if(t.act)this.runPattern(t,e,i);else if(t.warnT>0)t.warnT-=e,t.warnT<=0&&this.startPattern(t,i);else if(t.wait-=e,t.wait<=0){t.next=h.loop[t.pi%h.loop.length],t.pi++,t.warnT=ht.boss.warn*this.diff.warn;const u=t.next[0]==="beam"?this.preBeam(t,i,t.next[1]):null;this.emit("bossTell",{x:t.x,y:t.y,name:t.next[0],pre:u})}if(t.beam&&t.beam.on){const u=this.origin(t,0),f=t.beam.ang;this.segHit(u.x,u.y,u.x+Math.cos(f)*36,u.y+Math.sin(f)*36,.45,"beam")}t.link>0&&(t.link-=e,t.link<t.linkLen-.5&&this.segHit(t.pp[0].x,t.pp[0].y,t.pp[0].x+kt(t.pp[1].x,t.pp[0].x),t.pp[1].y,.4,"link"));for(const u of this.players)if(u.alive&&!u.out)for(const f of t.pp){const d=kt(u.x,f.x),g=f.r*.85+u.hitR;d*d+(u.y-f.y)**2<g*g&&this.killPlayer(u,"boss")}}origin(t,e){const n=e===void 0?t.pp.findIndex(i=>i.weak):e;return t.pp[Math.max(0,Math.min(t.pp.length-1,n<0?0:n))]}preBeam(t,e,n){const i=this.origin(t,0),r=Math.atan2(e.y-i.y,kt(e.x,i.x));return t.beamA0=r-n.sweep*.6,{a0:t.beamA0,sweep:n.sweep}}startPattern(t,e){const[n,i,r]=t.next;t.wait=r/(this.diff.fireRate*.5+.5);const a=this.origin(t,i.from),o=this.aimAng(a.x,a.y,e,i.kind||"orb");switch(this.emit("bossFire",{x:a.x,y:a.y,name:n}),n){case"fan":for(let l=0;l<i.n;l++)this.eshot(a.x,a.y,o+(l-(i.n-1)/2)*i.spread/Math.max(1,i.n-1)*2,i.kind);break;case"ring":{t.ringRot+=.7;const l=(i.turn||0)*fn/i.n,c=Math.floor(this.R()*i.n);for(let h=0;h<i.n;h++)(h-c+i.n)%i.n<i.gap||this.eshot(a.x,a.y,o+l+h*fn/i.n+fn/i.n/2,i.kind,.85);break}case"lob":for(let l=0;l<i.n;l++)this.lob(a.x,a.y+1,e.x+(l-(i.n-1)/2)*4.2+this.rr(-1,1),this.ground(e.x)+this.rr(0,9),1.5+this.R()*.6);break;case"spiral":t.act={name:n,o:i,t:i.time,acc:0,a:o};break;case"beam":t.beam={ang:t.beamA0,a0:t.beamA0,sweep:i.sweep,time:i.time,t:0,on:!0},t.act={name:n,o:i,t:i.time};break;case"link":t.link=i.time,t.linkLen=i.time,t.act={name:n,o:i,t:i.time};break;case"dash":{const l=Math.hypot(kt(e.x,t.x),e.y-t.y)||1;t.vx=kt(e.x,t.x)/l*i.speed,t.vy=t.def.move==="crawl"?0:(e.y-t.y)/l*i.speed,t.dashT=.8;break}case"summon":this.aliveCount()<12&&this.spawnGroup(i.type,i.n);break;case"mines":for(let l=0;l<i.n;l++)this.spawnEnemy("mine",a.x+this.rr(-3,3),a.y+this.rr(-3,3),{owner:-1,spawnT:.2,life:Ke.mine.life,vx:this.rr(-6,6),vy:this.rr(-4,4)});break;case"rollers":for(let l=0;l<i.n;l++){const c=l%2?1:-1;this.spawnEnemy("roller",t.x+c*3,this.ground(t.x)+1.1,{vx:c*Ke.roller.speed*(1+l*.15)*this.speedMul,spawnT:0,life:7})}this.emit("roller");break;case"columns":{const l=e.x+this.rr(-3,3),c=Math.floor(this.R()*i.n);for(let h=0;h<i.n;h++)h!==c&&this.columns.push({x:ee(l+(h-(i.n-1)/2)*4.6),t:.95*this.diff.warn+h*.05,on:.55,w:3});this.emit("columnsTell");break}}}runPattern(t,e,n){const i=t.act;if(i.t-=e,i.name==="spiral")for(i.acc+=e;i.acc>.085;){i.acc-=.085,i.a+=.21;const r=this.origin(t,i.o.from);for(let a=0;a<i.o.arms;a++)this.eshot(r.x,r.y,i.a+a*fn/i.o.arms,i.o.kind,.75)}i.name==="beam"&&t.beam&&(t.beam.t+=e,t.beam.ang=t.beam.a0+t.beam.sweep*Math.min(1,t.beam.t/t.beam.time)),i.t<=0&&(i.name==="beam"&&(t.beam=null),t.act=null)}segHit(t,e,n,i,r,a){for(const o of this.players)if(o.alive&&!o.out&&o.inv<=0){const l=kt(o.x,t),c=o.y-e,h=n-t,u=i-e,f=h*h+u*u||1,d=_e((l*h+c*u)/f,0,1),g=l-h*d,v=c-u*d;g*g+v*v<(r+o.hitR)**2&&this.killPlayer(o,a)}}hurtBoss(t,e,n){if(t.breakT>0||t.dead)return;t.hp-=e,t.flash=.06;const i=t.def,r=i.phases[t.phase];if(t.hp<=0){t.dead=!0,this.boss=null,this.eshots.length=0,this.columns.length=0,this.stats.bosses.push(t.id);for(const a of this.enemies)(a.type==="mine"||a.type==="roller")&&(a.dead=!0);n&&this.addScore(n,i.score,!1),i.flees?(this.emit("flee",{x:t.x,y:t.y}),this.say(ti[this.zi].miniEnd)):this.emit("bossDie",{x:t.x,y:t.y,id:t.id,final:!!i.final,mini:!!i.mini,parts:t.pp.map(a=>({x:a.x,y:a.y,r:a.r}))}),this.hitstop=i.mini?ht.hitstop.heavy:ht.hitstop.finale,i.mini||(this.slow=ht.hitstop.slowmo),this.ally=null;return}if(t.hp/t.hpMax<=r.until&&t.phase<i.phases.length-1){t.phase++,t.breakT=ht.boss.phaseBreak,t.pi=0,t.wait=.6,t.act=null,t.beam=null,t.link=0,t.warnT=0;const a=this.eshots.length;if(this.eshots.length=0,this.columns.length=0,this.stats.cancelled+=a,this.emit("phase",{x:t.x,y:t.y,phase:t.phase,id:t.id}),this.hitstop=ht.hitstop.heavy,i.final&&t.phase===2){this.say(ti[this.zi].phase3);const o=this.target(t);this.ally={x:ee(o.x-30),y:o.y+3,fireT:0,face:1}}}}stepAlly(t){const e=this.ally,n=this.target(),i=this.boss;if(!i){this.ally=null;return}const r=n.x-n.face*4,a=_e(n.y+3.5,6,this.ceil-1),o=kt(r,e.x);if(e.x=ee(e.x+_e(o*3,-20,20)*t),e.y+=_e((a-e.y)*3,-12,12)*t,e.face=Fn(kt(i.x,e.x)),e.fireT-=t,e.fireT<=0){e.fireT=.22;const l=Math.atan2(i.y-e.y,kt(i.x,e.x));this.pshots.push({x:e.x,y:e.y,vx:Math.cos(l)*55,vy:Math.sin(l)*55,dmg:.6,pierce:0,life:.8,owner:-1,kind:"bolt",turn:0,seekT:0,tgt:null,last:0})}}stepShots(t){const e=this.boss;for(const n of this.pshots){if(n.life-=t,n.turn){if(n.seekT-=t,n.seekT<=0){n.seekT=.1;let r=null,a=20;for(const o of this.enemies)if(!o.dead&&o.spawnT<=0&&o.st!=="under"&&o.type!=="roller"){const l=Math.hypot(kt(o.x,n.x),o.y-n.y);l<a&&(a=l,r=o)}!r&&e&&(r=this.origin(e)),n.tgt=r}if(n.tgt&&!n.tgt.dead){const r=Math.atan2(n.tgt.y-n.y,kt(n.tgt.x,n.x)),a=Math.atan2(n.vy,n.vx);let o=r-a;for(;o>Math.PI;)o-=fn;for(;o<-Math.PI;)o+=fn;const l=a+_e(o,-n.turn*t,n.turn*t),c=Math.hypot(n.vx,n.vy);n.vx=Math.cos(l)*c,n.vy=Math.sin(l)*c}}if(n.x=ee(n.x+n.vx*t),n.y+=n.vy*t,n.y<this.ground(n.x)){n.life=0,this.emit("spark",{x:n.x,y:n.y,g:1});continue}const i=n.owner>=0?this.players[n.owner]:null;for(const r of this.enemies){if(r.dead||r.spawnT>0||r.st==="under"||r.id===n.last)continue;const a=kt(r.x,n.x),o=r.r+.25;if(!(a*a+(r.y-n.y)**2>o*o)){if(r.type==="roller"){n.life=0,this.emit("deflect",{x:n.x,y:n.y});break}if(r.type==="shieldwing"&&n.vx*r.sface<0){n.life=0,this.stats.deflects++,this.emit("deflect",{x:n.x,y:n.y});break}if(this.hurt(r,n.dmg,i),i&&(i.chainT=ht.chain.breakAfter),n.pierce>0)n.pierce--,n.last=r.id;else{n.life=0;break}}}if(n.life>0&&e)for(const r of e.pp){const a=kt(r.x,n.x),o=r.r+.25;if(!(a*a+(r.y-n.y)**2>o*o)){if(n.life=0,r.shield||e.breakT>0){this.emit("deflect",{x:n.x,y:n.y});break}this.hurtBoss(e,n.dmg*(r.weak?2:1),i),i&&(i.chainT=ht.chain.breakAfter),this.emit(r.weak?"hitWeak":"hit",{x:n.x,y:n.y});break}}}this.pshots=this.pshots.filter(n=>n.life>0);for(const n of this.eshots){if(n.life-=t,n.vy-=n.g*t,n.x=ee(n.x+n.vx*t),n.y+=n.vy*t,n.y<this.ground(n.x)-.2||n.y>this.ceil+14){n.life=0,n.g&&this.emit("spark",{x:n.x,y:n.y,g:1});continue}for(const i of this.players)if(i.alive&&!i.out){const r=kt(i.x,n.x),a=n.r+i.hitR;if(r*r+(i.y-n.y)**2<a*a){i.inv<=0&&i.burstT<=0&&this.killPlayer(i,"shot"),n.life=0;break}}}this.eshots=this.eshots.filter(n=>n.life>0)}stepShepherds(t){const e=ht.shepherd;for(const n of this.shepherds)if(n.st==="ground")n.wt-=t,n.wt<=0&&(n.wt=this.rr(2,6),n.dir=this.R()<.4?0:(kt(n.home,n.x)>0?1:-1)*(this.R()<.8?1:-1)),n.claim,n.x=ee(n.x+n.dir*e.walk*t),n.y=this.ground(n.x);else if(n.st==="falling"){n.vy=Math.max(-(n.slow?2.8:e.fall),n.vy-e.gravity*t),n.y+=n.vy*t;for(const i of this.players)if(i.alive&&!i.out&&i.carry.length<i.lo.carry+1){const r=kt(i.x,n.x);if(r*r+(i.y-.6-n.y)**2<ht.player.catchR**2){n.st="carried",n.holder=i,i.carry.push(n),this.stats.catches++,this.bumpChain(i),this.addScore(i,ht.score.catch),this.emit("catch",{x:n.x,y:n.y,i:i.i}),this.stats.catches%3===1&&this.say([this.pick(yi.caught)]);break}}n.st==="falling"&&n.y<=this.ground(n.x)&&(n.y=this.ground(n.x),n.slow||n.fallFrom<=e.safeDrop?(n.st="ground",n.home=n.x,this.emit("landed",{x:n.x,y:n.y})):(n.st="lost",this.loseShepherd(n)))}else if(n.st==="carried"){const i=n.holder,r=i.carry.indexOf(n);n.x=i.x,n.y=i.y-1.5-r*.9}}stepCrates(t){for(const e of this.crates){e.t+=t,e.life-=t;const n=this.ground(e.x)+3;e.y>n&&(e.y=Math.max(n,e.y-ht.crate.fall*t*(e.y>this.ceil-4?4:1))),e.k=Math.floor(e.t/ht.crate.cycle)%e.kinds.length;for(const i of this.players)if(i.alive&&!i.out){const r=kt(i.x,e.x);if(r*r+(i.y-e.y)**2<2.2*2.2){e.life=0,this.collect(i,e.kinds[e.k],e);break}}}this.crates=this.crates.filter(e=>e.life>0)}collect(t,e,n){this.stats.crates++,this.addScore(t,ht.score.crate,!1),e==="burst"?t.burst<ht.player.burstMax&&t.burst++:e==="power"||e===t.weapon?t.power<ht.player.maxPower?t.power++:this.addScore(t,2e3,!1):t.weapon=e,this.emit("collect",{x:n.x,y:n.y,kind:e,i:t.i})}stepColumns(t){for(const e of this.columns)if(e.t-=t,e.t<=0&&!e.fired&&(e.fired=!0,this.emit("column",{x:e.x})),e.t<=0){e.on-=t;for(const n of this.players)n.alive&&!n.out&&Math.abs(kt(n.x,e.x))<e.w/2+n.hitR&&this.killPlayer(n,"column")}this.columns=this.columns.filter(e=>e.on>0)}totalScore(){return this.players.reduce((t,e)=>t+e.score,0)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="170",Pu=0,Ul=1,Lu=2,ah=1,oh=2,Xn=3,vi=0,Ze=1,on=2,$n=0,Ni=1,ki=2,Il=3,Nl=4,lh=5,ci=100,Du=101,Uu=102,Iu=103,Nu=104,ku=200,ch=201,Fu=202,Ou=203,to=204,Kr=205,Bu=206,zu=207,Hu=208,Gu=209,Vu=210,Wu=211,Xu=212,qu=213,Yu=214,eo=0,no=1,io=2,gs=3,so=4,ro=5,ao=6,oo=7,hh=0,$u=1,Zu=2,di=0,uh=1,fh=2,dh=3,Ko=4,ju=5,ph=6,mh=7,gh=300,vs=301,xs=302,lo=303,co=304,ea=306,er=1e3,Di=1001,ho=1002,ln=1003,Ku=1004,pr=1005,Tn=1006,la=1007,ui=1008,Kn=1009,vh=1010,xh=1011,nr=1012,Jo=1013,Fi=1014,Dn=1015,Un=1016,Qo=1017,tl=1018,_s=1020,_h=35902,yh=1021,Mh=1022,gn=1023,Sh=1024,bh=1025,ps=1026,ys=1027,el=1028,nl=1029,wh=1030,il=1031,sl=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,vo=37492,xo=37496,_o=37808,yo=37809,Mo=37810,So=37811,bo=37812,wo=37813,Eo=37814,To=37815,Ao=37816,Co=37817,Ro=37818,Po=37819,Lo=37820,Do=37821,$r=36492,Uo=36494,Io=36495,Eh=36283,No=36284,ko=36285,Fo=36286,Ju=3200,Qu=3201,Th=0,tf=1,hi="",$e="srgb",ws="srgb-linear",na="linear",ue="srgb",Gi=7680,kl=519,ef=512,nf=513,sf=514,Ah=515,rf=516,af=517,of=518,lf=519,Oo=35044,Ch=35048,Fl="300 es",Yn=2e3,Jr=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Bo=180/Math.PI;function Zn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function cf(s,t){return(s%t+t)%t}function ha(s,t,e){return(1-e)*s+e*t}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],S=i[4],y=i[7],D=i[2],C=i[5],E=i[8];return r[0]=a*v+o*M+l*D,r[3]=a*m+o*S+l*C,r[6]=a*p+o*y+l*E,r[1]=c*v+h*M+u*D,r[4]=c*m+h*S+u*C,r[7]=c*p+h*y+u*E,r[2]=f*v+d*M+g*D,r[5]=f*m+d*S+g*C,r[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new jt;function Rh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hf(){const s=Qr("canvas");return s.style.display="block",s}const Ol={};function Ys(s){s in Ol||(Ol[s]=!0,console.warn(s))}function uf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ff(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function df(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Bl=[.64,.33,.3,.6,.15,.06],zl=[.2126,.7152,.0722],Hl=[.3127,.329],Gl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[ws]:{primaries:Bl,whitePoint:Hl,transfer:na,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:zl,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Bl,whitePoint:Hl,transfer:ue,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:zl,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let Vi;class pf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=Qr("canvas")),Vi.width=t.width,Vi.height=t.height;const n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class Ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(fa(i[a].image)):r.push(fa(i[a]))}else r=fa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;class Xe extends Es{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Di,i=Di,r=Tn,a=ui,o=gn,l=Kn,c=Xe.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Zn(),this.name="",this.source=new Ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=gh;Xe.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(d+1)/2,D=(p+1)/2,C=(h+f)/4,E=(u+v)/4,R=(g+m)/4;return S>y&&S>D?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=C/n,r=E/n):y>D?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=C/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=E/r,i=R/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vf extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ph(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends vf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lh extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xf extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const D=Math.sqrt(S),C=Math.atan2(D,p*M);m=Math.sin(m*C)/D,o=Math.sin(o*C)/D}const y=o*M;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new L,Wl=new Bi;class zi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),gr.subVectors(this.max,Us),Wi.subVectors(t.a,Us),Xi.subVectors(t.b,Us),qi.subVectors(t.c,Us),ni.subVectors(Xi,Wi),ii.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Mi.z,Mi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Mi.z,0,-Mi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Mi.y,Mi.x,0];return!pa(e,Wi,Xi,qi,gr)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,Wi,Xi,qi,gr))?!1:(vr.crossVectors(ni,ii),e=[vr.x,vr.y,vr.z],pa(e,Wi,Xi,qi,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,mr=new zi,Wi=new L,Xi=new L,qi=new L,ni=new L,ii=new L,Mi=new L,Us=new L,gr=new L,vr=new L,Si=new L;function pa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const _f=new zi,Is=new L,ma=new L;class lr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_f.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(ma)),this.expandByPoint(Is.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,ga=new L,xr=new L,si=new L,va=new L,_r=new L,xa=new L;class yf{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ga.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=si.dot(this.direction),l=-si.dot(xr),c=si.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ga).addScaledVector(xr,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){va.subVectors(e,t),_r.subVectors(n,t),xa.crossVectors(va,_r);let a=this.direction.dot(xa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);const l=o*this.direction.dot(_r.crossVectors(si,_r));if(l<0)return null;const c=o*this.direction.dot(va.cross(si));if(c<0||l+c>a)return null;const h=-o*si.dot(xa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,Sf)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ri.crossVectors(n,tn),ri.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ri.crossVectors(n,tn)),ri.normalize(),yr.crossVectors(tn,ri),i[0]=ri.x,i[4]=yr.x,i[8]=tn.x,i[1]=ri.y,i[5]=yr.y,i[9]=tn.y,i[2]=ri.z,i[6]=yr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],S=n[7],y=n[11],D=n[15],C=i[0],E=i[4],R=i[8],_=i[12],x=i[1],T=i[5],U=i[9],F=i[13],H=i[2],X=i[6],W=i[10],Z=i[14],O=i[3],st=i[7],Q=i[11],lt=i[15];return r[0]=a*C+o*x+l*H+c*O,r[4]=a*E+o*T+l*X+c*st,r[8]=a*R+o*U+l*W+c*Q,r[12]=a*_+o*F+l*Z+c*lt,r[1]=h*C+u*x+f*H+d*O,r[5]=h*E+u*T+f*X+d*st,r[9]=h*R+u*U+f*W+d*Q,r[13]=h*_+u*F+f*Z+d*lt,r[2]=g*C+v*x+m*H+p*O,r[6]=g*E+v*T+m*X+p*st,r[10]=g*R+v*U+m*W+p*Q,r[14]=g*_+v*F+m*Z+p*lt,r[3]=M*C+S*x+y*H+D*O,r[7]=M*E+S*T+y*X+D*st,r[11]=M*R+S*U+y*W+D*Q,r[15]=M*_+S*F+y*Z+D*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,S=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,D=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,C=e*M+n*S+i*y+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return t[0]=M*E,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*p-n*f*p)*E,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*E,t[4]=S*E,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=D*E,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*E,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,S=l*h,y=l*u,D=n.x,C=n.y,E=n.z;return i[0]=(1-(v+p))*D,i[1]=(d+y)*D,i[2]=(g-S)*D,i[3]=0,i[4]=(d-y)*C,i[5]=(1-(f+p))*C,i[6]=(m+M)*C,i[7]=0,i[8]=(g+S)*E,i[9]=(m-M)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Yi.set(i[0],i[1],i[2]).length();const a=Yi.set(i[4],i[5],i[6]).length(),o=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);const c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(o===Yn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Jr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h;let g,v;if(o===Yn)g=(a+r)*u,v=-2*u;else if(o===Jr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new L,Sn=new fe,Mf=new L(0,0,0),Sf=new L(1,1,1),ri=new L,yr=new L,tn=new L,Xl=new fe,ql=new Bi;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bf=0;const Yl=new L,$i=new Bi,zn=new fe,Mr=new L,Ns=new L,wf=new L,Ef=new Bi,$l=new L(1,0,0),Zl=new L(0,1,0),jl=new L(0,0,1),Kl={type:"added"},Tf={type:"removed"},Zi={type:"childadded",child:null},_a={type:"childremoved",child:null};class Te extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new L,e=new xn,n=new Bi,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ns,Mr,this.up):zn.lookAt(Mr,Ns,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(zn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new L(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new L,Hn=new L,ya=new L,Gn=new L,ji=new L,Ki=new L,Jl=new L,Ma=new L,Sa=new L,ba=new L,wa=new pe,Ea=new pe,Ta=new pe;class pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Hn.subVectors(n,e),ya.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Hn),l=bn.dot(ya),c=Hn.dot(Hn),h=Hn.dot(ya),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(wa,r.x),a.addScaledVector(Ea,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ji.subVectors(i,n),Ki.subVectors(r,n),Ma.subVectors(t,n);const l=ji.dot(Ma),c=Ki.dot(Ma);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,i);const h=ji.dot(Sa),u=Ki.dot(Sa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ji,a);ba.subVectors(t,r);const d=ji.dot(ba),g=Ki.dot(ba);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ki,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Jl.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Jl,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Aa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=cf(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Aa(a,r,t+1/3),this.g=Aa(a,r,t),this.b=Aa(a,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ie.fromWorkingColorSpace(We.copy(this),t),Math.round(Oe(We.r*255,0,255))*65536+Math.round(Oe(We.g*255,0,255))*256+Math.round(Oe(We.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=$e){ie.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Sr);const n=ha(ai.h,Sr.h,e),i=ha(ai.s,Sr.s,e),r=ha(ai.l,Sr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new St;St.NAMES=Uh;let Af=0;class Ts extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Zn(),this.name="",this.blending=Ni,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=Kr,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Je extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new L,br=new nt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oo,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oo&&(t.usage=this.usage),t}}class Ih extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cf=0;const hn=new fe,Ca=new Te,Ji=new L,en=new zi,ks=new zi,Ie=new L;class Re extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Nh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(en.min,ks.min),en.expandByPoint(Ie),Ie.addVectors(en.max,ks.max),en.expandByPoint(Ie)):(en.expandByPoint(ks.min),en.expandByPoint(ks.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(t,c),Ie.add(Ji)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;const c=new L,h=new L,u=new L,f=new nt,d=new nt,g=new nt,v=new L,m=new L;function p(R,_,x){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[R].add(v),o[_].add(v),o[x].add(v),l[R].add(m),l[_].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,_=M.length;R<_;++R){const x=M[R],T=x.start,U=x.count;for(let F=T,H=T+U;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new L,y=new L,D=new L,C=new L;function E(R){D.fromBufferAttribute(i,R),C.copy(D);const _=o[R];S.copy(_),S.sub(D.multiplyScalar(D.dot(_))).normalize(),y.crossVectors(C,_);const T=y.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,T)}for(let R=0,_=M.length;R<_;++R){const x=M[R],T=x.start,U=x.count;for(let F=T,H=T+U;F<H;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new fe,bi=new yf,wr=new lr,tc=new L,Er=new L,Tr=new L,Ar=new L,Ra=new L,Cr=new L,ec=new L,Rr=new L;class se extends Te{constructor(t=new Re,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ra.fromBufferAttribute(u,t),a?Cr.addScaledVector(Ra,h):Cr.addScaledVector(Ra.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(wr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(wr,tc)===null||bi.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,D=S;y<D;y+=3){const C=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);i=Pr(this,p,t,n,c,h,u,C,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=Pr(this,a,t,n,c,h,u,M,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,D=S;y<D;y+=3){const C=y,E=y+1,R=y+2;i=Pr(this,p,t,n,c,h,u,C,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,y=m+2;i=Pr(this,a,t,n,c,h,u,M,S,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Rf(s,t,e,n,i,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===vi,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:s}}function Pr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Er),s.getVertexPosition(l,Tr),s.getVertexPosition(c,Ar);const h=Rf(s,t,e,n,Er,Tr,Ar,ec);if(h){const u=new L;pn.getBarycoord(ec,Er,Tr,Ar,u),i&&(h.uv=pn.getInterpolatedAttribute(i,o,l,c,u,new nt)),r&&(h.uv1=pn.getInterpolatedAttribute(r,o,l,c,u,new nt)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};pn.getNormal(Er,Tr,Ar,f.normal),h.face=f,h.barycoord=u}return h}class As extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(v,m,p,M,S,y,D,C,E,R,_){const x=y/E,T=D/R,U=y/2,F=D/2,H=C/2,X=E+1,W=R+1;let Z=0,O=0;const st=new L;for(let Q=0;Q<W;Q++){const lt=Q*T-F;for(let Nt=0;Nt<X;Nt++){const Qt=Nt*x-U;st[v]=Qt*M,st[m]=lt*S,st[p]=H,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=C>0?1:-1,h.push(st.x,st.y,st.z),u.push(Nt/E),u.push(1-Q/R),Z+=1}}for(let Q=0;Q<R;Q++)for(let lt=0;lt<E;lt++){const Nt=f+lt+X*Q,Qt=f+lt+X*(Q+1),$=f+(lt+1)+X*(Q+1),et=f+(lt+1)+X*Q;l.push(Nt,Qt,et),l.push(Qt,$,et),O+=6}o.addGroup(d,O,_),d+=O,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=Ms(s[e]);for(const i in n)t[i]=n[i]}return t}function Pf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const ir={clone:Ms,merge:Ye};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fh extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new L,nc=new nt,ic=new nt;class an extends Fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class Uf extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Qi,ts,t,e);i.layers=this.layers,this.add(i);const r=new an(Qi,ts,t,e);r.layers=this.layers,this.add(r);const a=new an(Qi,ts,t,e);a.layers=this.layers,this.add(a);const o=new an(Qi,ts,t,e);o.layers=this.layers,this.add(o);const l=new an(Qi,ts,t,e);l.layers=this.layers,this.add(l);const c=new an(Qi,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oh extends Xe{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class If extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Oh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new As(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:$n});r.uniforms.tEquirect.value=e;const a=new se(i,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Tn),new Uf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Pa=new L,Nf=new L,kf=new jt;class Ci{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pa.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kf.getNormalMatrix(t),i=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new lr,Lr=new L;class rl{constructor(t=new Ci,e=new Ci,n=new Ci,i=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],m=i[11],p=i[12],M=i[13],S=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+a,f+h,m+g,y+M).normalize(),n[3].setComponents(l-a,f-h,m-g,y-M).normalize(),n[4].setComponents(l-o,f-u,m-v,y-S).normalize(),e===Yn)n[5].setComponents(l+o,f+u,m+v,y+S).normalize();else if(e===Jr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Lr.x=i.normal.x>0?t.max.x:t.min.x,Lr.y=i.normal.y>0?t.max.y:t.min.y,Lr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ff(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class pi extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let S=0;S<c;S++){const y=S*u-r;g.push(y,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,y=M+c*(p+1),D=M+1+c*(p+1),C=M+1+c*p;d.push(S,y,C),d.push(y,D,C)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,od=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ed=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,s0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,l0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,m0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:zf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:Vf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:$f,beginnormal_vertex:Zf,bsdfs:jf,iridescence_fragment:Kf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:ed,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:ad,common:od,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ud,emissivemap_fragment:fd,emissivemap_pars_fragment:dd,colorspace_fragment:pd,colorspace_pars_fragment:md,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:xd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Pd,envmap_vertex:yd,fog_vertex:Md,fog_pars_vertex:Sd,fog_fragment:bd,fog_pars_fragment:wd,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Td,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:Cd,lights_pars_begin:Rd,lights_toon_fragment:Ld,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Id,lights_physical_fragment:Nd,lights_physical_pars_fragment:kd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Vd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Zd,morphinstance_vertex:jd,morphcolor_vertex:Kd,morphnormal_vertex:Jd,morphtarget_pars_vertex:Qd,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:fp,premultiplied_alpha_fragment:dp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:bp,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Pp,transmission_fragment:Lp,transmission_pars_fragment:Dp,uv_pars_fragment:Up,uv_pars_vertex:Ip,uv_vertex:Np,worldpos_vertex:kp,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Gp,depth_vert:Vp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:$p,linedashed_vert:Zp,linedashed_frag:jp,meshbasic_vert:Kp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:u0,points_frag:f0,shadow_vert:d0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},dt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Rn={basic:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new St(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ye([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ye([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new St(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ye([dt.points,dt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ye([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ye([dt.common,dt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ye([dt.sprite,dt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ye([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ye([dt.lights,dt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Rn.physical={uniforms:Ye([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Dr={r:0,b:0,g:0},Ei=new xn,v0=new fe;function x0(s,t,e,n,i,r,a){const o=new St(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1;const y=g(M);y===null?p(o,l):y&&y.isColor&&(p(y,1),S=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,S){const y=g(S);y&&(y.isCubeTexture||y.mapping===ea)?(h===void 0&&(h=new se(new As(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Ms(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(S.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Ei)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new se(new pi(2,2),new Be({name:"BackgroundMaterial",uniforms:Ms(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Dr,kh(s)),n.buffers.color.setClear(Dr.r,Dr.g,Dr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function _0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(x,T,U,F,H){let X=!1;const W=u(F,U,T);r!==W&&(r=W,c(r.object)),X=d(x,F,U,H),X&&g(x,F,U,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(x,T,U,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,T,U){const F=U.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let X=H[T.id];X===void 0&&(X={},H[T.id]=X);let W=X[F];return W===void 0&&(W=f(l()),X[F]=W),W}function f(x){const T=[],U=[],F=[];for(let H=0;H<e;H++)T[H]=0,U[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:F,object:x,attributes:{},index:null}}function d(x,T,U,F){const H=r.attributes,X=T.attributes;let W=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){const Q=H[O];let lt=X[O];if(lt===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(x,T,U,F){const H={},X=T.attributes;let W=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){let Q=X[O];Q===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor));const lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),H[O]=lt,W++}r.attributes=H,r.attributesNum=W,r.index=F}function v(){const x=r.newAttributes;for(let T=0,U=x.length;T<U;T++)x[T]=0}function m(x){p(x,0)}function p(x,T){const U=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;U[x]=1,F[x]===0&&(s.enableVertexAttribArray(x),F[x]=1),H[x]!==T&&(s.vertexAttribDivisor(x,T),H[x]=T)}function M(){const x=r.newAttributes,T=r.enabledAttributes;for(let U=0,F=T.length;U<F;U++)T[U]!==x[U]&&(s.disableVertexAttribArray(U),T[U]=0)}function S(x,T,U,F,H,X,W){W===!0?s.vertexAttribIPointer(x,T,U,H,X):s.vertexAttribPointer(x,T,U,F,H,X)}function y(x,T,U,F){v();const H=F.attributes,X=U.getAttributes(),W=T.defaultAttributeValues;for(const Z in X){const O=X[Z];if(O.location>=0){let st=H[Z];if(st===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(st=x.instanceColor)),st!==void 0){const Q=st.normalized,lt=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;const Qt=Nt.buffer,$=Nt.type,et=Nt.bytesPerElement,wt=$===s.INT||$===s.UNSIGNED_INT||st.gpuType===Jo;if(st.isInterleavedBufferAttribute){const ut=st.data,Ot=ut.stride,Xt=st.offset;if(ut.isInstancedInterleavedBuffer){for(let Gt=0;Gt<O.locationSize;Gt++)p(O.location+Gt,ut.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)m(O.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Gt=0;Gt<O.locationSize;Gt++)S(O.location+Gt,lt/O.locationSize,$,Q,Ot*et,(Xt+lt/O.locationSize*Gt)*et,wt)}else{if(st.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut,st.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let ut=0;ut<O.locationSize;ut++)S(O.location+ut,lt/O.locationSize,$,Q,lt*et,lt/O.locationSize*ut*et,wt)}}else if(W!==void 0){const Q=W[Z];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(O.location,Q);break;case 3:s.vertexAttrib3fv(O.location,Q);break;case 4:s.vertexAttrib4fv(O.location,Q);break;default:s.vertexAttrib1fv(O.location,Q)}}}}M()}function D(){R();for(const x in n){const T=n[x];for(const U in T){const F=T[U];for(const H in F)h(F[H].object),delete F[H];delete T[U]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const T=n[x.id];for(const U in T){const F=T[U];for(const H in F)h(F[H].object),delete F[H];delete T[U]}delete n[x.id]}function E(x){for(const T in n){const U=n[T];if(U[x.id]===void 0)continue;const F=U[x.id];for(const H in F)h(F[H].object),delete F[H];delete U[x.id]}}function R(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function y0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==gn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!R)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function S0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ci,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,S=M*4;let y=p.clippingState||null;l.value=y,y=h(g,f,S,d);for(let D=0;D!==S;++D)y[D]=e[D];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function b0(s){let t=new WeakMap;function e(a,o){return o===lo?a.mapping=vs:o===co&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===lo||o===co)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new If(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class al extends Fh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,sc=[.125,.215,.35,.446,.526,.582],Li=20,La=new al,rc=new St;let Da=null,Ua=0,Ia=0,Na=!1;const Ri=(1+Math.sqrt(5))/2,es=1/Ri,ac=[new L(-Ri,es,0),new L(Ri,es,0),new L(-es,0,Ri),new L(es,0,Ri),new L(0,Ri,-es),new L(0,Ri,es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class zo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Ia),this._renderer.xr.enabled=Na,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Un,format:gn,colorSpace:ws,depthBuffer:!1},i=oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(r)),this._blurMaterial=E0(r,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,i){const o=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rc),h.toneMapping=di,h.autoClear=!1;const d=new Je({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new se(new As,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(rc),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;Ur(i,M*S,p>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===vs||t.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,La)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ac[(i-r-1)%ac.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const p=[];let M=0;for(let E=0;E<Li;++E){const R=E/v,_=Math.exp(-R*R/2);p.push(_),E===0?M+=_:E<m&&(M+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const y=this._sizeLods[i],D=3*y*(i>S-us?i-S+us:0),C=4*(this._cubeSize-y);Ur(e,D,C,3*y,2*y),l.setRenderTarget(e),l.render(u,La)}}function w0(s){const t=[],e=[],n=[];let i=s;const r=s-us+1+sc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-us?l=sc[a-s+us-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){const E=C%3*2/3-1,R=C>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];M.set(_,v*g*C),S.set(f,m*g*C);const x=[C,C,C,C,C,C];y.set(x,p*g*C)}const D=new Re;D.setAttribute("position",new ze(M,v)),D.setAttribute("uv",new ze(S,m)),D.setAttribute("faceIndex",new ze(y,p)),t.push(D),i>us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oc(s,t,e){const n=new vn(s,t,e);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function E0(s,t,e){const n=new Float32Array(Li),i=new L(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function lc(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function cc(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===lo||l===co,h=l===vs||l===xs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new zo(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new zo(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function A0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function C0(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,y=M.length;S<y;S+=3){const D=M[S+0],C=M[S+1],E=M[S+2];f.push(D,C,C,E,E,D)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,y=M.length/3-1;S<y;S+=3){const D=S+0,C=S+1,E=S+2;f.push(D,C,C,E,E,D)}}else return;const m=new(Rh(f)?Nh:Ih)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function R0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function L0(s,t,e){const n=new WeakMap,i=new pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let D=o.attributes.position.count*y,C=1;D>t.maxTextureSize&&(C=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const E=new Float32Array(D*C*4*u),R=new Lh(E,D,C,u);R.type=Dn,R.needsUpdate=!0;const _=y*4;for(let T=0;T<u;T++){const U=p[T],F=M[T],H=S[T],X=D*C*4*T;for(let W=0;W<U.count;W++){const Z=W*_;g===!0&&(i.fromBufferAttribute(U,W),E[X+Z+0]=i.x,E[X+Z+1]=i.y,E[X+Z+2]=i.z,E[X+Z+3]=0),v===!0&&(i.fromBufferAttribute(F,W),E[X+Z+4]=i.x,E[X+Z+5]=i.y,E[X+Z+6]=i.z,E[X+Z+7]=0),m===!0&&(i.fromBufferAttribute(H,W),E[X+Z+8]=i.x,E[X+Z+9]=i.y,E[X+Z+10]=i.z,E[X+Z+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new nt(D,C)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function D0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class zh extends Xe{constructor(t,e,n,i,r,a,o,l,c,h=ps){if(h!==ps&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=Fi),n===void 0&&h===ys&&(n=_s),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hh=new Xe,hc=new zh(1,1),Gh=new Lh,Vh=new xf,Wh=new Oh,uc=[],fc=[],dc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function Cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=uc[i];if(r===void 0&&(r=new Float32Array(i),uc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ia(s,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function F0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;mc.set(n),s.uniformMatrix2fv(this.addr,!1,mc),Ue(e,n)}}function O0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;pc.set(n),s.uniformMatrix3fv(this.addr,!1,pc),Ue(e,n)}}function B0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;dc.set(n),s.uniformMatrix4fv(this.addr,!1,dc),Ue(e,n)}}function z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function W0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function $0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hc.compareFunction=Ah,r=hc):r=Hh,e.setTexture2D(t||r,i)}function Z0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vh,i)}function j0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Wh,i)}function K0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gh,i)}function J0(s){switch(s){case 5126:return U0;case 35664:return I0;case 35665:return N0;case 35666:return k0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(s,t){s.uniform1fv(this.addr,t)}function tm(s,t){const e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function em(s,t){const e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function nm(s,t){const e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function im(s,t){const e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sm(s,t){const e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rm(s,t){const e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function am(s,t){s.uniform1iv(this.addr,t)}function om(s,t){s.uniform2iv(this.addr,t)}function lm(s,t){s.uniform3iv(this.addr,t)}function cm(s,t){s.uniform4iv(this.addr,t)}function hm(s,t){s.uniform1uiv(this.addr,t)}function um(s,t){s.uniform2uiv(this.addr,t)}function fm(s,t){s.uniform3uiv(this.addr,t)}function dm(s,t){s.uniform4uiv(this.addr,t)}function pm(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Hh,r[a])}function mm(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vh,r[a])}function gm(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Wh,r[a])}function vm(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gh,r[a])}function xm(s){switch(s){case 5126:return Q0;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return vm}}class _m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J0(e.type)}}class ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xm(e.type)}}class Mm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function gc(s,t){s.seq.push(t),s.map[t.id]=t}function Sm(s,t,e){const n=s.name,i=n.length;for(ka.lastIndex=0;;){const r=ka.exec(n),a=ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){gc(e,c===void 0?new _m(o,s,t):new ym(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Mm(o),gc(e,u)),e=u}}}class Zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Sm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function vc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const bm=37297;let wm=0;function Em(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const xc=new jt;function Tm(s){ie._getMatrix(xc,ie.workingColorSpace,s);const t=`mat3( ${xc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case na:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Em(s.getShaderSource(t),a)}else return i}function Am(s,t){const e=Tm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cm(s,t){let e;switch(t){case uh:e="Linear";break;case fh:e="Reinhard";break;case dh:e="Cineon";break;case Ko:e="ACESFilmic";break;case ph:e="AgX";break;case mh:e="Neutral";break;case ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new L;function Rm(){ie.getLuminanceCoefficients(Ir);const s=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Lm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $s(s){return s!==""}function yc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(s){return s.replace(Um,Nm)}const Im=new Map;function Nm(s,t){let e=Jt[t];if(e===void 0){const n=Im.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ho(e)}const km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(s){return s.replace(km,Fm)}function Fm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Om(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vs:case xs:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function Hm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hh:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function Gm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Om(e),c=Bm(e),h=zm(e),u=Hm(e),f=Gm(e),d=Pm(e),g=Lm(r),v=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`)):(m=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==di?Cm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Am("linearToOutputTexel",e.outputColorSpace),Rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Ho(a),a=yc(a,e),a=Mc(a,e),o=Ho(o),o=yc(o,e),o=Mc(o,e),a=Sc(a),o=Sc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,y=M+p+o,D=vc(i,i.VERTEX_SHADER,S),C=vc(i,i.FRAGMENT_SHADER,y);i.attachShader(v,D),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(T){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(D).trim(),H=i.getShaderInfoLog(C).trim();let X=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,D,C);else{const Z=_c(i,D,"vertex"),O=_c(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+Z+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||H==="")&&(W=!1);W&&(T.diagnostics={runnable:X,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(D),i.deleteShader(C),R=new Zr(i,v),_=Dm(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,bm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=C,this}let Wm=0;class Xm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new qm(t),e.set(t,n)),n}}class qm{constructor(t){this.id=Wm++,this.code=t,this.usedTimes=0}}function Ym(s,t,e,n,i,r,a){const o=new Dh,l=new Xm,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,T,U,F){const H=U.fog,X=F.geometry,W=_.isMeshStandardMaterial?U.environment:null,Z=(_.isMeshStandardMaterial?e:t).get(_.envMap||W),O=Z&&Z.mapping===ea?Z.image.height:null,st=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=Q!==void 0?Q.length:0;let Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let Qt,$,et,wt;if(st){const he=Rn[st];Qt=he.vertexShader,$=he.fragmentShader}else Qt=_.vertexShader,$=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),wt=l.getFragmentShaderID(_);const ut=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),Xt=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,re=!!_.map,tt=!!_.matcap,ot=!!Z,P=!!_.aoMap,Dt=!!_.lightMap,rt=!!_.bumpMap,bt=!!_.normalMap,ft=!!_.displacementMap,zt=!!_.emissiveMap,yt=!!_.metalnessMap,A=!!_.roughnessMap,b=_.anisotropy>0,B=_.clearcoat>0,j=_.dispersion>0,it=_.iridescence>0,K=_.sheen>0,Ct=_.transmission>0,pt=b&&!!_.anisotropyMap,Mt=B&&!!_.clearcoatMap,te=B&&!!_.clearcoatNormalMap,at=B&&!!_.clearcoatRoughnessMap,Et=it&&!!_.iridescenceMap,Ht=it&&!!_.iridescenceThicknessMap,Wt=K&&!!_.sheenColorMap,Tt=K&&!!_.sheenRoughnessMap,ne=!!_.specularMap,Kt=!!_.specularColorMap,me=!!_.specularIntensityMap,I=Ct&&!!_.transmissionMap,mt=Ct&&!!_.thicknessMap,q=!!_.gradientMap,J=!!_.alphaMap,xt=_.alphaTest>0,gt=!!_.alphaHash,Yt=!!_.extensions;let be=di;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(be=s.toneMapping);const Ge={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:Qt,fragmentShader:$,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&F.instanceColor!==null,instancingMorph:Xt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ws,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:tt,envMap:ot,envMapMode:ot&&Z.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:Dt,bumpMap:rt,normalMap:bt,displacementMap:f&&ft,emissiveMap:zt,normalMapObjectSpace:bt&&_.normalMapType===tf,normalMapTangentSpace:bt&&_.normalMapType===Th,metalnessMap:yt,roughnessMap:A,anisotropy:b,anisotropyMap:pt,clearcoat:B,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:Et,iridescenceThicknessMap:Ht,sheen:K,sheenColorMap:Wt,sheenRoughnessMap:Tt,specularMap:ne,specularColorMap:Kt,specularIntensityMap:me,transmission:Ct,transmissionMap:I,thicknessMap:mt,gradientMap:q,opaque:_.transparent===!1&&_.blending===Ni&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:gt,combine:_.combine,mapUv:re&&v(_.map.channel),aoMapUv:P&&v(_.aoMap.channel),lightMapUv:Dt&&v(_.lightMap.channel),bumpMapUv:rt&&v(_.bumpMap.channel),normalMapUv:bt&&v(_.normalMap.channel),displacementMapUv:ft&&v(_.displacementMap.channel),emissiveMapUv:zt&&v(_.emissiveMap.channel),metalnessMapUv:yt&&v(_.metalnessMap.channel),roughnessMapUv:A&&v(_.roughnessMap.channel),anisotropyMapUv:pt&&v(_.anisotropyMap.channel),clearcoatMapUv:Mt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(_.sheenRoughnessMap.channel),specularMapUv:ne&&v(_.specularMap.channel),specularColorMapUv:Kt&&v(_.specularColorMap.channel),specularIntensityMapUv:me&&v(_.specularIntensityMap.channel),transmissionMapUv:I&&v(_.transmissionMap.channel),thicknessMapUv:mt&&v(_.thicknessMap.channel),alphaMapUv:J&&v(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(bt||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(re||J),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===on,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(M(x,_),S(x,_),x.push(s.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function M(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function S(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){const x=g[_.type];let T;if(x){const U=Rn[x];T=ir.clone(U.uniforms)}else T=_.uniforms;return T}function D(_,x){let T;for(let U=0,F=h.length;U<F;U++){const H=h[U];if(H.cacheKey===x){T=H,++T.usedTimes;break}}return T===void 0&&(T=new Vm(s,x,_,r),h.push(T)),T}function C(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:R}}function $m(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Zm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ec(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Zm),n.length>1&&n.sort(f||wc),i.length>1&&i.sort(f||wc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function jm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ec,s.set(n,[a])):i>=r.length?(a=new Ec,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Km(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new St};break;case"SpotLight":e={position:new L,direction:new L,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qm=0;function tg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function eg(s){const t=new Km,e=Jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new fe,a=new fe;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,y=0,D=0,C=0,E=0;c.sort(tg);for(let _=0,x=c.length;_<x;_++){const T=c[_],U=T.color,F=T.intensity,H=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=U.r*F,u+=U.g*F,f+=U.b*F;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],F);E++}else if(T.isDirectionalLight){const W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Z=T.shadow,O=e.get(T);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=T.shadow.matrix,M++}n.directional[d]=W,d++}else if(T.isSpotLight){const W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(U).multiplyScalar(F),W.distance=H,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[v]=W;const Z=T.shadow;if(T.map&&(n.spotLightMap[D]=T.map,D++,Z.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[v]=Z.matrix,T.castShadow){const O=e.get(T);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=X,y++}v++}else if(T.isRectAreaLight){const W=t.get(T);W.color.copy(U).multiplyScalar(F),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){const W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){const Z=T.shadow,O=e.get(T);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=W,g++}else if(T.isHemisphereLight){const W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(F),W.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==D||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=D,R.numLightProbes=E,n.version=Qm++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(S.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Tc(s){const t=new eg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ng(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Tc(s),t.set(i,[o])):r>=a.length?(o=new Tc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class ig extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sg extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function og(s,t,e){let n=new rl;const i=new nt,r=new nt,a=new pe,o=new ig({depthPacking:Qu}),l=new sg,c={},h=e.maxTextureSize,u={[vi]:Ze,[Ze]:vi,[on]:on},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(C,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const _=s.getRenderTarget(),x=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),U=s.state;U.setBlending($n),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Xn&&this.type===Xn,H=p===Xn&&this.type!==Xn;for(let X=0,W=C.length;X<W;X++){const Z=C[X],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const st=O.getFrameExtents();if(i.multiply(st),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,O.mapSize.y=r.y)),O.map===null||F===!0||H===!0){const lt=this.type!==Xn?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new vn(i.x,i.y,lt),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const Q=O.getViewportCount();for(let lt=0;lt<Q;lt++){const Nt=O.getViewport(lt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),U.viewport(a),O.updateMatrices(Z,lt),n=O.getFrustum(),y(E,R,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Xn&&M(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,x,T)};function M(C,E){const R=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new vn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(E,null,R,d,v,null)}function S(C,E,R,_){let x=null;const T=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)x=T;else if(x=R.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=x.uuid,F=E.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let X=H[F];X===void 0&&(X=x.clone(),H[F]=X,E.addEventListener("dispose",D)),x=X}if(x.visible=E.visible,x.wireframe=E.wireframe,_===Xn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:u[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=s.properties.get(x);U.light=R}return x}function y(C,E,R,_,x){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const F=t.update(C),H=C.material;if(Array.isArray(H)){const X=F.groups;for(let W=0,Z=X.length;W<Z;W++){const O=X[W],st=H[O.materialIndex];if(st&&st.visible){const Q=S(C,st,_,x);C.onBeforeShadow(s,C,E,R,F,Q,O),s.renderBufferDirect(R,null,F,Q,C,O),C.onAfterShadow(s,C,E,R,F,Q,O)}}}else if(H.visible){const X=S(C,H,_,x);C.onBeforeShadow(s,C,E,R,F,X,null),s.renderBufferDirect(R,null,F,X,C,null),C.onAfterShadow(s,C,E,R,F,X,null)}}const U=C.children;for(let F=0,H=U.length;F<H;F++)y(U[F],E,R,_,x)}function D(C){C.target.removeEventListener("dispose",D);for(const R in c){const _=c[R],x=C.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const lg={[eo]:no,[io]:ao,[so]:oo,[gs]:ro,[no]:eo,[ao]:io,[oo]:so,[ro]:gs};function cg(s,t){function e(){let I=!1;const mt=new pe;let q=null;const J=new pe(0,0,0,0);return{setMask:function(xt){q!==xt&&!I&&(s.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){I=xt},setClear:function(xt,gt,Yt,be,Ge){Ge===!0&&(xt*=be,gt*=be,Yt*=be),mt.set(xt,gt,Yt,be),J.equals(mt)===!1&&(s.clearColor(xt,gt,Yt,be),J.copy(mt))},reset:function(){I=!1,q=null,J.set(-1,0,0,0)}}}function n(){let I=!1,mt=!1,q=null,J=null,xt=null;return{setReversed:function(gt){if(mt!==gt){const Yt=t.get("EXT_clip_control");mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const be=xt;xt=null,this.setClear(be)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ut(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(gt){q!==gt&&!I&&(s.depthMask(gt),q=gt)},setFunc:function(gt){if(mt&&(gt=lg[gt]),J!==gt){switch(gt){case eo:s.depthFunc(s.NEVER);break;case no:s.depthFunc(s.ALWAYS);break;case io:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case so:s.depthFunc(s.EQUAL);break;case ro:s.depthFunc(s.GEQUAL);break;case ao:s.depthFunc(s.GREATER);break;case oo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=gt}},setLocked:function(gt){I=gt},setClear:function(gt){xt!==gt&&(mt&&(gt=1-gt),s.clearDepth(gt),xt=gt)},reset:function(){I=!1,q=null,J=null,xt=null,mt=!1}}}function i(){let I=!1,mt=null,q=null,J=null,xt=null,gt=null,Yt=null,be=null,Ge=null;return{setTest:function(he){I||(he?ut(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(he){mt!==he&&!I&&(s.stencilMask(he),mt=he)},setFunc:function(he,_n,Nn){(q!==he||J!==_n||xt!==Nn)&&(s.stencilFunc(he,_n,Nn),q=he,J=_n,xt=Nn)},setOp:function(he,_n,Nn){(gt!==he||Yt!==_n||be!==Nn)&&(s.stencilOp(he,_n,Nn),gt=he,Yt=_n,be=Nn)},setLocked:function(he){I=he},setClear:function(he){Ge!==he&&(s.clearStencil(he),Ge=he)},reset:function(){I=!1,mt=null,q=null,J=null,xt=null,gt=null,Yt=null,be=null,Ge=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,y=null,D=null,C=null,E=new St(0,0,0),R=0,_=!1,x=null,T=null,U=null,F=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=Z>=2);let st=null,Q={};const lt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Qt=new pe().fromArray(lt),$=new pe().fromArray(Nt);function et(I,mt,q,J){const xt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(I,gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<q;Yt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(mt+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return gt}const wt={};wt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(gs),rt(!1),bt(Ul),ut(s.CULL_FACE),P($n);function ut(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ot(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Xt(I,mt){return u[I]!==mt?(s.bindFramebuffer(I,mt),u[I]=mt,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Gt(I,mt){let q=d,J=!1;if(I){q=f.get(mt),q===void 0&&(q=[],f.set(mt,q));const xt=I.textures;if(q.length!==xt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Yt=xt.length;gt<Yt;gt++)q[gt]=s.COLOR_ATTACHMENT0+gt;q.length=xt.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function re(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const tt={[ci]:s.FUNC_ADD,[Du]:s.FUNC_SUBTRACT,[Uu]:s.FUNC_REVERSE_SUBTRACT};tt[Iu]=s.MIN,tt[Nu]=s.MAX;const ot={[ku]:s.ZERO,[ch]:s.ONE,[Fu]:s.SRC_COLOR,[to]:s.SRC_ALPHA,[Vu]:s.SRC_ALPHA_SATURATE,[Hu]:s.DST_COLOR,[Bu]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[Kr]:s.ONE_MINUS_SRC_ALPHA,[Gu]:s.ONE_MINUS_DST_COLOR,[zu]:s.ONE_MINUS_DST_ALPHA,[Wu]:s.CONSTANT_COLOR,[Xu]:s.ONE_MINUS_CONSTANT_COLOR,[qu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function P(I,mt,q,J,xt,gt,Yt,be,Ge,he){if(I===$n){v===!0&&(Ot(s.BLEND),v=!1);return}if(v===!1&&(ut(s.BLEND),v=!0),I!==lh){if(I!==m||he!==_){if((p!==ci||y!==ci)&&(s.blendEquation(s.FUNC_ADD),p=ci,y=ci),he)switch(I){case Ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ki:s.blendFunc(s.ONE,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ki:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,D=null,C=null,E.set(0,0,0),R=0,m=I,_=he}return}xt=xt||mt,gt=gt||q,Yt=Yt||J,(mt!==p||xt!==y)&&(s.blendEquationSeparate(tt[mt],tt[xt]),p=mt,y=xt),(q!==M||J!==S||gt!==D||Yt!==C)&&(s.blendFuncSeparate(ot[q],ot[J],ot[gt],ot[Yt]),M=q,S=J,D=gt,C=Yt),(be.equals(E)===!1||Ge!==R)&&(s.blendColor(be.r,be.g,be.b,Ge),E.copy(be),R=Ge),m=I,_=!1}function Dt(I,mt){I.side===on?Ot(s.CULL_FACE):ut(s.CULL_FACE);let q=I.side===Ze;mt&&(q=!q),rt(q),I.blending===Ni&&I.transparent===!1?P($n):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(I){x!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),x=I)}function bt(I){I!==Pu?(ut(s.CULL_FACE),I!==T&&(I===Ul?s.cullFace(s.BACK):I===Lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),T=I}function ft(I){I!==U&&(W&&s.lineWidth(I),U=I)}function zt(I,mt,q){I?(ut(s.POLYGON_OFFSET_FILL),(F!==mt||H!==q)&&(s.polygonOffset(mt,q),F=mt,H=q)):Ot(s.POLYGON_OFFSET_FILL)}function yt(I){I?ut(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function A(I){I===void 0&&(I=s.TEXTURE0+X-1),st!==I&&(s.activeTexture(I),st=I)}function b(I,mt,q){q===void 0&&(st===null?q=s.TEXTURE0+X-1:q=st);let J=Q[q];J===void 0&&(J={type:void 0,texture:void 0},Q[q]=J),(J.type!==I||J.texture!==mt)&&(st!==q&&(s.activeTexture(q),st=q),s.bindTexture(I,mt||wt[I]),J.type=I,J.texture=mt)}function B(){const I=Q[st];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Wt(I){Qt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Qt.copy(I))}function Tt(I){$.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function ne(I,mt){let q=c.get(mt);q===void 0&&(q=new WeakMap,c.set(mt,q));let J=q.get(I);J===void 0&&(J=s.getUniformBlockIndex(mt,I.name),q.set(I,J))}function Kt(I,mt){const J=c.get(mt).get(I);l.get(mt)!==J&&(s.uniformBlockBinding(mt,J,I.__bindingPointIndex),l.set(mt,J))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,Q={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,y=null,D=null,C=null,E=new St(0,0,0),R=0,_=!1,x=null,T=null,U=null,F=null,H=null,Qt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ot,bindFramebuffer:Xt,drawBuffers:Gt,useProgram:re,setBlending:P,setMaterial:Dt,setFlipSided:rt,setCullFace:bt,setLineWidth:ft,setPolygonOffset:zt,setScissorTest:yt,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Et,texImage3D:Ht,updateUBOMapping:ne,uniformBlockBinding:Kt,texStorage2D:te,texStorage3D:at,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:Wt,viewport:Tt,reset:me}}function Ac(s,t,e,n){const i=hg(n);switch(e){case yh:return s*t;case Sh:return s*t;case bh:return s*t*2;case el:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case wh:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case Mh:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(s,16)*Math.max(t,8)/4;case uo:case po:return Math.max(s,8)*Math.max(t,8)/2;case go:case vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Do:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $r:case Uo:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Eh:case No:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ko:case Fo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(s){switch(s){case Kn:case vh:return{byteLength:1,components:1};case nr:case xh:case Un:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Fi:case Jo:case Dn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ug(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):Qr("canvas")}function v(A,b,B){let j=1;const it=yt(A);if((it.width>B||it.height>B)&&(j=B/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(j*it.width),Ct=Math.floor(j*it.height);u===void 0&&(u=g(K,Ct));const pt=b?g(K,Ct):u;return pt.width=K,pt.height=Ct,pt.getContext("2d").drawImage(A,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Ct+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,b,B,j,it=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),b===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),b===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),b===s.RGBA){const Ct=it?na:ie.getTransfer(j);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=Ct===ue?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(A,b){let B;return A?b===null||b===Fi||b===_s?B=s.DEPTH24_STENCIL8:b===Dn?B=s.DEPTH32F_STENCIL8:b===nr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fi||b===_s?B=s.DEPTH_COMPONENT24:b===Dn?B=s.DEPTH_COMPONENT32F:b===nr&&(B=s.DEPTH_COMPONENT16),B}function D(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==Tn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=A.target;b.removeEventListener("dispose",C),R(b),b.isVideoTexture&&h.delete(b)}function E(A){const b=A.target;b.removeEventListener("dispose",E),x(b)}function R(A){const b=n.get(A);if(b.__webglInit===void 0)return;const B=A.source,j=f.get(B);if(j){const it=j[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(A),Object.keys(j).length===0&&f.delete(B)}n.remove(A)}function _(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const B=A.source,j=f.get(B);delete j[b.__cacheKey],a.memory.textures--}function x(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let it=0;it<b.__webglFramebuffer[j].length;it++)s.deleteFramebuffer(b.__webglFramebuffer[j][it]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=A.textures;for(let j=0,it=B.length;j<it;j++){const K=n.get(B[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(A)}let T=0;function U(){T=0}function F(){const A=T;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),T+=1,A}function H(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function X(A,b){const B=n.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,A,b);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function W(A,b){const B=n.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function Z(A,b){const B=n.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,b);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function O(A,b){const B=n.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}const st={[er]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[ho]:s.MIRRORED_REPEAT},Q={[ln]:s.NEAREST,[Ku]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},lt={[ef]:s.NEVER,[lf]:s.ALWAYS,[nf]:s.LESS,[Ah]:s.LEQUAL,[sf]:s.EQUAL,[of]:s.GEQUAL,[rf]:s.GREATER,[af]:s.NOTEQUAL};function Nt(A,b){if(b.type===Dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Tn||b.magFilter===la||b.magFilter===pr||b.magFilter===ui||b.minFilter===Tn||b.minFilter===la||b.minFilter===pr||b.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,st[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,st[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,st[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Q[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Q[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==pr&&b.minFilter!==ui||b.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));const j=b.source;let it=f.get(j);it===void 0&&(it={},f.set(j,it));const K=H(b);if(K!==A.__cacheKey){it[K]===void 0&&(it[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),it[K].usedTimes++;const Ct=it[A.__cacheKey];Ct!==void 0&&(it[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(b)),A.__cacheKey=K,A.__webglTexture=it[K].texture}return B}function $(A,b,B){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const it=Qt(A,b),K=b.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+B);const Ct=n.get(K);if(K.version!==Ct.__version||it===!0){e.activeTexture(s.TEXTURE0+B);const pt=ie.getPrimaries(ie.workingColorSpace),Mt=b.colorSpace===hi?null:ie.getPrimaries(b.colorSpace),te=b.colorSpace===hi||pt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=v(b.image,!1,i.maxTextureSize);at=zt(b,at);const Et=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type);let Wt=S(b.internalFormat,Et,Ht,b.colorSpace,b.isVideoTexture);Nt(j,b);let Tt;const ne=b.mipmaps,Kt=b.isVideoTexture!==!0,me=Ct.__version===void 0||it===!0,I=K.dataReady,mt=D(b,at);if(b.isDepthTexture)Wt=y(b.format===ys,b.type),me&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Wt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Wt,at.width,at.height,0,Et,Ht,null));else if(b.isDataTexture)if(ne.length>0){Kt&&me&&e.texStorage2D(s.TEXTURE_2D,mt,Wt,ne[0].width,ne[0].height);for(let q=0,J=ne.length;q<J;q++)Tt=ne[q],Kt?I&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Ht,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Wt,Tt.width,Tt.height,0,Et,Ht,Tt.data);b.generateMipmaps=!1}else Kt?(me&&e.texStorage2D(s.TEXTURE_2D,mt,Wt,at.width,at.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ht,at.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,at.width,at.height,0,Et,Ht,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Kt&&me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Wt,ne[0].width,ne[0].height,at.depth);for(let q=0,J=ne.length;q<J;q++)if(Tt=ne[q],b.format!==gn)if(Et!==null)if(Kt){if(I)if(b.layerUpdates.size>0){const xt=Ac(Tt.width,Tt.height,b.format,b.type);for(const gt of b.layerUpdates){const Yt=Tt.data.subarray(gt*xt/Tt.data.BYTES_PER_ELEMENT,(gt+1)*xt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,gt,Tt.width,Tt.height,1,Et,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Wt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,at.depth,Et,Ht,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Wt,Tt.width,Tt.height,at.depth,0,Et,Ht,Tt.data)}else{Kt&&me&&e.texStorage2D(s.TEXTURE_2D,mt,Wt,ne[0].width,ne[0].height);for(let q=0,J=ne.length;q<J;q++)Tt=ne[q],b.format!==gn?Et!==null?Kt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?I&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Ht,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Wt,Tt.width,Tt.height,0,Et,Ht,Tt.data)}else if(b.isDataArrayTexture)if(Kt){if(me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Wt,at.width,at.height,at.depth),I)if(b.layerUpdates.size>0){const q=Ac(at.width,at.height,b.format,b.type);for(const J of b.layerUpdates){const xt=at.data.subarray(J*q/at.data.BYTES_PER_ELEMENT,(J+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,Et,Ht,xt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ht,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,at.width,at.height,at.depth,0,Et,Ht,at.data);else if(b.isData3DTexture)Kt?(me&&e.texStorage3D(s.TEXTURE_3D,mt,Wt,at.width,at.height,at.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ht,at.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,at.width,at.height,at.depth,0,Et,Ht,at.data);else if(b.isFramebufferTexture){if(me)if(Kt)e.texStorage2D(s.TEXTURE_2D,mt,Wt,at.width,at.height);else{let q=at.width,J=at.height;for(let xt=0;xt<mt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Wt,q,J,0,Et,Ht,null),q>>=1,J>>=1}}else if(ne.length>0){if(Kt&&me){const q=yt(ne[0]);e.texStorage2D(s.TEXTURE_2D,mt,Wt,q.width,q.height)}for(let q=0,J=ne.length;q<J;q++)Tt=ne[q],Kt?I&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Et,Ht,Tt):e.texImage2D(s.TEXTURE_2D,q,Wt,Et,Ht,Tt);b.generateMipmaps=!1}else if(Kt){if(me){const q=yt(at);e.texStorage2D(s.TEXTURE_2D,mt,Wt,q.width,q.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Ht,at)}else e.texImage2D(s.TEXTURE_2D,0,Wt,Et,Ht,at);m(b)&&p(j),Ct.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function et(A,b,B){if(b.image.length!==6)return;const j=Qt(A,b),it=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const K=n.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(s.TEXTURE0+B);const Ct=ie.getPrimaries(ie.workingColorSpace),pt=b.colorSpace===hi?null:ie.getPrimaries(b.colorSpace),Mt=b.colorSpace===hi||Ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const te=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let J=0;J<6;J++)!te&&!at?Et[J]=v(b.image[J],!0,i.maxCubemapSize):Et[J]=at?b.image[J].image:b.image[J],Et[J]=zt(b,Et[J]);const Ht=Et[0],Wt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),ne=S(b.internalFormat,Wt,Tt,b.colorSpace),Kt=b.isVideoTexture!==!0,me=K.__version===void 0||j===!0,I=it.dataReady;let mt=D(b,Ht);Nt(s.TEXTURE_CUBE_MAP,b);let q;if(te){Kt&&me&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ne,Ht.width,Ht.height);for(let J=0;J<6;J++){q=Et[J].mipmaps;for(let xt=0;xt<q.length;xt++){const gt=q[xt];b.format!==gn?Wt!==null?Kt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,Wt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,ne,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,Wt,Tt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,ne,gt.width,gt.height,0,Wt,Tt,gt.data)}}}else{if(q=b.mipmaps,Kt&&me){q.length>0&&mt++;const J=yt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ne,J.width,J.height)}for(let J=0;J<6;J++)if(at){Kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Et[J].width,Et[J].height,Wt,Tt,Et[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ne,Et[J].width,Et[J].height,0,Wt,Tt,Et[J].data);for(let xt=0;xt<q.length;xt++){const Yt=q[xt].image[J].image;Kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Yt.width,Yt.height,Wt,Tt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,ne,Yt.width,Yt.height,0,Wt,Tt,Yt.data)}}else{Kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Wt,Tt,Et[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ne,Wt,Tt,Et[J]);for(let xt=0;xt<q.length;xt++){const gt=q[xt];Kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Wt,Tt,gt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,ne,Wt,Tt,gt.image[J])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=it.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function wt(A,b,B,j,it,K){const Ct=r.convert(B.format,B.colorSpace),pt=r.convert(B.type),Mt=S(B.internalFormat,Ct,pt,B.colorSpace),te=n.get(b),at=n.get(B);if(at.__renderTarget=b,!te.__hasExternalTextures){const Et=Math.max(1,b.width>>K),Ht=Math.max(1,b.height>>K);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Mt,Et,Ht,b.depth,0,Ct,pt,null):e.texImage2D(it,K,Mt,Et,Ht,0,Ct,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,it,at.__webglTexture,0,rt(b)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,it,at.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(A,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=y(b.stencilBuffer,it),Ct=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=rt(b);bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,K,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,A)}else{const j=b.textures;for(let it=0;it<j.length;it++){const K=j[it],Ct=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),Mt=S(K.internalFormat,Ct,pt,K.colorSpace),te=rt(b);B&&bt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,Mt,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,Mt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const it=j.__webglTexture,K=rt(b);if(b.depthTexture.format===ps)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(b.depthTexture.format===ys)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Xt(A){const b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ot(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),ut(b.__webglDepthbuffer[j],A,!1);else{const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ut(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(A,b,B){const j=n.get(A);b!==void 0&&wt(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Xt(A)}function re(A){const b=A.texture,B=n.get(A),j=n.get(b);A.addEventListener("dispose",E);const it=A.textures,K=A.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)B.__webglFramebuffer[pt][Mt]=s.createFramebuffer()}else B.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)B.__webglFramebuffer[pt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let pt=0,Mt=it.length;pt<Mt;pt++){const te=n.get(it[pt]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&bt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){const Mt=it[pt];B.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);const te=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),Et=S(Mt.internalFormat,te,at,Mt.colorSpace,A.isXRRenderTarget===!0),Ht=rt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,Et,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)wt(B.__webglFramebuffer[pt][Mt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else wt(B.__webglFramebuffer[pt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,Mt=it.length;pt<Mt;pt++){const te=it[pt],at=n.get(te);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),Nt(s.TEXTURE_2D,te),wt(B.__webglFramebuffer,A,te,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),m(te)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),Nt(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)wt(B.__webglFramebuffer[Mt],A,b,s.COLOR_ATTACHMENT0,pt,Mt);else wt(B.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,pt,0);m(b)&&p(pt),e.unbindTexture()}A.depthBuffer&&Xt(A)}function tt(A){const b=A.textures;for(let B=0,j=b.length;B<j;B++){const it=b[B];if(m(it)){const K=M(A),Ct=n.get(it).__webglTexture;e.bindTexture(K,Ct),p(K),e.unbindTexture()}}}const ot=[],P=[];function Dt(A){if(A.samples>0){if(bt(A)===!1){const b=A.textures,B=A.width,j=A.height;let it=s.COLOR_BUFFER_BIT;const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(A),pt=b.length>1;if(pt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);const te=n.get(b[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,B,j,0,0,B,j,it,s.NEAREST),l===!0&&(ot.length=0,P.length=0,ot.push(s.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ot.push(K),P.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);const te=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function rt(A){return Math.min(i.maxSamples,A.samples)}function bt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function zt(A,b){const B=A.colorSpace,j=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ws&&B!==hi&&(ie.getTransfer(B)===ue?(j!==gn||it!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function yt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=bt}function fg(s,t){function e(n,i=hi){let r;const a=ie.getTransfer(i);if(n===Kn)return s.UNSIGNED_BYTE;if(n===Qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return s.BYTE;if(n===xh)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===yh)return s.ALPHA;if(n===Mh)return s.RGB;if(n===gn)return s.RGBA;if(n===Sh)return s.LUMINANCE;if(n===bh)return s.LUMINANCE_ALPHA;if(n===ps)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===el)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===wh)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===vo||n===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===vo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_o||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$r||n===Uo||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$r)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===No||n===ko||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class dg extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class mn extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pg={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Xe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xg extends Es{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new vg,m=e.getContextAttributes();let p=null,M=null;const S=[],y=[],D=new nt;let C=null;const E=new an;E.viewport=new pe;const R=new an;R.viewport=new pe;const _=[E,R],x=new dg;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=S[$];return et===void 0&&(et=new Fa,S[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=S[$];return et===void 0&&(et=new Fa,S[$]=et),et.getGripSpace()},this.getHand=function($){let et=S[$];return et===void 0&&(et=new Fa,S[$]=et),et.getHandSpace()};function F($){const et=y.indexOf($.inputSource);if(et===-1)return;const wt=S[et];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let $=0;$<S.length;$++){const et=y[$];et!==null&&(y[$]=null,S[$].disconnect(et))}T=null,U=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,wt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?ys:ps,wt=m.stencil?_s:Fi);const Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new vn(f.textureWidth,f.textureHeight,{format:gn,type:Kn,depthTexture:new zh(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X($){for(let et=0;et<$.removed.length;et++){const wt=$.removed[et],ut=y.indexOf(wt);ut>=0&&(y[ut]=null,S[ut].disconnect(wt))}for(let et=0;et<$.added.length;et++){const wt=$.added[et];let ut=y.indexOf(wt);if(ut===-1){for(let Xt=0;Xt<S.length;Xt++)if(Xt>=y.length){y.push(wt),ut=Xt;break}else if(y[Xt]===null){y[Xt]=wt,ut=Xt;break}if(ut===-1)break}const Ot=S[ut];Ot&&Ot.connect(wt)}}const W=new L,Z=new L;function O($,et,wt){W.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(wt.matrixWorld);const ut=W.distanceTo(Z),Ot=et.projectionMatrix.elements,Xt=wt.projectionMatrix.elements,Gt=Ot[14]/(Ot[10]-1),re=Ot[14]/(Ot[10]+1),tt=(Ot[9]+1)/Ot[5],ot=(Ot[9]-1)/Ot[5],P=(Ot[8]-1)/Ot[0],Dt=(Xt[8]+1)/Xt[0],rt=Gt*P,bt=Gt*Dt,ft=ut/(-P+Dt),zt=ft*-P;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(zt),$.translateZ(ft),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ot[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const yt=Gt+ft,A=re+ft,b=rt-zt,B=bt+(ut-zt),j=tt*re/A*yt,it=ot*re/A*yt;$.projectionMatrix.makePerspective(b,B,j,it,yt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let et=$.near,wt=$.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),x.near=R.near=E.near=et,x.far=R.far=E.far=wt,(T!==x.near||U!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,U=x.far),E.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,x.layers.mask=E.layers.mask|R.layers.mask;const ut=$.parent,Ot=x.cameras;st(x,ut);for(let Xt=0;Xt<Ot.length;Xt++)st(Ot[Xt],ut);Ot.length===2?O(x,E,R):x.projectionMatrix.copy(E.projectionMatrix),Q($,x,ut)};function Q($,et,wt){wt===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let lt=null;function Nt($,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ut=!1;wt.length!==x.cameras.length&&(x.cameras.length=0,ut=!0);for(let Xt=0;Xt<wt.length;Xt++){const Gt=wt[Xt];let re=null;if(d!==null)re=d.getViewport(Gt);else{const ot=u.getViewSubImage(f,Gt);re=ot.viewport,Xt===0&&(t.setRenderTargetTextures(M,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(M))}let tt=_[Xt];tt===void 0&&(tt=new an,tt.layers.enable(Xt),tt.viewport=new pe,_[Xt]=tt),tt.matrix.fromArray(Gt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Gt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(re.x,re.y,re.width,re.height),Xt===0&&(x.matrix.copy(tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ut===!0&&x.cameras.push(tt)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Xt=u.getDepthInformation(wt[0]);Xt&&Xt.isValid&&Xt.texture&&v.init(t,Xt,i.renderState)}}for(let wt=0;wt<S.length;wt++){const ut=y[wt],Ot=S[wt];ut!==null&&Ot!==void 0&&Ot.update(ut,et,c||a)}lt&&lt($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Qt=new Bh;Qt.setAnimationLoop(Nt),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}}const Ti=new xn,_g=new fe;function yg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,Ti.copy(y),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ti)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const y=S.program;n.uniformBlockBinding(M,y)}function c(M,S){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",m));const D=S.program;n.updateUBOMapping(M,D);const C=t.render.frame;r[M.id]!==C&&(f(M),r[M.id]=C)}function h(M){const S=u();M.__bindingPointIndex=S;const y=s.createBuffer(),D=M.__size,C=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,D,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=i[M.id],y=M.uniforms,D=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,E=y.length;C<E;C++){const R=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,x=R.length;_<x;_++){const T=R[_];if(d(T,C,_,D)===!0){const U=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let H=0;for(let X=0;X<F.length;X++){const W=F[X],Z=v(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,U+H,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,S,y,D){const C=M.value,E=S+"_"+y;if(D[E]===void 0)return typeof C=="number"||typeof C=="boolean"?D[E]=C:D[E]=C.clone(),!0;{const R=D[E];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return D[E]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(M){const S=M.uniforms;let y=0;const D=16;for(let E=0,R=S.length;E<R;E++){const _=Array.isArray(S[E])?S[E]:[S[E]];for(let x=0,T=_.length;x<T;x++){const U=_[x],F=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=F.length;H<X;H++){const W=F[H],Z=v(W),O=y%D,st=O%Z.boundary,Q=O+st;y+=st,Q!==0&&D-Q<Z.storage&&(y+=D-Q),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Z.storage}}}const C=y%D;return C>0&&(y+=D-C),M.__size=y,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Sg{constructor(t={}){const{canvas:e=hf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=di,this.toneMappingExposure=1;const y=this;let D=!1,C=0,E=0,R=null,_=-1,x=null;const T=new pe,U=new pe;let F=null;const H=new St(0);let X=0,W=e.width,Z=e.height,O=1,st=null,Q=null;const lt=new pe(0,0,W,Z),Nt=new pe(0,0,W,Z);let Qt=!1;const $=new rl;let et=!1,wt=!1;const ut=new fe,Ot=new fe,Xt=new L,Gt=new pe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ot(){return R===null?O:1}let P=n;function Dt(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){const N="webgl2";if(P=Dt(N,w),P===null)throw Dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,bt,ft,zt,yt,A,b,B,j,it,K,Ct,pt,Mt,te,at,Et,Ht,Wt,Tt,ne,Kt,me,I;function mt(){rt=new A0(P),rt.init(),Kt=new fg(P,rt),bt=new M0(P,rt,t,Kt),ft=new cg(P,rt),bt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),zt=new P0(P),yt=new $m,A=new ug(P,rt,ft,yt,bt,Kt,zt),b=new b0(y),B=new T0(y),j=new Ff(P),me=new _0(P,j),it=new C0(P,j,zt,me),K=new D0(P,it,j,zt),Wt=new L0(P,bt,A),at=new S0(yt),Ct=new Ym(y,b,B,rt,bt,me,at),pt=new yg(y,yt),Mt=new jm,te=new ng(rt),Ht=new x0(y,b,B,ft,K,d,l),Et=new og(y,K,bt),I=new Mg(P,zt,bt,ft),Tt=new y0(P,rt,zt),ne=new R0(P,rt,zt),zt.programs=Ct.programs,y.capabilities=bt,y.extensions=rt,y.properties=yt,y.renderLists=Mt,y.shadowMap=Et,y.state=ft,y.info=zt}mt();const q=new xg(y,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(W,Z,!1))},this.getSize=function(w){return w.set(W,Z)},this.setSize=function(w,N,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Z=N,e.width=Math.floor(w*O),e.height=Math.floor(N*O),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(W*O,Z*O).floor()},this.setDrawingBufferSize=function(w,N,G){W=w,Z=N,O=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,N,G,V){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,N,G,V),ft.viewport(T.copy(lt).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(Nt)},this.setScissor=function(w,N,G,V){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,N,G,V),ft.scissor(U.copy(Nt).multiplyScalar(O).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){ft.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(w=!0,N=!0,G=!0){let V=0;if(w){let k=!1;if(R!==null){const ct=R.texture.format;k=ct===sl||ct===il||ct===nl}if(k){const ct=R.texture.type,vt=ct===Kn||ct===Fi||ct===nr||ct===_s||ct===Qo||ct===tl,Rt=Ht.getClearColor(),Pt=Ht.getClearAlpha(),qt=Rt.r,$t=Rt.g,Lt=Rt.b;vt?(g[0]=qt,g[1]=$t,g[2]=Lt,g[3]=Pt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=qt,v[1]=$t,v[2]=Lt,v[3]=Pt,P.clearBufferiv(P.COLOR,0,v))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT),G&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),te.dispose(),yt.dispose(),b.dispose(),B.dispose(),K.dispose(),me.dispose(),I.dispose(),Ct.dispose(),q.dispose(),q.removeEventListener("sessionstart",bl),q.removeEventListener("sessionend",wl),_i.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const w=zt.autoReset,N=Et.enabled,G=Et.autoUpdate,V=Et.needsUpdate,k=Et.type;mt(),zt.autoReset=w,Et.enabled=N,Et.autoUpdate=G,Et.needsUpdate=V,Et.type=k}function gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){const N=w.target;N.removeEventListener("dispose",Yt),be(N)}function be(w){Ge(w),yt.remove(w)}function Ge(w){const N=yt.get(w).programs;N!==void 0&&(N.forEach(function(G){Ct.releaseProgram(G)}),w.isShaderMaterial&&Ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,V,k,ct){N===null&&(N=re);const vt=k.isMesh&&k.matrixWorld.determinant()<0,Rt=uu(w,N,G,V,k);ft.setMaterial(V,vt);let Pt=G.index,qt=1;if(V.wireframe===!0){if(Pt=it.getWireframeAttribute(G),Pt===void 0)return;qt=2}const $t=G.drawRange,Lt=G.attributes.position;let oe=$t.start*qt,ge=($t.start+$t.count)*qt;ct!==null&&(oe=Math.max(oe,ct.start*qt),ge=Math.min(ge,(ct.start+ct.count)*qt)),Pt!==null?(oe=Math.max(oe,0),ge=Math.min(ge,Pt.count)):Lt!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,Lt.count));const ve=ge-oe;if(ve<0||ve===1/0)return;me.setup(k,V,Rt,G,Pt);let je,le=Tt;if(Pt!==null&&(je=j.get(Pt),le=ne,le.setIndex(je)),k.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*ot()),le.setMode(P.LINES)):le.setMode(P.TRIANGLES);else if(k.isLine){let Ut=V.linewidth;Ut===void 0&&(Ut=1),ft.setLineWidth(Ut*ot()),k.isLineSegments?le.setMode(P.LINES):k.isLineLoop?le.setMode(P.LINE_LOOP):le.setMode(P.LINE_STRIP)}else k.isPoints?le.setMode(P.POINTS):k.isSprite&&le.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)le.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))le.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ut=k._multiDrawStarts,kn=k._multiDrawCounts,ce=k._multiDrawCount,yn=Pt?j.get(Pt).bytesPerElement:1,Hi=yt.get(V).currentProgram.getUniforms();for(let Qe=0;Qe<ce;Qe++)Hi.setValue(P,"_gl_DrawID",Qe),le.render(Ut[Qe]/yn,kn[Qe])}else if(k.isInstancedMesh)le.renderInstances(oe,ve,k.count);else if(G.isInstancedBufferGeometry){const Ut=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,kn=Math.min(G.instanceCount,Ut);le.renderInstances(oe,ve,kn)}else le.render(oe,ve)};function he(w,N,G){w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,ur(w,N,G),w.side=vi,w.needsUpdate=!0,ur(w,N,G),w.side=on):ur(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),p=te.get(G),p.init(N),S.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ct=k.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){const Rt=ct[vt];he(Rt,G,k),V.add(Rt)}else he(ct,G,k),V.add(ct)}),S.pop(),p=null,V},this.compileAsync=function(w,N,G=null){const V=this.compile(w,N,G);return new Promise(k=>{function ct(){if(V.forEach(function(vt){yt.get(vt).currentProgram.isReady()&&V.delete(vt)}),V.size===0){k(w);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let _n=null;function Nn(w){_n&&_n(w)}function bl(){_i.stop()}function wl(){_i.start()}const _i=new Bh;_i.setAnimationLoop(Nn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(w){_n=w,q.setAnimationLoop(w),w===null?_i.stop():_i.start()},q.addEventListener("sessionstart",bl),q.addEventListener("sessionend",wl),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,R),p=te.get(w,S.length),p.init(N),S.push(p),Ot.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Ot),wt=this.localClippingEnabled,et=at.init(this.clippingPlanes,wt),m=Mt.get(w,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&oa(ct,N,-1/0,y.sortObjects)}oa(w,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,Q),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&Ht.addToRenderList(m,w),this.info.render.frame++,et===!0&&at.beginShadows();const G=p.state.shadowsArray;Et.render(G,w,N),et===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ct=N.cameras;if(k.length>0)for(let vt=0,Rt=ct.length;vt<Rt;vt++){const Pt=ct[vt];Tl(V,k,w,Pt)}tt&&Ht.render(w);for(let vt=0,Rt=ct.length;vt<Rt;vt++){const Pt=ct[vt];El(m,w,Pt,Pt.viewport)}}else k.length>0&&Tl(V,k,w,N),tt&&Ht.render(w),El(m,w,N);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,N),me.resetDefaultState(),_=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],et===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function oa(w,N,G,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ot);const vt=K.update(w),Rt=w.material;Rt.visible&&m.push(w,vt,Rt,G,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const vt=K.update(w),Rt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Gt.copy(vt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Ot)),Array.isArray(Rt)){const Pt=vt.groups;for(let qt=0,$t=Pt.length;qt<$t;qt++){const Lt=Pt[qt],oe=Rt[Lt.materialIndex];oe&&oe.visible&&m.push(w,vt,oe,G,Gt.z,Lt)}}else Rt.visible&&m.push(w,vt,Rt,G,Gt.z,null)}}const ct=w.children;for(let vt=0,Rt=ct.length;vt<Rt;vt++)oa(ct[vt],N,G,V)}function El(w,N,G,V){const k=w.opaque,ct=w.transmissive,vt=w.transparent;p.setupLightsView(G),et===!0&&at.setGlobalState(y.clippingPlanes,G),V&&ft.viewport(T.copy(V)),k.length>0&&hr(k,N,G),ct.length>0&&hr(ct,N,G),vt.length>0&&hr(vt,N,G),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Tl(w,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new vn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Un:Kn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ct=p.state.transmissionRenderTarget[V.id],vt=V.viewport||T;ct.setSize(vt.z,vt.w);const Rt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),tt&&Ht.render(G);const Pt=y.toneMapping;y.toneMapping=di;const qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&at.setGlobalState(y.clippingPlanes,V),hr(w,G,V),A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Lt=0,oe=N.length;Lt<oe;Lt++){const ge=N[Lt],ve=ge.object,je=ge.geometry,le=ge.material,Ut=ge.group;if(le.side===on&&ve.layers.test(V.layers)){const kn=le.side;le.side=Ze,le.needsUpdate=!0,Al(ve,G,V,je,le,Ut),le.side=kn,le.needsUpdate=!0,$t=!0}}$t===!0&&(A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct))}y.setRenderTarget(Rt),y.setClearColor(H,X),qt!==void 0&&(V.viewport=qt),y.toneMapping=Pt}function hr(w,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let k=0,ct=w.length;k<ct;k++){const vt=w[k],Rt=vt.object,Pt=vt.geometry,qt=V===null?vt.material:V,$t=vt.group;Rt.layers.test(G.layers)&&Al(Rt,N,G,Pt,qt,$t)}}function Al(w,N,G,V,k,ct){w.onBeforeRender(y,N,G,V,k,ct),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(y,N,G,V,w,ct),k.transparent===!0&&k.side===on&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,y.renderBufferDirect(G,N,V,k,w,ct),k.side=vi,k.needsUpdate=!0,y.renderBufferDirect(G,N,V,k,w,ct),k.side=on):y.renderBufferDirect(G,N,V,k,w,ct),w.onAfterRender(y,N,G,V,k,ct)}function ur(w,N,G){N.isScene!==!0&&(N=re);const V=yt.get(w),k=p.state.lights,ct=p.state.shadowsArray,vt=k.state.version,Rt=Ct.getParameters(w,k.state,ct,N,G),Pt=Ct.getProgramCacheKey(Rt);let qt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Yt),qt=new Map,V.programs=qt);let $t=qt.get(Pt);if($t!==void 0){if(V.currentProgram===$t&&V.lightsStateVersion===vt)return Rl(w,Rt),$t}else Rt.uniforms=Ct.getUniforms(w),w.onBeforeCompile(Rt,y),$t=Ct.acquireProgram(Rt,Pt),qt.set(Pt,$t),V.uniforms=Rt.uniforms;const Lt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=at.uniform),Rl(w,Rt),V.needsLights=du(w),V.lightsStateVersion=vt,V.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.directionalShadowMap.value=k.state.directionalShadowMap,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotShadowMap.value=k.state.spotShadowMap,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMap.value=k.state.pointShadowMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=$t,V.uniformsList=null,$t}function Cl(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Rl(w,N){const G=yt.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function uu(w,N,G,V,k){N.isScene!==!0&&(N=re),A.resetTextureUnits();const ct=N.fog,vt=V.isMeshStandardMaterial?N.environment:null,Rt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ws,Pt=(V.isMeshStandardMaterial?B:b).get(V.envMap||vt),qt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,ge=!!G.morphAttributes.color;let ve=di;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=y.toneMapping);const je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,le=je!==void 0?je.length:0,Ut=yt.get(V),kn=p.state.lights;if(et===!0&&(wt===!0||w!==x)){const cn=w===x&&V.id===_;at.setState(V,w,cn)}let ce=!1;V.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==kn.state.version||Ut.outputColorSpace!==Rt||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==Pt||V.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==qt||Ut.vertexTangents!==$t||Ut.morphTargets!==Lt||Ut.morphNormals!==oe||Ut.morphColors!==ge||Ut.toneMapping!==ve||Ut.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Ut.__version=V.version);let yn=Ut.currentProgram;ce===!0&&(yn=ur(V,N,k));let Hi=!1,Qe=!1,Ps=!1;const xe=yn.getUniforms(),An=Ut.uniforms;if(ft.useProgram(yn.program)&&(Hi=!0,Qe=!0,Ps=!0),V.id!==_&&(_=V.id,Qe=!0),Hi||x!==w){ft.buffers.depth.getReversed()?(ut.copy(w.projectionMatrix),ff(ut),df(ut),xe.setValue(P,"projectionMatrix",ut)):xe.setValue(P,"projectionMatrix",w.projectionMatrix),xe.setValue(P,"viewMatrix",w.matrixWorldInverse);const Jn=xe.map.cameraPosition;Jn!==void 0&&Jn.setValue(P,Xt.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&xe.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Qe=!0,Ps=!0)}if(k.isSkinnedMesh){xe.setOptional(P,k,"bindMatrix"),xe.setOptional(P,k,"bindMatrixInverse");const cn=k.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xe.setValue(P,"boneTexture",cn.boneTexture,A))}k.isBatchedMesh&&(xe.setOptional(P,k,"batchingTexture"),xe.setValue(P,"batchingTexture",k._matricesTexture,A),xe.setOptional(P,k,"batchingIdTexture"),xe.setValue(P,"batchingIdTexture",k._indirectTexture,A),xe.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&xe.setValue(P,"batchingColorTexture",k._colorsTexture,A));const Ls=G.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Wt.update(k,G,yn),(Qe||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,xe.setValue(P,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(An.envMap.value=Pt,An.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(An.envMapIntensity.value=N.environmentIntensity),Qe&&(xe.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&fu(An,Ps),ct&&V.fog===!0&&pt.refreshFogUniforms(An,ct),pt.refreshMaterialUniforms(An,V,O,Z,p.state.transmissionRenderTarget[w.id]),Zr.upload(P,Cl(Ut),An,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Zr.upload(P,Cl(Ut),An,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(P,"center",k.center),xe.setValue(P,"modelViewMatrix",k.modelViewMatrix),xe.setValue(P,"normalMatrix",k.normalMatrix),xe.setValue(P,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const cn=V.uniformsGroups;for(let Jn=0,Qn=cn.length;Jn<Qn;Jn++){const Pl=cn[Jn];I.update(Pl,yn),I.bind(Pl,yn)}}return yn}function fu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function du(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,N,G){yt.get(w.texture).__webglTexture=N,yt.get(w.depthTexture).__webglTexture=G;const V=yt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const G=yt.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,G=0){R=w,C=N,E=G;let V=!0,k=null,ct=!1,vt=!1;if(w){const Pt=yt.get(w);if(Pt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Pt.__hasExternalTextures)A.rebindTextures(w,yt.get(w.texture).__webglTexture,yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Lt=w.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(w.width!==Lt.image.width||w.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(vt=!0);const $t=yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[N])?k=$t[N][G]:k=$t[N],ct=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?k=yt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?k=$t[G]:k=$t,T.copy(w.viewport),U.copy(w.scissor),F=w.scissorTest}else T.copy(lt).multiplyScalar(O).floor(),U.copy(Nt).multiplyScalar(O).floor(),F=Qt;if(ft.bindFramebuffer(P.FRAMEBUFFER,k)&&V&&ft.drawBuffers(w,k),ft.viewport(T),ft.scissor(U),ft.setScissorTest(F),ct){const Pt=yt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,G)}else if(vt){const Pt=yt.get(w.texture),qt=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,G||0,qt)}_=-1},this.readRenderTargetPixels=function(w,N,G,V,k,ct,vt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){ft.bindFramebuffer(P.FRAMEBUFFER,Rt);try{const Pt=w.texture,qt=Pt.format,$t=Pt.type;if(!bt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&G>=0&&G<=w.height-k&&P.readPixels(N,G,V,k,Kt.convert(qt),Kt.convert($t),ct)}finally{const Pt=R!==null?yt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,V,k,ct,vt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){const Pt=w.texture,qt=Pt.format,$t=Pt.type;if(!bt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&G>=0&&G<=w.height-k){ft.bindFramebuffer(P.FRAMEBUFFER,Rt);const Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,ct.byteLength,P.STREAM_READ),P.readPixels(N,G,V,k,Kt.convert(qt),Kt.convert($t),0);const oe=R!==null?yt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,oe);const ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await uf(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ct),P.deleteBuffer(Lt),P.deleteSync(ge),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,G=0){w.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-G),k=Math.floor(w.image.width*V),ct=Math.floor(w.image.height*V),vt=N!==null?N.x:0,Rt=N!==null?N.y:0;A.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,vt,Rt,k,ct),ft.unbindTexture()},this.copyTextureToTexture=function(w,N,G=null,V=null,k=0){w.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],k=arguments[3]||0,G=null);let ct,vt,Rt,Pt,qt,$t,Lt,oe,ge;const ve=w.isCompressedTexture?w.mipmaps[k]:w.image;G!==null?(ct=G.max.x-G.min.x,vt=G.max.y-G.min.y,Rt=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,qt=G.min.y,$t=G.isBox3?G.min.z:0):(ct=ve.width,vt=ve.height,Rt=ve.depth||1,Pt=0,qt=0,$t=0),V!==null?(Lt=V.x,oe=V.y,ge=V.z):(Lt=0,oe=0,ge=0);const je=Kt.convert(N.format),le=Kt.convert(N.type);let Ut;N.isData3DTexture?(A.setTexture3D(N,0),Ut=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Ut=P.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const kn=P.getParameter(P.UNPACK_ROW_LENGTH),ce=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yn=P.getParameter(P.UNPACK_SKIP_PIXELS),Hi=P.getParameter(P.UNPACK_SKIP_ROWS),Qe=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ve.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$t);const Ps=w.isDataArrayTexture||w.isData3DTexture,xe=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const An=yt.get(w),Ls=yt.get(N),cn=yt.get(An.__renderTarget),Jn=yt.get(Ls.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<Rt;Qn++)Ps&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(w).__webglTexture,k,$t+Qn),w.isDepthTexture?(xe&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,k,ge+Qn),P.blitFramebuffer(Pt,qt,ct,vt,Lt,oe,ct,vt,P.DEPTH_BUFFER_BIT,P.NEAREST)):xe?P.copyTexSubImage3D(Ut,k,Lt,oe,ge+Qn,Pt,qt,ct,vt):P.copyTexSubImage2D(Ut,k,Lt,oe,ge+Qn,Pt,qt,ct,vt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ut,k,Lt,oe,ge,ct,vt,Rt,je,le,ve.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ut,k,Lt,oe,ge,ct,vt,Rt,je,ve.data):P.texSubImage3D(Ut,k,Lt,oe,ge,ct,vt,Rt,je,le,ve):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Lt,oe,ct,vt,je,le,ve.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Lt,oe,ve.width,ve.height,je,ve.data):P.texSubImage2D(P.TEXTURE_2D,k,Lt,oe,ct,vt,je,le,ve);P.pixelStorei(P.UNPACK_ROW_LENGTH,kn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ce),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Hi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qe),k===0&&N.generateMipmaps&&P.generateMipmap(Ut),ft.unbindTexture()},this.copyTextureToTexture3D=function(w,N,G=null,V=null,k=0){return w.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],k=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,G,V,k)},this.initRenderTarget=function(w){yt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){C=0,E=0,R=null,ft.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class ll{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new ll(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cc extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new L;class ta{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xh extends Ts{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ns;const Fs=new L,is=new L,ss=new L,rs=new nt,Os=new nt,qh=new fe,Nr=new L,Bs=new L,kr=new L,Rc=new nt,Oa=new nt,Pc=new nt;class wg extends Te{constructor(t=new Xh){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bg(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ta(n,3,0,!1)),ns.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Fr(Nr.set(-.5,-.5,0),ss,a,is,i,r),Fr(Bs.set(.5,-.5,0),ss,a,is,i,r),Fr(kr.set(.5,.5,0),ss,a,is,i,r),Rc.set(0,0),Oa.set(1,0),Pc.set(1,1);let o=t.ray.intersectTriangle(Nr,Bs,kr,!1,Fs);if(o===null&&(Fr(Bs.set(-.5,.5,0),ss,a,is,i,r),Oa.set(0,1),o=t.ray.intersectTriangle(Nr,kr,Bs,!1,Fs),o===null))return;const l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:pn.getInterpolation(Fs,Nr,Bs,kr,Rc,Oa,Pc,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Os.x=r*rs.x-i*rs.y,Os.y=i*rs.x+r*rs.y):Os.copy(rs),s.copy(t),s.x+=Os.x,s.y+=Os.y,s.applyMatrix4(qh)}class Yh extends Xe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ln,h=ln,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new fe,Lc=new fe,Or=[],Dc=new zi,Eg=new fe,zs=new se,Hs=new lr;class cl extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Eg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Dc.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Dc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Hs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),Lc.multiplyMatrices(n,as),zs.matrixWorld=Lc,zs.raycast(t,Or);for(let a=0,o=Or.length;a<o;a++){const l=Or[a];l.instanceId=r,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yh(new Float32Array(i*this.count),i,this.count,el,Dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Go extends Xe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new nt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],a=[],o=new L,l=new fe;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Oe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends In{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Tg extends hl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Br=new L,Ba=new ul,za=new ul,Ha=new ul;class Ag extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Br.subVectors(i[0],i[1]).add(i[0]),c=Br);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Br.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ba.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),za.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ha.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),za.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ha.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ba.calc(l),za.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Cg(s,t){const e=1-s;return e*e*t}function Rg(s,t){return 2*(1-s)*s*t}function Pg(s,t){return s*s*t}function Ks(s,t,e,n){return Cg(s,t)+Rg(s,e)+Pg(s,n)}function Lg(s,t){const e=1-s;return e*e*e*t}function Dg(s,t){const e=1-s;return 3*e*e*s*t}function Ug(s,t){return 3*(1-s)*s*s*t}function Ig(s,t){return s*s*s*t}function Js(s,t,e,n,i){return Lg(s,t)+Dg(s,e)+Ug(s,n)+Ig(s,i)}class $h extends In{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,i.x,r.x,a.x,o.x),Js(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ng extends In{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,i.x,r.x,a.x,o.x),Js(t,i.y,r.y,a.y,o.y),Js(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zh extends In{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends In{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends In{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,i.x,r.x,a.x),Ks(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fg extends In{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,i.x,r.x,a.x),Ks(t,i.y,r.y,a.y),Ks(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Uc(o,l.x,c.x,h.x,u.x),Uc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new nt().fromArray(i))}return this}}var Vo=Object.freeze({__proto__:null,ArcCurve:Tg,CatmullRomCurve3:Ag,CubicBezierCurve:$h,CubicBezierCurve3:Ng,EllipseCurve:hl,LineCurve:Zh,LineCurve3:kg,QuadraticBezierCurve:jh,QuadraticBezierCurve3:Fg,SplineCurve:Kh});class Og extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Vo[i.type]().fromJSON(i))}return this}}class Ic extends Og{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zh(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new jh(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new $h(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new hl(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fl extends Re{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Oe(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,f=new nt,d=new L,g=new L,v=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const S=n+M*h*i,y=Math.sin(S),D=Math.cos(S);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*y,u.y=t[C].y,u.z=t[C].x*D,a.push(u.x,u.y,u.z),f.x=M/e,f.y=C/(t.length-1),o.push(f.x,f.y);const E=l[3*C+0]*y,R=l[3*C+1],_=l[3*C+0]*D;c.push(E,R,_)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const y=S+M*t.length,D=y,C=y+t.length,E=y+t.length+1,R=y+1;r.push(D,C,R),r.push(E,R,C)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class dl extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ss extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function M(){const y=new L,D=new L;let C=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const _=[],x=R/r,T=x*(e-t)+t;for(let U=0;U<=i;U++){const F=U/i,H=F*l+o,X=Math.sin(H),W=Math.cos(H);D.x=T*X,D.y=-x*n+m,D.z=T*W,u.push(D.x,D.y,D.z),y.set(X,E,W).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-x),_.push(g++)}v.push(_)}for(let R=0;R<i;R++)for(let _=0;_<r;_++){const x=v[_][R],T=v[_+1][R],U=v[_+1][R+1],F=v[_][R+1];(t>0||_!==0)&&(h.push(x,T,F),C+=3),(e>0||_!==r-1)&&(h.push(T,U,F),C+=3)}c.addGroup(p,C,0),p+=C}function S(y){const D=g,C=new nt,E=new L;let R=0;const _=y===!0?t:e,x=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;const T=g;for(let U=0;U<=i;U++){const H=U/i*l+o,X=Math.cos(H),W=Math.sin(H);E.x=_*W,E.y=m*x,E.z=_*X,u.push(E.x,E.y,E.z),f.push(0,x,0),C.x=X*.5+.5,C.y=W*.5*x+.5,d.push(C.x,C.y),g++}for(let U=0;U<i;U++){const F=D+U,H=T+U;y===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pl extends Ss{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new pl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sa extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new L,y=new L,D=new L;for(let C=0;C<e.length;C+=3)d(e[C+0],S),d(e[C+1],y),d(e[C+2],D),l(S,y,D,M)}function l(M,S,y,D){const C=D+1,E=[];for(let R=0;R<=C;R++){E[R]=[];const _=M.clone().lerp(y,R/C),x=S.clone().lerp(y,R/C),T=C-R;for(let U=0;U<=T;U++)U===0&&R===C?E[R][U]=_:E[R][U]=_.clone().lerp(x,U/T)}for(let R=0;R<C;R++)for(let _=0;_<2*(C-R)-1;_++){const x=Math.floor(_/2);_%2===0?(f(E[R][x+1]),f(E[R+1][x]),f(E[R][x])):(f(E[R][x+1]),f(E[R+1][x+1]),f(E[R+1][x]))}}function c(M){const S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const y=m(M)/2/Math.PI+.5,D=p(M)/Math.PI+.5;a.push(y,1-D)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],y=a[M+2],D=a[M+4],C=Math.max(S,y,D),E=Math.min(S,y,D);C>.9&&E<.1&&(S<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),D<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){const y=M*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){const M=new L,S=new L,y=new L,D=new L,C=new nt,E=new nt,R=new nt;for(let _=0,x=0;_<r.length;_+=9,x+=6){M.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),C.set(a[x+0],a[x+1]),E.set(a[x+2],a[x+3]),R.set(a[x+4],a[x+5]),D.copy(M).add(S).add(y).divideScalar(3);const T=m(D);v(C,x+0,M,T),v(E,x+2,S,T),v(R,x+4,y,T)}}function v(M,S,y,D){D<0&&M.x===1&&(a[S]=M.x-1),y.x===0&&y.z===0&&(a[S]=D/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.vertices,t.indices,t.radius,t.details)}}class Jh extends Ic{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ic().fromJSON(i))}return this}}const Bg={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Qh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=Wg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return sr(r,a,e,o,l,d,0),a}};function Qh(s,t,e,n,i){let r,a;if(i===ev(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Nc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Nc(r,s[r],s[r+1],a);return a&&ra(a,a.next)&&(ar(a),a=a.next),a}function Oi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ra(e,e.next)||Se(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Zg(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Hg(s,n,i,r):zg(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),ar(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Gg(Oi(s),t,e),sr(s,t,e,n,i,r,2)):a===2&&Vg(s,t,e,n,i,r):sr(Oi(s),t,e,n,i,r,1);break}}}function zg(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&fs(i,o,r,l,a,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hg(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Se(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Wo(d,g,t,e,n),M=Wo(v,m,t,e,n);let S=s.prevZ,y=s.nextZ;for(;S&&S.z>=p&&y&&y.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&fs(o,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&fs(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&fs(o,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&fs(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gg(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!ra(i,r)&&tu(i,n,n.next,r)&&rr(i,r)&&rr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=s=r),n=n.next}while(n!==s);return Oi(n)}function Vg(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jg(a,o)){let l=eu(a,o);a=Oi(a,a.next),l=Oi(l,l.next),sr(a,t,e,n,i,r,0),sr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Wg(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Qh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Kg(c));for(i.sort(Xg),r=0;r<i.length;r++)e=qg(i[r],e);return e}function Xg(s,t){return s.x-t.x}function qg(s,t){const e=Yg(s,t);if(!e)return t;const n=eu(e,s);return Oi(n,n.next),Oi(e,e.next)}function Yg(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&fs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),rr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&$g(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function $g(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Zg(s,t,e,n){let i=s;do i.z===0&&(i.z=Wo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jg(i)}function jg(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Wo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Kg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function fs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Jg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Qg(s,t)&&(rr(s,t)&&rr(t,s)&&tv(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||ra(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ra(s,t){return s.x===t.x&&s.y===t.y}function tu(s,t,e,n){const i=Hr(Se(s,t,e)),r=Hr(Se(s,t,n)),a=Hr(Se(e,n,s)),o=Hr(Se(e,n,t));return!!(i!==r&&a!==o||i===0&&zr(s,e,t)||r===0&&zr(s,n,t)||a===0&&zr(e,s,n)||o===0&&zr(e,t,n))}function zr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Hr(s){return s>0?1:s<0?-1:0}function Qg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function tv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function eu(s,t){const e=new Xo(s.i,s.x,s.y),n=new Xo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nc(s,t,e,n){const i=new Xo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Qs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Qs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];kc(t),Fc(n,t);let a=t.length;e.forEach(kc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Fc(n,e[l]);const o=Bg.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function kc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ml extends Re{constructor(t=new Jh([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:nv;let S,y=!1,D,C,E,R;p&&(S=p.getSpacedPoints(h),y=!0,f=!1,D=p.computeFrenetFrames(h,!1),C=new L,E=new L,R=new L),f||(m=0,d=0,g=0,v=0);const _=o.extractPoints(c);let x=_.shape;const T=_.holes;if(!Qs.isClockWise(x)){x=x.reverse();for(let tt=0,ot=T.length;tt<ot;tt++){const P=T[tt];Qs.isClockWise(P)&&(T[tt]=P.reverse())}}const F=Qs.triangulateShape(x,T),H=x;for(let tt=0,ot=T.length;tt<ot;tt++){const P=T[tt];x=x.concat(P)}function X(tt,ot,P){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,P)}const W=x.length,Z=F.length;function O(tt,ot,P){let Dt,rt,bt;const ft=tt.x-ot.x,zt=tt.y-ot.y,yt=P.x-tt.x,A=P.y-tt.y,b=ft*ft+zt*zt,B=ft*A-zt*yt;if(Math.abs(B)>Number.EPSILON){const j=Math.sqrt(b),it=Math.sqrt(yt*yt+A*A),K=ot.x-zt/j,Ct=ot.y+ft/j,pt=P.x-A/it,Mt=P.y+yt/it,te=((pt-K)*A-(Mt-Ct)*yt)/(ft*A-zt*yt);Dt=K+ft*te-tt.x,rt=Ct+zt*te-tt.y;const at=Dt*Dt+rt*rt;if(at<=2)return new nt(Dt,rt);bt=Math.sqrt(at/2)}else{let j=!1;ft>Number.EPSILON?yt>Number.EPSILON&&(j=!0):ft<-Number.EPSILON?yt<-Number.EPSILON&&(j=!0):Math.sign(zt)===Math.sign(A)&&(j=!0),j?(Dt=-zt,rt=ft,bt=Math.sqrt(b)):(Dt=ft,rt=zt,bt=Math.sqrt(b/2))}return new nt(Dt/bt,rt/bt)}const st=[];for(let tt=0,ot=H.length,P=ot-1,Dt=tt+1;tt<ot;tt++,P++,Dt++)P===ot&&(P=0),Dt===ot&&(Dt=0),st[tt]=O(H[tt],H[P],H[Dt]);const Q=[];let lt,Nt=st.concat();for(let tt=0,ot=T.length;tt<ot;tt++){const P=T[tt];lt=[];for(let Dt=0,rt=P.length,bt=rt-1,ft=Dt+1;Dt<rt;Dt++,bt++,ft++)bt===rt&&(bt=0),ft===rt&&(ft=0),lt[Dt]=O(P[Dt],P[bt],P[ft]);Q.push(lt),Nt=Nt.concat(lt)}for(let tt=0;tt<m;tt++){const ot=tt/m,P=d*Math.cos(ot*Math.PI/2),Dt=g*Math.sin(ot*Math.PI/2)+v;for(let rt=0,bt=H.length;rt<bt;rt++){const ft=X(H[rt],st[rt],Dt);ut(ft.x,ft.y,-P)}for(let rt=0,bt=T.length;rt<bt;rt++){const ft=T[rt];lt=Q[rt];for(let zt=0,yt=ft.length;zt<yt;zt++){const A=X(ft[zt],lt[zt],Dt);ut(A.x,A.y,-P)}}}const Qt=g+v;for(let tt=0;tt<W;tt++){const ot=f?X(x[tt],Nt[tt],Qt):x[tt];y?(E.copy(D.normals[0]).multiplyScalar(ot.x),C.copy(D.binormals[0]).multiplyScalar(ot.y),R.copy(S[0]).add(E).add(C),ut(R.x,R.y,R.z)):ut(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<W;ot++){const P=f?X(x[ot],Nt[ot],Qt):x[ot];y?(E.copy(D.normals[tt]).multiplyScalar(P.x),C.copy(D.binormals[tt]).multiplyScalar(P.y),R.copy(S[tt]).add(E).add(C),ut(R.x,R.y,R.z)):ut(P.x,P.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const ot=tt/m,P=d*Math.cos(ot*Math.PI/2),Dt=g*Math.sin(ot*Math.PI/2)+v;for(let rt=0,bt=H.length;rt<bt;rt++){const ft=X(H[rt],st[rt],Dt);ut(ft.x,ft.y,u+P)}for(let rt=0,bt=T.length;rt<bt;rt++){const ft=T[rt];lt=Q[rt];for(let zt=0,yt=ft.length;zt<yt;zt++){const A=X(ft[zt],lt[zt],Dt);y?ut(A.x,A.y+S[h-1].y,S[h-1].x+P):ut(A.x,A.y,u+P)}}}$(),et();function $(){const tt=i.length/3;if(f){let ot=0,P=W*ot;for(let Dt=0;Dt<Z;Dt++){const rt=F[Dt];Ot(rt[2]+P,rt[1]+P,rt[0]+P)}ot=h+m*2,P=W*ot;for(let Dt=0;Dt<Z;Dt++){const rt=F[Dt];Ot(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let ot=0;ot<Z;ot++){const P=F[ot];Ot(P[2],P[1],P[0])}for(let ot=0;ot<Z;ot++){const P=F[ot];Ot(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(tt,i.length/3-tt,0)}function et(){const tt=i.length/3;let ot=0;wt(H,ot),ot+=H.length;for(let P=0,Dt=T.length;P<Dt;P++){const rt=T[P];wt(rt,ot),ot+=rt.length}n.addGroup(tt,i.length/3-tt,1)}function wt(tt,ot){let P=tt.length;for(;--P>=0;){const Dt=P;let rt=P-1;rt<0&&(rt=tt.length-1);for(let bt=0,ft=h+m*2;bt<ft;bt++){const zt=W*bt,yt=W*(bt+1),A=ot+Dt+zt,b=ot+rt+zt,B=ot+rt+yt,j=ot+Dt+yt;Xt(A,b,B,j)}}}function ut(tt,ot,P){l.push(tt),l.push(ot),l.push(P)}function Ot(tt,ot,P){Gt(tt),Gt(ot),Gt(P);const Dt=i.length/3,rt=M.generateTopUV(n,i,Dt-3,Dt-2,Dt-1);re(rt[0]),re(rt[1]),re(rt[2])}function Xt(tt,ot,P,Dt){Gt(tt),Gt(ot),Gt(Dt),Gt(ot),Gt(P),Gt(Dt);const rt=i.length/3,bt=M.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);re(bt[0]),re(bt[1]),re(bt[3]),re(bt[1]),re(bt[2]),re(bt[3])}function Gt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function re(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vo[i.type]().fromJSON(i)),new ml(n,t.options)}}const nv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(f,1-g),new nt(v,1-p)]:[new nt(o,1-l),new nt(h,1-u),new nt(d,1-g),new nt(m,1-p)]}};function iv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class aa extends sa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new aa(t.radius,t.detail)}}class qn extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const C=D/e;u.x=-t*Math.cos(i+C*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(i+C*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+y,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const S=h[p][M+1],y=h[p][M],D=h[p+1][M],C=h[p+1][M+1];(p!==0||a>0)&&d.push(S,y,C),(p!==n-1||l<Math.PI)&&d.push(y,D,C)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gl extends sa{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class vl extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,M=(i+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sv extends Be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Fe extends Ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ga extends Fe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xl extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rv extends xl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Va=new fe,Oc=new L,Bc=new L;class nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zc=new fe,Gs=new L,Wa=new L;class av extends nu{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),Wa.copy(n.position),Wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wa),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc)}}class Hc extends xl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new av}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ov extends nu{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lv extends xl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new ov}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cv extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class hv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Gc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);const iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uv=new al(-1,1,1,-1,0,1);class fv extends Re{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const dv=new fv;class _l{constructor(t){this._mesh=new se(dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class pv extends Rs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ir.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new _l(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Vc extends Rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class mv extends Rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class gv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pv(iu),this.copyPass.material.blending=$n,this.clock=new hv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vc!==void 0&&(a instanceof Vc?n=!0:a instanceof mv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vv extends Rs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const xv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bs extends Rs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,a,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new vn(r,a,{type:Un});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new vn(r,a,{type:Un});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=xv;this.highPassUniforms=ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=iu;this.copyUniforms=ir.clone(h.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new Je,this.fsQuad=new _l(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}bs.BlurDirectionX=new nt(1,0);bs.BlurDirectionY=new nt(0,1);const _v={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class yv extends Rs{constructor(){super();const t=_v;this.uniforms=ir.clone(t.uniforms),this.material=new sv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new _l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ui={"4k":{label:"4K",maxH:2160,shadow:4096,tex:2048,props:1,msaa:4,bloom:1},"1440p":{label:"1440p",maxH:1440,shadow:4096,tex:1024,props:1,msaa:4,bloom:1},"1080p":{label:"1080p",maxH:1080,shadow:2048,tex:1024,props:.85,msaa:4,bloom:1},laptop:{label:"Laptop",maxH:720,shadow:1024,tex:512,props:.5,msaa:0,bloom:1}},jr=["4k","1440p","1080p","laptop"],Vn={down:18,up:17,calmFrames:600,step:.05,min:.6,dropAfter:600},Wn={dist:48.5,eyeY:7,bottom:-.5};function yl(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Wc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const g=Wc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Wc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ze(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Mv(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let M=0,S=o.length;M<S;M++){const y=o[M],D=s.attributes[y];l[y]=new D.constructor(new D.array.constructor(D.count*D.itemSize),D.itemSize,D.normalized);const C=s.morphAttributes[y];C&&(c[y]||(c[y]=[]),C.forEach((E,R)=>{const _=new E.array.constructor(E.count*E.itemSize);c[y][R]=new E.constructor(_,E.itemSize,E.normalized)}))}const d=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=d*v;for(let M=0;M<r;M++){const S=n?n.getX(M):M;let y="";for(let D=0,C=o.length;D<C;D++){const E=o[D],R=s.getAttribute(E),_=R.itemSize;for(let x=0;x<_;x++)y+=`${~~(R[u[x]](S)*v+m)},`}if(y in e)h.push(e[y]);else{for(let D=0,C=o.length;D<C;D++){const E=o[D],R=s.getAttribute(E),_=s.morphAttributes[E],x=R.itemSize,T=l[E],U=c[E];for(let F=0;F<x;F++){const H=u[F],X=f[F];if(T[X](a,R[H](S)),_)for(let W=0,Z=_.length;W<Z;W++)U[W][X](a,_[W][H](S))}}e[y]=a,h.push(a),a++}}const p=s.clone();for(const M in s.attributes){const S=l[M];if(p.setAttribute(M,new S.constructor(S.array.slice(0,a*S.itemSize),S.itemSize,S.normalized)),M in c)for(let y=0;y<c[M].length;y++){const D=c[M][y];p.morphAttributes[M][y]=new D.constructor(D.array.slice(0,a*D.itemSize),D.itemSize,D.normalized)}}return p.setIndex(h),p}function su(s,t){const e=new Float32Array(t*t);let n=s>>>0;for(let i=0;i<e.length;i++)n=n*1664525+1013904223>>>0,e[i]=n/4294967296;return e}function Sv(s,t,e,n){const i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=(i%t+t)%t,u=(h+1)%t,f=(r%t+t)%t,d=(f+1)%t,g=s[f*t+h],v=s[f*t+u],m=s[d*t+h],p=s[d*t+u];return g+(v-g)*l+(m-g)*c+(g-v-m+p)*l*c}function cr(s){const t=[4,8,16,32,64,128].map((e,n)=>({n:e,L:su(s+n*977,e)}));return(e,n,i=0,r=5)=>{let a=0,o=.5,l=0;for(let c=i;c<Math.min(t.length,i+r);c++){const h=t[c];a+=o*Sv(h.L,h.n,e*h.n,n*h.n),l+=o,o*=.5}return a/l}}function bv(s,t){const e=su(s,t*2);return(n,i)=>{const r=n*t,a=i*t,o=Math.floor(r),l=Math.floor(a);let c=9,h=9;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const d=((o+f)%t+t)%t,g=((l+u)%t+t)%t,v=o+f+e[(g*t+d)*2%e.length],m=l+u+e[((g*t+d)*2+1)%e.length],p=Math.hypot(v-r,m-a);p<c?(h=c,c=p):p<h&&(h=p)}return[c,h-c]}}const wv={salt(s,t){return(e,n)=>{const[,i]=t(e,n),r=s(e,n,2,4),a=Math.min(1,i*9);return[.55*a+.45*r,.86+.14*a*(.7+.3*r),.75-.25*r*a]}},rock(s){return(t,e)=>{const n=s(t,e,0,6),i=.5+.5*Math.sin((e*22+n*5)*Math.PI),r=s(t*1,e*1,3,3);return[n*.6+i*.25+r*.15,.7+.3*i*n+.15*r,.92-.2*i]}},soil(s){return(t,e)=>{const n=s(t,e,1,5),i=s(t,e,4,2);return[n*.7+i*.3,.72+.4*n,.9-.15*i]}},snow(s){return(t,e)=>{const n=s(t,e,0,3),i=.5+.5*Math.sin((t*26+n*6)*Math.PI*2),r=s(t,e,4,2);return[n*.6+i*.15+r*.25,.93+.07*n,.5+.45*r*r]}},cave(s,t){return(e,n)=>{const i=s(e,n,1,5),[r]=t(e,n);return[i*.7+(1-r)*.3,.6+.5*i,.18+.6*i*i]}},metal(s){return(t,e)=>{const n=t*4%1,i=e*4%1,r=Math.min(n,1-n,i,1-i)<.012?0:1,a=s(t*1,e*.05,4,2),o=s(t,e,2,3),l=Math.hypot(n-.08,i-.08)<.018||Math.hypot(n-.92,i-.92)<.018?1:0;return[r*.7+l*.3+a*.05,.82+.18*o-(1-r)*.4,.3+.3*a+.25*o*o]}},felt(s){return(t,e)=>{const n=s(t,e,3,3),i=.5+.5*Math.sin(t*180)*Math.sin(e*180);return[n*.6+i*.4,.8+.2*n,.95]}},bark(s){return(t,e)=>{const n=s(t*1,e*.2,2,4),i=.5+.5*Math.sin((t*30+n*6)*Math.PI);return[i*.7+n*.3,.65+.4*i,.95]}}},Xa=new Map;function Ii(s,t=1024,e=1,n=2.2){const i=s+t+"_"+e;if(Xa.has(i))return Xa.get(i);const r=cr(e*7919+13),a=bv(e*31+5,9),o=wv[s](r,a),l=new Float32Array(t*t),c=new Uint8ClampedArray(t*t*4),h=new Uint8ClampedArray(t*t*4),u=new Uint8ClampedArray(t*t*4);for(let v=0;v<t;v++)for(let m=0;m<t;m++){const p=o(m/t,v/t),M=v*t+m;l[M]=p[0];const S=Math.min(255,p[1]*235);c[M*4]=c[M*4+1]=c[M*4+2]=S,c[M*4+3]=255;const y=p[2]*255;u[M*4]=255,u[M*4+1]=y,u[M*4+2]=0,u[M*4+3]=255}const f=n*t/512;for(let v=0;v<t;v++)for(let m=0;m<t;m++){const p=v*t+m,M=l[v*t+(m+t-1)%t],S=l[v*t+(m+1)%t],y=l[(v+t-1)%t*t+m],D=l[(v+1)%t*t+m];let C=(M-S)*f,E=(y-D)*f,R=1;const _=Math.hypot(C,E,R);h[p*4]=(C/_*.5+.5)*255,h[p*4+1]=(E/_*.5+.5)*255,h[p*4+2]=(R/_*.5+.5)*255,h[p*4+3]=255}const d=(v,m)=>{const p=new Yh(v,t,t,gn);return p.wrapS=p.wrapT=er,p.generateMipmaps=!0,p.minFilter=ui,p.magFilter=Tn,p.anisotropy=8,m&&(p.colorSpace=$e),p.needsUpdate=!0,p},g={map:d(c,!0),normalMap:d(h,!1),roughnessMap:d(u,!1)};return Xa.set(i,g),g}const wn=Math.PI,Ft=wn/2,Y={chalk:16119280,ember:15754300,pine:1852471,coral:16091762,gun:3817285,steel:9080982,dark:1447963,amber:16757306,harvest:14263572,rust:8010274,ice:13625087,wood:7031340};let os=null;function Ml(s=1024){if(os)return os;const t=Ii("metal",Math.min(1024,s),3,1.6),e=Ii("felt",512,5,1.2);os={metal:new Fe({vertexColors:!0,metalness:.85,roughness:.55,normalMap:t.normalMap,roughnessMap:t.roughnessMap,map:t.map}),paint:new Fe({vertexColors:!0,metalness:.2,roughness:.6,normalMap:t.normalMap,roughnessMap:t.roughnessMap,normalScale:new nt(.5,.5)}),plush:new Ga({vertexColors:!0,metalness:0,roughness:1,sheen:1,sheenRoughness:.55,sheenColor:new St(16773856),normalMap:e.normalMap,normalScale:new nt(1.4,1.4)}),glass:new Ga({vertexColors:!0,metalness:.1,roughness:.06,clearcoat:1,transparent:!0,opacity:.28,depthWrite:!1}),button:new Ga({vertexColors:!0,metalness:.2,roughness:.08,clearcoat:1}),glow:new Je({vertexColors:!0,toneMapped:!1})};for(const n in os)os[n].name=n;return os}class dn{constructor(){this.s={}}add(t,e,n,i=[0,0,0],r=[0,0,0],a=[1,1,1],o=1){e.index?e=e.toNonIndexed():e=e.clone();const l=new fe().compose(new L(...i),new Bi().setFromEuler(new xn(...r)),new L(...typeof a=="number"?[a,a,a]:a));e.applyMatrix4(l);const c=new St(n).multiplyScalar(o),h=e.attributes.position.count,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=c.r,u[f*3+1]=c.g,u[f*3+2]=c.b;e.setAttribute("color",new ze(u,3));for(const f of Object.keys(e.attributes))["position","normal","uv","color"].includes(f)||e.deleteAttribute(f);return(this.s[t]=this.s[t]||[]).push(e),this}mirrorZ(t,e,n,i,r=[0,0,0],a=[1,1,1],o=1){return this.add(t,e,n,i,r,a,o),this.add(t,e,n,[i[0],i[1],-i[2]],[-r[0],-r[1],r[2]],a,o)}build(t=!0){const e=new mn,n=Ml();for(const i in this.s){const r=new se(yl(this.s[i]),n[i]);r.castShadow=t&&i!=="glow"&&i!=="glass",r.receiveShadow=!1,r.userData.slot=i,e.add(r)}return e}}const ye=(s,t,e)=>new As(s,t,e),Bt=(s,t,e,n=16)=>new Ss(s,t,e,n),At=(s,t=16,e=12)=>new qn(s,t,e),Ce=(s,t,e=14)=>new pl(s,t,e),we=(s,t,e=8,n=20,i=wn*2)=>new vl(s,t,e,n,i),fi=(s,t=0)=>new aa(s,t),qo=(s,t=18)=>new fl(s.map(e=>new nt(e[0],e[1])),t);function ds(s,t){const e=new Jh;e.moveTo(s[0][0],s[0][1]);for(let i=1;i<s.length;i++)e.lineTo(s[i][0],s[i][1]);const n=new ml(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.4,bevelSize:t*.4,bevelSegments:1});return n.rotateX(Ft),n}function qa(s=0){const t=new dn,e=[Y.chalk,Y.pine,8003354][s],n=[Y.ember,Y.chalk,1118481][s],i=s===2?2763306:Y.pine;t.add("paint",qo([[0,-1.5],[.2,-1.42],[.31,-.7],[.36,.15],[.3,.8],[.14,1.32],[.02,1.56]]),e,[0,0,0],[0,0,-Ft],[1,1,.92]),t.add("paint",Ce(.14,.3),n,[1.43,0,0],[0,0,-Ft]),t.add("paint",we(.345,.035),n,[.02,0,0],[0,Ft,0],[.92,1,1]),t.add("paint",we(.32,.03),i,[-.55,0,0],[0,Ft,0],[.92,1,1]),t.add("glass",At(.36,18,12),10470620,[.5,.3,0],[0,0,0],[1.45,1.05,.8]);const r=s===2?4866104:15262940;t.add("plush",At(.2,12,10),r,[.5,.42,0]),t.mirrorZ("plush",At(.075,8,6),s===2?15921906:10133672,[.44,.6,.12]),t.add("plush",At(.09,8,6),16777215,[.66,.38,0]),t.add("button",At(.03,6,5),1708560,[.745,.4,0]),t.mirrorZ("button",At(.036,6,5),789520,[.62,.48,.13]),t.mirrorZ("paint",ds([[.35,0],[-.75,0],[-.95,1.45],[-.55,1.45]],.05),e,[0,-.06,.25],[0,0,0]),t.mirrorZ("paint",ye(.42,.065,.12),n,[-.72,-.05,1.72]),t.mirrorZ("paint",ds([[0,0],[-.5,0],[-.62,.6],[-.38,.6]],.04),i,[-.95,.12,.12],[.95,0,0]),t.mirrorZ("metal",Bt(.13,.15,.7,12),Y.steel,[-.15,-.12,.36],[0,0,-Ft]),t.add("metal",Bt(.24,.19,.34,14),Y.gun,[-1.55,0,0],[0,0,-Ft]),t.add("metal",we(.16,.025,6,14),Y.steel,[.1,-.52,0],[Ft,0,0]),t.add("metal",Bt(.02,.02,.22,6),Y.steel,[.1,-.4,0]),t.add("glow",At(.05,8,6),16724770,[-.72,-.02,1.8],[0,0,0],1,3),t.add("glow",At(.05,8,6),3407718,[-.72,-.02,-1.8],[0,0,0],1,3);const a=t.build(),o=new se(Ce(.17,1.3,12).rotateZ(Ft).translate(-2.3,0,0),new Je({color:new St(s===2?16733474:6737151).multiplyScalar(3),transparent:!0,opacity:.85,blending:ki,depthWrite:!1,toneMapped:!1}));a.add(o),a.userData.flame=o;const l=new se(At(1,12,8),new Je({color:new St(16777215).multiplyScalar(2.5),toneMapped:!1,depthTest:!1,transparent:!0}));return l.renderOrder=20,a.add(l),a.userData.core=l,a}const Ev={bear:[12156991,15323040],bunny:[15853266,16239044],fox:[14711340,16446438],pup:[13214571,7031340],cat:[9278620,15263976],leopard:[15262940,10133672],owl:[9071178,15786176],badger:[4866104,15921906]};function Tv(s="bear",t=Y.ember){const e=new dn,[n,i]=Ev[s];e.add("plush",At(.42,14,12),n,[0,.55,0],[0,0,0],[1,1.12,.9]),e.add("plush",At(.26,10,8),i,[.2,.52,0],[0,0,0],[.7,1,.8]),e.add("plush",At(.4,14,12),n,[.04,1.22,0]),e.add("plush",At(.19,10,8),i,[.33,1.12,0],[0,0,0],[.9,.75,1]),e.add("button",At(.055,8,6),1708560,[.5,1.15,0]),e.mirrorZ("button",At(.062,8,6),789520,[.33,1.33,.17]),e.mirrorZ("plush",At(.13,8,6),n,[.1,.72,.42],[0,0,0],[1,1.9,1]),e.mirrorZ("plush",At(.16,8,6),n,[.08,.12,.2],[0,0,0],[1.3,.8,1]);for(let r=0;r<5;r++)e.add("paint",ye(.02,.05,.016),3811866,[.375-Math.abs(r-2)*.012,.36+r*.085,0]);return(s==="bear"||s==="leopard"||s==="badger")&&e.mirrorZ("plush",At(.14,8,6),n,[0,1.56,.28],[0,0,0],[.6,1,1]),s==="bunny"&&(e.mirrorZ("plush",At(.1,8,6),n,[-.02,1.85,.16],[.15,0,0],[.7,3.4,1]),e.add("plush",At(.13,8,6),16777215,[-.4,.4,0])),(s==="fox"||s==="cat")&&(e.mirrorZ("plush",Ce(.15,.3,4),n,[0,1.66,.24],[0,0,0]),e.add("plush",At(.15,8,6),n,[-.5,.5,0],[0,0,.9],[1,2.6,1]),e.add("plush",At(.12,8,6),i,[-.72,.78,0])),s==="pup"&&(e.mirrorZ("plush",At(.13,8,6),i,[0,1.3,.4],[.5,0,0],[.7,1.9,.5]),e.add("plush",At(.16,8,6),i,[.1,1.45,-.2],[0,0,0],[1,.6,1]),e.add("plush",At(.07,6,5),n,[-.42,.6,0],[0,0,.6],[1,2.4,1])),s==="owl"&&(e.mirrorZ("plush",Ce(.1,.22,4),n,[0,1.62,.26]),e.mirrorZ("plush",At(.13,8,6),i,[.3,1.33,.17],[0,0,0],[.5,1,1])),s==="badger"&&e.add("plush",At(.2,8,6),i,[.2,1.42,0],[0,0,0],[1.6,.5,.45]),e.add("plush",we(.3,.07,6,14),t,[.02,.93,0],[Ft,0,0]),e.add("plush",ye(.1,.34,.06),t,[.26,.78,.16],[0,0,.2]),e.add("paint",Bt(.025,.025,1.7,6),Y.wood,[.2,.85,.52]),e.add("paint",we(.11,.025,6,10,wn),Y.wood,[.09,1.7,.52]),e.build()}function Av(){const s=new dn;s.add("plush",At(.34,10,8),16250094,[0,.42,0],[0,0,0],[1.25,1,1]);for(let t=0;t<6;t++)s.add("plush",At(.16,7,5),16777215,[Math.cos(t*1.05)*.3,.52+Math.sin(t*2.1)*.12,Math.sin(t*1.05)*.22]);s.add("plush",At(.15,8,6),3813936,[.45,.5,0],[0,0,0],[1.1,1,.9]);for(const[t,e]of[[.2,.14],[.2,-.14],[-.2,.14],[-.2,-.14]])s.add("plush",Bt(.045,.045,.26,6),3813936,[t,.12,e]);return yl(s.s.plush)}const ru={gleaner(s){s.add("metal",At(.7,16,12),Y.gun,[0,.15,0],[0,0,0],[1.05,.8,1]),s.add("paint",Bt(.72,.6,.18,18),Y.harvest,[0,.42,0]),s.add("metal",Bt(.25,.4,.3,12),Y.steel,[0,.68,0]),s.add("glow",At(.2,10,8),Y.amber,[.55,.12,0],[0,0,0],1,3);for(let t=0;t<4;t++){const e=t*Ft+.4,n=Math.cos(e)*.5,i=Math.sin(e)*.5;s.add("metal",Bt(.05,.04,.8,6),Y.steel,[n*1.2,-.6,i*1.2],[i*.5,0,-n*.5]),s.add("paint",Ce(.07,.3,5),Y.harvest,[n*.95,-1.08,i*.95],[wn+i*-.9,0,n*.9])}},skitter(s){s.add("metal",Ce(.3,1.5,6),Y.gun,[.1,0,0],[0,0,-Ft]),s.add("paint",ds([[.2,0],[-.6,0],[-.9,.75],[-.6,.75]],.04),Y.harvest,[0,0,.08]),s.add("paint",ds([[.2,0],[-.6,0],[-.9,.75],[-.6,.75]],.04),Y.harvest,[0,0,-.08],[wn,0,0]),s.add("paint",ds([[0,0],[-.5,0],[-.7,.5],[-.5,.5]],.04),Y.rust,[-.2,.05,0],[Ft,0,0]),s.add("glow",At(.12,8,6),Y.coral,[-.68,0,0],[0,0,0],1,3),s.add("glow",At(.07,8,6),Y.amber,[.55,.1,0],[0,0,0],1,3)},lobber(s){s.add("metal",Bt(.85,.6,.8,16),Y.gun,[0,-.1,0]),s.add("paint",we(.95,.09,8,22),Y.harvest,[0,.25,0],[Ft,0,0]),s.add("metal",Bt(.32,.38,1,12),Y.steel,[0,.6,0]),s.add("glow",Bt(.24,.24,.06,12),Y.coral,[0,1.11,0],[0,0,0],[1,1,1],3);for(let t=0;t<3;t++){const e=t*2.094;s.add("metal",Bt(.3,.3,.05,12),Y.steel,[Math.cos(e)*1.15,.3,Math.sin(e)*1.15])}s.add("glow",At(.14,8,6),Y.amber,[.7,-.2,0],[0,0,0],1,3)},shieldwing(s){s.add("metal",At(.55,14,10),Y.gun,[-.25,0,0],[0,0,0],[1.3,.9,.9]),s.add("paint",new Ss(1.25,1.25,2.3,20,1,!0,-.75,1.5),Y.steel,[-.55,0,0],[Ft,Ft,0]),s.add("glow",new Ss(1.29,1.29,2.36,20,1,!0,-.75,1.5),6740479,[-.55,0,0],[Ft,Ft,0],[1,1,1],.9),s.add("paint",ye(.5,.1,1.5),Y.harvest,[-.5,0,0]),s.add("glow",At(.13,8,6),Y.coral,[-.95,0,0],[0,0,0],1,3)},bramble(s){s.add("metal",fi(.85,1),Y.gun),s.add("paint",we(.9,.08,6,18),Y.harvest,[0,0,0],[Ft,0,0]);const t=new aa(1,0).attributes.position;for(let e=0;e<t.count;e+=3){const n=new L(t.getX(e),t.getY(e),t.getZ(e)).normalize(),i=new Bi().setFromUnitVectors(new L(0,1,0),n),r=new xn().setFromQuaternion(i);s.add("metal",Ce(.12,.55,5),Y.rust,[n.x*1.02,n.y*1.02,n.z*1.02],[r.x,r.y,r.z])}s.add("glow",At(.2,8,6),Y.amber,[.72,0,0],[0,0,0],1,3)},thresher(s){s.add("metal",Bt(.3,.3,.16,12),Y.gun,[0,0,0],[Ft,0,0]);for(let t=0;t<4;t++)s.add("paint",ye(.55,.14,.04),Y.harvest,[Math.cos(t*Ft)*.45,Math.sin(t*Ft)*.45,0],[0,0,t*Ft+.4]);s.add("glow",At(.13,8,6),Y.coral,[0,0,.1],[0,0,0],1,3)},lancer(s){s.add("metal",Ce(.22,2.2,8),Y.steel,[.6,0,0],[0,0,-Ft]),s.add("metal",Bt(.3,.36,.9,10),Y.gun,[-.85,0,0],[0,0,-Ft]);for(let t=0;t<3;t++)s.add("paint",ye(.7,.5,.04),Y.harvest,[-.95,0,0],[t*2.094,0,0]);s.add("glow",Bt(.2,.2,.08,10),Y.coral,[-1.33,0,0],[0,0,-Ft],[1,1,1],3),s.add("glow",At(.08,6,5),Y.amber,[1.72,0,0],[0,0,0],1,4)},kite(s){s.add("paint",ds([[.9,0],[0,.6],[-.9,0],[0,-.6]],.05),Y.harvest,[0,0,0],[Ft,0,0]),s.add("metal",ye(1.8,.06,.08),Y.gun),s.add("metal",ye(.06,1.2,.08),Y.gun),s.add("metal",At(.3,10,8),Y.gun,[0,0,.1]),s.add("glow",At(.2,10,8),16729190,[0,0,.3],[0,0,0],1,3.5)},burrower(s){s.add("metal",Ce(.75,1.5,12),Y.steel,[0,.55,0]);for(let t=0;t<4;t++)s.add("paint",we(.62-t*.15,.06,6,16),Y.harvest,[0,.05+t*.32,0],[Ft,0,.3]);s.add("metal",Bt(.85,.7,.7,14),Y.gun,[0,-.5,0]),s.add("glow",we(.82,.06,6,16),Y.coral,[0,-.2,0],[Ft,0,0],[1,1,1],2.5)},warden(s){s.add("metal",we(1.3,.22,10,28),Y.gun),s.add("paint",we(1.3,.25,6,28,1),Y.harvest),s.add("paint",we(1.3,.25,6,28,1),Y.harvest,[0,0,0],[0,0,wn]),s.add("metal",At(.6,14,10),Y.steel),s.add("glow",At(.34,12,8),Y.coral,[0,0,.42],[0,0,0],1,3);for(let t=0;t<6;t++){const e=t*wn/3;s.add("glow",At(.12,6,5),Y.amber,[Math.cos(e)*1.3,Math.sin(e)*1.3,.22],[0,0,0],1,3),s.add("metal",Bt(.04,.04,.75,5),Y.steel,[Math.cos(e)*.9,Math.sin(e)*.9,0],[0,0,e+Ft])}},mine(s){s.add("metal",fi(.4,1),Y.dark);for(let t=0;t<6;t++){const e=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][t],n=[[0,0,-Ft],[0,0,Ft],[0,0,0],[wn,0,0],[Ft,0,0],[-Ft,0,0]][t];s.add("metal",Ce(.07,.3,5),Y.rust,[e[0]*.5,e[1]*.5,e[2]*.5],n)}s.add("glow",At(.14,8,6),16724016,[0,0,.36],[0,0,0],1,4)},roller(s){s.add("paint",fi(1,1),11045178);for(let t=0;t<5;t++)s.add("metal",we(1.04,.05,5,22),Y.gun,[0,0,0],[t*.63,t*1.1,0]);for(let t=0;t<8;t++){const e=t*wn/4;s.add("metal",Ce(.1,.4,5),Y.rust,[Math.cos(e)*1.15,Math.sin(e)*1.15,0],[0,0,e-Ft])}},foreman(s){ru.gleaner(s);for(const t in s.s)for(const e of s.s[t])e.scale(1.9,1.9,1.9);s.add("paint",Bt(1,1.45,.5,18),Y.rust,[0,1.25,0]);for(let t=0;t<5;t++)s.add("metal",Bt(.03,.03,1.2,5),Y.steel,[Math.cos(t*1.256)*.7,2,Math.sin(t*1.256)*.7],[0,0,(t-2)*.12]);s.add("glow",we(1.25,.07,6,22),Y.coral,[0,.95,0],[Ft,0,0],[1,1,1],3)},saltgrinder(s){s.add("metal",ye(9,2.4,3.4),Y.gun,[0,1.9,0]),s.add("paint",ye(9.3,.5,3.6),Y.harvest,[0,2.9,0]),s.add("paint",ye(4,1.6,3),Y.rust,[-1.2,3.9,0]),s.mirrorZ("metal",ye(9.6,1.3,.8),Y.dark,[0,.65,1.6]);for(let t=0;t<7;t++)s.mirrorZ("metal",Bt(.62,.62,.9,12),Y.steel,[-4.2+t*1.4,.62,1.6],[Ft,0,0]);s.add("metal",Bt(1.5,1.5,.7,14),Y.steel,[0,4.75,0]),s.add("glow",Bt(1.2,1.2,.2,14),Y.coral,[0,5.15,0],[0,0,0],[1,1,1],3);for(let t=0;t<3;t++)s.add("metal",Bt(.22,.26,2.2,8),Y.dark,[-3.4+t*.7,4.6,-1],[0,0,.1]);s.add("glow",ye(.2,.5,2.2),Y.amber,[4.66,2.3,0],[0,0,0],[1,1,1],3)},grinderDrum(s){s.add("metal",Bt(1.9,1.9,3.6,18),Y.steel,[0,0,0],[Ft,0,0]);for(let t=0;t<12;t++)for(let e=0;e<4;e++){const n=t*wn/6+e*.26;s.add("paint",Ce(.22,.75,5),Y.harvest,[Math.cos(n)*2.2,Math.sin(n)*2.2,-1.35+e*.9],[0,0,n-Ft])}},auger(s){s.add("metal",Ce(2,4.2,14),Y.steel,[2.6,0,0],[0,0,-Ft]);for(let t=0;t<6;t++)s.add("paint",we(1.75-t*.28,.14,6,20),Y.harvest,[.9+t*.6,0,0],[.25,Ft,0]);s.add("metal",Bt(2.1,1.7,3.2,16),Y.gun,[-1,0,0],[0,0,-Ft]),s.add("paint",we(2.12,.2,8,22),Y.rust,[.4,0,0],[0,Ft,0]),s.add("metal",Bt(1.2,1.5,.9,12),Y.dark,[-3,0,0],[0,0,-Ft]),s.add("glow",Bt(1,1,.12,12),Y.coral,[-3.5,0,0],[0,0,-Ft],[1,1,1],3),s.add("glow",At(.5,12,8),Y.amber,[-.8,0,2],[0,0,0],1,3)},baler(s){s.add("metal",At(3.4,22,16),Y.gun,[0,0,0],[0,0,0],[1.15,.85,.8]),s.add("paint",we(3.2,.4,8,26),Y.harvest,[0,0,0],[Ft,0,0],[1.15,.8,1]),s.add("metal",Bt(1.5,1.2,.9,14),Y.steel,[0,2.7,0]),s.add("glow",At(1.15,14,10),Y.coral,[0,3.1,0],[0,0,0],[1,.7,1],2.5),s.mirrorZ("metal",ye(2.4,.5,.5),Y.steel,[3.4,-.9,1.4],[0,.3,-.5]),s.mirrorZ("metal",ye(2.4,.5,.5),Y.steel,[-3.4,-.9,1.4],[0,-.3,.5]),s.add("metal",At(1.8,14,10),Y.rust,[3.6,-.8,0],[0,0,0],[.9,.9,.6]),s.add("metal",At(1.8,14,10),Y.rust,[-3.6,-.8,0],[0,0,0],[.9,.9,.6]),s.add("glow",ye(3.2,.25,.3),Y.amber,[0,-.5,2.6],[0,0,0],[1,1,1],3)},whiteout(s){s.add("metal",At(3.2,20,14),Y.gun,[0,0,0],[0,0,0],[1.25,.7,.8]);for(let t=0;t<16;t++){const e=t*2.4,n=2.6+t%3*.3;s.add("paint",fi(.9+t%4*.22,0),Y.ice,[Math.cos(e)*n*1.2,.5+Math.sin(t*1.3)*1.2,Math.sin(e)*n*.5+.8],[t,t*2,t*3])}s.mirrorZ("metal",Bt(1.6,1.6,.35,18),Y.steel,[4.4,.8,0],[.1,0,0]),s.add("metal",Bt(1.6,1.6,.35,18),Y.steel,[-4.4,.8,0]),s.add("metal",ye(9,.4,.6),Y.dark,[0,.6,0]),s.add("metal",Bt(1.3,.9,1,14),Y.steel,[0,-2.2,0]),s.add("glow",At(1.2,14,10),Y.coral,[0,-2.7,0],[0,0,0],[1,.8,1],2.5),s.add("glow",ye(2.6,.2,.3),10475775,[0,.2,2.5],[0,0,0],[1,1,1],3)},loomCore(s){s.add("metal",At(2.6,22,16),Y.dark);for(let t=0;t<3;t++)s.add("paint",we(3,.16,8,30),Y.harvest,[0,0,0],[t*1.05,t*.7,0]);s.add("glow",At(1.5,16,12),Y.amber,[0,0,1.6],[0,0,0],[1,1,.6],2.8),s.add("glow",At(.7,12,8),16732208,[0,0,2.3],[0,0,0],1,3);for(let t=0;t<18;t++){const e=t*.35;s.add("paint",Bt(.55,.55,.3,6),t%3?5915936:Y.amber,[Math.cos(e)*2.2,Math.sin(e)*2.2,1.2+t%2*.3],[Ft,0,0])}},loomArm(s){s.add("metal",At(1.6,16,12),Y.gun,[0,0,0],[0,0,0],[1,1,.8]),s.add("paint",we(1.7,.18,8,22),Y.harvest),s.add("glow",At(.7,12,8),Y.coral,[0,0,1.1],[0,0,0],1,3);for(let t=0;t<6;t++)s.add("metal",Ce(.2,.9,5),Y.rust,[Math.cos(t*1.047)*1.9,Math.sin(t*1.047)*1.9,0],[0,0,t*1.047-Ft])}},Ya=new Map;function $a(s){if(!Ya.has(s)){const n=new dn;ru[s](n),Ya.set(s,n.build())}const t=Ya.get(s),e=new mn;for(const n of t.children){const i=new se(n.geometry,n.material);i.castShadow=n.castShadow,i.userData.slot=n.userData.slot,e.add(i)}return e}function Cv(){const s=new dn;s.add("paint",ye(1,1,1),Y.pine),s.add("paint",ye(1.06,.16,1.06),Y.chalk,[0,.25,0]),s.add("paint",ye(1.06,.16,1.06),Y.chalk,[0,-.25,0]),s.add("plush",new qn(1.3,14,8,0,wn*2,0,Ft),Y.ember,[0,1.5,0],[0,0,0],[1,.7,1]);for(let t=0;t<4;t++)s.add("paint",Bt(.012,.012,1.5,4),Y.chalk,[Math.cos(t*Ft+.78)*.85,1.05,Math.sin(t*Ft+.78)*.85],[Math.sin(t*Ft+.78)*.45,0,-Math.cos(t*Ft+.78)*.45]);return s.build()}function Rv(s){return new se(At(s,24,16),new Je({color:new St(6740479).multiplyScalar(1.2),transparent:!0,opacity:.28,blending:ki,depthWrite:!1,toneMapped:!1}))}const Ne=ht.worldW,gi=Math.PI,un=gi/2,He=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},Vs=Ne*.37;function Pv(s){const t=cr(4100+s*17),e=Ee[s].id,n=Ee[s].ground.base;return(i,r)=>{const a=Zo(s,i),o=(i/Ne%1+1)%1;if(r>3)return a-(r-3)*.32+(t(o,r/50,3,3)-.5)*.5;const l=-r-3;if(l<=0)return a;const c=Math.min(1,l/230),h=a+(n-a)*He(0,40,l);switch(e){case"salt":return h+(t(o,l/90,3,3)-.5)*.6*He(0,20,l)+He(.5,1,c)*(10+85*Math.pow(t(o,l/400,0,6),1.5));case"canyon":{const u=t(o,l/260,0,5),f=(Math.floor(u*7)+He(.75,1,u*7%1))/7;return h+He(.01,.16,c)*(f*(26+60*c)-4)+(t(o,l/40,3,3)-.5)*1.5*He(0,15,l)}case"valley":return h+He(0,.25,c)*15*(t(o,l/200,0,4)-.25)+He(.3,1,c)*95*Math.pow(t(o,l/520,0,5),1.3);case"snow":return h+He(.05,.75,c)*125*Math.pow(t(o,l/300,0,6),1.35)+(t(o,l/30,3,3)-.5)*2*He(0,10,l);default:return h+Math.pow(l/9,2)*1.2+(t(o,l/30,2,4)-.5)*3*He(0,6,l)}}}function Lv(s){const t=[30,21,14,9.5,6.5,4.5,3,1.5,0,-1.5,-3];let e=1.6,n=-3;for(;n>-s;)n-=e,e*=1.085,t.push(n);return t}function Dv(s,t,e){const n=Ee[s].id,i=sh[n],r=Lv(n==="hive"?26:270),a=360,o=r.length,l=new Float32Array((a+1)*o*3),c=new Float32Array((a+1)*o*2),h=new Float32Array((a+1)*o*3),u=new St(i.ground[0]),f=new St(i.ground[1]),d=new St(i.ground[2]),g=new St,v=cr(77+s);for(let E=0;E<o;E++)for(let R=0;R<=a;R++){const _=R*Ne/a,x=r[E],T=t(_,x),U=E*(a+1)+R;l[U*3]=_,l[U*3+1]=T,l[U*3+2]=x;const F=n==="valley"?9:4;c[U*2]=_/F,c[U*2+1]=x/F;const H=Math.abs(t(_+1.5,x)-t(_-1.5,x))/3+Math.abs(t(_,x-1.5)-t(_,x+1.5))/3,X=v(R/a,(x+300)/200,1,4);if(g.copy(u).lerp(f,He(.3,.75,X)),n==="canyon"){const W=.5+.5*Math.sin(T*.9+X*3);g.lerp(d,W*.6)}else n==="snow"?g.lerp(d,He(.55,1.1,H)):n==="valley"?(g.lerp(d,He(.6,1.2,H)),T>55&&g.lerp(new St(9279906),He(55,80,T))):n==="salt"?T>12&&g.lerp(new St(9076623),He(12,40,T)):g.lerp(d,He(.5,1,X)*.5);h[U*3]=g.r,h[U*3+1]=g.g,h[U*3+2]=g.b}const m=[];for(let E=0;E<o-1;E++)for(let R=0;R<a;R++){const _=E*(a+1)+R,x=_+1,T=_+a+1,U=T+1;m.push(_,x,T,x,U,T)}const p=new Re;p.setAttribute("position",new ze(l,3)),p.setAttribute("uv",new ze(c,2)),p.setAttribute("color",new ze(h,3)),p.setIndex(m),p.computeVertexNormals();const M=p.attributes.normal;for(let E=0;E<o;E++){const R=E*(a+1),_=R+a;for(const x of["X","Y","Z"]){const T=(M["get"+x](R)+M["get"+x](_))/2;M["set"+x](R,T),M["set"+x](_,T)}}const S={salt:"salt",canyon:"rock",valley:"soil",snow:"snow",hive:"cave"}[n],y=Ii(S,e,s+1,S==="snow"?1.2:2.4),D=new Fe({vertexColors:!0,map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,roughness:1,metalness:0,envMapIntensity:n==="hive"?2.5:1}),C=new se(p,D);return C.receiveShadow=!0,C.castShadow=n==="canyon"||n==="snow",C}function Pe(s,t,e,n,i,r,a={}){const o=new cl(t,e,n),l=new Te;let c=0;for(let h=0;h<n;h++){const u=i(h,r);if(!u)continue;l.position.set(u.x,u.y,u.z),l.rotation.set(u.rx||0,u.ry===void 0?r()*gi*2:u.ry,u.rz||0);const f=u.s||1;l.scale.set(u.sx||f,u.sy||f,u.sz||f),l.updateMatrix(),o.setMatrixAt(c,l.matrix),u.c&&o.setColorAt(c,u.c),c++}return o.count=c,o.castShadow=a.shadow!==!1,o.receiveShadow=!!a.receive,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.frustumCulled=!1,s.add(o),o}function Gr(s,t,e,n,i,r,a){const o=Math.floor(r()*1e9),l=[];for(let c=0;c<n;c++){const h=i(c,r);h&&h.ry===void 0&&(h.ry=r()*gi*2),l.push(h)}for(const c in t.s)Pe(s,yl(t.s[c]),e[c],n,h=>l[h],$o(o),a)}const Ws=(s,t)=>{let e=fi(s,2);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=Mv(e);const n=e.attributes.position,i=cr(t+3),r=new Float32Array(n.count*2);for(let a=0;a<n.count;a++){const o=n.getX(a)/s,l=n.getY(a)/s,c=n.getZ(a)/s,h=Math.atan2(c,o)/(gi*2)+.5,u=Math.acos(Math.max(-1,Math.min(1,l)))/gi,f=.7+.6*i(h,u,0,3);n.setXYZ(a,o*s*f,l*s*f*.82,c*s*f),r[a*2]=h*2,r[a*2+1]=u}return e.setAttribute("uv",new ze(r,2)),e.computeVertexNormals(),e.toNonIndexed()};function Uv(s,t){const e=Ee[s].id,n=sh[e],i=Pv(s),r=$o(900+s*31),a=new mn,o=Ml(),l=t.tex,c=t.props;a.add(Dv(s,i,l));const h=Ii("rock",Math.min(1024,l),9),u=Ii("bark",512,4),f=Ii("felt",512,5),d=(E,R=.95)=>new Fe({color:E,map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:R}),g=new Fe({color:9071176,map:u.map,normalMap:u.normalMap,roughness:.95}),v=new Fe({vertexColors:!0,normalMap:f.normalMap,roughness:1}),m=Object.assign({},o,{paint:v,plush:v}),p=(E,R,_=0)=>({x:E,y:i(E,R)+_,z:R}),M=()=>r()*Ne,S=[],y=[];for(let E=0;E<10;E++)y.push((E+.5)*Ne/10);if(e!=="hive"){const E=new dn,R={salt:15920352,canyon:15258288,valley:15788760,snow:14212324}[e];E.add("paint",Bt(2.2,2.2,1.7,18),R,[0,.85,0]),E.add("paint",Ce(2.5,1.3,18),R,[0,2.3,0]),E.add("paint",we(2.22,.09,6,24),Y.ember,[0,1.55,0],[un,0,0]),E.add("paint",we(2.22,.07,6,24),Y.pine,[0,.5,0],[un,0,0]),E.add("paint",ye(.9,1.3,.12),7031340,[0,.65,2.18]),E.add("paint",Bt(.3,.3,.3,8),3813936,[0,3,0]),Gr(a,E,m,y.length,x=>Object.assign(p(y[x]+4,-7.5),{ry:.3*Math.sin(x*3)}),r,{receive:!0});const _=Bt(.07,.09,1.2,6);Pe(a,_,g,Math.floor(260*c),x=>{const T=x*2.77%Ne;return Math.sin(T*.035)<-.2?null:Object.assign(p(T,-3.6),{s:1,sy:.8+r()*.3,rz:(r()-.5)*.15})},r)}if(e==="salt"){const E=Ii("salt",l,1),R=new Fe({color:16777215,map:E.map,normalMap:E.normalMap,roughness:.85});Pe(a,Ce(1.6,1.5,12),R,Math.floor(110*c),x=>{const T=x%5,U=(Math.floor(x/5)*37+T*3.4+20)%Ne;return Object.assign(p(U,-9-T*.6-Math.floor(x/5)%3*9,.6),{s:.7+r()*.6})},r,{receive:!0});const _=new Fe({color:9421526,roughness:.03,metalness:0,envMapIntensity:1.6});Pe(a,Bt(1,1,.04,28),_,16,x=>{const T=(x*47+13)%Ne,U=-14-r()*46;return{x:T,y:i(T,U)+.05,z:U,sx:6+r()*10,sz:3+r()*5,sy:1,ry:0}},r,{shadow:!1,receive:!0}),Pe(a,Ws(.5,3),d(7305810),Math.floor(160*c),()=>{const x=M(),T=r()<.25?1.5+r()*3:-4-r()*40;return Object.assign(p(x,T,.15),{s:.4+r()*.8})},r);for(let x=0;x<5;x++){const T=new se(Ws(.55-x*.08,20+x),d(12103842));T.position.copy(p(Vs,-2.6,.3+x*.5)),T.castShadow=!0,a.add(T)}}else if(e==="canyon"){const E=d(13134400),R=qo([[1,0],[.8,.25],[.95,.45],[.6,.62],[.85,.78],[1.2,.86],[1.1,1],[0,1]],10);Pe(a,R,E,Math.floor(90*c),()=>{const T=M(),U=-8-r()*r()*110;return Object.assign(p(T,U,-.5),{sx:1.5+r()*2.5,sz:1.5+r()*2.5,sy:6+r()*20})},r,{receive:!0}),Pe(a,Ws(1,5),E,Math.floor(260*c),()=>{const T=M(),U=r()<.2,F=U?1.5+r()*3.5:-4-r()*60;return Object.assign(p(T,F,.1),{s:U?.25+r()*.4:.5+r()*2.2})},r,{receive:!0});const _=new dn;_.add("paint",Bt(.12,.2,2.6,6),5916214,[0,1.3,0]),_.add("paint",Bt(.05,.1,1.5,5),5916214,[.4,2.3,0],[0,0,-.8]),_.add("paint",Bt(.04,.08,1.2,5),5916214,[-.35,2,.1],[.2,0,.9]),Gr(a,_,m,Math.floor(50*c),()=>Object.assign(p(M(),-4.5-r()*30),{s:.8+r()*.7}),r),Pe(a,fi(.35,0),new Fe({color:9210442,roughness:1}),Math.floor(200*c),()=>{const T=M(),U=r()<.3?1.5+r()*3:-4-r()*30;return Object.assign(p(T,U,.2),{s:.6+r()*1.2,sy:.5})},r);const x=new se(we(5,1.2,8,18,gi),E);x.position.copy(p(Vs,-3.2,-.6)),x.castShadow=!0,a.add(x);for(let T=0;T<8;T++){const U=new se(fi(.6,1),new Fe({color:10521178,roughness:1,wireframe:!0}));U.userData.anim={type:"tumble",x:r()*Ne,z:-2.5-r()*6,sp:2+r()*3},a.add(U)}}else if(e==="valley"){const E=new Re,R=[],_=[],x=[];for(let Q=0;Q<4;Q++){const lt=Q*.8,Nt=Math.cos(lt),Qt=Math.sin(lt),$=.07,et=.12;R.push(-$*Nt,0,-$*Qt,$*Nt,0,$*Qt,et*Qt,.55,et*Nt),_.push(.16,.3,.08,.16,.3,.08,.55,.78,.25);for(let wt=0;wt<3;wt++)x.push(0,1,0)}E.setAttribute("position",new ae(R,3)),E.setAttribute("color",new ae(_,3)),E.setAttribute("normal",new ae(x,3));const T=new Fe({vertexColors:!0,roughness:.8,side:on});T.userData.time={value:0},T.onBeforeCompile=Q=>{Q.uniforms.uTime=T.userData.time,Q.vertexShader=`uniform float uTime;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wp = instanceMatrix * vec4(position,1.0); float sw = sin(uTime*1.8 + wp.x*0.35 + wp.z*0.5) * 0.18 + sin(uTime*3.1 + wp.x*1.3)*0.05; transformed.x += sw * position.y * 1.6;`)},S.push({type:"time",u:T.userData.time}),Pe(a,E,T,Math.floor(14e3*c),()=>{const Q=M(),lt=r()<.3?.8+r()*5:-1-r()*r()*42;return Object.assign(p(Q,lt),{s:.7+r()*1.1,sy:.6+r()*1.4,c:new St().setHSL(.24+r()*.08,.5,.45+r()*.2)})},r,{shadow:!1,receive:!0});const U=new dn;U.add("paint",Bt(.25,.42,3.4,8),6047280,[0,1.7,0]);const F=[[0,4.4,0,2],[1.2,3.7,.4,1.5],[-1.1,3.9,-.3,1.6],[.2,3.5,-1,1.4],[-.3,5.3,.3,1.3]];for(const[Q,lt,Nt,Qt]of F)U.add("plush",Ws(Qt,Q*10+50),4160042,[Q,lt,Nt]);Gr(a,U,Object.assign({},m,{plush:new Fe({vertexColors:!0,roughness:.9})}),Math.floor(90*c),()=>{const Q=M(),lt=-6-r()*r()*90;return Object.assign(p(Q,lt,-.1),{s:.8+r()*.9})},r,{receive:!0}),Pe(a,ye(1.6,.8,.5),d(10131084),Math.floor(160*c),Q=>{const lt=(Q*1.55+Math.floor(Q/40)*90)%Ne;return Object.assign(p(lt,-4.4,.3),{ry:(r()-.5)*.2,sy:.8+r()*.5})},r,{receive:!0}),Pe(a,fi(.09,0),new Fe({roughness:.6}),Math.floor(500*c),()=>{const Q=M(),lt=r()<.4?1+r()*4:-1-r()*14;return Object.assign(p(Q,lt,.35),{c:new St([16773792,16091762,16777215,13213951][Math.floor(r()*4)])})},r,{shadow:!1});for(let Q=0;Q<6;Q++){const lt=new dn;for(let et=0;et<4;et++)lt.add("paint",Bt(.07,.1,7.2,5),7035464,[Math.cos(et*un+.78)*.7,3.5,Math.sin(et*un+.78)*.7],[Math.sin(et*un+.78)*.12,0,-Math.cos(et*un+.78)*.12]);const Nt=lt.build();Nt.children.forEach(et=>et.material=g),Nt.position.copy(p((Q+.3)*Ne/6,-9)),a.add(Nt);const Qt=new dn;for(let et=0;et<10;et++)Qt.add("metal",ye(.35,1.5,.03),12106944,[Math.cos(et*.628+un)*.95,Math.sin(et*.628+un)*.95,0],[.3,0,et*.628]);const $=Qt.build();$.position.copy(Nt.position).add(new L(0,7.2,.9)),$.userData.anim={type:"spin",sp:1.4+Q*.2},a.add($)}const H=new dn;H.add("paint",Bt(.4,.6,5,8),4864040,[0,2.5,0]),H.add("paint",Bt(.15,.25,3,6),4864040,[1.2,4.6,0],[0,0,-1.1]),H.add("metal",qo([[0,.5],[.2,.45],[.3,.1],[.42,0]],12),14263572,[2.3,4.3,0]);const X=H.build();X.position.copy(p(Vs,-2.8)),a.add(X);const W=document.createElement("canvas");W.width=W.height=128;const Z=W.getContext("2d");Z.strokeStyle="#ffb23a",Z.lineWidth=5,Z.beginPath(),Z.moveTo(0,0),Z.lineTo(128,128),Z.moveTo(128,0),Z.lineTo(0,128),Z.stroke(),Z.fillStyle="#fff",Z.beginPath(),Z.arc(64,64,7,0,7),Z.fill();const O=new Go(W);O.wrapS=O.wrapT=er,O.repeat.set(Ne/2.5,6);const st=new se(new pi(Ne,15).rotateX(un).translate(Ne/2,Ee[s].ceil+.9,-1),new Je({map:O,transparent:!0,opacity:.7,side:on,depthWrite:!1,toneMapped:!1,color:new St(1.6,1.3,.9)}));a.add(st)}else if(e==="snow"){const E=new dn;E.add("paint",Bt(.18,.3,2.2,7),4864040,[0,1.1,0]);for(let _=0;_<4;_++)E.add("plush",Ce(1.7-_*.36,1.9,9),2377006,[0,2.2+_*1.15,0]),E.add("plush",Ce(1.2-_*.26,.9,9),16054524,[0,2.95+_*1.15,0]);Gr(a,E,Object.assign({},m,{plush:new Fe({vertexColors:!0,roughness:.85})}),Math.floor(220*c),()=>{const _=M(),x=-5.5-r()*r()*110,T=i(_,x);return T>70?null:{x:_,y:T-.2,z:x,s:.7+r()*.9}},r,{receive:!0}),Pe(a,Ws(1,8),d(5988456,.8),Math.floor(180*c),()=>{const _=M(),x=r()<.2,T=x?1.5+r()*3:-4-r()*70;return Object.assign(p(_,T,.1),{s:x?.2+r()*.4:.5+r()*2.4})},r,{receive:!0});const R=[15754300,16119280,2784737,16763194,3055195];for(let _=0;_<7;_++){const x=Vs-30+_*10;for(const T of[0,9]){const U=new se(Bt(.06,.08,4.2,6),g);U.position.copy(p(x+T,-3.2,2.1)),U.castShadow=!0,a.add(U)}for(let T=0;T<8;T++){const U=new se(new pi(.5,.65).translate(0,-.33,0),new Fe({color:R[T%5],side:on,roughness:.9})),F=(T+.5)/8;U.position.set(x+F*9,i(x+F*9,-3.2)+4.1-Math.sin(F*gi)*.8,-3.2),U.userData.anim={type:"flag",ph:T+_},a.add(U)}}}else{const E=d(3815478,.3),R=Math.floor(Ne/2.6);Pe(a,Bt(1,1.4,1,10),E,Math.floor(70*c),()=>{const O=M(),st=-7-r()*12;return{x:O,y:i(O,st)+14,z:st,sx:1.4+r()*2.2,sz:1.4+r()*2.2,sy:30}},r,{receive:!0}),Pe(a,Ce(.7,4,7),E,Math.floor(260*c),()=>{const O=M(),st=3-r()*20;return{x:O,y:Ee[s].ceil+3.2+r()*1.5,z:st,rx:gi,s:.5+r()*1.4,sy:.6+r()*1.8}},r,{shadow:!1}),Pe(a,Ce(.7,3,7),E,Math.floor(160*c),()=>{const O=M(),st=r()<.25,Q=st?2+r()*3:-4-r()*14;return Object.assign(p(O,Q,.6),{s:st?.3+r()*.4:.5+r()*1.3,ry:0})},r,{receive:!0});const _=Bt(1.35,1.35,1.2,6).rotateX(un),x=new Fe({color:4865058,roughness:.35,metalness:.6}),T=new Je({color:new St(16757306).multiplyScalar(2.2),toneMapped:!1}),U=(O,st)=>{const Q=O%R,lt=Math.floor(O/R);return(Q*7+lt*13)%11===0!==st?null:Math.abs(Q*2.6-Vs)<3&&lt===4?st?null:{x:Q*2.6,y:2+lt*2.3,z:-21.5,ry:0,s:2.2}:{x:Q*2.6+lt%2*1.3,y:2+lt*2.3,z:-22+(Q*3+lt)%5*.3,ry:0,rz:un/3*0}};Pe(a,_,x,R*11,O=>U(O,!1),r,{shadow:!1}),Pe(a,_,T,R*11,O=>U(O,!0),r,{shadow:!1});const F=At(.35,10,8);Pe(a,F,T,24,O=>({x:O*30+15,y:Ee[s].ceil-2.5-O%3,z:-4,ry:0}),r,{shadow:!1}),Pe(a,Bt(.03,.03,8,4),x,24,O=>({x:O*30+15,y:Ee[s].ceil+1.5-O%3,z:-4,ry:0}),r,{shadow:!1});const H=new pi(Ne,40,180,12).rotateX(un),X=H.attributes.position,W=cr(555);for(let O=0;O<X.count;O++){const st=X.getX(O)+Ne/2,Q=X.getZ(O)-6;X.setXYZ(O,st,Ee[s].ceil+3.4+(W(st/Ne,(Q+40)/80,2,4)-.5)*4-Math.pow(Math.max(0,-Q-6)/9,2)*1.5,Q)}H.computeVertexNormals();const Z=new se(H,E);a.add(Z)}const D=e==="hive"?[]:y,C=new cl(Av(),o.plush,D.length*3);return C.castShadow=!0,C.frustumCulled=!1,C.userData.anim={type:"sheep",homes:D,hf:i},a.add(C),{group:a,hf:i,anim:S,look:n}}const au=()=>{const s=new cv;return s.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s};class Xc{constructor(t,e){this.max=t,this.n=0,this.additive=e,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.d=new Float32Array(t*4),this.c=new Float32Array(t*4),this.life=new Float32Array(t),this.life0=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.a0=new Float32Array(t),this.spin=new Float32Array(t);const n=au();this.aP=new mi(this.p,3),this.aD=new mi(this.d,4),this.aC=new mi(this.c,4);for(const r of[this.aP,this.aD,this.aC])r.setUsage(Ch);n.setAttribute("iPos",this.aP),n.setAttribute("iData",this.aD),n.setAttribute("iCol",this.aC);const i=new Be({transparent:!0,depthWrite:!1,blending:e?ki:Ni,vertexShader:`attribute vec3 iPos; attribute vec4 iData; attribute vec4 iCol; varying vec2 vUv; varying vec4 vCol; varying float vSeed;
        void main(){ vUv = position.xy; vCol = iCol; vSeed = iData.z; float c = cos(iData.y), s = sin(iData.y); vec2 q = vec2(position.x*c - position.y*s, position.x*s + position.y*c) * iData.x;
        vec4 mv = viewMatrix * vec4(iPos, 1.0); mv.xy += q; gl_Position = projectionMatrix * mv; }`,fragmentShader:e?"varying vec2 vUv; varying vec4 vCol; void main(){ float d = length(vUv); float a = smoothstep(1.0, 0.0, d); a = a*a; gl_FragColor = vec4(vCol.rgb * a * vCol.a, a * vCol.a); }":"varying vec2 vUv; varying vec4 vCol; varying float vSeed; void main(){ float d = length(vUv); float n = 0.75 + 0.25 * sin(vUv.x*5.0 + vSeed*40.0) * sin(vUv.y*6.0 - vSeed*23.0); float a = smoothstep(1.0, 0.25, d) * n; float shade = 0.75 + 0.25 * vUv.y; gl_FragColor = vec4(vCol.rgb * shade, a * vCol.a); }"});this.mesh=new se(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?12:10,n.instanceCount=0}spawn(t,e,n,i,r,a,o,l,c,h,u,f,d=1,g=0,v=0,m=0){let p=this.n;p>=this.max?p=Math.floor(Math.random()*this.max):this.n++,this.p[p*3]=t,this.p[p*3+1]=e,this.p[p*3+2]=n,this.v[p*3]=i,this.v[p*3+1]=r,this.v[p*3+2]=a,this.life[p]=this.life0[p]=o,this.s0[p]=l,this.s1[p]=c,this.c[p*4]=h,this.c[p*4+1]=u,this.c[p*4+2]=f,this.a0[p]=d,this.grav[p]=g,this.drag[p]=v,this.spin[p]=m,this.d[p*4+1]=Math.random()*6.28,this.d[p*4+2]=Math.random()}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){const r=--this.n;if(e!==r){for(let a=0;a<3;a++)this.p[e*3+a]=this.p[r*3+a],this.v[e*3+a]=this.v[r*3+a];for(let a=0;a<4;a++)this.d[e*4+a]=this.d[r*4+a],this.c[e*4+a]=this.c[r*4+a];for(const a of[this.life,this.life0,this.s0,this.s1,this.grav,this.drag,this.a0,this.spin])a[e]=a[r]}continue}const n=1-this.life[e]/this.life0[e],i=1-Math.min(1,this.drag[e]*t);this.v[e*3]*=i,this.v[e*3+1]=this.v[e*3+1]*i-this.grav[e]*t,this.v[e*3+2]*=i,this.p[e*3]+=this.v[e*3]*t,this.p[e*3+1]+=this.v[e*3+1]*t,this.p[e*3+2]+=this.v[e*3+2]*t,this.d[e*4]=this.s0[e]+(this.s1[e]-this.s0[e])*n,this.d[e*4+1]+=this.spin[e]*t,this.c[e*4+3]=this.a0[e]*(this.additive?1-n:Math.min(1,n*8)*(1-n)*(1-n)*1.6),e++}this.mesh.geometry.instanceCount=this.n,this.aP.needsUpdate=this.aD.needsUpdate=this.aC.needsUpdate=!0}}class Iv{constructor(t){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.d=new Float32Array(t*4),this.c=new Float32Array(t*4);const e=au();this.aP=new mi(this.p,3),this.aD=new mi(this.d,4),this.aC=new mi(this.c,4);for(const i of[this.aP,this.aD,this.aC])i.setUsage(Ch);e.setAttribute("iPos",this.aP),e.setAttribute("iData",this.aD),e.setAttribute("iCol",this.aC),this.time={value:0};const n=new Be({uniforms:{uTime:this.time},transparent:!0,depthWrite:!1,depthTest:!1,blending:lh,blendSrc:ch,blendDst:Kr,blendEquation:ci,vertexShader:`attribute vec3 iPos; attribute vec4 iData; attribute vec4 iCol; varying vec2 vUv; varying vec4 vCol; varying float vKind; varying float vAsp;
        void main(){ vUv = position.xy; vCol = iCol; vKind = iData.w; vAsp = iData.x / max(0.001, iData.y); float c = cos(iData.z), s = sin(iData.z); vec2 q = vec2(position.x * iData.x, position.y * iData.y); q = vec2(q.x*c - q.y*s, q.x*s + q.y*c);
        gl_Position = projectionMatrix * viewMatrix * vec4(iPos.xy + q, iPos.z, 1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vUv; varying vec4 vCol; varying float vKind; varying float vAsp;
        void main(){ vec2 p = vUv; float r = length(p); vec3 e = vec3(0.0); float dark = 0.0; vec3 col = vCol.rgb; float I = vCol.a;
          if (vKind < 0.5) { e = col * smoothstep(0.66, 0.34, r) * 1.9 + vec3(1.0) * smoothstep(0.34, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.8, r) * 0.85; }
          else if (vKind < 1.5) { vec2 q = vec2(max(0.0, abs(p.x) - (1.0 - 1.0 / vAsp)) * vAsp, p.y); float d = length(q); e = col * smoothstep(0.7, 0.3, d) * 1.9 + vec3(1.0) * smoothstep(0.32, 0.0, d) * 1.1; dark = smoothstep(1.0, 0.75, d) * 0.85; }
          else if (vKind < 2.5) { float ring = smoothstep(0.2, 0.06, abs(r - 0.62)); e = col * ring * 2.0 + vec3(1.0) * smoothstep(0.25, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.85, r) * 0.8; }
          else if (vKind < 3.5) { float ring = smoothstep(0.1, 0.03, abs(r - 0.8)); e = col * (smoothstep(0.6, 0.3, r) * 1.8 + ring * 2.5) + vec3(1.0) * smoothstep(0.3, 0.0, r) * 1.1; dark = smoothstep(1.0, 0.9, r) * 0.85; }
          else if (vKind < 4.5) { float taper = 1.0 - smoothstep(-1.0, 1.0, -p.x) * 0.7; float d = abs(p.y) / max(0.05, taper); float a = smoothstep(1.0, 0.2, d) * smoothstep(1.0, 0.7, abs(p.x)); e = (col * 1.8 + vec3(1.0) * smoothstep(0.5, 0.0, d) * 2.0) * a; dark = a * 0.35; }
          else if (vKind < 5.5) { float d = abs(p.y); float fl = 0.85 + 0.15 * sin(uTime * 60.0 + p.x * 30.0); e = (col * smoothstep(1.0, 0.25, d) * 2.2 + vec3(1.0) * smoothstep(0.35, 0.0, d) * 4.0) * fl * smoothstep(1.0, 0.97, abs(p.x)); dark = smoothstep(1.0, 0.6, d) * 0.6; }
          else if (vKind < 6.5) { float dash = step(0.5, fract(p.x * vAsp * 0.08 - uTime * 2.0)); float a = smoothstep(1.0, 0.3, abs(p.y)) * dash; e = col * a * 1.6; dark = a * 0.25; }
          else if (vKind < 7.5) { float a = smoothstep(0.08, 0.0, abs(r - 0.9)) ; e = col * a * 2.5; dark = 0.0; }
          else if (vKind < 8.5) { float a = smoothstep(1.0, 0.6, abs(p.x)) * (0.25 + 0.25 * sin(uTime * 22.0)) * (0.4 + 0.6 * (1.0 - (p.y * 0.5 + 0.5))); e = col * a * 1.5; dark = a * 0.2; }
          else { float a = smoothstep(1.0, 0.0, r); e = col * a * a * 2.0; }
          gl_FragColor = vec4(e * I, dark * min(1.0, I)); }`});this.mesh=new se(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15}begin(){this.n=0}add(t,e,n,i,r,a,o,l,c,h,u=1){if(this.n>=this.max)return;const f=this.n++;this.p[f*3]=t,this.p[f*3+1]=e,this.p[f*3+2]=n,this.d[f*4]=i,this.d[f*4+1]=r,this.d[f*4+2]=a,this.d[f*4+3]=o,this.c[f*4]=l,this.c[f*4+1]=c,this.c[f*4+2]=h,this.c[f*4+3]=u}end(t){this.time.value=t,this.mesh.geometry.instanceCount=this.n,this.aP.needsUpdate=this.aD.needsUpdate=this.aC.needsUpdate=!0}}class Nv{constructor(t,e){this.max=t,this.items=[],this.free=[],this.mesh=new cl(new gl(.5,0),e,t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.o=new Te,this.col=new St;for(let n=0;n<t;n++)this.o.scale.setScalar(0),this.o.updateMatrix(),this.mesh.setMatrixAt(n,this.o.matrix),this.mesh.setColorAt(n,this.col.set(16777215)),this.free.push(n)}spawn(t,e,n,i,r,a,o,l,c=2.5){const h=this.free.pop();h!==void 0&&(this.items.push({i:h,x:t,y:e,z:n,vx:i,vy:r,vz:a,s:o,life:c,rx:Math.random()*6,ry:Math.random()*6,wx:(Math.random()-.5)*14,wy:(Math.random()-.5)*14}),this.mesh.setColorAt(h,this.col.set(l)),this.mesh.instanceColor.needsUpdate=!0)}update(t,e){const n=this.o;for(const i of this.items){i.life-=t,i.vy-=16*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.rx+=i.wx*t,i.ry+=i.wy*t;const r=e(i.x,i.z)+i.s*.2;i.y<r&&(i.y=r,i.vy=-i.vy*.35,i.vx*=.6,i.vz*=.6,i.wx*=.5,i.wy*=.5),n.position.set(i.x,i.y,i.z),n.rotation.set(i.rx,i.ry,0),n.scale.setScalar(i.life>0?i.s*Math.min(1,i.life*2):0),n.updateMatrix(),this.mesh.setMatrixAt(i.i,n.matrix),i.life<=0&&this.free.push(i.i)}this.items=this.items.filter(i=>i.life>0),this.mesh.instanceMatrix.needsUpdate=!0}}const ls=ht.worldW,sn=Math.PI,Xs=sn*2,It=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),_t=()=>Math.random()-.5,kv={orb:0,dart:1,arc:2,big:3},Fv={orb:[1,.36,.26],dart:[1,.3,.38],arc:[1,.66,.16],big:[1,.25,.6]},qc={bolt:[.5,.88,1],wide:[.6,1,.7],strong:[1,.9,.5],homing:[.85,.7,1]},Za={power:16765514,wide:7140746,strong:16754234,homing:13213951,bolt:8378623,burst:16777215},Yc={power:"P",wide:"W",strong:"S",homing:"H",bolt:"B",burst:"✦"};class Ov{constructor(t,e){this.opts=e,this.canvas=t;const n=this.renderer=new Sg({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1});n.outputColorSpace=$e,n.toneMapping=Ko,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=oh,this.scene=new Cc,this.camera=new an(40,1,1,3e3),this.camU=0,this.shake=0,this.flash=0,this.flashCool=0,this.time=0,this.scale=1,this.avg=16.7,this.calm=0,this.lowT=0,this.hemi=new rv(16777215,4473924,.5),this.scene.add(this.hemi),this.sun=new lv(16777215,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.sun,this.sun.target),this.lamps=[0,1,2].map(()=>{const i=new Hc(16752704,0,45,1.6);return this.scene.add(i),i}),this.pLight=new Hc(12574975,0,22,1.5),this.scene.add(this.pLight),this.fog=new ll(16777215,60,1e3),this.scene.fog=this.fog,this.sky=this.makeSky(),this.scene.add(this.sky),this.pmrem=new zo(n),this.smoke=new Xc(2600,!1),this.sparks=new Xc(2600,!0),this.marks=new Iv(1600),this.debris=new Nv(320,new Fe({roughness:.7,metalness:.4})),this.scene.add(this.smoke.mesh,this.sparks.mesh,this.marks.mesh,this.debris.mesh),this.pool={players:new Map,enemies:new Map,shepherds:new Map,crates:new Map},this.bossView=null,this.allyMesh=null,this.sched=[],this.crateSprites={};for(const i in Yc){const r=document.createElement("canvas");r.width=r.height=128;const a=r.getContext("2d");a.fillStyle="rgba(10,20,16,0.85)",a.beginPath(),a.arc(64,64,58,0,7),a.fill(),a.lineWidth=8,a.strokeStyle="#"+Za[i].toString(16).padStart(6,"0"),a.stroke(),a.fillStyle=a.strokeStyle,a.font="bold 84px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(Yc[i],64,70);const o=new Go(r);o.colorSpace=$e,this.crateSprites[i]=new Xh({map:o,depthTest:!1,toneMapped:!1})}this.setQuality(e.quality||"auto"),this.resize()}makeSky(){const t=new Be({side:Ze,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new St},uHor:{value:new St},uSun:{value:new L(0,1,0)},uSunCol:{value:new St},uCloud:{value:.5},uTime:{value:0},uDim:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uTop, uHor, uSun, uSunCol; uniform float uCloud, uTime, uDim; varying vec3 vDir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main(){ vec3 d = normalize(vDir); float h = max(0.0, d.y); vec3 c = mix(uHor, uTop, pow(h, 0.5));
          float s = max(0.0, dot(d, uSun)); c += uSunCol * (pow(s, 700.0) * 30.0 + pow(s, 30.0) * 0.3 + pow(s, 4.0) * 0.1) * uDim;
          vec2 q = d.xz / (d.y + 0.22) * 1.1 + vec2(uTime * 0.006, 0.0); float n = fbm(q * 1.6); float cl = smoothstep(1.0 - uCloud, 1.25 - uCloud, n) * smoothstep(0.0, 0.12, d.y);
          vec3 cc = mix(uHor, vec3(1.0), 0.55) * (0.35 + 0.75 * uDim) + uSunCol * pow(s, 5.0) * 0.5 * uDim; c = mix(c, cc, cl * 0.8);
          gl_FragColor = vec4(c, 1.0); }`}),e=new se(new qn(2e3,32,16),t);return e.frustumCulled=!1,e.renderOrder=-10,e}setQuality(t){this.auto=t==="auto";const e=Math.max(window.innerHeight*(window.devicePixelRatio||1),720);this.qName=this.auto?e>=2e3?"4k":e>=1300?"1440p":"1080p":t,this.q=Ui[this.qName]||Ui["1080p"],this.applyQuality()}applyQuality(){const t=this.q;this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.scale=1,this.resize()}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(200,window.innerHeight),n=window.devicePixelRatio||1,i=this.q||Ui["1080p"];this.pr=Math.min(n,i.maxH/e)*this.scale,this.renderer.setPixelRatio(this.pr),this.renderer.setSize(t,e,!1),this.aspect=t/e,this.viewW=ht.viewH*this.aspect,this.w=t,this.h=e;const r=1,a=r/Wn.dist,o=(Wn.bottom+ht.viewH-Wn.eyeY)*a,l=(Wn.bottom-Wn.eyeY)*a,c=this.viewW/2*a;this.camera.projectionMatrix.makePerspective(-c,c,o,l,r,3e3),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();const h=Math.round(t*this.pr),u=Math.round(e*this.pr);if(!this.composer||this.msaa!==i.msaa){this.msaa=i.msaa;const f=new vn(h,u,{type:Un,samples:i.msaa});this.composer=new gv(this.renderer,f),this.composer.addPass(new vv(this.scene,this.camera)),this.bloom=new bs(new nt(h,u),.32,.7,1),this.composer.addPass(this.bloom),this.composer.addPass(new yv)}this.composer.setPixelRatio(this.pr),this.composer.setSize(t,e)}tune(t){if(!this.opts.dynamic)return;this.avg+=(t-this.avg)*.05;let e=this.scale;if(this.avg>Vn.down?(e-=Vn.step,this.calm=0):this.avg<Vn.up&&++this.calm>Vn.calmFrames&&(e+=Vn.step),e=Math.min(1,Math.max(Vn.min,e)),e<=Vn.min&&this.avg>Vn.down){if(++this.lowT>Vn.dropAfter&&this.auto){const n=jr.indexOf(this.qName);if(n<jr.length-1){this.qName=jr[n+1],this.q=Ui[this.qName],this.lowT=0,this.avg=16.7,this.applyQuality();return}}}else this.lowT=0;e!==this.scale&&(this.scale=e,this.calm=0,this.avg=16.7,this.resize())}loadZone(t,e="day"){if(this.zoneKey===t+e+this.qName)return;this.zoneKey=t+e+this.qName,this.zi=t;for(const v of[this.gA,this.gB])v&&this.scene.remove(v);this.gA&&this.gA.traverse(v=>{v.geometry&&v.geometry.dispose()}),Ml(this.q.tex);const n=Uv(t,this.q),i=n.look,r=vu[e],a=Ee[t].id;if(this.hf=n.hf,this.look=i,this.variant=r,this.zid=a,!i.cave){const v=document.createElement("canvas");v.width=64,v.height=256;const m=v.getContext("2d"),p=m.createLinearGradient(0,0,64,0);p.addColorStop(0,"rgba(255,255,255,0)"),p.addColorStop(.5,"rgba(255,255,255,1)"),p.addColorStop(1,"rgba(255,255,255,0)"),m.fillStyle=p,m.fillRect(0,0,64,256);const M=m.createLinearGradient(0,0,0,256);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.3,"rgba(0,0,0,1)"),M.addColorStop(1,"rgba(0,0,0,0)"),m.globalCompositeOperation="destination-in",m.fillStyle=M,m.fillRect(0,0,64,256);const S=new Go(v),y=new Je({map:S,transparent:!0,opacity:a==="valley"?.16:.09,blending:ki,depthWrite:!1,color:i.sunCol,fog:!1,side:on}),D=a==="salt"?0:26;for(let C=0;C<D;C++){const E=new se(new pi(5+C%4*3,70),y);E.position.set(C*ls/D+C%3*5,30,-14-C%5*7),E.rotation.z=-Math.atan2(i.sun[0],i.sun[1])*.8,E.userData.anim={type:"ray",ph:C},n.group.add(E)}}this.gA=n.group,this.gB=n.group.clone();const o=[],l=[];this.gA.traverse(v=>o.push(v)),this.gB.traverse(v=>l.push(v)),this.anims=n.anim.slice(),o.forEach((v,m)=>{v.userData.anim&&(l[m].userData.anim=v.userData.anim,this.anims.push({type:v.userData.anim.type,o:v,d:v.userData.anim,off:0},{type:v.userData.anim.type,o:l[m],d:v.userData.anim,off:1}))}),this.scene.add(this.gA,this.gB);const c=new St(r.sunCol||i.sunCol),h=new L(...i.sun).normalize();this.sunDir=h,this.sun.color.copy(c),this.sun.intensity=i.sunI*r.sunMul;const u=this.sky.material.uniforms;u.uTop.value.set(i.sky[0]).multiplyScalar(r.skyMul),u.uHor.value.set(i.sky[1]).multiplyScalar(r.skyMul),u.uSun.value.copy(h),u.uSunCol.value.copy(c),u.uDim.value=r.sunMul,u.uCloud.value=i.cave?-1:r.rain?.95:a==="salt"?.4:a==="snow"?.62:.52,this.fog.color.set(i.fog).multiplyScalar(r.skyMul),this.fog.near=i.cave?50:70,this.fog.far=i.fogFar/r.fogMul,i.cave&&(this.fog.far=i.fogFar),this.hemi.color.set(i.sky[0]).multiplyScalar(r.skyMul),this.hemi.groundColor.set(i.ground[1]).multiplyScalar(r.skyMul),this.hemi.intensity=i.cave?.2:.3;const f=new Cc,d=new se(new qn(100,24,12),this.sky.material);f.add(d);const g=new se(new dl(100,16).rotateX(-sn/2),new Je({color:new St(i.ground[0]).multiplyScalar(.6*r.skyMul*(.3+.7*r.sunMul))}));if(g.position.y=-2,f.add(g),i.cave)for(let v=0;v<6;v++){const m=new se(new qn(6,8,6),new Je({color:new St(16752704).multiplyScalar(6)}));m.position.set(Math.cos(v)*60,30+v%2*20,Math.sin(v*2.2)*60),f.add(m)}this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(f,0,1,500),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=i.env*Math.max(.25,r.skyMul),d.geometry.dispose(),g.geometry.dispose(),this.pLight.intensity=i.cave?60:e==="night"?80:0,this.debris.mesh.material.color.set(i.ground[1]),this.renderer.shadowMap.needsUpdate=!0}ex(t){return this.camU+kt(t,ee(this.camU))}toScreen(t,e){return[(this.ex(t)-this.camX)/this.viewW+.5,1-(e-Wn.bottom)/ht.viewH]}toWorld(t,e){return[ee(this.camX+(t-.5)*this.viewW),Wn.bottom+(1-e)*ht.viewH]}sync(t,e,n){this.time+=e;const i=this.time;t.zi;const r=t.players.filter(d=>!d.out);let a=this.camU;if(r.length===1){const d=r[0];a=this.ex(d.x)+d.face*ht.camLead*Math.min(this.viewW,54)}else if(r.length>1){const d=this.ex(r[0].x),g=this.ex(r[1].x);a=(d+g)/2}if(this.camU+=(a-this.camU)*(1-Math.exp(-e*3.2)),r.length===1){const d=this.ex(r[0].x),g=this.viewW*.42;d-this.camU>g&&(this.camU=d-g),this.camU-d>g&&(this.camU=d+g)}this.shake=Math.max(0,this.shake-e*2.2);const o=this.opts.shake?this.shake*this.shake:0;this.camX=this.camU+Math.sin(i*91)*o*.5;const l=Wn.eyeY+Math.cos(i*77)*o*.5;this.camera.position.set(this.camX,l,Wn.dist),this.camera.rotation.set(0,0,0),this.camera.updateMatrixWorld(),this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert(),this.sky.position.copy(this.camera.position),this.sky.material.uniforms.uTime.value=i;const c=Math.floor(this.camU/ls)*ls;this.gA&&(this.gA.position.x=c,this.gB.position.x=c+(this.camU-c>ls/2?ls:-ls));const h=Math.round(this.camU/2)*2;this.sun.target.position.set(h,6,-8),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,160);const u=this.sun.shadow.camera,f=this.viewW/2+16;if(u.right!==f&&(u.left=-f,u.right=f,u.top=46,u.bottom=-34,u.near=10,u.far=420,u.updateProjectionMatrix()),this.look.cave)for(let d=0;d<3;d++){const g=(Math.floor(this.camU/30)+d-1)*30+15;this.lamps[d].position.set(g,t.ceil-3.5,-3),this.lamps[d].intensity=260+40*Math.sin(i*3+g)}else for(const d of this.lamps)d.intensity=0;r[0]&&this.pLight.position.set(this.ex(r[0].x),r[0].y+1,4),this.marks.begin(),this.syncPlayers(t,e,i),this.syncEnemies(t,e,i),this.syncBoss(t,e,i),this.syncShepherds(t,e,i),this.syncCrates(t,e,i),this.syncShots(t,i);for(const d of n)this.onEvent(d,t);this.runSched(e),this.ambient(t,e,i),this.animate(e,i),this.smoke.update(e),this.sparks.update(e),this.debris.update(e,(d,g)=>this.hf?this.hf(ee(d),Math.max(-200,Math.min(12,g))):0),this.marks.end(i),this.flash>0&&(this.flash=Math.max(0,this.flash-e*3)),this.flashCool-=e,this.renderer.toneMappingExposure=(this.opts.exposure||1)*(1+this.flash*.9)}render(){this.composer.render()}syncPool(t,e,n,i){for(const r of t.values())r.seen=!1;for(const r of e){let a=t.get(r.id);a||(a=n(r),t.set(r.id,a),this.scene.add(a.g)),a.seen=!0,i(r,a)}for(const[r,a]of t)a.seen||(this.scene.remove(a.g),t.delete(r))}syncPlayers(t,e,n){this.syncPool(this.pool.players,t.players.filter(i=>!i.out).map(i=>(i.id="p"+i.i,i)),i=>{const r=new mn,a=qa(i.i?1:0);return r.add(a),{g:r,m:a,yaw:0}},(i,r)=>{if(r.g.visible=i.alive,!i.alive)return;r.g.position.set(this.ex(i.x),i.y,0);let o=(i.face>0?0:sn)-r.yaw;r.yaw+=o*Math.min(1,e/Math.max(.02,ht.player.turnTime*.6)),r.g.rotation.y=r.yaw;const l=Math.abs(Math.sin(r.yaw));r.m.rotation.x=-i.vy/ht.player.speed*.75*i.face+l*.9,r.m.rotation.z=i.vy/ht.player.speed*.22;const c=Math.hypot(i.vx,i.vy)/ht.player.speed;if(r.m.userData.flame.scale.set(.5+c*.9+_t()*.15,1,1),r.m.userData.core.visible=!1,this.opts.showHit&&this.marks.add(this.ex(i.x),i.y,.45,i.hitR*1.1,i.hitR*1.1,0,7,1,.55,.2,1.6),i.inv>0&&this.marks.add(this.ex(i.x),i.y,.4,2.4,2.4,0,7,.6,.9,1,.5+.5*Math.sin(n*18)),i.shield>0&&this.marks.add(this.ex(i.x),i.y,.4,2,2,0,7,.4,1,.6,.7),i.burstT>0){const h=(1-i.burstT/ht.player.burstTime)*ht.player.burstR;this.marks.add(this.ex(i.x),i.y,.4,h,h,0,7,.7,.9,1,2*i.burstT/ht.player.burstTime)}c>.3&&Math.random()<.5&&this.smoke.spawn(this.ex(i.x)-i.face*1.9,i.y+_t()*.1,_t()*.2,-i.face*2,.3,0,.5,.15,.6,1,1,1,.16,0,1)})}syncEnemies(t,e,n){this.syncPool(this.pool.enemies,t.enemies,i=>{const r=new mn,a=$a(i.type);r.add(a);const o=new se(this.flashGeo||(this.flashGeo=new qn(1,10,8)),this.flashMat||(this.flashMat=new Je({color:new St(1,.9,.7),transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1})));return o.scale.setScalar(i.r*1.15),o.visible=!1,r.add(o),{g:r,m:a,f:o,sp:0}},(i,r)=>{const a=this.ex(i.x),o=r.g,l=r.m;o.position.set(a,i.y,0),r.f.visible=i.flash>0;const c=i.spawnT>0?Math.max(.05,1-i.spawnT/.6):1;switch(o.scale.setScalar(c),i.spawnT>0&&this.marks.add(a,i.y,.4,1.6*(1.2-c)+i.r,1.6*(1.2-c)+i.r,0,7,1,.6,.2,1),i.type){case"gleaner":l.rotation.z=Math.sin(n*3+i.ph)*.12,l.rotation.y=n*.8,(i.st==="lift"||i.st==="grab")&&this.marks.add(a,i.y-1.4,.3,.12,1,0,5,1,.7,.2,.7);break;case"skitter":o.rotation.y=i.face>0?0:sn,l.rotation.x=Math.sin(n*6+i.ph)*.5;break;case"lobber":l.rotation.y=n*1.2;break;case"shieldwing":{const h=(i.sface||1)>0?sn:0;o.rotation.y+=(h-o.rotation.y)*Math.min(1,e*6),i.flipT>0&&this.marks.add(a,i.y,.4,1.7,1.7,0,7,.4,.85,1,.5);break}case"bramble":l.rotation.x=n*.5,l.rotation.y=n*.7;break;case"thresher":l.rotation.z=-n*14;break;case"lancer":o.rotation.y=i.face>0?0:sn,l.rotation.x=n*(i.st==="dash"?30:3),i.st==="warn"&&this.marks.add(a+i.face*21,i.y,.3,21,.28,0,6,1,.3,.3,1.4),i.st==="dash"&&this.sparks.spawn(a-i.face*1.5,i.y,0,-i.face*4,_t(),0,.25,.7,.1,3,1.2,.6);break;case"kite":if(l.rotation.z=(i.g.ang||0)+sn/4,i.gi===0&&i.g.b&&!i.g.b.dead&&i.spawnT<=0&&i.g.b.spawnT<=0){const h=this.ex(i.g.b.x),u=h-a,f=i.g.b.y-i.y;this.marks.add((a+h)/2,(i.y+i.g.b.y)/2,.3,Math.hypot(u,f)/2,.32,Math.atan2(f,u),5,1,.2,.4,1)}break;case"burrower":if(o.visible=i.st!=="under"&&i.st!=="warn",l.rotation.y=n*7,!o.visible){const h=t.ground(i.x);Math.random()<.6&&this.smoke.spawn(a+_t(),h+.2,_t()*2,_t()*2,1+It(2),_t(),.7,.5,1.6,...this.dustCol(),.5,2,1),i.st==="warn"&&(this.marks.add(a,h+3,.3,.35,3,0,8,1,.4,.2,2),this.marks.add(a,h+.4,.3,2.4,.5,0,7,1,.3,.2,1.5))}break;case"warden":if(l.rotation.z=n*.7,i.warn>0){const h=1-i.warn/(ht.boss.warn*t.diff.warn);this.marks.add(a,i.y,.4,2+h*2.5,2+h*2.5,0,7,1,.3,.25,2)}break;case"mine":l.rotation.y=n*2+i.ph,l.rotation.x=n,this.marks.add(a,i.y,.3,.9,.9,0,9,1,.15,.1,.5+.5*Math.sin(n*10+i.ph));break;case"roller":r.sp-=i.vx*e/1.1,l.rotation.z=r.sp,Math.random()<.4&&this.smoke.spawn(a,i.y-.9,_t()*2,_t(),.8,0,.6,.4,1.4,...this.dustCol(),.4,1,1);break}})}bossMeshes(t){const e=t.id,n=new mn,i=[],r=(o,l=1)=>{const c=$a(o);return c.scale.setScalar(l),n.add(c),c};if(e==="saltgrinder"){const o=r("saltgrinder"),l=r("grinderDrum"),c=r("grinderDrum");i.push({m:o,d1:l,d2:c})}else if(e==="augers")for(let o=0;o<2;o++){const l=new mn,c=$a("auger");c.scale.setScalar(.62),l.add(c);const h=Rv(3.1);l.add(h),n.add(l),i.push({h:l,m:c,sb:h})}else if(e==="foremanpair")for(let o=0;o<2;o++)i.push({m:r("foreman",.95)});else if(e==="loom"){i.push({m:r("loomCore")});for(let o=0;o<4;o++)i.push({m:r("loomArm")})}else if(e==="keel"){const o=qa(2);o.scale.setScalar(1.5),n.add(o),i.push({m:o})}else i.push({m:r(e)});const a=new se(new qn(1,12,8),new Je({color:new St(3,3,3),transparent:!0,opacity:.35,depthWrite:!1}));return n.add(a),this.scene.add(n),{b:t,g:n,parts:i,f:a,id:e,yaw:0}}syncBoss(t,e,n){const i=t.boss;if(this.bossView&&this.bossView.b!==i&&(this.scene.remove(this.bossView.g),this.bossView=null),!i)return;this.bossView||(this.bossView=this.bossMeshes(i));const r=this.bossView,a=this.ex(i.x),o=r.parts,l=i.pp,c=d=>this.ex(l[d].x),h=t.target(i),u=kt(h.x,i.x)>0?1:-1;r.f.visible=!1;const f=i.breakT>0?Math.sin(n*50)*.08:0;if(r.id==="saltgrinder"){o[0].m.position.set(a,i.y+f,-.5),o[0].d1.position.set(a+5.9,i.y+1.9,-.5),o[0].d2.position.set(a-5.9,i.y+1.9,-.5),o[0].d1.rotation.z=-n*4,o[0].d2.rotation.z=n*4;for(const d of[-1,1])Math.random()<.7&&this.smoke.spawn(a+d*6.5+_t(),i.y+.5,1+_t(),d*It(1,4),It(1,3),_t(),1.1,.8,3,...this.dustCol(),.55,1.5,.6);Math.random()<.3&&this.smoke.spawn(a-2.6,i.y+6,-.5,_t(),2.5,0,1.6,.5,2.2,.1,.1,.1,.5,-.5,.3)}else if(r.id==="augers")for(let d=0;d<2;d++){const g=o[d].h;g.position.set(c(d),l[d].y,0);const v=u>0?0:sn;g.rotation.y+=(v-g.rotation.y)*Math.min(1,e*4),o[d].m.rotation.x=n*5*(d?-1:1),o[d].sb.visible=l[d].shield,o[d].sb.scale.setScalar(1+.03*Math.sin(n*9))}else if(r.id==="foremanpair")for(let d=0;d<2;d++)o[d].m.position.set(c(d),l[d].y,0),o[d].m.rotation.y=n;else if(r.id==="loom"){o[0].m.position.set(a,i.y,-1),o[0].m.rotation.z=Math.sin(n*.5)*.2,o[0].m.scale.setScalar(1.15+f);for(let d=1;d<5;d++){o[d].m.position.set(c(d),l[d].y,0),o[d].m.rotation.z=-n;const g=c(d)-a,v=l[d].y-i.y;this.marks.add((a+c(d))/2,(i.y+l[d].y)/2,-.2,Math.hypot(g,v)/2,.1,Math.atan2(v,g),5,1,.6,.15,.35)}}else if(r.id==="keel"){const d=o[0].m;d.position.set(a,i.y,0);const g=u>0?0:sn;r.yaw+=(g-r.yaw)*Math.min(1,e*6),d.rotation.y=r.yaw,d.rotation.x=-i.vy/14*.6*u,d.userData.core.visible=!1}else{const d=o[0].m;d.position.set(a,i.y+f,0),r.id==="foreman"&&(d.rotation.y=n),r.id==="baler"&&(d.rotation.z=Math.sin(n*1.5)*.06+i.vx*.01),r.id==="whiteout"&&(d.rotation.z=-i.vx*.012,Math.random()<.5&&this.smoke.spawn(a+_t()*8,i.y+1.5+_t()*2,_t()*2,_t()*3,-1,0,1.2,.4,1.6,.9,.95,1,.3,1,.5))}for(let d=0;d<l.length;d++)l[d].weak&&!l[d].shield&&this.marks.add(c(d),l[d].y,.3,l[d].r*1.25,l[d].r*1.25,0,7,1,.75,.3,.5+.3*Math.sin(n*6));if(i.warnT>0&&i.next){const d=t.origin(i,i.next[1].from),g=1-i.warnT/(ht.boss.warn*t.diff.warn),v=this.ex(d.x);if(this.marks.add(v,d.y,.4,1.5+g*3,1.5+g*3,0,7,1,.3,.25,2.5),i.next[0]==="beam"){const m=t.origin(i,0),p=this.ex(m.x);for(const M of[i.beamA0,i.beamA0+i.next[1].sweep])this.marks.add(p+Math.cos(M)*18,m.y+Math.sin(M)*18,.3,18,.25,M,6,1,.3,.3,1.5)}if(i.next[0]==="link"){const m=c(1)-c(0),p=l[1].y-l[0].y;this.marks.add((c(0)+c(1))/2,(l[0].y+l[1].y)/2,.3,Math.hypot(m,p)/2,.25,Math.atan2(p,m),6,1,.3,.3,1.5)}if(i.next[0]==="dash"){const m=Math.atan2(h.y-i.y,kt(h.x,i.x));this.marks.add(a+Math.cos(m)*12,i.y+Math.sin(m)*12,.3,12,.3,m,6,1,.3,.3,1.5)}}if(i.beam&&i.beam.on){const d=t.origin(i,0),g=this.ex(d.x),v=i.beam.ang;this.marks.add(g+Math.cos(v)*18,d.y+Math.sin(v)*18,.3,18,.9,v,5,1,.35,.25,1.6);for(let m=0;m<2;m++){const p=It(4,36);this.sparks.spawn(g+Math.cos(v)*p,d.y+Math.sin(v)*p,0,_t()*6,_t()*6,0,.3,.5,.1,3,1,.5)}}if(i.link>0){const d=c(1)-c(0),g=l[1].y-l[0].y,v=i.link<i.linkLen-.5;this.marks.add((c(0)+c(1))/2,(l[0].y+l[1].y)/2,.3,Math.hypot(d,g)/2,v?.7:.25,Math.atan2(g,d),v?5:6,1,.3,.35,1.5)}for(const d of t.columns){const g=this.ex(d.x),v=t.ground(d.x),m=(t.ceil+6-v)/2;if(d.t>0)this.marks.add(g,v+m,.3,d.w/2,m,0,8,1,.35,.25,2),this.marks.add(g,v+.3,.3,d.w/2,.25,0,5,1,.3,.2,.8);else{this.marks.add(g,v+m,.3,m,d.w/2,sn/2,5,this.zid==="snow"?.8:1,this.zid==="snow"?.9:.5,this.zid==="snow"?1:.3,1.2);for(let p=0;p<3;p++)this.smoke.spawn(g+_t()*d.w,v+It(m*2),_t(),_t()*2,-It(10,22),0,.5,.8,1.6,...this.dustCol(),.7,0,0)}}t.ally?(this.allyMesh||(this.allyMesh=qa(2),this.allyMesh.userData.core.visible=!1,this.scene.add(this.allyMesh)),this.allyMesh.visible=!0,this.allyMesh.position.set(this.ex(t.ally.x),t.ally.y,-.5),this.allyMesh.rotation.y=t.ally.face>0?0:sn):this.allyMesh&&(this.allyMesh.visible=!1)}syncShepherds(t,e,n){this.syncPool(this.pool.shepherds,t.shepherds.filter(i=>i.st!=="lost"),i=>({g:Tv(Ll[i.id%Ll.length],[Y.ember,2784737,16763194,3055195][i.id%4]),yaw:0}),(i,r)=>{const a=r.g,o=this.ex(i.x);if(a.position.set(o,i.y,i.st==="ground"?-.6:0),a.scale.setScalar(1.15),i.st==="ground"){const l=i.dir>=0?-.95:.95-sn;r.yaw+=(l-r.yaw)*Math.min(1,e*4),a.rotation.set(0,r.yaw,Math.sin(n*2+i.id)*.05),a.position.y+=Math.abs(Math.sin(n*5+i.id))*(i.dir?.08:0),i.claim&&(a.rotation.z=Math.sin(n*14)*.12)}else i.st==="held"?a.rotation.set(0,n*3,Math.sin(n*12)*.25):i.st==="falling"?(a.rotation.set(Math.sin(n*5+i.id)*.5,n*4,Math.sin(n*7)*.5),this.marks.add(o,i.y+.8,.3,1.5,1.5,0,7,1,.8,.3,.8+.6*Math.sin(n*12))):a.rotation.set(0,-.95,Math.sin(n*4+i.id)*.2)})}syncCrates(t,e,n){this.syncPool(this.pool.crates,t.crates,i=>{const r=new mn,a=Cv();r.add(a);const o=new wg(this.crateSprites.power);return o.scale.setScalar(1.7),o.position.set(0,0,1),o.renderOrder=16,r.add(o),{g:r,s:o}},(i,r)=>{r.g.position.set(this.ex(i.x),i.y+Math.sin(n*2)*.2,0),r.g.rotation.z=Math.sin(n*1.5)*.08;const a=i.kinds[i.k];r.s.material=this.crateSprites[a];const o=Za[a];this.marks.add(r.g.position.x,i.y,.2,2.2,2.2,0,7,(o>>16&255)/255,(o>>8&255)/255,(o&255)/255,.8+.4*Math.sin(n*5)),r.g.visible=i.life>4||Math.sin(n*20)>-.3})}syncShots(t,e){for(const n of t.pshots){const i=qc[n.kind]||qc.bolt,r=n.kind==="strong"?1.5:1;this.marks.add(this.ex(n.x),n.y,.2,1.3*r,.26*r,Math.atan2(n.vy,n.vx),4,i[0],i[1],i[2],1.3)}for(const n of t.eshots){const i=Fv[n.kind],r=kv[n.kind];r===1?this.marks.add(this.ex(n.x),n.y,.5,n.r*3.6,n.r*1.7,Math.atan2(n.vy,n.vx),1,i[0],i[1],i[2],1):this.marks.add(this.ex(n.x),n.y,.5,n.r*2.1,n.r*2.1,0,r,i[0],i[1],i[2],1)}}dustCol(){const t=this._dc||(this._dc=new St);return t.set(this.look.ground[0]).multiplyScalar(.8*Math.max(.2,this.variant.skyMul)),[t.r,t.g,t.b]}boom(t,e,n,i=Y.gun){const r=Math.floor(10*n)+6;for(let a=0;a<r;a++){const o=It(Xs),l=It(3,13)*Math.sqrt(n);this.sparks.spawn(t,e,0,Math.cos(o)*l,Math.sin(o)*l,_t()*4,It(.25,.6),.5*n,.05,3,1.5+It(1),.5,1,6,1.5)}this.sparks.spawn(t,e,.2,0,0,0,.18,1.2*n,3.6*n,3,2.2,1.4);for(let a=0;a<r*.7;a++){const o=It(Xs),l=It(.5,4)*Math.sqrt(n);this.smoke.spawn(t+_t()*n,e+_t()*n,_t(),Math.cos(o)*l,Math.sin(o)*l+1,_t()*2,It(.8,1.8),.6*n,2.2*n,.16,.15,.14,.7,-.6,1.2,_t()*2)}for(let a=0;a<5;a++){const o=It(Xs),l=It(4,11);this.debris.spawn(t,e,0,Math.cos(o)*l,Math.sin(o)*l+3,_t()*5,It(.25,.5)*Math.sqrt(n),a%2?i:Y.harvest)}}dust(t,e,n=8,i=1){for(let r=0;r<n;r++)this.smoke.spawn(t+_t()*2*i,e+It(.5),_t()*2,_t()*5*i,It(.5,4)*i,_t()*2,It(.7,1.5),.5*i,2.4*i,...this.dustCol(),.6,1.5,1.2,_t())}sparkle(t,e,n,i,r,a=12){for(let o=0;o<a;o++){const l=It(Xs),c=It(2,8);this.sparks.spawn(t,e,.3,Math.cos(l)*c,Math.sin(l)*c,0,It(.4,.9),.35,.02,n*2.5,i*2.5,r*2.5,1,3,2)}}doFlash(t){this.flashCool>0||(this.flashCool=.4,this.flash=Math.max(this.flash,t))}later(t,e){this.sched.push({t,fn:e})}runSched(t){for(const e of this.sched)e.t-=t,e.t<=0&&e.fn();this.sched=this.sched.filter(e=>e.t>0)}onEvent(t,e){const n=t.x!==void 0?this.ex(t.x):0,i=t.y;switch(t.t){case"shot":this.sparks.spawn(n+e.players[t.i].face*1.7,i,.2,0,0,0,.06,.5,.1,2,2.5,3);break;case"hit":this.sparkle(n,i,1,.8,.4,3);break;case"hitWeak":this.sparkle(n,i,1,.5,.3,4);break;case"deflect":this.sparkle(n,i,.4,.8,1,3);break;case"spark":t.g&&this.dust(n,i,2,.5);break;case"kill":this.boom(n,i,Math.max(.6,t.r)),this.shake=Math.min(1,this.shake+.15*t.r);break;case"boom":this.boom(n,i,t.s||1);break;case"fizz":this.dust(n,i,4,.5);break;case"playerDie":this.boom(n,i,2.2,Y.chalk),this.shake=Math.min(1.2,this.shake+.8),this.doFlash(.5);for(let r=0;r<6;r++)this.debris.spawn(n,i,0,_t()*14,It(2,10),_t()*6,.4,r%2?Y.chalk:Y.ember);break;case"shieldPop":this.sparkle(n,i,.4,1,.6,24);break;case"respawn":{const r=e.players[t.i];this.sparkle(this.ex(r.x),r.y,.6,.9,1,20);break}case"burst":this.doFlash(.7),this.shake=Math.min(1.2,this.shake+.6);for(let r=0;r<40;r++){const a=It(Xs),o=It(14,32);this.sparks.spawn(n,i,.2,Math.cos(a)*o,Math.sin(a)*o,0,It(.4,.9),.9,.1,1.6,2.4,3,1,0,1)}break;case"catch":this.sparkle(n,i,1,.75,.3,18);break;case"deliver":this.sparkle(n,i+1,.4,1,.5,18),this.dust(n,i,4,.5);break;case"landed":this.dust(n,i,5,.6);break;case"lost":this.smoke.spawn(n,i,0,0,2,0,1.2,1,3,.05,.05,.05,.6);break;case"dropped":this.sparkle(n,i,1,.9,.5,8);break;case"taken":case"grab":this.sparkle(n,i-1.5,1,.6,.1,6);break;case"collect":{const r=Za[t.kind];this.sparkle(n,i,(r>>16&255)/255,(r>>8&255)/255,(r&255)/255,24);break}case"burst_up":this.dust(n,i,16,1.3);for(let r=0;r<5;r++)this.debris.spawn(n,i+.5,_t()*2,_t()*8,It(5,11),_t()*4,It(.2,.45),this.look.ground[1]);this.shake=Math.min(1,this.shake+.2);break;case"dig":this.dust(n,i,10,1);break;case"warn":t.dust&&this.dust(n,i,6,.8);break;case"dash":this.sparkle(n,i,1,.4,.3,8);break;case"column":{const r=e.ground(t.x);this.dust(n,r,14,1.6);for(let a=0;a<6;a++)this.debris.spawn(n+_t()*2,e.ceil+It(4),_t()*3,_t()*3,-It(10,25),0,It(.3,.7),this.zid==="snow"?16054524:this.look.ground[1]);this.shake=Math.min(1,this.shake+.25);break}case"bossTell":break;case"bossFire":this.sparkle(n,i,1,.4,.3,10);break;case"bossIn":this.shake=Math.min(1.2,this.shake+.7);break;case"swap":this.sparkle(n,i,.4,.85,1,20);break;case"phase":{this.shake=1.3,this.doFlash(.6),this.boom(n,i,3.5);const r=e.ground(t.x);for(let a=0;a<46;a++){const o=_t()*50;this.debris.spawn(n+o,e.ground(ee(t.x+o))+.3,_t()*8-3,_t()*10,It(7,20),_t()*6,It(.4,1.3),a%3?this.look.ground[1]:this.look.ground[2],3.5)}for(let a=0;a<8;a++)this.later(a*.07,()=>this.dust(n+_t()*44,r,10,2.4));break}case"bossDie":{this.shake=1.5,this.doFlash(.9);const r=t.parts||[{x:t.x,y:t.y,r:2}];for(let a=0;a<(t.mini?6:16);a++)this.later(a*.11,()=>{const o=r[a%r.length];this.boom(this.ex(o.x)+_t()*o.r*2,o.y+_t()*o.r*2,1.5+It(2.5)),this.shake=Math.max(this.shake,.7)});for(let a=0;a<40;a++)this.debris.spawn(n+_t()*6,i+_t()*4,_t()*2,_t()*24,It(-2,18),_t()*8,It(.4,1.2),a%2?Y.gun:Y.harvest,4);break}case"flee":this.sparkle(n,i,1,.4,.2,30);for(let r=0;r<12;r++)this.smoke.spawn(n,i,0,_t()*6,It(2),0,1.2,.8,2.5,.12,.1,.1,.6);break;case"captives":this.doFlash(.6);break;case"secret":this.sparkle(n,i,1,.9,.4,60);break;case"extraLife":{const r=e.players[t.i];this.sparkle(this.ex(r.x),r.y,.5,1,.6,30);break}case"mine":this.sparkle(n,i,1,.2,.2,5);break}}ambient(t,e,n){const i=this.zid,r=this.camX,a=this.viewW/2+6,o=this.variant,l=this.dustCol();if(i==="salt"){Math.random()<.25&&this.smoke.spawn(r+_t()*a*2,It(2,5),-It(20),4+It(3),It(.3),0,3,.6,2.4,l[0],l[1],l[2],.12);const c=Math.floor(n/14)*61%80-40+r;this.smoke.spawn(c+Math.sin(n*5)*1.2,3+It(1),-16+Math.cos(n*5)*1.2,_t()*2,It(3,6),_t()*2,2.2,.5,2.2,l[0],l[1],l[2],.3,0,.3,2)}if(i==="canyon"&&Math.random()<.5&&this.smoke.spawn(r+_t()*a*2,It(2,12),-It(24),6+It(5),_t(),0,2.5,.4,1.6,l[0],l[1],l[2],.14),i==="valley"&&Math.random()<.5&&this.sparks.spawn(r+_t()*a*2,It(2,16),-It(14)+4,1+_t(),_t()*.6,0,4,.07,.07,1.6,1.5,1,.8,0,0),i==="snow"||o.rain&&i!=="hive"){const c=o.rain&&i!=="snow";for(let h=0;h<(c?8:5);h++)this.smoke.spawn(r+_t()*a*2.4,27+It(3),-It(30)+8,c?-3:-4+_t()*2,c?-34:-It(4,7),0,c?.9:5,c?.09:.1,c?.09:.1,.95,.97,1,c?.5:.9)}o.rain&&Math.random()<.004&&this.doFlash(.8),i==="hive"&&(Math.random()<.3&&this.sparks.spawn(r+_t()*a*2,It(2,20),-It(16)+2,_t(),.6+It(.6),0,3,.12,.02,2.5,1.5,.4,.9),Math.random()<.25&&this.smoke.spawn(r+_t()*a*2,t.ceil+2,-It(8),0,-6,0,2.6,.07,.07,.6,.7,.8,.7,12))}animate(t,e){for(const n of this.anims)if(n.type==="time")n.u.value=e;else if(n.type==="spin")n.o.rotation.z+=n.d.sp*t;else if(n.type==="flag")n.o.rotation.y=Math.sin(e*5+n.d.ph)*.7,n.o.rotation.x=Math.sin(e*7+n.d.ph)*.25;else if(n.type==="ray")n.o.material.opacity=n.o.material.opacity;else if(n.type==="tumble")n.off===0&&(n.d.x=ee(n.d.x+n.d.sp*t)),n.o.position.set(n.d.x,this.hf(n.d.x,n.d.z)+.6+Math.abs(Math.sin(e*3+n.d.sp))*.5,n.d.z),n.o.rotation.z-=n.d.sp*t*1.5;else if(n.type==="sheep"){const i=this._o||(this._o=new Te),r=n.d.homes;for(let a=0;a<r.length*3;a++){const o=r[Math.floor(a/3)],l=a%3,c=o+(l-1)*2.2+Math.sin(e*.25+a*2.1)*1.6,h=-1.8-l*1.1+Math.cos(e*.2+a)*.5;i.position.set(c,n.d.hf(ee(c),h)+Math.abs(Math.sin(e*4+a))*.05,h),i.rotation.set(0,Math.cos(e*.25+a*2.1)>0?0:sn,0),i.scale.setScalar(1.25),i.updateMatrix(),n.o.setMatrixAt(a,i.matrix)}n.o.instanceMatrix.needsUpdate=!0}}clearPools(){for(const t of Object.values(this.pool)){for(const e of t.values())this.scene.remove(e.g);t.clear()}this.bossView&&(this.scene.remove(this.bossView.g),this.bossView=null),this.smoke.n=0,this.sparks.n=0,this.sched.length=0}}const $c=s=>s<0?-1:1;function Zc(s,t,e=1){const n={mx:0,my:0,fire:!0,rev:!1,burst:!1,autoTurn:!1};if(!t.alive)return n;let i=null,r=1e9,a=null;for(const f of s.shepherds)if(f.st==="falling"){const d=Math.abs(kt(f.x,t.x))+Math.abs(f.y-t.y);d<40&&d<r&&(r=d,i={x:f.x,y:f.y-1.5+.6,catch:!0})}let o=null,l=1e9;for(const f of s.enemies){if(f.dead||f.st==="under"||f.type==="roller"||f.type==="mine")continue;let d=Math.abs(kt(f.x,t.x))+Math.abs(f.y-t.y)*1.5;f.type==="gleaner"&&(f.st==="lift"||f.st==="grab")&&(d-=30),d<l&&(l=d,o=f)}if(s.boss&&(o=s.boss.pp.find(d=>d.weak&&!d.shield)||s.boss.pp[0]),o){a=o;let f=$c(kt(t.x,o.x));o.type==="shieldwing"&&o.sface&&(f=-o.sface);const d=o.x+f*(s.boss?13:9),g=o.y;i||(i={x:d,y:g}),$c(kt(o.x,t.x))!==t.face&&Math.abs(kt(o.x,t.x))>1.5&&(n.rev=!0)}if(!i&&t.carry.length&&(i={x:t.x,y:s.ground(t.x)+1.5}),!i){const f=s.crates[0];f&&(i={x:f.x,y:f.y})}if(t.carry.length>=2&&!s.shepherds.some(f=>f.st==="falling")&&(i={x:t.x+t.face*2,y:s.ground(t.x)+1.5}),i){const f=kt(i.x,t.x),d=i.y-t.y;n.mx=Math.max(-1,Math.min(1,f/3)),n.my=Math.max(-1,Math.min(1,d/2))}let c=0,h=0,u=0;for(const f of s.eshots){const d=kt(f.x,t.x),g=f.y-t.y,v=.35,m=d+(f.vx-t.vx)*v,p=g+(f.vy-t.vy)*v,M=Math.min(Math.hypot(d,g),Math.hypot(m,p));if(M<4.5*e){const S=(4.5-M)/4.5,y=-f.vy,D=f.vx,C=Math.hypot(y,D)||1,E=d*y+g*D>0?-1:1;c+=y/C*E*S*3,h+=D/C*E*S*3,M<2.5&&u++}}for(const f of s.enemies){if(f.dead||f.st==="under")continue;const d=kt(f.x,t.x),g=f.y-t.y,v=Math.hypot(d,g),m=f.r+3.5;v<m&&(c-=d/(v||1)*3,h-=g/(v||1)*3),f.type==="lancer"&&(f.st==="warn"||f.st==="dash")&&Math.abs(g)<2&&(h+=g>0?-3:3)}if(s.boss)for(const f of s.boss.pp){const d=kt(f.x,t.x),g=f.y-t.y,v=Math.hypot(d,g);v<f.r+5&&(c-=d/v*4,h-=g/v*4)}for(const f of s.columns){const d=kt(f.x,t.x);Math.abs(d)<f.w/2+1&&(c+=d>0?-4:4)}return s.boss&&s.boss.beam&&(h+=0),(c||h)&&(n.mx=Math.max(-1,Math.min(1,n.mx*.4+c)),n.my=Math.max(-1,Math.min(1,n.my*.4+h))),(u>=4||s.boss&&s.boss.beam&&t.burst>0&&Math.random()<.01)&&(n.burst=!0),a||(n.fire=s.enemies.length>0),n}class Bv{constructor(t){this.s=t,this.down=new Set,this.pressed=new Set,this.device="keys",this.onDevice=()=>{},this.capture=null,this.mouse={x:.5,y:.5,down:!1,moved:0},this.touch={stick:null,sx:0,sy:0,mx:0,my:0,fire:!1,rev:!1,burst:!1,drag:null},this.padPrev=[{},{}],this.padEdge=[{},{}],this.padAxis=[[0,0],[0,0]],this.p2=null,this.menuQ=[],this.rep={dir:null,t:0},this.anyPress=!1,this.joinReq=null,addEventListener("keydown",r=>{if(this.capture){r.preventDefault();const o=this.capture;this.capture=null,o({key:r.code});return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(r.code)&&r.preventDefault(),r.repeat||(this.pressed.add(r.code),this.anyPress=!0,Eu.includes(r.code)&&(this.joinReq="keys")),this.down.add(r.code),this.setDevice("keys");const a={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Enter:"ok",Space:"ok",NumpadEnter:"ok",Escape:"back",Backspace:"back"}[r.code];a&&this.menuQ.push(a)}),addEventListener("keyup",r=>this.down.delete(r.code)),addEventListener("blur",()=>{this.down.clear(),this.mouse.down=!1,this.blurred=!0}),addEventListener("mousemove",r=>{this.mouse.x=r.clientX/innerWidth,this.mouse.y=r.clientY/innerHeight,this.mouse.moved=performance.now()}),addEventListener("mousedown",r=>{r.button===0&&(this.mouse.down=!0,this.anyPress=!0,this.setDevice(this.s.mouseSteer?"mouse":this.device==="touch"?"keys":this.device))}),addEventListener("mouseup",r=>{r.button===0&&(this.mouse.down=!1)}),addEventListener("contextmenu",r=>r.preventDefault());const e=this.touch,n={passive:!1};addEventListener("touchstart",r=>{this.setDevice("touch"),this.anyPress=!0;for(const a of r.changedTouches){if(a.target.closest&&a.target.closest("[data-touch],button,.row,.ui-click"))continue;const o=a.clientX/innerWidth,l=a.clientY/innerHeight;this.s.touchMode==="drag"?e.drag={id:a.identifier,x:o,y:l}:o<.5&&!e.stick&&(e.stick=a.identifier,e.sx=o,e.sy=l,e.mx=e.my=0)}this.playing&&r.preventDefault()},n),addEventListener("touchmove",r=>{for(const a of r.changedTouches){const o=a.clientX/innerWidth,l=a.clientY/innerHeight;if(e.drag&&a.identifier===e.drag.id&&(e.drag.x=o,e.drag.y=l),a.identifier===e.stick){const c=Au.stickRadius,h=innerWidth/innerHeight;let u=(o-e.sx)/c,f=(l-e.sy)/(c*h);const d=Math.hypot(u,f);d>1&&(u/=d,f/=d,e.sx=o-u*c,e.sy=l-f*c*h),e.mx=u,e.my=-f}}this.playing&&r.preventDefault()},n);const i=r=>{for(const a of r.changedTouches)a.identifier===e.stick&&(e.stick=null,e.mx=e.my=0),e.drag&&a.identifier===e.drag.id&&(e.drag=null)};addEventListener("touchend",i),addEventListener("touchcancel",i)}setDevice(t){t!==this.device&&(this.device=t,this.onDevice(t))}keys(t,e){const n=(e||this.s.keys||js)[t]||[];for(const i of n)if(this.down.has(i))return!0;return!1}keyPressed(t,e){const n=(e||this.s.keys||js)[t]||[];for(const i of n)if(this.pressed.has(i))return!0;return!1}poll(t){const e=(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).filter(i=>i&&i.connected);this.pads=e;const n=this.s.pad||tr;for(let i=0;i<2;i++){const r=e[i],a=this.padPrev[i],o=this.padEdge[i]={};if(!r){this.padAxis[i]=[0,0],this.padPrev[i]={};continue}let l=r.axes[0]||0,c=r.axes[1]||0;Math.hypot(l,c)<Ds.deadzone&&(l=c=0),r.buttons[12]&&r.buttons[12].pressed&&(c=-1),r.buttons[13]&&r.buttons[13].pressed&&(c=1),r.buttons[14]&&r.buttons[14].pressed&&(l=-1),r.buttons[15]&&r.buttons[15].pressed&&(l=1),this.padAxis[i]=[l,-c];const h={};r.buttons.forEach((f,d)=>{if(h[d]=f.pressed||f.value>.5,h[d]&&!a[d]&&(o[d]=!0,this.anyPress=!0,this.capture)){const g=this.capture;this.capture=null,g({pad:d}),o[d]=!1}}),this.padPrev[i]=h,(l||c||Object.keys(o).length)&&this.setDevice("pad");const u=c<-.5?"up":c>.5?"down":l<-.5?"left":l>.5?"right":null;(i===0||this.p2&&this.p2.pad===i)&&(u!==this.rep.dir?(this.rep.dir=u,this.rep.t=Ds.menuFirst,u&&this.menuQ.push(u)):u&&(this.rep.t-=t,this.rep.t<=0&&(this.rep.t=Ds.menuRepeat,this.menuQ.push(u))),o[0]&&this.menuQ.push("ok"),o[1]&&this.menuQ.push("back"),o[n.pause]&&this.menuQ.push("pause")),i===1&&o[Ds.join]&&(this.joinReq="pad1"),i===0&&o[Ds.handOver]&&(this.joinReq="pad0")}}frame(t,e){const n=this.s.pad||tr,i=[];for(let r=0;r<t;r++){const a={mx:0,my:0,fire:!1,rev:!1,burst:!1,autoTurn:this.s.autoTurn!==!1,pause:!1},o=r===0||this.p2&&this.p2.dev==="keys",l=r===0?this.p2&&this.p2.dev==="keys"?this.strip():null:wu,c=r===0?this.p2&&this.p2.pad===0?-1:0:this.p2?this.p2.pad:-1;if(o&&(a.mx=(this.keys("right",l)?1:0)-(this.keys("left",l)?1:0),a.my=(this.keys("up",l)?1:0)-(this.keys("down",l)?1:0),a.fire=this.keys("fire",l),a.rev=this.keyPressed("reverse",l),a.burst=this.keyPressed("burst",l),a.pause=this.keyPressed("pause",l)),c>=0&&this.pads&&this.pads[c]){const h=this.padAxis[c],u=this.padEdge[c],f=this.padPrev[c];(h[0]||h[1])&&(a.mx=h[0],a.my=h[1]),a.fire=a.fire||!!f[n.fire]||!!f[7],a.rev=a.rev||!!u[n.reverse],a.burst=a.burst||!!u[n.burst],a.pause=a.pause||!!u[n.pause]}if(r===0){const h=this.touch;if(this.device==="touch"){if(h.drag&&e){const u=e(h.drag.x,h.drag.y);a.mx=u[0],a.my=u[1],a.fire=!0}else a.mx=h.mx,a.my=h.my;a.fire=a.fire||h.fire,a.rev=a.rev||h.rev,a.burst=a.burst||h.burst,h.rev=h.burst=!1}if(this.s.mouseSteer&&this.device==="mouse"&&e&&!a.mx&&!a.my){const u=e(this.mouse.x,this.mouse.y);a.mx=u[0],a.my=u[1]}this.mouse.down&&this.device!=="touch"&&(a.fire=!0)}i.push(a)}return i}strip(){const t=this.s.keys||js,e={};for(const n in t)e[n]=t[n].filter(i=>!i.startsWith("Arrow"));return e}endFrame(){this.pressed.clear(),this.anyPress=!1,this.joinReq=null}menu(){const t=this.menuQ;return this.menuQ=[],t}rumble(t,e=.5,n=120){if(this.s.vibration===!1)return;const i=t===0?0:this.p2?this.p2.pad:-1,r=this.pads&&this.pads[i];try{r&&r.vibrationActuator?r.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:e,weakMagnitude:e*.6}):t===0&&this.device==="touch"&&navigator.vibrate&&navigator.vibrate(Math.min(40,n/3))}catch{}}}const Le=44100,Pn=Math.PI*2,Yo=s=>440*Math.pow(2,(s-69)/12);function ou(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296*2-1)}function or(s,t){const e=Math.floor(s*Le),n=new Float32Array(e);return t(n,e),n}const lu=(s,t,e)=>s<t?s/t:Math.exp(-(s-t)/e);function rn(s,t){const e=1-Math.exp(-Pn*t/Le);let n=0;for(let i=0;i<s.length;i++)n+=(s[i]-n)*e,s[i]=n;return s}function li(s,t,e){let n=0;for(let i=0;i<s.length;i++){const r=1-Math.exp(-Pn*(t+(e-t)*i/s.length)/Le);n+=(s[i]-n)*r,s[i]=n}return s}function zv(s,t=.9){let e=0;for(let i=0;i<s.length;i++)e=Math.max(e,Math.abs(s[i]));if(e>0)for(let i=0;i<s.length;i++)s[i]*=t/e;const n=Math.min(s.length,200);for(let i=0;i<n;i++)s[s.length-1-i]*=i/n;return s}const Zt=(s,t,e,n,i=0)=>or(e,(r,a)=>{let o=0;for(let l=0;l<a;l++){const c=l/Le,h=s*Math.pow(t/s,c/e);o+=h/Le;const u=i===0?Math.sin(o*Pn):i===1?o%1*2-1:o%1<.5?1:-1;r[l]=u*lu(c,.004,n)}}),ke=(s,t,e)=>or(s,(n,i)=>{const r=ou(e);for(let a=0;a<i;a++)n[a]=r()*lu(a/Le,.002,t)});function Me(...s){const t=Math.max(...s.map(n=>n[0].length+Math.floor((n[2]||0)*Le))),e=new Float32Array(t);for(const[n,i,r]of s){const a=Math.floor((r||0)*Le);for(let o=0;o<n.length;o++)e[o+a]+=n[o]*i}return e}const Cn=(s,t,e,n,i)=>Me(...s.map((r,a)=>[Zt(Yo(r),Yo(r),t,e,n),1,a*i])),cu={shot:s=>Me([Zt(170-s*8,55,.16,.05),1],[rn(Zt(900+s*60,240,.09,.03,2),3e3),.25],[ke(.03,.006,11+s),.5]),shotStrong:s=>Me([Zt(120-s*5,40,.24,.08),1],[rn(Zt(500+s*40,120,.14,.05,1),2200),.4],[ke(.05,.012,21+s),.5]),shotWide:s=>Me([Zt(210-s*8,70,.13,.04),.8],[rn(ke(.1,.03,31+s),5e3),.5]),shotHoming:s=>Me([Zt(300+s*20,520+s*30,.16,.06),.7],[Zt(140,60,.12,.04),.7]),hit:s=>Me([rn(ke(.07,.015,41+s),6e3),.8],[Zt(1300+s*150,900,.09,.025),.5]),deflect:s=>Me([Zt(2300+s*200,2100,.2,.05),.6],[Zt(3350+s*150,3300,.16,.04),.35]),boom:s=>Me([li(ke(.7,.16,51+s),5e3,300),1],[Zt(110-s*8,34,.5,.14),.9]),bigBoom:s=>Me([li(ke(1.8,.45,61+s),4e3,150),1],[Zt(80,24,1.3,.4),1],[li(ke(.6,.2,71+s),6e3,800),.6,.25]),eshot:s=>Me([Zt(620-s*40,300,.12,.04,2),.3],[Zt(310,160,.12,.05),.6]),warn:()=>Me([Zt(620,640,.16,.2,2),.4],[Zt(780,800,.16,.2,2),.4,.2],[Zt(960,1e3,.22,.25,2),.45,.4]),taken:()=>Me([Zt(880,700,.14,.1,2),.4],[Zt(880,700,.14,.1,2),.4,.18],[Zt(880,600,.2,.12,2),.4,.36]),catch:()=>Cn([72,76,79,84],.25,.1,0,.055),deliver:()=>Cn([67,72,76],.4,.16,0,.09),lost:()=>Cn([67,63,60,55],.5,.2,0,.14),dropped:()=>Zt(1200,500,.3,.12),collect:()=>Me([Zt(600,1800,.25,.12),.7],[Cn([84,88,91],.2,.08,0,.05),.5,.05]),burst:()=>Me([li(ke(1.6,.4,81),9e3,200),1],[Zt(200,30,1.2,.35),1],[rn(ke(.08,.02,82),9e3),1]),extraLife:()=>Cn([72,76,79,84,88],.35,.14,0,.1),playerDie:()=>Me([li(ke(1,.25,91),6e3,200),1],[Zt(700,60,.9,.3,1),.35],[Zt(120,30,.7,.2),.9]),menuMove:()=>Zt(520,500,.06,.02),menuSelect:()=>Cn([72,79],.14,.06,0,.06),menuBack:()=>Cn([67,60],.14,.06,0,.06),radio:()=>Me([rn(ke(.09,.04,101),3500),.5],[Zt(1500,1400,.05,.03,2),.2]),bossWarn:()=>Me([rn(Zt(110,150,.5,.6,1),900),.8],[rn(Zt(110,150,.5,.6,1),900),.8,.6],[rn(Zt(110,165,.7,.8,1),900),.8,1.2]),phase:()=>Me([li(ke(1.4,.4,111),3e3,200),1],[Zt(60,180,1,.5,1),.3],[Zt(90,28,1,.3),1]),column:s=>Me([li(ke(.9,.3,121+s),800,2500),1],[Zt(70,40,.6,.2),.7]),dash:()=>or(.5,(s,t)=>{const e=ou(131);let n=0;for(let i=0;i<t;i++){const r=i/t,a=1-Math.exp(-Pn*(400+5e3*Math.sin(r*Math.PI))/Le);n+=(e()-n)*a,s[i]=n*Math.sin(r*Math.PI)}}),grab:()=>Me([Zt(200,420,.3,.3,1),.3],[Zt(205,430,.3,.3,1),.3]),dig:()=>li(ke(.6,.2,141),500,1800),swap:()=>Me([Zt(400,1200,.25,.15),.5],[Zt(1200,400,.25,.15),.5,.1]),secret:()=>Cn([76,79,83,86,91],.5,.2,0,.09),wave:()=>Cn([62,69],.2,.09,0,.08),chainBreak:()=>Zt(500,200,.2,.08,2),hum:()=>or(1,(s,t)=>{for(let e=0;e<t;e++){const n=e/Le;s[e]=(Math.sin(n*80*Pn)*.6+Math.sin(n*160*Pn)*.3+Math.sin(n*241*Pn)*.15+Math.sin(n*400*Pn)*.06)*(.8+.2*Math.sin(n*7*Pn))}})};for(let s=0;s<10;s++){const t=[57,64,52,60,50,69,72,66,45,48][s],e=[[0,7],[0,3,7],[0,-5],[0,5,0],[0,1,0],[7,0,7,0],[12,0],[0,6],[0,0,-7],[0,3,6,9]][s];cu["entry"+s]=()=>Cn(e.map(n=>t+n),.2,.09,s%3,.09)}const Hv=["shot","shotStrong","shotWide","shotHoming","hit","deflect","boom","bigBoom","eshot","column"],Gv={shot:.32,shotStrong:.4,shotWide:.3,shotHoming:.28,hit:.3,deflect:.25,boom:.7,bigBoom:1,eshot:.3,warn:.5,hum:.12,menuMove:.4,menuSelect:.5,menuBack:.5,radio:.35};function Vv(s){const t=60/s.bpm,e=t*4,n=8,i=Math.floor(n*e*Le),r=t/4,a=[new Float32Array(i),new Float32Array(i),new Float32Array(i)],o=(p,M=0)=>s.root+s.scale[(p%7+7)%7]+12*(Math.floor(p/7)+M),l=(p,M,S,y)=>{let D=Math.floor(M*Le);for(let C=0;C<S.length;C++)p[(D+C)%i]+=S[C]*y},c=(p,M,S,y,D,C,E=.004)=>rn(or(M+y,(R,_)=>{const x=Yo(p);let T=0,U=.3;for(let F=0;F<_;F++){const H=F/Le,X=1+D*Math.sin(H*5.6*Pn)*Math.min(1,H*3);T+=x*X/Le,U+=x*X*(1+E)/Le;const W=H<S?H/S:H>M?Math.max(0,1-(H-M)/y):1;R[F]=(T%1*2-1+(U%1*2-1))*.5*W}}),C),h=Me([Zt(105,58,.3,.11),1],[rn(ke(.03,.008,3),1500),.6]),u=Me([rn(ke(.06,.016,4),7e3),.7],[Zt(980,900,.07,.02),.5]),f=rn(ke(.04,.012,5),5e3),d=ke(.03,.01,6),g=new Map,v=(p,M)=>(g.has(p)||g.set(p,M()),g.get(p));for(let p=0;p<n;p++){const M=s.chords[p],S=p*e,y=[M,M+2,M+4];for(const _ of y)l(a[0],S,v("pad"+_,()=>c(o(_,0),e*.92,.35,.5,.004,1400)),.2);l(a[0],S,v("bass"+M,()=>c(o(M,-2),e*.9,.1,.4,0,500)),.3);for(let _=0;_<16;_+=8)l(a[0],S+_*r,h,.45);if((s.layers||3)===1){const _=s.drums[p%2];for(let x=0;x<16;x++)_[x]==="k"&&l(a[0],S+x*r,f,.25)}const D=s.drums[p%2];for(let _=0;_<16;_++){const x=D[_],T=S+_*r+(_%2?.006:0);x==="D"?l(a[1],T,h,.75):x==="t"||x==="K"?l(a[1],T,u,.5):x==="k"&&l(a[1],T,f,.4)}const C=s.ost,E=(C.length===4,8);for(let _=0;_<E;_++){const x=C[_%C.length];if(x===".")continue;const T=M+ +x;l(a[1],S+_*t/2,v("piz"+T,()=>c(o(T,0),.09,.005,.12,0,2400)),.3)}for(let _=0;_<16;_++)l(a[2],S+_*r,d,_%4===2?.3:.14);for(let _=0;_<4;_++)l(a[2],S+_*t,v("stab"+M,()=>c(o(M,-1),.16,.01,.1,0,900)),.35);const R=s.mel[p];for(let _=0;_<8;_++){const x=R[_];if(x==="."||x==="-")continue;let T=1;for(;_+T<8&&R[_+T]==="-";)T++;const U="ld"+x+"_"+T;l((s.layers||3)===1?a[0]:a[2],S+_*t/2,v(U,()=>c(o(+x,1),T*t/2*.9,.03,.15,.006,3200)),(s.layers||3)===1?.22:.3)}}const m=Math.floor(t*.75*Le);for(const p of a){for(let S=0;S<2;S++)for(let y=0;y<i;y++)p[(y+m)%i]+=p[y]*s.echo*.35;let M=0;for(let S=0;S<i;S++)M=Math.max(M,Math.abs(p[S]));if(M>.95)for(let S=0;S<i;S++)p[S]*=.95/M}return{L:a,bar:e,len:n*e}}class Wv{constructor(){this.ctx=null,this.vol={music:.7,sfx:.8,voice:.8,menu:.7},this.buf={},this.themes={},this.cur=null,this.level=0,this.last={},this.echoT=.15}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t({sampleRate:Le});this.master=e.createGain(),this.master.gain.value=dr.master;const n=e.createDynamicsCompressor();n.threshold.value=-8,n.ratio.value=12,n.attack.value=.003,n.release.value=.2,this.master.connect(n),n.connect(e.destination),this.bus={};for(const a of["music","sfx","voice","menu"])this.bus[a]=e.createGain(),this.bus[a].connect(this.master);this.echo=e.createDelay(1),this.echo.delayTime.value=this.echoT;const i=e.createGain();i.gain.value=.28;const r=e.createBiquadFilter();if(r.type="lowpass",r.frequency.value=2400,this.echoIn=e.createGain(),this.echoIn.gain.value=.22,this.echoIn.connect(this.echo),this.echo.connect(r),r.connect(i),i.connect(this.echo),r.connect(this.bus.sfx),this.applyVol(),this.pending){const a=this.pending;this.pending=null,this.music(a)}}applyVol(){if(this.ctx)for(const t in this.bus)this.bus[t].gain.value=this.vol[t]*(t==="music"&&this.duck?dr.musicDuck:1)}setVol(t){Object.assign(this.vol,t),this.applyVol()}setEcho(t){this.echoT=t,this.echo&&(this.echo.delayTime.value=Math.max(.03,t))}get(t){if(!this.buf[t]){const n=cu[t];if(!n)return null;const i=Hv.includes(t)?dr.variants:1;this.buf[t]=[];for(let r=0;r<i;r++){const a=zv(n(r)),o=this.ctx.createBuffer(1,a.length,Le);o.copyToChannel(a,0),this.buf[t].push(o)}}const e=this.buf[t];return e[Math.floor(Math.random()*e.length)]}warm(t){if(this.ctx)for(const e of t)this.get(e)}play(t,e={}){if(!this.ctx)return;const n=this.ctx.currentTime,i=e.gap===void 0?.035:e.gap;if(this.last[t]&&n-this.last[t]<i)return;this.last[t]=n;const r=this.get(t);if(!r)return;const a=this.ctx.createBufferSource();a.buffer=r,a.playbackRate.value=(e.pitch||1)*(1+(Math.random()*2-1)*dr.sfxPitchVar);const o=this.ctx.createGain();o.gain.value=(Gv[t]||.55)*(e.vol||1),a.connect(o);const l=this.bus[e.bus||"sfx"];if(e.pan!==void 0&&this.ctx.createStereoPanner){const c=this.ctx.createStereoPanner();c.pan.value=Math.max(-1,Math.min(1,e.pan)),o.connect(c),c.connect(l),e.bus||c.connect(this.echoIn)}else o.connect(l),e.bus||o.connect(this.echoIn);a.start()}hum(t){if(!this.ctx)return;if(!this.humSrc){const n=this.humSrc=this.ctx.createBufferSource();n.buffer=this.get("hum"),n.loop=!0,this.humGain=this.ctx.createGain(),this.humGain.gain.value=0,n.connect(this.humGain),this.humGain.connect(this.bus.sfx),n.start()}const e=this.ctx.currentTime;this.humSrc.playbackRate.setTargetAtTime(.7+t*.9,e,.1),this.humGain.gain.setTargetAtTime(t<0?0:.05+t*.1,e,.1)}music(t,e){if(!this.ctx){this.pending=t;return}if(e!==void 0&&(this.level=e),this.cur&&this.cur.id===t){this.intensity(this.level);return}const n=this.ctx.currentTime;if(this.cur){const l=this.cur;for(const c of l.g)c.gain.setTargetAtTime(0,n,.25);setTimeout(()=>l.src.forEach(c=>{try{c.stop()}catch{}}),1500)}if(!t){this.cur=null;return}if(!this.themes[t]){const l=Vv(rh[t]);l.b=l.L.map(c=>{const h=this.ctx.createBuffer(1,c.length,Le);return h.copyToChannel(c,0),h}),this.themes[t]=l}const i=this.themes[t],r=[],a=[],o=n+.08;for(let l=0;l<3;l++){const c=this.ctx.createBufferSource();c.buffer=i.b[l],c.loop=!0;const h=this.ctx.createGain();h.gain.value=0,c.connect(h),h.connect(this.bus.music),c.start(o),r.push(c),a.push(h)}this.cur={id:t,src:r,g:a,t0:o,bar:i.bar},this.intensity(this.level,!0)}intensity(t,e){if(this.level=t,!this.cur)return;const n=this.cur,i=this.ctx.currentTime,r=Math.max(0,i-n.t0),a=e?i:n.t0+Math.ceil(r/n.bar)*n.bar,o=[.9,t>=1?.85:0,t>=2?.8:0];for(let l=0;l<3;l++)n.g[l].gain.setTargetAtTime(o[l],a,.12)}speak(){this.play("radio",{bus:"voice",gap:.2}),this.ctx&&(this.duck=!0,this.applyVol(),clearTimeout(this.duckT),this.duckT=setTimeout(()=>{this.duck=!1,this.applyVol()},1800))}ui(t){this.play(t,{bus:"menu",gap:.02})}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}}const xi=typeof window<"u"?window.rr9native:null,Sl={},Xv=!!xi;async function ja(s){try{if(xi)return jc(await xi.load(s));const t=localStorage.getItem("rr9_"+s);return t?jc(JSON.parse(t)):null}catch{return Sl[s]||null}}async function Ka(s,t){t.v=mu,t.saved=Date.now(),Sl[s]=t;try{return xi?await xi.save(s,t):(localStorage.setItem("rr9_"+s,JSON.stringify(t)),!0)}catch{return!1}}async function qv(s){delete Sl[s];try{if(xi)return await xi.erase(s);localStorage.removeItem("rr9_"+s)}catch{}}function jc(s){return s?(s.v||(s.v=1),s):null}const Ai=xi,Vt=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},nn=s=>Math.round(s).toLocaleString("en-US"),Kc=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"),Jc=s=>s>=3600?(s/3600).toFixed(1)+" h":Math.round(s/60)+" min",Ja=["easy","normal","hard","brutal"],Qc=["bolt","wide","strong","homing"],cs=(s,t,e)=>s[(s.indexOf(t)+e+s.length)%s.length];function Yv(s=1,t=9,e=7){let n=s*9301+49297,i=()=>(n=(n*9301+49297)%233280,n/233280),r="";const a=[i()*6,i()*6,i()*6];for(let o=0;o<t;o++){let l="";for(let c=0;c<=100;c+=2){const h=18+o*9+Math.sin(c*.09+a[0]+o*.25)*(7-o*.3)+Math.sin(c*.21+a[1])*2.5+Math.sin(c*.045+a[2]+o*.1)*6;l+=(c?"L":"M")+c+" "+h.toFixed(1)}r+=`<path d="${l}" fill="none" stroke="#F5F5F0" stroke-opacity="${(.34-o*.025).toFixed(2)}" stroke-width="0.35" vector-effect="non-scaling-stroke"/>`}for(let o=0;o<e;o++)r+=`<circle cx="${(8+i()*84).toFixed(1)}" cy="${(30+i()*55).toFixed(1)}" r="0.9" fill="#F0643C"/>`;return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">${r}</svg>`)}")`}class $v{constructor(t,e){this.root=t,this.app=e,this.stack=[],this.cur=null,this.subQ=[],this.subT=0,document.documentElement.style.setProperty("--contour",Yv(3)),this.menuLayer=Vt("div"),this.menuLayer.style.cssText="position:absolute;inset:0;pointer-events:none",t.appendChild(this.menuLayer),this.buildHud(),this.loadEl=Vt("div","",`<div class="t" style="font-size:2rem">RIDGE RUNNER <span style="color:var(--ember)">NINE</span></div><div>${z.loading}</div><div class="dots"><i></i><i></i><i></i></div>`),this.loadEl.id="load",t.appendChild(this.loadEl)}loading(t){this.loadEl.classList.toggle("hide",!t)}applyText(){document.documentElement.style.setProperty("--ts",this.app.settings.textScale||1)}open(t,e){e&&(this.stack.length=0),this.stack.push({fn:t,focus:0}),this.render()}back(){this.cur&&this.cur.back&&(this.app.audio.ui("menuBack"),this.cur.back())}pop(){this.stack.pop(),this.stack.length?this.render():this.close()}close(){this.stack.length=0,this.menuLayer.innerHTML="",this.menuLayer.style.pointerEvents="none",this.cur=null}get active(){return!!this.cur}render(){const t=this.stack[this.stack.length-1];if(!t)return this.close();const e=t.fn();for(this.cur=e,this.menuLayer.innerHTML="",this.menuLayer.style.pointerEvents="auto",this.menuLayer.appendChild(e.el),e.rows=e.rows||[],t.focus=Math.min(t.focus,Math.max(0,e.rows.length-1));e.rows[t.focus]&&e.rows[t.focus].off&&t.focus<e.rows.length-1;)t.focus++;e.rows.forEach((n,i)=>{n.el&&(n.el.classList.add("ui-click"),n.el.addEventListener("mouseenter",()=>{this.app.input.device!=="pad"&&this.focus(i,!0)}),n.el.addEventListener("pointerdown",r=>{this.focus(i,!0),n.el.classList.add("pressed")}),n.el.addEventListener("pointerup",r=>{n.el.classList.remove("pressed"),n.adj&&r.target.dataset.d?this.adjust(+r.target.dataset.d):this.ok()}))}),this.focus(t.focus,!0)}focus(t,e){const n=this.cur,i=this.stack[this.stack.length-1];if(!n||!n.rows.length)return;i.focus=t,n.rows.forEach((a,o)=>a.el&&a.el.classList.toggle("focus",o===t));const r=n.rows[t];r.el&&r.el.scrollIntoView({block:"nearest"}),n.descEl&&(n.descEl.textContent=(typeof r.desc=="function"?r.desc():r.desc)||""),e||this.app.audio.ui("menuMove")}move(t){const e=this.cur,n=this.stack[this.stack.length-1];if(!e||!e.rows.length)return;let i=n.focus;for(let r=0;r<e.rows.length&&(i=(i+t+e.rows.length)%e.rows.length,!!e.rows[i].off);r++);this.focus(i)}ok(){const t=this.cur,e=this.stack[this.stack.length-1];if(!t)return;if(t.any){t.any();return}const n=t.rows[e.focus];!n||n.off||(this.app.audio.ui("menuSelect"),n.on?n.on():n.adj&&(n.adj(1),this.refresh()))}adjust(t){const e=this.cur,n=this.stack[this.stack.length-1];if(!e)return;const i=e.rows[n.focus];i&&i.adj&&!i.off?(i.adj(t),this.app.audio.ui("menuMove"),this.refresh()):e.tab&&e.tab(t)}refresh(){const t=this.stack[this.stack.length-1];if(t){const e=t.focus,n=this.cur&&this.cur.rowsEl?this.cur.rowsEl.scrollTop:0;this.render(),this.focus(e,!0),this.cur.rowsEl&&(this.cur.rowsEl.scrollTop=n)}}nav(t){if(this.cur)for(const e of t){if(!this.cur)return;if(this.cur.any&&(e==="ok"||e==="back"||e==="pause")){this.cur.any();continue}const n=this.cur.cols?this.cur.cols():1,i=this.stack[this.stack.length-1].focus,r=this.cur.rows.length;if(n>1&&/^(up|down|left|right)$/.test(e)){const a=i+{up:-n,down:n,left:i%n?-1:0,right:i%n<n-1?1:0}[e];a>=0&&a<r&&a!==i&&this.focus(a);continue}e==="up"?this.move(-1):e==="down"?this.move(1):e==="left"?this.adjust(-1):e==="right"?this.adjust(1):e==="ok"?this.ok():(e==="back"||e==="pause")&&this.back()}}list(t,e,n={}){const i=Vt("div","screen"+(n.cls?" "+n.cls:"")),r=Vt("div","panel"+(n.wide?" wide":""));if(i.appendChild(r),t&&r.appendChild(Vt("h2","",t)),n.tabs){const c=Vt("div","tabs");n.tabs.names.forEach((h,u)=>{const f=Vt("div","tab ui-click"+(u===n.tabs.i?" on":""),h);f.addEventListener("pointerup",()=>n.tabs.set(u)),c.appendChild(f)}),r.appendChild(c)}n.head&&r.appendChild(n.head);const a=Vt("div","rows");r.appendChild(a);for(const c of e){if(c.node){a.appendChild(c.node);continue}const h=typeof c.off=="function"?c.off():c.off;c.off=h;const u=Vt("div","row"+(h?" off":"")+(c.chosen?" chosen":""));if(u.appendChild(Vt("span","",c.label)),c.value){const f=Vt("span","v");f.innerHTML=(c.adj?'<span class="arr" data-d="-1">◀</span>':"")+c.value()+(c.adj?'<span class="arr" data-d="1">▶</span>':""),u.appendChild(f)}c.el=u,a.appendChild(u)}const o=Vt("div","desc");return n.noDesc||r.appendChild(o),{el:i,rows:e.filter(c=>!c.node),descEl:o,rowsEl:a,back:n.back===void 0?()=>this.pop():n.back,tab:n.tabs?c=>n.tabs.set((n.tabs.i+c+n.tabs.names.length)%n.tabs.names.length):null}}confirm(t,e){this.open(()=>this.list(t,[{label:z.no,on:()=>this.pop()},{label:z.yes,on:()=>{this.stack.pop(),e()}}],{noDesc:!0}))}title(){const t=this.app,e=Vt("div","screen clear title"),n=Vt("div","col");e.appendChild(n),n.appendChild(Vt("div","logo","RIDGE<br>RUNNER <b>NINE</b>")),n.appendChild(Vt("div","strip")),n.appendChild(Vt("div","tag",z.tagline));const i=t.slot.cont,r=[{label:i?`${z.cont} · ${Ee[i.zone].name}`:z.start,on:()=>i?t.resumeRun():t.startRun({mode:"campaign"})},{label:z.modes,on:()=>this.open(()=>this.modes())},{label:z.loadout,on:()=>this.open(()=>this.loadout())},{label:z.scores,on:()=>this.open(()=>this.scores())},{label:z.logbook,on:()=>this.open(()=>this.logbook())},{label:z.settings,on:()=>this.open(()=>this.settings())},{label:z.pilots,on:()=>this.open(()=>this.pilots())},{label:z.credits,on:()=>this.open(()=>this.credits())}];t.isApp?r.push({label:z.quit,on:()=>t.quit()}):t.from&&r.push({label:t.from==="dos"?z.backDos:z.backLib,on:()=>t.leave()});for(const a of r)a.el=Vt("div","row"),a.el.appendChild(Vt("span","",a.label)),n.appendChild(a.el);return e.appendChild(Vt("div","foot",`${nh} · v${ih} · ${z.pilot} ${t.settings.slot}${t.slot.stats.oneCredit?" · ★":""}`)),{el:e,rows:r,back:null,cols:()=>getComputedStyle(n).display==="grid"?2:1}}modes(){const t=this.app,e=t.settings,n=t.sel;return this.list(z.modes,[{label:z.difficulty,value:()=>z.diffNames[e.difficulty],adj:i=>{e.difficulty=cs(Ja,e.difficulty,i),t.saveSettings()},desc:()=>z.diffDesc[e.difficulty]},{label:z.newGame,on:()=>t.startRun({mode:"campaign"}),desc:z.modeDesc.campaign},{label:z.endless,on:()=>t.startRun({mode:"endless"}),desc:z.modeDesc.endless},{label:z.score,value:()=>Ee[n.zone].name,adj:i=>{n.zone=(n.zone+i+5)%5},on:()=>t.startRun({mode:"score",zone:n.zone}),desc:z.modeDesc.score},{label:z.bossrush,on:()=>t.startRun({mode:"bossrush"}),off:!t.unlocked("bossrush"),desc:()=>t.unlocked("bossrush")?z.modeDesc.bossrush:z.lockedBy+t.goalName(Vr.bossrush),value:()=>t.unlocked("bossrush")?"":z.locked},{label:z.back,on:()=>this.pop()}])}loadout(){const t=this.app,e=t.settings;return this.list(z.loadout,[{label:z.craft,value:()=>z.crafts[e.loadout],adj:n=>{e.loadout=e.loadout==="swift"&&t.unlocked("packhorse")?"packhorse":"swift",t.saveSettings()},desc:()=>z.craftDesc[e.loadout]+(t.unlocked("packhorse")?"":" · Packhorse: "+z.lockedBy+t.goalName(Vr.packhorse))},{label:z.weapon,value:()=>z.weapons[e.weapon],adj:n=>{for(let i=0;i<4&&(e.weapon=cs(Qc,e.weapon,n),!(e.weapon==="bolt"||t.unlocked(e.weapon)));i++);t.saveSettings()},desc:()=>z.weaponDesc[e.weapon]+" "+Qc.filter(n=>n!=="bolt"&&!t.unlocked(n)).map(n=>`${z.weapons[n]}: ${t.goalName(Vr[n])}.`).join(" ")},{label:z.start,on:()=>t.startRun({mode:"campaign"})},{label:z.back,on:()=>this.pop()}])}scores(){const t=this.app,e=t.sel,n=[["campaign",z.campaign],["endless",z.endless],["bossrush",z.bossrush],...Ee.map((o,l)=>["score"+l,z.score+" · "+o.name])],i=n[e.table%n.length][0]+"_"+e.tdiff,r=t.scoresData.tables[i]||[],a=Vt("table","score-table");for(let o=0;o<10;o++){const l=r[o],c=Vt("tr",l&&l===t.lastEntry?"me":"");c.innerHTML=`<td>${o+1}</td><td>${l?l.name+(l.p2?" +P2":""):"—"}</td><td>${l?nn(l.score):""}</td><td>${l&&l.note||""}</td>`,a.appendChild(c)}return this.list(z.scores,[{label:"Table",value:()=>n[e.table%n.length][1],adj:o=>{e.table=(e.table+o+n.length)%n.length}},{label:z.difficulty,value:()=>z.diffNames[e.tdiff],adj:o=>{e.tdiff=cs(Ja,e.tdiff,o)}},{node:a},{label:z.back,on:()=>this.pop()}],{noDesc:!0})}logbook(){const t=this.app,e=t.slot.stats,n=[],i=Pi.filter(a=>t.slot.goals[a[0]]).length,r=Vt("div","grid2");r.innerHTML=`<span>${z.playtime}</span><span>${Jc(e.playtime||0)}</span><span>Best run</span><span>${nn(e.bestScore||0)}</span><span>${z.stats.catches}</span><span>${nn(e.catches||0)}</span><span>${z.stats.kills}</span><span>${nn(e.kills||0)}</span>`,n.push({label:z.back,on:()=>this.pop()});for(const[a,o,l,c,h]of Pi){const u=!!t.slot.goals[a],f=Math.min(c[1],e[c[0]]||0);n.push({node:Vt("div","goal"+(u?" done":""),`<span class="dot"></span><span><b>${o}</b> · ${l}${c[1]>1?` (${nn(c[0]==="playtime"?f/60:f)}/${nn(c[0]==="playtime"?c[1]/60:c[1])})`:""}${h?`<small>${h}</small>`:""}</span>`)})}n.push({node:Vt("h2","",z.cast)});for(const[a,o]of _u)n.push({node:Vt("div","goal done",`<span class="dot"></span><span><b>${a}</b> · ${o}</span>`)});return n.push({node:Vt("h2","",z.secrets)}),Ee.forEach((a,o)=>n.push({node:Vt("div","goal"+((e.secretList||[]).includes(o)?" done":""),`<span class="dot"></span><span><b>${a.name}</b> · ${(e.secretList||[]).includes(o)?a.secret:"???"}</span>`)})),this.list(`${z.logbook} · ${i}/${Pi.length} ${z.goalsDone}`,n,{wide:!0,head:r,noDesc:!0})}pilots(){const t=this.app,e=[];for(let n=1;n<=3;n++){const i=t.slotsInfo[n];e.push({label:`${z.pilot} ${n}${t.settings.slot===n?" ◆":""}`,chosen:t.settings.slot===n,value:()=>i?`${Jc(i.stats.playtime||0)} · ${Pi.filter(r=>i.goals[r[0]]).length}/${Pi.length}${i.stats.oneCredit?" ★":""}`:z.empty,on:()=>t.useSlot(n),desc:z.use}),e.push({label:`${z.erase} ${z.pilot.toLowerCase()} ${n}`,off:!i,on:()=>this.confirm(z.confirmErase,()=>t.eraseSlot(n))})}return e.push({label:z.back,on:()=>this.pop()}),this.list(z.pilots,e)}credits(){const t=Vt("div","screen"),e=Vt("div","creds",z.creditsLines.map(i=>i?i===i.toUpperCase()?`<div class="big">${i}</div>`:`<div>${i}</div>`:"<br>").join(""));t.appendChild(e),t.appendChild(Vt("div","skip",z.back));const n=()=>this.app.creditsDone();return{el:t,rows:[],back:n,any:n}}cards(t,e){let n=0;const i=Vt("div","screen"),r=Vt("div","card");i.appendChild(r),i.appendChild(Vt("div","skip",z.skip));const a=()=>{r.textContent=t[n],r.animate([{opacity:0},{opacity:1}],{duration:350})};a();const o=()=>{n++,n>=t.length?(clearInterval(l),e()):a()},l=setInterval(o,3400);return{el:i,rows:[],back:()=>{clearInterval(l),e()},any:o}}settings(){const t=this.app,e=t.settings,n=t.sel,i=Object.values(z.tabs),r=n.tab||0,a=()=>{t.saveSettings(),t.applySettings()},o=(h,u,f=!0)=>({label:u,value:()=>(e[h]===void 0?f:e[h])?z.on:z.off,adj:()=>{e[h]=!(e[h]===void 0?f:e[h]),a()}}),l=(h,u)=>({label:u,value:()=>Math.round(e.vol[h]*10)+" / 10",adj:f=>{e.vol[h]=Math.max(0,Math.min(1,Math.round(e.vol[h]*10+f)/10)),a(),h!=="music"&&t.audio.play(h==="menu"?"menuSelect":h==="voice"?"radio":"shot",{bus:h})}});let c;return r===0?c=[{label:z.difficulty,value:()=>z.diffNames[e.difficulty],adj:h=>{e.difficulty=cs(Ja,e.difficulty,h),a()},desc:()=>z.diffDesc[e.difficulty]},o("hints",z.set.hints),o("autoTurn",z.set.autoTurn),o("showHit",z.set.showHit),o("shake",z.set.shake),o("vibration",z.set.vibration),{label:z.set.text,value:()=>Math.round(e.textScale*100)+"%",adj:h=>{e.textScale=Math.max(.8,Math.min(1.5,Math.round((e.textScale+h*.1)*10)/10)),a()}}]:r===1?c=[{label:z.set.quality,value:()=>e.quality==="auto"?`${z.auto} (${Ui[t.view.qName].label})`:Ui[e.quality].label,adj:h=>{e.quality=cs(["auto",...jr],e.quality,h),a(),t.requality()}},o("dynamic",z.set.dynamic),{label:z.set.display,value:()=>z.displays[e.display]+(t.isApp?"":` · ${z.appOnly}`),adj:h=>{e.display=cs(["fullscreen","window","borderless"],e.display,h),a(),t.setDisplay()}},{label:z.set.uncapped,value:()=>e.uncapped?z.uncappedV:z.capped,adj:()=>{e.uncapped=!e.uncapped,a()},desc:"Uncapped applies the next time the Windows app starts."},o("fps",z.set.fps,!1),{label:z.set.bright,value:()=>Math.round(e.bright*100)+"%",adj:h=>{e.bright=Math.max(.6,Math.min(1.6,Math.round((e.bright+h*.1)*10)/10)),a()}}]:r===2?c=[l("music",z.set.music),l("sfx",z.set.sfx),l("voice",z.set.voice),l("menu",z.set.menu)]:r===3?(c=Su.map(h=>({label:bu[h],value:()=>n.capture===h?z.pressKey:(e.keys[h]||[]).map(Cu).join(" / ")+(tr[h]!==void 0?"  ·  "+z.set.padBtn+" "+Tu[e.pad[h]]:""),on:()=>{n.capture=h,this.refresh(),t.input.capture=u=>{if(n.capture=null,u.key&&u.key!=="Escape"){for(const f in e.keys)e.keys[f]=e.keys[f].filter(d=>d!==u.key);e.keys[h]=[u.key,...e.keys[h]||[]].slice(0,2)}else if(u.pad!==void 0&&e.pad[h]!==void 0){for(const f in e.pad)e.pad[f]===u.pad&&(e.pad[f]=e.pad[h]);e.pad[h]=u.pad}a(),this.refresh()}},desc:"Select, then press the new key or controller button."})),c.push({label:z.set.touchMode,value:()=>z.touchModes[e.touchMode],adj:()=>{e.touchMode=e.touchMode==="stick"?"drag":"stick",a()}},o("mouseSteer",z.set.mouseSteer,!1),{label:z.set.resetKeys,on:()=>{e.keys=JSON.parse(JSON.stringify(js)),e.pad=Object.assign({},tr),a(),this.refresh()}})):c=z.helpText.map(h=>({node:Vt("div","goal done",`<span class="dot"></span><span>${h}</span>`)})),c.push({label:z.back,on:()=>this.pop()}),this.list(z.settings,c,{tabs:{names:i,i:r,set:h=>{n.tab=h,this.stack[this.stack.length-1].focus=0,this.render()}},wide:r===3||r===4})}pause(){const t=this.app;return this.list(z.paused,[{label:z.resume,on:()=>t.resume()},{label:z.settings,on:()=>this.open(()=>this.settings())},{label:z.help,on:()=>{t.sel.tab=4,this.open(()=>this.settings())}},{label:z.restart,on:()=>this.confirm(z.confirmRestart,()=>t.restartZone())},{label:z.toTitle,on:()=>this.confirm(z.confirmTitle,()=>t.toTitle())}],{back:()=>t.resume(),noDesc:!0})}results(t){const e=this.app,n=Vt("div");n.innerHTML=`<div class="big" style="color:var(--ember)">${nn(t.score)}</div>${t.record?`<div class="t" style="color:var(--coral)">${z.newRecord}${t.rank?" #"+t.rank:""}</div>`:""}<div class="grid2"><span>${z.stats.zone}</span><span>${t.reached}</span><span>${z.stats.kills}</span><span>${nn(t.kills)}</span><span>${z.stats.catches}</span><span>${nn(t.catches)}</span><span>${z.stats.delivered}</span><span>${nn(t.delivered)}</span><span>${z.stats.lost}</span><span>${nn(t.lost)}</span><span>${z.stats.chain}</span><span>${nn(t.chain)}</span><span>${z.stats.time}</span><span>${Kc(t.time)}</span></div>`+(t.goals.length?`<div class="t" style="margin:0.3rem 0">${z.newGoals}</div>`+t.goals.map(r=>`<div class="goal done"><span class="dot"></span><span><b>${r[1]}</b>${r[4]?" · "+r[4]:""}</span></div>`).join(""):"");const i=[];return t.canContinue&&i.push({label:`${z.continueRun}${t.contLeft<50?` (${t.contLeft} ${z.continuesLeft})`:""}`,on:()=>e.continueRun()}),i.push({label:z.retry,on:()=>e.retry()},{label:z.scores,on:()=>this.open(()=>this.scores())},{label:z.toTitle,on:()=>e.toTitle()}),this.list(t.title,i,{head:n,back:()=>e.toTitle(),noDesc:!0})}buildHud(){const t=this.hud=Vt("div","gone");t.id="hud",this.root.insertBefore(t,this.menuLayer),this.scan=Vt("canvas"),this.scan.id="scan",t.appendChild(this.scan),this.sc=[0,1].map(i=>{const r=Vt("div","sc"+(i?" p2":""));return r.innerHTML='<span class="n">0</span><span class="mult"></span><span class="lives"></span><span class="pips"></span>',t.appendChild(r),{d:r,n:r.children[0],m:r.children[1],l:r.children[2],p:r.children[3],last:{}}}),this.subEl=Vt("div","sub hide"),t.appendChild(this.subEl),this.banEl=Vt("div","banner hide"),t.appendChild(this.banEl),this.warnEl=Vt("div","warn hide"),t.appendChild(this.warnEl),this.hintEl=Vt("div","hint"),t.appendChild(this.hintEl),this.fpsEl=Vt("div","fps"),t.appendChild(this.fpsEl),this.timerEl=Vt("div","timer"),t.appendChild(this.timerEl);const e=this.touchEl=Vt("div","touch");e.innerHTML='<div class="stick"><i></i></div><div data-touch="fire" class="fire">FIRE</div><div data-touch="rev" class="rev">REVERSE</div><div data-touch="burst" class="bst">BURST</div><div data-touch="pause" class="pse">II</div>',t.appendChild(e),this.stickEl=e.children[0];const n=this.app.input.touch;for(const i of e.querySelectorAll("[data-touch]")){const r=i.dataset.touch;i.addEventListener("touchstart",o=>{o.preventDefault(),i.classList.add("act"),r==="fire"?n.fire=!0:r==="rev"?n.rev=!0:r==="burst"?n.burst=!0:this.app.pause()},{passive:!1});const a=o=>{i.classList.remove("act"),r==="fire"&&(n.fire=!1)};i.addEventListener("touchend",a),i.addEventListener("touchcancel",a)}}showHud(t){this.hud.classList.toggle("gone",!t)}say(t,e){this.subQ.push([t,e])}banner(t,e=2.2){this.banEl.textContent=t,this.banEl.classList.remove("hide"),this.banT=e}warn(t,e){const n=Zs[t];this.warnEl.innerHTML=`<div class="w1">${z.warning}</div><div class="w2">${n.name.toUpperCase()}</div><div class="w3">${n.crew}</div>`,this.warnEl.classList.remove("hide"),this.warnT=e?2.2:3.2}hint(t,e=6){this.app.settings.hints!==!1&&(this.hintEl.textContent=t,this.hintT=e)}updateHud(t,e,n,i){const r=this.app,a=r.input.device;if(t.players.forEach((l,c)=>{const h=this.sc[c],u=h.last;h.d.classList.remove("gone"),u.score!==l.score&&(u.score=l.score,h.n.textContent=nn(l.score));const f=Math.min(ht.chain.maxMult,1+Math.floor(l.chain/ht.chain.perStep));u.m!==f&&(u.m=f,h.m.textContent=f>1?"×"+f:"");const d=Math.max(0,l.lives);u.l!==d&&(u.l=d,h.l.innerHTML="<i></i>".repeat(Math.min(8,d))),u.b!==l.burst&&(u.b=l.burst,h.p.innerHTML=[0,1,2].map(g=>`<i class="${g<l.burst?"on":""}"></i>`).join(""))}),t.players.length<2&&this.sc[1].d.classList.add("gone"),this.subT-=n,this.subT<=0)if(this.subQ.length){const[l,c]=this.subQ.shift();this.subEl.innerHTML=`<b>${xu[l]||l}</b>${c}`,this.subEl.classList.remove("hide"),this.subT=1.5+c.length*.045,r.audio.speak(),this.subQ.length>3&&this.subQ.splice(0,this.subQ.length-2)}else this.subEl.classList.add("hide");this.banT>0&&(this.banT-=n,this.banT<=0&&this.banEl.classList.add("hide")),this.warnT>0&&(this.warnT-=n,this.warnT<=0&&this.warnEl.classList.add("hide")),this.hintT>0&&(this.hintT-=n,this.hintT<=0&&(this.hintEl.textContent="")),this.fpsEl.textContent=r.settings.fps?`${i} fps · ${Ui[e.qName].label} · ${Math.round(e.scale*100)}%`:"",this.timerEl.textContent=t.mode==="score"?Kc(Math.max(0,t.timeLeft)):"",this.touchEl.classList.toggle("on",a==="touch");const o=r.input.touch;o.stick!==null?(this.stickEl.style.display="block",this.stickEl.style.left=o.sx*100+"%",this.stickEl.style.top=o.sy*100+"%",this.stickEl.firstChild.style.transform=`translate(${o.mx*6}vh, ${-o.my*6}vh)`):this.stickEl.style.display="none",this.drawScan(t,e)}drawScan(t,e){const n=this.scan,i=n.getBoundingClientRect(),r=Math.min(2,devicePixelRatio||1),a=Math.round(i.width*r),o=Math.round(i.height*r);if(!a)return;(n.width!==a||n.height!==o)&&(n.width=a,n.height=o);const l=n.getContext("2d"),c=ht.worldW,h=(e.camU%c+c)%c,u=v=>(kt(v,h)/c+.5)*a,f=v=>o-4*r-v/26*(o-8*r);l.clearRect(0,0,a,o),l.fillStyle="rgba(28,68,55,0.78)",l.beginPath(),l.roundRect(0,0,a,o,5*r),l.fill(),l.save(),l.clip();for(let v=0;v<4;v++){l.beginPath();for(let m=0;m<=90;m++){const p=h+(m/90-.5)*c,M=f(Zo(t.zi,p)*(1+v*.9)+v*2.2);m?l.lineTo(m/90*a,M):l.moveTo(0,M)}l.strokeStyle=`rgba(245,245,240,${.75-v*.18})`,l.lineWidth=(v?1:1.6)*r,l.stroke()}const d=e.viewW/c*a;l.strokeStyle="rgba(245,245,240,0.9)",l.lineWidth=1.5*r;for(const v of[-1,1]){const m=a/2+(e.camX-e.camU)/c*a+v*d/2;l.beginPath(),l.moveTo(m-v*4*r,2*r),l.lineTo(m,2*r),l.lineTo(m,o-2*r),l.lineTo(m-v*4*r,o-2*r),l.stroke()}const g=Math.sin(performance.now()/90)>0;for(const v of t.enemies){if(!v.counts)continue;const m=u(v.x),p=f(Math.max(0,v.y));l.fillStyle=v.type==="gleaner"&&v.st==="lift"?g?"#fff":"#F58A72":"#F5F5F0",l.beginPath(),l.moveTo(m,p-3*r),l.lineTo(m+2.5*r,p+2*r),l.lineTo(m-2.5*r,p+2*r),l.fill()}if(t.boss){const v=u(t.boss.x),m=f(t.boss.y),p=5*r;l.fillStyle="#F58A72",l.beginPath(),l.moveTo(v,m-p),l.lineTo(v+p,m),l.lineTo(v,m+p),l.lineTo(v-p,m),l.fill();const M=Math.max(0,t.boss.hp/t.boss.hpMax);l.fillStyle="rgba(11,26,22,0.8)",l.fillRect(0,o-4*r,a,4*r),l.fillStyle="#F58A72",l.fillRect(0,o-4*r,a*M,4*r)}for(const v of t.shepherds){if(v.st==="lost")continue;const m=v.st==="held"||v.st==="falling";l.fillStyle=m?g?"#fff":"#F58A72":"#F0643C",l.beginPath(),l.arc(u(v.x),f(v.y+.8),(m?3.2:2.3)*r,0,7),l.fill()}for(const v of t.crates)l.strokeStyle="#ffd24a",l.lineWidth=r,l.strokeRect(u(v.x)-2*r,f(v.y)-2*r,4*r,4*r);for(const v of t.players){if(v.out||!v.alive)continue;const m=u(v.x),p=f(v.y),M=4*r;l.fillStyle=v.i?"#7fe0a8":"#fff",l.beginPath(),l.moveTo(m+v.face*M*1.4,p),l.lineTo(m-v.face*M,p-M*.8),l.lineTo(m-v.face*M,p+M*.8),l.fill()}l.restore()}}const Zv={slot:1,difficulty:"normal",loadout:"swift",weapon:"bolt",quality:"auto",dynamic:!0,display:"fullscreen",uncapped:!1,fps:!1,bright:1,textScale:1,hints:!0,autoTurn:!0,showHit:!0,shake:!0,vibration:!0,mouseSteer:!1,touchMode:"stick",vol:{music:.7,sfx:.8,voice:.8,menu:.7},keys:JSON.parse(JSON.stringify(js)),pad:Object.assign({},tr)},Qa=()=>({stats:{playtime:0},goals:{},cont:null,created:Date.now()}),hs=(s,t)=>{for(const e in t)t[e]&&typeof t[e]=="object"&&!Array.isArray(t[e])&&s[e]&&typeof s[e]=="object"?hs(s[e],t[e]):s[e]=t[e];return s},th=new URLSearchParams(location.search).has("test"),eh=parent!==self?new URLSearchParams(location.search).get("library"):null;class jv{async boot(){this.isApp=Xv,this.from=eh,document.body.classList.toggle("in-lib",eh!==null),this.settings=hs(JSON.parse(JSON.stringify(Zv)),await ja("settings")||{}),this.scoresData=await ja("scores")||{tables:{}},this.slotsInfo={};for(let e=1;e<=3;e++)this.slotsInfo[e]=await ja("slot"+e);if(this.slot=this.slotsInfo[this.settings.slot]||(this.slotsInfo[this.settings.slot]=Qa()),Ai&&Ai.mods)try{for(const e of await Ai.mods())e.T&&hs(ht,e.T),e.ENEMY&&hs(Ke,e.ENEMY),e.SHOT&&hs(qs,e.SHOT),e.BOSSES&&hs(Zs,e.BOSSES)}catch{}this.sel={zone:0,table:0,tdiff:this.settings.difficulty,tab:0},this.audio=new Wv,this.input=new Bv(this.settings),this.ui=new $v(document.getElementById("ui"),this),this.view=new Ov(document.getElementById("game"),{quality:this.settings.quality,shake:!0,showHit:!0,dynamic:!0}),this.applySettings(),this.state="title",this.acc=0,this.last=performance.now(),this.fps=60,this.fpsAcc=0,this.fpsN=0,this.endT=0,addEventListener("resize",()=>this.view.resize());const t=()=>{this.audio.init(),this.audio.setVol(this.settings.vol),this.state==="title"&&!this.audio.cur&&this.audio.music("menu",0)};addEventListener("keydown",t),addEventListener("pointerdown",t),addEventListener("touchstart",t),addEventListener("gamepadconnected",t),this.input.onDevice=e=>{this.state==="play"&&this.showControlHint()},await new Promise(e=>requestAnimationFrame(e)),this.startAttract(),this.ui.open(()=>this.ui.title(),!0),this.ui.loading(!1),th&&(window.rr9bot=Zc),window.rr9ready=!0,th||requestAnimationFrame(e=>this.loop(e))}applySettings(){const t=this.settings,e=this.view;this.audio.setVol(t.vol),e&&(e.opts.shake=t.shake!==!1,e.opts.showHit=t.showHit!==!1,e.opts.dynamic=t.dynamic!==!1,e.opts.exposure=t.bright||1),this.ui.applyText()}saveSettings(){Ka("settings",this.settings)}saveSlot(){Ka("slot"+this.settings.slot,this.slot)}requality(){this.view.setQuality(this.settings.quality),this.view.zoneKey=null,this.sim&&this.view.loadZone(this.sim.zi,this.sim.variant())}setDisplay(){Ai&&Ai.display(this.settings.display)}leave(){this.sim&&!this.attract&&this.mergeStats(),this.saveSlot(),this.saveSettings(),parent.postMessage({type:"library:exit"},location.origin)}quit(){Ai&&Ai.quit()}unlocked(t){return!!this.slot.goals[Vr[t]]}goalName(t){const e=Pi.find(n=>n[0]===t);return e?e[1]:""}useSlot(t){this.settings.slot=t,this.slot=this.slotsInfo[t]||(this.slotsInfo[t]=Qa()),this.unlocked(this.settings.weapon)||(this.settings.weapon="bolt"),this.unlocked("packhorse")||(this.settings.loadout="swift"),this.saveSettings(),this.saveSlot(),this.ui.open(()=>this.ui.title(),!0)}async eraseSlot(t){await qv("slot"+t),this.slotsInfo[t]=null,this.settings.slot===t&&(this.slot=this.slotsInfo[t]=Qa()),this.ui.render()}startAttract(){this.sim=new Dl({mode:"endless",difficulty:"easy",zone:0,seed:Date.now()%9973+1}),this.attract=!0,this.view.clearPools(),this.view.loadZone(0,"day"),this.ui.showHud(!1)}startRun(t){const e=this.settings;if(this.runOpts=Object.assign({mode:"campaign",zone:0,loop:0,difficulty:e.difficulty,continues:0,players:[{loadout:e.loadout,weapon:e.weapon}]},t),this.runOpts.mode==="campaign"&&!t.resume&&!t.noIntro&&(this.slot.cont=null,!this.introSeen)){this.introSeen=!0,this.ui.open(()=>this.ui.cards(yu,()=>this.beginRun()),!0);return}this.beginRun()}resumeRun(){const t=this.slot.cont;this.startRun({mode:"campaign",zone:t.zone,difficulty:t.difficulty,continues:t.continues,resume:t,players:[{loadout:t.loadout,weapon:t.weapon}]})}retry(){this.startRun(Object.assign({},this.runOpts,{noIntro:!0,continues:0,resume:null,zone:this.runOpts.mode==="score"?this.runOpts.zone:0}))}continueRun(){this.startRun(Object.assign({},this.runOpts,{noIntro:!0,resume:null,zone:this.sim.zi,loop:this.sim.loop,continues:this.sim.stats.continues+1}))}restartZone(){this.startRun(Object.assign({},this.runOpts,{noIntro:!0,resume:null,zone:this.sim.zi,loop:this.sim.loop,continues:this.sim.stats.continues}))}async beginRun(){this.ui.close(),this.ui.loading(!0),this.state="loading",this.audio.init(),await new Promise(e=>setTimeout(e,60));const t=this.runOpts;if(t.seed=Date.now()%1e5+7,this.sim=new Dl(t),this.attract=!1,this.input.p2=null,t.resume){const e=this.sim.players[0],n=t.resume;e.score=n.score,e.lives=n.lives,e.power=n.power,e.weapon=n.weapon,e.burst=n.burst,e.nextLife=Math.ceil((n.score+1)/ht.player.extraLifeEvery)*ht.player.extraLifeEvery,this.sim.totalLost=n.totalLost||0}this.snap={bosses:0,time:0,zones:0},this.newGoals=[],this.view.clearPools(),this.view.loadZone(this.sim.zi,this.sim.variant()),this.view.camU=0,this.ui.subQ.length=0,this.ui.showHud(!0),this.ui.loading(!1),this.state="play",this.acc=0,this.endT=0,this.input.playing=!0,this.last=performance.now(),this.zoneAudio(),this.audio.warm(["shot","hit","boom","eshot","warn","catch","deliver","playerDie","burst","collect","bigBoom","bossWarn","phase"]),this.showControlHint();for(const e of this.sim.ev)e.t==="radio"&&this.ui.say(e.who,e.line);this.sim.ev=this.sim.ev.filter(e=>e.t!=="radio"&&e.t!=="zone"),this.ui.banner(Ee[this.sim.zi].name.toUpperCase(),3)}zoneAudio(){const t=Ru[this.sim.zi];this.audio.music(t,0),this.audio.setEcho(rh[t].echo)}showControlHint(){const t=this.input.device;this.ui.hint(t==="pad"?z.hintPad:t==="touch"?z.hintTouch:t==="mouse"?z.hintMouse:z.hintKeys,9)}pause(){this.state==="play"&&(this.state="pause",this.input.playing=!1,this.audio.hum(-1),this.audio.ui("menuSelect"),this.ui.open(()=>this.ui.pause(),!0))}resume(){this.ui.close(),this.state="play",this.input.playing=!0,this.last=performance.now(),this.acc=0}toTitle(){this.mergeStats(),this.saveSlot(),this.state="title",this.input.playing=!1,this.audio.hum(-1),this.audio.music("menu",0),this.startAttract(),this.ui.open(()=>this.ui.title(),!0)}creditsDone(){if(this.afterCredits){const t=this.afterCredits;this.afterCredits=null,t()}else this.ui.pop()}mergeStats(){const t=this.sim;if(!t||this.attract||!this.snap)return;const e=this.slot.stats,n=t.stats,i=this.snap;for(const r of["kills","catches","delivered","bursts","crates","cancelled","deflects","zonesNoLoss","zonesNoDeath"])e[r]=(e[r]||0)+n[r]-(i[r]||0),i[r]=n[r];for(let r=i.bosses;r<n.bosses.length;r++)e["boss_"+n.bosses[r]]=(e["boss_"+n.bosses[r]]||0)+1;i.bosses=n.bosses.length,e.playtime=(e.playtime||0)+n.time-i.time,i.time=n.time,t.players.length>1&&(e.coopZones=(e.coopZones||0)+n.zonesCleared-i.zones),i.zones=n.zonesCleared,e.bestChain=Math.max(e.bestChain||0,n.maxChain),e.bestScore=Math.max(e.bestScore||0,t.totalScore()),t.mode==="endless"&&(e.bestLoop=Math.max(e.bestLoop||0,t.loop)),e.secrets=(e.secretList||[]).length;for(const r of Pi)!this.slot.goals[r[0]]&&(e[r[3][0]]||0)>=r[3][1]&&(this.slot.goals[r[0]]=!0,this.newGoals.push(r),this.state==="play"&&this.ui.banner("LOGBOOK · "+r[1].toUpperCase(),3))}endRun(){const t=this.sim,e=this.slot.stats,n=t.state==="won",i=t.mode,r=t.diffName;this.state="result",this.input.playing=!1,this.audio.hum(-1),this.ui.showHud(!1),n&&i==="campaign"&&(e.clears=(e.clears||0)+1,e["clear_"+r]=(e["clear_"+r]||0)+1,r==="brutal"&&(e.clear_hard=(e.clear_hard||0)+1),t.stats.continues===0&&(e.oneCredit=1),this.slot.cont=null),n&&i==="bossrush"&&(e.rushClears=(e.rushClears||0)+1);const a=(i==="score"?"score"+t.zi:i)+"_"+r,o=this.scoresData.tables[a]=this.scoresData.tables[a]||[],l=t.totalScore(),c=i==="bossrush"?`${t.bossIdx}/10`:Ee[t.zi].name+(t.loop?` · loop ${t.loop+1}`:""),h={name:`${z.pilot} ${this.settings.slot}`,score:l,note:c,date:Date.now(),p2:t.players.length>1};let u=0;l>0&&(o.push(h),o.sort((v,m)=>m.score-v.score),u=o.indexOf(h)+1,o.length>10&&(o.length=10),u>10&&(u=0),this.lastEntry=h,Ka("scores",this.scoresData)),i==="score"&&u===1&&(e.attackList=Array.from(new Set([...e.attackList||[],t.zi])),e.attackZones=e.attackList.length),this.mergeStats(),this.saveSlot(),this.sel.table=["campaign","endless","bossrush"].indexOf(i),this.sel.table<0&&(this.sel.table=3+t.zi),this.sel.tdiff=r;const f=t.diff.continues-t.stats.continues,d={title:n?i==="score"?z.timeUp:i==="bossrush"?z.rushWon:z.won:z.gameOver,score:l,record:u>0&&u<=3,rank:u,reached:c,kills:t.stats.kills,catches:t.stats.catches,delivered:t.stats.delivered,lost:t.stats.lost,chain:t.stats.maxChain,time:t.stats.time,goals:this.newGoals.slice(),canContinue:!n&&i==="campaign"&&f>0,contLeft:f},g=()=>{this.audio.music(n?"victory":"menu",0),this.ui.open(()=>this.ui.results(d),!0)};n&&i==="campaign"?(this.audio.music("victory",0),this.ui.open(()=>this.ui.cards(Mu,()=>{this.afterCredits=g,this.ui.open(()=>this.ui.credits(),!0)}),!0)):g()}handle(t){const e=this.sim,n=this.audio,i=this.view,r=a=>a.x===void 0?0:(i.toScreen(a.x,a.y||0)[0]-.5)*1.6;for(const a of t)switch(a.t){case"shot":n.play(a.k==="wide"?"shotWide":a.k==="strong"?"shotStrong":a.k==="homing"?"shotHoming":"shot",{pan:r(a),gap:.07});break;case"hit":n.play("hit",{pan:r(a),vol:.7});break;case"hitWeak":n.play("hit",{pan:r(a),pitch:1.35});break;case"deflect":n.play("deflect",{pan:r(a),gap:.08}),!this.saidShield&&e.stats.deflects>12&&(this.saidShield=!0,this.ui.hint(z.hintShield));break;case"kill":n.play(a.r>1.2?"bigBoom":"boom",{pan:r(a),vol:.5+a.r*.3}),this.input.rumble(0,.25,70);break;case"boom":n.play("boom",{pan:r(a)});break;case"eshot":n.play("eshot",{pan:r(a),gap:.06});break;case"warn":case"bossTell":case"columnsTell":n.play("warn",{pan:r(a),gap:.2});break;case"entry":n.play("entry"+gu.indexOf(a.type),{vol:.8});break;case"taken":n.play("taken"),this.saidCatch||(this.saidCatch=!0,this.ui.hint(z.hintCatch,7));break;case"grab":n.play("grab",{pan:r(a)});break;case"dropped":n.play("dropped",{pan:r(a)});break;case"catch":n.play("catch"),this.input.rumble(a.i,.3,80),this.saidDeliver||(this.saidDeliver=!0,this.ui.hint(z.hintDeliver,6));break;case"deliver":n.play("deliver");break;case"lost":n.play("lost");break;case"landed":n.play("hit",{pitch:.6,vol:.5});break;case"collect":n.play("collect");break;case"crateDrop":this.saidCrate||(this.saidCrate=!0,this.ui.hint(z.hintCrate,6));break;case"burst":n.play("burst"),this.input.rumble(a.i,.9,300);break;case"burstGain":n.play("collect",{pitch:1.4});break;case"extraLife":n.play("extraLife");break;case"playerDie":n.play("playerDie"),this.input.rumble(a.i,1,350);break;case"shieldPop":n.play("deflect",{pitch:.6}),this.input.rumble(a.i,.6,150);break;case"bossWarn":n.play("bossWarn",{bus:"sfx"}),this.ui.warn(a.id,a.mini),a.mini?n.intensity(2):n.music("danger",0);break;case"bossIn":e.boss.def.mini||n.music("danger",0);break;case"phase":n.play("phase"),n.intensity(a.phase),this.input.rumble(0,.8,300);break;case"bossDie":n.play("bigBoom",{vol:1.2}),n.play("phase"),this.input.rumble(0,1,500),this.zoneAudio();break;case"flee":n.play("swap"),this.zoneAudio();break;case"column":n.play("column",{pan:r(a),gap:.1});break;case"dash":n.play("dash",{pan:r(a)});break;case"dig":case"burst_up":n.play("dig",{pan:r(a)});break;case"swap":n.play("swap");break;case"secret":n.play("secret");{const o=this.slot.stats;o.secretList=Array.from(new Set([...o.secretList||[],a.zi])),this.ui.banner("SECRET FOUND · +5,000",3)}break;case"wave":e.mode!=="bossrush"&&(this.ui.banner(`${z.waveN.toUpperCase()} ${a.n}`,1.6),n.play("wave")),n.intensity(1);break;case"chainBreak":n.play("chainBreak");break;case"respawn":n.play("collect",{pitch:.7});break;case"mine":n.play("eshot",{pitch:.5});break;case"roller":n.play("dig",{pitch:.7});break;case"radio":this.ui.say(a.who,a.line);break;case"zoneClear":this.ui.banner(`${Ee[a.zi].name.toUpperCase()} ${z.zoneClear.toUpperCase()} · ${a.safe}/${a.total} ${z.safe.toUpperCase()}`,4),n.play("extraLife"),n.intensity(0),this.mergeStats(),this.saveSlot();break;case"zone":this.pendingZone=!0;break;case"autosave":if(e.mode==="campaign"){const o=e.players[0];this.slot.cont={zone:e.zi,difficulty:e.diffName,score:o.score,lives:Math.max(0,o.lives),power:o.power,weapon:o.weapon,burst:o.burst,continues:e.stats.continues,loadout:o.loadout,totalLost:e.totalLost},this.saveSlot()}break;case"join":this.ui.banner(z.joined,2),n.play("extraLife");break;case"captives":this.ui.banner("CATCH THEM ALL",4);break}}loop(t){this.frame(t),requestAnimationFrame(e=>this.loop(e))}frame(t){const e=t-this.last,n=Math.min(.1,e/1e3);this.last=t;const i=this.input,r=this.sim,a=this.view,o=ht.dt;this.fpsAcc+=e,this.fpsN++,this.fpsAcc>500&&(this.fps=Math.round(1e3*this.fpsN/this.fpsAcc),this.fpsAcc=0,this.fpsN=0),i.poll(n);const l=i.menu();if(this.state==="play"){i.blurred&&(i.blurred=!1,this.pause());const c=(u,f)=>{const d=r.players[0],g=a.toWorld(u,f),v=kt(g[0],d.x),m=g[1]-d.y;return Math.hypot(v,m)<.4?[0,0]:[Math.max(-1,Math.min(1,v/2.5)),Math.max(-1,Math.min(1,m/2.5))]};i.joinReq&&r.players.length<2&&r.mode!=="score"&&(i.p2=i.joinReq==="keys"?{dev:"keys",pad:-1}:{dev:"pad",pad:i.joinReq==="pad1"?1:0},r.addPlayer({loadout:"swift"}));const h=i.frame(r.players.length,c);if(h.some(u=>u.pause)||l.includes("pause")||l.includes("back")&&i.keyPressed("pause"))this.pause();else{let u=1;r.hitstop>0?(r.hitstop-=n,u=0):r.slow>0&&(r.slow-=n,u=.3),this.acc+=n*u;let f=!0;for(;this.acc>=o;)if(r.step(o,h),this.acc-=o,f){f=!1;for(const v of h)v.rev=v.burst=!1}const d=r.players[0];if(this.audio.hum(d&&d.alive?Math.hypot(d.vx,d.vy)/ht.player.speed:-1),!r.boss&&r.dir.phase==="wave"){const v=r.shepherds.some(m=>m.st==="held"||m.st==="falling")||r.enemies.length>9||d.lives===0;(v?2:1)!==this.audio.level&&this.audio.intensity(v?2:1)}const g=r.ev;this.handle(g),this.pendingZone&&(this.pendingZone=!1,a.clearPools(),a.loadZone(r.zi,r.variant()),this.zoneAudio(),this.ui.banner(Ee[r.zi].name.toUpperCase()+(r.loop?` · ${r.variant().toUpperCase()}`:""),3),this.last=performance.now()),a.sync(r,n*(u||1e-4),g),r.ev=[],this.ui.updateHud(r,a,n,this.fps),r.state!=="play"&&(this.endT+=n,this.endT>(r.state==="won"?2.5:1.8)&&this.endRun())}}else if(this.ui.nav(l),this.state==="title"&&this.attract&&r){this.acc+=n;let c=0;for(;this.acc>=o&&c++<12;){for(const h of r.players)h.inv=1,h.lives=3;r.step(o,r.players.map(h=>Zc(r,h))),this.acc-=o}r.ev.some(h=>h.t==="zone")&&(a.clearPools(),a.loadZone(r.zi,r.variant())),a.sync(r,n,r.ev.filter(h=>h.t!=="radio")),r.ev=[]}a.render(),this.state==="play"&&a.tune(e),i.endFrame()}}const hu=new jv;window.rr9=hu;hu.boot();console.info(`${pu} ${ih}. ${nh}`);
