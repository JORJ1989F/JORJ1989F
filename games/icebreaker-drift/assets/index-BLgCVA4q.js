(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={world:{w:96,h:60},view:{h:28,hMax:37,hBoss:34,lead:.32},step:1/120,ship:{turnTap:120,turnMax:235,turnRamp:.2,thrust:13,cap:15,drag:.07,hitR:.42,bodyR:1,respawn:1.1,safe:2.4,fireRate:8,shotSpeed:38,shotLife:.72,driftAngle:48,driftSpeed:5.5,driftDamage:1.5,driftScore:1.5},jump:{dist:9.5,recharge:7.5,safe:.55,saveWindow:.42,saveRefund:.5,clear:3.2},brink:{ttc:.24,scale:.4,time:.34,cool:5},chain:{hold:2,perMult:8,maxMult:16},shave:{gap:1.05,score:25,charge:.07,minSpeed:3},drops:{every:[40,60],life:14},lives:3,maxLives:6,extraShip:25e4,continues:3,rocks:{r:[0,.85,1.6,2.9,4.6],hp:[0,1,2,4,12],score:[0,130,70,40,300],push:[0,0,5.4,3.4,2.6],cleanCut:.26,kinds:{ice:{hp:1},slab:{hp:1.2},geode:{hp:1},iron:{hp:2.4},magnet:{hp:1.2},crystal:{hp:.8},ember:{hp:1},wreck:{hp:1.3}}},foes:{gnat:{r:.75,hp:1,score:120,speed:11},hauler:{r:1.9,hp:12,score:500,speed:4.2},lancer:{r:1.1,hp:5,score:350,speed:9},warden:{r:1.5,hp:14,score:600,speed:6.5},sting:{r:.95,hp:3,score:400,speed:8},clamp:{r:1,hp:4,score:300,speed:23},welder:{r:1.25,hp:7,score:450,speed:5.5},siphon:{r:1.4,hp:8,score:450,speed:10},howler:{r:2.1,hp:24,score:900,speed:3.6},coremite:{r:.8,hp:3,score:350,speed:7},magpie:{r:1.6,hp:58,score:4e3,speed:13},stone:{r:5.4,hp:95,score:5e3,speed:3}},bosses:{toll:{hp:[12,62,52],score:15e3},choir:{hp:[16,125,130],score:2e4},haul:{hp:[10,36,62],score:25e3},lamp:{hp:[4,115,135],score:3e4},heart:{hp:[14,150,190],score:5e4}},escape:{length:330,front:8.2,frontMax:11.6,start:-34},difficulty:{easy:{speed:.82,count:.75,warn:1.35,fire:.7,hp:.8,lives:5,plate:1,lead:0,brinkCool:3,continues:9,drop:.75},normal:{speed:1,count:1,warn:1,fire:.9,hp:1,lives:4,plate:1,lead:0,brinkCool:5,continues:5,drop:1},hard:{speed:1.13,count:1.2,warn:.86,fire:1.25,hp:1,lives:3,plate:0,lead:.7,brinkCool:8,continues:1,drop:1.15},brutal:{speed:1.18,count:1.25,warn:.8,fire:1.4,hp:1,lives:2,plate:0,lead:1,brinkCool:1e9,continues:0,drop:1.25,cunning:!0}},loop:{speed:.12,fire:.15,count:.12},zone:{rest:7,warn:3.6,between:1.6,clear:5}},t={hauler:`mole`,lancer:`badger`,warden:`bear`,sting:`bat`,clamp:`hedgehog`,welder:`mole`,siphon:`ram`,howler:`bear`,magpie:`raccoon`},n=[{id:`outer`,name:`Outer Ring`,tag:`The current carries everything. Use it.`,env:{flow:1},mini:`magpie`,gadget:`volley`,boss:`toll`,bossName:`The Toll Gate`,waves:[{name:`First Cut`,t:14,spawns:[[0,`lone`,{n:3,size:3,speed:2.2}],[7,`lone`,{n:2,size:3,kind:`slab`,speed:2.4}]]},{name:`Slipstream`,t:15,spawns:[[0,`stream`,{n:7,size:2,speed:6,gap:4.6}],[6,`stream`,{n:7,size:2,speed:6.6,gap:4.2,turn:1.57}]]},{name:`Gapped Wall`,t:14,spawns:[[0,`wall`,{n:13,size:2,speed:4.6,holes:3}],[7,`wall`,{n:13,size:2,speed:5,holes:3,flip:1}]]},{name:`Gnats`,t:15,spawns:[[0,`foes`,{type:`gnat`,n:4}],[3,`lone`,{n:2,size:3}],[7,`foes`,{type:`gnat`,n:5}]]},{name:`Twin Lines`,t:16,spawns:[[0,`helix`,{n:12,size:1,speed:6.5,amp:4}],[5,`foes`,{type:`gnat`,n:4}],[9,`helix`,{n:12,size:2,speed:6,amp:5}]]},{name:`Dumbbells`,t:16,spawns:[[0,`pair`,{n:3,size:2,speed:4,spin:2.2}],[6,`foes`,{type:`lancer`,n:1}],[8,`pair`,{n:3,size:3,speed:3.4,spin:1.5}]]},{name:`Closing Ring`,t:16,spawns:[[0,`ring`,{n:14,size:2,R:21,close:2.3,holes:2,spin:.35}],[9,`foes`,{type:`gnat`,n:6}]]},{name:`Haul Route`,t:18,spawns:[[0,`foes`,{type:`hauler`,n:2}],[2,`stream`,{n:8,size:2,speed:6.5,gap:4.4}],[8,`foes`,{type:`lancer`,n:2}]]}]},{id:`shards`,name:`Blue Shards`,tag:`Shoot a prism. One cut becomes three.`,env:{prisms:5},mini:`magpie`,gadget:`decoys`,boss:`choir`,bossName:`The Prism Choir`,waves:[{name:`Prism Lesson`,t:14,spawns:[[0,`prisms`,{n:3}],[1,`lone`,{n:4,size:3,kind:`crystal`,speed:2.4}]]},{name:`Geodes`,t:15,spawns:[[0,`cluster`,{n:9,size:2,core:`geode`,speed:2.6}],[7,`cluster`,{n:9,size:2,core:`geode`,speed:3}]]},{name:`Lantern and Thorn`,t:17,spawns:[[0,`guard`,{n:1}],[6,`stream`,{n:6,size:2,kind:`crystal`,speed:5.5}],[8,`guard`,{n:1}]]},{name:`Shard Rain`,t:15,spawns:[[0,`rain`,{n:26,size:1,kind:`crystal`,speed:8,time:9}],[5,`foes`,{type:`gnat`,n:4}]]},{name:`Two Walls`,t:16,spawns:[[0,`scissor`,{n:11,size:2,kind:`crystal`,speed:4.4}],[8,`foes`,{type:`sting`,n:2}]]},{name:`Orbiters`,t:17,spawns:[[0,`orbit`,{n:9,hub:3,size:1,R:5,spin:1.8,kind:`crystal`}],[6,`orbit`,{n:11,hub:4,size:1,R:7,spin:-1.5,kind:`crystal`}]]},{name:`Crossed Guard`,t:18,spawns:[[0,`guard`,{n:2}],[5,`foes`,{type:`gnat`,n:5}]]},{name:`Pinwheel`,t:17,spawns:[[0,`spiral`,{arms:4,n:6,size:1,kind:`crystal`,spin:.55,close:1.6}],[8,`foes`,{type:`lancer`,n:2}],[9,`cluster`,{n:8,size:2,core:`geode`,speed:3}]]}]},{id:`wreck`,name:`Wreck Cluster`,tag:`Dead hulls, live cables. Bounce, do not stop.`,env:{walls:7},mini:`magpie`,gadget:`grapple`,boss:`haul`,bossName:`The Long Haul`,waves:[{name:`Broken Hull`,t:14,spawns:[[0,`lone`,{n:4,size:3,kind:`wreck`,speed:2.6}],[6,`stream`,{n:6,size:2,kind:`wreck`,speed:5.6}]]},{name:`Clamps`,t:15,spawns:[[0,`foes`,{type:`clamp`,n:3}],[6,`lone`,{n:2,size:3,kind:`wreck`}],[7,`foes`,{type:`clamp`,n:3}]]},{name:`Live Cables`,t:16,spawns:[[0,`cables`,{n:3,time:15}],[3,`foes`,{type:`gnat`,n:5}],[9,`foes`,{type:`lancer`,n:1}]]},{name:`Welders`,t:17,spawns:[[0,`foes`,{type:`welder`,n:2}],[4,`foes`,{type:`lancer`,n:2}],[8,`foes`,{type:`welder`,n:1}]]},{name:`The Corridor`,t:16,spawns:[[0,`corridor`,{n:13,size:2,kind:`wreck`,speed:6.2,width:10}],[8,`foes`,{type:`clamp`,n:2}]]},{name:`Pendulums`,t:17,spawns:[[0,`pendulum`,{n:3,len:5,size:2,kind:`iron`}],[6,`foes`,{type:`welder`,n:2}]]},{name:`Scrap Storm`,t:17,spawns:[[0,`rain`,{n:20,size:2,kind:`wreck`,speed:7,time:10}],[2,`foes`,{type:`clamp`,n:3}],[9,`lone`,{n:2,size:3,kind:`iron`,speed:4}]]},{name:`Crusher`,t:18,spawns:[[0,`scissor`,{n:11,size:2,kind:`iron`,speed:4}],[3,`cables`,{n:2,time:13}],[6,`foes`,{type:`lancer`,n:3}]]}]},{id:`veil`,name:`Gas Veil`,tag:`Light the gas. It eats their fire.`,env:{gas:7},mini:`magpie`,gadget:`firebombs`,boss:`lamp`,bossName:`Mother Lamp`,waves:[{name:`Spark`,t:14,spawns:[[0,`gas`,{n:4}],[1,`foes`,{type:`gnat`,n:8}],[8,`foes`,{type:`gnat`,n:8}]]},{name:`Siphons`,t:16,spawns:[[0,`foes`,{type:`siphon`,n:2}],[5,`lone`,{n:3,size:3}],[8,`foes`,{type:`siphon`,n:2}]]},{name:`Heavy Fire`,t:18,spawns:[[0,`gas`,{n:3}],[.5,`foes`,{type:`howler`,n:1}],[8,`foes`,{type:`howler`,n:1}],[8,`gas`,{n:2}]]},{name:`Blind Stream`,t:16,spawns:[[0,`comets`,{n:9,every:1.2}],[4,`foes`,{type:`siphon`,n:1}]]},{name:`Chain Fire`,t:16,spawns:[[0,`gas`,{n:6}],[1,`shoal`,{n:22,size:1}],[8,`foes`,{type:`gnat`,n:7}]]},{name:`Crossfire`,t:19,spawns:[[0,`foes`,{type:`howler`,n:1}],[1,`guard`,{n:1}],[2,`gas`,{n:3}],[9,`foes`,{type:`sting`,n:3}]]},{name:`Burning Ring`,t:17,spawns:[[0,`ring`,{n:16,size:2,R:21,close:2.5,holes:2,spin:-.5,kind:`ember`}],[5,`gas`,{n:3}],[8,`foes`,{type:`siphon`,n:3}]]},{name:`Lantern Wall`,t:19,spawns:[[0,`curtain`,{rows:5,every:2.6}],[1,`gas`,{n:4}],[6,`foes`,{type:`howler`,n:2}]]}]},{id:`core`,name:`Moon Core`,tag:`It beats. Ride the pull.`,env:{pulse:1},mini:`stone`,gadget:``,boss:`heart`,bossName:`The Hollow Heart`,waves:[{name:`Heartbeat`,t:15,spawns:[[0,`stream`,{n:8,size:2,kind:`ember`,speed:6}],[6,`cluster`,{n:9,size:2,core:`magnet`,kind:`ember`,speed:3}]]},{name:`Riders`,t:17,spawns:[[0,`lone`,{n:4,size:3,kind:`ember`}],[1,`foes`,{type:`coremite`,n:3}],[9,`foes`,{type:`coremite`,n:3}]]},{name:`Nested Shells`,t:17,spawns:[[0,`nest`,{shells:3,n:8,size:1,kind:`ember`}],[9,`foes`,{type:`lancer`,n:2}]]},{name:`Falling Moon`,t:17,spawns:[[0,`comets`,{n:8,every:1.4}],[2,`lone`,{n:2,size:4,kind:`ember`,speed:3}]]},{name:`Every Flag`,t:19,spawns:[[0,`guard`,{n:1}],[2,`foes`,{type:`hauler`,n:1}],[5,`foes`,{type:`lancer`,n:2}],[9,`foes`,{type:`howler`,n:1}],[11,`foes`,{type:`clamp`,n:2}]]},{name:`Slingshot`,t:17,spawns:[[0,`orbit`,{n:8,hub:4,size:2,R:7.5,spin:1.5,kind:`ember`}],[5,`comets`,{n:6,every:1.6}],[8,`foes`,{type:`coremite`,n:3}]]},{name:`Clockwork`,t:18,spawns:[[0,`clock`,{hands:3,n:5,size:2,kind:`iron`,spin:.6,time:13}],[5,`foes`,{type:`sting`,n:3}]]},{name:`Last Shift`,t:21,spawns:[[0,`ring`,{n:15,size:2,R:22,close:2.2,holes:3,spin:.5,kind:`ember`}],[5,`foes`,{type:`howler`,n:1}],[8,`foes`,{type:`siphon`,n:2}],[11,`rain`,{n:16,size:1,kind:`ember`,speed:8,time:6}]]}]}],r={rocks:[[`lone`,{n:4,size:3},2],[`stream`,{n:8,size:2,speed:6.5,gap:4.2},2],[`wall`,{n:13,size:2,speed:5,holes:3},3],[`helix`,{n:14,size:1,speed:7,amp:4.5},2],[`pair`,{n:4,size:2,speed:4,spin:2.2},3],[`ring`,{n:15,size:2,R:21,close:2.4,holes:2,spin:.4},4],[`cluster`,{n:10,size:2,core:`geode`,speed:3},3],[`rain`,{n:24,size:1,speed:8,time:9},3],[`scissor`,{n:11,size:2,speed:4.6},4],[`orbit`,{n:10,hub:4,size:1,R:7,spin:1.7},4],[`spiral`,{arms:4,n:6,size:1,spin:.6,close:1.7},4],[`corridor`,{n:13,size:2,speed:6.5,width:10},4],[`pendulum`,{n:3,len:5,size:2},3],[`comets`,{n:8,every:1.2},4],[`shoal`,{n:24,size:1},3],[`nest`,{shells:3,n:8,size:1},5],[`clock`,{hands:3,n:5,size:2,spin:.6,time:12},5],[`curtain`,{rows:4,every:2.6},4],[`cluster`,{n:9,size:2,core:`magnet`,speed:3},3]],foes:[[`foes`,{type:`gnat`,n:6},2],[`foes`,{type:`lancer`,n:2},3],[`foes`,{type:`hauler`,n:2},3],[`guard`,{n:1},4],[`foes`,{type:`sting`,n:3},3],[`foes`,{type:`clamp`,n:3},3],[`foes`,{type:`welder`,n:2},3],[`foes`,{type:`siphon`,n:2},3],[`foes`,{type:`howler`,n:1},5],[`foes`,{type:`coremite`,n:3},4],[`guard`,{n:2},6]],kinds:[[`ice`,`slab`,`geode`],[`crystal`,`ice`,`geode`],[`wreck`,`iron`,`wreck`],[`ice`,`ember`,`slab`],[`ember`,`iron`,`magnet`]],extra:[null,[`prisms`,{n:2}],[`cables`,{n:2,time:14}],[`gas`,{n:3}],null],wavesPerZone:4,bossEvery:2},i={oren:{name:`Oren Pell`,kind:`otter`,want:`Bring his sister's ship home.`},tull:{name:`Tull`,kind:`walrus`,want:`Get Oren back in one piece.`},krell:{name:`Dessa Krell`,kind:`raccoon`,want:`Own the ring, then get out alive.`},wren:{name:`Wren Pell`,kind:`wren`,want:`Land before the heaters quit.`},toll:{name:`Gatekeeper Brisk`,kind:`hedgehog`,want:`Collect the toll.`},choir:{name:`Sister Vesper`,kind:`bat`,want:`Keep the crystals singing.`},haul:{name:`Conductor Motts`,kind:`mole`,want:`Run on time.`},lamp:{name:`Keeper Umber`,kind:`bear`,want:`Never let the lamp go out.`},heart:{name:`Foreman Ramsey`,kind:`ram`,want:`Finish the drill, whatever it costs.`}},a={"outer.intro":[[`tull`,`Morning, Oren. Ring is thick today.`],[`oren`,`Then let's thin it out.`]],"outer.w1":[[`tull`,`Ride the current. It does half the work.`]],"outer.w3":[[`tull`,`Small ones. Krell's scouts.`]],"outer.rest":[[`tull`,`Breathe. Something shiny is drifting out there.`]],"outer.mini":[[`krell`,`This ring is mine, otter. I have papers.`],[`oren`,`I have a cutter.`]],"outer.minidown":[[`krell`,`Lucky shot. Keep the change.`]],"outer.w7":[[`tull`,`Haulers. Watch what they drop.`]],"outer.warn":[[`tull`,`That's a toll gate. A big one.`]],"outer.boss":[[`toll`,`Exact change only! No exceptions!`]],"outer.bossdown":[[`toll`,`You broke my gate!`],[`oren`,`Bill me.`]],"outer.clear":[[`tull`,`Lane is open. One down.`]],"shards.intro":[[`tull`,`Shoot the crystals. See what happens.`]],"shards.w2":[[`tull`,`The big one shields the little one.`],[`oren`,`Then I go around.`]],"shards.rest":[[`oren`,`It rings when you cut it.`]],"shards.mini":[[`krell`,`Which one is me? Guess.`]],"shards.minidown":[[`krell`,`Rude. That was a good trick.`]],"shards.warn":[[`tull`,`The whole field is humming, Oren.`]],"shards.boss":[[`choir`,`Hush. You are out of tune.`]],"shards.bossdown":[[`choir`,`Oh. That was a lovely note.`]],"shards.clear":[[`tull`,`My engine's cracked. You go on ahead.`]],"wreck.intro":[[`oren`,`Whose ships are these?`],[`tull`,`Don't stop to read the names.`]],"wreck.w1":[[`tull`,`If one grabs you, spin!`]],"wreck.w2":[[`tull`,`Live cables. Count the beats.`]],"wreck.rest":[[`oren`,`These are all Krell crews.`]],"wreck.mini":[[`krell`,`I didn't leave them. My bosses did.`]],"wreck.minidown":[[`krell`,`Go on, then. See the core yourself.`]],"wreck.warn":[[`tull`,`Tracks are shaking. There are no tracks.`]],"wreck.boss":[[`haul`,`All aboard! Next stop, you!`]],"wreck.bossdown":[[`haul`,`We regret to announce a delay.`]],"wreck.clear":[[`oren`,`They drilled the moon. It will blow.`]],"veil.intro":[[`tull`,`Gas burns, Oren. Make it burn them.`]],"veil.w2":[[`tull`,`Too much fire? Light a cloud.`]],"veil.rest":[[`wren`,`Oren? Heaters are low. Hurry.`],[`oren`,`Wren! Hold on.`]],"veil.mini":[[`krell`,`Turn back. I mean it kindly.`]],"veil.minidown":[[`krell`,`Stubborn stuffing, you Pells.`]],"veil.warn":[[`tull`,`Something big just turned its lamp on.`]],"veil.boss":[[`lamp`,`No one puts out my light.`]],"veil.hint":[[`tull`,`Cutter won't scratch it. Light the gas!`]],"veil.bossdown":[[`lamp`,`It is so dark. Is that a star?`]],"veil.clear":[[`tull`,`I've lost Wren's signal. I'm sorry.`]],"core.intro":[[`oren`,`It's beating.`],[`tull`,`Ride the pull. Fire on the push.`]],"core.w1":[[`tull`,`Bugs in the rocks. They steer!`]],"core.rest":[[`tull`,`Let go of the throttle. Listen.`]],"core.mini":[[`tull`,`That hill is walking.`]],"core.minidown":[[`oren`,`Good night, hill.`]],"core.w7":[[`krell`,`Pell, the drill won't stop. Help me.`]],"core.warn":[[`oren`,`There it is. The heart.`]],"core.boss":[[`heart`,`One more metre and we are rich!`]],"core.bossdown":[[`heart`,`We dug too deep. Run!`]],"escape.start":[[`tull`,`Moon is coming down. Fly, Oren! Fly!`]],"escape.krell":[[`krell`,`Engine's dead. Don't stop for me.`]],"escape.tow":[[`oren`,`Grab the line, Krell.`],[`krell`,`You soft-hearted fool. Thank you.`]],"escape.left":[[`tull`,`Keep going. Keep going.`]]},o={opening:{shots:[{cam:`moon`,set:0,lines:[[`tull`,`Last winter, the moon Vesk broke in half.`],[`tull`,`The pieces shut the only road home.`]]},{cam:`pilot`,set:0,lines:[[`wren`,`Oren? We're stuck outside. Forty of us.`],[`oren`,`Keep the kettle on, Wren. I am coming.`]]}]},s1:{shots:[{cam:`fly`,set:1,lines:[[`tull`,`Blue Shards ahead. My tug took a hit.`],[`oren`,`How bad?`],[`tull`,`I can still talk. Unfortunately for you.`]]}]},s2:{shots:[{cam:`pilot`,set:2,lines:[[`oren`,`Tull, these wrecks have bunks. And tiny boots.`],[`tull`,`The company cut them loose. Saved fuel.`],[`oren`,`Then the lane is for them, too.`]]}]},s3:{shots:[{cam:`fly`,set:3,lines:[[`krell`,`Pell. The drill is still running down there.`],[`krell`,`When the core goes, the ring goes.`],[`oren`,`Then I will be quick.`]]}]},s4:{shots:[{cam:`pilot`,set:4,lines:[[`tull`,`No signal from Wren. Nothing at all.`],[`oren`,`She's out there. She hates being late.`],[`tull`,`One heart left to cut, then.`]]}]},endTow:{shots:[{cam:`lane`,set:5,lines:[[`wren`,`Oren! We can see lights! We can see home!`],[`oren`,`Go straight in. The road is clear.`]]},{cam:`crew`,set:5,lines:[[`krell`,`I suppose I owe you a cutter.`],[`tull`,`She owes us a tug as well.`],[`wren`,`You came. And you brought a friend.`],[`oren`,`Kettle still on?`]]}]},endAlone:{shots:[{cam:`lane`,set:5,lines:[[`wren`,`Oren! We can see lights! We can see home!`],[`oren`,`Go straight in. The road is clear.`]]},{cam:`crew`,set:5,lines:[[`wren`,`You came.`],[`tull`,`A pod just called in. It was Krell.`],[`oren`,`Good. Save her a cup.`],[`wren`,`Kettle is still on.`]]}]}},s=[`Company log 1. Toll income is up. Nobody has asked why the moon hums.`,`Company log 2. The crystals repeat what they hear. They have learned the word "stop".`,`Company log 3. Crew nine asked for a tow. Reply: buy one.`,`Company log 4. The lamp keeper has not slept since we started the drill.`,`Company log 5. The heart is not ore. It is older than the moon. Drilling continues.`],c=(e,t,n,r=`all`,i=``)=>({t:e,stat:t,n,scope:r,win:i}),l=[c(`Cut 50 rocks`,`rocks`,50),c(`Cut 500 rocks`,`rocks`,500,`all`,`paint:kettle`),c(`Cut 2,500 rocks`,`rocks`,2500),c(`Cut 10,000 rocks`,`rocks`,1e4,`all`,`paint:midnight`),c(`Land 25 clean cuts`,`clean`,25),c(`Land 300 clean cuts`,`clean`,300,`all`,`cutter:strong`),c(`Land 60 clean cuts in one run`,`clean`,60,`run`),c(`Land 1,500 clean cuts`,`clean`,1500),c(`Shave past 20 things`,`shaves`,20),c(`Shave past 250 things`,`shaves`,250,`all`,`paint:frost`),c(`Shave 60 in one run`,`shaves`,60,`run`),c(`Shave past 1,500 things`,`shaves`,1500),c(`Make 1 last-second save`,`saves`,1),c(`Make 25 last-second saves`,`saves`,25,`all`,`paint:bee`),c(`Make 10 saves in one run`,`saves`,10,`run`),c(`Make 150 last-second saves`,`saves`,150),c(`Drift for 1 minute`,`drift`,60),c(`Drift for 15 minutes`,`drift`,900,`all`,`cutter:wide`),c(`Drift for 1 hour`,`drift`,3600),c(`Break 100 things with drift shots`,`driftKills`,100),c(`Break 1,500 things with drift shots`,`driftKills`,1500,`all`,`paint:brick`),c(`Break 25 rival ships`,`foes`,25),c(`Break 250 rival ships`,`foes`,250),c(`Break 1,000 rival ships`,`foes`,1e3,`all`,`paint:plumcake`),c(`Scoop up 5 plush crew`,`crew`,5),c(`Scoop up 60 plush crew`,`crew`,60,`all`,`paint:custard`),c(`Scoop up 12 crew in one run`,`crew`,12,`run`),c(`Scoop up 300 plush crew`,`crew`,300),c(`Light 10 gas clouds`,`gas`,10),c(`Light 150 gas clouds`,`gas`,150),c(`Bend 50 shots through prisms`,`prism`,50),c(`Bend 1,000 shots through prisms`,`prism`,1e3,`all`,`cutter:homing`),c(`Spin off a clamp`,`spun`,1),c(`Spin off 20 clamps`,`spun`,20),c(`Find 1 company log`,`secrets`,1),c(`Find 5 company logs`,`secrets`,5,`all`,`paint:moss`),c(`Reach a chain of 50`,`bestChain`,50,`run`),c(`Reach a chain of 150`,`bestChain`,150,`run`),c(`Reach a chain of 300`,`bestChain`,300,`run`),c(`Beat 1 boss`,`bosses`,1),c(`Beat 5 bosses`,`bosses`,5),c(`Beat 30 bosses`,`bosses`,30),c(`Clear 25 waves`,`waves`,25),c(`Clear 300 waves`,`waves`,300),c(`Clear 12 waves without losing a ship`,`cleanWaves`,12,`run`),c(`Open the lane`,`wins`,1),c(`Tow Krell home`,`tows`,1),c(`Open the lane on Hard`,`winHard`,1),c(`Open the lane on Brutal`,`winBrutal`,1),c(`One credit: open the lane with no continues`,`winOne`,1),c(`Open the lane on a second loop`,`winLoop`,1),c(`Finish Boss Rush`,`rush`,1),c(`Boss Rush in under 6 minutes`,`rushFast`,1),c(`Score 250,000 in Score Attack`,`attack`,25e4,`run`),c(`Score 1,000,000 in Score Attack`,`attack`,1e6,`run`),c(`Reach wave 20 in Endless`,`endless`,20,`run`),c(`Reach wave 40 in Endless`,`endless`,40,`run`),c(`Score 1,000,000 in one run`,`score`,1e6,`run`),c(`Score 5,000,000 in one run`,`score`,5e6,`run`),c(`Fly for 10 hours`,`time`,36e3)],u={mercy:`Small Mercy`,kettle:`Second Kettle`,moss:`Moss`,plumcake:`Plum Cake`,bee:`Bee`,frost:`Frost`,brick:`Brick`,midnight:`Midnight`,custard:`Custard`},d={cut:[`Wedge`,`One clean blade. The all-rounder.`],wide:[`Fan`,`Many light blades. Good up close.`],strong:[`Long Cut`,`Slow, heavy, goes right through.`],homing:[`Seekers`,`Small blades that turn to follow.`]},f=[[`turn`,`Turn`],[`thrust`,`Thrust. You keep drifting when you let go`],[`fire`,`Cut. Rocks split along your shot`],[`drift`,`Fire sideways while you drift for heavier cuts`],[`jump`,`Emergency jump. Do it at the last second`]],p={"outer.intro.0":2.87,"outer.intro.1":1.23,"outer.w1.0":2.85,"outer.w3.0":2.36,"outer.rest.0":3.19,"outer.mini.0":2.5,"outer.mini.1":.97,"outer.minidown.0":1.87,"outer.w7.0":2.22,"outer.warn.0":2.47,"outer.boss.0":2.38,"outer.bossdown.0":1.53,"outer.bossdown.1":.84,"outer.clear.0":2.44,"shards.intro.0":2.68,"shards.w2.0":2.53,"shards.w2.1":1.09,"shards.rest.0":1.3,"shards.mini.0":1.61,"shards.minidown.0":1.81,"shards.warn.0":2.75,"shards.boss.0":2,"shards.bossdown.0":2.62,"shards.clear.0":2.89,"wreck.intro.0":1.17,"wreck.intro.1":2.22,"wreck.w1.0":2.03,"wreck.w2.0":2.55,"wreck.rest.0":1.39,"wreck.mini.0":2.28,"wreck.minidown.0":2.09,"wreck.warn.0":2.85,"wreck.boss.0":1.89,"wreck.bossdown.0":2.2,"wreck.clear.0":1.62,"veil.intro.0":3.06,"veil.w2.0":2.45,"veil.rest.0":1.89,"veil.rest.1":1.03,"veil.mini.0":1.91,"veil.minidown.0":1.52,"veil.warn.0":2.81,"veil.boss.0":2.14,"veil.hint.0":3.03,"veil.bossdown.0":2.7,"veil.clear.0":2.83,"core.intro.0":.96,"core.intro.1":2.58,"core.w1.0":2.47,"core.rest.0":2.63,"core.mini.0":1.95,"core.minidown.0":.96,"core.w7.0":2.15,"core.warn.0":1.23,"core.boss.0":1.82,"core.bossdown.0":1.46,"escape.start.0":3.27,"escape.krell.0":2.16,"escape.tow.0":1.23,"escape.tow.1":2.14,"escape.left.0":2.08,"opening.0":3.36,"opening.1":3.07,"opening.2":2.39,"opening.3":1.72,"s1.0":2.98,"s1.1":.71,"s1.2":3.25,"s2.0":2.23,"s2.1":3.22,"s2.2":1.44,"s3.0":2.39,"s3.1":2.05,"s3.2":.97,"s4.0":3.02,"s4.1":1.65,"s4.2":2.27,"endTow.0":2.36,"endTow.1":1.69,"endTow.2":1.57,"endTow.3":2.44,"endTow.4":1.91,"endTow.5":.96,"endAlone.0":2.36,"endAlone.1":1.69,"endAlone.2":1,"endAlone.3":3.03,"endAlone.4":1.07,"endAlone.5":1.47,"log.0":4.55,"log.1":4.46,"log.2":3.89,"log.3":4.19,"log.4":5.06},m=Math.PI*2,h=(e,t,n)=>e<t?t:e>n?n:e,g=e=>((e=(e+Math.PI)%m)<0&&(e+=m),e-Math.PI),_=class{constructor(e){this.s=e>>>0||1}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}sign(){return this.next()<.5?-1:1}chance(e){return this.next()<e}},v=0,y=class{constructor(e,t){this.items=Array.from({length:e},()=>{let e=t();return e.dead=!0,e.uid=0,e}),this.n=0}spawn(){if(this.n>=this.items.length)return null;let e=this.items[this.n++];return e.dead=!1,e.uid=++v,e}sweep(){for(let e=this.n-1;e>=0;e--){let t=this.items[e];t.dead&&(this.n--,this.items[e]=this.items[this.n],this.items[this.n]=t)}}clear(){for(let e=0;e<this.n;e++)this.items[e].dead=!0;this.n=0}};function b(e,t){for(let n of Object.keys(t))n!==`__proto__`&&n!==`constructor`&&(t[n]&&typeof t[n]==`object`&&!Array.isArray(t[n])&&e[n]&&typeof e[n]==`object`?b(e[n],t[n]):e[n]=t[n]);return e}var x=(e,t)=>Math.max(1,Math.round(t*e.mod.count)),S=(e,t)=>t.kind||e.baseKind();function C(e,t,n=3,r=0){let i=e.focus(),a=Math.cos(t),o=Math.sin(t),s=e.viewW/2+n,c=e.viewH/2+n,l=Math.min(s/Math.max(.001,Math.abs(a)),c/Math.max(.001,Math.abs(o)));return{x:i.x+a*l-o*r,y:i.y+o*l+a*r}}var w=(e,t,n,r,i,a,o,s=0)=>{let c=C(e,t,4),l=-Math.sin(t),u=Math.cos(t),d=e.rng.int(2,Math.max(2,n-i-2)),f=e.addGroup(c.x,c.y,-Math.cos(t)*o,-Math.sin(t)*o);for(let p=0;p<n;p++){if(p>=d&&p<d+i)continue;let m=(p-(n-1)/2)*r,h=Math.abs(m)*s,g=e.addRock(c.x+l*m+Math.cos(t)*h,c.y+u*m+Math.sin(t)*h,0,0,a.size,S(e,a));g&&(g.path={k:`rigid`,g:f,dx:l*m+Math.cos(t)*h,dy:u*m+Math.sin(t)*h,life:90/o})}},T={lone(e,t){let n=x(e,t.n),r=e.rng.range(0,m);for(let i=0;i<n;i++){let a=r+i/n*m+e.rng.range(-.4,.4),o=C(e,a,4),s=(t.speed||3)*e.spd*e.rng.range(.8,1.2),c=a+Math.PI+e.rng.range(-.35,.35);e.addRock(o.x,o.y,Math.cos(c)*s,Math.sin(c)*s,t.size,S(e,t))}},stream(e,t){let n=x(e,t.n),r=(t.turn===void 0?e.rng.pick([0,Math.PI]):t.turn)+e.rng.range(-.35,.35),i=t.speed*e.spd,a=C(e,r,4,e.rng.range(-4,4)),o=e.addGroup(a.x,a.y,-Math.cos(r)*i,-Math.sin(r)*i);for(let s=0;s<n;s++){let n=e.addRock(a.x+Math.cos(r)*s*.1,a.y+Math.sin(r)*s*.1,0,0,t.size,S(e,t));n&&(n.path={k:`wave`,g:o,back:s*t.gap,a:r,amp:3.2,wave:.28,ph:0,w:0,life:(70+s*t.gap)/i})}},wall(e,t){w(e,(t.flip?-1:1)*Math.PI/2*!e.rng.chance(.3)+(t.flip?.001:0),t.n,3.9,t.holes,t,t.speed*e.spd)},scissor(e,t){let n=e.rng.chance(.5)?0:Math.PI/2;w(e,n,t.n,3.8,3,t,t.speed*e.spd,.35),w(e,n+Math.PI,t.n,3.8,3,t,t.speed*e.spd,.35)},corridor(e,t){let n=e.rng.pick([0,Math.PI]),r=t.speed*e.spd,i=C(e,n,5),a=e.addGroup(i.x,i.y,-Math.cos(n)*r,0),o=Math.cos(n);for(let n=0;n<t.n;n++)for(let s of[-1,1]){let c=Math.sin(n*.55)*4.5+s*t.width/2,l=o*n*3.6,u=e.addRock(i.x+l,i.y+c,0,0,t.size,S(e,t));u&&(u.path={k:`rigid`,g:a,dx:l,dy:c,life:(75+n*3.6)/r})}},helix(e,t){let n=x(e,t.n),r=e.rng.range(0,m),i=t.speed*e.spd,a=C(e,r,4),o=e.addGroup(a.x,a.y,-Math.cos(r)*i,-Math.sin(r)*i);for(let s=0;s<n;s++){let n=s>>1,c=e.addRock(a.x,a.y,0,0,t.size,S(e,t));c&&(c.path={k:`wave`,g:o,back:n*3.2,a:r,amp:t.amp,wave:.42,ph:(s&1)*Math.PI,w:1.4,life:(72+n*3.2)/i})}},shoal(e,t){let n=x(e,t.n),r=e.rng.range(0,m),i=7.5*e.spd,a=C(e,r,6),o=e.addGroup(a.x,a.y,-Math.cos(r)*i,-Math.sin(r)*i);for(let i=0;i<n;i++){let n=e.addRock(a.x,a.y,0,0,t.size,S(e,t));n&&(n.path={k:`wave`,g:o,back:e.rng.range(0,14),a:r,side:e.rng.range(-5,5),amp:e.rng.range(2,5),wave:.2,ph:e.rng.range(-.4,.4),w:1.9,life:11})}},pair(e,t){let n=x(e,t.n),r=e.rng.range(0,m);for(let i=0;i<n;i++){let a=r+i/n*m,o=C(e,a,6),s=t.speed*e.spd,c=a+Math.PI+e.rng.range(-.3,.3),l=e.addGroup(o.x,o.y,Math.cos(c)*s,Math.sin(c)*s),u=t.size===3?4.4:3,d=t.spin*e.rng.sign(),f=null;for(let n=0;n<2;n++){let r=e.addRock(o.x,o.y,0,0,t.size,S(e,t));r&&(r.path={k:`spin`,g:l,R:u,dR:0,minR:0,th:n*Math.PI,w:d,life:40},r.link=f,f&&(f.link=r),f=r)}}},ring(e,t){let n=e.focus(),r=e.addGroup(n.x,n.y,0,0),i=e.rng.int(0,t.n-1);for(let a=0;a<t.n;a++){if((a-i+t.n)%t.n<t.holes)continue;let o=a/t.n*m,s=e.addRock(n.x+Math.cos(o)*28,n.y+Math.sin(o)*28,0,0,t.size,S(e,t));s&&(s.path={k:`spin`,g:r,R:28,dR:-t.close*1.15*e.spd,minR:4.5,th:o,w:t.spin,life:22/(t.close*e.spd)})}e.emit(`enter`,n.x,n.y,0,`ring`)},spiral(e,t){let n=e.focus(),r=e.addGroup(n.x,n.y,0,0),i=e.rng.range(0,m),a=t.spin*e.rng.sign();for(let n=0;n<t.n;n++)e.later(n*1.15,()=>{for(let o=0;o<t.arms;o++){let s=i+o/t.arms*m+a*n*1.15*.5,c=e.addRock(r.x+Math.cos(s)*28,r.y+Math.sin(s)*28,0,0,t.size,S(e,t));c&&(c.path={k:`spin`,g:r,R:28,dR:-t.close*1.9*e.spd,minR:2.5,th:s,w:a*.5,life:9/e.spd})}})},cluster(e,t){let n=C(e,e.rng.range(0,m),9),r=t.speed*e.spd,i=e.addGroup(n.x,n.y,0,0,r),a=e.addRock(n.x,n.y,0,0,3,t.core);a&&(a.path={k:`rigid`,g:i,dx:0,dy:0,life:30});for(let r=0;r<t.n;r++){let o=r/t.n*m,s=e.addRock(n.x,n.y,0,0,r%2?1:t.size,S(e,t));s&&(s.path={k:`spin`,g:i,R:5.2,dR:0,minR:0,th:o,w:.35,life:30,host:a})}},orbit(e,t){let n=C(e,e.rng.range(0,m),t.R+3),r=e.addGroup(n.x,n.y,0,0,2.6*e.spd),i=e.addRock(n.x,n.y,0,0,t.hub,t.kind||e.baseKind());i&&(i.path={k:`rigid`,g:r,dx:0,dy:0,life:40});for(let a=0;a<t.n;a++){let o=e.addRock(n.x,n.y,0,0,t.size,S(e,t));o&&(o.path={k:`spin`,g:r,R:t.R+a%2*1.6,dR:0,minR:0,th:a/t.n*m,w:t.spin,life:40,host:i})}},nest(e,t){let n=C(e,e.rng.range(0,m),5+t.shells*3.4),r=e.addGroup(n.x,n.y,0,0,3*e.spd);for(let i=0;i<t.shells;i++){let a=t.n+i*4,o=4+i*3.6,s=e.rng.int(0,a-1),c=2+i;for(let l=0;l<a;l++){if((l-s+a)%a<c)continue;let u=e.addRock(n.x,n.y,0,0,t.size,S(e,t));u&&(u.path={k:`spin`,g:r,R:o,dR:0,minR:0,th:l/a*m,w:(i%2?-1:1)*(.9-i*.2),life:26})}}e.addPickup(n.x,n.y,e.nextDrop(),r)},clock(e,t){let n=C(e,e.rng.pick([0,Math.PI]),t.n*3.4+4),r=e.addGroup(n.x,n.y,0,0,5*e.spd),i=e.addRock(n.x,n.y,0,0,3,`iron`);i&&(i.path={k:`rigid`,g:r,dx:0,dy:0,life:t.time+6});for(let i=0;i<t.hands;i++)for(let a=0;a<t.n;a++){let o=e.addRock(n.x,n.y,0,0,t.size,S(e,t));o&&(o.path={k:`spin`,g:r,R:5.2+a*3.5,dR:0,minR:0,th:i/t.hands*m,w:t.spin*e.spd,life:t.time+4})}},pendulum(e,t){for(let n=0;n<t.n;n++){let r=(n%2?0:Math.PI)+e.rng.range(-.5,.5),i=C(e,r,7),a=e.addGroup(i.x,i.y,-Math.cos(r)*3.4*e.spd,e.rng.range(-.6,.6)),o=e.addRock(i.x,i.y,0,0,2,`iron`);if(!o)return;o.path={k:`rigid`,g:a,dx:0,dy:0,life:26};let s=e.addRock(i.x,i.y,0,0,3,S(e,t));s&&(s.path={k:`swing`,g:a,R:t.len*1.7,base:e.rng.range(0,m),amp:2.1,w:1.5*e.spd,life:26,host:o},s.link=o)}},rain(e,t){let n=x(e,t.n),r=e.rng.range(0,m);for(let i=0;i<n;i++)e.later(i/n*t.time,()=>{let n=C(e,r,3,e.rng.range(-26,26)),i=t.speed*e.spd*e.rng.range(.75,1.2),a=r+Math.PI+e.rng.range(-.12,.12);e.addRock(n.x,n.y,Math.cos(a)*i,Math.sin(a)*i,e.rng.chance(.2)?Math.min(3,t.size+1):t.size,S(e,t))})},comets(e,t){for(let n=0;n<x(e,t.n);n++)e.later(n*t.every,()=>e.comet())},curtain(e,t){let n=e.rng.pick([Math.PI/2,-Math.PI/2,0,Math.PI]);for(let r=0;r<t.rows;r++)e.later(r*t.every,()=>{let t=e.rng.int(4,15),r=C(e,n,2);for(let i=0;i<24;i++){if(i>=t&&i<t+4)continue;let a=(i-12)*2.5;e.shoot(`bead`,r.x-Math.sin(n)*a,r.y+Math.cos(n)*a,n+Math.PI,5.6*e.spd,12)}e.emit(`enter`,r.x,r.y,0,`curtain`)})},foes(e,t){let n=x(e,t.n),r=e.rng.range(0,m);for(let i=0;i<n;i++)e.later(i*(t.type===`gnat`?.28:.7),()=>{let a=t.type===`gnat`?.18:m/n,o=C(e,r+i*a,3);e.addFoe(t.type,o.x,o.y)})},guard(e,t){for(let n=0;n<t.n;n++){let t=C(e,e.rng.range(0,m),3),n=e.addFoe(`warden`,t.x,t.y),r=e.addFoe(`sting`,t.x+2,t.y+1);n&&r&&(n.mate=r,r.mate=n,n.mateId=r.uid,r.mateId=n.uid)}},prisms(e,t){for(let n=0;n<t.n;n++){let t=C(e,e.rng.range(0,m),3);e.addField(`prism`,t.x,t.y,1.5,24)}},gas(e,t){for(let n=0;n<t.n;n++){let t=e.rng.range(0,m),n=e.focus(),r=e.rng.range(9,19);e.addField(`gas`,n.x+Math.cos(t)*r,n.y+Math.sin(t)*r*.7,3.4,26)}},cables(e,t){for(let n=0;n<t.n;n++){let r=C(e,e.rng.range(0,m),7),i=e.addField(`cable`,r.x,r.y,7,t.time);if(!i)continue;let a=e.focus(),o=Math.atan2(a.y-r.y,a.x-r.x)+e.rng.range(-.3,.3);i.vx=Math.cos(o)*3,i.vy=Math.sin(o)*3,i.a=e.rng.range(0,m),i.w=e.rng.sign()*.35,i.ph=n*1.1}}};function E(e,t,n){let r=t.path,i=r.g,a,o;if(r.life-=n,r.host&&(r.hostId===void 0&&(r.hostId=r.host.uid),r.host.dead||r.host.uid!==r.hostId))return!1;if(r.k===`rigid`)a=i.x+r.dx,o=i.y+r.dy;else if(r.k===`spin`)r.R>r.minR&&(r.R+=r.dR*n),r.th+=r.w*n,a=i.x+Math.cos(r.th)*r.R,o=i.y+Math.sin(r.th)*r.R;else if(r.k===`swing`){r.t=(r.t||0)+n;let e=r.base+Math.sin(r.t*r.w)*r.amp;a=i.x+Math.cos(e)*r.R,o=i.y+Math.sin(e)*r.R}else{let e=Math.cos(r.a),t=Math.sin(r.a),n=i.t*i.sp-r.back,s=(r.side||0)+r.amp*Math.sin(n*r.wave+r.ph+i.t*r.w)*h((n+4)/10,0,1);a=i.x0-e*n-t*s,o=i.y0-t*n+e*s}let s=e.dx(a-t.x),c=e.dy(o-t.y);return t.vx=s/n,t.vy=c/n,Math.hypot(t.vx,t.vy)>60&&(t.vx=t.vy=0),t.x=e.wx(a),t.y=e.wy(o),r.life>0&&!(r.k===`spin`&&r.dR<0&&r.R<=r.minR)}var D=(e,t,n,r,i,a,o)=>{let s=Math.atan2(e.dy(r-t.y),e.dx(n-t.x));t.h+=h(g(s-t.h),-a*o,a*o);let c=1-Math.exp(-4*o);t.vx+=(Math.cos(t.h)*i-t.vx)*c,t.vy+=(Math.sin(t.h)*i-t.vy)*c},O=(e,t,n,r)=>{let i=e.dx(n.x-t.x),a=e.dy(n.y-t.y),o=Math.hypot(i,a)/r*e.mod.lead;return Math.atan2(a+n.vy*o,i+n.vx*o)},k=(e,t,n)=>Math.hypot(e.dx(t.x-n.x),e.dy(t.y-n.y)),A=(e,t)=>{let n=e.focus();return Math.abs(e.dx(t.x-n.x))<e.viewW/2&&Math.abs(e.dy(t.y-n.y))<e.viewH/2},j={gnat(e,t,n,r){if(t.init||(t.init=1,t.side=e.rng.sign(),t.goal=0),t.t2-=r,t.t2<=0){t.t2=e.rng.range(1.6,2.4),t.side*=-1;let r=Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))+t.side*.5;t.tx=n.x+Math.cos(r)*9,t.ty=n.y+Math.sin(r)*9}D(e,t,t.tx+Math.cos(t.t*3)*3,t.ty+Math.sin(t.t*3)*3,t.speed,2.6,r),e.mod.cunning&&t.fire<=0&&k(e,t,n)<11&&A(e,t)&&(t.fire=2.6,e.shoot(`bead`,t.x,t.y,O(e,t,n,9),9,4)),t.a=t.h},hauler(e,t,n,r){if(t.t2-=r,t.t2<=0){t.t2=5;let r=e.rng.range(0,m);t.tx=n.x+Math.cos(r)*12,t.ty=n.y+Math.sin(r)*9}D(e,t,t.tx,t.ty,t.speed,.7,r),t.a=t.h,t.fire<=0&&A(e,t)&&(t.fire=2.6/e.mod.fire,e.shoot(`mine`,t.x-Math.cos(t.h)*2,t.y-Math.sin(t.h)*2,t.h+Math.PI,1.4,9)&&e.emit(`drop`,t.x,t.y))},lancer(e,t,n,r){let i=k(e,t,n);if(t.st===0){let a=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+t.side*.6;D(e,t,n.x+Math.cos(a)*12,n.y+Math.sin(a)*10,t.speed*e.spd,3,r),t.a+=g(Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))-t.a)*(1-Math.exp(-6*r)),t.fire<=0&&i<20&&A(e,t)&&(t.st=1,t.t2=.75*e.mod.warn,t.aim=O(e,t,n,26),e.warnLine(t.x,t.y,t.aim,40,t.t2,t))}else if(t.vx*=1-3*r,t.vy*=1-3*r,t.a+=g(t.aim-t.a)*(1-Math.exp(-14*r)),t.t2-=r,t.t2<=0){for(let n=-1;n<=1;n++)e.shoot(`needle`,t.x+Math.cos(t.aim)*1.4,t.y+Math.sin(t.aim)*1.4,t.aim+n*.035,25+n,2.4);t.st=0,t.side*=e.rng.sign(),t.fire=3/e.mod.fire,t.vx-=Math.cos(t.aim)*5,t.vy-=Math.sin(t.aim)*5}},warden(e,t,n,r){let i=t.mate&&!t.mate.dead&&t.mate.uid===t.mateId?t.mate:null,a,o;if(i){let t=Math.atan2(e.dy(n.y-i.y),e.dx(n.x-i.x));a=i.x+Math.cos(t)*3.6,o=i.y+Math.sin(t)*3.6}else{let r=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+.3;a=n.x+Math.cos(r)*9,o=n.y+Math.sin(r)*8}if(D(e,t,a,o,t.speed*(i?1.2:1),5,r),t.a+=g(Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))-t.a)*(1-Math.exp(-(i?5:2.6)*r)),t.fire<=0&&A(e,t)){t.fire=2.8/e.mod.fire,e.emit(`tell`,t.x,t.y);for(let n=-1;n<=1;n++)e.shoot(`bead`,t.x+Math.cos(t.a)*1.6,t.y+Math.sin(t.a)*1.6,t.a+n*.3,7.5*e.spd,5)}},sting(e,t,n,r){let i=t.mate&&!t.mate.dead&&t.mate.uid===t.mateId?t.mate:null,a=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+t.side*(i?.05:.35);D(e,t,n.x+Math.cos(a)*(i?14:13),n.y+Math.sin(a)*11,t.speed,3.2,r),t.a=Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x)),t.st===0&&t.fire<=0&&A(e,t)&&(t.st=1,t.t2=.6*e.mod.warn,t.n=0,e.emit(`tell`,t.x,t.y),t.glow=1),t.st===1&&(t.t2-=r,t.t2<=0&&(e.shoot(`needle`,t.x,t.y,O(e,t,n,17),17*e.spd,3.2),t.t2=.16,++t.n>=4&&(t.st=0,t.glow=0,t.fire=3/e.mod.fire,e.mod.cunning&&(t.side*=-1))))},clamp(e,t,n,r){let i=k(e,t,n);if(t.st===0){if(!t.init){t.init=1;let r=Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))+e.rng.range(-.4,.4);t.vx=Math.cos(r)*3.4,t.vy=Math.sin(r)*3.4,t.w=e.rng.range(-1,1)}t.a+=t.w*r,i<11&&t.t>1.4&&(t.st=1,t.t2=.62*e.mod.warn,e.emit(`rattle`,t.x,t.y))}else t.st===1?(t.vx*=1-4*r,t.vy*=1-4*r,t.a=Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x)),t.aim=O(e,t,n,t.speed),t.t2-=r,t.t2<=0&&(t.st=2,t.t2=.75,t.vx=Math.cos(t.aim)*t.speed,t.vy=Math.sin(t.aim)*t.speed,t.a=t.aim,e.emit(`spring`,t.x,t.y))):t.st===2?(t.t2-=r,t.t2<=0&&(t.st=3,t.t2=1.7)):(t.vx*=1-1.5*r,t.vy*=1-1.5*r,t.a+=5*r,t.t2-=r,t.t2<=0&&(t.st=0,t.w=.6,t.t=.6))},welder(e,t,n,r){if(t.t2-=r,t.t2<=0){t.t2=.3,t.heal=null;let n=11;for(let r=0;r<e.foes.n;r++){let i=e.foes.items[r];if(i===t||i.dead||i.hp>=i.max||i.type===`welder`)continue;let a=k(e,t,i);a<n&&(n=a,t.heal=i)}}if(t.heal&&!t.heal.dead)D(e,t,t.heal.x,t.heal.y,t.speed,3,r),k(e,t,t.heal)<7&&(t.heal.hp=Math.min(t.heal.max,t.heal.hp+2.2*r));else{let i=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+t.side*.5;D(e,t,n.x+Math.cos(i)*11,n.y+Math.sin(i)*9,t.speed,2,r)}t.a+=g(Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))-t.a)*(1-Math.exp(-4*r)),t.fire<=0&&A(e,t)&&(t.fire=2.4/e.mod.fire,e.emit(`tell`,t.x,t.y),e.shoot(`bar`,t.x,t.y,O(e,t,n,9),9*e.spd,5))},siphon(e,t,n,r){t.t2-=r,t.t2<=0&&(t.t2=2.6,t.side*=-1);let i=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+t.side*1.1;D(e,t,n.x+Math.cos(i)*7.5,n.y+Math.sin(i)*7.5,t.speed*e.spd,1.9,r),t.a=t.h,t.trail=(t.trail||0)-r,t.trail<=0&&A(e,t)&&(t.trail=.17,e.shoot(`burn`,t.x-Math.cos(t.h)*1.6,t.y-Math.sin(t.h)*1.6,0,0,e.mod.cunning?4.2:2.8))},howler(e,t,n,r){let i=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x));if(D(e,t,n.x+Math.cos(i)*11,n.y+Math.sin(i)*8.5,t.speed,1.2,r),t.a+=.7*r,t.t2-=r,t.st===0)t.t2<=0&&A(e,t)&&(t.st=1,t.t2=.8*e.mod.warn,e.emit(`charge`,t.x,t.y),t.glow=1,t.dir=e.rng.sign(),t.sp=e.rng.range(0,m));else if(t.st===1)t.t2<=0&&(t.st=2,t.t2=3.2);else{if(t.gun=(t.gun||0)-r,t.gun<=0){t.gun=.13/e.mod.fire,t.sp+=t.dir*.33;let n=e.mod.cunning?4:3;for(let r=0;r<n;r++)e.shoot(`bead`,t.x,t.y,t.sp+r/n*m,7*e.spd,5)}t.t2<=0&&(t.st=0,t.t2=2.2,t.glow=0)}},coremite(e,t,n,r){if(t.host&&(t.host.dead||t.host.uid!==t.hostId)&&(t.host=null,t.t2=1.1,t.vx=e.rng.range(-6,6),t.vy=e.rng.range(-6,6)),t.host){let i=t.host,a=Math.atan2(e.dy(n.y-i.y),e.dx(n.x-i.x)),o=7*e.spd*r;i.path=null,i.vx+=Math.cos(a)*o,i.vy+=Math.sin(a)*o;let s=Math.hypot(i.vx,i.vy),c=7.5*e.spd;s>c&&(i.vx*=c/s,i.vy*=c/s),t.off=(t.off||0)+.9*r,t.x=e.wx(i.x+Math.cos(t.off)*i.r),t.y=e.wy(i.y+Math.sin(t.off)*i.r),t.vx=i.vx,t.vy=i.vy,t.a=t.off;return}t.t2-=r;let i=null,a=30;if(t.t2<=0)for(let n=0;n<e.rocks.n;n++){let r=e.rocks.items[n];if(r.dead||r.size<2||r.rider)continue;let o=k(e,t,r);o<a&&(a=o,i=r)}i?(D(e,t,i.x,i.y,t.speed*1.5,6,r),a<i.r+1.2&&(t.host=i,t.hostId=i.uid,i.rider=t.uid,t.off=Math.atan2(e.dy(t.y-i.y),e.dx(t.x-i.x)),e.emit(`latch`,t.x,t.y))):(D(e,t,n.x+Math.cos(t.t)*8,n.y+Math.sin(t.t)*8,t.speed,3,r),t.fire<=0&&A(e,t)&&(t.fire=2.6,e.shoot(`bead`,t.x,t.y,O(e,t,n,9),9,4))),t.a=t.h},magpie(e,t,n,r){let i=t.hp<t.max*.45;if(t.t2-=r,t.st===0){let a=Math.atan2(e.dy(t.y-n.y),e.dx(t.x-n.x))+t.side*.8;if(D(e,t,n.x+Math.cos(a)*11,n.y+Math.sin(a)*9,t.speed*(i?1.15:.95),3.4,r),t.a+=g(O(e,t,n,20)-t.a)*(1-Math.exp(-7*r)),t.fire<=0){t.fire=(i?.75:1)/e.mod.fire;for(let n of[-1,1])e.shoot(`needle`,t.x+Math.cos(t.a+n)*.8,t.y+Math.sin(t.a+n)*.8,t.a,16*e.spd,3)}t.t2<=0&&(t.side*=e.rng.sign(),t.st=t.n++%2?1:2,t.t2=.75*e.mod.warn,t.aim=O(e,t,n,20),t.st===1?e.warnLine(t.x,t.y,t.aim,32,t.t2,t):e.emit(`charge`,t.x,t.y))}else if(t.st===1)t.vx*=1-4*r,t.vy*=1-4*r,t.a=t.aim,t.t2<=0&&(t.st=3,t.t2=.62,e.emit(`spring`,t.x,t.y),t.vx=Math.cos(t.aim)*30,t.vy=Math.sin(t.aim)*30,t.h=t.aim);else if(t.st===3){if(t.t2<=0){t.st=0,t.t2=i?1.7:2.4;for(let n=0;n<10;n++)e.shoot(`bead`,t.x,t.y,n/10*m,7*e.spd,4)}}else if(t.vx*=1-3*r,t.vy*=1-3*r,t.t2<=0){t.st=0,t.t2=i?1.7:2.4;let n=t.gadget;if(n===`volley`)for(let n=-4;n<=4;n++)e.shoot(`bead`,t.x,t.y,t.aim+n*.17,(9-Math.abs(n)*.4)*e.spd,4);if(n===`decoys`){for(let n=0;n<2;n++){let r=e.addFoe(`gnat`,t.x,t.y);r&&(r.type=`gnat`,r.decoy=1,r.r=1.3,r.hp=2,r.h=t.aim+(n?1:-1))}for(let n=0;n<8;n++)e.shoot(`needle`,t.x,t.y,n/8*m,10*e.spd,4)}if(n===`grapple`)for(let n=-1;n<=1;n++){let r=t.aim+n*.35,i=e.addRock(t.x+Math.cos(r)*3,t.y+Math.sin(r)*3,Math.cos(r)*14,Math.sin(r)*14,2,`wreck`);i&&(i.grace=.25)}if(n===`firebombs`)for(let n=-1;n<=1;n++)e.shoot(`bomb`,t.x,t.y,t.aim+n*.5,10,1.3)}},stone(e,t,n,r){if(D(e,t,n.x,n.y,t.speed*(t.hp<t.max*.5?1.5:1),.9,r),t.a+=.25*r,t.t2-=r,t.t2<=0){if(t.n++,t.t2=3,e.emit(`charge`,t.x,t.y),t.n%3==0)for(let n=0;n<2;n++)e.addFoe(`coremite`,t.x+Math.cos(n*3)*6,t.y+Math.sin(n*3)*6);else if(t.n%3==1){let r=O(e,t,n,12);for(let n=-1;n<=1;n++){let i=r+n*.5,a=e.addRock(t.x+Math.cos(i)*6.5,t.y+Math.sin(i)*6.5,Math.cos(i)*9,Math.sin(i)*9,2,`ember`);a&&(a.grace=.3)}}else{let n=e.rng.range(0,m);for(let r=0;r<30;r++){let i=r/30*m;Math.abs(g(i-n))<.42||e.shoot(`bead`,t.x+Math.cos(i)*5,t.y+Math.sin(i)*5,i,6.4*e.spd,5)}}}}},ee=1e8,M=(e,t,n=0,r={})=>({kind:e,r:t,hp:n,max:n,armor:e===`armor`||e===`glass`,live:!0,flash:0,lx:0,ly:0,wx:0,wy:0,x:0,y:0,vx:0,vy:0,a:0,uid:++ee,dead:!1,shave:0,fire:0,...r}),N=(e,t,n,r=9)=>{let i=e.target(t,n),a=e.dx(i.x-t),o=e.dy(i.y-n),s=Math.hypot(a,o)/r*e.mod.lead;return Math.atan2(o+i.vy*s,a+i.vx*s)},te=(e,t,n,r,i,a,o,s=0,c=0,l=`bead`)=>{for(let u=0;u<r;u++){let d=s+u/r*m;a.some(e=>Math.abs(g(d-e))<o)||e.shoot(l,t+Math.cos(d)*c,n+Math.sin(d)*c,d,i,7)}},ne=(e,t,n,r,i)=>{let a=e.focus(),o=Math.atan2(e.dy(t.y-a.y),e.dx(t.x-a.x))+.12,s=a.x+Math.cos(o)*n,c=a.y+Math.sin(o)*n*.72,l=e.dx(s-t.x),u=e.dy(c-t.y),d=Math.hypot(l,u),f=1-Math.exp(-1.6*i),p=Math.min(r,d);t.vx+=(l/(d+.01)*p-t.vx)*f,t.vy+=(u/(d+.01)*p-t.vy)*f},re=(e,t,n,r,i,a,o,s)=>{let c=e.beam(t.wx,t.wy,n,r,i,a*e.mod.warn,o,s);return c&&(c.own=t,c.ownId=t.uid),c},ie=e=>e.parts.filter(e=>e.kind===`node`&&e.live).length,ae={toll:{reach:10,init(e,t){let n=[0,3,8,11,14,19];for(let e=0;e<22;e++){if(e===5||e===6||e===16||e===17)continue;let r=n.includes(e);t.parts.push(M(r?`node`:`armor`,r?1.35:1.25,r?t.hps[0]:0,{i:e,half:e<11?-1:1}))}t.core=M(`armor`,2.2,0,{hub:1}),t.parts.push(t.core)},enter(e,t){if(t.phase===2&&(t.core.kind=`core`,t.core.armor=!1),t.phase===3)for(let n of t.parts)n!==t.core&&n.live&&n.i%2&&(n.live=!1,e.emit(`kill`,n.wx,n.wy,1.6,`car`))},step(e,t,n){let r=e.mod.cunning;t.rot+=(t.phase===1?.24:.36)*e.spd*n,t.phase<3&&ne(e,t,t.phase===1?15.5:13.5,3.2,n);let i=t.phase===2?3.4+3.2*Math.sin(t.pt*.95):0,a=Math.cos(t.rot),o=Math.sin(t.rot);for(let e of t.parts)if(e===t.core)e.lx=e.ly=0,e.a=-t.rot*2;else if(t.phase<3){let n=t.rot+e.i/22*m;e.lx=Math.cos(n)*9+e.half*-o*i*1,e.ly=Math.sin(n)*9+e.half*a*i,e.a=n}else{let r=t.rot*(e.i%2?1.7:-1.4)+e.i,i=6+e.i%4*2.5;e.lx+=(Math.cos(r)*i-e.lx)*n*2.5,e.ly+=(Math.sin(r)*i-e.ly)*n*2.5,e.a+=2*n}if(t.cd-=n,t.phase===1&&t.cd<=0&&(t.cd=3/e.mod.fire,t.n++,t.parts.filter(e=>e.kind===`node`&&e.live).forEach((n,i)=>{(i+t.n)%2==0?(re(e,n,n.a,30,.34,.85,.75,.24),r&&re(e,n,n.a+Math.PI,7,.3,.85,.75,.24)):e.later(.5,()=>{if(n.live&&e.boss===t)for(let t=-1;t<=1;t++)e.shoot(`bead`,n.wx,n.wy,N(e,n.wx,n.wy)+t*.24,7.5*e.spd,5)})})),t.phase===2&&t.cd<=0){t.cd=1.7/e.mod.fire,t.n++;let n=N(e,t.x,t.y);if(e.emit(`tell`,t.x,t.y),e.later(.35,()=>{if(e.boss===t&&!t.dying)for(let r=-3;r<=3;r++)e.shoot(`bead`,t.x,t.y,n+r*.21,8*e.spd,5)}),t.n%3==0)for(let r=0;r<2;r++){let i=n+(r?.9:-.9),a=e.addRock(t.x+Math.cos(i)*4,t.y+Math.sin(i)*4,Math.cos(i)*8,Math.sin(i)*8,2,`wreck`);a&&(a.grace=.3)}}t.phase===3&&function(e,t,n,r,i){t.cd-=n,e.target(t.x,t.y),t.st===0?(ne(e,t,11,5,n),t.cd<=0&&(t.st=1,t.cd=.9*e.mod.warn,t.aim=N(e,t.x,t.y,r),e.warnLine(t.x,t.y,t.aim,36,t.cd,null),e.emit(`charge`,t.x,t.y))):t.st===1?(t.vx*=1-4*n,t.vy*=1-4*n,t.cd<=0&&(t.st=2,t.cd=.75,t.vx=Math.cos(t.aim)*r,t.vy=Math.sin(t.aim)*r,e.emit(`spring`,t.x,t.y))):t.cd<=0&&(t.st=0,t.cd=1.9/e.mod.fire,te(e,t.x,t.y,i,7*e.spd,[],0),e.mod.cunning&&te(e,t.x,t.y,i,5*e.spd,[],0,.2))}(e,t,n,20,12)}},choir:{reach:11,init(e,t){for(let e=0;e<5;e++)[3.6,5.6,7.4,9].forEach((n,r)=>t.parts.push(M(`glass`,[1.4,1.2,1,.75][r],0,{k:e,R:n,j:r}))),t.parts.push(M(`node`,1.05,t.hps[0],{k:e,R:10.4,j:4}));t.core=M(`armor`,2.3,0,{hub:1}),t.parts.push(t.core),t.pet=Array.from({length:5},(e,t)=>({x:0,y:0,a:t/5*m}))},enter(e,t){t.core.kind=`core`,t.core.armor=!1},step(e,t,n){let r=e.focus(),i=t.phase===3?1.05:.3;t.rot+=i*e.spd*n,ne(e,t,t.phase===2?9:14,t.phase===2?4:3,n),t.core.lx=t.core.ly=0,t.core.a=t.rot,t.phase===2&&(t.ox=(t.ox??0)+(e.dx(r.x-t.x)-(t.ox??0))*n*.9,t.oy=(t.oy??0)+(e.dy(r.y-t.y)-(t.oy??0))*n*.9);for(let e of t.parts){if(e===t.core)continue;let r=e.k/5*m,i,a;if(t.phase===2){let n=r+t.pt*.32,o=t.ox+Math.cos(n)*15.5,s=t.oy+Math.sin(n)*12.5,c=n+t.pt*.8,l=e.R-6;i=o+Math.cos(c)*l,a=s+Math.sin(c)*l,e.a=c}else{let n=t.rot+r,o=t.phase===3?2+e.R*.62:e.R+.5*Math.sin(t.pt*1.4+e.k);i=Math.cos(n)*o,a=Math.sin(n)*o,e.a=n}let o=Math.min(1,n*(t.pt<1.5?2.5:14));e.lx+=(i-e.lx)*o,e.ly+=(a-e.ly)*o}if(t.cd-=n,t.phase===1&&t.cd<=0){t.cd=.62/e.mod.fire,t.n++;let n=t.parts.filter(e=>e.kind===`node`&&e.live),r=t.n%8;if(r<n.length){let t=n[r];re(e,t,t.a,30,.3,.9,1,.3*e.spd),e.emit(`sing`,t.wx,t.wy,r)}else if(r===6&&n.length){let r=n[t.n%n.length];for(let t=-1;t<=1;t++)e.shoot(`needle`,r.wx,r.wy,N(e,r.wx,r.wy)+t*.2,13*e.spd,4)}}if(t.phase===2&&t.cd<=0){t.cd=.75/e.mod.fire,t.n++;let n=t.n%5,r=t.parts.find(e=>e.k===n&&e.j===3);e.emit(`sing`,r.wx,r.wy,n);let i=N(e,r.wx,r.wy);e.warnLine(r.wx,r.wy,i,26,.5*e.mod.warn,null),e.later(.5*e.mod.warn,()=>{if(e.boss===t&&!t.dying)for(let t=0;t<3;t++)e.shoot(`needle`,r.wx,r.wy,i,(17-t*2.4)*e.spd,4)}),e.mod.cunning&&n===0&&te(e,t.x,t.y,14,6,[],0)}if(t.phase===3&&t.cd<=0){t.cd=.17/e.mod.fire,t.n++;for(let n=0;n<2;n++)e.shoot(`bead`,t.x,t.y,t.n*.29+n*Math.PI,7.4*e.spd,6);if(t.n%26==0){let n=e.rng.range(0,m);for(let r of[0,Math.PI])re(e,t.core,n+r,32,.4,.95,1.6,.45);e.emit(`sing`,t.x,t.y,4)}if(t.n%40==20)for(let n=0;n<4;n++){let n=e.rng.range(0,m),r=e.addRock(t.x+Math.cos(n)*4,t.y+Math.sin(n)*4,Math.cos(n)*9,Math.sin(n)*9,1,`crystal`);r&&(r.grace=.3)}}}},haul:{reach:4,init(e,t){t.h=Math.atan2(e.dy(e.focus().y-t.y),e.dx(e.focus().x-t.x)),t.head=M(`armor`,1.9,0,{hub:1,engine:1}),t.parts.push(t.head),[`gun`,`crate`,`tank`,`gun`,`crate`,`gun`,`tank`,`crate`,`gun`,`crate`,`gun`,`crate`].forEach((e,n)=>t.parts.push(M(e===`gun`?`node`:e===`tank`?`tank`:`armor`,1.55,e===`gun`?t.hps[0]:e===`tank`?6:0,{car:e,i:n,fire:1+n*.27}))),t.trail=[];for(let e=0;e<160;e++)t.trail.push({x:t.x-Math.cos(t.h)*e*.5,y:t.y-Math.sin(t.h)*e*.5,a:t.h});t.ux=t.x,t.uy=t.y},enter(e,t){if(t.phase===2){for(let e of[2,5,8])t.parts.push(M(`core`,.95,0,{pin:1,i:e}));for(let e of t.parts)e.car&&=(e.live=!0,e.dead=!1,e.kind=`armor`,e.armor=!0,`crate`)}if(t.phase===3){for(let n of t.parts){if(n.car&&n.live){n.live=!1;let t=e.rng.range(0,m);n.i%2&&e.addRock(n.wx,n.wy,Math.cos(t)*7,Math.sin(t)*7,2,`wreck`),e.emit(`kill`,n.wx,n.wy,2,`car`)}n.pin&&(n.live=!1)}t.parts.push(t.core=M(`core`,1.6,0,{furnace:1})),t.st=0,t.cd=2}},step(e,t,n){let r=e.target(t.x,t.y),i=9.6*e.spd;if(t.phase===1){t.t2=(t.t2||0)-n,t.t2<=0&&(t.t2=3.2,t.side=e.rng.sign());let i=Math.atan2(e.dy(r.y-t.y),e.dx(r.x-t.x))+Math.PI/2*t.side;oe(e,t,r.x+Math.cos(i)*9,r.y+Math.sin(i)*9,1.25,n)}else if(t.phase===2){let a=t.pt%9/9,o=a<.7?15-a/.7*6.5:8.5+(a-.7)/.3*6.5;t.cx=(t.cx??r.x)+e.dx(r.x-(t.cx??r.x))*n*.55,t.cy=(t.cy??r.y)+e.dy(r.y-(t.cy??r.y))*n*.55;let s=Math.atan2(e.dy(t.y-t.cy),e.dx(t.x-t.cx))+.5;i=11.5*e.spd,oe(e,t,t.cx+Math.cos(s)*o,t.cy+Math.sin(s)*o,2.4,n)}else if(t.st===1)i=.5,t.cd-=n,t.h+=h(g(t.aim-t.h),-5*n,5*n),t.cd<=0&&(t.st=2,t.cd=.95,e.emit(`spring`,t.x,t.y));else if(t.st===2)i=27*e.spd,t.cd-=n,t.gun=(t.gun||0)-n,t.gun<=0&&(t.gun=.1,e.shoot(`burn`,t.x-Math.cos(t.h)*3,t.y-Math.sin(t.h)*3,0,0,2.6)),t.cd<=0&&(t.st=0,t.cd=2.6);else{if(i=11*e.spd,t.cd-=n,oe(e,t,r.x+Math.cos(t.pt)*9,r.y+Math.sin(t.pt)*9,2.1,n),t.gun=(t.gun||0)-n,t.gun<=0){t.gun=.95/e.mod.fire;let n=N(e,t.x,t.y);for(let r=-2;r<=2;r++)e.shoot(`bead`,t.x,t.y,n+r*.2,8.5*e.spd,5)}t.cd<=0&&(t.st=1,t.cd=.85*e.mod.warn,t.aim=N(e,t.x,t.y,24),e.warnLine(t.x,t.y,t.aim,40,t.cd,null))}t.vx=Math.cos(t.h)*i,t.vy=Math.sin(t.h)*i,t.ux+=t.vx*n,t.uy+=t.vy*n;let a=t.trail[0];if(Math.hypot(t.ux-a.x,t.uy-a.y)>=.5){let e=t.trail.pop();e.x=t.ux,e.y=t.uy,e.a=t.h,t.trail.unshift(e)}for(let e of t.parts)if(e===t.head)e.lx=e.ly=0,e.a=t.h;else if(e.furnace)e.lx=-Math.cos(t.h)*2.7,e.ly=-Math.sin(t.h)*2.7,e.a=t.h;else{let n=t.trail[Math.min(159,Math.round((e.pin?e.i+1.5:e.i+1)*6.6))];e.lx=n.x-t.ux,e.ly=n.y-t.uy,e.a=n.a}if(t.phase<3){for(let r of t.parts)if(r.live&&r.car&&(t.phase!==1||r.car===`gun`)&&(r.fire-=n,r.fire<=0)){r.fire=(t.phase===1?2:4.2)/e.mod.fire*e.rng.range(.85,1.15);let n=e.focus();if(Math.abs(e.dx(r.wx-n.x))<e.viewW/2){if(t.phase===1){let t=N(e,r.wx,r.wy);e.shoot(`bead`,r.wx,r.wy,t,8.5*e.spd,5),e.mod.cunning&&e.shoot(`bead`,r.wx,r.wy,t,6*e.spd,5)}else e.shoot(`bead`,r.wx,r.wy,N(e,r.wx,r.wy),5.6*e.spd,5)}}}if(e.wallsOn)for(let n=0;n<e.fields.n;n++){let r=e.fields.items[n];if(r.type===`wall`&&!r.dead&&e.segDist(r,t.x,t.y)<r.r+1.6){r.dead=!0,e.emit(`tear`,r.x,r.y,r.a,`wall`);for(let n=0;n<3;n++){let i=e.rng.range(0,m);e.addRock(r.x+Math.cos(r.a)*(n-1)*3,r.y+Math.sin(r.a)*(n-1)*3,Math.cos(i)*4+t.vx*.3,Math.sin(i)*4+t.vy*.3,2,`wreck`)}}}}},lamp:{reach:8,init(e,t){t.bell=M(`armor`,4.7,0,{hub:1,bell:1}),t.parts.push(t.bell);for(let e=0;e<8;e++)t.parts.push(M(`armor`,1.15,0,{rim:e}));t.hp=t.max=t.hps[0],t.gasT=.6},enter(e,t){if(t.phase===2){t.bell.live=!1,t.parts.push(t.core=M(`core`,2.3,0));for(let e=0;e<4;e++)for(let n=0;n<5;n++)t.parts.push(M(`armor`,.85,0,{pipe:e,j:n}))}if(t.phase===3){for(let n of t.parts)n!==t.core&&n.live&&(n.live=!1,e.emit(`kill`,n.wx,n.wy,1.4,`car`));t.ax=t.x,t.ay=t.y,e.emit(`dark`,t.x,t.y)}},step(e,t,n){e.target(t.x,t.y),t.rot+=.3*n,t.gasT-=n;let r=0;for(let t=0;t<e.fields.n;t++)e.fields.items[t].type===`gas`&&!e.fields.items[t].dead&&r++;if(t.gasT<=0&&r<(t.phase===1?8:5)){t.gasT=t.phase===1?1.5:2.8;let n=N(e,t.x,t.y)+e.rng.range(-1,1),r=e.addField(`gas`,t.x+Math.cos(n)*6.5,t.y+Math.sin(n)*6.5,2.9,15);r&&(r.vx=Math.cos(n)*1.5,r.vy=Math.sin(n)*1.5,e.emit(`vent`,t.x+Math.cos(n)*5,t.y+Math.sin(n)*5,n))}if(t.phase<3)ne(e,t,13,2.6,n);else{let r=e.focus();t.ax+=e.dx(r.x-t.ax)*n*.7,t.ay+=e.dy(r.y-t.ay)*n*.7;let i=Math.sin(t.pt*1.05),a=t.ax+i*16,o=t.ay+8.5-Math.cos(i*1.2)*1.5-3*Math.cos(t.pt*2.1);t.vx=h(e.dx(a-t.x)/n,-22,22)*.12+t.vx*.88,t.vy=h(e.dy(o-t.y)/n,-22,22)*.12+t.vy*.88}for(let e of t.parts)if(e.bell||e===t.core)e.lx=e.ly=0,e.a=t.rot;else if(e.rim!==void 0){let n=t.rot+e.rim/8*m,r=t.phase===2?6.6:5.4;e.lx=Math.cos(n)*r,e.ly=Math.sin(n)*r,e.a=n}else{let n=e.pipe/4*m+t.rot*.8+Math.sin(t.pt*.85+e.pipe)*.6+Math.sin(t.pt*.85+e.pipe-.5)*.1*e.j,r=7.6+e.j*1.7;e.lx=Math.cos(n)*r,e.ly=Math.sin(n)*r,e.a=n}if(t.cd-=n,t.phase===1&&t.cd<=0){t.cd=2.5/e.mod.fire;let n=N(e,t.x,t.y)+e.rng.range(-.7,.7);te(e,t.x,t.y,26,6*e.spd,[n,n+Math.PI],.38,t.n++*.1,5),e.emit(`charge`,t.x,t.y)}if(t.phase===2&&t.cd<=0&&(t.cd=.24/e.mod.fire,t.n++,t.n%9<4&&e.shoot(`bead`,t.x,t.y,N(e,t.x,t.y)+(t.n%9-1.5)*.17,8.5*e.spd,5),t.n%3==0)){let n=t.parts.find(e=>e.pipe===t.n/3%4&&e.j===4);n&&e.shoot(`burn`,n.wx,n.wy,0,0,2.2)}if(t.phase===3&&t.cd<=0){if(t.cd=.15/e.mod.fire,t.n++,t.n%60<40)for(let n=0;n<3;n++)e.shoot(`bead`,t.x,t.y,t.n*.21+n*m/3,7*e.spd,5);if(t.n%60==50){let n=N(e,t.x,t.y)+e.rng.range(-.5,.5);te(e,t.x,t.y,30,7.4*e.spd,[n,n+2.1,n-2.1],.3)}e.mod.cunning&&t.n%45==0&&e.shoot(`bomb`,t.x,t.y,N(e,t.x,t.y),11,1.2)}}},heart:{reach:9,init(e,t){t.core=M(`armor`,3.3,0,{hub:1}),t.parts.push(t.core);for(let e=0;e<10;e++)t.parts.push(M(`node`,1.75,t.hps[0],{plate:e}));e.pulseT=.01},enter(e,t){if(t.phase===2){t.core.kind=`core`,t.core.armor=!1;for(let e=0;e<3;e++)t.parts.push(M(`armor`,[1.5,1.8,1.3][e],0,{rig:e}))}if(t.phase===3){for(let n of t.parts)n.rig!==void 0&&(n.live=!1,e.emit(`kill`,n.wx,n.wy,2,`car`));t.core.live=!1;for(let e=0;e<3;e++)t.parts.push(M(`core`,2.2,0,{lobe:e}))}},step(e,t,n){t.rot+=(t.phase===3?.8:.36)*e.spd*n,ne(e,t,t.phase===1?14.5:12.5,2.2,n);let r=Math.max(0,e.pulse);for(let e of t.parts)if(e===t.core)e.lx=e.ly=0,e.a=t.rot*.4;else if(e.plate!==void 0){let n=t.rot+e.plate/10*m,i=8.4-r*1.2;e.lx=Math.cos(n)*i,e.ly=Math.sin(n)*i,e.a=n}else if(e.rig!==void 0){let n=-t.rot*1.2,r=5.4+e.rig*2.3;e.lx=Math.cos(n)*r,e.ly=Math.sin(n)*r,e.a=n}else{let n=t.rot+e.lobe/3*m,i=3.7-r*1.3;e.lx=Math.cos(n)*i,e.ly=Math.sin(n)*i,e.a=n}if(e.beatNow){t.n++;let n=N(e,t.x,t.y)+e.rng.range(-.8,.8);if(te(e,t.x,t.y,t.phase===1?26:30,(t.phase===3?8:6.8)*e.spd,[n,n+m/3,n-m/3],.32,0,3),t.phase===2&&t.n%3==0)for(let n=0;n<2;n++){let n=e.rng.range(0,m);e.addRock(t.x+Math.cos(n)*16,t.y+Math.sin(n)*14,0,0,2,`ember`),e.addFoe(`coremite`,t.x+Math.cos(n)*5,t.y+Math.sin(n)*5)}}if(t.cd-=n,t.phase===1&&t.cd<=0){t.cd=1.5/e.mod.fire;let n=t.parts.filter(e=>e.plate!==void 0&&e.live);if(n.length){let r=e.rng.pick(n);e.emit(`tell`,r.wx,r.wy),e.later(.4,()=>{if(r.live&&e.boss===t)for(let t=0;t<3;t++)e.shoot(`needle`,r.wx,r.wy,N(e,r.wx,r.wy),(14-t*2)*e.spd,4)})}}if(t.phase===2&&t.cd<=0){t.cd=5.4/e.mod.fire;let n=t.parts.find(e=>e.rig===2);re(e,n,n.a,34,.55,1.1,2.6,-.43*e.spd),e.emit(`charge`,n.wx,n.wy)}if(t.phase===3&&t.cd<=0){if(t.cd=.21/e.mod.fire,t.gun=(t.gun||0)+1,t.gun%50<30)for(let n=0;n<3;n++){let r=t.rot*1.6+n/3*m;e.shoot(`bead`,t.x+Math.cos(r)*4,t.y+Math.sin(r)*4,r,7.6*e.spd,5)}if(t.gun%14==0&&e.comet(),t.gun%60==45){let n=N(e,t.x,t.y);for(let r of[0,Math.PI*.66,-Math.PI*.66])re(e,t.parts.find(e=>e.lobe===0),n+r+.5,34,.4,1,1.4,.3)}}}}};function oe(e,t,n,r,i,a){let o=Math.atan2(e.dy(r-t.y),e.dx(n-t.x));t.h+=h(g(o-t.h),-i*a,i*a)}function se(e,t,n){let r=e.cfg.bosses[t],i=e.mod.hp*(e.players.length>1?1.4:1)*(1+.12*e.dir.loop),a=C(e,e.rng.pick([0,Math.PI,Math.PI/2,-Math.PI/2]),ae[t].reach+1),o={id:t,name:n,uid:++ee,x:e.wx(a.x),y:e.wy(a.y),vx:0,vy:0,rot:0,phase:1,hps:r.hp.map((e,n)=>t===`lamp`&&n===0?e:e*i),hp:0,max:1,parts:[],t:0,pt:0,cd:2.6,n:0,st:0,shield:2.4,flash:0,reach:ae[t].reach,dying:0,core:null,frac:1};return e.boss=o,ae[t].init(e,o),o.nodes=ie(o),P(e,o,0),e.emit(`boss`,o.x,o.y,0,t),o}function P(e,t,n){for(let r of t.parts){if(!r.live)continue;let i=e.wx(t.x+r.lx),a=e.wy(t.y+r.ly);n>0&&(r.vx=h(e.dx(i-r.wx)/n,-40,40),r.vy=h(e.dy(a-r.wy)/n,-40,40)),r.wx=r.x=i,r.wy=r.y=a,r.flash>0&&(r.flash-=n*8)}}function ce(e,t){if(t.phase===3){t.dying=3.2,e.wipe(!1);for(let t=0;t<e.foes.n;t++)e.hurtFoe(e.foes.items[t],999,e.foes.items[t].x,e.foes.items[t].y,null);e.emit(`bossdying`,t.x,t.y,0,t.id),e.timers=[],e.stat.bosses++,e.addScore(e.cfg.bosses[t.id].score,t.x,t.y,`num`)}else{t.phase++,t.pt=0,t.cd=2.2,t.n=0,t.shield=1.5,e.wipe(!1),t.hp=t.max=t.hps[t.phase-1],ae[t.id].enter(e,t);for(let t of e.players)t.safe=Math.max(t.safe,.6);e.emit(`bossphase`,t.x,t.y,t.phase,t.id),e.addPickup(t.x,t.y,t.phase===2?e.nextDrop():`cell`)}}function le(e,t,n,r,i,a,o){if(t.dying)return!1;if(!n){if(t.shield>0)return!1;if(t.id===`lamp`&&t.phase===1)return o===`gas`&&e.t-(t.crackT||-9)>.7&&(t.crackT=e.t,--t.hp,t.flash=1,t.bell.flash=1,e.hitChain(4),e.addScore(1500,t.x,t.y,`num`),e.emit(`crack`,t.x,t.y,3-t.hp)),!0;let n=null,s=1e9;for(let r of t.parts)if(r.live&&!r.armor){let t=Math.hypot(e.dx(r.wx-i),e.dy(r.wy-a));t<s&&(s=t,n=r)}return n&&s<12&&ue(e,t,n,r,n.wx,n.wy),!0}for(let o of t.parts)if(!(!o.live||Math.hypot(e.dx(i-o.wx),e.dy(a-o.wy))>o.r+n.r)){if(o.kind===`glass`){if(n.hitId===o.uid||n.bent>=2){if(n.bent>=2)return e.emit(`ping`,i,a,0),!0;continue}n.hitId=o.uid,n.bent++;let t=Math.atan2(n.vy,n.vx),r=Math.hypot(n.vx,n.vy);for(let s of[-.5,.5]){let c=e.shots.spawn();c&&Object.assign(c,{x:i,y:a,vx:Math.cos(t+s)*r,vy:Math.sin(t+s)*r,life:.5,dmg:n.dmg,r:n.r,kind:n.kind,drift:n.drift,pierce:0,who:n.who,seek:0,hitId:o.uid,bent:n.bent})}return e.emit(`prism`,i,a,t),!0}if(o.armor||t.shield>0)return e.emit(`ping`,i,a,Math.atan2(n.vy,n.vx)),o.bell&&e.emit(`hint`,i,a,0,`gas`),!0;if(!(n.pierce>0&&n.hitId===o.uid))return n.hitId=o.uid,ue(e,t,o,r,i,a),n.pierce>0?(n.pierce--,!1):!0}return!1}function ue(e,t,n,r,i,a){n.flash=1,e.hitChain(.34),e.emit(`hit`,i,a,1.5,`boss`),n.kind===`core`?(t.hp-=r,t.flash=1,e.addScore(10,i,a)):(n.hp-=r,n.hp>0||(n.live=!1,n.dead=!0,e.hitChain(3),e.addScore(1200,n.wx,n.wy,`num`),e.emit(`kill`,n.wx,n.wy,n.r*1.7,`car`),n.kind===`tank`&&e.burst(n.wx,n.wy,6.5,6,`gas`)))}var de=[`intro`,0,1,2,3,4,`rest`,`mini`,5,6,7,`warn`,`boss`,`clear`],fe=class{constructor(e,t){e.dir=this,this.s=e,this.mode=t.mode||`campaign`,this.loop=t.loop||0,this.zone=t.zone||0,this.i=t.step||0,this.k=t.wave||0,this.t=0,this.wait=0,this.queue=[],this.stage=``,this.found={},this.waveName=``,this.elapsed=t.elapsed||0,this.pulseAlways=!1,this.deathsAt=0,this.maintain=0;let n=e.data.CONFIG.loop;e.mod.speed=e.base.speed*(1+n.speed*this.loop),e.mod.fire=e.base.fire*(1+n.fire*this.loop),e.mod.count=e.base.count*(1+n.count*this.loop),this.mode===`score`&&(this.left=180),this.enterZone(this.zone,!0),this.begin()}get z(){return this.s.data.ZONES[this.zone]}pickKind(){let e=this.s.rng,t=this.mode===`campaign`?[[`ice`,`ice`,`ice`,`slab`,`ice`,`geode`],[`crystal`,`ice`,`crystal`,`slab`],[`wreck`,`wreck`,`iron`,`wreck`,`slab`],[`ice`,`slab`,`ice`,`ember`],[`ember`,`ember`,`iron`,`ember`,`geode`]][this.zone]:this.s.data.ENDLESS.kinds[this.zone];return e.pick(t)}enterZone(e,t){let n=this.s;this.zone=e;let r=this.z.env;if(n.flowOn=r.flow||0,this.pulseAlways=!!r.pulse,n.pulseT=r.pulse?.01:0,n.pulse=0,r.pulse){let e=n.focus();n.well={x:n.wx(e.x+20),y:n.wy(e.y+10)}}for(let e=0;e<n.fields.n;e++)n.fields.items[e].dead=!0;if(n.fields.sweep(),r.walls&&this.addWalls(r.walls),r.prisms)for(let e=0;e<r.prisms;e++){let t=e/r.prisms*m;n.addField(`prism`,n.fc.x+Math.cos(t)*22,n.fc.y+Math.sin(t)*17,1.5,1e9)}if(r.gas)for(let e=0;e<4;e++){let t=e/4*m+.6;n.addField(`gas`,n.fc.x+Math.cos(t)*18,n.fc.y+Math.sin(t)*12,3.2,30+e*5)}n.emit(`zone`,0,0,e,+!!t,this.loop)}addWalls(e){let t=this.s,n=t.focus(),r=0;for(let i=0;i<80&&r<e;i++){let e=t.rng.range(-46,46),i=t.rng.range(-28,28);if(Math.hypot(e,i)<12)continue;let a=!0;for(let r=0;r<t.fields.n;r++){let o=t.fields.items[r];Math.hypot(t.dx(o.x-n.x-e),t.dy(o.y-n.y-i))<15&&(a=!1)}if(!a)continue;let o=t.addField(`wall`,n.x+e,n.y+i,1.15,1e9);o&&(o.vx*=.9,o.vy*=.9,o.w=t.rng.range(.05,.16)*t.rng.sign(),o.len=t.rng.range(4,6),r++)}t.wallsOn=!0}threats(){let e=this.s,t=0;for(let n=0;n<e.rocks.n;n++){let r=e.rocks.items[n];!r.dead&&!r.comet&&(t+=r.size>2?2:r.size>1?1:.5)}for(let n=0;n<e.foes.n;n++)e.foes.items[n].dead||(t+=3);return t}say(e){this.s.emit(`say`,0,0,0,e)}begin(){let e=this.s,t=this.mode;if(this.t=0,e.gather=!1,e.calm=!1,t===`campaign`){let t=de[this.i];if(this.stage=typeof t==`number`?`wave`:t,e.emit(`checkpoint`),t===`intro`)this.say(this.z.id+`.intro`),this.dur=3.4,e.emit(`title`,0,0,0,this.z.name,this.z.tag);else if(typeof t==`number`)this.startWave(this.z.waves[t]),this.say(this.z.id+`.w`+t),e.emit(`wave`,0,0,t,this.waveName);else if(t===`rest`)this.dur=e.cfg.zone.rest,e.calm=!0,e.emit(`rest`),this.say(this.z.id+`.rest`),this.z.id===`outer`&&this.goldRock();else if(t===`mini`)this.startMini();else if(t===`warn`){for(let t=0;t<e.foes.n;t++)e.hurtFoe(e.foes.items[t],999,e.foes.items[t].x,e.foes.items[t].y);this.dur=e.cfg.zone.warn,e.calm=!0,e.emit(`bosswarn`,0,0,0,this.z.bossName,this.z.boss),this.say(this.z.id+`.warn`)}else t===`boss`?(this.trim(8),se(e,this.z.boss,this.z.bossName),this.say(this.z.id+`.boss`)):t===`clear`&&(this.dur=e.cfg.zone.clear,e.calm=!0,e.stat.zones++,e.lives<e.cfg.maxLives&&(e.lives++,e.emit(`ship`)),e.emit(`zoneclear`,0,0,this.zone),this.say(this.z.id+`.clear`))}else if(t===`rush`){let t=this.i%10;this.zone=Math.floor(t/2),t%2==0?(this.i>0&&this.enterZone(this.zone),this.stage=`mini`,this.startMini()):(this.stage=`boss`,e.emit(`bosswarn`,0,0,0,this.z.bossName,this.z.boss),this.trim(4),e.later(2.4,()=>se(e,this.z.boss,this.z.bossName))),e.emit(`checkpoint`)}else this.stage=`wave`,this.startMix(),e.emit(`checkpoint`)}goldRock(){let e=this.s,t=C(e,e.rng.range(0,m),1),n=e.focus(),r=Math.atan2(e.dy(n.y-t.y),e.dx(n.x-t.x))+.5,i=e.addRock(t.x,t.y,Math.cos(r)*5,Math.sin(r)*5,1,`iron`);i&&(i.gold=1,i.hp=3,this.gold=i,this.goldId=i.uid)}startWave(e){this.queue=e.spawns.map(e=>({t:e[0],p:e[1],o:e[2]})),this.waveT=e.t,this.waveName=e.name}startMini(){let e=this.s,t=this.z,n=C(e,e.rng.range(0,m),3);this.trim(10),this.miniLive=!0;let r=e.addFoe(t.mini,n.x,n.y);if(r&&(r.gadget=t.gadget),this.say(t.id+`.mini`),e.emit(`mini`,0,0,0,t.mini),t.mini===`stone`)for(let t=0;t<2;t++)e.addFoe(`coremite`,n.x+t*3,n.y+4)}miniDown(){this.miniLive=!1,this.say(this.z.id+`.minidown`),this.t=0}startMix(){let e=this.s,t=e.data.ENDLESS,n=this.k,r=4+n*.85+(this.mode===`score`?3:0);r=Math.min(17,r),this.queue=[];let i=0,a={},o=t.extra[this.zone];o&&e.rng.chance(.7)&&this.queue.push({t:0,p:o[0],o:o[1]});let s=e.rng.int(0,1);for(;r>1;){let o=(s++%2?t.foes:t.rocks).filter(e=>e[2]<=r&&!a[e[0]+(e[1].type||``)]);if(!o.length)break;let c=e.rng.pick(o);a[c[0]+(c[1].type||``)]=1,r-=c[2];let l={...c[1]};l.speed&&(l.speed*=1+Math.min(.35,n*.012)),e.rng.chance(.2)&&l.size===2&&(l.size=1),this.queue.push({t:i,p:c[0],o:l}),i+=e.rng.range(1.5,3.4)}this.waveT=Math.max(11,i+6),this.waveName=`Wave `+(n+1),e.emit(`wave`,0,0,n,this.waveName)}trim(e){let t=this.s,n=t.focus(),r=0;for(let i=0;i<t.rocks.n;i++){let a=t.rocks.items[i];a.dead||((Math.abs(t.dx(a.x-n.x))>t.viewW/2+3||Math.abs(t.dy(a.y-n.y))>t.viewH/2+3)&&r>=e?a.dead=!0:r++)}}died(){this.deathsAt++}secret(e,t,n){let r=this.s;if(this.found[e]||this.z.id!==e)return;this.found[e]=1;let i=r.focus(),a=r.rng.range(0,m);r.addPickup(i.x+Math.cos(a)*6,i.y+Math.sin(a)*6,`log`),r.emit(`secret`,t,n)}gotLog(){this.s.stat.secrets++,this.s.emit(`log`,0,0,this.zone)}bossDown(e){this.s;for(let e of[this.z])this.say(e.id+`.bossdown`);this.mode===`campaign`&&e.id===`heart`?this.startEscape():(this.t=0,this.stage=`after`,this.dur=2.6)}startEscape(){let e=this.s,t=e.cfg.escape,n=e.focus();e.pulseT=0,e.pulse=0;for(let t=0;t<e.rocks.n;t++)e.rocks.items[t].dead=!0;for(let t=0;t<e.fields.n;t++)e.fields.items[t].dead=!0;this.stage=`escape`,this.t=0,e.escape={x:0,len:t.length,front:t.start,last:n.x,next:14,mid:0,towed:0,fx:n.x,krell:{p:118,y:0,on:1}};for(let t of e.players)t.safe=Math.max(t.safe,2.5);e.emit(`escape`),this.say(`escape.start`)}stepEscape(e){let t=this.s,n=t.escape,r=t.cfg.escape,i=t.focus();if(n.x+=t.dx(i.x-n.last),n.last=i.x,n.done){n.after+=e,n.after>3.4&&(t.won=!0,t.over=!0,t.emit(`won`,0,0,n.towed));return}let a=Math.min(r.frontMax,r.front+this.t*.1)*Math.sqrt(t.spd)*(n.towed?.94:1);n.front=Math.max(n.front+a*e,n.x-30),n.gap=n.x-n.front;for(let e of t.players)e.alive&&e.safe<=0&&t.dx(e.x-i.x)+n.gap<.5&&(t.hurtPlayer(e,`collapse`),n.front-=16);for(n.gap<1&&(n.front=n.x-18);n.next<n.x+40&&n.next<n.len-6;){n.mid+=t.rng.range(-2.6,2.6),n.mid=Math.max(-9,Math.min(9,n.mid));let e=i.x+(n.next-n.x);for(let r of[-1,1])for(let a=0;a<3;a++){let o=t.addRock(e+t.rng.range(-1,1),n.mid+(n.y0??=i.y)+r*(5.6+a*4.4+t.rng.range(0,1.4)),t.rng.range(-.6,.6),-r*t.rng.range(0,.5),a?3:2,`ember`);o&&(o.grace=0)}t.rng.chance(.35)&&t.addRock(e,n.y0+n.mid+t.rng.range(-3,3),t.rng.range(-3,-1),0,2,t.rng.chance(.3)?`geode`:`ember`),n.next+=7.4}for(let e=0;e<t.rocks.n;e++){let r=t.rocks.items[e];!r.dead&&r.t>2&&t.dx(r.x-i.x)<-Math.min(26,n.gap+2)&&(r.dead=!0,t.rng.chance(.4)&&t.emit(`kill`,r.x,r.y,1.4,`rock`))}let o=n.krell;if(o.on){if(o.wx=t.wx(i.x+o.p-n.x),o.wy=t.wy((n.y0??i.y)+n.mid*0+o.y),Math.abs(o.p-n.x)<34){o.seen||(o.seen=1,o.y=n.mid+1,this.say(`escape.krell`));for(let e of t.players)e.alive&&Math.hypot(t.dx(e.x-o.wx),t.dy(e.y-o.wy))<3&&(o.on=0,n.towed=1,t.addScore(25e3,e.x,e.y,`tow`),t.emit(`towed`,e.x,e.y,e.i),this.say(`escape.tow`))}n.x>o.p+16&&(o.on=0,n.towed||this.say(`escape.left`))}if(n.x>n.len){n.done=!0,n.after=0;for(let e=0;e<t.rocks.n;e++){let n=t.rocks.items[e];t.dx(n.x-i.x)>4&&(n.dead=!0)}for(let e of t.players)e.safe=99;t.addScore(2e4,i.x,i.y,`num`),t.emit(`lane`)}}step(e){let t=this.s;if(this.t+=e,this.elapsed+=e,this.mode===`score`&&(this.left-=e,this.left<=0&&!t.over))t.over=!0,t.emit(`over`,0,0,1);else{if(this.gold&&(this.gold.uid!==this.goldId||this.gold.dead)&&((this.gold.hp<=0||this.gold.uid!==this.goldId)&&this.secret(`outer`,this.gold.x,this.gold.y),this.gold.gold=0,this.gold=null),this.z.id===`wreck`){let e=t.stat.bounce||0;e!==this.bN&&(this.bN=e,this.bT=(this.bT||[]).filter(e=>t.t-e<5),this.bT.push(t.t),this.bT.length>=3&&this.secret(`wreck`,0,0))}if(this.z.id===`core`&&this.stage===`rest`)for(let e of t.players)e.alive&&e.still>5&&this.secret(`core`,e.x,e.y);if(this.maintain-=e,this.maintain<=0&&this.stage!==`escape`){this.maintain=1.2;let e=this.z.env,n=0,r=0,i=0;for(let e=0;e<t.fields.n;e++){let a=t.fields.items[e];a.dead||(a.type===`gas`&&n++,a.type===`prism`&&r++,a.type===`wall`&&i++)}if(e.gas&&n<e.gas&&!(t.boss&&t.boss.id===`lamp`)){let e=C(t,t.rng.range(0,m),-3),n=t.focus(),r=Math.atan2(t.dy(n.y-e.y),t.dx(n.x-e.x)),i=t.addField(`gas`,e.x,e.y,t.rng.range(2.6,3.8),24);i&&(i.vx=Math.cos(r)*1.3,i.vy=Math.sin(r)*1.3)}if(e.prisms&&r<3){let e=C(t,t.rng.range(0,m),4);t.addField(`prism`,e.x,e.y,1.5,1e9)}e.walls&&i<4&&!t.boss&&this.addWalls(1)}if(this.stage===`escape`)this.stepEscape(e);else if(!(this.stage===`boss`||this.stage===`mini`&&this.miniLive)){if(this.stage===`mini`)this.t>1.8&&this.advance();else if(this.stage===`wave`){for(let e of this.queue)!e.done&&this.t>=e.t&&(e.done=1,T[e.p](t,e.o));let e=this.queue.every(e=>e.done),n=this.threats();this.t>this.waveT&&(t.gather=!0),e&&(this.t>this.waveT*.5&&n<=2||this.t>this.waveT*.85&&n<=12||this.t>this.waveT*1.2)&&(t.stat.waves++,this.advance())}else this.t>this.dur&&this.advance()}}}advance(){let e=this.s;if(this.mode===`campaign`)this.i++,this.i>=de.length&&(this.i=0,this.zone<4?this.enterZone(this.zone+1):(this.loop++,this.enterZone(0)));else if(this.mode===`rush`){if(this.i++,this.i>=10){e.won=!0,e.over=!0,e.emit(`over`,0,0,2);return}}else if(this.stage===`after`||this.stage===`boss`)this.nextMixZone();else{this.k++;let t=e.data.ENDLESS;if(this.k%t.wavesPerZone===0){if(this.mode===`endless`&&this.k/t.wavesPerZone%t.bossEvery===0){this.stage=`boss`,this.t=0,e.emit(`bosswarn`,0,0,0,this.z.bossName,this.z.boss),e.later(2.8,()=>se(e,this.z.boss,this.z.bossName));return}this.nextMixZone()}}this.begin()}nextMixZone(){let e=this.s,t=this.zone;for(;t===this.zone;)t=e.rng.int(0,4);this.mode===`endless`&&(e.mod.speed=Math.min(e.base.speed*1.5,e.mod.speed*1.03),e.mod.fire=Math.min(e.base.fire*1.8,e.mod.fire*1.04)),this.enterZone(t)}snapshot(){let e=this.s,t=e.players;return{mode:this.mode,zone:this.zone,step:this.i,wave:this.k,loop:this.loop,score:e.score,lives:e.lives,difficulty:e.o.difficulty,players:t.length,cutter:t[0].weapon,level:t[0].level,contLeft:e.continues,usedContinue:e.usedContinue,elapsed:this.elapsed,seed:e.o.seed,oneCredit:e.o.oneCredit}}},pe=()=>({x:0,y:0,vx:0,vy:0,r:1,size:1,hp:1,max:1,kind:`ice`,a:0,w:0,ax:0,shape:0,half:0,path:null,link:null,t:0,flash:0,grace:0,shave:0,rider:0,fuse:0,comet:0}),me=()=>({x:0,y:0,vx:0,vy:0,life:0,dmg:1,r:.2,kind:`cut`,drift:0,pierce:0,who:0,seek:0,hitId:0,bent:0}),he=()=>({x:0,y:0,vx:0,vy:0,life:0,t:0,r:.3,type:`bead`,a:0,shave:0,fuse:0}),ge=()=>({x:0,y:0,vx:0,vy:0,h:0,a:0,r:1,hp:1,max:1,type:`gnat`,t:0,t2:0,st:0,fire:0,n:0,side:1,flash:0,speed:1,mate:null,mateId:0,host:null,hostId:0,init:0,glow:0,decoy:0,shave:0}),_e=()=>({x:0,y:0,vx:0,vy:0,a:0,w:0,type:`gas`,r:1,life:0,t:0,len:0,on:0,ph:0,heat:0,shape:0}),ve=()=>({x:0,y:0,a:0,len:0,w:0,warn:0,life:0,own:null,ox:0,oa:0,follow:0,on:0,turn:0}),ye=class{constructor(e,t){this.data=e,this.cfg=e.CONFIG,this.o=t,this.W=this.cfg.world.w,this.H=this.cfg.world.h,this.rng=new _(t.seed||1),this.mod={...this.cfg.difficulty[t.difficulty||`normal`]},this.base={...this.mod},this.rocks=new y(190,pe),this.shots=new y(160,me),this.eshots=new y(720,he),this.foes=new y(56,ge),this.fields=new y(48,_e),this.beams=new y(36,ve),this.picks=new y(16,()=>({x:0,y:0,vx:0,vy:0,type:``,t:0,life:0,g:null})),this.groups=[],this.timers=[],this.ev=[],this.evN=0,this.t=0,this.pulse=0,this.pulseT=0,this.flowOn=0,this.viewW=50,this.viewH=28,this.timeScale=1,this.brink=0,this.brinkCool=0,this.score=t.score||0,this.lives=t.lives??this.mod.lives,this.nextShip=(Math.floor(this.score/this.cfg.extraShip)+1)*this.cfg.extraShip,this.chain=0,this.chainT=0,this.bestChain=0,this.continues=t.oneCredit?0:t.contLeft??this.mod.continues,this.usedContinue=!!t.usedContinue,this.over=!1,this.won=!1,this.waiting=!1,this.dropT=this.rng.range(14,24),this.dropI=this.rng.int(0,3),this.calm=!1,this.stat={rocks:0,foes:0,shaves:0,saves:0,clean:0,drift:0,driftKills:0,jumps:0,deaths:0,bosses:0,gas:0,prism:0,spun:0,secrets:0,waves:0,zones:0,shots:0,hits:0,time:0,burst:0},this.players=[];for(let e=0;e<(t.players||1);e++)this.players.push(this.newPlayer(e));this.boss=null,this.escape=null,this.fc={x:0,y:0},this.dir=new fe(this,t);for(let e of this.players)this.placePlayer(e,!0)}dx(e){return e-this.W*Math.round(e/this.W)}dy(e){return e-this.H*Math.round(e/this.H)}wx(e){return e-this.W*Math.floor(e/this.W+.5)}wy(e){return e-this.H*Math.floor(e/this.H+.5)}get spd(){return this.mod.speed}get mult(){return Math.min(this.cfg.chain.maxMult,1+Math.floor(this.chain/this.cfg.chain.perMult))}emit(e,t=0,n=0,r=0,i=0,a=0){let o=this.ev[this.evN];o||=this.ev[this.evN]={},this.evN<900&&this.evN++,o.type=e,o.x=t,o.y=n,o.a=r,o.b=i,o.c=a}later(e,t){this.timers.push({t:this.t+e,fn:t})}focus(){let e=this.fc,t=0,n=0,r=0,i=0,a=0;for(let e of this.players)(e.alive||e.respawn>0)&&(t||(i=e.x,a=e.y),n+=this.dx(e.x-i),r+=this.dy(e.y-a),t++);return t&&(e.x=this.wx(i+n/t),e.y=this.wy(a+r/t)),e}target(e,t){let n=null,r=1e9;for(let i of this.players){if(!i.alive)continue;let a=Math.hypot(this.dx(i.x-e),this.dy(i.y-t));a<r&&(r=a,n=i)}return n||this.players[0]}baseKind(){return this.dir.pickKind()}flow(e,t){return this.flowOn*Math.sin(t/this.H*m*2)*3.4}newPlayer(e){return{i:e,x:0,y:0,vx:0,vy:0,a:Math.PI/2,alive:!1,respawn:.01,safe:0,hold:0,fire:0,thrust:0,turn:0,weapon:this.o.cutter||`cut`,level:this.o.level||1,jump:1,plate:this.mod.plate,drift:0,latch:0,spin:0,latchId:0,seekCd:0,buf:0,still:0,danger:9,near:9}}placePlayer(e,t){let n=this.players.length;e.alive=!0,e.safe=this.cfg.ship.safe,e.vx=e.vy=0,e.a=Math.PI/2,e.hold=0,e.latch=0,t&&(e.x=n>1?e.i?5:-5:0,e.y=0),this.emit(`spawn`,e.x,e.y,e.i)}addGroup(e,t,n,r,i=0){let a={x:e,y:t,vx:n,vy:r,x0:e,y0:t,t:0,sp:Math.hypot(n,r),home:i};if(i){let n=this.focus(),r=Math.atan2(this.dy(n.y-t),this.dx(n.x-e));a.vx=Math.cos(r)*i,a.vy=Math.sin(r)*i}return this.groups.push(a),a}addRock(e,t,n,r,i,a){let o=this.rocks.spawn();if(!o)return null;let s=this.cfg.rocks;return o.x=this.wx(e),o.y=this.wy(t),o.vx=n,o.vy=r,o.size=i,o.kind=a,o.r=s.r[i]*this.rng.range(.93,1.07),o.hp=o.max=Math.max(1,s.hp[i]*s.kinds[a].hp),o.a=this.rng.range(0,m),o.w=this.rng.range(-.9,.9)*(4-Math.min(3,i))*.6,o.ax=this.rng.range(0,m),o.shape=this.rng.int(0,7),o.half=0,o.path=null,o.link=null,o.linkId=0,o.t=0,o.flash=0,o.grace=0,o.shave=0,o.rider=0,o.fuse=0,o.comet=0,o}addFoe(e,t,n){let r=this.foes.spawn();if(!r)return null;let i=this.cfg.foes[e];r.x=this.wx(t),r.y=this.wy(n),r.vx=r.vy=0,r.type=e,r.r=i.r,r.hp=r.max=i.hp*(i.hp>1?this.mod.hp*(this.players.length>1?1.35:1):1),r.speed=i.speed,r.t=r.t2=0,r.st=0,r.fire=this.rng.range(1,2),r.n=0,r.side=this.rng.sign(),r.flash=0,r.mate=r.host=null,r.init=0,r.glow=0,r.decoy=0,r.shave=0,r.trail=0,r.gun=0,r.off=0;let a=this.focus();return r.h=r.a=Math.atan2(this.dy(a.y-n),this.dx(a.x-t)),this.emit(`enter`,t,n,0,e),r}shoot(e,t,n,r,i,a){let o=this.eshots.spawn();return o?(o.x=this.wx(t),o.y=this.wy(n),o.a=r,o.vx=Math.cos(r)*i,o.vy=Math.sin(r)*i,o.life=a,o.t=0,o.type=e,o.shave=0,o.fuse=0,o.r={bead:.3,needle:.24,bar:.75,mine:.55,burn:.75,bomb:.5}[e]||.3,e===`needle`||e===`bead`?this.emit(`eshot`,t,n,0,e):e!==`burn`&&this.emit(`elob`,t,n,0,e),o):null}addField(e,t,n,r,i){let a=this.fields.spawn();return a?(a.x=this.wx(t),a.y=this.wy(n),a.vx=this.rng.range(-.8,.8),a.vy=this.rng.range(-.8,.8),a.type=e,a.r=r,a.life=i,a.t=0,a.a=this.rng.range(0,m),a.w=this.rng.range(-.25,.25),a.len=e===`cable`?r:e===`wall`?5:0,a.on=0,a.ph=0,a.heat=0,a.shape=this.rng.int(0,3),a):null}warnLine(e,t,n,r,i,a){let o=this.beams.spawn();if(o)return o.x=e,o.y=t,o.a=n,o.len=r,o.w=0,o.warn=i,o.life=0,o.own=a||null,o.ownId=a?a.uid:0,o.follow=0,o.on=0,o.turn=0,this.emit(`warn`,e,t,i),o}beam(e,t,n,r,i,a,o,s=0){let c=this.warnLine(e,t,n,r,a,null);return c&&(c.w=i,c.life=o,c.turn=s),c}nextDrop(){let e=[`wide`,`strong`,`cell`,`homing`,`cut`,`plate`];return e[this.dropI++%e.length]}addPickup(e,t,n,r=null){let i=this.picks.spawn();if(i)return i.x=this.wx(e),i.y=this.wy(t),i.vx=this.rng.range(-1,1),i.vy=this.rng.range(-1,1),i.type=n,i.t=0,i.life=this.cfg.drops.life+(r?14:0),i.g=r,i.crew=null,n!==`crew`&&this.emit(`drop`,e,t),i}comet(){let e=this.rng.range(0,m),t=this.focus(),n=C(this,e,6,this.rng.range(-7,7)),r=Math.atan2(this.dy(t.y-n.y),this.dx(t.x-n.x))+this.rng.range(-.12,.12),i=+this.mod.warn,a={x:n.x,y:n.y};this.warnLine(a.x,a.y,r,70,i,null),this.later(i,()=>{let e=this.addRock(a.x,a.y,Math.cos(r)*27*this.spd,Math.sin(r)*27*this.spd,2,`ember`);e&&(e.comet=3.2,e.w=4,this.emit(`comet`,a.x,a.y))})}hitChain(e=1){this.chain+=e,this.chainT=this.cfg.chain.hold*(this.o.longChain?1.4:1),this.chain>this.bestChain&&(this.bestChain=this.chain)}addScore(e,t,n,r){let i=Math.round(e*this.mult*(1+.25*this.dir.loop));for(this.score+=i,r&&this.emit(`pop`,t,n,r,i);this.score>=this.nextShip;)this.nextShip+=this.cfg.extraShip,this.lives<this.cfg.maxLives&&(this.lives++,this.emit(`ship`,t,n))}maybeDrop(e,t){if(this.dropT>0||this.calm)return;let[n,r]=this.cfg.drops.every;this.dropT=this.rng.range(n,r)*this.mod.drop*(this.o.mode===`score`?.5:1),this.addPickup(e,t,this.nextDrop())}hurtRock(e,t,n,r,i,a){if(e.hp-=t,e.flash=1,this.hitChain(.25),this.emit(`chip`,n,r,e.size,e.kind,i),e.hp>0){let t=.9/(e.size*e.size);e.path||(e.vx+=Math.cos(i)*t,e.vy+=Math.sin(i)*t)}else this.cutRock(e,i,a,Math.abs(-Math.sin(i)*this.dx(n-e.x)+Math.cos(i)*this.dy(r-e.y))/e.r<this.cfg.rocks.cleanCut&&a&&a.kind!==`homing`)}cutRock(e,t,n,r){if(e.dead)return;e.dead=!0;let i=this.cfg.rocks,a=i.score[e.size];r&&(a*=2,this.stat.clean++),n&&n.drift&&(a*=this.cfg.ship.driftScore,this.stat.driftKills++),this.stat.rocks++,this.hitChain(1),this.addScore(a,e.x,e.y,r&&e.size>1?`clean`:``),this.emit(`cut`,e.x,e.y,e.size,e.kind,+!!r);let o=-Math.sin(t),s=Math.cos(t),c=h(e.vx,-9,9),l=h(e.vy,-9,9);if(e.kind===`geode`&&e.size>=2){this.burst(e.x,e.y,e.size===3?7.5:5,5,`geode`);for(let n=0;n<6;n++){let r=t+n/6*m,i=this.addRock(e.x+Math.cos(r)*1.6,e.y+Math.sin(r)*1.6,c*.4+Math.cos(r)*9,l*.4+Math.sin(r)*9,1,`crystal`);i&&(i.grace=.2)}}else if(e.size>1){let n=e.kind===`slab`?3:e.size===4?4:2,a=i.push[e.size-1||1]*this.spd*(r?.85:1.1),u=e.size-1;for(let r=0;r<n;r++){let i=n===2?r?1:-1:r/(n-1)*2-1,d=n===3&&r===1?.8:.25,f=this.addRock(e.x+o*i*e.r*.55,e.y+s*i*e.r*.55,c*.75+o*i*a+Math.cos(t)*a*d,l*.75+s*i*a+Math.sin(t)*a*d,u,e.kind);f&&(f.half=1,f.a=t+(i<0?Math.PI:0),f.w=i*this.rng.range(.5,1.6),f.grace=.12)}}this.maybeDrop(e.x,e.y)}burst(e,t,n,r,i){this.emit(`blast`,e,t,n,i),this.stat.burst++;for(let r=0;r<this.eshots.n;r++){let i=this.eshots.items[r];!i.dead&&Math.hypot(this.dx(i.x-e),this.dy(i.y-t))<n&&(i.dead=!0,this.emit(`wipe`,i.x,i.y),this.score+=5)}for(let i=0;i<this.foes.n;i++){let a=this.foes.items[i];!a.dead&&Math.hypot(this.dx(a.x-e),this.dy(a.y-t))<n+a.r&&this.hurtFoe(a,r,a.x,a.y,null)}let a=this.rocks.n;for(let i=0;i<a;i++){let a=this.rocks.items[i];if(a.dead||a.t<.05)continue;let o=this.dx(a.x-e),s=this.dy(a.y-t),c=Math.hypot(o,s);c<n+a.r&&(a.hp-=r,a.flash=1,a.hp<=0?this.later(.04+c*.012,()=>{!a.dead&&a.hp<=0&&this.cutRock(a,Math.atan2(s,o)+Math.PI/2,null,!1)}):a.path||(a.vx+=o/(c+.1)*5,a.vy+=s/(c+.1)*5))}if(this.boss){let a=this.boss;Math.hypot(this.dx(a.x-e),this.dy(a.y-t))<n+a.reach&&le(this,a,null,r*1.6,e,t,i)}for(let r of this.players){if(!r.alive)continue;let i=this.dx(r.x-e),a=this.dy(r.y-t),o=Math.hypot(i,a);o<n&&(r.vx+=i/(o+.5)*6,r.vy+=a/(o+.5)*6)}}ignite(e){if(e.dead||e.heat<0)return;e.heat=-1,e.life=Math.min(e.life,.1),this.stat.gas++,this.gasChain=this.t-(this.gasAt||-9)<1.6?(this.gasChain||1)+1:1,this.gasAt=this.t,this.gasChain===4&&this.dir.secret(`veil`,e.x,e.y);let t=e.x,n=e.y;this.burst(t,n,8.2,13,`gas`),this.later(.16,()=>{for(let r=0;r<this.fields.n;r++){let i=this.fields.items[r];i!==e&&!i.dead&&i.type===`gas`&&Math.hypot(this.dx(i.x-t),this.dy(i.y-n))<8.2+i.r&&this.ignite(i)}})}hurtFoe(e,t,n,r,i){if(e.dead||(e.hp-=t,e.flash=1,this.hitChain(.34),this.emit(`hit`,n,r,e.r,e.type),e.hp>0))return;e.dead=!0;let a=this.cfg.foes[e.type],o=e.type===`magpie`||e.type===`stone`;if(this.stat.foes++,this.hitChain(o?8:2),this.addScore((e.decoy?60:a.score)*(i&&i.drift?this.cfg.ship.driftScore:1),e.x,e.y,a.score>=300?`num`:``),i&&i.drift&&this.stat.driftKills++,this.emit(`kill`,e.x,e.y,e.r,e.type),o?(this.wipe(!1),this.dir.miniDown(e),this.addPickup(e.x,e.y,this.nextDrop())):this.maybeDrop(e.x,e.y),this.data.CREW[e.type]&&!e.decoy&&i!==void 0&&this.picks.n<12){let t=this.addPickup(e.x,e.y,`crew`);t&&(t.crew=this.data.CREW[e.type],t.vx=e.vx*.2+this.rng.range(-2,2),t.vy=e.vy*.2+this.rng.range(-2,2),t.life=9,this.stat.freed=(this.stat.freed||0)+1)}e.host&&!e.host.dead&&(e.host.rider=0)}wipe(e){for(let e=0;e<this.eshots.n;e++){let t=this.eshots.items[e];t.dead||(t.dead=!0,this.emit(`wipe`,t.x,t.y))}for(let e=0;e<this.beams.n;e++)this.beams.items[e].dead=!0;if(e)for(let e=0;e<this.foes.n;e++)this.hurtFoe(this.foes.items[e],999,this.foes.items[e].x,this.foes.items[e].y,null)}hurtPlayer(e,t){!e.alive||e.safe>0||this.o.god||this.won||this.escape&&this.escape.done||(e.plate>0?(e.plate--,e.safe=1.5,this.emit(`plate`,e.x,e.y,e.i),this.burstLite(e,6)):(e.alive=!1,e.respawn=this.cfg.ship.respawn,e.latch=0,e.level=Math.max(1,e.level-1),e.jump=1,this.stat.deaths++,this.chain=0,this.chainT=0,this.emit(`death`,e.x,e.y,e.i,t),this.burstLite(e,9),this.lives--,this.dir.died(),this.lives<0&&(this.lives=0,e.respawn=1e9,this.players.some(e=>e.alive||e.respawn<1e8)||this.later(1.3,()=>{this.waiting=!0,this.emit(`out`)}))))}burstLite(e,t){for(let n=0;n<this.eshots.n;n++){let r=this.eshots.items[n];!r.dead&&Math.hypot(this.dx(r.x-e.x),this.dy(r.y-e.y))<t&&(r.dead=!0,this.emit(`wipe`,r.x,r.y))}}useContinue(){this.waiting=!1,this.usedContinue=!0,this.continues--,this.lives=this.mod.lives,this.score=Math.floor(this.score/2),this.nextShip=(Math.floor(this.score/this.cfg.extraShip)+1)*this.cfg.extraShip;for(let e of this.players)e.level=Math.max(2,e.level),this.placePlayer(e);this.wipe(!1)}giveUp(){this.waiting=!1,this.over=!0,this.emit(`over`)}clearSpot(e,t,n){for(let r=0;r<this.rocks.n;r++){let i=this.rocks.items[r];if(!i.dead&&Math.hypot(this.dx(i.x-e),this.dy(i.y-t))<n+i.r)return!1}for(let r=0;r<this.foes.n;r++){let i=this.foes.items[r];if(!i.dead&&Math.hypot(this.dx(i.x-e),this.dy(i.y-t))<n+i.r)return!1}if(this.boss){for(let r of this.boss.parts)if(r.live&&Math.hypot(this.dx(r.wx-e),this.dy(r.wy-t))<n+r.r)return!1}for(let r=0;r<this.fields.n;r++){let i=this.fields.items[r];if(i.type===`wall`&&!i.dead&&this.segDist(i,e,t)<n+i.r)return!1}return!0}segDist(e,t,n){let r=Math.cos(e.a),i=Math.sin(e.a),a=this.dx(t-e.x),o=this.dy(n-e.y),s=h(a*r+o*i,-e.len,e.len);return this.nx=a-r*s,this.ny=o-i*s,Math.hypot(this.nx,this.ny)}doJump(e){let t=this.cfg.jump;if(e.jump<1){this.emit(`deny`,e.x,e.y,e.i);return}let n=Math.hypot(e.vx,e.vy)>1.5?Math.atan2(e.vy,e.vx):e.a,r=e.near<t.saveWindow&&e.safe<=0,i=e.x,a=e.y,o=e.x,s=e.y,c=!1;for(let r of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.4,-2.4,3.1])for(let i of[t.dist,t.dist*1.25,t.dist*.75]){if(c)break;let t=this.wx(e.x+Math.cos(n+r)*i),a=this.wy(e.y+Math.sin(n+r)*i);this.clearSpot(t,a,1.5)&&(o=t,s=a,c=!0)}e.x=o,e.y=s,e.safe=Math.max(e.safe,t.safe),e.jump=r?t.saveRefund:0,e.latch=0,this.stat.jumps++,this.burstLite({x:i,y:a},t.clear),this.burstLite(e,t.clear),this.emit(`jump`,i,a,o,s,e.i);for(let e=0;e<this.fields.n;e++){let t=this.fields.items[e];t.type===`gas`&&!t.dead&&(Math.hypot(this.dx(t.x-i),this.dy(t.y-a))<t.r+1||Math.hypot(this.dx(t.x-o),this.dy(t.y-s))<t.r+1)&&this.ignite(t)}r&&(this.stat.saves++,this.hitChain(5),this.addScore(500,o,s,`save`),this.brink=0,this.emit(`save`,o,s,e.i))}fire(e){let t=this.cfg.ship,n=e.level,r=e.drift,i=r?t.driftDamage:1,a=e.weapon,o=(n,a,o,s,c,l=t.shotSpeed,u=.22)=>{let d=this.shots.spawn();if(!d)return;let f=e.a+a,p=Math.cos(e.a),m=Math.sin(e.a);return d.x=this.wx(e.x+p*1.3-m*n),d.y=this.wy(e.y+m*1.3+p*n),d.vx=Math.cos(f)*l+e.vx*.35,d.vy=Math.sin(f)*l+e.vy*.35,d.life=t.shotLife,d.dmg=o*i,d.r=u,d.kind=c,d.drift=r,d.pierce=s,d.who=e.i,d.seek=0,d.hitId=0,d.bent=0,this.stat.shots++,d};if(e.fire=1/t.fireRate,a===`cut`)n<3?o(0,0,n===1?1:1.35,0,`cut`):n<5?(o(.3,0,n===3?.9:1.15,0,`cut`),o(-.3,0,n===3?.9:1.15,0,`cut`)):(o(.4,.01,1,0,`cut`),o(-.4,-.01,1,0,`cut`),o(0,0,1.3,1,`cut`));else if(a===`wide`){let e=2+n;for(let t=0;t<e;t++)o(0,(t-(e-1)/2)*.15,.62+.03*n,0,`wide`)}else if(a===`strong`)e.fire=1/4.6,o(0,0,1.7+.45*n,1+n,`strong`,t.shotSpeed*1.2,.42);else if(o(0,0,.8+.08*n,0,`cut`),e.seekCd-=e.fire,e.seekCd<=0){e.seekCd=.5;for(let e=0;e<n;e++){let t=o((e-(n-1)/2)*.5,(e-(n-1)/2)*.5,.95,0,`homing`,19,.26);t&&(t.seek=1,t.life=1.7)}}e.vx-=Math.cos(e.a)*.06,e.vy-=Math.sin(e.a)*.06,this.emit(`shoot`,e.x,e.y,e.a,a,+!!r)}stepPlayer(e,t,n){let r=this.cfg.ship;if(!e.alive){e.respawn<1e8&&(e.respawn-=n,e.respawn<=0&&!this.waiting&&!this.over&&this.placePlayer(e));return}let i=h(t.turn||0,-1,1);if(t.aim!==void 0&&t.aim!==null&&(i=h(g(t.aim-e.a)*8,-1,1),e.hold=1),i){e.hold+=n;let t=((e,t,n)=>e+(t-e)*n)(r.turnTap,r.turnMax,h(e.hold/r.turnRamp,0,1))*Math.PI/180*(this.o.turnSpeed||1),a=i*t*n;e.a+=a,e.latch>0&&(e.spin+=Math.abs(a),e.spin>m*1.25&&(e.latch=0,this.stat.spun++,this.addScore(600,e.x,e.y,`shaken`),this.emit(`shaken`,e.x,e.y)))}else e.hold=0;if(e.turn=i,e.thrust=h(t.thrust||0,0,1),e.thrust>0){let t=r.thrust*e.thrust*n*(e.latch>0?.6:1);e.vx+=Math.cos(e.a)*t,e.vy+=Math.sin(e.a)*t}let a=this.flow(e.x,e.y);a&&(e.vx+=(a-e.vx)*.12*n*(e.thrust?.4:1));let o=Math.hypot(e.vx,e.vy),s=(this.o.driftHelp||0)*.8+r.drag;if(!e.thrust){let t=Math.exp(-s*n);e.vx*=t,e.vy*=t}if(o>r.cap){let t=1-(o-r.cap)/o*Math.min(1,4*n);e.vx*=t,e.vy*=t}e.x=this.wx(e.x+e.vx*n),e.y=this.wy(e.y+e.vy*n),o=Math.hypot(e.vx,e.vy),e.drift=+(o>r.driftSpeed&&Math.abs(g(Math.atan2(e.vy,e.vx)-e.a))>r.driftAngle*Math.PI/180),e.drift&&(this.stat.drift+=n),e.still=e.thrust?0:e.still+n,e.safe>0&&(e.safe-=n),e.jump<1&&(e.jump=Math.min(1,e.jump+n/(this.cfg.jump.recharge*(this.o.fastJump?.75:1))),e.jump===1&&this.emit(`ready`,e.x,e.y,e.i)),e.latch>0&&(e.latch-=n,e.latch<=0)?(e.latch=0,e.safe=0,this.hurtPlayer(e,`clamp`)):(t.jump&&(e.buf=.12),e.buf>0&&(e.buf-=n,e.jump>=1?(e.buf=0,this.doJump(e)):t.jump&&this.doJump(e)),e.fire-=n,t.fire&&e.fire<=0&&!(this.escape&&this.escape.done)&&this.fire(e))}threat(e,t,n,r){let i=this.dx(t.x-e.x),a=this.dy(t.y-e.y),o=Math.hypot(i,a),s=o-n-this.hitR;if(s<=0)return!0;if(s<9){let r=t.vx-e.vx,c=t.vy-e.vy,l=-(i*r+a*c)/(o||1);if(l>.5){let t=o/l,u=i+r*t,d=a+c*t;if(Math.hypot(u,d)<n+this.hitR+.12){let t=s/l;t<e.danger&&(e.danger=t)}}s<this.cfg.shave.gap&&!t.shave&&Math.hypot(r,c)>this.cfg.shave.minSpeed?t.shave=1:t.shave===1&&s>=this.cfg.shave.gap&&(t.shave=2,e.safe<=0&&(this.stat.shaves++,this.chainT=Math.max(this.chainT,this.cfg.chain.hold),this.hitChain(1),e.jump=Math.min(1,e.jump+this.cfg.shave.charge),this.addScore(this.cfg.shave.score,e.x,e.y,`shave`),this.emit(`shave`,t.x,t.y,e.i)))}return!1}step(e,t){if(this.evN=0,this.over||this.waiting)return;let n=e;this.brink>0&&(this.brink-=e,n*=this.cfg.brink.scale),this.brinkCool>0&&(this.brinkCool-=e),this.timeScale=this.brink>0?this.cfg.brink.scale:1,this.t+=n,this.stat.time+=n,this.hitR=this.cfg.ship.hitR*(this.o.smallHit?.7:1),this.calm||(this.dropT-=n);for(let e=this.timers.length-1;e>=0;e--){let t=this.timers[e];this.t>=t.t&&(this.timers.splice(e,1),t.fn())}this.dir.step(n),this.pulseT>0&&this.stepPulse(n);for(let e=0;e<this.players.length;e++)this.players[e].near=this.players[e].danger,this.players[e].danger=9,this.stepPlayer(this.players[e],t[e]||{},n);if(this.players.length>1&&this.tether(),this.stepRocks(n),this.stepShots(n),this.stepFoes(n),this.boss&&function(e,t,n){if(t.t+=n,t.pt+=n,t.shield>0&&(t.shield-=n),t.flash>0&&(t.flash-=n*8),t.dying>0){let r=t.dying;if(t.dying-=n,t.vx*=1-n,t.vy*=1-n,t.x=e.wx(t.x+t.vx*n),t.y=e.wy(t.y+t.vy*n),Math.floor(r*7)!==Math.floor(t.dying*7)){let n=t.parts.filter(e=>e.live);if(n.length){let r=n[Math.floor(e.rng.next()*n.length)];e.emit(`kill`,r.wx,r.wy,r.r*1.4,`car`),r!==t.core&&n.length>2&&(r.live=!1)}}P(e,t,n),t.dying<=0&&(e.emit(`bossdown`,t.x,t.y,t.reach,t.id),e.pulseT=e.dir.pulseAlways?e.pulseT:0,e.boss=null,e.dir.bossDown(t))}else{if(ae[t.id].step(e,t,n),t.x=e.wx(t.x+t.vx*n),t.y=e.wy(t.y+t.vy*n),e.beatNow=!1,P(e,t,n),t.phase===1&&t.id!==`lamp`){let n=0,r=0;for(let e of t.parts)e.kind===`node`&&(n+=Math.max(0,e.live?e.hp:0),r+=e.max);t.frac=n/(r||1),ie(t)||ce(e,t)}else t.frac=Math.max(0,t.hp/t.max),t.hp<=0&&ce(e,t);for(let r of e.players)if(r.alive){for(let i of t.parts)if(i.live&&e.threat(r,i,i.r*.86,n)&&r.safe<=0){e.hurtPlayer(r,`boss`);break}}for(let e of t.parts)e.shave===2&&t.t%2<n&&(e.shave=0)}}(this,this.boss,n),this.stepEshots(n),this.stepFields(n),this.stepBeams(n),this.stepPicks(n),this.chain>0&&(this.chainT-=n,this.chainT<=0&&(this.chain>=8&&this.emit(`chainlost`,0,0,this.chain),this.chain=0)),this.o.brink!==!1&&!this.mod.cunning)for(let e of this.players)e.alive&&e.safe<=0&&e.jump>=1&&e.danger<this.cfg.brink.ttc&&this.brinkCool<=0&&(this.brink=this.cfg.brink.time,this.brinkCool=this.mod.brinkCool,this.emit(`brink`,e.x,e.y,e.i));this.rocks.sweep(),this.shots.sweep(),this.foes.sweep(),this.eshots.sweep(),this.fields.sweep(),this.beams.sweep(),this.picks.sweep(),this.groups.length>60&&(this.groups=this.groups.filter(e=>e.t<45))}tether(){let[e,t]=this.players;if(!e.alive||!t.alive)return;let n=this.dx(t.x-e.x),r=this.dy(t.y-e.y),i=Math.abs(n)/(this.viewW*.8),a=Math.abs(r)/(this.viewH*.8),o=Math.max(i,a);if(o>1){let i=(o-1)*1.1,a=Math.hypot(n,r);e.vx+=n/a*i,e.vy+=r/a*i,t.vx-=n/a*i,t.vy-=r/a*i}}stepPulse(e){this.pulseT+=e;let t=3.4/this.spd,n=this.pulseT%t/t,r=this.boss?this.boss:this.well;if(!r)return;let i=this.pulse;this.pulse=n<.55?Math.sin(n/.55*Math.PI):n<.75?-Math.sin((n-.55)/.2*Math.PI)*1.4:0,i>=0&&this.pulse<0&&this.emit(`beat`,r.x,r.y);let a=(t,n)=>{let i=this.dx(r.x-t.x),a=this.dy(r.y-t.y),o=Math.hypot(i,a)+4;t.vx+=i/o*n*this.pulse*e,t.vy+=a/o*n*this.pulse*e};for(let e of this.players)e.alive&&a(e,5.2);for(let e=0;e<this.rocks.n;e++){let t=this.rocks.items[e];!t.path&&!t.comet&&a(t,4.4)}}stepRocks(e){let t=this.rocks,n=this.players,r=this.focus();for(let t of this.groups)t.t+=e,t.x+=t.vx*e,t.y+=t.vy*e;let i=0;for(let a=0;a<t.n;a++){let o=t.items[a];if(!o.dead){if(o.t+=e,o.a+=o.w*e,o.flash>0&&(o.flash-=e*7),o.grace>0&&(o.grace-=e),o.link&&(o.linkId||=o.link.uid,o.link.dead||o.link.uid!==o.linkId||!o.link.path)&&(o.link=null,o.linkId=0,o.path&&!o.path.host&&(o.path=null)),o.path){if(!E(this,o,e)){o.path=null;let e=Math.hypot(o.vx,o.vy);e>11&&(o.vx*=11/e,o.vy*=11/e)}}else if(o.x=this.wx(o.x+o.vx*e),o.y=this.wy(o.y+o.vy*e),i++,o.comet>0)o.comet-=e,o.comet<=0&&(o.dead=!0);else{let t=o.vx*o.vx+o.vy*o.vy,n=(o.size===1?12:9.5)*this.spd;if(t>n*n&&!o.grace){let t=1-e*.8;o.vx*=t,o.vy*=t}if(this.flowOn&&(o.vx+=(this.flow(o.x,o.y)-o.vx)*.05*e),this.gather){let t=this.dx(r.x-o.x),n=this.dy(r.y-o.y),i=Math.hypot(t,n);i>12&&(o.vx+=t/i*2.4*e,o.vy+=n/i*2.4*e)}}if(o.kind===`magnet`&&o.size>=2){for(let t of n)if(t.alive){let n=this.dx(o.x-t.x),r=this.dy(o.y-t.y),i=Math.hypot(n,r);if(i<11){let a=7*(1-i/11)*e;t.vx+=n/i*a,t.vy+=r/i*a}}}for(let t of n)if(t.alive&&o.grace<=0&&this.threat(t,o,o.r*.86,e)){if(t.safe>0)continue;this.hurtPlayer(t,`rock`),o.size<4&&this.cutRock(o,Math.atan2(t.vy,t.vx),null,!1)}o.shave===2&&o.t%3<e&&(o.shave=0)}}for(let e=0;e<t.n;e++){let n=t.items[e];if(!(n.dead||n.path||n.comet>0))for(let r=e+1;r<t.n;r++){let e=t.items[r];if(e.dead||e.path||e.comet>0)continue;let i=e.x-n.x;if(i>6&&i<this.W-6||i<-6&&i>6-this.W)continue;i=this.dx(i);let a=this.dy(e.y-n.y),o=(n.r+e.r)*.92,s=i*i+a*a;if(s<o*o&&s>1e-4){let t=Math.sqrt(s),r=i/t,c=a/t,l=n.r**3,u=e.r**3,d=(e.vx-n.vx)*r+(e.vy-n.vy)*c,f=o-t;if(n.x-=r*f*u/(l+u),n.y-=c*f*u/(l+u),e.x+=r*f*l/(l+u),e.y+=c*f*l/(l+u),d<0){let t=-1.7*d/(1/l+1/u);n.vx-=r*t/l,n.vy-=c*t/l,e.vx+=r*t/u,e.vy+=c*t/u,d<-4&&this.emit(`knock`,n.x+r*n.r,n.y+c*n.r,Math.min(n.size,e.size))}}}}if(i>62)for(let e=0;e<t.n;e++){let n=t.items[e];if(!n.dead&&!n.path&&n.size<3&&(Math.abs(this.dx(n.x-r.x))>this.viewW/2+4||Math.abs(this.dy(n.y-r.y))>this.viewH/2+4)){n.dead=!0;break}}}stepShots(e){let t=this.shots;for(let n=0;n<t.n;n++){let r=t.items[n];if(r.dead)continue;if(r.life-=e,r.life<=0){r.dead=!0;continue}if(r.seek){let t=null,n=17,i=e=>{let i=Math.hypot(this.dx(e.x-r.x),this.dy(e.y-r.y));i<n&&(n=i,t=e)};for(let e=0;e<this.foes.n;e++)this.foes.items[e].dead||i(this.foes.items[e]);if(this.boss){for(let e of this.boss.parts)if(e.live&&!e.armor){let i=Math.hypot(this.dx(e.wx-r.x),this.dy(e.wy-r.y));i<n&&(n=i,t={x:e.wx,y:e.wy})}}if(!t)for(let e=0;e<this.rocks.n;e++)this.rocks.items[e].dead||i(this.rocks.items[e]);if(t){let n=Math.hypot(r.vx,r.vy),i=Math.atan2(r.vy,r.vx),a=h(g(Math.atan2(this.dy(t.y-r.y),this.dx(t.x-r.x))-i),-5.5*e,5.5*e);r.vx=Math.cos(i+a)*n,r.vy=Math.sin(i+a)*n}}r.x=this.wx(r.x+r.vx*e),r.y=this.wy(r.y+r.vy*e);let i=Math.atan2(r.vy,r.vx),a=()=>{this.stat.hits++,r.pierce>0?r.pierce--:r.dead=!0};for(let e=0;e<this.foes.n&&!r.dead;e++){let t=this.foes.items[e];if(t.dead||r.hitId===t.uid)continue;let n=this.dx(r.x-t.x),o=this.dy(r.y-t.y),s=Math.hypot(n,o);if(t.type===`warden`&&s<2.6&&s>1.2&&Math.abs(g(Math.atan2(o,n)-t.a))<1.05){this.emit(`ping`,r.x,r.y,i),r.dead=!0;break}s<t.r+r.r&&(r.hitId=t.uid,a(),this.hurtFoe(t,r.dmg,r.x,r.y,r))}if(r.dead)continue;if(this.boss&&le(this,this.boss,r,r.dmg,r.x,r.y)){r.dead=!0;continue}let o=this.rocks.n;for(let e=0;e<o&&!r.dead;e++){let t=this.rocks.items[e];if(t.dead||r.hitId===t.uid)continue;let n=this.dx(r.x-t.x);n>t.r+1||n<-t.r-1||Math.hypot(n,this.dy(r.y-t.y))<t.r+r.r&&(r.hitId=t.uid,a(),this.hurtRock(t,r.dmg,r.x,r.y,i,r))}for(let e=0;e<this.eshots.n&&!r.dead;e++){let t=this.eshots.items[e];t.dead||t.type!==`mine`&&t.type!==`bomb`&&t.type!==`bar`||Math.hypot(this.dx(r.x-t.x),this.dy(r.y-t.y))<t.r+.5&&(a(),t.dead=!0,this.hitChain(1),this.addScore(90,t.x,t.y),this.emit(`kill`,t.x,t.y,.6,`mine`))}for(let e=0;e<this.fields.n&&!r.dead;e++){let n=this.fields.items[e];if(!n.dead){if(n.type===`gas`)Math.hypot(this.dx(r.x-n.x),this.dy(r.y-n.y))<n.r*.8&&r.hitId!==n.uid&&(r.hitId=n.uid,n.heat+=r.dmg,this.emit(`gasheat`,r.x,r.y,n.heat),n.heat>=4&&(this.ignite(n),r.dead=!0));else if(n.type===`wall`)this.segDist(n,r.x,r.y)<n.r&&(r.dead=!0,this.emit(`spark`,r.x,r.y,i));else if(n.type===`prism`&&r.bent<3&&r.hitId!==n.uid&&Math.hypot(this.dx(r.x-n.x),this.dy(r.y-n.y))<n.r){this.stat.prism++,++r.bent===3&&this.dir.secret(`shards`,n.x,n.y),this.emit(`prism`,n.x,n.y,i);let e=Math.hypot(r.vx,r.vy);for(let a of[-.42,.42]){let o=t.spawn();if(!o)break;Object.assign(o,{x:n.x,y:n.y,vx:Math.cos(i+a)*e,vy:Math.sin(i+a)*e,life:.62,dmg:r.dmg,r:r.r,kind:r.kind,drift:r.drift,pierce:r.pierce,who:r.who,seek:0,hitId:n.uid,bent:r.bent})}r.hitId=n.uid,r.life=Math.max(r.life,.62),r.dmg*=1.4}}}}}stepFoes(e){for(let t=0;t<this.foes.n;t++){let n=this.foes.items[t];if(n.dead)continue;n.t+=e,n.fire-=e*+!!this.target(n.x,n.y).alive,n.flash>0&&(n.flash-=e*8);let r=this.target(n.x,n.y);j[n.type](this,n,r,e),n.x=this.wx(n.x+n.vx*e),n.y=this.wy(n.y+n.vy*e);for(let r=t+1;r<this.foes.n;r++){let t=this.foes.items[r];if(t.dead||t.host||n.host)continue;let i=this.dx(t.x-n.x),a=this.dy(t.y-n.y),o=Math.hypot(i,a),s=(n.r+t.r)*1.25;if(o<s&&o>.01){let r=(s-o)*6*e/o;n.vx-=i*r*3,n.vy-=a*r*3,t.vx+=i*r*3,t.vy+=a*r*3}}for(let t of this.players)if(t.alive&&this.threat(t,n,n.r*.85,e)){if(n.type===`clamp`&&n.st===2&&!t.latch){if(t.safe>0)continue;if(n.dead=!0,t.plate>0){this.hurtPlayer(t,`clamp`);continue}t.latch=3.6,t.spin=0,this.emit(`latched`,t.x,t.y,t.i);continue}if(t.safe>0)continue;this.hurtPlayer(t,n.type),n.type!==`magpie`&&n.type!==`stone`&&this.hurtFoe(n,6,n.x,n.y,null)}n.shave===2&&n.t%2<e&&(n.shave=0)}}stepEshots(e){let t=this.eshots,n=t.n;for(let r=0;r<n;r++){let n=t.items[r];if(!n.dead){if(n.life-=e,n.t+=e,n.x=this.wx(n.x+n.vx*e),n.y=this.wy(n.y+n.vy*e),n.type===`bar`)n.a+=7*e;else if(n.type===`mine`){if(n.vx*=1-.6*e,n.vy*=1-.6*e,n.fuse){if(n.fuse-=e,n.fuse<=0){n.dead=!0,this.emit(`kill`,n.x,n.y,1,`mine`);for(let e=0;e<8;e++)this.shoot(`bead`,n.x,n.y,e/8*m+.2,6.5*this.spd,3);continue}}else if(n.t>1)for(let e of this.players)e.alive&&Math.hypot(this.dx(e.x-n.x),this.dy(e.y-n.y))<4.2&&(n.fuse=.75*this.mod.warn,this.emit(`beep`,n.x,n.y))}else if(n.type===`bomb`&&(n.vx*=1-.9*e,n.vy*=1-.9*e,n.life<=0)){this.emit(`kill`,n.x,n.y,1.4,`mine`);for(let e=0;e<7;e++){let t=e/7*m;this.shoot(`burn`,n.x+Math.cos(t)*1.7,n.y+Math.sin(t)*1.7,t,.8,3)}for(let e=0;e<this.fields.n;e++){let t=this.fields.items[e];t.type===`gas`&&!t.dead&&Math.hypot(this.dx(t.x-n.x),this.dy(t.y-n.y))<t.r+2&&this.ignite(t)}}if(n.life<=0)n.dead=!0;else{if(this.wallsOn)for(let e=0;e<this.fields.n;e++){let t=this.fields.items[e];if(t.type===`wall`&&!t.dead&&this.segDist(t,n.x,n.y)<t.r){n.dead=!0,this.emit(`spark`,n.x,n.y,0);break}}if(!(n.dead||n.type===`burn`&&n.life<.5)){for(let t of this.players)if(t.alive&&this.threat(t,n,n.r,e)){if(t.safe>0)continue;n.dead=!0,this.hurtPlayer(t,n.type);break}}}}}}stepFields(e){this.wallsOn=!1;for(let t=0;t<this.fields.n;t++){let n=this.fields.items[t];if(!n.dead){if(n.t+=e,n.life-=e,n.life<=0)n.dead=!0;else if(n.x=this.wx(n.x+n.vx*e),n.y=this.wy(n.y+n.vy*e),n.a+=n.w*e,n.type===`cable`){let t=(n.t+n.ph)%3.4;if(n.on=t>1.9?1:t>1.1?.5:0,t-e<=1.1&&t>1.1&&this.emit(`cablewarn`,n.x,n.y),t-e<=1.9&&t>1.9&&this.emit(`cableon`,n.x,n.y),n.on===1)for(let e of this.players)e.alive&&e.safe<=0&&this.segDist(n,e.x,e.y)<.35+this.hitR&&this.hurtPlayer(e,`cable`)}else if(n.type===`wall`){this.wallsOn=!0;for(let t of this.players)t.alive&&this.segDist(n,t.x,t.y)<n.r+.7&&this.bounce(t,n,.7,.75,e,!0);for(let t=0;t<this.rocks.n;t++){let r=this.rocks.items[t];!r.dead&&!r.path&&!r.comet&&this.segDist(n,r.x,r.y)<n.r+r.r*.85&&this.bounce(r,n,r.r*.85,.85,e)}for(let t=0;t<this.foes.n;t++){let r=this.foes.items[t];!r.dead&&!r.host&&r.type!==`stone`&&this.segDist(n,r.x,r.y)<n.r+r.r&&this.bounce(r,n,r.r,.4,e)}}}}}bounce(e,t,n,r,i,a){let o=Math.hypot(this.nx,this.ny)||.001,s=this.nx/o,c=this.ny/o,l=this.dx(e.x-t.x),u=this.dy(e.y-t.y),d=t.vx-t.w*u,f=t.vy+t.w*l,p=(e.vx-d)*s+(e.vy-f)*c;e.x=this.wx(e.x+s*(t.r+n-o)),e.y=this.wy(e.y+c*(t.r+n-o)),p<0&&(e.vx-=s*p*(1+r),e.vy-=c*p*(1+r),a&&p<-2&&(this.emit(`scrape`,e.x-s*n,e.y-c*n,-p),this.stat.bounce=(this.stat.bounce||0)+1))}stepBeams(e){for(let t=0;t<this.beams.n;t++){let n=this.beams.items[t];if(!n.dead){if(n.own){if(n.own.dead||n.own.uid!==n.ownId){n.dead=!0;continue}n.x=n.own.x,n.y=n.own.y,n.own.aim!==void 0&&n.w===0&&(n.a=n.own.aim)}if(n.a+=n.turn*e*(n.on?1:.3),n.warn>0)n.warn-=e,n.warn<=0&&(n.w===0?n.dead=!0:(n.on=1,this.emit(`beamon`,n.x,n.y,n.len)));else if(n.life-=e,n.life<=0)n.dead=!0;else for(let e of this.players)if(e.alive&&e.safe<=0){let t=Math.cos(n.a),r=Math.sin(n.a),i=this.dx(e.x-n.x),a=this.dy(e.y-n.y),o=i*t+a*r;o>0&&o<n.len&&Math.abs(-r*i+t*a)<n.w+this.hitR&&this.hurtPlayer(e,`beam`)}}}}stepPicks(e){for(let t=0;t<this.picks.n;t++){let n=this.picks.items[t];if(!n.dead){if(n.t+=e,n.life-=e,n.life<=0)n.dead=!0;else{n.g?(n.x=this.wx(n.g.x),n.y=this.wy(n.g.y),n.life<14&&(n.g=null)):(n.x=this.wx(n.x+n.vx*e),n.y=this.wy(n.y+n.vy*e));for(let t of this.players){if(!t.alive)continue;let r=this.dx(t.x-n.x),i=this.dy(t.y-n.y),a=Math.hypot(r,i);if(a<5.5&&n.t>.3&&(n.vx+=r/a*30*e,n.vy+=i/a*30*e),a<1.5){n.dead=!0,this.take(t,n.type);break}}}}}}take(e,t){if(t===`plate`)e.plate=Math.min(2,e.plate+1);else if(t===`cell`)e.jump=1,e.level=Math.min(5,e.level+1);else if(t===`ship`)this.lives=Math.min(this.cfg.maxLives,this.lives+1);else if(t===`log`)this.dir.gotLog();else if(t===`crew`){this.stat.crew=(this.stat.crew||0)+1,this.addScore(300,e.x,e.y,`crew`),this.hitChain(2),e.jump=Math.min(1,e.jump+.15),this.emit(`pickup`,e.x,e.y,e.i,t);return}else e.weapon=t,e.level=Math.min(5,e.level+1);this.addScore(400,e.x,e.y,`pick:`+t),this.hitChain(2),this.emit(`pickup`,e.x,e.y,e.i,t)}},be=1e3,xe=1001,Se=1002,Ce=1003,we=1004,F=1005,Te=1006,Ee=1007,et=1008,tt=1009,nt=1010,rt=1011,it=1012,I=1013,at=1014,ot=1015,st=1016,ct=1017,lt=1018,ut=1020,L=35902,dt=35899,ft=1021,pt=1022,mt=1023,ht=1026,gt=1027,_t=1028,vt=1029,yt=1030,bt=1031,xt=1033,St=33776,Ct=33777,wt=33778,Tt=33779,Et=35840,en=35841,tn=35842,nn=35843,rn=36196,an=37492,on=37496,sn=37488,cn=37489,ln=37490,un=37491,dn=37808,fn=37809,pn=37810,mn=37811,hn=37812,gn=37813,_n=37814,vn=37815,yn=37816,bn=37817,xn=37818,Sn=37819,Cn=37820,wn=37821,Tn=36492,En=36494,er=36495,tr=36283,nr=36284,rr=36285,ir=36286,ar=2300,or=2301,sr=2302,cr=2303,lr=2400,ur=2401,dr=2402,fr=3200,pr=`srgb`,mr=`srgb-linear`,hr=`linear`,gr=`srgb`,_r=7680,vr=35044,yr=35048,br=2e3;function xr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Sr={};function Cr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=wr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=wr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tr(...e){let t=e.join(` `);t in Sr||(Sr[t]=!0,R(...e))}var Er={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ti=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ni=Math.PI/180,ri=180/Math.PI;function ii(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ti[e&255]+ti[e>>8&255]+ti[e>>16&255]+ti[e>>24&255]+`-`+ti[t&255]+ti[t>>8&255]+`-`+ti[t>>16&15|64]+ti[t>>24&255]+`-`+ti[n&63|128]+ti[n>>8&255]+`-`+ti[n>>16&255]+ti[n>>24&255]+ti[r&255]+ti[r>>8&255]+ti[r>>16&255]+ti[r>>24&255]).toLowerCase()}function ai(e,t,n){return Math.max(t,Math.min(n,e))}function oi(e,t,n){return(1-n)*e+n*t}function si(e){return 2**Math.floor(Math.log2(e))}function ci(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ai(this.x,e.x,t.x),this.y=ai(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ai(this.x,e,t),this.y=ai(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ai(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ai(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(di.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(di.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ai(this.x,e.x,t.x),this.y=ai(this.y,e.y,t.y),this.z=ai(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ai(this.x,e,t),this.y=ai(this.y,e,t),this.z=ai(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ai(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ui.copy(this).projectOnVector(e),this.sub(ui)}reflect(e){return this.sub(ui.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ui=new V,di=new li,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fi.makeScale(e,t)),this}rotate(e){return Tr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fi.makeRotation(-e)),this}translate(e,t){return Tr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fi=new H,pi=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mi=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hi=function(){let e={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gi(e.r),e.g=gi(e.g),e.b=gi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mr]:{primaries:t,whitePoint:r,transfer:hr,toXYZ:pi,fromXYZ:mi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pr},outputColorSpaceConfig:{drawingBufferColorSpace:pr}},[pr]:{primaries:t,whitePoint:r,transfer:gr,toXYZ:pi,fromXYZ:mi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pr}}}),e}();function gi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _i(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vi,yi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vi===void 0&&(vi=xr(`canvas`)),vi.width=e.width,vi.height=e.height;let t=vi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gi(t[e]/255)*255):t[e]=gi(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bi=0,xi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Si(r[t].image)):e.push(Si(r[t]))}else e=Si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Ci=0,wi=new V,Ti=class e extends ei{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xe,i=xe,a=Te,o=et,s=mt,c=tt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=ii(),this.name=``,this.source=new xi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wi).x}get height(){return this.source.getSize(wi).y}get depth(){return this.source.getSize(wi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case be:e.x-=Math.floor(e.x);break;case xe:e.x=e.x<0?0:1;break;case Se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case be:e.y-=Math.floor(e.y);break;case xe:e.y=e.y<0?0:1;break;case Se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null,Ti.DEFAULT_MAPPING=300,Ti.DEFAULT_ANISOTROPY=1;var Ei=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ai(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ai(this.x,e.x,t.x),this.y=ai(this.y,e.y,t.y),this.z=ai(this.z,e.z,t.z),this.w=ai(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ai(this.x,e,t),this.y=ai(this.y,e,t),this.z=ai(this.z,e,t),this.w=ai(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ai(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ei(0,0,e,t),this.scissorTest=!1,this.viewport=new Ei(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ti({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ta=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ra=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ia=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/aa.setFromMatrixColumn(e,0).length(),i=1/aa.setFromMatrixColumn(e,1).length(),a=1/aa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sa,e,ca)}lookAt(e,t,n){let r=this.elements;return da.subVectors(e,t),da.lengthSq()===0&&(da.z=1),da.normalize(),la.crossVectors(n,da),la.lengthSq()===0&&(Math.abs(n.z)===1?da.x+=1e-4:da.z+=1e-4,da.normalize(),la.crossVectors(n,da)),la.normalize(),ua.crossVectors(da,la),r[0]=la.x,r[4]=ua.x,r[8]=da.x,r[1]=la.y,r[5]=ua.y,r[9]=da.y,r[2]=la.z,r[6]=ua.z,r[10]=da.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=aa.set(r[0],r[1],r[2]).length(),o=aa.set(r[4],r[5],r[6]).length(),s=aa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),oa.copy(this);let c=1/a,l=1/o,u=1/s;return oa.elements[0]*=c,oa.elements[1]*=c,oa.elements[2]*=c,oa.elements[4]*=l,oa.elements[5]*=l,oa.elements[6]*=l,oa.elements[8]*=u,oa.elements[9]*=u,oa.elements[10]*=u,t.setFromRotationMatrix(oa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=br,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=br,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},aa=new V,oa=new ia,sa=new V(0,0,0),ca=new V(1,1,1),la=new V,ua=new V,da=new V,fa=new ia,pa=new li,ma=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ai(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ai(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ai(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ai(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ai(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ai(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pa.setFromEuler(this),this.setFromQuaternion(pa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ma.DEFAULT_ORDER=`XYZ`;var ha=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ga=0,_a=new V,va=new li,ya=new ia,ba=new V,xa=new V,Sa=new V,Ca=new li,wa=new V(1,0,0),Ta=new V(0,1,0),Ea=new V(0,0,1),eo={type:`added`},to={type:`removed`},no={type:`childadded`,child:null},ro={type:`childremoved`,child:null},io=!0,ao=!0,oo=class e extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ga++}),this.uuid=ii(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ma,r=new li,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ia},normalMatrix:{value:new H}}),this.matrix=new ia,this.matrixWorld=new ia,this.matrixAutoUpdate=io,this.matrixWorldAutoUpdate=ao,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(wa,e)}rotateY(e){return this.rotateOnAxis(Ta,e)}rotateZ(e){return this.rotateOnAxis(Ea,e)}translateOnAxis(e,t){return _a.copy(e).applyQuaternion(this.quaternion),this.position.add(_a.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wa,e)}translateY(e){return this.translateOnAxis(Ta,e)}translateZ(e){return this.translateOnAxis(Ea,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(xa,ba,this.up):ya.lookAt(ba,xa,this.up),this.quaternion.setFromRotationMatrix(ya),r&&(ya.extractRotation(r.matrixWorld),va.setFromRotationMatrix(ya),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Sa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Ca,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),io}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),io=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ao}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ao=e}};oo.DEFAULT_UP=new V(0,1,0);var so=class extends oo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},co={type:`move`},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new so,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new so,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new so,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(co)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new so;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fo={h:0,s:0,l:0},po={h:0,s:0,l:0};function mo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hi.workingColorSpace){return this.r=e,this.g=t,this.b=n,hi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hi.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ai(t,0,1),n=ai(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mo(i,r,e+1/3),this.g=mo(i,r,e),this.b=mo(i,r,e-1/3)}return hi.colorSpaceToWorking(this,r),this}setStyle(e,t=pr){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pr){let n=uo[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pr){return hi.workingToColorSpace(ho.copy(this),e),Math.round(ai(ho.r*255,0,255))*65536+Math.round(ai(ho.g*255,0,255))*256+Math.round(ai(ho.b*255,0,255))}getHexString(e=pr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hi.workingColorSpace){hi.workingToColorSpace(ho.copy(this),t);let n=ho.r,r=ho.g,i=ho.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hi.workingColorSpace){return hi.workingToColorSpace(ho.copy(this),t),e.r=ho.r,e.g=ho.g,e.b=ho.b,e}getStyle(e=pr){hi.workingToColorSpace(ho.copy(this),e);let t=ho.r,n=ho.g,r=ho.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fo),this.setHSL(fo.h+e,fo.s+t,fo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fo),e.getHSL(po),fo.s===0&&(fo.h=po.h),po.s===0&&(po.h=fo.h);let n=oi(fo.h,po.h,t),r=oi(fo.s,po.s,t),i=oi(fo.l,po.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ho=new U;U.NAMES=uo;var go=class extends oo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ma,this.environmentIntensity=1,this.environmentRotation=new ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=new V,vo=new V,yo=new V,bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=new Ei,ts=new Ei,ns=new Ei,rs=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_o.subVectors(e,t),r.cross(_o);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_o.subVectors(r,t),vo.subVectors(n,t),yo.subVectors(e,t);let a=_o.dot(_o),o=_o.dot(vo),s=_o.dot(yo),c=vo.dot(vo),l=vo.dot(yo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bo)!==null&&bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bo.x),s.addScaledVector(a,bo.y),s.addScaledVector(o,bo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(es,i.x),a.addScaledVector(ts,i.y),a.addScaledVector(ns,i.z),a}static isFrontFacing(e,t,n,r){return _o.subVectors(n,t),vo.subVectors(e,t),_o.cross(vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _o.subVectors(this.c,this.b),vo.subVectors(this.a,this.b),_o.cross(vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xo.subVectors(r,n),So.subVectors(i,n),wo.subVectors(e,n);let s=xo.dot(wo),c=So.dot(wo);if(s<=0&&c<=0)return t.copy(n);To.subVectors(e,r);let l=xo.dot(To),u=So.dot(To);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xo,a);Eo.subVectors(e,i);let f=xo.dot(Eo),p=So.dot(Eo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(So,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,os):os.fromBufferAttribute(r,t),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),hs.subVectors(this.max,ms),cs.subVectors(e.a,ms),ls.subVectors(e.b,ms),us.subVectors(e.c,ms),!ys(vs,cs,ls,us,hs)))return!1;ds.subVectors(ls,cs),fs.subVectors(us,ls),ps.subVectors(cs,us);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-ps.z,ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,ps.z,0,-ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-ps.y,ps.x,0];return ys(t,cs,ls,us,hs)?(gs.crossVectors(ds,fs),t=[gs.x,gs.y,gs.z],ys(t,cs,ls,us,hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new V,new V,new V,new V,new V,new V,new V,new V],os=new V,ss=new is,cs=new V,ls=new V,us=new V,ds=new V,fs=new V,ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=[1,0,0,0,1,0,0,0,1];function ys(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_s.fromArray(e,a);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),s=t.dot(_s),c=n.dot(_s),l=r.dot(_s);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bs=new V,xs=new B,Ss=0,Cs=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vr,this.updateRanges=[],this.gpuType=ot,this.version=0,this._normalizationScale=e===void 0?void 0:ci(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix4(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyNormalMatrix(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.transformDirection(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ci(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ci(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ws=class extends Cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ts=class extends Cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Es=class extends Cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},ec=new is,tc=new V,nc=new V,rc=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ec.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tc.subVectors(e,this.center);let t=tc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tc.copy(e.center).add(nc)),this.expandByPoint(tc.copy(e.center).sub(nc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ic=0,ac=new ia,oc=new oo,sc=new V,cc=new is,lc=new is,uc=new V,dc=new V,fc=new V,pc=class e extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=ii(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ts:ws)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ac.makeRotationFromQuaternion(e),this.applyMatrix4(ac),this}rotateX(e){return ac.makeRotationX(e),this.applyMatrix4(ac),this}rotateY(e){return ac.makeRotationY(e),this.applyMatrix4(ac),this}rotateZ(e){return ac.makeRotationZ(e),this.applyMatrix4(ac),this}translate(e,t,n){return ac.makeTranslation(e,t,n),this.applyMatrix4(ac),this}scale(e,t,n){return ac.makeScale(e,t,n),this.applyMatrix4(ac),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sc).negate(),this.translate(sc.x,sc.y,sc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Es(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cc.setFromBufferAttribute(n),this.morphTargetsRelative?(dc.addVectors(this.boundingBox.min,cc.min),fc.addVectors(this.boundingBox.max,cc.max),this.boundingBox.expandByPoint(dc),this.boundingBox.expandByPoint(fc)):(this.boundingBox.expandByPoint(cc.min),this.boundingBox.expandByPoint(cc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(cc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lc.setFromBufferAttribute(n),this.morphTargetsRelative?(dc.addVectors(cc.min,lc.min),fc.addVectors(cc.max,lc.max),cc.expandByPoint(dc),cc.expandByPoint(fc)):(cc.expandByPoint(lc.min),cc.expandByPoint(lc.max))}cc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uc.fromBufferAttribute(a,t),o&&(sc.fromBufferAttribute(e,t),uc.add(sc)),r=Math.max(r,n.distanceToSquared(uc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uc.fromBufferAttribute(e,t),uc.normalize(),e.setXYZ(t,uc.x,uc.y,uc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cs(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mc=new V,hc=new V,gc=new H,_c=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mc.subVectors(n,t).cross(hc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gc.getNormalMatrix(e),r=this.coplanarPoint(mc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vc=0,yc=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=ii(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _c().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bc=new V,xc=new V,Sc=new V,Cc=new V,wc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bc.copy(this.origin).addScaledVector(this.direction,t),bc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xc.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),Cc.copy(this.origin).sub(xc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sc),o=Cc.dot(this.direction),s=-Cc.dot(Sc),c=Cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xc).addScaledVector(Sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;bc.subVectors(e.center,this.origin);let n=bc.dot(this.direction),r=bc.dot(bc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,P=ee-te*M,ce=se*oe-P*ae,le=re*P-ie*se,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tc=class extends yc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ec=new ia,el=new wc,tl=new rc,nl=new V,rl=new V,il=new V,al=new V,ol=new V,sl=new V,cl=new V,ll=new B,ul=new B,dl=new B,fl=new Ei,pl=new Ei,ml=new V,hl=new V,gl=class extends oo{constructor(e=new pc,t=new Tc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fl.fromBufferAttribute(a[e],t),o?pl.addScaledVector(fl,r):pl.addScaledVector(fl.sub(n),r))}n.add(pl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(i),el.copy(e.ray).recast(e.near),tl.containsPoint(el.origin)===!1&&(el.intersectSphere(tl,nl)===null||el.origin.distanceToSquared(nl)>(e.far-e.near)**2)||(Ec.copy(i).invert(),el.copy(e.ray).applyMatrix4(Ec),(n.boundingBox===null||el.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,el)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_l(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_l(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_l(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_l(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _l(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rl),e.getVertexAttribute(`position`,c,il),e.getVertexAttribute(`position`,l,al);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hl.copy(s),hl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:e}}(e,t,n,r,rl,il,al,ml);if(u){let t=new V;rs.getBarycoord(ml,rl,il,al,t),i&&(e.getVertexAttribute(`uv`,s,ll),e.getVertexAttribute(`uv`,c,ul),e.getVertexAttribute(`uv`,l,dl),u.uv=new B().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ll),e.getVertexAttribute(`uv1`,c,ul),e.getVertexAttribute(`uv1`,l,dl),u.uv1=new B().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z)),o&&(e.getVertexAttribute(`normal`,s,ol),e.getVertexAttribute(`normal`,c,sl),e.getVertexAttribute(`normal`,l,cl),u.normal=new V().addScaledVector(ol,t.x).addScaledVector(sl,t.y).addScaledVector(cl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};rs.getNormal(rl,il,al,n.normal),u.face=n,u.barycoord=t}return u}var vl=class extends Ti{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ce,l=Ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yl=class extends Cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bl=new ia,xl=new ia,Sl=[],Cl=new is,wl=new ia,Tl=new gl,El=new rc,eu=class extends gl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bl),Cl.copy(e.boundingBox).applyMatrix4(bl),this.boundingBox.union(Cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bl),El.copy(e.boundingSphere).applyMatrix4(bl),this.boundingSphere.union(El)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tl.geometry=this.geometry,Tl.material=this.material,Tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(n),e.ray.intersectsSphere(El)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bl),xl.multiplyMatrices(n,bl),Tl.matrixWorld=xl,Tl.raycast(e,Sl);for(let e=0,n=Sl.length;e<n;e++){let n=Sl[e];n.instanceId=i,n.object=this,t.push(n)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(r*this.count),r,this.count,_t,ot));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tu=new rc,nu=new B(.5,.5),ru=new V,iu=class{constructor(e=new _c,t=new _c,n=new _c,r=new _c,i=new _c,a=new _c){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=br,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tu)}intersectsSprite(e){return tu.center.set(0,0,0),tu.radius=.7071067811865476+nu.distanceTo(e.center),tu.applyMatrix4(e.matrixWorld),this.intersectsSphere(tu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ru.x=r.normal.x>0?e.max.x:e.min.x,ru.y=r.normal.y>0?e.max.y:e.min.y,ru.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new ia,ou=class e{constructor(){this.coordinateSystem=br,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new iu),n[e].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new iu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},su=class extends Ti{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends Ti{constructor(e,t,n=at,r,i,a,o=Ce,s=Ce,c,l=ht,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=at,n=301,r,i,a=Ce,o=Ce,s,c=ht){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends pc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Es(c,3)),this.setAttribute(`normal`,new Es(l,3)),this.setAttribute(`uv`,new Es(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends pc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Es(o,3)),this.setAttribute(`normal`,new Es(s,3)),this.setAttribute(`uv`,new Es(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pu=class e extends pc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Es(u,3)),this.setAttribute(`normal`,new Es(d,3)),this.setAttribute(`uv`,new Es(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mu=class e extends pu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class e extends pc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Es(i,3)),this.setAttribute(`normal`,new Es(i.slice(),3)),this.setAttribute(`uv`,new Es(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},gu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new ia;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ai(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ai(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_u=class extends gu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vu=class extends _u{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function yu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bu=new V,xu=new V,Su=new yu,Cu=new yu,wu=new yu,Tu=class extends gu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(xu.subVectors(n[0],n[1]).add(n[0]),s=xu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(bu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=bu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Su.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Cu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),wu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Su.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Cu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),wu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Su.calc(o),Cu.calc(o),wu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ed(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function td(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var nd=class extends gu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends gu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y),td(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends gu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends gu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends gu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends gu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y),ed(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends gu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Eu(a,o.x,s.x,c.x,l.x),Eu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:Tu,CubicBezierCurve:nd,CubicBezierCurve3:rd,EllipseCurve:_u,LineCurve:id,LineCurve3:ad,QuadraticBezierCurve:od,QuadraticBezierCurve3:sd,SplineCurve:cd}),ud=class extends gu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ld[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ld[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},dd=class extends ud{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new id(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new od(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nd(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new _u(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fd=class extends dd{constructor(e){super(e),this.uuid=ii(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dd().fromJSON(n))}return this}};function pd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=md(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=md(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Td(o))}i.sort(xd);for(let e=0;e<i.length;e++)n=Sd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gd(a,o,n,s,c,l,0),o}function md(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uf(i/r|0,e[i],e[i+1],a);return a&&rf(a,a.next)&&(df(a),a=a.next),a}function hd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rf(n,n.next)||nf(n.prev,n,n.next)===0)){if(df(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=wd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vd(e,r,i,a):_d(e))t.push(c.i,e.i,l.i),df(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=yd(hd(e),t),gd(e,t,n,r,i,a,2)):o===2&&bd(e,t,n,r,i,a):gd(hd(e),t,n,r,i,a,1);break}}}function _d(e){let t=e.prev,n=e.next;if(nf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ef(r,o,i,s,a,c,p.x,p.y)&&nf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vd(e,t,n,r){let i=e.prev,a=e.next;if(nf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=wd(f,p,t,n,r),_=wd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rf(r,i)&&af(r,n,n.next,i)&&cf(r,i)&&cf(i,r)&&(t.push(r.i,n.i,i.i),df(n),df(n.next),n=e=i),n=n.next}while(n!==e);return hd(n)}function bd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tf(o,e)){let s=lf(o,e);o=hd(o,o.next),s=hd(s,s.next),gd(o,t,n,r,i,a,0),gd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Sd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rf(e,n))return n;do{if(rf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ed(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=lf(n,e);return hd(r,r.next),hd(n,n.next)}function Cd(e,t){return nf(e.prev,e,t.prev)<0&&nf(t.next,e,e.next)<0}function wd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Td(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ed(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ef(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ed(e,t,n,r,i,a,o,s)}function tf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&af(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(cf(e,t)&&cf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(nf(e.prev,e,t.prev)||nf(e,t.prev,t))||rf(e,t)&&nf(e.prev,e,e.next)>0&&nf(t.prev,t,t.next)>0)}function nf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rf(e,t){return e.x===t.x&&e.y===t.y}function af(e,t,n,r){let i=sf(nf(e,t,n)),a=sf(nf(e,t,r)),o=sf(nf(n,r,e)),s=sf(nf(n,r,t));return!!(i!==a&&o!==s||i===0&&of(e,n,t)||a===0&&of(e,r,t)||o===0&&of(n,e,r)||s===0&&of(n,t,r))}function of(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sf(e){return e>0?1:e<0?-1:0}function cf(e,t){return nf(e.prev,e,e.next)<0?nf(e,t,e.next)>=0&&nf(e,e.prev,t)>=0:nf(e,t,e.prev)<0||nf(e,e.next,t)<0}function lf(e,t){let n=ff(e.i,e.x,e.y),r=ff(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uf(e,t,n,r){let i=ff(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function df(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ff(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var pf=class{static triangulate(e,t,n=2){return pd(e,t,n)}},mf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];hf(e),gf(n,e);let a=e.length;t.forEach(hf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,gf(n,t[e]);let o=pf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function hf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function gf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _f=class e extends pc{constructor(e=new fd([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Es(r,3)),this.setAttribute(`uv`,new Es(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;mf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];mf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=mf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=mf.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ld[i.type]().fromJSON(i)),new e(r,t.options)}},vf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},yf=class e extends hu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bf=class e extends pc{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ai(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Es(a,3)),this.setAttribute(`uv`,new Es(o,2)),this.setAttribute(`normal`,new Es(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xf=class e extends hu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sf=class e extends pc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Es(p,3)),this.setAttribute(`normal`,new Es(m,3)),this.setAttribute(`uv`,new Es(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cf=class e extends pc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Es(p,3)),this.setAttribute(`normal`,new Es(m,3)),this.setAttribute(`uv`,new Es(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wf=class e extends pc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Es(c,3)),this.setAttribute(`normal`,new Es(l,3)),this.setAttribute(`uv`,new Es(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Tf=class e extends pc{constructor(e=new sd(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Es(u,3)),this.setAttribute(`normal`,new Es(d,3)),this.setAttribute(`uv`,new Es(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ld[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ef(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tp(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ep(e){let t={};for(let n=0;n<e.length;n++){let r=Ef(e[n]);for(let e in r)t[e]=r[e]}return t}function tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function np(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hi.workingColorSpace}var rp={clone:Ef,merge:ep},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,op=class extends yc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ef(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ei().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ia().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sp=class extends op{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cp=class extends yc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lp=class extends cp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ai(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},up=class extends yc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dp=class extends yc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hp=class extends mp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lr,endingEnd:lr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ur:i=e,o=2*t-n;break;case dr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ur:a=e,s=2*n-t;break;case dr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_p=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vp=class extends mp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xp(n,t,g,y,r);i[p]=yp(x,o,_,b,m)}return i}};function yp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fp(t,this.TimeBufferType),this.values=fp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fp(e.times,Array),values:fp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pp(e.settings)&&(n.settings={inTangents:fp(e.settings.inTangents,Array),outTangents:fp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case or:t=this.InterpolantFactoryMethodLinear;break;case sr:t=this.InterpolantFactoryMethodSmooth;break;case cr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return or;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pp(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pp(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sp.prototype.ValueTypeName=``,Sp.prototype.TimeBufferType=Float32Array,Sp.prototype.ValueBufferType=Float32Array,Sp.prototype.DefaultInterpolation=or;var Tp=class extends Sp{constructor(e,t,n){super(e,t,n)}};Tp.prototype.ValueTypeName=`bool`,Tp.prototype.ValueBufferType=Array,Tp.prototype.DefaultInterpolation=ar,Tp.prototype.InterpolantFactoryMethodLinear=void 0,Tp.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};Ep.prototype.ValueTypeName=`color`;var em=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`number`;var tm=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)li.slerpFlat(i,0,a,c-o,a,c,s);return i}},nm=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tm(this.times,this.values,this.getValueSize(),e)}};nm.prototype.ValueTypeName=`quaternion`,nm.prototype.InterpolantFactoryMethodSmooth=void 0;var rm=class extends Sp{constructor(e,t,n){super(e,t,n)}};rm.prototype.ValueTypeName=`string`,rm.prototype.ValueBufferType=Array,rm.prototype.DefaultInterpolation=ar,rm.prototype.InterpolantFactoryMethodLinear=void 0,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};im.prototype.ValueTypeName=`vector`;var am={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(om(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!om(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function om(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},cm=class{constructor(e){this.manager=e===void 0?sm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lm=new WeakMap,um=class extends cm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=am.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lm.get(a);e===void 0&&(e=[],lm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xr(`img`);function s(){l(),t&&t(this);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),am.remove(`image:${e}`);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),am.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dm=class extends cm{constructor(e){super(e)}load(e,t,n,r){let i=new Ti,a=new um(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fm=class extends oo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=new ia,mm=new V,hm=new V,gm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=tt,this.map=null,this.mapPass=null,this.matrix=new ia,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new iu,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(mm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_m=new V,vm=new li,ym=new V,bm=class extends oo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ia,this.projectionMatrix=new ia,this.projectionMatrixInverse=new ia,this.coordinateSystem=br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_m,vm,ym),ym.x===1&&ym.y===1&&ym.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_m,vm,ym.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_m,vm,ym),ym.x===1&&ym.y===1&&ym.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_m,vm,ym.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xm=new V,Sm=new B,Cm=new B,wm=class extends bm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ri*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ni*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ri*2*Math.atan(Math.tan(ni*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xm.x,xm.y).multiplyScalar(-e/xm.z),xm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xm.x,xm.y).multiplyScalar(-e/xm.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Cm),t.subVectors(Cm,Sm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ni*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tm=class extends gm{constructor(){super(new wm(90,1,.5,500)),this.isPointLightShadow=!0}},Em=class extends fm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eh=class extends bm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends gm{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nh=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oo.DEFAULT_UP),this.updateMatrix(),this.target=new oo,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rh=class extends fm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},ih=class extends pc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ah=-90,oh=1,sh=class extends oo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wm(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new wm(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new wm(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new wm(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new wm(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new wm(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends wm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lh=RegExp(`[\\[\\]\\.:\\/]`,`g`),uh=`[^\\[\\]\\.:\\/]`,dh=`((?:WC+[\\/:])*)`.replace(`WC`,uh),fh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uh),ph=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uh),mh=RegExp(`^`+dh+`([^\\[\\]:\\/]+)?`+fh+ph+`$`),hh=[`material`,`materials`,`bones`,`map`],gh=[`__proto__`,`constructor`,`prototype`],_h=class{constructor(e,t,n){let r=n||vh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lh,``)}static parseTrackName(e){let t=mh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(gh.includes(r)||gh.includes(n.objectIndex)||gh.includes(i)||gh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function yh(e,t,n,r){let i=function(e){switch(e){case tt:case nt:return{byteLength:1,components:1};case it:case rt:case st:return{byteLength:2,components:1};case ct:case lt:return{byteLength:2,components:4};case at:case I:case ot:return{byteLength:4,components:1};case L:case dt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ft:return e*t;case _t:case vt:return e*t/i.components*i.byteLength;case yt:case bt:return e*t*2/i.components*i.byteLength;case pt:return e*t*3/i.components*i.byteLength;case mt:case xt:return e*t*4/i.components*i.byteLength;case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wt:case Tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:case nn:return Math.max(e,16)*Math.max(t,8)/4;case Et:case tn:return Math.max(e,8)*Math.max(t,8)/2;case rn:case an:case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case on:case ln:case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tn:case En:case er:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tr:case nr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rr:case ir:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}vh.Composite=_h,vh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vh.prototype.GetterByBindingType=[vh.prototype._getValue_direct,vh.prototype._getValue_array,vh.prototype._getValue_arrayElement,vh.prototype._getValue_toArray],vh.prototype.SetterByBindingTypeAndVersioning=[[vh.prototype._setValue_direct,vh.prototype._setValue_direct_setNeedsUpdate,vh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_array,vh.prototype._setValue_array_setNeedsUpdate,vh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_arrayElement,vh.prototype._setValue_arrayElement_setNeedsUpdate,vh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vh.prototype._setValue_fromArray,vh.prototype._setValue_fromArray_setNeedsUpdate,vh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Sh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Ch=class extends ta{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new du(5,5,5),i=new op({name:`CubemapFromEquirect`,uniforms:Ef(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Te),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sh(1,10,null),this._boxMesh=new gl(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(e,t,n){return new Ch(e,{minFilter:et,generateMipmaps:t,type:st,colorSpace:mr,depthBuffer:n})}function Eh(e,t,n){return new op({name:e,uniforms:t,vertexShader:Sh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function eg(e){return Eh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tg(e){return Eh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,rg=256,ig=512,ag=class{constructor(e){this._cubeMapGenerator=new wh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(si(6/i),16),ng),o=Math.min(2*a,rg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Th(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(si(n),rg),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},og={basic:{uniforms:ep([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Sh.meshbasic_vert,fragmentShader:Sh.meshbasic_frag},lambert:{uniforms:ep([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Sh.meshlambert_vert,fragmentShader:Sh.meshlambert_frag},phong:{uniforms:ep([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphong_vert,fragmentShader:Sh.meshphong_frag},standard:{uniforms:ep([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag},toon:{uniforms:ep([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:Sh.meshtoon_vert,fragmentShader:Sh.meshtoon_frag},matcap:{uniforms:ep([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Sh.meshmatcap_vert,fragmentShader:Sh.meshmatcap_frag},points:{uniforms:ep([W.points,W.fog]),vertexShader:Sh.points_vert,fragmentShader:Sh.points_frag},dashed:{uniforms:ep([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sh.linedashed_vert,fragmentShader:Sh.linedashed_frag},depth:{uniforms:ep([W.common,W.displacementmap]),vertexShader:Sh.depth_vert,fragmentShader:Sh.depth_frag},normal:{uniforms:ep([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Sh.meshnormal_vert,fragmentShader:Sh.meshnormal_frag},sprite:{uniforms:ep([W.sprite,W.fog]),vertexShader:Sh.sprite_vert,fragmentShader:Sh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sh.background_vert,fragmentShader:Sh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Sh.backgroundCube_vert,fragmentShader:Sh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sh.cube_vert,fragmentShader:Sh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sh.equirect_vert,fragmentShader:Sh.equirect_frag},distance:{uniforms:ep([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sh.distance_vert,fragmentShader:Sh.distance_frag},shadow:{uniforms:ep([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Sh.shadow_vert,fragmentShader:Sh.shadow_frag}};og.physical={uniforms:ep([og.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag};var sg={r:0,b:0,g:0},cg=new ia,lg=new H;lg.set(-1,0,0,0,1,0,0,0,1);function ug(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ag(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(sg,np(e)),n.buffers.color.setClear(sg.r,sg.g,sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gl(new du(1,1,1),new op({name:`BackgroundCubeMaterial`,uniforms:Ef(og.backgroundCube.uniforms),vertexShader:og.backgroundCube.vertexShader,fragmentShader:og.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=hi.getTransfer(i.colorSpace)!==gr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gl(new Sf(2,2),new op({name:`BackgroundMaterial`,uniforms:Ef(og.background.uniforms),vertexShader:og.background.vertexShader,fragmentShader:og.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hi.getTransfer(i.colorSpace)!==gr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _c,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hg=256,gg=3,_g=20,vg=256,yg=16,bg=3,xg=new V,Sg=new U,Cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sg));let h=new sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hg,si(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-gg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Eh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Ch(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Eg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ts:ws)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function n_(e,t,n){let r=new WeakMap,i=new Ei;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new na(h,p,m,u);g.type=ot,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a_(e,t,n,r,i,a){let o=new ta(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pc;u.setAttribute(`position`,new Es([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Es([0,2,0,0,2,0],2));let d=new sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gl(u,d),p=new eh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ta(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}),c=new ta(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=gt,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o_=new Ti,s_=new cu(1,1),c_=new lu(1),l_=new na,u_=new ra,d_=new su,f_=[],p_=[],m_=new Float32Array(16),h_=new Float32Array(9),g_=new Float32Array(4);function __(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f_[i];if(a===void 0&&(a=new Float32Array(i),f_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b_(e,t){let n=p_[t];n===void 0&&(n=new Int32Array(t),p_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2fv(this.addr,t),y_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v_(n,t))return;e.uniform3fv(this.addr,t),y_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4fv(this.addr,t),y_(n,t)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;g_.set(r),e.uniformMatrix2fv(this.addr,!1,g_),y_(n,r)}}function E_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;h_.set(r),e.uniformMatrix3fv(this.addr,!1,h_),y_(n,r)}}function e1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;m_.set(r),e.uniformMatrix4fv(this.addr,!1,m_),y_(n,r)}}function t1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2iv(this.addr,t),y_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3iv(this.addr,t),y_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4iv(this.addr,t),y_(n,t)}}function a1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2uiv(this.addr,t),y_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3uiv(this.addr,t),y_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4uiv(this.addr,t),y_(n,t)}}function l1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_,n.setTexture2D(t||a,i)}function d1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u_,i)}function f1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_,n.setTextureCube(t||a,i)}function p1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l_,i)}function m1(e,t){e.uniform1fv(this.addr,t)}function h1(e,t){let n=__(t,this.size,2);e.uniform2fv(this.addr,n)}function g1(e,t){let n=__(t,this.size,3);e.uniform3fv(this.addr,n)}function _1(e,t){let n=__(t,this.size,4);e.uniform4fv(this.addr,n)}function v1(e,t){let n=__(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y1(e,t){let n=__(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b1(e,t){let n=__(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x1(e,t){e.uniform1iv(this.addr,t)}function S1(e,t){e.uniform2iv(this.addr,t)}function C1(e,t){e.uniform3iv(this.addr,t)}function w1(e,t){e.uniform4iv(this.addr,t)}function T1(e,t){e.uniform1uiv(this.addr,t)}function E1(e,t){e.uniform2uiv(this.addr,t)}function e0(e,t){e.uniform3uiv(this.addr,t)}function t0(e,t){e.uniform4uiv(this.addr,t)}function n0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u_,a[e])}function i0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l_,a[e])}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return r1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return o1;case 36295:return s1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}(t.type)}},s0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return m1;case 35664:return h1;case 35665:return g1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return x1;case 35667:case 35671:return S1;case 35668:case 35672:return C1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return E1;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l0=/(\w+)(\])?(\[|\.)?/g;function u0(e,t){e.seq.push(t),e.map[t.id]=t}function d0(e,t,n){let r=e.name,i=r.length;for(l0.lastIndex=0;;){let a=l0.exec(r),o=l0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u0(n,l===void 0?new o0(s,e,t):new s0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c0(s),u0(n,e)),n=e}}}var f0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m0=37297,h0=0,g0=new H;function _0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var v0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y0=new V;function b0(e){return e!==``}function x0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function w0(e){return e.replace(C0,T0)}function T0(e,t){let n=Sh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return w0(n)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(e){return e.replace(E0,tv)}function tv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},iv={302:`ENVMAP_MODE_REFRACTION`},av={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ov(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:iv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:av[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(g+=`
`)):(h=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b0).join(`
`),g=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sh.colorspace_pars_fragment,function(e,t){let n=function(e){hi._getMatrix(g0,hi.workingColorSpace,e);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(hi.getTransfer(e)){case hr:return[t,`LinearTransferOETF`];case gr:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hi.getLuminanceCoefficients(y0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y0.x.toFixed(4)}, ${y0.y.toFixed(4)}, ${y0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b0).join(`
`)),o=w0(o),o=x0(o,n),o=S0(o,n),s=w0(s),s=x0(s,n),s=S0(s,n),o=ev(o),s=ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p0(i,i.VERTEX_SHADER,v),x=p0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_0(i,b,`vertex`),n=_0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sv=0,cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lv(e),t.set(e,n)),n}},lv=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};function uv(e,t,n,r,i,a){let o=new ha,s=new cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=og[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,F=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,et=ve&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,I=ye&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let L=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?L.length-1:null,envMapSize:ie?L[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:F,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:I,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:I&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&hi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&hi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=og[t];n=rp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ov(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function dv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fv),r.length>1&&r.sort(t||pv),i.length>1&&i.sort(t||pv)}}}function hv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mv,e.set(t,[i])):n>=r.length?(i=new mv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var _v=0;function vv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yv(e){let t=new gv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ia,o=new ia;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(vv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_v++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function bv(e){let t=new yv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function xv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new bv(e),t.set(n,[a])):r>=i.length?(a=new bv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Tv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ev=new ia,ey=new V,ty=new V;function ny(e,t,n){let r=new iu,i=new B,a=new B,o=new Ei,s=new up,c=new dp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new op({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Sv,fragmentShader:Cv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pc;m.setAttribute(`position`,new Cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ta(i.x,i.y,{format:yt,type:st,minFilter:Te,magFilter:Te,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,ot),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ht,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce}else l.isPointLight?(d.map=new Ch(i.x),d.map.depthTexture=new lu(i.x,at)):(d.map=new ta(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,at)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ht,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ey.setFromMatrixPosition(l.matrixWorld),e.position.copy(ey),ty.copy(e.position),ty.add(wv[t]),e.up.copy(Tv[t]),e.lookAt(ty),e.updateMatrixWorld(),n.makeTranslation(-ey.x,-ey.y,-ey.z),Ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ev,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ta(i.x,i.y,{format:yt,type:st}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ry(e,t){let n=new function(){let t=!1,n=new Ei,r=null,i=new Ei(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Er[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ei().fromArray(te),ie=new Ei().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xr(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hr:hi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=hi.getPrimaries(hi.workingColorSpace),r=o.colorSpace===``?null:hi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===gt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[be]:e.REPEAT,[xe]:e.CLAMP_TO_EDGE,[Se]:e.MIRRORED_REPEAT},ne={[Ce]:e.NEAREST,[we]:e.NEAREST_MIPMAP_NEAREST,[F]:e.NEAREST_MIPMAP_LINEAR,[Te]:e.LINEAR,[Ee]:e.LINEAR_MIPMAP_NEAREST,[et]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Ce,s=s!==1003&&s!==1006&&a.mipmaps.length>0?we:Ce),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=hi.getPrimaries(hi.workingColorSpace),r=o.colorSpace===``?null:hi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===gt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=yh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=yh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=P,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ay(e,t){return{convert:function(n,r=``){let i,a=hi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,cy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new op({vertexShader:oy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gl(new Sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ly=class extends ei{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new cy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new wm;T.viewport=new Ei;let E=new wm;E.viewport=new Ei;let D=[T,E],O=new ch,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new lo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new lo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new lo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?gt:ht,a=_.stencil?ut:at);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ta(d.textureWidth,d.textureHeight,{format:mt,type:tt,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ta(f.framebufferWidth,f.framebufferHeight,{format:mt,type:tt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ri*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new bh;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new wm,o.layers.enable(n),o.viewport=new Ei,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},uy=new ia,dy=new H;dy.set(-1,0,0,0,1,0,0,0,1);function fy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,np(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function py(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hy=null,gy=class{constructor(e={}){let{canvas:t=function(){let e=xr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([xt,bt,vt]),g=new Set([tt,at,it,ut,ct,lt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=pr;let j=0,ee=0,M=null,N=-1,te=null,ne=new Ei,re=new Ei,ie=null,ae=new U(0),oe=0,se=t.width,P=t.height,ce=1,le=null,ue=null,de=new Ei(0,0,se,P),fe=new Ei(0,0,se,P),pe=!1,me=new iu,he=new ou,ge=!1,_e=!1,ve=new ia,ye=new V,be=new Ei,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?ce:1}let F=n;function Ee(e,n){return t.getContext(e,n)}let nt,rt,I,ot,L,dt,ft,pt,mt,ht,gt,_t,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){nt=new Tg(F),nt.init(),rn=new ay(F,nt),rt=new pg(F,nt,e,rn),I=new ry(F,nt),rt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),ot=new t_(F),L=new dv,dt=new iy(F,nt,I,L,rt,rn,ot),ft=new wg(T),pt=new xh(F),an=new dg(F,pt),mt=new Eg(F,pt,ot,an),ht=new r_(F,mt,pt,an,ot),en=new n_(F,rt,dt),wt=new mg(L),gt=new uv(T,ft,nt,rt,an,wt),_t=new fy(T,L),St=new hv,Ct=new xv(nt),Et=new ug(T,ft,I,ht,p,s),Tt=new ny(T,ht,rt),on=new py(F,ot,rt,I),tn=new fg(F,nt,ot),nn=new e_(F,nt,ot),ot.programs=gt.programs,T.capabilities=rt,T.extensions=nt,T.properties=L,T.renderLists=St,T.shadowMap=Tt,T.state=I,T.info=ot}m!==1009&&(w=new a_(m,t.width,t.height,o,r,i));let cn=new ly(T,F);function ln(e){e.preventDefault(),Cr(`WebGLRenderer: Context Lost.`),E=!0}function un(){Cr(`WebGLRenderer: Context Restored.`),E=!1;let e=ot.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),ot.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*ce,P*ce).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(ne.copy(de).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(re.copy(fe).multiplyScalar(we()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),dt.dispose(),L.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:hi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==te)){let t=e===te&&r.id===N;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,dt),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,dt),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,dt),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,dt)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,dt),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,dt),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,dt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(hy===null&&(hy=new vl(my,16,16,yt,st),hy.name=`DFG_LUT`,hy.minFilter=Te,hy.magFilter=Te,hy.wrapS=xe,hy.wrapT=xe,hy.generateMipmaps=!1,hy.needsUpdate=!0),hy)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&_t.refreshFogUniforms(j,a),_t.refreshMaterialUniforms(j,r,ce,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}f0.upload(F,Tn(v),j,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f0.upload(F,Tn(v),j,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=wt.init(this.clippingPlanes,_e))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new bh;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=ht.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ne.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ta(1,1,{generateMipmaps:!0,type:e?st:tt,minFilter:et,samples:Math.max(4,rt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=Se);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=gt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=dt.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,br,t.reversedDepth),_e=this.localClippingEnabled,ge=wt.init(this.clippingPlanes,_e),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(Ce=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),ge===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);Ce&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),Ce&&Et.render(e),yn(b,e,t)}M!==null&&ee===0&&(dt.updateMultisampleRenderTarget(M),dt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],dt.setTextureUnits(x.state.textureUnits),ge===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(ne),I.scissor(re),I.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(ce).round(),re.copy(fe).multiplyScalar(ce).round(),ie=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ne),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hi._getDrawingBufferColorSpace(e),t.unpackColorSpace=hi._getUnpackColorSpace()}},_y={sunV:{value:new V(0,0,1)},sunC:{value:new U(1,1,1)},time:{value:0},fogC:{value:new U(0,0,0)},fogD:{value:0},cam:{value:new B}},vy={};async function yy(e,t){let n=new dm,r=[`ice`,`rock`,`hull`,`scrap`,`felt`],i=[];for(let a of r)for(let r of[`a`,`n`])i.push(n.loadAsync(`./tex/${a}_${r}${e?`_s`:``}.webp`).then(e=>{e.wrapS=e.wrapT=be,e.anisotropy=8,e.colorSpace=r===`a`?pr:``,vy[a+r]=e,t&&t()}));return await Promise.all(i),vy}function by(e){let t=e.sheen?new lp({roughness:1,metalness:0,sheen:1,sheenRoughness:.55,sheenColor:new U(e.sheen)}):new cp({roughness:1,metalness:0});t.color.set(e.color||0xffffff),t.vertexColors=!0,t.envMapIntensity=e.env??1,e.side&&(t.side=e.side),e.transparent&&(t.transparent=!0,t.opacity=e.opacity??1);let n={tA:{value:vy[e.tex+`a`]},tN:{value:vy[e.tex+`n`]},uS:{value:e.scale||.25},uNs:{value:e.bump??1},uSSS:{value:new U(e.sss||0)},uR:{value:new B(e.rMul??1,e.rAdd??0)},uGlow:{value:new U(e.glow||0xff7030)},uCrack:{value:e.crack||0},uShell:{value:e.shell||0},uHot:{value:e.hot||0}};return t.userData.u=n,t.defines={...t.defines||{}},e.shells&&(t.defines.SHELLS=e.shells),e.sss&&(t.defines.SSS=1),e.crack&&(t.defines.CRACK=1),e.hot&&(t.defines.HOT=1),e.vfx&&(t.defines.VFX=1),t.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{uSunV:_y.sunV,uSunC:_y.sunC,uTime:_y.time}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aMat; varying vec4 vMat; varying vec3 vTP; varying vec3 vTN; varying vec3 vX; varying vec3 vY; varying vec3 vZ; varying vec4 vFx; uniform float uS; uniform float uShell;
      #ifdef USE_INSTANCING
      attribute vec4 iFx;
      #endif
      #ifdef SHELLS
      varying float vSh; attribute float aSh;
      #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vMat = aMat; mat3 iRot = mat3(1.0); float sc = 1.0; vFx = vec4(0.0);
      #ifdef USE_INSTANCING
      iRot = mat3(instanceMatrix); sc = length(iRot[0]); iRot /= sc; vFx = iFx;
      #else
      sc = length(mat3(modelMatrix)[0]);
      #endif
      vTP = position * sc * uS; vTN = normal; vX = normalize(normalMatrix * (iRot * vec3(1.,0.,0.))); vY = normalize(normalMatrix * (iRot * vec3(0.,1.,0.))); vZ = normalize(normalMatrix * (iRot * vec3(0.,0.,1.)));
      #ifdef USE_INSTANCING
      vTP += vec3(iFx.w * 7.31, iFx.w * 3.17, iFx.w * 5.71);
      #endif
      #ifdef SHELLS
      vSh = aSh; transformed += normal * aSh * uShell + vec3(0.,0.,-1.) * aSh * aSh * uShell * 0.25;
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vMat; varying vec3 vTP; varying vec3 vTN; varying vec3 vX; varying vec3 vY; varying vec3 vZ; varying vec4 vFx; uniform sampler2D tA; uniform sampler2D tN; uniform float uNs; uniform vec2 uR; uniform vec3 uSSS; uniform vec3 uSunV; uniform vec3 uSunC; uniform vec3 uGlow; uniform float uTime; uniform float uCrack; uniform float uHot;
      vec3 tN3; float tRough; vec3 tAlb;
      #ifdef SHELLS
      varying float vSh;
      #endif
      float h31(vec3 p);
      float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float h31(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }`).replace(`#include <map_fragment>`,`
      vec3 bw = pow(abs(normalize(vTN)), vec3(5.0)); bw /= (bw.x + bw.y + bw.z);
      vec3 pX = texture2D(tN, vTP.zy).rgb, pY = texture2D(tN, vTP.xz).rgb, pZ = texture2D(tN, vTP.xy).rgb;
      tAlb = texture2D(tA, vTP.zy).rgb*bw.x + texture2D(tA, vTP.xz).rgb*bw.y + texture2D(tA, vTP.xy).rgb*bw.z;
      tRough = pX.b*bw.x + pY.b*bw.y + pZ.b*bw.z; vec2 a = pX.rg*2.-1., b = pY.rg*2.-1., c = pZ.rg*2.-1.;
      tN3 = normalize(normalize(vTN) + uNs*(bw.x*vec3(0.,a.y,a.x) + bw.y*vec3(b.x,0.,b.y) + bw.z*vec3(c.x,c.y,0.)));
      #ifdef SHELLS
      if (vSh > 0.0 && vMat.w > 0.5) discard; if (vSh > 0.0) { vec3 q = vTP * 34.0; float n = h31(floor(q)); vec3 f = fract(q) - 0.5; if (n < vSh * 0.85 + 0.1 || length(f) > 0.72 * (1.15 - vSh)) discard; tAlb *= 0.72 + 0.45 * vSh; }
      #endif
      diffuseColor.rgb *= tAlb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(tRough * uR.x * vMat.y + uR.y, 0.05, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vMat.x * smoothstep(0.95, 0.4, tRough);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(vX * tN3.x + vY * tN3.y + vZ * tN3.z); if (!gl_FrontFacing) normal = -normal;`).replace(`#include <emissivemap_fragment>`,`
      vec3 Vv = normalize(vViewPosition);
      #ifdef SSS
      { float wrap = clamp(dot(normal, uSunV) * 0.5 + 0.5, 0., 1.); float back = pow(clamp(dot(Vv, -normalize(uSunV + normal * 0.55)), 0., 1.), 2.5); float rim = pow(1. - clamp(dot(normal, Vv), 0., 1.), 3.); totalEmissiveRadiance += uSSS * uSunC * (wrap * wrap * 0.10 + back * 0.55 + rim * wrap * 0.35) * (0.45 + tAlb); }
      #endif
      #ifdef CRACK
      { vec3 cq = vTP * 7.0 + 11.0; float cn = vn(cq) * 0.65 + vn(cq * 2.3 + 5.0) * 0.35 + (tRough - 0.8) * 0.3; float k = (smoothstep(0.045, 0.004, abs(cn - 0.5)) + 0.16 * smoothstep(0.13, 0.0, abs(cn - 0.5))) * uCrack * smoothstep(0.32, 0.6, vn(vTP * 2.1 + 40.0)); totalEmissiveRadiance += uGlow * k * (0.65 + 0.35 * sin(uTime * 1.85 + vTP.x * 3.)); }
      #endif
      #ifdef HOT
      totalEmissiveRadiance += uGlow * vMat.w * uHot * (0.8 + 0.2 * sin(uTime * 1.85)) * (0.5 + tAlb.r * 2.);
      #endif
      totalEmissiveRadiance += vColor.rgb * vMat.z * (1. + vFx.x * 2.);
      totalEmissiveRadiance += vec3(1.0, 0.93, 0.85) * vFx.x * (0.35 + 0.9 * pow(1. - clamp(dot(normal, Vv), 0., 1.), 1.5)) + uGlow * vFx.y * vMat.w * 2.4 + vec3(1.0, 0.72, 0.22) * vFx.z * (0.3 + 1.2 * pow(1. - clamp(dot(normal, Vv), 0., 1.), 2.));`)},t.customProgramCacheKey=()=>JSON.stringify([!!e.sheen,t.defines]),t}function xy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new pc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Sy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Sy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Sy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ot:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Cy=new Float64Array(1),wy=new Int32Array(Cy.buffer);function Ty(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)Cy[0]=u[e+t],n^=wy[0]^wy[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,Ey(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>Ey(e,y,b));return x.setIndex(v>65535?new Ts(_.buffer,1):new ws(_,1)),x}function Ey(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var e2=new V;function t2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;e2.copy(t),e2[r]=0,e2.normalize();let l=.5*o/(o+s),u=1-e2.angleTo(e)/c;return Math.sign(e2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var n2=class e extends du{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=t2(m,c,`z`,`y`,i,n),f[a+1]=1-t2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-t2(m,c,`z`,`y`,i,n),f[a+1]=1-t2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-t2(m,c,`x`,`z`,i,e),f[a+1]=t2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-t2(m,c,`x`,`z`,i,e),f[a+1]=1-t2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-t2(m,c,`x`,`y`,i,e),f[a+1]=1-t2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=t2(m,c,`x`,`y`,i,e),f[a+1]=1-t2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},r2=new Uint8Array(512);{let e=1337,t=()=>((e=Math.imul(e^e>>>15,0x85ebca77)+0x9e3779b9|0)>>>0)/4294967296,n=[...Array(256).keys()];for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}for(let e=0;e<512;e++)r2[e]=n[e&255]}var i2=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)},a2=e=>e*e*e*(e*(e*6-15)+10),o2=(e,t,n)=>e+(t-e)*n;function s2(e,t,n){let r=Math.floor(e)&255,i=Math.floor(t)&255,a=Math.floor(n)&255;e-=Math.floor(e),t-=Math.floor(t),n-=Math.floor(n);let o=a2(e),s=a2(t),c=a2(n),l=r2[r]+i,u=r2[l]+a,d=r2[l+1]+a,f=r2[r+1]+i,p=r2[f]+a,m=r2[f+1]+a;return o2(o2(o2(i2(r2[u],e,t,n),i2(r2[p],e-1,t,n),o),o2(i2(r2[d],e,t-1,n),i2(r2[m],e-1,t-1,n),o),s),o2(o2(i2(r2[u+1],e,t,n-1),i2(r2[p+1],e-1,t,n-1),o),o2(i2(r2[d+1],e,t-1,n-1),i2(r2[m+1],e-1,t-1,n-1),o),s),c)}var c2=(e,t,n,r=4)=>{let i=.5,a=0;for(let o=0;o<r;o++)a+=i*s2(e,t,n),e*=2.03,t*=2.01,n*=2.02,i*=.5;return a},l2=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296},u2=(e,t,n)=>new V(e,t,n);function d2(e,t,n){let r=e.attributes.position.count;e.deleteAttribute(`uv`),e.attributes.uv1&&e.deleteAttribute(`uv1`);let i=new U(t??0xffffff),a=new Float32Array(r*3),o=new Float32Array(r*4);for(let e=0;e<r;e++)a[e*3]=i.r,a[e*3+1]=i.g,a[e*3+2]=i.b,o.set(n||[0,1,0,0],e*4);return e.setAttribute(`color`,new Cs(a,3)),e.setAttribute(`aMat`,new Cs(o,4)),e}function f2(e,t,n={}){let r=new yf(1,t);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r=Ty(r,1e-4);let i=l2(e*977+13),a=r.attributes.position,o=a.count,s=.86+i()*.3,c=.86+i()*.3,l=.8+i()*.3,u=i()*90,d=[];for(let e=0;e<(n.cuts??11);e++)d.push([u2(i()*2-1,i()*2-1,i()*2-1).normalize(),.74+i()*.2]);let f=new Float32Array(o),p=new Float32Array(o),m=n.rough??1,h=u2();for(let e=0;e<o;e++){h.fromBufferAttribute(a,e).normalize();let t=h.clone(),r=1+.22*c2(t.x*1.3+u,t.y*1.3,t.z*1.3,2);for(let[e,n]of d){let i=t.dot(e);if(i>.05){let e=n/i;e<r&&(r=r*.12+e*.88)}}let i=1-Math.abs(c2(t.x*2.6+u,t.y*2.6+9,t.z*2.6,4))*2.4,o=c2(t.x*8+u,t.y*8,t.z*8,3),g=(i-.55)*.075*m+o*.05*m;if(r+=g,f[e]=Math.max(.35,Math.min(1.12,.92+g*6)),h.multiplyScalar(r),h.x*=s,h.y*=c,h.z*=l,n.half){let t=-.16+.05*c2(h.x*4+u,3,h.z*4,3);h.y<t&&(h.y=t,p[e]=1,f[e]=1.1),h.y-=.2,h.multiplyScalar(1.12)}a.setXYZ(e,h.x,h.y,h.z)}r.computeVertexNormals(),d2(r,0xffffff,[0,1,0,0]);let g=r.attributes.color,_=r.attributes.aMat;for(let e=0;e<o;e++){let t=f[e];g.setXYZ(e,t,t,t),_.setXYZW(e,0,p[e]?.35:1,0,p[e])}return r}var p2=class{constructor(){this.g=[]}add(e,t={}){e.index&&(e=e.toNonIndexed());for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);let n=new ia().compose(u2(...t.p||[0,0,0]),new li().setFromEuler(new ma(...t.r||[0,0,0])),u2(...Array.isArray(t.s)?t.s:[t.s||1,t.s||1,t.s||1]));if(e.applyMatrix4(n),d2(e,t.c??0xffffff,[t.metal??.35,t.rough??1,t.glow||0,0]),this.g.push(e),t.mirror){let t=e.clone();t.applyMatrix4(new ia().makeScale(1,-1,1));let n=t.attributes.position,r=t.attributes.normal;for(let e=0;e<n.count;e+=3)for(let t of[n,r]){let n=t.getX(e+1),r=t.getY(e+1),i=t.getZ(e+1);t.setXYZ(e+1,t.getX(e+2),t.getY(e+2),t.getZ(e+2)),t.setXYZ(e+2,n,r,i)}this.g.push(t)}return this}box(e,t,n,r={}){return this.add(new n2(e,t,n,2,Math.min(r.b??.05,Math.min(e,t,n)*.49)),r)}cyl(e,t,n,r={}){return this.add(new pu(e,t,n,r.n||20,1,!!r.open),{...r,r:r.r||[0,0,Math.PI/2]})}ball(e,t={}){return this.add(new Cf(e,t.n||24,Math.round((t.n||24)*.7)),t)}ring(e,t,n={}){return this.add(new wf(e,t,8,n.n||28,n.arc||Math.PI*2),n)}cap(e,t,n={}){return this.add(new fu(e,t,6,n.n||14),n)}lathe(e,t={}){return this.add(new bf(e.map(e=>new B(e[0],e[1])),t.n||28),t)}ext(e,t,n={}){let r=new _f(new fd(e.map(e=>new B(e[0],e[1]))),{depth:t,bevelEnabled:!0,bevelSize:n.b??.04,bevelThickness:n.b??.04,bevelSegments:2});return r.translate(0,0,-t/2),this.add(r,n)}tube(e,t,n={}){return this.add(new Tf(new Tu(e.map(e=>u2(...e))),n.seg||18,t,7),n)}greeble(e,t,n,r={}){let i=l2(t),[a,o,s,c,l]=n;for(let t=0;t<e;t++){let e=.05+i()*.22,t=.05+i()*.18,n=.03+i()*.1;this.box(e,t,n,{...r,b:.012,p:[a+(o-a)*i(),s+(c-s)*i(),l+n*.3]})}return this}done(){let e=xy(this.g,!1);return e.computeBoundingSphere(),e}},m2=Math.PI,h2=[0,0,m2/2],g2=[m2/2,0,0],_2=3878725,v2=2369067,y2=9146518,b2=0xd9d2c2,x2=0xe0a92c,S2=0xff5a2a,C2=8382975,w2=8014384;function T2(e={}){let t=e.a??0xd9702a,n=e.b??0xece3d2,r=e.c??2961718,i=new p2;return i.box(1.25,.74,.5,{c:n,p:[-.15,0,0],b:.14}).box(.62,.8,.42,{c:t,p:[-.62,0,.02],b:.1}),i.ext([[.2,.2],[1.32,.3],[1.52,.42],[1.5,.56],[.9,.58],[.1,.5]],.2,{c:t,mirror:!0,b:.05}),i.box(.5,.09,.26,{c:r,p:[1.18,.44,.03],mirror:!0,metal:.8}).box(.09,.2,.3,{c:x2,p:[1.44,.44,0],mirror:!0}).cyl(.035,.035,.52,{c:C2,glow:2.4,p:[1.36,0,.02],r:[0,0,0]}).box(.16,.12,.2,{c:r,p:[1.36,.28,.02],mirror:!0,metal:.9}),i.box(.5,.42,.11,{c:r,p:[-.35,.56,-.02],mirror:!0,metal:.7}).cap(.23,.72,{c:t,p:[-.52,.86,0],r:h2,mirror:!0}).cyl(.2,.27,.26,{c:r,p:[-1.08,.86,0],r:[0,0,m2/2],mirror:!0,metal:.9}).cyl(.16,.2,.06,{c:0xffc890,glow:1.6,p:[-1.2,.86,0],mirror:!0}).ring(.245,.03,{c:n,p:[-.28,.86,0],r:[0,m2/2,0],mirror:!0}).ring(.245,.03,{c:n,p:[-.72,.86,0],r:[0,m2/2,0],mirror:!0}),i.cap(.13,.42,{c:0xb9c2c6,p:[-.72,.22,.27],r:h2,mirror:!0,metal:.8}).ring(.33,.045,{c:r,p:[.16,0,.24],metal:.8,n:36}).tube([[-.3,.3,.26],[.2,.42,.2],[.8,.42,.16],[1.2,.36,.14]],.022,{c:1710620,mirror:!0}),i.greeble(16,5,[-.95,-.35,-.3,.3,.2],{c:r,metal:.8}).greeble(7,8,[.5,1.1,.34,.5,.1],{c:y2,metal:.8}).cyl(.012,.012,.5,{c:y2,p:[-.85,-.3,.42],r:[.3,0,.2]}).ball(.035,{c:0xff4030,glow:3,p:[-.45,.86,.25],n:10}).ball(.035,{c:5308304,glow:3,p:[-.45,-.86,.25],n:10}).ball(.05,{c:0xfff0d0,glow:4,p:[.62,.3,.16],n:10,mirror:!0}),i.done()}var E2={gnat(){return new p2().ball(.36,{c:_2,s:[1.2,.9,.8]}).ring(.52,.06,{c:v2,metal:.8}).box(.1,1.3,.05,{c:y2,metal:.8,r:[0,0,.5]}).box(.1,1.3,.05,{c:y2,metal:.8,r:[0,0,-.5]}).ball(.15,{c:S2,glow:3.2,p:[.36,0,.12]}).cyl(.08,.13,.2,{c:v2,p:[-.45,0,0]}).done()},hauler(){let e=new p2().box(3,1.05,.85,{c:_2,b:.14});for(let t=0;t<3;t++)e.cyl(.44,.44,.8,{c:t%2?x2:9066040,p:[-.95+t*.95,.96,0],r:h2,mirror:!0}).ring(.45,.04,{c:v2,p:[-.95+t*.95,.96,0],r:[0,m2/2,0],mirror:!0});return e.box(.7,.8,.5,{c:b2,p:[1.45,0,.35],b:.12}).box(.08,.6,.22,{c:0xffd9a0,glow:1.6,p:[1.8,0,.42]}).cyl(.25,.36,.4,{c:v2,p:[-1.7,.3,0],mirror:!0}).cyl(.2,.2,.05,{c:S2,glow:2.5,p:[-1.92,.3,0],mirror:!0}).greeble(22,3,[-1.4,1,-.4,.4,.42],{c:y2,metal:.8}).done()},lancer(){return new p2().ext([[1.6,0],[.5,.28],[-.7,.34],[-1,0],[-.7,-.34],[.5,-.28]],.34,{c:_2}).ext([[.2,.25],[-.2,1.25],[-.75,1.35],[-.55,.3]],.1,{c:x2,mirror:!0}).cyl(.07,.1,1.5,{c:y2,metal:.9,p:[1,0,.18]}).ball(.12,{c:S2,glow:3,p:[1.75,0,.18]}).ball(.24,{c:0xffcf90,glow:.7,rough:.2,p:[.1,0,.2]}).cyl(.16,.22,.3,{c:v2,p:[-1,.2,0],mirror:!0}).cyl(.13,.13,.04,{c:S2,glow:2.4,p:[-1.17,.2,0],mirror:!0}).greeble(10,9,[-.7,.4,-.2,.2,.17],{c:v2,metal:.8}).done()},warden(){let e=new p2().cyl(.85,1,.6,{c:_2,r:g2,n:8}).ball(.4,{c:0xffcf90,glow:.8,p:[.1,0,.34],s:[1,1,.6]});for(let t=-2;t<=2;t++)e.box(.16,.62,.7,{c:t%2?x2:b2,p:[Math.cos(t*.42)*1.42,Math.sin(t*.42)*1.42,0],r:[0,0,t*.42]});return e.box(1,.12,.12,{c:y2,metal:.9,p:[.9,.5,0],r:[0,0,.35],mirror:!0}).cyl(.24,.32,.4,{c:v2,p:[-1,.42,0],mirror:!0}).cyl(.19,.19,.04,{c:S2,glow:2.4,p:[-1.21,.42,0],mirror:!0}).greeble(14,4,[-.6,.3,-.6,.6,.3],{c:v2,metal:.8}).done()},sting(){let e=new p2().ball(.42,{c:_2,s:[1.5,.8,.8]});for(let t=0;t<5;t++)e.ball(.3-t*.04,{c:t%2?x2:_2,p:[-.55-t*.24,0,.06*t],n:14});return e.cyl(.02,.09,1.1,{c:y2,metal:.95,p:[1.1,0,.05],r:[0,0,-m2/2]}).ext([[.1,.2],[-.5,1],[-.8,.9],[-.3,.15]],.06,{c:v2,mirror:!0}).ball(.13,{c:S2,glow:3,p:[.42,.18,.24],n:12,mirror:!0}).done()},clamp(){let e=new p2().box(.9,.8,.5,{c:w2,b:.1});return e.tube([[.2,.3,0],[.8,.85,0],[1.4,.7,0],[1.6,.2,0]],.13,{c:6249045,metal:.8,mirror:!0}).box(.3,.14,.34,{c:x2,p:[.85,.82,0],r:[0,0,.3],mirror:!0}).cyl(.02,.1,.4,{c:y2,p:[1.62,.08,0],r:[0,0,.2],mirror:!0,metal:.9}),e.ball(.17,{c:S2,glow:2.6,p:[.3,0,.28],n:14}).cyl(.2,.3,.35,{c:v2,p:[-.6,0,0]}).greeble(9,14,[-.4,.2,-.3,.3,.25],{c:v2,metal:.8}).done()},welder(){return new p2().ball(.72,{c:0xb06a28,s:[1.05,.95,.7]}).ring(.74,.07,{c:v2,metal:.8}).box(.1,.5,.3,{c:0x9fe8ff,glow:.7,p:[.68,0,.18]}).tube([[.2,.6,.1],[.8,1,.2],[1.3,.75,.1]],.07,{c:y2,metal:.9,mirror:!0}).ball(.12,{c:0xbfefff,glow:4,p:[1.38,.72,.1],n:12,mirror:!0}).cap(.16,.6,{c:x2,p:[-.62,.36,.2],r:h2,mirror:!0}).greeble(10,11,[-.4,.3,-.4,.4,.44],{c:v2,metal:.8}).done()},siphon(){return new p2().lathe([[.05,-1.5],[.4,-1.2],[.62,-.4],[.55,.4],[.75,1.1],[.9,1.35],[.7,1.36],[.35,.6],[.05,.5]],{c:5204840,r:[0,0,-m2/2]}).ring(.8,.07,{c:x2,p:[1.3,0,0],r:[0,m2/2,0]}).ext([[-.2,.5],[-.9,1.35],[-1.3,1.3],[-.9,.4]],.08,{c:_2,mirror:!0}).ball(.3,{c:S2,glow:2.2,p:[-1.45,0,0]}).tube([[.8,.5,.4],[0,.75,.4],[-.9,.4,.3]],.05,{c:v2,mirror:!0}).ball(.2,{c:0xffcf90,glow:.8,p:[.2,0,.6]}).done()},howler(){let e=new p2().cyl(1.3,1.6,.7,{c:_2,r:g2,n:12}).cyl(.9,1.1,.5,{c:v2,p:[0,0,.45],r:g2,n:12}).ball(.48,{c:S2,glow:1.8,p:[0,0,.7],s:[1,1,.6]});for(let t=0;t<6;t++){let n=t/6*m2*2,r=Math.cos(n),i=Math.sin(n);e.cyl(.17,.24,.95,{c:y2,metal:.9,p:[r*1.75,i*1.75,.1],r:[0,0,n+m2/2]}).ring(.2,.045,{c:S2,glow:1.4,p:[r*2.2,i*2.2,.1],r:[0,m2/2,0],n:14}).box(.5,.3,.5,{c:x2,p:[r*1.35,i*1.35,.2],r:[0,0,n]})}return e.greeble(24,6,[-1,1,-1,1,.36],{c:y2,metal:.8}).done()},coremite(){let e=new p2().ball(.5,{c:3811878,s:[1.1,.95,.7]}).ball(.24,{c:0xffa040,glow:2.6,p:[-.1,0,.26]});for(let t=0;t<3;t++)e.tube([[.25-t*.28,.35,0],[.35-t*.34,.75,.25],[.45-t*.42,1,-.2]],.055,{c:5917252,metal:.7,mirror:!0});return e.cyl(.02,.12,.4,{c:y2,metal:.9,p:[.65,0,0],r:[0,0,-m2/2]}).done()},magpie(){return new p2().ext([[2,0],[.9,.34],[-.8,.46],[-1.3,.2],[-1.3,-.2],[-.8,-.46],[.9,-.34]],.44,{c:1513757}).ext([[.7,.34],[0,1.5],[-.9,1.9],[-1.4,1.75],[-.6,.42]],.12,{c:0xe8e8ea,mirror:!0}).ext([[.4,.6],[-.1,1.45],[-.45,1.6],[0,.6]],.16,{c:2772362,mirror:!0}).ext([[-1.1,.14],[-2.5,.3],[-2.6,.05],[-1.1,0]],.1,{c:1513757,mirror:!0}).ring(.32,.045,{c:y2,p:[.25,0,.24],metal:.9}).cyl(.08,.1,1,{c:y2,metal:.9,p:[1,.42,.05],mirror:!0}).cyl(.2,.27,.3,{c:v2,p:[-1.3,.3,0],mirror:!0}).cyl(.16,.16,.04,{c:0xff7a40,glow:3,p:[-1.47,.3,0],mirror:!0}).greeble(14,7,[-.9,.1,-.3,.3,.2],{c:y2,metal:.8}).done()}};E2.stone=()=>f2(77,30,{cuts:16,rough:1.5});var e4={tollSeg(){return new p2().box(1.7,2.7,1.6,{c:4866104,b:.16}).box(.5,2.8,1.8,{c:x2,p:[.5,0,0],b:.08}).box(.3,1.9,.3,{c:v2,p:[0,0,.85],metal:.8}).cyl(.16,.16,2.7,{c:y2,metal:.9,p:[-.75,0,.6],r:[0,0,0]}).ball(.09,{c:0xffc070,glow:3,p:[.55,.9,.95],n:8}).ball(.09,{c:0xffc070,glow:3,p:[.55,-.9,.95],n:8}).greeble(16,2,[-.7,.3,-1.2,1.2,.8],{c:y2,metal:.8}).done()},tollLamp(){return new p2().cyl(1.1,1.35,1.7,{c:5917242,r:g2,n:10}).ring(1.05,.14,{c:x2,p:[0,0,.8]}).ball(.82,{c:S2,glow:1.7,p:[0,0,.62],s:[1,1,.75]}).cyl(.3,.38,1.3,{c:v2,metal:.8,p:[1.2,0,.1]}).cyl(.3,.38,1.3,{c:v2,metal:.8,p:[-1.2,0,.1]}).done()},tollHub(){let e=new p2().ball(1.75,{c:4866104,n:32,s:[1,1,.85]}).ring(1.9,.22,{c:x2,n:40}).ball(.95,{c:S2,glow:1.5,p:[0,0,1.15],s:[1,1,.6]});for(let t=0;t<8;t++){let n=t/8*m2*2;e.box(.9,.36,.5,{c:t%2?y2:v2,metal:.8,p:[Math.cos(n)*2,Math.sin(n)*2,.1],r:[0,0,n]})}return e.greeble(30,12,[-1.2,1.2,-1.2,1.2,1.1],{c:y2,metal:.8}).done()},bud(){return new p2().add(new xf(1,0),{c:0xffa070,glow:1.5,s:[1.3,.9,.9],rough:.2}).ring(1.05,.09,{c:b2,metal:.9,r:[0,m2/2,0]}).done()},choirHeart(){let e=new p2().ball(1.3,{c:0xff9a60,glow:1.6,n:30});for(let t=0;t<14;t++){let n=t*2.399,r=1-(t+.5)/7,i=Math.sqrt(1-r*r),a=u2(Math.cos(n)*i,Math.sin(n)*i,r),o=new li().setFromUnitVectors(u2(0,1,0),a),s=new ma().setFromQuaternion(o);e.add(new mu(.42,1.8,5),{c:7324927,glow:.12,rough:.2,p:[a.x*1.75,a.y*1.75,a.z*1.75],r:[s.x,s.y,s.z]})}return e.done()},engine(){return new p2().cap(1.25,2,{c:2894384,r:h2,n:28,p:[-.3,0,0]}).ext([[1.2,1.3],[2.7,0],[1.2,-1.3],[1.4,0]],1.4,{c:x2}).cyl(.95,1.1,.3,{c:y2,metal:.9,p:[1.2,0,0]}).ball(.4,{c:0xffe0a0,glow:3.5,p:[1.5,0,.75]}).cyl(.3,.42,.9,{c:v2,p:[.4,0,1.3],r:g2}).ring(1.28,.1,{c:x2,p:[-.4,0,0],r:[0,m2/2,0],n:36}).ring(1.28,.1,{c:x2,p:[-1.4,0,0],r:[0,m2/2,0],n:36}).box(2.6,.2,.3,{c:y2,metal:.9,p:[-.4,1.25,-.2],mirror:!0}).box(.9,.7,.6,{c:b2,p:[-1.6,0,1]}).greeble(26,15,[-1.6,.8,-.8,.8,1.05],{c:y2,metal:.8}).done()},crate(){return new p2().box(2.7,2.3,1.6,{c:7031349,b:.12}).box(.16,2.5,1.8,{c:v2,p:[.9,0,0],metal:.8}).box(.16,2.5,1.8,{c:v2,p:[-.9,0,0],metal:.8}).box(1.5,.18,.2,{c:x2,p:[0,0,.85],r:[0,0,.6]}).cyl(.16,.16,.8,{c:y2,metal:.9,p:[1.6,0,0]}).greeble(12,16,[-.7,.7,-.9,.9,.78],{c:y2,metal:.8}).done()},gun(){return new p2().box(2.6,2,1,{c:4143684,b:.14,p:[0,0,-.2]}).cyl(.9,1.05,.7,{c:_2,p:[0,0,.55],r:g2,n:12}).cyl(.14,.18,1.5,{c:y2,metal:.9,p:[.2,1.1,.7],r:[0,0,0],mirror:!0}).ball(.46,{c:S2,glow:1.8,p:[0,0,.95],s:[1,1,.6]}).cyl(.16,.16,.8,{c:y2,metal:.9,p:[1.6,0,0]}).greeble(12,17,[-1.1,1.1,-.8,.8,.3],{c:y2,metal:.8}).done()},tank(){return new p2().cap(.95,1.1,{c:5016194,r:h2,n:26}).ring(.98,.07,{c:x2,p:[.45,0,0],r:[0,m2/2,0]}).ring(.98,.07,{c:x2,p:[-.45,0,0],r:[0,m2/2,0]}).box(.7,.5,.1,{c:0xffb070,glow:1.5,p:[0,0,.95]}).box(2.5,.3,.3,{c:v2,p:[0,.8,-.4],mirror:!0}).cyl(.16,.16,.8,{c:y2,metal:.9,p:[1.6,0,0]}).done()},pin(){return new p2().ball(.72,{c:S2,glow:2,n:20}).ring(.85,.13,{c:y2,metal:.9}).done()},furnace(){return new p2().cyl(1.35,1.1,1.6,{c:2894384,n:26}).cyl(1,1,.3,{c:0xffa040,glow:2.6,p:[-.85,0,0]}).ring(1.2,.16,{c:x2,p:[-.8,0,0],r:[0,m2/2,0]}).ball(.6,{c:S2,glow:2,p:[0,0,1]}).done()},bell(){let e=new p2().lathe([[.3,3.4],[1.2,3.2],[2,2.5],[2.6,1.2],[3.2,-.2],[4.4,-1.4],[4.7,-2],[4.3,-2.1],[3,-.9],[2.2,.6],[.2,2]],{c:5599340,r:g2,n:48}).ring(4.5,.22,{c:x2,p:[0,0,-1.8],n:56}).ring(2.9,.12,{c:v2,p:[0,0,.6],n:48}).ball(1.1,{c:0xffd890,glow:1.4,p:[0,0,3.1]});for(let t=0;t<12;t++){let n=t/12*m2*2;e.box(1.5,.22,.24,{c:v2,metal:.8,p:[Math.cos(n)*3.6,Math.sin(n)*3.6,-.3],r:[0,.75,n]})}return e.done()},valve(){return new p2().cyl(.72,.9,1.4,{c:4612189,n:14}).ring(.8,.12,{c:x2,p:[.6,0,0],r:[0,m2/2,0]}).cyl(.5,.5,.1,{c:7405520,glow:1.3,p:[.76,0,0]}).ring(.42,.07,{c:0xc04030,p:[0,0,.95]}).done()},pipe(){return new p2().cap(.62,1.1,{c:4612189,r:h2}).ring(.68,.1,{c:x2,r:[0,m2/2,0]}).box(.3,.3,.2,{c:S2,glow:1.6,p:[0,0,.62]}).done()},lamp(){let e=new p2().ball(1.75,{c:0xffe2a0,glow:1.5,n:34});for(let t=0;t<6;t++){let n=t/6*m2*2;e.ring(2.05,.1,{c:3820104,metal:.9,r:[m2/2,n/2,0],n:44})}return e.ring(2.1,.2,{c:x2,n:44}).done()},rig(){return new p2().box(2.6,1.9,1.5,{c:_2,b:.16}).box(.6,2.2,1.7,{c:x2,p:[-.7,0,0]}).cyl(.5,.7,1.4,{c:y2,metal:.9,p:[1.5,0,.2]}).ball(.4,{c:S2,glow:2.4,p:[.2,0,.85]}).greeble(20,18,[-.9,1,-.8,.8,.75],{c:y2,metal:.8}).done()}},t4={pick(){return new p2().cyl(.62,.62,.9,{c:2238510,r:[0,0,0],n:8,metal:.8}).ring(.66,.07,{c:0xdfe6ea,p:[0,.42,0],r:g2}).ring(.66,.07,{c:0xdfe6ea,p:[0,-.42,0],r:g2}).cyl(.5,.5,.6,{c:0xffffff,glow:1.2,r:[0,0,0],n:8}).done()},hull1(){let e=new p2;e.cap(1.05,7.6,{c:6971992,r:h2,n:18}).box(2.6,1.9,1.7,{c:8215104,p:[-2.6,0,.3]}).box(1.4,2.3,.4,{c:x2,p:[1.2,0,.7]});for(let t=0;t<5;t++)e.ring(1.1,.1,{c:v2,p:[-3.4+t*1.7,0,0],r:[0,m2/2,0],n:20});return e.tube([[-3,.8,1],[0,1.1,.9],[3.6,.7,.9]],.09,{c:v2}).box(.3,.2,.06,{c:16763e3,glow:2.4,p:[-2.4,.4,1.18]}).box(.3,.2,.06,{c:16763e3,glow:2.4,p:[-3,-.4,1.18]}).greeble(46,19,[-4,4,-.7,.7,.92],{c:y2,metal:.7}).done()},hull2(){let e=new p2;e.box(9,1.7,1.1,{c:6051408,b:.1});for(let t=0;t<7;t++)e.box(.18,2.1,1.7,{c:t%3?4867134:9067062,p:[-4+t*1.33,0,.1]});return e.cyl(.35,.35,8.2,{c:8160392,metal:.8,p:[0,.4,.75]}).cyl(.24,.24,7,{c:9066040,p:[.3,-.4,.72]}).box(.8,.5,.5,{c:x2,p:[3.4,0,.8]}).ball(.12,{c:0xffa050,glow:4,p:[4.4,.6,.6],n:10}).ball(.12,{c:0xffa050,glow:4,p:[-4.4,-.6,.6],n:10}).greeble(40,20,[-4.2,4.2,-.8,.8,.55],{c:v2,metal:.7}).done()},freighter(){let e=new p2().cap(1,7,{c:0xd8d2c4,r:h2,n:22}).box(1.6,1.5,1.2,{c:4156042,p:[2.6,0,.9]});for(let t=0;t<10;t++)e.box(.22,.12,.05,{c:0xffd890,glow:3,p:[-3+t*.52,.45,.93]}).box(.22,.12,.05,{c:0xffd890,glow:3,p:[-3+t*.52,-.45,.93]});for(let t=0;t<4;t++)e.cyl(.8,.8,1.2,{c:t%2?0xb8563a:5016194,p:[-2.6+t*1.4,1.5,0],mirror:!0});return e.cyl(.5,.75,.9,{c:v2,p:[-4.8,.5,0],mirror:!0}).cyl(.42,.42,.05,{c:9492735,glow:4,p:[-5.27,.5,0],mirror:!0}).greeble(40,22,[-3.6,1.8,-.5,.5,.92],{c:y2,metal:.8}).done()}};function n4(e){let t=l2(e*31+7),n=new p2,r=(e,r,i,a)=>{let o=new pu(e*.8,e,r,6,1);o.attributes.position;let s=new mu(e*.8,e*1.5,6,1);s.translate((t()-.5)*e*.5,r/2+e*.75,0),n.add(o,{p:i,r:a,c:0xffffff,rough:.5,metal:0}).add(s,{p:i,r:a,c:0xffffff,rough:.4,metal:0})};r(.55,1.5,[0,0,0],[0,0,0]);for(let e=0;e<4;e++){let n=e/4*m2*2+t();r(.2+t()*.16,.8+t()*.5,[Math.cos(n)*.45,-.35,Math.sin(n)*.45],[Math.sin(n)*.55,0,-Math.cos(n)*.55])}return n.done()}function r4(e,t=4){let n=new yf(1,e);n.deleteAttribute(`normal`),n.deleteAttribute(`uv`),n=Ty(n,1e-5);let r=l2(t),i=Array.from({length:34},()=>({d:u2(r()*2-1,r()*2-1,r()*2-1).normalize(),h:r()})),a=n.attributes.position,o=a.count,s=u2(),c=new Float32Array(o),l=new Float32Array(o),u=u2(.52,.42,.75).normalize();for(let e=0;e<o;e++){s.fromBufferAttribute(a,e).normalize();let t=u2(s.x+.13*c2(s.x*4,s.y*4,s.z*4,3),s.y+.13*c2(s.x*4+7,s.y*4,s.z*4,3),s.z+.13*c2(s.x*4,s.y*4+5,s.z*4,3)),n=9,r=9,o=0;i.forEach((e,i)=>{let a=t.distanceTo(e.d);a<n?(r=n,n=a,o=i):a<r&&(r=a)});let d=r-n,f=Math.max(0,t.dot(u))**3,p=Math.max(0,1-d/(.03+.12*f)),m=1+i[o].h*.13*f+.03*c2(s.x*5,s.y*5,s.z*5,5)+.018*(1-Math.abs(c2(s.x*9,s.y*9,s.z*9,3))*3);m-=p*(.05+.2*f),c[e]=p**1.5*(.12+f*1.2),l[e]=Math.max(.25,1-p*.75)*(.85+.6*c2(s.x*3+3,s.y*3,s.z*3,3)),s.multiplyScalar(m),a.setXYZ(e,s.x,s.y,s.z)}n.computeVertexNormals(),d2(n,0xffffff,[0,1,0,0]);let d=n.attributes.color,f=n.attributes.aMat;for(let e=0;e<o;e++)d.setXYZ(e,l[e],l[e],l[e]),f.setW(e,c[e]);return n}var i4=Math.PI,a4=789002,o4={otter:{a:9396028,b:0xe6cfa8,ear:`round`,muz:`wide`,scarf:0xe8701f,tail:1,patch:1},wren:{a:0xb98a5c,b:0xf3e3c6,ear:`round`,muz:`wide`,scarf:3054739,tail:1,bow:3054739,small:1},walrus:{a:0xa07c6c,b:0xc9a896,ear:``,muz:`big`,tusk:1,cap:3498383,stash:1},raccoon:{a:9277590,b:0xe8e6e0,ear:`tip`,muz:`point`,mask:1,scarf:0xb0262f,goggles:1},hedgehog:{a:7164224,b:0xe8cfa8,ear:`round`,muz:`point`,spikes:1,hat:3103295},bat:{a:5786232,b:0x9a87b8,ear:`big`,muz:`tiny`,wings:1,collar:0xe8e2f0},mole:{a:4934226,b:7104626,ear:``,muz:`point`,nose:0xf09aa0,hands:0xf0b0aa,hat:8004656,tiny:1},bear:{a:8014890,b:0xc99b66,ear:`round`,muz:`wide`,nightcap:0xd8b13a},ram:{a:0xf0ebe0,b:7035472,ear:`flop`,muz:`big`,horns:1,hard:0xe8a51e,wool:1},badger:{a:5921376,b:0xf0eee8,ear:`round`,muz:`point`,stripes:1,scarf:0xd89a20}},G={metal:0,rough:1},s4={metal:0,rough:.22},c4=e=>{let t=e.attributes.aMat;for(let e=0;e<t.count;e++)t.setW(e,1);return e},l4=class extends p2{hard(e){let t=this.g.length;e(this);for(let e=t;e<this.g.length;e++)c4(this.g[e]);return this}seam(e,t){return this.hard(n=>{let r=new Tu(e.map(e=>u2(...e)));for(let e=0;e<t;e++){let i=r.getPointAt((e+.2)/t),a=r.getPointAt((e+.75)/t),o=a.clone().sub(i),s=o.length(),c=new ma().setFromQuaternion(new li().setFromUnitVectors(u2(0,1,0),o.normalize()));n.cap(.012,s*.8,{c:2759700,...G,p:i.add(a).multiplyScalar(.5).toArray(),r:[c.x,c.y,c.z],n:5})}})}};function u4(e){let t=new l4;if(t.ball(.74,{c:e.a,...G,s:[1.06,.96,.94],n:36}),e.wool)for(let n=0;n<26;n++){let r=n*2.4,i=.15+n/26*.8,a=Math.sqrt(1-i*i);t.ball(.24,{c:e.a,...G,p:[Math.cos(r)*a*.7,i*.68,Math.sin(r)*a*.6-.12],n:12})}e.wool&&t.ball(.56,{c:e.b,...G,p:[0,-.1,.3],s:[.95,1.05,.95],n:28}),e.muz===`wide`&&t.ball(.25,{c:e.b,...G,p:[.15,-.2,.6],s:[1,.82,.8],n:20}).ball(.25,{c:e.b,...G,p:[-.15,-.2,.6],s:[1,.82,.8],n:20}).ball(.2,{c:e.b,...G,p:[0,-.38,.53],n:16}),e.muz===`big`&&t.ball(.33,{c:e.b,...G,p:[.21,-.2,.6],s:[1,.85,.85],n:22}).ball(.33,{c:e.b,...G,p:[-.21,-.2,.6],s:[1,.85,.85],n:22}),e.muz===`point`&&t.ball(.32,{c:e.b,...G,p:[0,-.16,.56],s:[.95,.75,1.25],n:22}),e.muz===`tiny`&&t.ball(.26,{c:e.b,...G,p:[0,-.18,.58],s:[1.1,.75,.7],n:20}),e.mask&&t.ball(.27,{c:2434604,...G,p:[.32,.09,.47],s:[1.25,.85,.62],r:[0,.45,.35],n:20}).ball(.27,{c:2434604,...G,p:[-.32,.09,.47],s:[1.25,.85,.62],r:[0,-.45,-.35],n:20}).ball(.2,{c:e.b,...G,p:[.27,.36,.5],s:[1.4,.5,.6],n:14}).ball(.2,{c:e.b,...G,p:[-.27,.36,.5],s:[1.4,.5,.6],n:14}),e.stripes&&t.ball(.62,{c:e.b,...G,p:[0,.1,.17],s:[.3,1,1],n:22}).ball(.5,{c:2302760,...G,p:[.3,.06,.22],s:[.42,1.05,1.02],n:20}).ball(.5,{c:2302760,...G,p:[-.3,.06,.22],s:[.42,1.05,1.02],n:20});for(let n of[-1,1]){e.ear===`round`&&t.ball(.2,{c:e.a,...G,p:[n*.55,.55,0],s:[1,1,.5],n:16}).ball(.12,{c:e.b,...G,p:[n*.55,.55,.08],s:[1,1,.4],n:12}),e.ear===`tip`&&t.add(new mu(.21,.42,14),{c:e.a,...G,p:[n*.47,.72,.02],r:[0,0,-n*.35],s:[1,1,.55]}).add(new mu(.12,.28,12),{c:e.b,...G,p:[n*.47,.7,.1],r:[0,0,-n*.35],s:[1,1,.4]}),e.ear===`big`&&t.add(new mu(.33,.85,16),{c:e.a,...G,p:[n*.5,.86,0],r:[0,0,-n*.32],s:[1,1,.42]}).add(new mu(.21,.6,14),{c:0xe6a8c4,...G,p:[n*.5,.82,.09],r:[0,0,-n*.32],s:[1,1,.3]}),e.ear===`flop`&&t.ball(.2,{c:e.b,...G,p:[n*.78,.12,.05],s:[1.5,.6,.55],r:[0,0,-n*.5],n:14}),e.horns&&t.hard(e=>{let t=[];for(let e=0;e<=12;e++){let r=e/12*4.9;t.push([n*(.62+.33*Math.sin(r)*(1-e/26)),.36+.33*Math.cos(r)*(1-e/26),-.05+e*.026])}e.tube(t,.115,{c:0xcf9a4a,...G,seg:30})}),e.tusk&&t.add(new mu(.075,.5,12),{c:0xf8f2e4,...G,p:[n*.16,-.58,.72],r:[i4+.12,0,0]});let r=e.mask||e.stripes?.31:.29,i=e.tiny?.12:.1,a=e.tiny?.062:.108;t.hard(t=>t.ball(a,{c:a4,...s4,p:[n*r,i,e.wool?.76:.655],s:[1,1,.6],n:20}).ball(a*.27,{c:0xffffff,glow:.8,...s4,p:[n*r-a*.3,i+a*.38,(e.wool?.76:.655)+a*.53],n:8})),e.stash?t.hard(e=>{for(let t=0;t<6;t++)e.tube([[n*.05,-.12,.92],[n*(.24+t*.03),-.12-t*.05,.96-t*.02],[n*(.44+t*.02),-.24-t*.075,.82]],.03,{c:0xe9dfd0,...G,seg:10})}):t.hard(e=>{for(let t=-1;t<=1;t++)e.tube([[n*.2,-.2+t*.035,.78],[n*.42,-.19+t*.07,.76],[n*.6,-.22+t*.12,.64]],.006,{c:2827040,...G,seg:8})}),t.ball(.085,{c:0xf2917f,...G,p:[n*.46,-.13,.53],s:[1,.75,.45],r:[0,n*.6,0],n:12})}let n=e.muz===`point`?.95:e.muz===`big`?.88:.8;if(t.hard(t=>{t.ball(.085,{c:e.nose||2759192,metal:0,rough:.5,p:[0,-.07,n],s:[1.3,.9,.8],n:16});let r=n-.02;t.tube([[-.17,-.18,r-.035],[-.1,-.275,r+.005],[0,-.205,r+.035],[.1,-.275,r+.005],[.17,-.18,r-.035]],.016,{c:2759192,...G,seg:16})}),t.seam([[0,.72,.06],[0,.6,.38],[0,.34,.62],[0,.1,.7]],9),e.patch&&t.hard(e=>e.box(.2,.18,.03,{c:5996456,...G,p:[-.42,.4,.49],r:[-.55,-.6,.2],b:.012})),e.cap&&t.ball(.77,{c:e.cap,...G,p:[0,.16,-.04],s:[1.06,.86,1],n:30}).ring(.75,.11,{c:0xe6e0d2,...G,p:[0,.32,0],r:[i4/2-.12,0,0],n:34}).ball(.17,{c:0xe6e0d2,...G,p:[0,.92,-.05],n:14}),e.hat&&t.hard(t=>t.cyl(.42,.46,.3,{c:e.hat,...G,p:[0,.78,0],r:[-.1,0,0],n:26}).cyl(.44,.44,.05,{c:0xe0b040,metal:.8,rough:.6,p:[0,.67,.01],r:[-.1,0,0],n:26}).box(.62,.04,.34,{c:1710622,metal:0,rough:.3,p:[0,.64,.44],r:[.25,0,0],b:.018}).ball(.07,{c:0xe0b040,metal:.8,rough:.4,p:[0,.8,.44],n:10})),e.hard&&t.hard(t=>t.ball(.6,{c:e.hard,metal:0,rough:.5,p:[0,.4,0],s:[1,.8,1.05],n:28}).ring(.6,.05,{c:e.hard,metal:0,rough:.5,p:[0,.46,0],r:[i4/2,0,0],n:30}).ball(.13,{c:0xfff0c0,glow:2.2,p:[0,.68,.56],n:14})),e.nightcap&&t.add(new mu(.56,1.1,22),{c:e.nightcap,...G,p:[.12,.92,-.06],r:[0,0,-.3]}).ring(.52,.1,{c:0xf0ead8,...G,p:[0,.48,0],r:[i4/2,.08,0],n:28}).ball(.15,{c:0xf0ead8,...G,p:[.32,1.44,-.06],n:14}),e.bow&&t.ball(.17,{c:e.bow,...G,p:[.5,.66,.24],s:[1.2,.75,.5],r:[0,0,.6],n:14}).ball(.17,{c:e.bow,...G,p:[.22,.8,.24],s:[1.2,.75,.5],r:[0,0,.1],n:14}).ball(.08,{c:0xffffff,...G,p:[.37,.73,.32],n:10}),e.goggles&&t.hard(e=>e.ring(.72,.045,{c:4861984,...G,p:[0,.45,0],r:[i4/2-.15,0,0],n:32}).ring(.16,.045,{c:0xc9a24a,metal:.9,rough:.5,p:[.2,.55,.6],r:[-.5,.25,0],n:20}).ring(.16,.045,{c:0xc9a24a,metal:.9,rough:.5,p:[-.2,.55,.6],r:[-.5,-.25,0],n:20}).ball(.14,{c:8833240,metal:.2,rough:.1,p:[.2,.55,.58],s:[1,1,.4],r:[-.5,.25,0],n:14}).ball(.14,{c:8833240,metal:.2,rough:.1,p:[-.2,.55,.58],s:[1,1,.4],r:[-.5,-.25,0],n:14})),e.spikes)for(let e=0;e<74;e++){let n=.12-e/74*1.05,r=e*2.399,i=Math.sqrt(Math.max(0,1-n*n)),a=u2(Math.cos(r)*i,Math.sin(r)*i,n);if(a.y<-.55)continue;let o=new ma().setFromQuaternion(new li().setFromUnitVectors(u2(0,1,0),u2(a.x,a.y,a.z-.35).normalize()));t.add(new mu(.1,.42,7),{c:e%3?4863272:0xa88660,...G,p:[a.x*.82,a.y*.78,a.z*.8],r:[o.x,o.y,o.z]})}return t.done()}function d4(e){let t=new l4;if(t.ball(.62,{c:e.a,...G,p:[0,-.62,0],s:[1,1.12,.88],n:30}).ball(.5,{c:e.wool?e.a:e.b,...G,p:[0,-.66,.2],s:[.88,1.08,.82],n:24}),e.wool)for(let n=0;n<30;n++){let r=n*2.4,i=1-2*(n+.5)/30,a=Math.sqrt(1-i*i);t.ball(.24,{c:e.a,...G,p:[Math.cos(r)*a*.5,-.62+i*.55,Math.sin(r)*a*.42],n:10})}for(let n of[-1,1])t.ball(.25,{c:e.a,...G,p:[n*.36,-1.22,.32],s:[.95,.85,1.35],n:18}).ball(.13,{c:e.b,...G,p:[n*.36,-1.2,.62],s:[1,1,.45],n:12});if(e.tail&&t.cap(.17,.8,{c:e.a,...G,p:[.42,-1.05,-.55],r:[.9,0,-.7]}),e.mask)for(let n=0;n<6;n++)t.ball(.23-n*.015,{c:n%2?2763569:e.a,...G,p:[.42+n*.13,-1.05+n*.13,-.5-n*.03],n:14});if(e.wings)for(let e of[-1,1])t.ext([[0,0],[.5,.45],[1.15,.5],[1.05,.05],[.85,-.12],[.68,-.4],[.45,-.3],[.25,-.55]],.05,{c:4602467,...G,p:[e*.35,-.35,-.22],s:[e,1,1],b:.03});return e.scarf&&t.ring(.46,.14,{c:e.scarf,...G,p:[0,-.1,.02],r:[i4/2,0,0],s:[1.05,1.05,1.1],n:30}).box(.24,.62,.1,{c:e.scarf,...G,p:[.26,-.46,.5],r:[-.12,0,.16],b:.045}).box(.25,.07,.11,{c:0xfff0d8,...G,p:[.31,-.7,.535],r:[-.12,0,.16],b:.03}),e.collar&&t.hard(t=>{for(let n=0;n<12;n++){let r=n/12*i4*2;t.ball(.13,{c:e.collar,...G,p:[Math.cos(r)*.45,-.12,Math.sin(r)*.4],s:[1,.5,1],n:10})}}),t.seam([[0,-.2,.55],[0,-.55,.64],[0,-.95,.58],[0,-1.2,.4]],9),t.done()}var f4=e=>new l4().cap(.15,.42,{c:e.a,...G,p:[0,-.26,0]}).ball(e.hands?.22:.17,{c:e.hands||e.a,...G,p:[0,-.55,.03],n:16}).done();function p4(e){let t=o4[e],n=new p2;n.g.push(u4(t),d4(t));for(let e of[-1,1]){let r=f4(t);r.applyMatrix4(new ia().makeRotationZ(e*1.15).setPosition(e*.5,-.3,.05)),n.g.push(r)}let r=n.done(),i=r.attributes.aMat;for(let e=0;e<i.count;e++)i.setW(e,0);return r}var m4,h4;function g4(){return m4||(m4=by({tex:`felt`,scale:1.5,bump:1.3,sheen:6969936}),h4=by({tex:`felt`,scale:1.5,bump:.8,sheen:6969936,shells:1,shell:.075})),{base:m4,fur:h4}}var _4={};function v4(e,t=14){let n=o4[e];g4();let r=_4[e]||(_4[e]={h:u4(n),b:d4(n),a:f4(n)}),i=e=>{let n=e.clone();n.setAttribute(`aSh`,new yl(Float32Array.from({length:t},(e,n)=>n/(t-1)),1)),n.setAttribute(`iFx`,new yl(new Float32Array(t*4),4));let r=new eu(n,h4,t),i=new ia;for(let e=0;e<t;e++)r.setMatrixAt(e,i);return r.castShadow=!1,r.receiveShadow=!0,r.frustumCulled=!1,r},a=new so,o=new so,s=i(r.b),c=[];o.add(i(r.h)),o.position.y=.46,a.add(s,o);for(let e of[-1,1]){let t=new so;t.add(i(r.a)),t.position.set(e*.54,-.24,.1),t.rotation.z=e*.5,a.add(t),c.push(t)}return n.small&&a.scale.setScalar(.82),(e===`bear`||e===`walrus`)&&a.scale.setScalar(1.12),a.userData={head:o,body:s,arms:c,kind:e,phase:Math.random()*9},a}function y4(e,t,n,r=0){let i=e.userData,a=i.s0||=e.scale.x;t+=i.phase;let o=Math.sin(t*1.7)*.018+n*.05;e.scale.set(a*(1-o*.6),a*(1+o),a*(1-o*.6)),i.head.rotation.z=Math.sin(t*.9)*.05+Math.sin(t*9)*n*.05,i.head.rotation.x=Math.sin(t*.7)*.04-n*.1,i.head.rotation.y=Math.sin(t*.43)*.14,i.head.position.y=.46+n*.05,i.arms[0].rotation.z=-.5-Math.sin(t*7)*n*.18,i.arms[1].rotation.z=.5+Math.sin(t*7+1)*n*.18+r*(1.9+Math.sin(t*9)*.35)}var b4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},x4=new eh(-1,1,1,-1,0,1),S4=new class extends pc{constructor(){super(),this.setAttribute(`position`,new Es([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Es([0,2,0,0,2,0],2))}},C4=class{constructor(e){this._mesh=new gl(S4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,x4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},K=(e,t=1)=>new U(e).multiplyScalar(t),w4=[{sun:[-.86,.22,.46],sunC:K(0xffeace,4.5),amb:K(7308968,.055),fog:K(0xffd9a0,.19),dens:.017,far:.62,farC:K(5529710,.05),env:[1778998,329483,0xffd9a0],sky:[263692,2765648,0x9a7350,.6],moon:[46,-30,-190,78],glow:K(0xffb070,1.3),hot:.5,exp:1.12,tint:K(0xfff4e6),vig:.55,star:1},{sun:[.72,.46,.42],sunC:K(0xffce8a,4.4),amb:K(4159688,.1),fog:K(6267135,.17),dens:.02,far:.6,farC:K(1854096,.09),env:[1585244,330264,0xffc880],sky:[198676,1392780,3842264,.9],moon:[-54,26,-210,74],glow:K(6338815,1.2),hot:.7,exp:1.12,tint:K(0xf2f7ff),vig:.55,star:1.2},{sun:[-.42,-.55,.62],sunC:K(0xffc9a0,2.7),amb:K(9067068,.12),fog:K(0xd08850,.17),dens:.026,far:.66,farC:K(6962210,.08),env:[4863270,1182729,0xffb070],sky:[657158,4860956,0x9a5a30,.8],moon:[40,34,-220,66],glow:K(0xff8a40,1.4),hot:.8,exp:1.18,tint:K(0xfff0e0),vig:.6,star:.5},{sun:[.5,-.5,.55],sunC:K(0xa8ffe2,2.6),amb:K(2793616,.15),fog:K(4179118,.22),dens:.034,far:.72,farC:K(1333332,.1),env:[1722952,331794,9502688],sky:[200722,0xf5450,2797722,1.1],moon:[-36,-34,-230,72],glow:K(6356944,1.1),hot:.8,exp:1.15,tint:K(0xf0fffa),vig:.65,star:.25},{sun:[-.6,.62,.42],sunC:K(0xffd8c8,2.5),amb:K(0xa02c14,.13),fog:K(0xff5a2a,.13),dens:.026,far:.62,farC:K(5903370,.06),env:[4856338,1312004,0xffb8a0],sky:[655874,5903370,0xd04a18,1],moon:[10,-8,-150,74],glow:K(0xff5018,2.4),hot:2.4,exp:1.12,tint:K(0xfff0ea),vig:.7,star:.15},{sun:[-.7,.5,.45],sunC:K(0xfff0d8,4.4),amb:K(6983872,.08),fog:K(0xffe0b8,.12),dens:.006,far:.25,farC:K(9482448,.1),env:[2768992,527380,0xffe8c8],sky:[330262,2642058,0xe0a868,.7],moon:[70,44,-260,48],glow:K(0xffa060,1),hot:.5,exp:1.15,tint:K(0xffffff),vig:.45,star:.7}],T4=new op({depthTest:!1,depthWrite:!1,uniforms:{c0:{value:new U},c1:{value:new U},c2:{value:new U},k:{value:1},seed:{value:0},star:{value:1},res:{value:new B(1,1)}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`precision highp float; varying vec2 vUv; uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform float k; uniform float seed; uniform float star; uniform vec2 res;
  float h(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z);} float n(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);} float fb(vec3 p){ float a=.5,s=0.; for(int i=0;i<7;i++){ s+=a*n(p); p=p*2.03+1.7; a*=.52;} return s; }
  void main(){ vec2 u=(vUv-.5)*vec2(res.x/res.y,1.)*3.2; vec3 p=vec3(u,seed); vec3 w=vec3(fb(p*1.1),fb(p*1.1+4.),fb(p*1.1+9.)); float d=fb(p*1.3+w*2.4), e=fb(p*2.3+w*1.5+7.); float lane=fb(vec3(u.x*.7+u.y*.5,u.y*1.6-u.x*.8,seed+3.)+w); vec3 c=c0; c+=c1*pow(d,2.6)*1.5*k; c+=c2*pow(max(0.,e-.36),2.)*3.2*smoothstep(.35,.7,d)*k; c*=mix(1.,.22,smoothstep(.45,.62,lane));
   for(int i=0;i<4;i++){ float s=90.*pow(1.7,float(i)); vec2 g=u*s; vec2 id=floor(g); float r=h(vec3(id,float(i)+seed)); if(r>.9935){ vec2 o=vec2(h(vec3(id,3.)),h(vec3(id,5.)))*.6+.2; float q=length(fract(g)-o)*res.y/3.2/s; float m=pow((r-.9935)/.0065,4.)*3.2+.10; vec3 tc=mix(vec3(1.,.8,.62),vec3(.68,.82,1.),h(vec3(id,8.))); c+=tc*m*star*exp(-q*q*1.4)*(1.-smoothstep(.4,.8,d)*.6); if(m>2.2) c+=tc*star*.10*m*exp(-q*.32); } }
   gl_FragColor=vec4(c,1.); }`}),E4=class{constructor(e,t){this.r=e,this.q=t,this.root=new so,this.rt=new ta(t.sky,Math.round(t.sky*.5625),{type:st,generateMipmaps:!0,minFilter:et,depthBuffer:!1}),this.sky=new gl(new Sf(2,2),new op({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},o:{value:new B},z:{value:.86},asp:{value:1.777}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 o; uniform float z; uniform float asp; void main(){ vec2 u=(vUv-.5)*z*vec2(1.,min(1.,1.7777/asp)) + .5 + o; gl_FragColor=vec4(texture2D(t,u).rgb,1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.root.add(this.sky),this.mats={ice:by({tex:`ice`,color:0xcfe6fb,scale:.09,sss:4890832,bump:1.2}),rock:by({tex:`rock`,scale:.07,bump:1.3}),hull:by({tex:`scrap`,scale:.12,bump:1.1}),crys:by({tex:`ice`,scale:.07,sss:3116287,rMul:.4,rAdd:.05,bump:.5,color:9421055}),core:by({tex:`rock`,scale:.05,crack:2.2,glow:0xff4a14,bump:1.4})},this.moonM=by({tex:`ice`,color:0xd4e4f6,scale:.028,bump:.8,hot:1,sss:2109504}),this.moon=new gl(r4(t.moon),this.moonM),this.root.add(this.moon),this.chunks=[];let n=f2(41,14,{rough:1.4}),r=l2(8);this.chunkM=new eu(n,by({tex:`ice`,scale:.035,bump:.9}),46),this.chunkM.frustumCulled=!1,n.setAttribute(`iFx`,new yl(new Float32Array(184),4));for(let e=0;e<46;e++)this.chunks.push({a:r()*.9-.45+.68,d:1.08+r()*.75,z:(r()-.3)*.7,s:.02+.13*r()**3,e:new ma(r()*6,r()*6,r()*6),w:(r()-.5)*.12});this.root.add(this.chunkM),this.debG=[1,2,3].map(e=>f2(50+e,4,{rough:1.2})),this.sets={},this.cur=-1,this.pm=new Cg(e),this.envs={},this.m4=new ia,this.qt=new li,this.v=new V,this.s3=new V,this.e3=new ma}layer(e,t,n,r){let i=l2(r.seed),a=e.clone(),o=new eu(a,t,n);a.setAttribute(`iFx`,new yl(Float32Array.from({length:n*4},(e,t)=>t%4==3?i():0),4)),o.frustumCulled=!1,o.receiveShadow=!!r.shadow;let s=[];for(let e=0;e<n;e++){let t=r.z0+(r.z1-r.z0)*i()**+(r.zp||1),n=r.s0+(r.s1-r.s0)*i()**+(r.sp||3);s.push({x:(i()-.5)*r.w,y:(i()-.5)*r.h,z:t-n*(r.sink??.6),s:n,e:new ma(r.flat?(i()-.5)*.7:i()*6.3,r.flat?(i()-.5)*.7:i()*6.3,i()*6.3),w:(i()-.5)*(r.spin??.5)/(1+n*.4)}),r.tint&&o.setColorAt(e,new U(r.tint[e%r.tint.length]))}return o.userData={it:s,w:r.w,h:r.h,spin:r.spin!==0},o}build(e){let t=new so,n=this.mats,r=this.debG,i=this.q.debris,a=(...e)=>t.add(this.layer(...e));return e===0&&(a(r[0],n.ice,210*i,{seed:1,w:150,h:100,z0:-9,z1:-70,s0:.12,s1:2.6,sp:4}),a(r[1],n.rock,150*i,{seed:2,w:150,h:100,z0:-10,z1:-80,s0:.1,s1:2.2,sp:4}),a(f2(61,20,{rough:1.6,cuts:14}),n.ice,9,{seed:3,w:260,h:180,z0:-52,z1:-110,s0:7,s1:19,sp:1.5,spin:.05})),e===1&&(a(r[0],n.crys,190*i,{seed:4,w:150,h:100,z0:-9,z1:-70,s0:.12,s1:1.8,sp:4}),a(n4(1),n.crys,34,{seed:5,w:210,h:150,z0:-26,z1:-80,s0:3,s1:13,sp:1.6,spin:.04,sink:1}),a(n4(2),n.crys,26,{seed:6,w:210,h:150,z0:-24,z1:-70,s0:2,s1:9,sp:1.6,spin:.05,sink:1}),a(f2(62,16,{}),n.rock,8,{seed:7,w:260,h:180,z0:-60,z1:-110,s0:8,s1:18,spin:.04})),e===2&&(a(r[2],n.hull,200*i,{seed:8,w:150,h:100,z0:-9,z1:-70,s0:.1,s1:1.1,sp:3}),a(t4.hull1(),n.hull,15,{seed:9,w:220,h:150,z0:-16,z1:-72,s0:2,s1:5.4,sp:1.4,flat:1,spin:.03}),a(t4.hull2(),n.hull,18,{seed:10,w:220,h:150,z0:-15,z1:-80,s0:2,s1:6.4,sp:1.4,flat:1,spin:.03}),a(e4.crate(),n.hull,34,{seed:11,w:150,h:100,z0:-10,z1:-40,s0:.5,s1:1.4,spin:.3}),a(r[0],n.rock,60*i,{seed:12,w:150,h:100,z0:-14,z1:-80,s0:.3,s1:4,sp:3})),e===3&&(a(r[1],n.ice,120*i,{seed:13,w:150,h:100,z0:-9,z1:-60,s0:.12,s1:2,sp:4}),a(t4.hull2(),n.hull,16,{seed:14,w:200,h:140,z0:-18,z1:-56,s0:2.4,s1:6,sp:1.2,flat:1,spin:0}),a(e4.bell(),n.hull,9,{seed:15,w:200,h:140,z0:-22,z1:-60,s0:1.3,s1:3.2,sp:1.2,flat:1,spin:.02}),a(e4.pipe(),n.hull,44,{seed:16,w:170,h:120,z0:-12,z1:-44,s0:1,s1:3.4,spin:.05})),e===4&&(a(r[2],n.core,210*i,{seed:17,w:150,h:100,z0:-9,z1:-60,s0:.12,s1:2.6,sp:4}),a(f2(63,22,{rough:2,cuts:16}),n.core,20,{seed:18,w:230,h:160,z0:-26,z1:-84,s0:5,s1:19,sp:1.4,spin:.05}),a(t4.hull2(),n.hull,7,{seed:19,w:220,h:150,z0:-24,z1:-60,s0:2.6,s1:5,flat:1,spin:.02})),e===5&&a(r[0],n.ice,90*i,{seed:20,w:170,h:120,z0:-30,z1:-90,s0:.1,s1:1.8,sp:4}),t}env(e){if(this.envs[e])return this.envs[e];let t=w4[e],n=new go,r=new V(...t.sun).normalize(),i=new op({side:1,uniforms:{a:{value:K(t.env[0])},b:{value:K(t.env[1])},c:{value:K(t.env[2])},d:{value:r},g:{value:t.glow}},vertexShader:`varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 p; uniform vec3 a; uniform vec3 b; uniform vec3 c; uniform vec3 d; uniform vec3 g; void main(){ vec3 q=normalize(p); vec3 o=mix(b,a,smoothstep(-.6,1.,q.z)); o+=a*.8*pow(max(0.,1.-abs(q.z)),4.); o+=c*pow(max(0.,dot(q,d)),14.)*2.2 + c*pow(max(0.,dot(q,d)),220.)*26.; o+=g*.10*pow(max(0.,-q.z),2.); o+=a*2.2*smoothstep(.965,.99,dot(q,normalize(vec3(.4,-.5,.8)))); gl_FragColor=vec4(o,1.); }`}),a=new gl(new Cf(10,32,24),i);n.add(a);let o=this.pm.fromScene(n,.015).texture;return i.dispose(),this.envs[e]=o}set(e,t,n,r,i=0){let a=w4[e];this.cur>=0&&this.sets[this.cur]&&(this.sets[this.cur].visible=!1),this.sets[e]||(this.sets[e]=this.build(e),this.root.add(this.sets[e])),this.sets[e].visible=!0,this.cur=e;let o=i%3==1?.42:1,s=i%3==2?1.9:1,c=T4.uniforms;c.c0.value=K(a.sky[0]),c.c1.value=K(a.sky[1],o),c.c2.value=K(a.sky[2],o),c.k.value=a.sky[3],c.seed.value=e*3.7+1.3+i*11,c.star.value=a.star,c.res.value.set(this.rt.width,this.rt.height),this.fsq||=new C4(T4),this.r.setRenderTarget(this.rt),this.fsq.render(this.r),this.r.setRenderTarget(null),t.environment=this.env(e),t.environmentIntensity=1.15*(o<1?.7:1),this.dir=new V(...a.sun).normalize(),n.color.copy(a.sunC).multiplyScalar(1),n.intensity=o,o<1&&n.color.lerp(new U(1.6,2.4,4),.7),this.moonM.userData.u.uGlow.value.copy(a.glow),this.moonM.userData.u.uHot.value=a.hot;let l=r.volM.uniforms;l.sun.value.copy(this.dir),l.sunC.value.copy(a.fog).multiplyScalar(o<1?.5:1),l.amb.value.copy(a.amb).multiplyScalar(.55),l.dens.value=a.dens*s,l.far.value=a.far,l.farC.value.copy(a.farC),_y.sunC.value.copy(n.color).multiplyScalar(.24*o);let u=r.finM.uniforms;u.toneMappingExposure.value=a.exp*(o<1?1.12:1),u.tint.value.copy(a.tint),u.vig.value=a.vig,this.L=a,this.moonPos=a.moon.slice()}update(e,t,n,r,i){let a=-40*Math.tanh(n/500),o=-26*Math.tanh(r/400),s=this.moonPos;this.moon.position.set(s[0]+a,s[1]+o,s[2]),this.moon.scale.setScalar(s[3]),this.moon.rotation.set(.2,-.25+t*.0018,.1),this.sky.material.uniforms.o.value.set(a*-.0011,o*-.0014),this.sky.material.uniforms.asp.value=i,this.chunks.forEach((e,n)=>{let r=e.a+this.moon.rotation.y*.2;this.v.set(this.moon.position.x+Math.cos(r)*e.d*s[3],this.moon.position.y+Math.sin(r)*e.d*s[3]*.85,s[2]+(e.z+.55)*s[3]),this.e3.set(e.e.x+t*e.w,e.e.y+t*e.w*.7,e.e.z),this.chunkM.setMatrixAt(n,this.m4.compose(this.v,this.qt.setFromEuler(this.e3),this.s3.setScalar(e.s*s[3])))}),this.chunkM.instanceMatrix.needsUpdate=!0;for(let e of this.sets[this.cur].children){let i=e.userData,a=i.w,o=i.h;for(let s=0;s<i.it.length;s++){let c=i.it[s],l=c.x-n,u=c.y-r;l-=a*Math.round(l/a),u-=o*Math.round(u/o),this.v.set(l,u,c.z),this.e3.set(c.e.x+t*c.w,c.e.y+t*c.w*.6,c.e.z+t*c.w*.3),e.setMatrixAt(s,this.m4.compose(this.v,this.qt.setFromEuler(this.e3),this.s3.setScalar(c.s)))}e.instanceMatrix.needsUpdate=!0}}},q={blade:0,bead:1,needle:2,ring:3,glow:4,spark:5,smoke:6,fire:7,line:8,beam:9,bolt:10,arc:11,dot:12,mine:13,bar:14,burn:15,shield:16,chain:17,prism:18,flare:19},e3=`precision highp float; varying vec2 vP; varying vec4 vC; varying vec4 vD; varying vec2 vS; uniform float time;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); } float fb(vec2 p){ return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08; }
void main(){ int ty = int(vD.x+.5); float s = vD.y, l = vD.z; vec2 p = vP; float r = length(p); vec3 c = vC.rgb; float a = vC.a; vec4 o = vec4(0.);
 if (ty==0){ float w = abs(p.y), x = p.x; float body = smoothstep(1.,.1,w/max(.05,(1.-abs(x))*.9)); float core = smoothstep(.34,.0,w/max(.05,1.-abs(x))); o.rgb = c*body*1.6 + vec3(1.)*core*2.2; o.a = body*.35; }
 else if (ty==1){ float rim = smoothstep(1.,.86,r); float ember = smoothstep(.80,.62,r); float core = smoothstep(.40,.24,r); o.rgb = c*ember*1.7*(.85+.15*sin(time*18.+s*9.)) + vec3(1.,.93,.8)*core*1.7; o.a = rim*.95; }
 else if (ty==2){ vec2 q = vec2(p.x, p.y); float w = abs(q.y)/max(.04,(1.-pow(abs(q.x),3.))); float rim = smoothstep(1.,.8,w), em = smoothstep(.72,.45,w), core = smoothstep(.36,.12,w); o.rgb = c*em*2.2 + vec3(1.,.95,.85)*core*2.6; o.a = rim*.92; }
 else if (ty==3){ float d = abs(r-.86); float tw = min(.12*(1.-l*.6), max(.02, 1.1/vS.x)); float k = smoothstep(tw,0.,d); o.rgb = c*k*a*1.8; o.a = k*a*.15; }
 else if (ty==4){ float k = pow(max(0.,1.-r),2.4); o.rgb = c*k*a; }
 else if (ty==5){ float k = smoothstep(1.,0.,abs(p.y))*smoothstep(1.,.2,abs(p.x))*(.4+.6*smoothstep(-1.,1.,p.x)); o.rgb = c*k*a*2.4; }
 else if (ty==6){ float m = fb(p*1.7+s*13.); float k = smoothstep(.95,.1,r + (m-.5)*1.3 + l*.35); vec2 g = vec2(fb(p*1.7+s*13.+vec2(.25,0.))-m, fb(p*1.7+s*13.+vec2(0.,.25))-m); float li = clamp(.5 - dot(normalize(vec3(g*3.+p*.55,.6)), vec3(.72,-.42,-.35)), .12, 1.3); o.a = k*a; o.rgb = c*li*o.a; }
 else if (ty==7){ float m = fb(p*2.1+s*17.-vec2(0.,l*.8)); float k = smoothstep(1.,.1,r+(m-.5)*1.5+l*.55); float heat = clamp(k*1.5-l*1.25,0.,1.); vec3 f = mix(vec3(.9,.12,.02), vec3(1.,.62,.18), smoothstep(.1,.55,heat)); f = mix(f, vec3(1.,.95,.82), smoothstep(.55,1.,heat)); o.rgb = f*heat*1.05*c*a; o.a = k*a*(1.-heat*.5)*.55*(1.-l); o.rgb += vec3(.06,.05,.05)*o.a; }
 else if (ty==8){ float x = p.x*.5+.5; float dash = step(.42, fract(x*vS.x*.55 - time*3.2)); float k = smoothstep(1.,.2,abs(p.y)); o.rgb = c*k*(.35+.9*dash)*a*(1.-x*.6); }
 else if (ty==9){ float w = abs(p.y); float k = smoothstep(1.,.55,w), em = smoothstep(.62,.35,w), core = smoothstep(.3,.08,w); float fl = .85+.15*sin(time*60.+p.x*40.); float e = smoothstep(-1.,-.985,p.x); o.rgb = (c*em*2.4 + vec3(1.,.96,.9)*core*3.)*fl*e*a; o.a = k*.8*e*a; }
 else if (ty==10){ float x = p.x*vS.x*.5; float y = p.y*vS.y*.5; float j = (n(vec2(x*1.3+floor(time*24.)*7.1,s))-.5)*.9 + (n(vec2(x*4.+floor(time*24.)*3.7,s+3.))-.5)*.4; j *= smoothstep(1.,.8,abs(p.x)); float k = .07/max(.02,abs(y-j)); float base = smoothstep(.09,.03,abs(y)); o.rgb = mix(vec3(.10,.10,.11)*base, c*k*k*1.3 + vec3(1.)*smoothstep(.07,.02,abs(y-j))*2., l); o.a = max(base*.9, l*smoothstep(.16,.05,abs(y-j))*.8); }
 else if (ty==11){ float an = atan(p.x,p.y)/6.28318+.5; float tw = clamp(.22/vS.x, .006, .06); float k = smoothstep(tw,tw*.3,abs(r-.9)); float on = step(1.-an, l); o.rgb = c*k*a*mix(.12,1.5,on); }
 else if (ty==12){ float k = smoothstep(1.,.7,r), e = smoothstep(.62,.4,r); o.rgb = c*e*2.4*a; o.a = k*a; }
 else if (ty==13){ float an = atan(p.y,p.x); float sp = .72+.2*cos(an*8.+time*2.); float rim = smoothstep(sp+.12,sp,r); float b = smoothstep(.5,.42,r); float bl = l>0. ? step(.5,fract(time*9.)) : .35+.3*sin(time*4.+s*6.); o.rgb = vec3(.10,.09,.10)*rim*(1.-b) + c*smoothstep(.12,.0,abs(r-.55))*1.2 + mix(c*.5, vec3(1.,.9,.7)*3., bl)*smoothstep(.34,.2,r); o.a = rim; }
 else if (ty==14){ float w = max(abs(p.x)-.8,0.)*4.+abs(p.y); float rim = smoothstep(1.,.85,w), em = smoothstep(.75,.5,w), core = smoothstep(.4,.2,w); o.rgb = c*em*1.9+vec3(1.,.95,.85)*core*2.; o.a = rim*.92; }
 else if (ty==15){ float m = fb(p*2.2+vec2(s*9.,-time*1.3)); float k = smoothstep(1.,.35,r+(m-.45)*1.1); float hot = smoothstep(.55,.1,r+(m-.5)*.9); o.rgb = (c*k*1.3 + vec3(1.,.9,.7)*hot*1.7)*a; o.a = k*.75*a; }
 else if (ty==16){ float an = atan(p.y,p.x); float k = smoothstep(.10,.0,abs(r-.88))*smoothstep(1.1,.95,abs(an)); float hx = step(.82, fract(an*7.))+step(.9,fract(r*14.)); float f = smoothstep(.55,.9,r)*smoothstep(1.,.9,r)*smoothstep(1.1,.95,abs(an)); o.rgb = c*(k*1.6 + f*(.18+.25*hx)); o.a = f*.12; }
 else if (ty==17){ float x = p.x*vS.x*1.1; float lk = abs(fract(x)-.5)*2.; float k = smoothstep(1.,.75,abs(p.y)*(1.2+.6*lk)); float hole = smoothstep(.25,.4,abs(p.y))+step(.7,lk); o.a = k*clamp(hole,0.,1.); o.rgb = vec3(.30,.31,.33)*(0.55+.6*(1.-abs(p.y+.3)))*o.a; }
 else if (ty==18){ float an = atan(p.y,p.x); float k = smoothstep(1.,.0,r); o.rgb = (.5+.5*cos(an*2.+vec3(0.,2.1,4.2)+time))*k*a*c; }
 else { float k = pow(max(0.,1.-abs(p.y)*6.),3.)*pow(max(0.,1.-abs(p.x)),2.) + pow(max(0.,1.-r),6.)*2.; o.rgb = c*k*a; }
 gl_FragColor = o; }`,t3=class{constructor(e,t){this.cap=e,this.n=0;let n=new ih;n.setAttribute(`position`,new Cs(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(e*4),this.B=new Float32Array(e*4),this.C=new Float32Array(e*4),this.at=[[`iA`,this.A],[`iB`,this.B],[`iC`,this.C]].map(([e,t])=>{let r=new yl(t,4);return r.setUsage(yr),n.setAttribute(e,r),r}),this.m=new op({transparent:!0,depthWrite:!1,depthTest:t!==`over`,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{time:{value:0}},vertexShader:`attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; varying vec2 vP; varying vec4 vC; varying vec4 vD; varying vec2 vS; void main(){ vP = position.xy; vC = iC; vec2 sz = iB.xy; vS = sz; float a = iA.w, c = cos(a), s = sin(a); vec2 q = position.xy*sz*.5; q = vec2(c*q.x - s*q.y, s*q.x + c*q.y); vD = vec4(floor(iB.z), fract(iB.z)*1.0001, iB.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + vec3(q, 0.), 1.); }`,fragmentShader:e3}),this.mesh=new gl(n,this.m),this.mesh.frustumCulled=!1,this.g=n}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c,l,u=1,d=0,f=0){if(this.n>=this.cap)return;let p=this.n++*4,m=this.A,h=this.B,g=this.C;m[p]=t,m[p+1]=n,m[p+2]=r,m[p+3]=i,h[p]=a,h[p+1]=o,h[p+2]=e+Math.min(.98,Math.max(0,d)),h[p+3]=f,g[p]=s,g[p+1]=c,g[p+2]=l,g[p+3]=u}end(e){this.m.uniforms.time.value=e%1e3,this.g.instanceCount=this.n;for(let e of this.at)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0;this.mesh.visible=this.n>0}},n3=18,r3=class{constructor(e){this.cap=e,this.d=new Float32Array(e*n3),this.n=0}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p=1,m=0,h=0){let g;g=this.n<this.cap?this.n++:Math.random()*this.cap|0;let _=this.d,v=g*n3;_[v]=t,_[v+1]=n,_[v+2]=r,_[v+3]=i,_[v+4]=a,_[v+5]=o,_[v+6]=s,_[v+7]=s,_[v+8]=e,_[v+9]=c,_[v+10]=l,_[v+11]=u,_[v+12]=d,_[v+13]=f,_[v+14]=p,_[v+15]=m,_[v+16]=h,_[v+17]=Math.random()*.97}step(e,t,n,r,i){let a=this.d;for(let o=this.n-1;o>=0;o--){let s=o*n3;if(a[s+6]-=e,a[s+6]<=0){let e=--this.n*n3;e!==s&&a.copyWithin(s,e,e+n3);continue}let c=a[s+8],l=c===6?1.4:c===7?2.6:c===5?1.1:0;if(l){let t=Math.exp(-l*e);a[s+3]*=t,a[s+4]*=t,a[s+5]*=t}a[s]+=a[s+3]*e-t,a[s+1]+=a[s+4]*e-n,a[s+2]+=a[s+5]*e,a[s+15]+=a[s+16]*e;let u=1-a[s+6]/a[s+7],d=a[s+9]+a[s+10]*(1-(1-u)**2.2),f=a[s+14],p=d,m=d,h=a[s+15];if(c===5){let e=Math.hypot(a[s+3],a[s+4]);h=Math.atan2(a[s+4],a[s+3]),p=d*(1+e*.16),m=d*.28,f*=1-u*u}else f*=c===6?Math.min(1,u*7)*(1-u):c===7?Math.min(1,u*14):1-u;(c===6||c===7?r:i).add(c,a[s],a[s+1],a[s+2],h,p,m,a[s+11],a[s+12],a[s+13],f,a[s+17],u)}}},i3={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},a3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},o3=class e extends b4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ta(i,a,{type:st,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ta(i,a,{type:st,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ta(i,a,{type:st,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=a3;this.highPassUniforms=rp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new op({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rp.clone(i3.uniforms),this.blendMaterial=new op({uniforms:this.copyUniforms,vertexShader:i3.vertexShader,fragmentShader:i3.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new Tc,this._fsQuad=new C4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new op({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new op({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};o3.BlurDirectionX=new B(1,0),o3.BlurDirectionY=new B(0,1);var s3={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new B(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},c3={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new B(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) textureLod( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * textureLod( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return textureLod( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = textureLod( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = textureLod( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},l3={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new B(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return textureLod( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = textureLod( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = textureLod( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},u3=class extends b4{constructor(){super(),this._edgesRT=new ta(1,1,{depthBuffer:!1,type:st}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new ta(1,1,{depthBuffer:!1,type:st}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ti,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=Te,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ti,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=Ce,this._searchTexture.minFilter=Ce,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=rp.clone(s3.uniforms),this._materialEdges=new op({defines:Object.assign({},s3.defines),uniforms:this._uniformsEdges,vertexShader:s3.vertexShader,fragmentShader:s3.fragmentShader}),this._uniformsWeights=rp.clone(c3.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new op({defines:Object.assign({},c3.defines),uniforms:this._uniformsWeights,vertexShader:c3.vertexShader,fragmentShader:c3.fragmentShader}),this._uniformsBlend=rp.clone(l3.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new op({uniforms:this._uniformsBlend,vertexShader:l3.vertexShader,fragmentShader:l3.fragmentShader}),this._fsQuad=new C4(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear()),this._fsQuad.render(e)}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},d3=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }`,f3=class{constructor(e){this.r=e,this.noise=function(){let e=new Uint8Array(65536),t=(e,t,n,r)=>{let i=e=>e/32*r,a=0;for(let[o,s]of[[0,1-e/32],[-r,e/32]])for(let[c,l]of[[0,1-t/32],[-r,t/32]])for(let[u,d]of[[0,1-n/32],[-r,n/32]])a+=c2(i(e)+o+20,i(t)+c+20,i(n)+u+20,3)*s*l*d;return a};for(let n=0;n<32;n++)for(let r=0;r<32;r++)for(let i=0;i<32;i++){let a=(n*32*32+r*32+i)*2;e[a]=Math.max(0,Math.min(255,128+t(i,r,n,4)*330)),e[a+1]=Math.max(0,Math.min(255,128+t(i,r,n,9)*330))}let n=new ra(e,32,32,32);return n.format=yt,n.minFilter=n.magFilter=Te,n.wrapS=n.wrapT=n.wrapR=be,n.unpackAlignment=1,n.needsUpdate=!0,n}();let t={type:st,depthBuffer:!1};this.scene=null,this.vol=new ta(4,4,t),this.comp=new ta(4,4,{...t}),this.ldr=new ta(4,4,{type:tt,depthBuffer:!1}),this.bloom=new o3(new B(64,64),.3,.55,1),this.smaa=new u3,this.smaa.renderToScreen=!0,this.gas=Array.from({length:12},()=>new Ei),this.msaa=0,this.edges=1,this.volOn=1,this.volM=new op({depthTest:!1,depthWrite:!1,vertexShader:d3,uniforms:{tD:{value:null},tS:{value:null},tN:{value:this.noise},iPV:{value:new ia},cam:{value:new V},sm:{value:new ia},sun:{value:new V(0,0,1)},sunC:{value:new U},amb:{value:new U},dens:{value:.01},off:{value:new B},time:{value:0},fr:{value:0},gas:{value:this.gas},gasC:{value:new U(.2,.9,.7)},flash:{value:new Ei},flashC:{value:new U},lo:{value:-46},hi:{value:5},far:{value:0},farC:{value:new U},shOn:{value:1}},fragmentShader:`precision highp float; precision highp sampler3D; precision highp sampler2DShadow; varying vec2 vUv; uniform sampler2D tD; uniform sampler2DShadow tS; uniform sampler3D tN; uniform mat4 iPV; uniform mat4 sm; uniform vec3 cam; uniform vec3 sun; uniform vec3 sunC; uniform vec3 amb; uniform float dens; uniform vec2 off; uniform float time; uniform float fr; uniform vec4 gas[12]; uniform vec3 gasC; uniform vec4 flash; uniform vec3 flashC; uniform float lo; uniform float hi; uniform float far; uniform vec3 farC; uniform float shOn;
      void main(){ float d = texture2D(tD, vUv).r; vec4 w = iPV * vec4(vUv*2.-1., d*2.-1., 1.); vec3 P = w.xyz/w.w; vec3 rd = P - cam; float L = length(rd); rd /= L;
        float t0 = max(0., (hi - cam.z)/rd.z), t1 = min(L, (lo - cam.z)/rd.z); float T = 1.; vec3 C = vec3(0.); const int N = 18; float st = max(0., t1 - t0)/float(N);
        float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))) + fr*.618); float mu = dot(rd, sun); float ph = .35 + .9*pow(max(0., .5+.5*mu), 5.);
        if (st > 0.) for (int i=0;i<N;i++){ vec3 p = cam + rd*(t0 + (float(i)+j)*st); vec3 q = vec3(p.xy + off, p.z);
          vec2 n = texture(tN, q*.021 + vec3(time*.006, time*.004, 0.)).rg; float n2 = texture(tN, q*.075 - vec3(0., time*.012, time*.01)).r; float f = smoothstep(.42,.86, n.r*.62 + n2*.38); float below = smoothstep(2., -14., p.z); float D = dens*(.12 + 2.6*f*f)*below; vec3 em = vec3(0.); float g = 0.;
          for (int k=0;k<12;k++){ vec4 G = gas[k]; if (G.w <= 0.) continue; vec3 e = p - vec3(G.xy, -1.2); float R = G.w; float s = 1. - dot(e,e)/(R*R); if (s > 0.) { float nn = texture(tN, q*.11 + vec3(time*.03, 0., time*.02) + float(k)*.17).g; float a = smoothstep(.0,.75, s + (nn-.5)*1.5); g += a*.42; em += gasC*a*.05*(1. + max(0., G.z)*3.) + vec3(1.,.45,.12)*max(0., G.z)*a*.10; } }
          float sh = 1.; if (shOn > .5) { vec4 sc = sm*vec4(p,1.); sc.xyz /= sc.w; if (sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.) sh = texture(tS, vec3(sc.xy, sc.z - .002)); }
          vec3 fl = flashC*flash.w/(1. + dot(p-flash.xyz, p-flash.xyz)*.05); vec3 S = (sunC*sh*ph*1.5 + amb + fl); float ext = (D + g)*st; float a = 1. - exp(-ext); C += T*a*mix(S, gasC*(S*.9+.12), g/(D+g+1e-4)) + T*em*st*.55; T *= 1. - a; }
        { float a = P.z < -400. ? far*.35 : far*smoothstep(-3.5, -26., P.z); C += T*a*farC; T *= 1. - a; }
        gl_FragColor = vec4(C, T); }`}),this.mixM=new op({depthTest:!1,depthWrite:!1,vertexShader:d3,uniforms:{tA:{value:null},tV:{value:null},px:{value:new B}},fragmentShader:`varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tV; uniform vec2 px; void main(){ vec4 v = vec4(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) v += texture2D(tV, vUv + vec2(x,y)*px); v /= 9.; gl_FragColor = vec4(texture2D(tA, vUv).rgb*v.a + v.rgb, 1.); }`}),this.finM=new op({depthTest:!1,depthWrite:!1,vertexShader:d3,uniforms:{tA:{value:null},toneMappingExposure:{value:1},time:{value:0},vig:{value:.5},sat:{value:1.12},con:{value:1.08},tint:{value:new U(1,1,1)},ca:{value:0},fade:{value:1},warm:{value:0},bright:{value:1},wave:{value:new Ei(0,0,0,0)},asp:{value:1.7},dark:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tA; uniform float time; uniform float vig; uniform float sat; uniform float con; uniform vec3 tint; uniform float ca; uniform float fade; uniform float bright; uniform vec4 wave; uniform float asp; uniform float dark;
      #define saturate(a) clamp(a,0.,1.)
      #include <tonemapping_pars_fragment>
      void main(){ vec2 u = vUv, c = u - .5; if (wave.w > 0.) { vec2 e = (u - wave.xy)*vec2(asp,1.); float r = length(e), k = exp(-pow((r - wave.z)*16., 2.))*wave.w; u -= e/max(r,1e-3)*k*.022/vec2(asp,1.); }
        vec2 o = c*dot(c,c)*ca; vec3 col = vec3(texture2D(tA,u-o).r, texture2D(tA,u).g, texture2D(tA,u+o).b)*tint; float v = 1. - vig*smoothstep(.25,.95, length(c*vec2(1.,.85))*1.25); col *= v*bright*(1.-dark*smoothstep(.06,.4,length(c*vec2(asp,1.))));
        col = AgXToneMapping(col); float l = dot(col, vec3(.2126,.7152,.0722)); col = mix(vec3(l), col, sat); col = mix(vec3(.18), col, con); col = max(col, 0.); col = mix(12.92*col, 1.055*pow(col, vec3(1./2.4)) - .055, step(.0031308, col));
        float g = fract(sin(dot(gl_FragCoord.xy + fract(time)*61., vec2(12.9898,78.233)))*43758.5453) - .5; col += g*.018*(1.-l); gl_FragColor = vec4(col*fade, 1.); }`}),this.q=new C4(this.volM)}size(e,t){if(this.w===e&&this.h===t&&this.scene&&this.ms===this.msaa)return;this.w=e,this.h=t,this.ms=this.msaa,this.scene&&(this.scene.depthTexture.dispose(),this.scene.dispose());let n=new cu(e,t,at);this.scene=new ta(e,t,{type:st,samples:this.msaa,depthTexture:n});let r=this.volOn>1?.5:this.volOn<1?.22:.34;this.vol.setSize(Math.ceil(e*r),Math.ceil(t*r)),this.comp.setSize(e,t),this.ldr.setSize(e,t),this.bloom.setSize(e,t),this.smaa.setSize(e,t),this.mixM.uniforms.px.value.set(1/(e*r),1/(t*r)),this.finM.uniforms.asp.value=e/t}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.q.render(this.r)}render(e,t,n,r,i,a){let o=this.r;o.setRenderTarget(this.scene),o.clear(),o.render(e,t);let s=this.scene.texture;if(this.volOn){let e=this.volM.uniforms;e.tD.value=this.scene.depthTexture,e.iPV.value.copy(t.matrixWorld).multiply(t.projectionMatrixInverse),e.cam.value.copy(t.position),e.time.value=i,e.fr.value=a%32;let n=r.shadow.map;n&&n.depthTexture&&n.depthTexture.compareFunction?(e.tS.value=n.depthTexture,e.sm.value.copy(r.shadow.matrix),e.shOn.value=1):e.shOn.value=0,this.pass(this.volM,this.vol)}let c=this.mixM.uniforms;c.tA.value=s,c.tV.value=this.volOn?this.vol.texture:this.white||=(()=>{let e=new vl(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e})(),this.pass(this.mixM,this.comp),n&&(o.setRenderTarget(this.comp),o.autoClear=!1,o.render(n,t)),this.bloom.render(o,null,this.comp,0,!1),this.finM.uniforms.tA.value=this.comp.texture,this.finM.uniforms.time.value=i,this.edges?(this.pass(this.finM,this.ldr),this.smaa.render(o,null,this.ldr)):this.pass(this.finM,null),o.setRenderTarget(null)}},p3=38,m3=Math.PI*2,J=(e,t)=>e+(t-e)*Math.random(),h3=[.62,.92,1],g3=[1,.3,.08],_3=[.42,.9,1],v3=[1,.74,.28],y3={mercy:{},kettle:{a:3108751,b:0xe9e2d0},moss:{a:6060602,b:0xe8dfc4},plumcake:{a:8011640,b:0xf0dde4},bee:{a:0xe6b422,b:2894374,c:3814960},frost:{a:0x9fc4d8,b:0xf6fafc},brick:{a:0x9c3326,b:0xd8cbb8},midnight:{a:2106938,b:4872312,c:1316380},custard:{a:0xf2d78c,b:0xfff6df}},b3=class{constructor(e,t,n,r,i=!0){let a=e.clone();this.fx=new Float32Array(n*4),this.fa=new yl(this.fx,4),this.fa.setUsage(yr),a.setAttribute(`iFx`,this.fa),this.m=new eu(a,t,n),this.m.instanceMatrix.setUsage(yr),this.m.setColorAt(0,new U(1,1,1)),this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=i,this.cap=n,this.n=0,r.add(this.m)}begin(){this.n=0}push(e,t,n,r=0,i=0,a=0,o=0,s=null){if(this.n>=this.cap)return;let c=this.n++;x3.compose(e,t,typeof n==`number`?S3.setScalar(n):n),this.m.setMatrixAt(c,x3),this.fx[c*4]=Math.max(0,r),this.fx[c*4+1]=i,this.fx[c*4+2]=a,this.fx[c*4+3]=o,this.m.setColorAt(c,s||C3)}end(){this.m.count=this.n,this.m.visible=this.n>0,this.n&&(this.m.instanceMatrix.needsUpdate=!0,this.fa.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},x3=new ia,S3=new V,C3=new U(1,1,1),w3=new V,T3=new li,E3=new li,e6=new V,t6=new V(0,0,1),n6={ice:new U(1,1,1),slab:new U(1,.86,.68),geode:new U(1.5,1.25,1.7),iron:new U(.85,.88,.95),magnet:new U(.8,1.1,2.2),crystal:new U(.72,.9,1.15),ember:new U(1.15,1,.95),wreck:new U(1.15,1.05,.95)},r6=class{constructor(e){let t=this.r=new gy({canvas:e,antialias:!1,powerPreference:`high-performance`,alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=0,t.info.autoReset=!1,this.canvas=e,this.scene=new go,this.over=new go,this.cam=new wm(p3,1.78,.5,700),this.cx=this.cy=0,this.ux=this.uy=0,this.h=28,this.shake=0,this.sx=this.sy=0,this.scale=1,this.auto=1,this.avg=16,this.calm=0,this.frame=0,this.opt={quality:`high`,shake:1,flash:1,hitDot:1,edges:1},this.mode=`menu`,this.t=0,this.wave=null,this.flash=0,this.dark=0,this.lightT=[],this.talk=0,this.pk=null}async load(e,t){await yy(e,t);let n=e?{moon:48,sky:1920,debris:.6}:{moon:80,sky:2560,debris:1};this.post=new f3(this.r),this.bd=new E4(this.r,n),this.scene.add(this.bd.root),t(`moon`);let r=this.light=new nh(0xffffff,1);r.castShadow=!0,r.shadow.mapSize.set(e?1024:2048,e?1024:2048);let i=r.shadow.camera;i.left=-46,i.right=46,i.top=34,i.bottom=-34,i.near=1,i.far=150,r.shadow.bias=-6e-4,r.shadow.normalBias=.06,this.scene.add(r,r.target),this.pts=[0,1,2].map(()=>{let e=new Em(0xffa060,0,34,1.7);return this.scene.add(e),{l:e,k:0,d:5}});let a=this.mat={ice:by({tex:`ice`,color:0xdcedff,scale:.19,sss:5813480,bump:1.25,glow:8380671}),rock:by({tex:`rock`,scale:.2,bump:1.3,glow:0xc080ff}),scrap:by({tex:`scrap`,scale:.22,bump:1.2}),crys:by({tex:`ice`,scale:.14,sss:3838207,rMul:.32,rAdd:.04,bump:.45,glow:6340863}),core:by({tex:`rock`,scale:.15,crack:3,glow:0xff5018,bump:1.4}),hull:by({tex:`hull`,scale:.42,bump:1}),big:by({tex:`hull`,scale:.2,bump:1.2}),plush:g4().base,heart:by({tex:`rock`,scale:.11,crack:6,glow:0xff4210,bump:1.6})},o=this.scene;this.all=[];let s=(e,t,n,r)=>{let i=new b3(e,t,n,o,r);return this.all.push(i),i};this.hiW=[1,2,3,4,5].map(t=>f2(t,e?14:24)),this.hiH=[6,7,8].map(t=>f2(t,e?14:24,{half:1})),this.loW=[11,12,13].map(e=>f2(e,8)),this.loH=[16,17].map(e=>f2(e,9,{half:1})),t(`rocks`),this.rk={};for(let e of[`ice`,`rock`,`scrap`,`crys`,`core`])this.rk[e]={hiW:this.hiW.map(t=>s(t,a[e],16)),hiH:this.hiH.map(t=>s(t,a[e],14)),loW:this.loW.map(t=>s(t,a[e],60)),loH:this.loH.map(t=>s(t,a[e],40))};this.kmap={ice:`ice`,slab:`ice`,geode:`rock`,iron:`scrap`,magnet:`rock`,crystal:`crys`,ember:`core`,wreck:`scrap`},this.fo={};for(let e in E2)this.fo[e]=s(E2[e](),e===`stone`?a.core:a.hull,e===`gnat`?24:e===`stone`?2:10);t(`ships`),this.bo={};for(let e in e4)this.bo[e]=s(e4[e](),a.big,{tollSeg:22,crate:14,pipe:22,valve:9}[e]||7);this.bo.petal=[1,2].map(e=>s(n4(e),a.crys,12)),this.bo.heart=s(f2(91,26,{rough:2}),a.heart,4),this.bo.plate=s(f2(92,14,{rough:1.5,cuts:7}),a.core,12),this.prism=s(n4(5),a.crys,14),this.walls=[s(t4.hull1(),a.scrap,9),s(t4.hull2(),a.scrap,9)],this.pickI=s(t4.pick(),a.hull,14),this.frt=s(t4.freighter(),a.big,9),this.krell=this.fo.magpie,t(`bosses`),this.ships=[s(T2({}),a.hull,1),s(T2(y3.kettle),a.hull,1)],this.crew={};for(let e of[`otter`,`wren`,`mole`,`badger`,`bear`,`bat`,`hedgehog`,`ram`,`raccoon`])this.crew[e]=s(p4(e),a.plush,5);t(`plush`),this.chip=[s(f2(31,3),a.ice,90),s(new o6().g,a.scrap,80)],this.frag=[],this.glass=new gl(new Cf(.36,28,16),new lp({color:0xbfe8ff,transparent:!0,opacity:.16,roughness:.03,metalness:0,envMapIntensity:2.4,depthWrite:!1})),this.glass2=this.glass.clone(),o.add(this.glass,this.glass2),this.sp=new t3(900),this.ov=new t3(2600,`over`),this.sp.mesh.renderOrder=10,o.add(this.sp.mesh),this.over.add(this.ov.mesh),this.pt=new r3(1500),this.ps=new go,this.pc=new wm(30,1,.1,30),this.pc.position.set(0,.35,4.7),this.pc.lookAt(0,.22,0);let c=new nh(0xffe6c8,3.4),l=new nh(7323903,2.2);c.position.set(2,2.4,3),l.position.set(-3,1,-1.5),this.ps.add(c,l,new rh(8425632,.7)),this.ps.background=new U(660512),this.dolls={},this.cine=new so,o.add(this.cine),this.cineL=new Em(0xffd8a8,0,16,1.4),o.add(this.cineL),this.setZone(0,0)}paint(e,t){let n=y3[t]||{},r=this.ships[e];if(r.paint===t)return;r.paint=t;let i=T2(n);i.setAttribute(`iFx`,r.fa),r.m.geometry.dispose(),r.m.geometry=i}setZone(e,t=0){(this.zone!==e||this.variant!==t)&&(this.zone=e,this.variant=t,this.bd.set(e,this.scene,this.light,this.post,t),this.ps.environment=this.scene.environment,this.ps.environmentIntensity=.8)}async warm(){for(let e of this.all)e.m.visible=!0,e.m.count=1;this.sp.mesh.visible=this.ov.mesh.visible=!0,this.r.compile(this.scene,this.cam),this.doll(`otter`)}doll(e){return this.dolls[e]||(this.dolls[e]=v4(e))}resize(){let e=innerWidth,t=innerHeight,n={ultra:3840,high:2560,medium:1920,low:1280,phone:1280}[this.opt.quality]||2560,r=Math.min(this.opt.dpr||devicePixelRatio||1,n/e)*this.auto;this.r.setPixelRatio(Math.max(.3,r)),this.r.setSize(e,t,!1);let i=this.opt.quality;this.post.msaa=i===`ultra`?4:0,this.post.edges=i===`low`||i===`phone`?0:this.opt.edges,this.post.volOn=i===`low`?.5:i===`ultra`?2:1;let a=this.r.getDrawingBufferSize(new B);this.post.size(a.x,a.y),this.asp=e/t,this.cam.aspect=this.asp,this.light.castShadow=i!==`low`}tune(e){if(this.opt.autoRes===!1||e>250)return;this.avg+=(e-this.avg)*.05;let t=this.auto;this.avg>18.5?t-=.06:this.avg<16.9&&++this.calm>500&&(t+=.05),t=Math.min(1,Math.max(.5,t)),Math.abs(t-this.auto)>.01&&(this.auto=t,this.calm=0,this.avg=16.8,this.resize())}light1(e,t,n,r,i,a=7){let o=this.pts[0];for(let e of this.pts)e.k<o.k&&(o=e);o.k=r*this.opt.flash,o.d=a,o.l.color.setRGB(...i),o.l.position.set(e,t,n)}rx(e,t){return e.dx(t-this.cx)}ry(e,t){return e.dy(t-this.cy)}boom(e,t,n,r=null,i=!1){let a=this.pt,o=Math.round(4+n*2.2);for(let i=0;i<o;i++){let i=J(0,m3),o=J(0,3.4)*n;a.add(q.fire,e+Math.cos(i)*n*.3,t+Math.sin(i)*n*.3,J(0,1),Math.cos(i)*o,Math.sin(i)*o,J(-1,2),J(.35,.8)+n*.06,n*J(.7,1.2),n*J(1.2,2.4),...r||[1,1,1],1,J(0,6),J(-1,1))}for(let r=0;r<o*.7;r++){let r=J(0,m3),o=J(.5,2.4)*n;a.add(q.smoke,e,t,J(-1.5,0),Math.cos(r)*o,Math.sin(r)*o,-.6,J(1.1,2.3),n*.8,n*J(1.6,3),...i?[.12,.3,.27]:[.16,.14,.14],.62,J(0,6),J(-.5,.5))}this.sparks(e,t,Math.round(8+n*7),13+n*3,r?_3:v3),a.add(q.ring,e,t,0,0,0,0,.5,n*.8,n*5,...r||v3,.8),this.light1(e,t,5,34*n,r||[1,.55,.22]),this.shake=Math.min(1.6,this.shake+n*.16)}sparks(e,t,n,r,i,a=null,o=m3){for(let s=0;s<n;s++){let n=a===null?J(0,m3):a+J(-o,o),s=J(.25,1)*r;this.pt.add(q.spark,e,t,J(0,.6),Math.cos(n)*s,Math.sin(n)*s,J(-2,2),J(.2,.75),J(.12,.3),0,...i,1)}}chips(e,t,n,r,i,a,o,s){for(let c=0;c<n;c++){this.frag.length>150&&this.frag.shift();let n=J(0,m3),c=J(1,7);this.frag.push({x:e,y:t,z:0,vx:Math.cos(n)*c+i,vy:Math.sin(n)*c+a,vz:J(-5,3),s:J(.08,.28)*r,a:J(0,6),w:J(-9,9),ax:J(0,6),t:J(.9,2.4),set:o,tint:s})}}event(e,t){let n=this.rx(t,e.x),r=this.ry(t,e.y),i=this.pt;if(!(Math.abs(n)>60||Math.abs(r)>40))switch(e.type){case`chip`:{let t=e.b===`ember`?[1,.45,.15]:e.b===`wreck`||e.b===`iron`?v3:h3;this.sparks(n,r,4,9,t,e.c+Math.PI,.9);break}case`cut`:{let t=e.a,a=e.b===`wreck`||e.b===`iron`,o=a?v3:e.b===`ember`?[1,.5,.2]:h3;this.sparks(n,r,5+t*5,8+t*2,o),this.chips(n,r,2+t*3,.8+t*.3,0,0,+!!a,n6[e.b]);let s=a?[.2,.16,.13]:e.b===`ember`?[.22,.12,.09]:[.42,.52,.6];for(let e=0;e<2+t*2;e++){let e=J(0,m3),a=J(.4,2.2);i.add(q.smoke,n+Math.cos(e)*t*.4,r+Math.sin(e)*t*.4,-.3,Math.cos(e)*a,Math.sin(e)*a,0,J(.6,1.5),.5*t,t*J(.9,1.7),...s,.4,J(0,6),J(-.4,.4))}e.c&&i.add(q.flare,n,r,.5,0,0,0,.3,3+t*2,2,..._3,1),t>=3&&(this.shake+=.12);break}case`knock`:i.add(q.smoke,n,r,0,0,0,0,.6,.5,1,.4,.45,.5,.25);break;case`hit`:this.sparks(n,r,4,10,v3),i.add(q.glow,n,r,.4,0,0,0,.1,1.6,.6,1,.7,.4,1);break;case`ping`:this.sparks(n,r,3,12,[1,.95,.8],e.a+Math.PI,.7),i.add(q.glow,n,r,.4,0,0,0,.08,1.2,0,.8,.9,1,1);break;case`spark`:case`scrape`:this.sparks(n,r,e.type===`scrape`?14:5,9,v3),e.type===`scrape`&&(this.shake+=.25);break;case`kill`:{let t=e.b===`gnat`?.8:e.b===`rock`?1.6:Math.max(.7,e.a);this.boom(n,r,t),e.b!==`mine`&&this.chips(n,r,3+t*3,1+t*.4,0,0,1,C3);break}case`blast`:e.b===`gas`?(this.boom(n,r,3.4,[.55,1,.8],!0),this.pop(n,r,.8)):(this.sparks(n,r,26,18,[.8,.6,1]),i.add(q.ring,n,r,0,0,0,0,.45,2,e.a*2,.75,.6,1,1),this.light1(n,r,3,160,[.7,.5,1]),this.shake+=.3);break;case`wipe`:i.add(q.glow,n,r,.3,0,0,0,.3,.9,.5,..._3,.8);break;case`shoot`:{let t=e.a;i.add(q.glow,n+Math.cos(t)*1.5,r+Math.sin(t)*1.5,.3,0,0,0,.05,1.3,0,...e.c?v3:_3,.7);break}case`jump`:{let a=this.rx(t,e.a),o=this.ry(t,e.b);i.add(q.ring,n,r,0,0,0,0,.4,5,-4.4,..._3,1),i.add(q.ring,a,o,0,0,0,0,.45,.6,7,..._3,1);for(let e=0;e<22;e++){let t=e/22;i.add(q.spark,n+(a-n)*t,r+(o-r)*t,0,(a-n)*.5,(o-r)*.5,0,.35+t*.2,.3,0,..._3,1)}this.light1(a,o,3,130,_3),this.pop(a,o,.7);break}case`save`:i.add(q.flare,n,r,.6,0,0,0,.55,13,6,1,.95,.8,1.3),this.sparks(n,r,30,20,v3);break;case`shave`:i.add(q.spark,n,r,.4,J(-3,3),J(-3,3),0,.25,.4,0,1,1,1,1);break;case`plate`:i.add(q.ring,n,r,0,0,0,0,.5,1,9,...v3,1),this.sparks(n,r,30,17,v3),this.shake+=.7;break;case`death`:this.boom(n,r,3),this.chips(n,r,16,1.6,0,0,1,C3),this.shake+=1,this.pop(n,r,1),this.frag.length<150&&this.frag.push({x:n,y:r,z:1,vx:J(-2,2),vy:2.4,vz:.6,s:.62,a:0,w:2.2,ax:0,t:1.7,plush:e.a?`wren`:`otter`});break;case`spawn`:i.add(q.ring,n,r,0,0,0,0,.6,9,-7,..._3,.8);break;case`pickup`:i.add(q.ring,n,r,0,0,0,0,.4,1,4,...v3,1),i.add(q.flare,n,r,.4,0,0,0,.35,5,2,...v3,1);break;case`prism`:i.add(q.prism,n,r,.4,0,0,0,.35,3,4,1,1,1,.9);break;case`comet`:this.light1(n,r,2,80,[1,.5,.2]);break;case`beat`:i.add(q.ring,n,r,-1,0,0,0,1.1,6,46,1,.3,.1,.7),this.shake+=.22;break;case`boss`:case`bossphase`:this.shake+=.9,e.type===`bossphase`&&(this.boom(n,r,4.2),this.pop(n,r,1.2),this.tear(n,r));break;case`bossdown`:for(let e=0;e<5;e++)this.boom(n+J(-5,5),r+J(-5,5),J(3,5));this.pop(n,r,1.8),this.shake=2,this.tear(n,r),this.chips(n,r,40,3,0,0,1,C3);break;case`tear`:this.boom(n,r,3),this.chips(n,r,24,3,0,0,1,C3);break;case`crack`:this.shake+=1,this.chips(n,r,20,2.4,0,0,1,C3);break;case`vent`:for(let t=0;t<6;t++)i.add(q.smoke,n,r,1,Math.cos(e.a)*J(3,9),Math.sin(e.a)*J(3,9),0,1.1,.8,2.4,.16,.5,.42,.5,J(0,6));break;case`cableon`:this.light1(n,r,2,40,[.6,.8,1]);break;case`dark`:this.darkTo=.8}}pop(e,t,n){w3.set(e,t,0).project(this.cam),this.wave={x:w3.x*.5+.5,y:w3.y*.5+.5,t:0,k:n*this.opt.flash}}tear(e,t){for(let n=0;n<26;n++){let n=J(0,m3),r=J(6,26);this.frag.length<150&&this.frag.push({x:e+Math.cos(n)*r,y:t+Math.sin(n)*r,z:J(-20,-9),vx:Math.cos(n)*J(2,8),vy:Math.sin(n)*J(2,8),vz:J(-3,2),s:J(.5,1.9),a:J(0,6),w:J(-2,2),ax:J(0,6),t:J(3,5),set:Math.random()<.5?0:1,tint:C3})}}rot(e,t=0,n=0){return T3.setFromAxisAngle(t6,e),(t||n)&&(E3.setFromEuler(i6.set(t,n,0)),T3.multiply(E3)),T3}follow(e,t){let n=e.focus(),r=0,i=0,a=0;for(let t of e.players)t.alive&&(r+=t.vx,i+=t.vy,a++);let o=this.opt.still?0:e.cfg.view.lead,s=n.x+(a?r/a*o:0),c=n.y+(a?i/a*o:0),l=1-Math.exp(-5*t),u=e.dx(s-this.cx),d=e.dy(c-this.cy),f=Math.abs(u)>25?u:u*l,p=Math.abs(d)>18?d:d*l;this.cx=e.wx(this.cx+f),this.cy=e.wy(this.cy+p),this.ux+=f,this.uy+=p,this.sx=f,this.sy=p;let m=e.cfg.view,h=e.boss?m.hBoss:m.h;if(e.players.length>1){let[t,n]=e.players,r=Math.max(Math.abs(e.dy(t.y-n.y))+12,(Math.abs(e.dx(t.x-n.x))+14)/this.asp);h=Math.max(h,Math.min(m.hMax,r))}h=Math.min(h,90/this.asp),this.h+=(h-this.h)*(1-Math.exp(-1.6*t)),e.viewH=this.h,e.viewW=this.h*this.asp}place(e){this.shake=Math.max(0,this.shake-e*2.4*(.4+this.shake));let t=this.shake*this.shake*.55*this.opt.shake,n=this.t*31,r=this.h/2/Math.tan(p3/2*Math.PI/180);this.cam.fov=p3,this.cam.position.set(Math.sin(n)*t,-r*Math.sin(.13)+Math.sin(n*1.3+2)*t,r*Math.cos(.13)),this.cam.up.set(0,1,0),this.cam.lookAt(Math.sin(n)*t*.7,Math.sin(n*1.3+2)*t*.7,0),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}draw(e,t,n,r){this.t=r;let i=this.ov,a=this.sp;for(let e of this.all)e.begin();i.begin(),a.begin(),this.cine.visible=!1,this.cineL.intensity=0,this.glass.visible=this.glass2.visible=!1,this.sx=this.sy=0;let o=this.post.gas;for(let e of o)e.w=0;e&&(this.follow(e,t),this.place(t),this.sim(e,t,n,r)),this.finish(t,r)}sim(e,t,n,r){let i=this.ov,a=t=>this.rx(e,t),o=t=>this.ry(e,t),s=0;for(let t=0;t<e.fields.n;t++){let c=e.fields.items[t],l=a(c.x+c.vx*n),u=o(c.y+c.vy*n);if(!(Math.abs(l)>58||Math.abs(u)>40)){if(c.type===`gas`&&s<12)this.post.gas[s++].set(l,u,Math.max(0,c.heat)/4*.9,c.r*1.5*Math.min(1,c.t*1.4)*Math.min(1,c.life*1.2));else if(c.type===`prism`){let e=c.r*1.05;this.prism.push(w3.set(l,u,0),T3.setFromEuler(i6.set(.5+Math.sin(r*.4+c.ph)*.2,c.a*.8,c.a)),e,.1,0,0,c.shape),i.add(q.prism,l,u,0,r*.2,4.6,4.6,.4,.6,1,.16,.2,0)}else if(c.type===`wall`)this.walls[c.shape%2].push(w3.set(l,u,0),T3.setFromEuler(i6.set(0,0,c.a)),c.len/4.7,0,0,0,c.shape);else if(c.type===`cable`){i.add(q.bolt,l,u,.2,c.a,c.len*2,2.4,.55,.8,1,1,c.uid*.37%1,+(c.on===1)),c.on===.5&&i.add(q.line,l,u,.1,c.a,c.len*2,.5,...g3,.9,0);for(let e of[-1,1])this.bo.valve.push(w3.set(l+Math.cos(c.a)*c.len*e,u+Math.sin(c.a)*c.len*e,0),this.rot(c.a),.62)}}}for(let t=0;t<e.rocks.n;t++){let s=e.rocks.items[t],c=a(s.x+s.vx*n),l=o(s.y+s.vy*n);if(Math.abs(c)>58||Math.abs(l)>40)continue;let u=this.rk[this.kmap[s.kind]],d=s.size>=3,f=s.half?d?u.hiH:u.loH:d?u.hiW:u.loW,p=f[s.shape%f.length];if(s.half?this.rot(s.a,Math.sin(s.t*.5)*.5):(e6.set(Math.cos(s.ax)*.8,Math.sin(s.ax)*.8,.6).normalize(),T3.setFromAxisAngle(e6,s.a)),p.push(w3.set(c,l,0),T3,s.r,s.flash*.7,s.half?Math.exp(-s.t*1.6):s.kind===`geode`?.25:0,s.gold||s.rider?.8+.4*Math.sin(r*6):s.hp<s.max?.12:0,s.shape,n6[s.kind]),s.comet){let e=Math.atan2(s.vy,s.vx);i.add(q.glow,c,l,-.4,0,7,7,1,.4,.12,.9),this.pt.add(q.fire,c+J(-.8,.8),l+J(-.8,.8),-.4,s.vx*.15,s.vy*.15,0,.5,1.6,.8,1,1,1,1,J(0,6)),Math.random()<.4&&this.sparks(c,l,1,8,v3,e+Math.PI,.6)}s.kind===`magnet`&&s.size>1&&i.add(q.ring,c,l,-.2,0,s.r*2*(2.6-r*1.3%1*1.3),s.r*2*(2.6-r*1.3%1*1.3),.35,.55,1,r*1.3%1*.5,0,.8),s.link&&!s.link.dead&&this.link(i,c,l,a(s.link.x),o(s.link.y))}for(let t=0;t<e.foes.n;t++){let s=e.foes.items[t],c=a(s.x+s.vx*n),l=o(s.y+s.vy*n);if(Math.abs(c)>60||Math.abs(l)>42)continue;let u=s.decoy?this.fo.magpie:this.fo[s.type],d=s.decoy?.8:{stone:s.r,gnat:1.05,coremite:1.1}[s.type]||1,f=Math.max(-.5,Math.min(.5,(Math.cos(s.a)*s.vy-Math.sin(s.a)*s.vx)*.05));if(u.push(w3.set(c,l,.1),this.rot(s.a,s.type===`stone`?s.a*.4:f),d,s.flash,s.glow?.6:0,0,s.uid%7),s.type===`warden`&&i.add(q.shield,c,l,.4,s.a,5.6,5.6,...g3,1),s.glow&&i.add(q.glow,c,l,.6,0,4+Math.sin(r*20),4,...g3,.8),s.st===1&&s.type===`clamp`&&i.add(q.ring,c,l,0,0,3.4,3.4,...g3,1,0,.5),s.type!==`stone`&&s.type!==`clamp`&&s.type!==`coremite`){let e=s.r*1.15,t=s.a+Math.PI;i.add(q.glow,c+Math.cos(t)*e,l+Math.sin(t)*e,0,t,2.2,.9,1,.45,.15,.8)}s.heal&&!s.heal.dead&&i.add(q.bolt,(c+a(s.heal.x))/2,(l+o(s.heal.y))/2,.3,Math.atan2(o(s.heal.y)-l,a(s.heal.x)-c),Math.hypot(a(s.heal.x)-c,o(s.heal.y)-l),1.4,.6,.9,1,1,.3,1),(s.type===`magpie`&&!s.decoy||s.type===`stone`)&&i.add(q.arc,c,l,.5,0,s.r*2.9,s.r*2.9,...g3,.55,0,s.hp/s.max)}e.boss&&this.boss(e,e.boss,a,o,i,r),e.escape&&this.escape(e,a,o,i,r);for(let t=0;t<e.picks.n;t++){let n=e.picks.items[t],r=a(n.x),s=o(n.y);if(n.type===`crew`){let e=this.crew[n.crew];e&&e.push(w3.set(r,s,.6),T3.setFromEuler(i6.set(Math.sin(n.t)*.3,Math.sin(n.t*.7)*.4,n.t*.9+n.life)),.72),i.add(q.ring,r,s,.8,0,2.7,2.7,.7,.9,1,n.life<2.5?.25+.3*Math.sin(n.t*16):.42,0,.75);continue}let c=a6[n.type]||_3;this.pickI.push(w3.set(r,s,.3),T3.setFromEuler(i6.set(n.t*.9,.5,n.t*.6)),1.05,0,0,0,0,new U(...c)),i.add(q.glow,r,s,0,0,5,5,...c,.5+.2*Math.sin(n.t*5)),i.add(q.arc,r,s,.5,0,3,3,...c,.9,0,n.life/14)}for(let t=0;t<e.beams.n;t++){let n=e.beams.items[t],r=a(n.x),s=o(n.y),c=n.len,l=r+Math.cos(n.a)*c/2,u=s+Math.sin(n.a)*c/2;n.warn>0?i.add(q.line,l,u,.1,n.a,c,.34+n.w,...g3,.85,0):i.add(q.beam,l,u,.2,n.a,c,n.w*5.2,...g3,Math.min(1,n.life*6),.4)}for(let t=0;t<e.shots.n;t++){let r=e.shots.items[t],s=a(r.x+r.vx*n),c=o(r.y+r.vy*n),l=Math.atan2(r.vy,r.vx),u=r.drift?v3:r.kind===`homing`?[.6,1,.75]:_3,d=r.kind===`strong`?[3.4,1]:r.kind===`wide`?[1.7,.34]:r.kind===`homing`?[1.3,.42]:[2.2,r.drift?.56:.4];i.add(q.blade,s,c,.2,l,d[0],d[1],...u,1)}for(let t=0;t<e.eshots.n;t++){let r=e.eshots.items[t],s=a(r.x+r.vx*n),c=o(r.y+r.vy*n),l=r.uid*.618%1;r.type===`bead`?i.add(q.bead,s,c,.25,0,1,1,...g3,1,l):r.type===`needle`?i.add(q.needle,s,c,.25,r.a,1.95,.62,...g3,1,l):r.type===`bar`?i.add(q.bar,s,c,.25,r.a,2.3,.7,1,.42,.12,1,l):r.type===`mine`?i.add(q.mine,s,c,.2,r.t*.6,1.75,1.75,...g3,1,l,+!!r.fuse):r.type===`bomb`?i.add(q.mine,s,c,.2,r.t*3,1.5,1.5,1,.55,.1,1,l,1):i.add(q.burn,s,c,.1,0,2.3,2.3,...g3,Math.min(1,r.life*1.6),l)}for(let s of e.players)this.player(e,s,a(s.x+s.vx*n),o(s.y+s.vy*n),i,t,r);this.opt.marks!==!1&&this.marks(e,i,a,o),this.darkTo&&!(e.boss&&e.boss.id===`lamp`)&&(this.darkTo=0),this.dark+=((this.darkTo||0)-this.dark)*t*1.4}link(e,t,n,r,i){let a=Math.hypot(r-t,i-n);a<30&&e.add(q.chain,(t+r)/2,(n+i)/2,-.1,Math.atan2(i-n,r-t),a,.42,1,1,1,1)}player(e,t,n,r,i,a,o){if(!t.alive)return;let s=t.safe>0&&Math.sin(o*26)<-.2,c=Math.cos(t.a),l=Math.sin(t.a);if(t.vb=(t.vb||0)+(-t.turn*.42-(t.vb||0))*Math.min(1,a*9),this.rot(t.a,t.vb,0),!s){this.ships[t.i].push(w3.set(n,r,.15),T3,.95,t.latch>0?.2:0);let e=t.i?this.glass2:this.glass;e.visible=!0,e.position.set(n+c*.15,r+l*.15,.36),E3.copy(T3),this.rot(t.a-Math.PI/2,-.25+t.vb*.5),this.crew[t.i?`wren`:`otter`].push(w3.set(n+c*.15,r+l*.15,.36),T3,.24)}if(t.thrust>0)for(let e of[-.82,.82]){let o=n-c*1.2-l*e,s=r-l*1.2+c*e,u=(1.5+Math.random()*.6)*t.thrust;i.add(q.glow,o-c*u*.4,s-l*u*.4,0,t.a,u*2,.8,1,.72,.4,1.5),i.add(q.glow,o,s,0,0,1.2,1.2,.7,.85,1,1),Math.random()<a*90&&this.pt.add(q.spark,o,s,0,t.vx-c*13+J(-2,2),t.vy-l*13+J(-2,2),0,.3,.2,0,1,.7,.4,.8),Math.random()<a*22&&this.pt.add(q.smoke,o,s,-.6,t.vx*.3-c*5,t.vy*.3-l*5,-1,.9,.4,1.5,.3,.33,.38,.22,J(0,6))}t.drift&&(Math.random()<a*60&&this.pt.add(q.spark,n+J(-1,1),r+J(-1,1),-.1,t.vx*.4,t.vy*.4,0,.4,.2,0,...v3,.6),i.add(q.glow,n+c*1.3,r+l*1.3,.3,0,1.8,1.8,...v3,.55)),t.jump<1&&i.add(q.arc,n,r,.5,0,3.9,3.9,..._3,.6,0,t.jump),t.plate>0&&i.add(q.arc,n,r,.4,0,3.4,3.4,...v3,.7,0,1),t.plate>1&&i.add(q.arc,n,r,.4,0,3.9,3.9,...v3,.6,0,1),t.latch>0&&(i.add(q.arc,n,r,.6,0,5,5,...g3,1,0,t.latch/3.6),this.fo.clamp.push(w3.set(n-c*1.3,r-l*1.3,.4),this.rot(t.a),.85,Math.sin(o*20)*.4)),this.opt.hitDot&&i.add(q.dot,n,r,.7,0,e.hitR*1.1,e.hitR*1.1,1,.98,.9,t.safe>0?.35:.85)}marks(e,t,n,r){let i=this.h*this.asp/2-1,a=this.h/2-1,o=(e,n,r,o)=>{if(Math.abs(e)<i&&Math.abs(n)<a)return;let s=Math.min(i/Math.abs(e||.001),a/Math.abs(n||.001));t.add(q.blade,e*s,n*s,.8,Math.atan2(n,e),1.1*o,.5*o,...r,1)};for(let t=0;t<e.foes.n;t++){let i=e.foes.items[t];o(n(i.x),r(i.y),g3,1)}if(e.boss&&o(n(e.boss.x),r(e.boss.y),g3,2),e.rocks.n<7)for(let t=0;t<e.rocks.n;t++)o(n(e.rocks.items[t].x),r(e.rocks.items[t].y),h3,.8);for(let t=0;t<e.picks.n;t++)e.picks.items[t].type!==`crew`&&o(n(e.picks.items[t].x),r(e.picks.items[t].y),v3,1);e.escape&&!e.escape.done&&e.escape.krell.on&&e.escape.krell.seen&&o(n(e.escape.krell.wx),r(e.escape.krell.wy),_3,1.4)}boss(e,t,n,r,i,a){let o=this.bo,s=e=>Math.max(0,e.flash)+(t.shield>0?.12:0),c=t.id;for(let l of t.parts){if(!l.live)continue;let u=n(l.wx),d=r(l.wy);if(Math.abs(u)>62||Math.abs(d)>44)continue;w3.set(u,d,0);let f=null,p=1,m=0,h=l.a;if(c===`toll`)f=l.hub?o.tollHub:l.i!==void 0&&l.kind===`node`?o.tollLamp:o.tollSeg,l.hub&&(p=1.05);else if(c===`choir`){if(l.hub)f=o.choirHeart,p=1.05;else if(l.kind===`node`)f=o.bud;else{this.rot(h-Math.PI/2,0,l.j),o.petal[l.j%2].push(w3,T3,l.r*1.5,s(l),0,0,l.k);continue}}else c===`haul`?l.engine?f=o.engine:l.furnace?(f=o.furnace,h=t.h):l.pin?(f=o.pin,m=.9):f=o[l.car]:c===`lamp`?f=l.bell?o.bell:l===t.core?o.lamp:l.rim===void 0?o.pipe:o.valve:l.rig===void 0?l.plate===void 0?(f=o.heart,p=l.r*(1+.05*Math.max(0,e.pulse)),i.add(q.glow,u,d,1,0,l.r*6,l.r*6,1,.25,.06,.35+.35*Math.max(0,e.pulse))):(f=o.plate,p=1.95):(f=o.rig,p=l.r/1.5);w3.z=m,f.push(w3,this.rot(h,c===`heart`&&l.plate!==void 0?l.plate:0),p,s(l)*.8,0,0,l.uid%5),!l.armor&&t.shield<=0&&i.add(q.ring,u,d,1.2,0,l.r*2.5,l.r*2.5,...g3,.35+.2*Math.sin(a*5),0,.85)}let l=n(t.x),u=r(t.y);t.dying||i.add(q.arc,l,u,1.5,0,c===`haul`?6:t.reach*2.35,c===`haul`?6:t.reach*2.35,...g3,.65,0,t.frac),t.dying&&(this.shake=Math.max(this.shake,.7))}escape(e,t,n,r,i){let a=e.escape,o=e.focus(),s=t(o.x)-(a.gap??30);if(!a.done){for(let e=0;e<9;e++){let t=(e-4)*5+Math.sin(i*2+e)*2;Math.random()<.6&&this.pt.add(q.fire,s-J(0,5),t,J(-2,2),J(2,8),J(-2,2),0,J(.6,1.1),4,6,1,1,1,1,J(0,6)),r.add(q.glow,s-4,t,0,0,18,14,1,.3,.07,.5)}Math.random()<.4&&this.pt.add(q.smoke,s+J(-2,3),J(-18,18),1,J(2,6),0,0,1.6,4,6,.1,.07,.06,.8,J(0,6)),this.light1(Math.max(-24,s),0,6,180,[1,.35,.1],3),this.shake=Math.max(this.shake,.32);for(let e=0;e<5;e++){let s=(i*.9+e/5)%1;r.add(q.blade,t(o.x)+8+s*16,n((a.y0??o.y)+a.mid)*.5,-.5,0,1.6,.3,..._3,1)}}let c=a.krell;if(c.on&&c.wx!==void 0){let e=t(c.wx),a=n(c.wy);this.fo.magpie.push(w3.set(e,a,0),this.rot(i*.5+1,.3),1,.1),this.crew.raccoon.push(w3.set(e+1.4,a+1.6,.8),this.rot(Math.sin(i*2)*.4),.7),r.add(q.ring,e,a,.5,0,6+Math.sin(i*5),6+Math.sin(i*5),..._3,.9,0,.7)}if(a.towed){let i=e.players.find(e=>e.alive);if(i){let e=t(i.x),a=n(i.y),o=Math.atan2(i.vy,i.vx||.01),s=e-Math.cos(o)*5,c=a-Math.sin(o)*5;this.tw=this.tw||{x:s,y:c},this.tw.x+=(s-this.tw.x)*.06,this.tw.y+=(c-this.tw.y)*.06,this.link(r,e,a,this.tw.x,this.tw.y),this.fo.magpie.push(w3.set(this.tw.x,this.tw.y,0),this.rot(Math.atan2(a-this.tw.y,e-this.tw.x)),.9)}}else this.tw=null;a.done&&(this.shake=0)}stage(e,t,n,r={}){this.t=n;for(let e of this.all)e.begin();this.ov.begin(),this.sp.begin();for(let e of this.post.gas)e.w=0;this.glass.visible=this.glass2.visible=!1,this.cine.visible=!1,this.cineL.intensity=0,this.dark=0,this.darkTo=0;let i=r.u??0,a=this.cam,o=this.bd.moonPos,s=6;if(a.up.set(0,1,0),e===`moon`){let e=this.bd.moon.position;a.fov=40,a.position.set(e.x*.72+i*6,e.y*.7,34-i*12),a.lookAt(e.x*.97,e.y*.97,o[2]),s=2}else if(e===`fly`||e===`title`||e===`ship`){let r=e!==`fly`,o=e===`ship`?n*.35:r?.35+Math.sin(n*.23)*.2:.2+Math.sin(n*.5)*.12,c=Math.sin(n*.8)*.12,l=r&&this.asp>1.2?2.4:0,u=r&&this.asp<=1.2?1.6:0;a.fov=34,e===`ship`?a.position.set(.4,-4.6,6.4):r?a.position.set(-.3+Math.sin(n*.11)*.8,-6.2,6.6):a.position.set(-4.5+i*2,-8.5+i,6.5),a.lookAt(r&&e!==`ship`?-.4:e===`ship`?0:1,e===`ship`?-.25:.4,e===`ship`?0:-.4),e===`ship`&&this.asp>1.2?a.setViewOffset(1e3*this.asp,1e3,-230*this.asp,0,1e3*this.asp,1e3):a.view&&a.clearViewOffset(),this.rot(o,Math.sin(n*.6)*.16,0);let d=e===`ship`?0:l,f=e===`ship`?0:u,p=Math.cos(o),m=Math.sin(o);if(this.ships[0].push(w3.set(d,f+c,.15),T3,1),this.glass.visible=!0,this.glass.position.set(d+p*.15,f+m*.15+c,.38),this.rot(o-Math.PI/2,-.7),this.crew.otter.push(w3.set(d+p*.12,f+m*.12+c,.36),T3,.25),e!==`ship`)for(let e of[-.86,.86]){let n=d-p*1.3-m*e,r=f-m*1.3+p*e+c;this.ov.add(q.glow,n-p*.6,r-m*.6,.1,o,2.6,.8,1,.7,.4,1.4),this.ov.add(q.glow,n,r,.1,0,1,1,.6,.8,1,1),Math.random()<t*40&&this.pt.add(q.spark,n,r,0,-p*11+J(-1,1),-m*11+J(-1,1),0,.4,.14,0,1,.7,.4,.8)}if(s=r?4:11,!r)for(let e=0;e<7;e++){let t=((e*23.7-n*6)%60+60)%60-30,r=5+e*7.3%12*(e%2?1:-1.6);this.rk.ice.hiW[e%5].push(w3.set(t,r,-1-e%3*2),T3.setFromEuler(i6.set(n*.2+e,n*.13,e)),.8+e*.37%1*1.6,0,0,0,e)}}else if(e===`lane`){a.fov=36,a.position.set(-6+i*8,-15,13),a.lookAt(2+i*3,1,-2);for(let e=0;e<6;e++){let t=-34+e*11+i*26,r=-1.5+Math.sin(e*2.1)*2.6+e*.7;this.frt.push(w3.set(t,r,Math.sin(e+n*.4)*.4-1),this.rot(.06,Math.sin(n*.5+e)*.06),.8);for(let e of[-.4,.4])this.ov.add(q.glow,t-4.6,r+e,-.8,0,5,1.1,.5,.8,1,.9)}s=5}if(e!==`ship`&&a.view&&a.clearViewOffset(),e===`pilot`||e===`crew`){a.fov=32,a.position.set(Math.sin(n*.2)*.12,.25,30),a.lookAt(0,.05,20),this.cine.visible=!0;let i=e===`pilot`?[`otter`]:r.tow?[`wren`,`otter`,`walrus`,`raccoon`]:[`wren`,`otter`,`walrus`],o=i.join();this.cineKey!==o&&(this.cineKey=o,this.cine.clear(),i.forEach((e,t)=>{let n=this.doll(e);n.position.set(0,0,0),this.cine.add(n)}),this.cine.add(this.table(e)));let c=i.length,l=c>1?1.95:0;i.forEach((e,t)=>{let i=this.dolls[e];i.position.set((t-(c-1)/2)*l-(c>1?0:1.05),c>1?.1-t%2*.12:.12,20+(c>1?-1.5:1.1)-t%2*.5),i.rotation.set(0,c>1?-(t-(c-1)/2)*.16:.26,0),y4(i,n,r.who===e?this.talk:0,r.wave&&t===0?1:0)}),this.cineL.position.set(1.6,1.6,24),this.cineL.intensity=26,s=3,e===`crew`&&Math.random()<t*9&&this.pt.add(q.smoke,J(-.05,.05),-.55,21.3,.1,.5,0,1.6,.1,.5,.5,.5,.52,.2,J(0,6))}this.sx=s*t,this.sy=0,this.ux+=this.sx,a.updateProjectionMatrix(),a.updateMatrixWorld(),(e===`pilot`||e===`crew`)&&(this.sx=0),this.finish(t,n)}table(e){let t=new so,n=(e,n,r,i)=>{let a=new gl(e,n);return a.position.set(...r),a.scale.setScalar(i),t.add(a),a},r=(e,t,n)=>new cp({color:e,roughness:t,metalness:n});if(e===`crew`){n(new du(9,.22,2),r(6964784,.6,0),[0,-1.45,20.9],1),n(new Cf(.42,28,20),r(0xb8402e,.25,.5),[0,-1,21.3],1).scale.set(1,.85,1),n(new wf(.34,.035,10,28,Math.PI),r(2761760,.5,.2),[0,-.78,21.3],1),n(new pu(.05,.09,.42,12),r(0xb8402e,.25,.5),[.46,-.9,21.3],1).rotation.z=-.9;for(let e of[-1.5,1.4,2.7])n(new pu(.15,.13,.28,18),r(0xe8dcc4,.4,0),[e,-1.2,21.4],1)}else{n(new wf(3.35,.3,16,80),r(3817286,.45,.8),[0,0,20.3],1),n(new du(9,1,1.4),r(2764082,.55,.6),[0,-2.1,21.6],1);for(let e=0;e<9;e++)n(new du(.16,.08,.06),new cp({color:0,emissive:e%3?5232360:0xf0643c,emissiveIntensity:2.2}),[-2.4+e*.6,-1.72,22.35],1)}return t}finish(e,t){_y.time.value=t%1e3;for(let t=this.frag.length-1;t>=0;t--){let n=this.frag[t];n.t-=e,n.t<=0?this.frag.splice(t,1):(n.x+=n.vx*e-this.sx,n.y+=n.vy*e-this.sy,n.z+=n.vz*e,n.a+=n.w*e,e6.set(Math.cos(n.ax),Math.sin(n.ax),.4).normalize(),n.plush?this.crew[n.plush].push(w3.set(n.x,n.y,n.z),this.rot(Math.sin(n.a)*.6,.2),1.1):this.chip[n.set].push(w3.set(n.x,n.y,n.z),T3.setFromAxisAngle(e6,n.a),n.s*Math.min(1,n.t*2.5),0,0,0,t%5,n.tint))}this.pt.step(e,this.sx,this.sy,this.sp,this.ov);for(let e of this.all)e.end();this.sp.end(t),this.ov.end(t);for(let t of this.pts)t.k*=Math.exp(-t.d*e),t.l.intensity=t.k;this.bd.update(e,t,this.ux,this.uy,this.asp);let n=this.light;n.position.copy(this.bd.dir).multiplyScalar(75),n.target.position.set(0,0,0),n.updateMatrixWorld(),_y.sunV.value.copy(this.bd.dir).transformDirection(this.cam.matrixWorldInverse.copy(this.cam.matrixWorld).invert());let r=this.post.volM.uniforms,i=this.post.finM.uniforms;r.off.value.set(this.ux%1e3,this.uy%1e3);let a=this.pts.reduce((e,t)=>t.k>e.k?t:e);if(r.flash.value.set(a.l.position.x,a.l.position.y,a.l.position.z,Math.min(.4,a.k*.0025)),r.flashC.value.copy(a.l.color),this.wave){let t=this.wave;t.t+=e,i.wave.value.set(t.x,t.y,t.t*1.5,Math.max(0,1-t.t*1.7)*t.k),t.t>.6&&(this.wave=null)}else i.wave.value.w=0;i.ca.value=.006+this.shake*.012*this.opt.shake,i.dark.value=this.dark,i.fade.value=this.fade??1,i.bright.value=this.opt.bright||1,this.skip||(this.r.info.reset(),this.post.render(this.scene,this.cam,this.over,n,t,this.frame++),this.pk&&this.portrait(e,t))}portrait(e,t){let{kind:n,rect:r}=this.pk;if(!r)return;let i=this.doll(n);this.pd!==i&&(this.pd&&this.pd.parent===this.ps&&this.ps.remove(this.pd),this.pd=i),i.parent!==this.ps&&(i.removeFromParent(),this.ps.add(i),this.cineKey=``),i.position.set(0,0,0),i.rotation.set(0,-.12,0),y4(i,t,this.talk);let a=this.r;a.getPixelRatio();let o=innerHeight;this.pc.aspect=r.width/r.height,this.pc.updateProjectionMatrix(),a.setRenderTarget(null),a.autoClear=!1,a.setScissorTest(!0),a.setViewport(r.left,o-r.bottom,r.width,r.height),a.setScissor(r.left,o-r.bottom,r.width,r.height),a.toneMapping=6,a.toneMappingExposure=1.15,a.clear(),a.render(this.ps,this.pc),a.toneMapping=0,a.toneMappingExposure=1,a.setScissorTest(!1),a.setViewport(0,0,innerWidth,innerHeight),a.autoClear=!0}},i6=new ma,a6={wide:[.5,1,.6],strong:[1,.55,.9],homing:[.75,.7,1],cut:[.45,.92,1],plate:[1,.8,.35],cell:[.5,.75,1],log:[1,.85,.3],ship:[1,.5,.3]},o6=class{constructor(){let e=f2(33,2,{cuts:5});e.scale(1.3,.8,.3),e.computeVertexNormals(),this.g=e}},s6={loops:{outer_1:41.73914,outer_2:41.73914,outer_3:41.73914,shards_1:36.92308,shards_2:36.92308,shards_3:36.92308,wreck_1:44.65116,wreck_2:44.65116,wreck_3:44.65116,veil_1:39.18367,veil_2:39.18367,veil_3:39.18367,core_1:32,core_2:32,core_3:32,boss:29.09091,menu:50.52633,victory:38.4},sfx:{cut:[[.20027,.13],[.39027,.13],[.58027,.13],[.77027,.13]],drift:[[.96027,.17],[1.19027,.17],[1.42027,.17],[1.65027,.17]],wide:[[1.88027,.12],[2.06027,.12],[2.24027,.12],[2.42027,.12]],strong:[[2.60027,.26],[2.92027,.26],[3.24027,.26],[3.56027,.26]],chip:[[3.88027,.07],[4.01027,.07],[4.14027,.07],[4.27027,.07]],ice1:[[4.40027,.3],[4.76027,.3],[5.12027,.3],[5.48027,.3]],ice2:[[5.84027,.5],[6.40027,.5],[6.96027,.5],[7.52027,.5]],ice3:[[8.08027,.9],[9.04027,.9],[10.00027,.9],[10.96027,.9]],metal:[[11.92027,.6],[12.58027,.6],[13.24027,.6],[13.90027,.6]],clean:[[14.56027,.4],[15.02027,.4],[15.48027,.4],[15.94027,.4]],hit:[[16.40027,.09],[16.55027,.09],[16.70027,.09],[16.85027,.09]],ping:[[17.00027,.16],[17.22027,.16],[17.44027,.16],[17.66027,.16]],boom1:[[17.88027,.69998],[18.64025,.69998],[19.40023,.69998],[20.1602,.69998]],boom2:[[20.92018,1.39998],[22.38016,1.39998],[23.84014,1.39998],[25.30011,1.39998]],boom3:[[26.76009,3.2],[30.02009,3.2]],gas:[[33.28009,1.5],[34.84009,1.5],[36.40009,1.5],[37.96009,1.5]],eshot:[[39.52009,.13],[39.71009,.13],[39.90009,.13],[40.09009,.13]],tell:[[40.28009,.22],[40.56009,.22],[40.84009,.22],[41.12009,.22]],warn:[[41.40009,.3],[41.76009,.3]],charge:[[42.12009,.8],[42.98009,.8]],beam:[[43.84009,.8],[44.70009,.8]],spring:[[45.56009,.4],[46.02009,.4],[46.48009,.4],[46.94009,.4]],rattle:[[47.40009,.6],[48.06009,.6],[48.72009,.6],[49.38009,.6]],enter:[[50.04009,.6],[50.70009,.6],[51.36009,.6],[52.02009,.6]],comet:[[52.68009,1.3],[54.04009,1.3],[55.40009,1.3],[56.76009,1.3]],shave:[[58.12009,.2],[58.38009,.2],[58.64009,.2],[58.90009,.2]],jump:[[59.16009,.5],[59.72009,.5],[60.28009,.5],[60.84009,.5]],save:[[61.40009,1.1]],ready:[[62.56009,.18]],deny:[[62.80009,.12]],brink:[[62.98009,.6]],pickup:[[63.64009,.6]],crew:[[64.30009,.42],[64.78009,.42],[65.26009,.42],[65.74009,.42]],drop:[[66.22009,.5]],death:[[66.78009,1.9],[68.74009,1.9]],plate:[[70.70009,.6]],scrape:[[71.36009,.3],[71.72009,.3],[72.08009,.3],[72.44009,.3]],prism:[[72.80009,.5],[73.36009,.5],[73.92009,.5],[74.48009,.5]],sing:[[75.04009,1.1],[76.20009,1.1],[77.36009,1.1],[78.52009,1.1],[79.68009,1.1]],beat:[[80.84009,.6]],cable:[[81.50009,.9],[82.46009,.9]],cablew:[[83.42009,.5]],latch:[[83.98009,.56]],ship:[[84.60009,.9]],siren:[[85.56009,2.6]],down:[[88.22009,4]],move:[[92.28009,.04499],[92.38508,.04499],[92.49007,.04499],[92.59506,.04499]],ok:[[92.70005,.16]],back:[[92.92005,.13]],goal:[[93.11005,1.39998]],thrust:[[94.57002,4]]}},c6=window.desk,l6=`icebreaker-drift.`,u6=e=>{if(c6)return c6.load(e);for(let t of[l6+e,l6+e+`.bak`])try{let e=JSON.parse(localStorage.getItem(t));if(e)return e}catch{}return null},d6=(e,t)=>{if(c6)return c6.save(e,t);try{let n=localStorage.getItem(l6+e);n&&localStorage.setItem(l6+e+`.bak`,n),localStorage.setItem(l6+e,JSON.stringify(t))}catch{}},f6={p1:{left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],thrust:[`KeyW`,`ArrowUp`],fire:[`Space`],jump:[`KeyK`]},p2:{left:[`ArrowLeft`],right:[`ArrowRight`],thrust:[`ArrowUp`],fire:[`Enter`],jump:[`ShiftRight`]}},p6={set:Object.assign({v:1,quality:`auto`,autoRes:!0,bright:1,shake:1,flash:1,hitDot:!0,marks:!0,master:.8,music:.7,sfx:.9,voice:1,menu:.7,keys:JSON.parse(JSON.stringify(f6)),turn:1,hold:!1,mouse:!1,rumble:!0,touch:1,speed:1,smallHit:!1,autoFire:!1,driftHelp:0,brink:!0,hints:!0,subs:1,scenes:!0,mode:`full`,uncap:!1},u6(`settings`)||{}),slot:0,slots:[0,1,2].map(e=>u6(`slot`+e)),scores:u6(`scores`)||{}};p6.slot=Math.min(2,Math.max(0,p6.set.slot||0));var m6=e=>({v:1,name:e||`OREN`,tot:{},done:[],paint:`mercy`,cutter:`cut`,diff:`normal`,open:1,logs:[],run:null,seen:{},badge:0}),h6=()=>p6.slots[p6.slot]||(p6.slots[p6.slot]=m6()),g6=()=>{p6.set.slot=p6.slot,d6(`settings`,p6.set)},_6=()=>d6(`slot`+p6.slot,h6()),v6=e=>{p6.slots[e]=null,d6(`slot`+e,null),c6&&c6.save(`slot`+e,null)},y6=e=>e===`paint:mercy`||e===`cutter:cut`||l.some((t,n)=>t.win===e&&h6().done.includes(n)),b6={outer:92,shards:104,wreck:86,veil:98,core:120,boss:132,menu:76,victory:100},Y=new class{constructor(){this.buf={},this.cur=null,this.lv=[0,0,0],this.last={},this.vb={},this.talk=0,this.off=0}start(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext)({latencyHint:`interactive`}),t=()=>e.createGain();this.out=e.createDynamicsCompressor(),this.out.threshold.value=-9,this.out.ratio.value=5,this.out.attack.value=.003,this.out.release.value=.18,this.m=t(),this.out.connect(this.m),this.m.connect(e.destination),this.gm=t(),this.duck=t(),this.gm.connect(this.duck),this.duck.connect(this.out),this.gs=t(),this.gs.connect(this.out),this.gv=t(),this.an=e.createAnalyser(),this.an.fftSize=512,this.gv.connect(this.an),this.an.connect(this.out),this.gu=t(),this.gu.connect(this.out);let n=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.rv=e.createConvolver(),this.rv.buffer=n,this.rg=t(),this.rg.gain.value=.16,this.gs.connect(this.rv),this.rv.connect(this.rg),this.rg.connect(this.out),this.vol(),this.load(`sfx`).then(()=>{let e=this.buf.sfx,t=e.getChannelData(0);for(let n=0;n<e.sampleRate*.4;n++)if(Math.abs(t[n])>.35){this.off=n/e.sampleRate;break}}),this.th=null,this.want&&this.music(this.want,!0)}vol(){if(!this.c)return;let e=p6.set,t=e=>e*e;this.m.gain.value=t(e.master),this.gm.gain.value=t(e.music)*.95,this.gs.gain.value=t(e.sfx)*.9,this.gv.gain.value=t(e.voice)*1.7,this.gu.gain.value=t(e.menu)*.9}async load(e){if(this.buf[e])return this.buf[e];let t=await(await fetch(`./audio/${e}.mp3`)).arrayBuffer();return this.buf[e]=await this.c.decodeAudioData(t)}async music(e,t){if(this.want=e,!this.c||this.cur&&this.cur.name===e&&!t)return;let n=s6.loops[e+`_1`]?[1,2,3].map(t=>e+`_`+t):[e],r=await Promise.all(n.map(e=>this.load(e)));if(this.want!==e)return;let i=this.cur,a=this.c,o=a.currentTime+.06;i&&(i.g.gain.setTargetAtTime(0,o,.5),i.src.forEach(e=>e.stop(o+3)));let s=a.createGain();s.gain.setValueAtTime(0,o),s.gain.linearRampToValueAtTime(1,o+(i?1.2:.4)),s.connect(this.gm);let c=[],l=r.map((e,t)=>{let r=a.createBufferSource(),i=a.createGain(),l=s6.loops[n[t]];return r.buffer=e,r.loop=!0,r.loopStart=.3,r.loopEnd=.3+l,i.gain.value=+!t,r.connect(i),i.connect(s),r.start(o,.5),c.push(i),r});this.cur={name:e,g:s,src:l,lay:c,t0:o,bar:240/b6[e]},this.lv=[1,0,0]}mood(e){let t=this.cur;if(!t||t.lay.length<3||t.k===e)return;t.k=e;let n=this.c.currentTime,r=t.t0+Math.ceil((n-t.t0)/t.bar+.05)*t.bar;[1,+(e>=1),+(e>=2)].forEach((e,i)=>{let a=t.lay[i].gain;a.cancelScheduledValues(n),a.setValueAtTime(a.value,n),a.setTargetAtTime(e,Math.min(r,n+1.6),.35)})}play(e,t={}){let n=this.c,r=s6.sfx[e];if(!n||!r||!this.buf.sfx)return;let i=n.currentTime,a=t.gap??.03;if(i-(this.last[e]||0)<a)return;this.last[e]=i;let o=r[(t.v??Math.floor(Math.random()*r.length))%r.length],s=n.createBufferSource(),c=n.createGain();s.buffer=this.buf.sfx,s.playbackRate.value=(t.rate||1)*(t.fix?1:.94+Math.random()*.12),c.gain.value=t.vol??1;let l=c;if(t.pan!==void 0&&n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=Math.max(-.9,Math.min(.9,t.pan)),c.connect(e),l=e}s.connect(c),l.connect(t.ui?this.gu:this.gs),s.start(i,o[0]+this.off,o[1])}thrust(e){if(!this.c||!this.buf.sfx)return;if(!this.th){if(!e)return;let t=s6.sfx.thrust[0],n=this.c.createBufferSource(),r=this.c.createGain();n.buffer=this.buf.sfx,n.loop=!0,n.loopStart=t[0]+this.off+.02,n.loopEnd=t[0]+t[1]+this.off-.02,r.gain.value=0,n.connect(r),r.connect(this.gs),n.start(0,n.loopStart),this.th={s:n,g:r}}let t=this.c.currentTime;this.th.g.gain.setTargetAtTime(e*.34,t,.05),this.th.s.playbackRate.setTargetAtTime(.8+e*.35,t,.1)}async say(e){if(!this.c||!p[e])return;this.hush();let t=this.vt={};try{if(!this.vb[e]){let t=await fetch(`./voice/${e}.mp3`);this.vb[e]=await this.c.decodeAudioData(await t.arrayBuffer())}}catch{return}if(this.vt!==t)return;let n=this.c.createBufferSource();n.buffer=this.vb[e],n.connect(this.gv),n.start(),this.vs=n,this.duck.gain.setTargetAtTime(.63,this.c.currentTime,.08),n.onended=()=>{this.vs===n&&(this.vs=null,this.duck.gain.setTargetAtTime(1,this.c.currentTime,.3))}}hush(){if(this.vt=null,this.vs){try{this.vs.stop()}catch{}this.vs=null,this.duck.gain.setTargetAtTime(1,this.c.currentTime,.2)}}level(){if(!this.vs)return this.talk*=.8;let e=this.dd||=new Uint8Array(512);this.an.getByteTimeDomainData(e);let t=0;for(let n=0;n<512;n+=4)t=Math.max(t,Math.abs(e[n]-128));return this.talk+=(Math.min(1,t/60)-this.talk)*.35}pause(e){this.c&&(e?this.c.suspend():this.c.resume())}event(e,t,n,r){let i=n/(r*.5)*.8,a=Math.abs(n)>r*.62?.35:1,o=(e,t=1,n={})=>this.play(e,{vol:t*a,pan:i,...n});switch(e.type){case`shoot`:o(e.c?`drift`:e.b===`homing`?`cut`:e.b,.62,{gap:.05});break;case`chip`:o(`chip`,.8,{gap:.04});break;case`cut`:o(e.b===`wreck`||e.b===`iron`?`metal`:`ice`+Math.min(3,e.a),.95),e.c&&e.a>1&&o(`clean`,.8,{gap:.08,rate:1+Math.min(12,Math.floor(t.chain/8))*.06,fix:1});break;case`knock`:o(`ice1`,.35,{gap:.1});break;case`hit`:o(`hit`,.8,{gap:.04});break;case`ping`:o(`ping`,.9,{gap:.05});break;case`scrape`:o(`scrape`,Math.min(1,e.a/9));break;case`kill`:o(e.a>1.7?`boom2`:`boom1`,e.b===`gnat`||e.b===`mine`?.6:1,{gap:.05});break;case`blast`:o(e.b===`gas`?`gas`:`boom2`,1,{gap:.08}),e.b!==`gas`&&o(`prism`,.8);break;case`eshot`:o(`eshot`,.8,{gap:.06,rate:e.b===`needle`?1.35:1});break;case`elob`:o(`eshot`,.8,{rate:.6});break;case`tell`:o(`tell`,.9,{gap:.12});break;case`warn`:o(`warn`,.8,{gap:.14});break;case`charge`:o(`charge`,.9,{gap:.4});break;case`beamon`:o(`beam`,.9,{gap:.15});break;case`spring`:o(`spring`,1);break;case`rattle`:o(`rattle`,1);break;case`enter`:o(`enter`,e.b===`gnat`?.5:.9,{gap:.16,rate:{gnat:1.7,hauler:.6,howler:.5,warden:.75,sting:1.4,clamp:1.1,siphon:.85,welder:1.2,coremite:1.9,lancer:1.25,ring:.45,curtain:.4}[e.b]||1});break;case`comet`:o(`comet`,1,{gap:.2});break;case`shave`:o(`shave`,1,{gap:.09});break;case`jump`:o(`jump`,1);break;case`save`:this.play(`save`,{vol:1,fix:1});break;case`ready`:this.play(`ready`,{vol:.8,fix:1});break;case`deny`:this.play(`deny`,{fix:1});break;case`brink`:this.play(`brink`,{fix:1});break;case`pickup`:this.play(e.b===`crew`?`crew`:`pickup`,{fix:1});break;case`drop`:o(`drop`,.8,{gap:.3});break;case`death`:this.play(`death`);break;case`plate`:this.play(`plate`);break;case`prism`:o(`prism`,.8,{gap:.08});break;case`sing`:this.play(`sing`,{v:e.a,fix:1,gap:.05,pan:i});break;case`beat`:this.play(`beat`,{fix:1,vol:.9});break;case`cablewarn`:o(`cablew`,.8,{gap:.2});break;case`cableon`:o(`cable`,.8,{gap:.2});break;case`latched`:this.play(`latch`);break;case`shaken`:this.play(`goal`,{rate:1.3});break;case`latch`:o(`scrape`,.6);break;case`vent`:o(`comet`,.4,{gap:.6,rate:1.4});break;case`crack`:this.play(`metal`,{rate:.6}),this.play(`boom3`,{vol:.8});break;case`beep`:o(`warn`,.7,{rate:1.5,gap:.1});break;case`ship`:this.play(`ship`,{fix:1});break;case`secret`:this.play(`goal`,{fix:1});break;case`bosswarn`:this.play(`siren`,{fix:1});break;case`bossphase`:this.play(`boom3`);break;case`bossdying`:this.play(`boom3`,{vol:.8});break;case`bossdown`:this.play(`down`);break;case`towed`:this.play(`ship`,{rate:.8});break;case`lane`:this.play(`goal`,{rate:.8});break;case`chainlost`:this.play(`back`,{vol:.8,rate:.7});break;case`tear`:o(`metal`,1,{rate:.6}),o(`boom2`)}}},X={dev:`keys`,down:new Set,tap:new Set,nav:[],pads:[],out:[{},{}],hold:[!1,!1],mouse:{x:0,y:0,l:0,r:0,on:0},capture:null,playing:!1},x6=e=>{X.dev!==e&&(X.dev=e,document.body.dataset.dev=e)};addEventListener(`keydown`,e=>{if(X.capture){e.preventDefault();let t=X.capture;X.capture=null,t(e.code);return}if(e.repeat){!X.playing&&/Arrow/.test(e.code)&&X.nav.push(e.code.slice(5).toLowerCase()),/Space|Arrow|Tab/.test(e.code)&&e.preventDefault();return}x6(`keys`),X.down.add(e.code),X.tap.add(e.code);let t={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,KeyW:`up`,KeyS:`down`,KeyA:`left`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`,KeyP:`pause`}[e.code];t&&X.nav.push(t),/Space|Arrow|Tab|Enter|Backspace/.test(e.code)&&e.target.tagName!==`INPUT`&&e.preventDefault()}),addEventListener(`keyup`,e=>X.down.delete(e.code)),addEventListener(`blur`,()=>{X.down.clear(),X.mouse.l=X.mouse.r=0}),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(Math.abs(e.movementX)+Math.abs(e.movementY)>3&&x6(X.dev===`pad`||X.dev===`touch`?`keys`:X.dev),X.mouse.x=e.clientX,X.mouse.y=e.clientY,X.mouse.on=1)}),addEventListener(`mousedown`,e=>{e.button===0&&(X.mouse.l=1),e.button===2&&(X.mouse.r=1)}),addEventListener(`mouseup`,e=>{e.button===0&&(X.mouse.l=0),e.button===2&&(X.mouse.r=0)}),addEventListener(`contextmenu`,e=>e.preventDefault());var S6=[{turn:0,thrust:0,fire:0,jump:0},{turn:0,thrust:0,fire:0,jump:0}];addEventListener(`touchstart`,()=>x6(`touch`),{passive:!0});var C6=(e,t=.6)=>{if(p6.set.rumble&&(X.dev===`touch`&&navigator.vibrate&&navigator.vibrate(e),X.dev===`pad`))for(let n of navigator.getGamepads?.()||[])n?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:e*2,strongMagnitude:t,weakMagnitude:t*.7}).catch?.(()=>{})},w6=[{},{},{},{}],T6=0,E6=e=>{let t=X.dev;if(t===`pad`)return{turn:`Left stick`,thrust:`RT`,fire:`A`,jump:`X`}[e];if(t===`touch`)return{turn:`Left slider`,thrust:`Big button`,fire:`Cut button`,jump:`Jump button`}[e];let n=p6.set.keys.p1;return e===`turn`?eb(n.left[0])+` / `+eb(n.right[0]):eb(n[e][0])},eb=e=>(e||``).replace(/^Key|^Digit/,``).replace(`Arrow`,``).replace(`Space`,`Space`).replace(/(Shift|Control|Alt)(Left|Right)/,`$2 $1`)||`None`,tb=e=>document.querySelector(e),nb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r},rb=e=>Math.round(e).toLocaleString(`en-US`),ib=e=>Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`),Z=new class{constructor(){this.stack=[],this.i=0,this.items=[],this.memo={},this.pop=[],this.on={}}get open(){return this.items.length>0}show(e,t){this.name=e,this.arg=t;let n=tb(`#screen`);n.innerHTML=``,n.className=`on`,this.items=[],this.box=nb(`div`,`sc `+(e===`title`||e===`loadout`?`panel`:`full`)),n.append(this.box),this.wrap=this.box,this[`s_`+e](t),this.focus(Math.min(this.items.length-1,this.memo[e]||0),!0)}go(e,t){this.stack.push([this.name,this.arg]),this.memo[e]=0,this.show(e,t)}back(){let e=this.stack.pop();Y.play(`back`,{ui:1,fix:1}),e?this.show(...e):this.on.root&&this.on.root(this.name)}close(){tb(`#screen`).className=``,tb(`#screen`).innerHTML=``,this.items=[],this.stack=[],this.name=``}head(e){this.box.append(nb(`h1`,``,e))}scroll(){return this.wrap=nb(`div`,`scroll`),this.box.append(this.wrap),this.wrap}reg(e,t){t.e=e;let n=this.items.push(t)-1;return e.addEventListener(`pointerenter`,e=>e.pointerType===`mouse`&&this.focus(n)),e.addEventListener(`click`,r=>{this.focus(n);let i=e.getBoundingClientRect();t.lr&&!t.ok?t.lr(r.clientX<i.left+i.width*.72&&r.clientX>i.left+i.width*.5?-1:1):t.ok&&(Y.start(),Y.play(`ok`,{ui:1,fix:1}),t.ok())}),e}btn(e,t,n=``,r=``){let i=nb(`button`,`btn `+r,`<span>${e}</span>${n?`<small>${n}</small>`:``}`);return i.tabIndex=-1,this.wrap.append(i),this.reg(i,{ok:r.includes(`off`)?null:t})}row(e,t,n,r=``){let i=nb(`div`,`row`,`<span>${e}${r?`<br><small>${r}</small>`:``}</span><span class="v"></span>`),a=i.querySelector(`.v`),o=()=>a.innerHTML=t();return o(),this.wrap.append(i),this.reg(i,{lr:e=>{n(e),o(),Y.play(`move`,{ui:1}),g6(),this.on.set&&this.on.set()}})}pick(e,t,n,r,i=p6.set){return this.row(e,()=>`<em>&lsaquo;</em>${(n.find(e=>e[0]===i[t])||n[0])[1]}<em>&rsaquo;</em>`,e=>{let r=n.findIndex(e=>e[0]===i[t]);i[t]=n[(Math.max(0,r)+e+n.length)%n.length][0]},r)}slide(e,t,n,r,i,a){return this.row(e,()=>`<span class="meter"><i style="width:${(p6.set[t]-n)/(r-n)*100}%"></i></span>${Math.round(p6.set[t]*100)}%`,e=>{p6.set[t]=Math.round(Math.max(n,Math.min(r,p6.set[t]+e*i))*100)/100},a)}sw(e,t,n){return this.pick(e,t,[[!1,`Off`],[!0,`On`]],n)}focus(e,t){if(e<0||!this.items.length)return;this.items.forEach(e=>e.e.classList.remove(`foc`)),this.i=e,this.memo[this.name]=e;let n=this.items[e].e;n.classList.add(`foc`),n.scrollIntoView({block:`nearest`}),t||Y.play(`move`,{ui:1}),this.items[e].foc&&this.items[e].foc()}nav(e){if(!this.items.length)return;let t=this.items[this.i];if(e===`back`){if(this.name===`title`)return;this.back();return}if(e===`ok`){t.ok?(Y.play(`ok`,{ui:1,fix:1}),t.ok()):t.lr&&t.lr(1);return}if((e===`left`||e===`right`)&&t.lr){t.lr(e===`left`?-1:1);return}let n=t.e.getBoundingClientRect(),r=n.left+Math.min(60,n.width/2),i=n.top+n.height/2,a=-1,o=1e9;this.items.forEach((t,n)=>{if(n===this.i)return;let s=t.e.getBoundingClientRect(),c=s.left+Math.min(60,s.width/2)-r,l=s.top+s.height/2-i;if(!(e===`up`?l<-4:e===`down`?l>4:e===`left`?c<-4:c>4))return;let u=e===`up`||e===`down`?Math.abs(l)+Math.abs(c)*.35:Math.abs(c)+Math.abs(l)*3;u<o&&(o=u,a=n)}),a<0&&(e===`up`||e===`down`)&&(a=e===`up`?this.items.length-1:0),a>=0&&this.focus(a)}foot(){this.box.append(nb(`p`,`foot`,X.dev===`touch`?``:X.dev===`pad`?`<kbd>A</kbd> choose &nbsp; <kbd>B</kbd> back`:`<kbd>Enter</kbd> choose &nbsp; <kbd>Esc</kbd> back`))}s_title(){let e=h6();this.box.append(nb(`div`,`logo`,`<span data-t="ICEBREAKER">ICEBREAKER</span><span data-t="DRIFT">DRIFT</span>`)),e.run&&this.btn(`Continue`,()=>this.on.resume(e.run),`${this.zoneName(e.run.zone)}, ${rb(e.run.score)}`),this.btn(e.run?`New run`:`Play`,()=>this.on.play({mode:`campaign`})),this.btn(`Modes and loadout`,()=>this.go(`loadout`)),this.btn(`Goals`,()=>this.go(`goals`),`${e.done.length} of ${l.length}`),this.btn(`High scores`,()=>this.go(`scores`,`campaign`)),this.btn(`Settings`,()=>this.go(`settings`,0)),this.btn(`Saves`,()=>this.go(`slots`),e.name),this.btn(`Credits`,()=>this.go(`credits`)),window.desk&&this.btn(`Quit`,()=>window.desk.quit())}zoneName(e){return this.zones[e].name}s_loadout(){let e=h6(),t=this.lo||={mode:`campaign`,players:1,zone:0,one:!1};this.head(`Loadout`);let n=[[`campaign`,`Campaign`],[`endless`,`Endless`],[`score`,`Score Attack`],[`rush`,`Boss Rush`]],r=()=>this.show(`loadout`);this.scroll(),this.pick(`Mode`,`mode`,n,{campaign:`Five places, five bosses, one lane`,endless:`Mixed waves that never stop`,score:`Three minutes, same course every time`,rush:`Every mini boss and boss in a row`}[t.mode],t),this.items.at(-1).lr=(e=>t=>{e(t),r()})(this.items.at(-1).lr),this.pick(`Difficulty`,`diff`,[[`easy`,`Easy`],[`normal`,`Normal`],[`hard`,`Hard`],[`brutal`,`Brutal`]],{easy:`Slower, longer warnings, spare armour`,normal:`The way it was tuned`,hard:`They lead their shots`,brutal:`They flank, bluff and mix attacks`}[e.diff],e),this.items.at(-1).lr=(e=>t=>{e(t),_6(),r()})(this.items.at(-1).lr),this.pick(`Players`,`players`,[[1,`One`],[2,`Two, same screen`]],``,t);let i=Object.keys(d).filter(e=>y6(`cutter:`+e)),a=Object.keys(u).filter(e=>y6(`paint:`+e));this.pick(`Cutter`,`cutter`,i.map(e=>[e,d[e][0]]),i.length<4?`More cutters come from Goals`:d[e.cutter][1],e),this.pick(`Paint`,`paint`,a.map(e=>[e,u[e]]),a.length<9?`More paints come from Goals`:``,e),this.items.at(-1).lr=(e=>t=>{e(t),_6(),this.on.paint()})(this.items.at(-1).lr),t.mode===`campaign`&&(this.pick(`Start in`,`zone`,this.zones.slice(0,Math.max(1,e.open)).map((e,t)=>[t,e.name]),``,t),this.pick(`One credit`,`one`,[[!1,`Off`],[!0,`On`]],`No continues. Earns the badge`,t)),this.wrap=this.box,this.btn(`Launch`,()=>this.on.play({mode:t.mode,players:t.players,zone:t.mode===`campaign`?Math.min(t.zone,e.open-1):0,oneCredit:t.one&&t.mode===`campaign`})),this.memo.loadout??=this.items.length-1,this.foot()}s_goals(){let e=h6();this.head(`Goals`);let t=this.scroll();t.tabIndex=-1,l.forEach((n,r)=>{let i=e.done.includes(r),a=n.scope===`all`?Math.min(n.n,e.tot[n.stat]||0):null,o=n.win?n.win.startsWith(`paint`)?u[n.win.slice(6)]+` paint`:d[n.win.slice(7)][0]+` cutter`:``,s=nb(`div`,`goal`+(i?` d`:``),`<span>${n.t}</span><span>${i?o||`Done`:(o?o+` &nbsp; `:``)+(a!==null&&n.n>1?rb(a)+` / `+rb(n.n):``)}</span>`);t.append(s),r%6==0&&this.reg(s,{})}),e.logs.length&&(t.append(nb(`h1`,``,`Company logs`)),e.logs.sort().forEach(e=>{let n=nb(`div`,`goal d`,`<span>${s[e]}</span><span></span>`);t.append(n),this.reg(n,{ok:()=>Y.say(`log.`+e)})})),this.wrap=this.box,this.btn(`Back`,()=>this.back())}s_scores(e){this.head(`High scores`);let t=nb(`div`,`tabs`);this.box.append(t);for(let[n,r]of[[`campaign`,`Campaign`],[`endless`,`Endless`],[`score`,`Score Attack`],[`rush`,`Boss Rush`]]){let i=nb(`button`,n===e?`sel`:``,r);t.append(i),this.reg(i,{ok:()=>this.show(`scores`,n)})}let n=p6.scores[e]||[];this.box.append(n.length?nb(`table`,``,`<tr><th></th><th>Name</th><th>Score</th><th>Reached</th><th></th></tr>`+n.map((e,t)=>`<tr class="${e.id===this.lastId?`me`:``}"><td>${t+1}</td><td>${e.name}</td><td class="r">${rb(e.score)}</td><td>${e.at}</td><td>${e.diff}${e.badge?`, one credit`:``}</td></tr>`).join(``)):nb(`p`,``,`No runs yet. The first score you set goes here.`)),this.box.append(nb(`br`)),this.btn(`Back`,()=>this.back())}s_slots(){this.head(`Saves`),p6.slots.forEach((e,t)=>{this.btn(`Slot ${t+1}${p6.slot===t?`, in use`:``}`,()=>{p6.slot=t,p6.slots[t]||(p6.slots[t]=m6()),_6(),g6(),this.on.paint(),this.go(`name`,t)},e?`${e.name}, ${e.done.length} goals${e.run?`, run in progress`:``}`:`Empty`)}),this.box.append(nb(`p`,`foot`,`The game saves by itself at every wave. Each save keeps one backup.`)),this.foot()}s_name(e){let t=p6.slots[e];this.head(`Slot `+(e+1));let n=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 `,r=(t.name+`    `).slice(0,4).split(``);[0,1,2,3].forEach(e=>this.row(`Letter `+(e+1),()=>`<em>&lsaquo;</em>${r[e]===` `?`&middot;`:r[e]}<em>&rsaquo;</em>`,i=>{r[e]=n[(n.indexOf(r[e])+i+37)%37],t.name=r.join(``).trim()||`OREN`,_6()})),this.btn(`Use this save`,()=>{this.stack=[],this.show(`title`)}),this.btn(`Delete this save`,()=>this.go(`ask`,[`Delete slot `+(e+1)+`? This cannot be undone.`,`Delete`,()=>{v6(e),this.stack=[],this.memo={},this.show(`title`)}]),``,`warn`),this.foot()}s_ask([e,t,n]){this.head(e),this.btn(`Keep it`,()=>this.back()),this.btn(t,n,``,`warn`)}s_settings(e){this.head(`Settings`);let t=nb(`div`,`tabs`);if(this.box.append(t),[`Picture`,`Sound`,`Controls`,`Help`].forEach((n,r)=>{let i=nb(`button`,r===e?`sel`:``,n);t.append(i),this.reg(i,{ok:()=>{this.memo.settings=r,this.show(`settings`,r)}})}),this.scroll(),e===0&&(this.pick(`Detail`,`quality`,[[`auto`,`Automatic`],[`ultra`,`Ultra, up to 4K`],[`high`,`High, up to 1440p`],[`medium`,`Medium, 1080p`],[`low`,`Laptop, 720p`]]),this.sw(`Lower detail when it slows down`,`autoRes`),window.desk&&(this.pick(`Window`,`mode`,[[`full`,`Full screen`],[`borderless`,`Borderless`],[`window`,`Window`]]),this.sw(`Uncapped frame rate`,`uncap`,`Takes effect next time you start`)),this.slide(`Brightness`,`bright`,.6,1.6,.1),this.slide(`Screen shake`,`shake`,0,1,.1),this.slide(`Flashes`,`flash`,0,1,.1),this.sw(`Show my hit area`,`hitDot`),this.sw(`Edge markers`,`marks`)),e===1)for(let[e,t]of[[`Everything`,`master`],[`Music`,`music`],[`Effects`,`sfx`],[`Voices`,`voice`],[`Menus`,`menu`]])this.slide(e,t,0,1,.1);if(e===2){let e=(e,t,n)=>{let r=this.row(n,()=>p6.set.keys[e][t].map(eb).join(`, `),()=>{}),i=this.items.at(-1);i.lr=null,i.ok=()=>{r.querySelector(`.v`).textContent=`Press a key`,X.capture=n=>{n!==`Escape`&&(p6.set.keys[e][t]=[n]),g6(),this.show(`settings`,2)}}};for(let[t,n]of[[`left`,`Turn left`],[`right`,`Turn right`],[`thrust`,`Thrust`],[`fire`,`Fire`],[`jump`,`Emergency jump`]])e(`p1`,t,n);this.slide(`Turn speed`,`turn`,.6,1.6,.1),this.pick(`Thrust`,`hold`,[[!1,`Hold`],[!0,`Tap on, tap off`]]),this.sw(`Steer with the mouse`,`mouse`,`Left button cuts, right button thrusts`),this.sw(`Vibration`,`rumble`),this.slide(`Touch button size`,`touch`,.7,1.4,.1);for(let[t,n]of[[`left`,`Player two, left`],[`right`,`Player two, right`],[`thrust`,`Player two, thrust`],[`fire`,`Player two, fire`],[`jump`,`Player two, jump`]])e(`p2`,t,n);this.btn(`Put the keys back`,()=>{p6.set.keys=JSON.parse(JSON.stringify(f6)),g6(),this.show(`settings`,2)})}e===3&&(this.slide(`Game speed`,`speed`,.6,1,.1),this.sw(`Slow down at the last second`,`brink`),this.sw(`Smaller hit area`,`smallHit`),this.sw(`Cut by itself`,`autoFire`,`With mouse steering, the game plays one-handed`),this.pick(`Ship slows by itself`,`driftHelp`,[[0,`Off`],[.5,`A little`],[1.2,`A lot`]]),this.sw(`Hints`,`hints`),this.sw(`Story scenes`,`scenes`),this.pick(`Subtitle size`,`subs`,[[1,`Normal`],[1.35,`Large`],[1.8,`Very large`]])),this.wrap=this.box,this.btn(`Back`,()=>this.back()),this.memo.settings??=e}s_pause(){this.head(`Paused`),this.btn(`Keep flying`,()=>this.on.unpause()),this.btn(`Settings`,()=>this.go(`settings`,0)),this.btn(`Restart this wave`,()=>this.on.restart(),`From the last save point`),this.btn(`Save and leave`,()=>this.on.leave(),`You come back to this wave`),this.box.append(nb(`p`,`foot`,[`turn`,`thrust`,`fire`,`jump`].map(e=>`<kbd>${E6(e)}</kbd> ${{turn:`turn`,thrust:`thrust`,fire:`cut`,jump:`emergency jump`}[e]}`).join(` &nbsp; `)))}s_cont(e){this.head(`Out of ships`),this.box.append(nb(`p`,``,`Score ${rb(e.score)}. A continue keeps you right here and halves it.`),nb(`br`)),this.btn(`Continue`,()=>this.on.cont(),e.continues>50?``:e.continues+` left`,e.continues>0?``:`off`),this.btn(`Finish the run`,()=>this.on.finish())}s_result(e){this.head(e.title);let t=nb(`div`,`cols`),n=nb(`div`),r=nb(`div`);n.append(nb(`p`,``,e.line),nb(`div`,`big`,rb(e.score))),e.rank===0?n.append(nb(`p`,``,`<kbd>New record</kbd>`)):e.rank>0&&n.append(nb(`p`,``,`Number ${e.rank+1} on this PC's table`)),n.append(nb(`div`,`stat`,[[`Best chain`,rb(e.stat.bestChain)],[`Rocks cut`,rb(e.stat.rocks)],[`Clean cuts`,rb(e.stat.clean)],[`Last-second saves`,e.stat.saves],[`Shaves`,e.stat.shaves],[`Time adrift`,ib(e.stat.drift)],[`Crew scooped up`,e.stat.crew||0],[`Time`,ib(e.time)]].map(e=>`<span>${e[0]}</span><b>${e[1]}</b>`).join(``))),e.goals.length&&r.append(nb(`p`,``,`<kbd>Goals met</kbd>`),...e.goals.slice(0,7).map(e=>nb(`div`,`goal d`,`<span>${e.t}</span><span></span>`))),t.append(n,r),this.box.append(t),e.next&&this.btn(`Fly it again, faster`,()=>this.on.loop(),e.next),this.btn(`Again`,()=>this.on.again()),this.btn(`Title`,()=>this.on.title())}s_credits(){this.head(`Credits`),this.scroll().append(nb(`p`,``,`<b style="font:400 1.5em var(--mono)">Icebreaker Drift</b><br>Produced by Jack Orville Rose Jr`),nb(`br`),nb(`table`,``,Object.values(i).map(e=>`<tr><td>${e.name}</td><td>${e.kind===`wren`?`a small plush otter`:`a plush `+e.kind}</td></tr>`).join(``)),nb(`br`),nb(`p`,``,`Models, textures, music, sound effects, story and levels were made for this game.<br>Voices: spoken by the Kokoro voice model, Apache License 2.0.<br>Drawing library: three.js, MIT License.<br>Fonts: Share Tech Mono and IBM Plex Sans, SIL Open Font License.<br>The full license texts are in LICENSES.txt.`)),this.wrap=this.box,this.box.append(nb(`br`)),this.btn(`Back`,()=>this.back())}hud(e,t,n){tb(`#hud`).hidden=!e,tb(`#hTime`).hidden=!n,tb(`#touch`).hidden=!e,tb(`#touch`).className=t?`duo`:``,this.last={},e||(this.hint(null),tb(`#banner`).hidden=!0,tb(`#warnb`).hidden=!0,this.pop.forEach(e=>e.t=9))}num(e,t,n){if(this.last[e]===t)return;let r=this.last[e]!==void 0;this.last[e]=t;let i=tb(e);i.firstChild.innerHTML=n??t,r&&(i.classList.remove(`glow`),i.offsetWidth,i.classList.add(`glow`))}tick(e,t){let n=Math.floor(e.chain);this.num(`#hScore`,rb(e.score)),this.num(`#hChain`,n<2?``:n,n<2?``:`${n}${e.mult>1?` <i>x${e.mult}</i>`:``}`),tb(`#hChain`).style.opacity=n<2?0:.3+.7*Math.min(1,e.chainT/1.2),this.num(`#hShips`,e.lives),e.dir.left!==void 0&&(tb(`#hTime`).textContent=ib(Math.max(0,Math.ceil(e.dir.left))))}label(e,t,n,r=``){let i=this.pop.find(e=>e.t>=1);i||(this.pop.length>13?i=this.pop.reduce((e,t)=>e.t>t.t?e:t):(i={e:nb(`span`)},tb(`#pops`).append(i.e),this.pop.push(i))),i.e.textContent=n,i.e.className=r,i.x=e,i.y=t,i.t=0,i.k=r?.8:1.4}pops(e){for(let t of this.pop)t.t>=1?t.e.style.opacity!==`0`&&(t.e.style.opacity=`0`):(t.t+=e*t.k,t.e.style.transform=`translate(${t.x}px,${t.y-t.t*34}px) translate(-50%,-50%) scale(${1+Math.max(0,.18-t.t)*2})`,t.e.style.opacity=String(Math.min(1,(1-t.t)*2.4)))}banner(e,t=``,n=!1){let r=tb(`#banner`);r.hidden=!1,r.className=n?`sm`:``,r.innerHTML=`<h2>${e}</h2><p>${t}</p>`,r.style.animation=`none`,r.offsetWidth,r.style.animation=``,clearTimeout(this.bt),this.bt=setTimeout(()=>r.hidden=!0,n?2e3:3200)}warn(e){let t=tb(`#warnb`);t.hidden=!1,t.querySelector(`h2`).textContent=e,clearTimeout(this.wt),this.wt=setTimeout(()=>t.hidden=!0,3400)}hint(e,t){let n=tb(`#hint`);n.hidden=!e,e&&(n.innerHTML=`<kbd>${e}</kbd>${t}`)}toast(e,t=``){let n=nb(`div`,``,`${e}${t?`<small>${t}</small>`:``}`);tb(`#toast`).append(n),setTimeout(()=>n.remove(),4200)}radio(e,t){let n=tb(`#radio`);return e?(n.hidden=!1,n.style.setProperty(`--sub`,p6.set.subs),n.querySelector(`b`).textContent=i[e]?i[e].name:`Company log`,n.querySelector(`span`).textContent=t,tb(`#pic`).getBoundingClientRect()):(n.hidden=!0,null)}},ab=e=>document.querySelector(e),ob=1/120,sb={CONFIG:e,CREW:t,ZONES:n,ENDLESS:r},Q=null,cb=`boot`,lb=0,ub=0,db=0,fb=0,pb=null,mb=null,hb=null,gb=[],_b=null,vb=-1,yb=0,bb={},xb=0,Sb=null,Cb=0,wb=null,$=new r6(ab(`#view`));Z.zones=sb.ZONES;var Tb=new URLSearchParams(location.search),Eb=matchMedia(`(pointer:coarse)`).matches;Eb&&(X.dev=document.body.dataset.dev=`touch`);function e8(){let e=p6.set;Object.assign($.opt,{quality:e.quality===`auto`?Eb?`phone`:Math.max(innerWidth,innerHeight)*devicePixelRatio>2600?`ultra`:`high`:e.quality,autoRes:e.autoRes,bright:e.bright,shake:e.shake,flash:e.flash,hitDot:e.hitDot,marks:e.marks}),Tb.get(`q`)&&($.opt.quality=Tb.get(`q`)),Y.vol(),document.documentElement.style.setProperty(`--ts`,e.touch),$.post&&$.resize(),window.desk&&e.mode!==e8.m&&(e8.m=e.mode,window.desk.mode(e.mode))}function t8(e){let t=a[e];t&&gb.push(...t.map(([t,n],r)=>({w:t,t:n,id:e+`.`+r}))),gb.length>5&&gb.splice(0,gb.length-5)}var n8=()=>{gb=[],_b=null,Z.radio(null),$.pk=null,Y.hush()};function r8(e,t){if(!p6.set.scenes||!o[e]){t();return}Z.close(),Z.hud(!1),n8();let n=o[e].shots,r=0;pb={id:e,shots:n.map(t=>({...t,lines:t.lines.map(([t,n])=>({w:t,t:n,id:e+`.`+r++}))})),i:-1,then:t,t:0,skip:0},cb=`scene`,document.body.className=`scene`,ab(`#skip`).hidden=!1,ab(`#skip`).textContent=X.dev===`touch`?`Tap to skip`:X.dev===`pad`?`B: skip`:`Esc: skip`,i8()}function i8(){pb.i++;let e=pb.shots[pb.i];e?($.setZone(e.set,0),pb.li=-1,pb.t=0,pb.dur=e.lines.reduce((e,t)=>e+(p[t.id]||2)+.55,1.2),pb.wait=.8,Y.music(pb.id.startsWith(`end`)?`victory`:`menu`),$.fade=0):a8()}function a8(){let e=pb.then;pb=null,document.body.className=``,ab(`#skip`).hidden=!0,n8(),$.fade=0,e()}function o8(e){(hb={difficulty:h6().diff,cutter:h6().cutter,seed:Math.random()*1e9|0,...e}).mode===`score`&&(hb.seed=7777);let t=()=>{s8(hb)};hb.mode===`campaign`&&!hb.step&&!hb.zone&&!hb.loop&&!h6().seen.opening?(h6().seen.opening=1,_6(),r8(`opening`,t)):t()}function s8(e){let t=p6.set;ab(`#pic`).hidden=!1,Q=new ye(sb,{...e,turnSpeed:t.turn,brink:t.brink,smallHit:t.smallHit,driftHelp:t.driftHelp,god:Tb.has(`god`)}),bb={},mb=null,Z.close(),Z.hud(!0,Q.players.length>1,e.mode===`score`),cb=`play`,document.body.className=`play`,X.playing=!0,X.hold=[!1,!1],$.cx=$.cy=0,$.h=34,$.paint(0,h6().paint),$.dark=$.darkTo=0,n8(),vb=p6.set.hints&&!h6().seen.hints&&e.mode===`campaign`?0:-1,yb=0,m8()}function c8(){return{...Q.stat,bestChain:Math.floor(Q.bestChain),score:Q.score,cleanWaves:Q.stat.deaths?0:Q.stat.waves,attack:Q.dir.mode===`score`?Q.score:0,endless:Q.dir.mode===`endless`?Q.dir.k+1:0}}var l8=e=>{let t=function(){let e={},t=Q.stat;for(let n in t)e[n]=t[n]-(bb[n]||0),bb[n]=t[n];return e}();Object.assign(t,e);let n=function(e,t){let n=h6(),r=[];for(let e in t)n.tot[e]=(n.tot[e]||0)+t[e];return l.forEach((t,i)=>{n.done.includes(i)||(t.scope===`run`?e[t.stat]||0:n.tot[t.stat]||0)>=t.n&&(n.done.push(i),r.push(t))}),r}(c8(),t);for(let e of n)Z.toast(e.t,`Goal met`),Y.play(`goal`,{ui:1,fix:1,gap:.6});return _6(),n};function u8(e,t){let n=h6(),r=Q.dir.mode,i={};e&&r===`campaign`&&(i.wins=1,t&&(i.tows=1),[`hard`,`brutal`].includes(hb.difficulty)&&(i.winHard=1),hb.difficulty===`brutal`&&(i.winBrutal=1),!Q.usedContinue&&!hb.zone&&(i.winOne=1,n.badge=1),hb.loop&&(i.winLoop=1)),e&&r===`rush`&&(i.rush=1,Q.dir.elapsed<360&&(i.rushFast=1));let a=n.done.length;l8(i);let o=n.done.slice(a).map(e=>e);n.run=null,_6();let s=r===`campaign`?e?`Lane open`:sb.ZONES[Q.dir.zone].name:r===`endless`?`Wave `+(Q.dir.k+1):r===`rush`?e?ib(Q.dir.elapsed):`Fight `+(Q.dir.i+1):`Wave `+(Q.dir.k+1),c={id:Date.now(),name:n.name,score:Q.score,at:s,diff:hb.difficulty[0].toUpperCase()+hb.difficulty.slice(1),badge:e&&r===`campaign`&&!Q.usedContinue},l=Q.score>0?function(e,t){let n=p6.scores[e]||(p6.scores[e]=[]);return n.push(t),n.sort((e,t)=>t.score-e.score),n.length=Math.min(n.length,8),d6(`scores`,p6.scores),n.indexOf(t)}(r,c):-1;Z.lastId=c.id;let u=o.map(e=>({t:Z.goalText(e)})),d={title:e?r===`rush`?`Rush cleared`:`Lane open`:r===`score`?`Time`:`Run over`,line:s,score:Q.score,rank:l,stat:c8(),time:Q.dir.elapsed,goals:u,next:e&&r===`campaign`?[`Night`,`Storm`,`Clear`][(hb.loop||0)%3]+` version`:``},f={score:Q.score,lives:Q.lives,level:Q.players[0].level,cutter:Q.players[0].weapon,players:Q.players.length},p=()=>{cb=`menu`,X.playing=!1,document.body.className=``,Z.hud(!1),n8(),$.setZone(e?5:Q.dir.zone,0),$.fade=1,Y.music(e?`victory`:`menu`),Z.stack=[],Z.show(`result`,d),Sb=f};X.playing=!1,Y.thrust(0),e&&r===`campaign`?r8(t?`endTow`:`endAlone`,p):p()}Z.goalText=e=>l[e].t;var d8=()=>{Q=null,cb=`menu`,X.playing=!1,document.body.className=``,Z.hud(!1),n8(),Y.thrust(0),Z.stack=[],$.setZone(0,0),$.fade=1,Y.music(`menu`),Z.show(`title`)},f8=()=>{cb!==`play`||Q.over||Q.waiting||(cb=`pause`,X.playing=!1,document.body.className=``,Y.thrust(0),Y.play(`back`,{ui:1,fix:1}),Z.stack=[],Z.memo.pause=0,Z.show(`pause`),ab(`#touch`).hidden=!0)},p8=()=>{Z.close(),cb=`play`,X.playing=!0,document.body.className=`play`,ab(`#touch`).hidden=!1,ub=performance.now(),lb=0};function m8(){let e=$.h*$.asp;for(let t=0;t<Q.evN;t++){let n=Q.ev[t];switch($.event(n,Q),Y.event(n,Q,Q.dx(n.x-$.cx),e),n.type){case`say`:t8(n.b);break;case`zone`:{let e=n.a;if(n.b)$.setZone(e,n.c),Y.music(sb.ZONES[e].id);else if(Q.dir.mode===`campaign`){let t=h6();t.open=Math.max(t.open,e+1),l8({});let r=`s`+e;if(e>0&&!(t.seen[r]>2)){t.seen[r]=(t.seen[r]||0)+1;let n=Q;pb=null,wb=()=>r8(r,()=>{Q=n,cb=`play`,X.playing=!0,document.body.className=`play`,ab(`#pic`).hidden=!1,$.setZone(e,Q.dir.loop),Y.music(sb.ZONES[e].id),Z.hud(!0,Q.players.length>1),$.fade=0,lb=0}),cb=`hold`}else $.setZone(e,n.c),Y.music(sb.ZONES[e].id)}else $.setZone(e,0),Y.music(sb.ZONES[e].id),Z.banner(sb.ZONES[e].name,``,!0);break}case`title`:Z.banner(n.b,n.c);break;case`wave`:Z.banner(n.b,``,!0);break;case`bosswarn`:Z.warn(n.b),Y.mood(0),t8({toll:`x`,choir:`x`}[n.c]||`x`);break;case`boss`:Y.music(`boss`);break;case`bossdown`:Y.music(sb.ZONES[Q.dir.zone].id),fb=.2,Cb=1.1,C6(200,1);break;case`bossphase`:fb=.1,C6(90);break;case`escape`:Y.music(`boss`),Z.banner(`Get out`,`Fly right. Stay ahead of the fire`,!1);break;case`lane`:Y.music(`victory`),Z.banner(`Lane open`);break;case`hint`:Q.gasHint||(Q.gasHint=1,t8(`veil.hint`));break;case`checkpoint`:mb=Q.dir.snapshot(),mb.difficulty=hb.difficulty,Q.dir.mode!==`score`&&Q.t>.5&&(h6().run=mb,l8({}));break;case`log`:{let e=h6();e.logs.includes(n.a)||e.logs.push(n.a),gb.push({w:``,t:s[n.a],id:`log.`+n.a}),Z.toast(`Company log found`,sb.ZONES[n.a].name);break}case`secret`:Z.toast(`Something drifts loose nearby`);break;case`out`:if(cb=`cont`,X.playing=!1,document.body.className=``,Y.thrust(0),Z.stack=[],Z.memo.cont=0,Q.continues>0)Z.show(`cont`,Q);else{Q.giveUp(),u8(!1);return}ab(`#touch`).hidden=!0;break;case`over`:if(cb!==`menu`){u8(Q.won);return}break;case`won`:u8(!0,n.a);return;case`death`:fb=.12,C6(160,1);break;case`plate`:C6(80);break;case`kill`:n.a>1.4&&(fb=Math.max(fb,.04));break;case`save`:C6(40,.4),vb===4&&h8();break;case`latched`:Z.hint(E6(`turn`),`Spin! Shake it off`),yb=-9;break;case`shaken`:Z.hint(null);break;case`ship`:Z.toast(`Extra ship`);break;case`pop`:{let t=(Q.dx(n.x-$.cx)/e+.5)*innerWidth,r=(.5-Q.dy(n.y-$.cy)/$.h)*innerHeight,i=String(n.a),a=n.b.toLocaleString(`en-US`);i===`save`?Z.label(t,r-40,`SAVE  `+a,`big gold`):i===`shave`?Z.label(t,r-26,`shave `+a):i===`clean`?Z.label(t,r,`clean `+a):i===`num`?Z.label(t,r,a):i===`shaken`?Z.label(t,r-40,`SHAKEN OFF  `+a,`big gold`):i===`crew`?Z.label(t,r-24,`crew aboard `+a,`gold`):i===`tow`?Z.label(t,r-40,`TOW LINE ON  `+a,`big gold`):i.startsWith(`pick:`)&&Z.label(t,r-30,{wide:`FAN`,strong:`LONG CUT`,homing:`SEEKERS`,cut:`WEDGE`,plate:`ARMOUR`,cell:`JUMP CELL`,log:`COMPANY LOG`,ship:`SHIP`}[i.slice(5)]||``,`big`)}}}}function h8(){vb++,yb=0,vb>=f.length&&(vb=-1,Z.hint(null),h6().seen.hints=1,_6())}function g8(){if(!Y.cur||Y.cur.lay.length<3)return;let e=0;Q.focus();for(let t=0;t<Q.foes.n;t++)e+=1.5;e+=Q.eshots.n*.12+Q.rocks.n*.07;let t=Q.players.some(e=>e.near<.8);g8.v=(g8.v||0)+((Q.calm?0:e+(t?2:0))-(g8.v||0))*.02,Y.mood(Q.dir.stage===`mini`||g8.v>6?2:+(g8.v>1.6))}function _8(e){requestAnimationFrame(_8);let t=e-ub;ub=e;let n=Math.min(.1,t/1e3);db+=n,xb+=(1e3/Math.max(1,t)-xb)*.05,v8(n),cb===`play`&&$.tune(t),Tb.has(`fps`)&&(ab(`#toast`).textContent=Math.round(xb)+` fps, `+Math.round($.auto*100)+`%, `+$.r.info.render.calls+` calls`)}function v8(e){if(wb){let e=wb;wb=null,e()}let t=function(e,t,n){let r=p6.set,i=[...navigator.getGamepads?.()||[]].filter(e=>e&&e.connected&&e.buttons.length>3);X.pads=i,i.forEach((e,n)=>{let r=t=>!!(e.buttons[t]&&(e.buttons[t].pressed||e.buttons[t].value>.4)),i=w6[n]||(w6[n]={}),a=e.axes[0]||0,o=e.axes[1]||0,s={ok:r(0),back:r(1),x:r(2),pause:r(9),up:r(12)||o<-.55,down:r(13)||o>.55,left:r(14)||a<-.55,right:r(15)||a>.55,any:Math.abs(a)>.3||e.buttons.some(e=>e.pressed)};s.any&&x6(`pad`);for(let e of[`ok`,`back`,`pause`,`up`,`down`,`left`,`right`])s[e]&&!i[e]&&(X.nav.push(e),T6=.4);if(!X.playing)for(let e of[`up`,`down`,`left`,`right`])s[e]&&i[e]&&(T6-=t)<=0&&(T6=.1,X.nav.push(e));s.jumpTap=s.x&&!i.x,w6[n]=s,e._n=s});for(let t=0;t<2;t++){let a=X.out[t],o=t===0?r.keys.p1:r.keys.p2,s=e>1,c=e=>o[e].some(e=>X.down.has(e)&&!(s&&t===0&&/Arrow/.test(e))),l=e=>o[e].some(e=>X.tap.has(e)),u=+!!c(`left`)-!!c(`right`),d=+!!c(`thrust`),f=c(`fire`),p=l(`jump`);a.aim=null;let m=s?i[i.length>1?t:t===1?0:9]:i[0];if(m&&m._n&&(t===0||s)){let e=Math.abs(m.axes[0])>.16?m.axes[0]:0,t=m._n,n=+!!m.buttons[14]?.pressed-!!m.buttons[15]?.pressed;u+=n-Math.sign(e)*Math.abs(e)**1.4;let r=Math.max(m.buttons[7]?.value||0,m.buttons[6]?.value||0);d=Math.max(d,r>.08?r:0),f||=m.buttons[0]?.pressed,p||=t.jumpTap}if(X.dev===`touch`&&(u+=S6[t].turn,d=Math.max(d,S6[t].thrust),f||=!!S6[t].fire,S6[t].jumpTap&&(p=!0,S6[t].jumpTap=0)),r.mouse&&t===0&&X.dev===`keys`&&X.mouse.on&&n){let e=n();e&&(a.aim=Math.atan2(-(X.mouse.y-e.y),X.mouse.x-e.x),f||=!!X.mouse.l,d=Math.max(d,X.mouse.r))}r.hold&&(d>.5&&!a.was&&(X.hold[t]=!X.hold[t]),a.was=d>.5,d=+!!X.hold[t]),r.autoFire&&(f=!0),a.turn=Math.max(-1,Math.min(1,u)),a.thrust=d,a.fire=f,a.jump=p}return X.tap.clear(),X.out}(Q?Q.players.length:1,e,Q&&(()=>{let e=Q.players[0];return{x:(Q.dx(e.x-$.cx)/($.h*$.asp)+.5)*innerWidth,y:(.5-Q.dy(e.y-$.cy)/$.h)*innerHeight}}));$.fade=Math.min(1,($.fade??1)+e*1.6),$.talk=Y.level();for(let e of X.nav.splice(0))cb===`play`?(e===`back`&&X.dev!==`pad`||e===`pause`)&&f8():cb===`scene`?(e===`back`||e===`ok`||e===`pause`)&&a8():Z.open&&(e===`pause`&&cb===`pause`?p8():e!==`pause`&&(Y.start(),Z.nav(e)));if(cb===`scene`&&pb)(function(e){let t=pb.shots[pb.i];if(pb.t+=e,pb.wait-=e,pb.wait<=0){pb.li++;let e=t.lines[pb.li];if(!e){i8();return}pb.wait=(p[e.id]||2)+.55,pb.who=i[e.w].kind;let n=t.cam===`pilot`&&e.w===`oren`||t.cam===`crew`;Z.radio(e.w,e.t),ab(`#pic`).hidden=n,$.pk=n?null:{kind:i[e.w].kind,rect:ab(`#pic`).getBoundingClientRect()},Y.say(e.id)}$.stage(t.cam,e,db,{u:Math.min(1,pb.t/pb.dur),who:pb.who,tow:pb.id===`endTow`,wave:pb.t>pb.dur*.55})})(e);else if(cb===`play`){if(fb>0)fb-=e;else{let n=p6.set.speed;Cb>0&&(Cb-=e,n*=.35),lb+=e*n;let r=0;for(;lb>=ob&&cb===`play`&&r++<14;)if(Q.step(ob,t),t[0].jump=t[1].jump=!1,lb-=ob,m8(),!Q)return;r>=14&&(lb=0)}if(cb===`play`){(function(e){if(_b&&(_b.left-=e,_b.left<=0&&(_b=null,Z.radio(null),$.pk=null)),!_b&&gb.length){_b=gb.shift();let e=p[_b.id]||2.4;_b.left=Math.max(1.5,e+.35);let t=Z.radio(_b.w,_b.t);$.pk=i[_b.w]?{kind:i[_b.w].kind,rect:t}:null,Y.say(_b.id)}})(e),function(e,t){if(vb<0)return;yb+=e;let n=Q.players[0],[r,i]=f[vb];yb<1.2?Z.hint(null):(Z.hint(E6(r===`drift`?`fire`:r),i),(yb>2.6&&(r===`turn`&&t[0].turn||r===`thrust`&&t[0].thrust||r===`fire`&&t[0].fire||r===`drift`&&n.drift&&t[0].fire)||yb>11)&&h8())}(e,t),Z.tick(Q,e),g8();let n=Q.players[0];Y.thrust(n.alive?n.thrust:0),!n.latch&&vb<0&&!ab(`#hint`).hidden&&Z.hint(null)}Z.pops(e),Q&&$.draw(Q,cb===`play`&&fb<=0?e:0,cb===`play`?lb:0,db)}else Q&&(cb===`pause`||cb===`cont`||cb===`hold`)?$.draw(Q,0,0,db):$.stage(Z.name===`loadout`?`ship`:Z.name===`result`&&$.zone===5?`lane`:`title`,e,db,{u:db*.02%1})}Object.assign(Z.on,{play:e=>o8(e),resume:e=>o8({...e,resume:1}),unpause:p8,restart:()=>{let e=mb||Q.dir.snapshot();s8({...hb,...e})},leave:()=>{mb&&(h6().run=mb),l8({}),d8()},cont:()=>{Q.useContinue(),p8()},finish:()=>{Q.giveUp(),u8(!1)},again:()=>{let{step:e,wave:t,score:n,lives:r,level:i,contLeft:a,usedContinue:o,elapsed:s,loop:c,resume:l,...u}=hb;o8({...u,zone:u.mode===`campaign`&&!l?u.zone:0})},loop:()=>{o8({...hb,...Sb,zone:0,step:0,loop:(hb.loop||0)+1,elapsed:0})},title:d8,set:e8,paint:()=>$.paint(0,h6().paint),root:e=>{e===`pause`?p8():(e===`result`||e!==`cont`)&&d8()}}),async function(){let e=0,t=()=>(e++,ab(`#bar`).style.width=Math.min(100,e/17*100)+`%`,new Promise(e=>setTimeout(e,0)));if(window.desk)try{for(let e of window.desk.mods())b(sb,e)}catch(e){console.warn(`mod skipped`,e)}e8(),await $.load(Eb||Tb.has(`small`),t),e8(),await $.warm(),function(e){e.innerHTML=``;for(let t=0;t<2;t++){let n=document.createElement(`div`);n.className=`tp p`+t,n.innerHTML=`<div class="tslide"><i></i></div><button class="tb thrust" data-k="thrust" aria-label="Thrust"></button><button class="tb fire" data-k="fire" aria-label="Fire"></button><button class="tb jump" data-k="jump" aria-label="Emergency jump"></button>`+(t?``:`<button class="tpause" aria-label="Pause"></button>`),e.append(n);let r=n.querySelector(`.tslide`),i=r.firstChild,a=null,o=e=>{let n=r.getBoundingClientRect(),a=(e.clientX-(n.left+n.width/2))/(n.width/2)*1.25;t&&(a=-a),a=Math.max(-1,Math.min(1,a)),S6[t].turn=Math.abs(a)<.1?0:-Math.sign(a)*Math.abs(a)**1.2,i.style.left=50+a*42+`%`};r.addEventListener(`pointerdown`,e=>{x6(`touch`),a=e.pointerId,r.setPointerCapture(a),o(e),e.preventDefault()}),r.addEventListener(`pointermove`,e=>{e.pointerId===a&&o(e)});let s=e=>{e.pointerId===a&&(a=null,S6[t].turn=0,i.style.left=`50%`)};r.addEventListener(`pointerup`,s),r.addEventListener(`pointercancel`,s),n.querySelectorAll(`.tb`).forEach(e=>{let n=e.dataset.k;e.addEventListener(`pointerdown`,r=>{x6(`touch`),e.setPointerCapture(r.pointerId),S6[t][n]=1,e.classList.add(`on`),n===`jump`&&(S6[t].jumpTap=1),r.preventDefault()});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,()=>{S6[t][n]=0,e.classList.remove(`on`)})});let c=n.querySelector(`.tpause`);c&&c.addEventListener(`click`,()=>X.nav.push(`pause`))}}(ab(`#touch`)),addEventListener(`resize`,()=>$.resize()),addEventListener(`pointerdown`,()=>{Y.start()}),addEventListener(`keydown`,()=>Y.start()),ab(`#screen`).addEventListener(`pointerdown`,()=>Y.start()),addEventListener(`pointerup`,e=>{cb===`scene`&&e.pointerType!==`mouse`&&a8()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(f8(),Y.pause(!0)):(Y.pause(!1),ub=performance.now())}),Tb.get(`zone`)||Tb.get(`step`)||Tb.get(`mode`)?s8(hb={mode:Tb.get(`mode`)||`campaign`,difficulty:`normal`,cutter:`cut`,seed:+(Tb.get(`seed`)||5),zone:+(Tb.get(`zone`)||0),step:+(Tb.get(`step`)||0),players:+(Tb.get(`p`)||1),level:+(Tb.get(`lv`)||1),loop:+(Tb.get(`loop`)||0)}):d8(),ab(`#boot`).style.opacity=0,setTimeout(()=>ab(`#boot`).remove(),500),window.__ib={get sim(){return Q},get state(){return cb},view:$,tick:v8,ui:Z,scene:r8,S:p6,title:d8,finish:u8,run(e,t){$.skip=!0;for(let n=0;n<e*30;n++)t&&t(Q,n),v8(1/30);$.skip=!1;for(let e=0;e<2;e++)v8(1/60)}},Tb.has(`still`)||(ub=performance.now(),requestAnimationFrame(_8))}().catch(e=>{console.error(e),ab(`#boot`).innerHTML=`<p style="max-width:32em;padding:1em">The picture could not start. This game needs WebGL 2. Update your graphics driver or browser, then try again.</p>`});