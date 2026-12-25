var oo=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)oo(n,r,{get:e[r],enumerable:!0});return t&1||oo(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},gs={step:.008333333,player:{speed:4.5,accel:60,radius:.32,hitRadius:.2,dodgeDist:4,dodgeTime:.3,dodgeInv:.26,dodgeCd:.95,invAfterHit:1.6,invAfterDeath:2.6,downTime:1.1,bootStep:.05,bootMax:4,aimAssist:.16,magnet:1.9},tools:{rivet:{spd:17,range:15,levels:[{rate:8,dmg:1,n:1,arc:0},{rate:8.5,dmg:1.3,n:1,arc:0},{rate:9,dmg:.95,n:2,arc:.05},{rate:10,dmg:1.1,n:2,arc:.05},{rate:11,dmg:1,n:3,arc:.1}]},fan:{spd:14,range:8.5,levels:[{rate:5,dmg:.75,n:3,arc:.5},{rate:5.4,dmg:.85,n:3,arc:.5},{rate:5.6,dmg:.8,n:5,arc:.8},{rate:6,dmg:.9,n:5,arc:.8},{rate:6.4,dmg:.9,n:7,arc:1.05}]},slug:{spd:20,range:19,levels:[{rate:2.6,dmg:3.6,n:1,arc:0,pierce:2},{rate:2.8,dmg:4.2,n:1,arc:0,pierce:2},{rate:3,dmg:4.8,n:1,arc:0,pierce:3},{rate:3.2,dmg:5.6,n:1,arc:0,pierce:4},{rate:3.5,dmg:6.2,n:1,arc:0,pierce:5}]},seeker:{spd:11,range:16,levels:[{rate:5,dmg:1.1,n:1,arc:0,home:5},{rate:5.4,dmg:1.25,n:1,arc:0,home:5.5},{rate:5.6,dmg:.95,n:2,arc:.5,home:6},{rate:6,dmg:1.05,n:2,arc:.5,home:6.5},{rate:6.4,dmg:1,n:3,arc:.8,home:7}]}},chain:{hold:2,max:8,step:3},pot:{perSec:40,power:1.35,sphereMul:3,nearMul:2,nearDist:2.6,washer:15,clearBase:100},drops:{every:46,pool:{rivet:3,fan:3,slug:3,seeker:3,boots:2,snooze:3,seam:4}},sphere:{warn:1.6,speed:2.3,accelPerSec:.17,maxSpeed:5.4,turn:2.6,radius:.8,crushMul:2},bell:{base:26,perEnemy:1.3,afterClear:3.2,min:16},extraLife:{first:15e3,every:4e4},hazards:{belt:1.7,press:{warn:.75,hold:.45},slag:{hot:4.6,warn:.9,cool:3.6},gate:{on:2.2,off:2,warn:.5},override:{time:6,cool:16,stun:2.6},rock:{every:2.4,warn:1.05,r:.95}},difficulty:{easy:{lives:5,seams:3,spd:.85,shot:.8,wind:1.35,cd:1.35,tokens:2,lead:0,bell:1.35,sphere:.85,score:.7,flank:0,dodge:0,revenge:0,continues:99,drop:1.3},normal:{lives:3,seams:2,spd:1,shot:1,wind:1,cd:1,tokens:3,lead:0,bell:1,sphere:1,score:1,flank:0,dodge:0,revenge:0,continues:5,drop:1},hard:{lives:3,seams:1,spd:1.08,shot:1.12,wind:.85,cd:.85,tokens:4,lead:.6,bell:.88,sphere:1.1,score:1.6,flank:1,dodge:0,revenge:0,continues:3,drop:.95},brutal:{lives:2,seams:1,spd:1.12,shot:1.2,wind:.75,cd:.75,tokens:6,lead:1,bell:.75,sphere:1.2,score:2.5,flank:1,dodge:1,revenge:1,continues:0,drop:.9}},scoreAttackTime:300},sf={stevedore:{name:`Stevedore`,hp:4,spd:1.5,r:.46,score:50,cd:2.1,wind:.55,shot:4.6,range:8.5,job:`Walks up and fires one slow bolt.`},skip:{name:`Skip`,hp:3,spd:4.6,r:.4,score:60,cd:.42,wind:.25,job:`Hops in curves and lands on you.`},riveter:{name:`Riveter`,hp:5,spd:1.9,r:.44,score:80,cd:2.6,wind:.6,shot:6,range:9.5,job:`Keeps its distance and fires three quick rivets.`},bulwark:{name:`Bulwark`,hp:9,spd:1.25,r:.56,score:120,turn:1.5,cd:2.4,wind:.5,job:`Its shield covers the others. Get behind it.`},welder:{name:`Welder`,hp:5,spd:1.7,r:.42,score:110,cd:2.5,wind:.65,shot:5,range:9,job:`Hides behind shields and bends its shots.`},slagger:{name:`Slagger`,hp:7,spd:1.15,r:.54,score:130,cd:3,wind:.6,range:10,job:`Lobs molten metal at your feet.`},bellows:{name:`Bellows`,hp:6,spd:1.7,r:.5,score:140,cd:3,wind:.8,shot:3.6,job:`Floats in loops and puffs a ring of sparks.`},switchman:{name:`Switchman`,hp:10,spd:0,r:.5,score:160,cd:3.2,wind:.95,job:`A fixed gun with a sweeping beam.`},courier:{name:`Courier`,hp:3,spd:4.3,r:.36,score:150,cd:1.8,wind:.35,shot:5.6,range:7,job:`Circles you fast and shoots sideways.`},fitter:{name:`Fitter`,hp:4,spd:2.5,r:.4,score:170,cd:.4,wind:.3,job:`Repairs the others. Stop it first.`}},i=[{id:`loading`,name:`Loading Floor`,sub:`Clear morning sun`,archetypes:[`aisles`,`sorter`,`dock`],hz:[`belt`],bpm:100,rooms:[{name:`First bell`,waves:[[[`stevedore`,2]],[[`stevedore`,2]]]},{name:`Moving floor`,waves:[[[`stevedore`,3]],[[`skip`,2]]]},{name:`Hop to it`,waves:[[[`skip`,3]],[[`stevedore`,2],[`skip`,2]]]},{name:`Three quick`,waves:[[[`riveter`,2]],[[`riveter`,1],[`stevedore`,3]]]},{name:`Crossed belts`,waves:[[[`stevedore`,2],[`skip`,2]],[[`riveter`,2],[`skip`,2]]]},{kind:`rest`,name:`Tea trolley`},{kind:`mini`,name:`Weighbridge`,boss:`m_tallow`},{name:`Rush hour`,waves:[[[`stevedore`,3],[`riveter`,2]],[[`skip`,4]],[[`riveter`,2],[`stevedore`,2]]]},{name:`Wrong lane`,waves:[[[`skip`,3],[`riveter`,2]],[[`stevedore`,4],[`skip`,2]]]},{name:`Last pallet`,waves:[[[`riveter`,3],[`skip`,2]],[[`stevedore`,3],[`skip`,3]],[[`riveter`,2]]]},{kind:`boss`,name:`Big Tare`,boss:`b_tare`}]},{id:`press`,name:`Press Hall`,sub:`Window bars and dust`,archetypes:[`presslines`,`gallery`,`bays`],hz:[`press`],bpm:112,rooms:[{name:`Mind the drop`,waves:[[[`stevedore`,3]],[[`riveter`,2],[`stevedore`,1]]]},{name:`Behind the shield`,waves:[[[`bulwark`,1],[`stevedore`,2]],[[`bulwark`,1],[`riveter`,2]]]},{name:`Bent light`,waves:[[[`welder`,2]],[[`welder`,2],[`skip`,2]]]},{name:`Cover for me`,waves:[[[`bulwark`,1],[`welder`,2]],[[`bulwark`,2],[`riveter`,1]]]},{name:`Stamp and step`,waves:[[[`bulwark`,2],[`welder`,1]],[[`skip`,3],[`welder`,2]]]},{kind:`rest`,name:`Quiet window`},{kind:`mini`,name:`Old Gauge`,boss:`m_gauge`},{name:`Double cover`,waves:[[[`bulwark`,2],[`welder`,2]],[[`riveter`,3],[`skip`,2]]]},{name:`Off the beat`,waves:[[[`welder`,3],[`skip`,2]],[[`bulwark`,2],[`riveter`,2]],[[`skip`,3]]]},{name:`Shift change`,waves:[[[`bulwark`,2],[`riveter`,2]],[[`welder`,3],[`stevedore`,3]],[[`bulwark`,1],[`welder`,1]]]},{kind:`boss`,name:`The Double Strike`,boss:`b_double`}]},{id:`smelter`,name:`Smelter`,sub:`Overcast and molten`,archetypes:[`channels`,`narrows`,`bays`],hz:[`slag`],bpm:92,rooms:[{name:`Wait for the crust`,waves:[[[`stevedore`,3]],[[`skip`,3],[`riveter`,1]]]},{name:`Hot throw`,waves:[[[`slagger`,2]],[[`slagger`,2],[`stevedore`,2]]]},{name:`Thin bridge`,waves:[[[`slagger`,1],[`bulwark`,1],[`riveter`,1]],[[`slagger`,2],[`skip`,2]]]},{name:`Puff`,waves:[[[`bellows`,2]],[[`bellows`,2],[`riveter`,2]]]},{name:`Two fires`,waves:[[[`bellows`,1],[`slagger`,2]],[[`bellows`,2],[`bulwark`,1],[`welder`,1]]]},{kind:`rest`,name:`Cool ladle`},{kind:`mini`,name:`The Stoker`,boss:`m_stoker`},{name:`Pour and run`,waves:[[[`slagger`,2],[`skip`,3]],[[`bellows`,2],[`welder`,2]]]},{name:`Narrow heat`,waves:[[[`bellows`,2],[`bulwark`,2]],[[`slagger`,3],[`riveter`,2]]]},{name:`Everything glows`,waves:[[[`slagger`,2],[`bellows`,2]],[[`welder`,2],[`bulwark`,1],[`skip`,2]],[[`slagger`,1],[`bellows`,2]]]},{kind:`boss`,name:`Old Ladle`,boss:`b_ladle`}]},{id:`control`,name:`Control Maze`,sub:`Cold strips, one failing`,archetypes:[`maze`,`gates`,`bays`],hz:[`gate`,`console`],bpm:124,rooms:[{name:`Sweep`,waves:[[[`switchman`,2]],[[`switchman`,1],[`stevedore`,3]]]},{name:`Override`,waves:[[[`switchman`,2],[`riveter`,2]],[[`riveter`,3]]]},{name:`Special delivery`,waves:[[[`courier`,2]],[[`courier`,2],[`switchman`,1],[`skip`,1]]]},{name:`Good as new`,waves:[[[`fitter`,1],[`stevedore`,3]],[[`fitter`,1],[`bulwark`,1],[`riveter`,2]]]},{name:`Crossed wires`,waves:[[[`switchman`,2],[`fitter`,1],[`courier`,1]],[[`courier`,2],[`welder`,2]]]},{kind:`rest`,name:`Dead monitor`},{kind:`mini`,name:`Clerk of Works`,boss:`m_clerk`},{name:`Heavy traffic`,waves:[[[`courier`,3],[`switchman`,2]],[[`bulwark`,2],[`fitter`,1],[`welder`,1]]]},{name:`Repair order`,waves:[[[`fitter`,2],[`bulwark`,2],[`riveter`,2]],[[`switchman`,2],[`courier`,3]]]},{name:`Full board`,waves:[[[`switchman`,3],[`riveter`,2]],[[`courier`,3],[`bellows`,2]],[[`fitter`,2],[`bulwark`,1],[`slagger`,1]]]},{kind:`boss`,name:`The Switchboard`,boss:`b_switch`}]},{id:`shaft`,name:`Exit Shaft`,sub:`One lamp on wet rock`,archetypes:[`ledges`,`rubble`,`narrows`],hz:[`rock`,`dark`],bpm:104,rooms:[{name:`Lamp on`,waves:[[[`skip`,3],[`stevedore`,2]],[[`courier`,2],[`riveter`,2]]]},{name:`Loose ceiling`,waves:[[[`bulwark`,1],[`welder`,2]],[[`bellows`,2],[`skip`,2]]]},{name:`Eyes in the dark`,waves:[[[`courier`,3]],[[`slagger`,2],[`courier`,2]]]},{name:`Wet belts`,waves:[[[`riveter`,3],[`fitter`,1]],[[`bulwark`,2],[`bellows`,1],[`welder`,1]]],hz:[`belt`]},{name:`Hold your nerve`,waves:[[[`slagger`,2],[`bulwark`,1],[`fitter`,1]],[[`courier`,2],[`bellows`,2],[`riveter`,1]]]},{kind:`rest`,name:`Lift lobby`},{kind:`mini`,name:`Night Watch`,boss:`m_watch`},{name:`All trades`,waves:[[[`bulwark`,2],[`welder`,2],[`skip`,2]],[[`slagger`,2],[`courier`,2],[`fitter`,1]]],hz:[`press`]},{name:`Cracks and sparks`,waves:[[[`bellows`,3],[`courier`,2]],[[`riveter`,3],[`bulwark`,2]],[[`slagger`,2],[`skip`,3]]],hz:[`slag`]},{name:`One more second`,waves:[[[`courier`,3],[`fitter`,1],[`bulwark`,1]],[[`welder`,2],[`bellows`,2],[`slagger`,1]],[[`riveter`,3],[`skip`,3]]],hz:[`belt`]},{kind:`boss`,name:`The Great Auditor`,boss:`b_auditor`}]}],a={m_tallow:{name:`Tallow`,title:`Weighbridge keeper`,model:`stevedore`,scale:2.1,hp:140,r:.95,spd:1.5,score:1500,phases:[[`burst`,`slam`,`fan`],[`summon:stevedore:2`,`slam`,`fan`,`burst`]],gap:.9},m_gauge:{name:`Old Gauge`,title:`Quality control`,model:`bulwark`,scale:1.9,hp:165,r:1,spd:1.5,score:2e3,phases:[[`charge`,`curve`,`burst`],[`charge`,`charge`,`curve`,`ring`,`summon:welder:1`]],gap:.85},m_stoker:{name:`The Stoker`,title:`Furnace feeder`,model:`slagger`,scale:2,hp:260,r:1,spd:1.3,score:2500,phases:[[`lobs`,`ring`,`lobs`],[`lobs`,`spiral`,`summon:bellows:1`,`lobs`]],gap:.9},m_clerk:{name:`Clerk of Works`,title:`Files everything twice`,model:`fitter`,scale:2.3,hp:320,r:.95,spd:2.4,score:3e3,phases:[[`curtain`,`burst`,`summon:courier:1`],[`laser`,`curtain`,`ring`,`summon:fitter:1`]],gap:.8},m_watch:{name:`Night Watch`,title:`Never blinks`,model:`bellows`,scale:2.2,hp:390,r:1.05,spd:2.2,score:3500,phases:[[`spiral`,`laser`,`ring`],[`curtain`,`spiral`,`summon:courier:2`,`laser`]],gap:.75},b_tare:{name:`Big Tare`,title:`Walking crane scale`,hp:320,r:1.5,spd:1.7,score:5e3,foreman:`barnaby`,phases:[[`slam`,`fan`,`crates`],[`charge`,`crates`,`slam`,`burst`],[`slam3`,`charge`,`spiral`,`crates`]],gap:.95},b_double:{name:`The Double Strike`,title:`Two presses, one temper`,hp:380,r:1.25,spd:2.6,score:6500,foreman:`prickle`,phases:[[`stomp`,`fan`],[`stomp`,`curve`,`ring`],[`stomp`,`stomp`,`spiral`,`fan`]],gap:.8},b_ladle:{name:`Old Ladle`,title:`Pours for nobody`,hp:440,r:1.5,spd:2.2,score:8e3,foreman:`delver`,phases:[[`pour`,`lobs`,`fan`],[`pour`,`slosh`,`lobs`],[`tip`,`slosh`,`pour`,`ring`]],gap:.85},b_switch:{name:`The Switchboard`,title:`Every wire at once`,hp:470,r:1.9,spd:0,score:9500,foreman:`hoot`,shield:!0,phases:[[`laser`,`curtain`,`fan`],[`laser2`,`burst`,`summon:courier:2`,`curtain`],[`laser2`,`spiral`,`curtain`,`ring`]],gap:.8},b_auditor:{name:`The Great Auditor`,title:`Everything must be counted`,hp:880,r:2,spd:2.4,score:2e4,phases:[[`roll`,`ring`,`fan`],[`roll`,`plates`,`spiral`,`curtain`],[`roll`,`roll`,`laser2`,`spiral`,`lobs`,`ring`]],gap:.75}},o={cast:{mina:{name:`Mina`,role:`Red panda, the last engineer`},otto:{name:`Otto`,role:`Otter, gate radio`},vesper:{name:`Vesper`,role:`Fox, rival salvager`},barnaby:{name:`Barnaby`,role:`Badger, loading foreman`},prickle:{name:`Prickle`,role:`Hedgehog, press foreman`},delver:{name:`Delver`,role:`Mole, smelter foreman`},hoot:{name:`Madame Hoot`,role:`Owl, control foreman`},auditor:{name:`The Auditor`,role:`Inspection sphere`}},scenes:{intro:{set:`loading`,lines:[[`mina`,`Last bolt. Then home. Then soup.`],[`otto`,`Mina? Gate just locked itself.`],[`auditor`,`SHIFT IS NOT OVER. COUNT IS NOT DONE.`],[`mina`,`The foundry shut nine years ago!`],[`otto`,`Then somebody should tell the foundry.`]]},z1:{set:`press`,lines:[[`barnaby`,`You stopped it. What year is it?`],[`mina`,`Late. Go home, Barnaby.`],[`barnaby`,`It took my lunch tin. Took yours too.`],[`mina`,`Not the soup.`],[`vesper`,`Lovely story. Race you to the lift.`]]},z2:{set:`smelter`,lines:[[`prickle`,`Nine years stamping. Never saw a lorry.`],[`mina`,`So where does it all go?`],[`prickle`,`Down the chute. To the smelter.`],[`mina`,`It melts its own work?`],[`otto`,`And makes it again. Oh, Mina.`]]},z3:{set:`control`,lines:[[`delver`,`It counts. That is all it wants.`],[`mina`,`Then the gate will never open.`],[`delver`,`Not while the main breaker is on.`],[`vesper`,`I have the lift key. Sorry, panda.`],[`otto`,`Mina, my line is going. Mi-`]]},z4:{set:`shaft`,lines:[[`mina`,`Otto? Otto, say something.`],[`hoot`,`He cannot hear you. But I can.`],[`hoot`,`The breaker is beside the lift.`],[`vesper`,`It took my key. Then my coat.`],[`vesper`,`Go on. I will hold the door.`]]},choice:{set:`shaft`,lines:[[`auditor`,`COUNT... COUNT... RECOUNTING.`],[`vesper`,`It is getting up again!`],[`hoot`,`Lift, or breaker. Quickly, dear.`]]},lift:{set:`shaft`,lines:[[`mina`,`I could be home for supper.`],[`mina`,`They would still be clocked in.`],[`mina`,`...One second longer.`]]},end:{set:`dawn`,lines:[[`otto`,`-na? Mina! The lights went out!`],[`mina`,`Every one of them. For good.`],[`barnaby`,`Listen. No bell.`],[`prickle`,`I had forgotten what quiet was.`],[`delver`,`Sun looks bigger than I left it.`],[`hoot`,`Shift ended. I stamped the card myself.`],[`vesper`,`So. Is there enough soup?`],[`mina`,`For everyone. Come on. Home.`]]}},radio:{"0-0":[[`otto`,`Doors open, Mina. Shoot, then go.`]],"0-1":[[`otto`,`The floor moves. Let it help.`]],"0-2":[[`mina`,`Why is that one hopping?`]],"0-3":[[`otto`,`Stay late, earn more. Not too late.`]],"0-5":[[`vesper`,`Nice vest. The good scrap is mine.`]],"0-6":[[`otto`,`Something heavy on the bridge.`]],"0-8":[[`otto`,`Is that bell getting faster?`]],"1-0":[[`otto`,`Presses! Let the robots go first.`]],"1-1":[[`mina`,`It has a door for a face.`]],"1-3":[[`vesper`,`They cover each other. Sweet, really.`]],"1-5":[[`vesper`,`I had a crew once. Too slow.`]],"1-8":[[`mina`,`My ears are ringing in time.`]],"2-0":[[`otto`,`Wait for the crust, then cross.`]],"2-1":[[`mina`,`That was nearly my tail.`]],"2-3":[[`otto`,`The round ones puff. Step between.`]],"2-5":[[`vesper`,`Nobody melts scrap just to pour it.`]],"2-9":[[`mina`,`Warm. Too warm. Moving on.`]],"3-0":[[`hoot`,`Who is on my line? Mind the beams.`]],"3-1":[[`hoot`,`Stand on a console, dear.`]],"3-3":[[`mina`,`Stop mending them!`]],"3-5":[[`mina`,`It is quiet without Otto.`]],"3-7":[[`hoot`,`Gold plates turn the guns around.`]],"4-0":[[`hoot`,`Your lamp is all there is now.`]],"4-2":[[`mina`,`I can see your eyes, you know.`]],"4-5":[[`vesper`,`Take this. I counted it for you.`]],"4-9":[[`mina`,`One second longer. Just one.`]]},robot:{sphere:[`COUNTING BEGINS`,`YOU ARE NOT ON THE LIST`,`STAND STILL TO BE COUNTED`,`THE BELL HAS RUNG`],spot:[`WORKER OUT OF PLACE`,`RETURN TO YOUR STATION`,`UNFILED PLUSH FOUND`,`STOP THAT STUFFING`],clear:[`FLOOR EMPTY`,`STATION LOST`,`WHO WILL CLEAN THIS`],leave:[`LEAVING EARLY IS NOTED`,`NO STAMP FOR YOU`],hit:[`SEAM FAULT`,`STUFFING LEAK`,`ITEM DAMAGED`],boss:[`FOREMAN ON THE FLOOR`,`HEAVY PLANT MOVING`],pot:[`OVERTIME APPROVED`],down:[`ITEM REMOVED FROM COUNT`]},keepsakes:[{id:`tin`,name:`Barnaby's lunch tin`,note:`Still has a crumb of plum cake.`},{id:`mitten`,name:`Prickle's odd mitten`,note:`The other one is still in the press.`},{id:`spoon`,name:`Delver's soup spoon`,note:`Bent by heat, or by soup.`},{id:`whistle`,name:`Hoot's shift whistle`,note:`Nobody has blown it for nine years.`},{id:`photo`,name:`Crew photograph`,note:`Everyone is in it, even Vesper.`}],death:[`Seams popped. Stuffing everywhere.`,`Counted, filed and flattened.`,`So close to soup.`,`The bell got you.`],credits:[`FOUNDRY NINE`,``,`Produced by Jack Orville Rose Jr`,``,`Design, code, models, textures, music and sound`,`made for this game`,``,`Plush crew`,`Mina Dask, Otto Finch, Vesper Quill`,`Barnaby, Prickle, Delver, Madame Hoot`,``,`Built with`,`Three.js (MIT)`,`Electron (MIT)`,`Saira Condensed and Barlow (SIL Open Font License)`,`Machine voices rendered with eSpeak NG`,``,`No plush were hurt. Two were restuffed.`,``,`Thank you for staying one second longer.`]},s=[{sky:`#cfe0ee`,ground:`#6d5a48`,panel:`#ffe2b0`,sun:`#ffe2b8`,sunI:4.2,dir:[-6,9,-7.5],env:.55,hemi:.55,fog:`#8d8577`,fogD:.004,exp:1.15,bg:`#1c1a18`,wet:0,sat:1.16,tint:[1,1,.985],shaft:`#ffd8a0`,shaftI:.11,dust:.5},{sky:`#93a3b3`,ground:`#4c443c`,panel:`#ffd9a0`,sun:`#ffca86`,sunI:5.4,dir:[7,8,-7],env:.38,hemi:.35,fog:`#6c6256`,fogD:.012,exp:1.12,bg:`#141210`,wet:0,sat:1.12,tint:[1.02,1,.96],shaft:`#ffcb8a`,shaftI:.3,dust:1},{sky:`#b4bcc6`,ground:`#5a4034`,panel:`#ffc490`,sun:`#dfe3ea`,sunI:2.8,dir:[-3,10,-3],env:.5,hemi:.5,fog:`#4a4440`,fogD:.016,exp:1.2,bg:`#120d0b`,wet:0,sat:1.08,tint:[1,1,.98],shaft:`#ff8a40`,shaftI:.08,dust:.7},{sky:`#a9c8e4`,ground:`#2d3944`,panel:`#d8efff`,sun:`#cfe6ff`,sunI:2.2,dir:[2,10,-3],env:.42,hemi:.4,fog:`#33424d`,fogD:.012,exp:1.2,bg:`#0b1014`,wet:.15,sat:1.1,tint:[.95,1,1.06],shaft:`#a8dcff`,shaftI:.07,dust:.3},{sky:`#4a5668`,ground:`#17181c`,panel:`#ffcf90`,sun:`#8fa6c8`,sunI:.7,dir:[-2,10,-4],env:.34,hemi:.34,fog:`#0d1014`,fogD:.02,exp:1.3,bg:`#050608`,wet:1,sat:1.1,tint:[.98,1,1.04],shaft:`#8fb0d8`,shaftI:.05,dust:.35}],c=[{id:`kills25`,name:`Warm hands`,desc:`Scrap 25 machines`,stat:`kills`,n:25},{id:`kills250`,name:`Night shift`,desc:`Scrap 250 machines`,stat:`kills`,n:250,unlock:`outfit:mustard`},{id:`kills1000`,name:`Scrap merchant`,desc:`Scrap 1000 machines`,stat:`kills`,n:1e3,unlock:`outfit:welder`},{id:`kills5000`,name:`Nine years' work`,desc:`Scrap 5000 machines`,stat:`kills`,n:5e3},{id:`k_stevedore`,name:`Stevedore fitter's note`,desc:`Scrap 60 stevedores`,stat:`k_stevedore`,n:60},{id:`k_skip`,name:`Skip fitter's note`,desc:`Scrap 60 skips`,stat:`k_skip`,n:60},{id:`k_riveter`,name:`Riveter fitter's note`,desc:`Scrap 60 riveters`,stat:`k_riveter`,n:60},{id:`k_bulwark`,name:`Bulwark fitter's note`,desc:`Scrap 40 bulwarks`,stat:`k_bulwark`,n:40},{id:`k_welder`,name:`Welder fitter's note`,desc:`Scrap 40 welders`,stat:`k_welder`,n:40},{id:`k_slagger`,name:`Slagger fitter's note`,desc:`Scrap 40 slaggers`,stat:`k_slagger`,n:40},{id:`k_bellows`,name:`Bellows fitter's note`,desc:`Scrap 40 bellowss`,stat:`k_bellows`,n:40},{id:`k_switchman`,name:`Switchman fitter's note`,desc:`Scrap 30 switchmans`,stat:`k_switchman`,n:30},{id:`k_courier`,name:`Courier fitter's note`,desc:`Scrap 30 couriers`,stat:`k_courier`,n:30},{id:`k_fitter`,name:`Fitter fitter's note`,desc:`Scrap 25 fitters`,stat:`k_fitter`,n:25},{id:`rooms10`,name:`Stamped`,desc:`Clear 10 rooms`,stat:`rooms`,n:10},{id:`rooms100`,name:`Full card`,desc:`Clear 100 rooms`,stat:`rooms`,n:100,unlock:`outfit:raincoat`},{id:`rooms500`,name:`Card collector`,desc:`Clear 500 rooms`,stat:`rooms`,n:500},{id:`rooms1500`,name:`Paper trail`,desc:`Clear 1500 rooms`,stat:`rooms`,n:1500},{id:`boss0`,name:`Big Tare stopped`,desc:`Finish the Loading Floor`,stat:`boss0`,n:1,unlock:`mode:bossrush`},{id:`boss1`,name:`The Double Strike stopped`,desc:`Finish the Press Hall`,stat:`boss1`,n:1,unlock:`outfit:snow`},{id:`boss2`,name:`Old Ladle stopped`,desc:`Finish the Smelter`,stat:`boss2`,n:1,unlock:`outfit:ember`},{id:`boss3`,name:`The Switchboard stopped`,desc:`Finish the Control Maze`,stat:`boss3`,n:1,unlock:`outfit:midnight`},{id:`boss4`,name:`The Great Auditor stopped`,desc:`Finish the Exit Shaft`,stat:`boss4`,n:1,unlock:`outfit:gold`},{id:`win_easy`,name:`Home for supper`,desc:`Finish the shift on easy`,stat:`win_easy`,n:1},{id:`win_normal`,name:`Home for good`,desc:`Finish the shift on normal`,stat:`win_normal`,n:1},{id:`win_hard`,name:`Hard hat`,desc:`Finish the shift on hard`,stat:`win_hard`,n:1,unlock:`outfit:brass`},{id:`win_brutal`,name:`Brass seams`,desc:`Finish the shift on brutal`,stat:`win_brutal`,n:1,unlock:`outfit:ghost`},{id:`onecredit`,name:`One-credit badge`,desc:`Finish the shift with no continues`,stat:`onecredit`,n:1,unlock:`outfit:badge`},{id:`nohitzone`,name:`Clean seams`,desc:`Finish a place without being hit`,stat:`nohitzone`,n:1},{id:`nohitboss`,name:`Not a stitch`,desc:`Beat a boss without being hit`,stat:`nohitboss`,n:1},{id:`pot500`,name:`Paid late`,desc:`Bank an overtime pot of 500`,stat:`bestPot`,n:500},{id:`pot2000`,name:`Double time`,desc:`Bank an overtime pot of 2,000`,stat:`bestPot`,n:2e3},{id:`pot5000`,name:`Golden hour`,desc:`Bank an overtime pot of 5,000`,stat:`bestPot`,n:5e3,unlock:`outfit:clock`},{id:`pot12000`,name:`One second longer`,desc:`Bank an overtime pot of 12,000`,stat:`bestPot`,n:12e3},{id:`near10`,name:`Brushed past`,desc:`Stay beside the sphere for 10 seconds in total`,stat:`nearSec`,n:10},{id:`near100`,name:`Under its nose`,desc:`Stay beside the sphere for 100 seconds in total`,stat:`nearSec`,n:100},{id:`near400`,name:`Old friends`,desc:`Stay beside the sphere for 400 seconds in total`,stat:`nearSec`,n:400},{id:`crush10`,name:`After you`,desc:`Let the sphere crush 10 machines`,stat:`sphereCrush`,n:10},{id:`crush75`,name:`Matador`,desc:`Let the sphere crush 75 machines`,stat:`sphereCrush`,n:75},{id:`press10`,name:`Press gang`,desc:`Lure 10 machines under a press`,stat:`pressKill`,n:10},{id:`press60`,name:`Flat pack`,desc:`Lure 60 machines under a press`,stat:`pressKill`,n:60},{id:`over5`,name:`Turncoat`,desc:`Use 5 override consoles`,stat:`override`,n:5},{id:`over50`,name:`Wire tamer`,desc:`Use 50 override consoles`,stat:`override`,n:50},{id:`chain5`,name:`Steady`,desc:`Reach a x5 chain`,stat:`bestChain`,n:5},{id:`chain8`,name:`Never let go`,desc:`Reach a x8 chain`,stat:`bestChain`,n:8},{id:`score25000`,name:`Good week`,desc:`Score 25,000 in one shift`,stat:`bestShift`,n:25e3},{id:`score100000`,name:`Good month`,desc:`Score 100,000 in one shift`,stat:`bestShift`,n:1e5},{id:`score250000`,name:`Good year`,desc:`Score 250,000 in one shift`,stat:`bestShift`,n:25e4},{id:`score600000`,name:`Legend of the floor`,desc:`Score 600,000 in one shift`,stat:`bestShift`,n:6e5},{id:`end20`,name:`Still here`,desc:`Reach room 20 in Overtime`,stat:`bestEndless`,n:20},{id:`end50`,name:`Lights on`,desc:`Reach room 50 in Overtime`,stat:`bestEndless`,n:50,unlock:`outfit:stripe`},{id:`end100`,name:`Who needs sleep`,desc:`Reach room 100 in Overtime`,stat:`bestEndless`,n:100},{id:`rush15000`,name:`Quick hands`,desc:`Score 15,000 in Rush Order`,stat:`bestRush`,n:15e3},{id:`rush45000`,name:`Rush job`,desc:`Score 45,000 in Rush Order`,stat:`bestRush`,n:45e3},{id:`rush90000`,name:`Same day delivery`,desc:`Score 90,000 in Rush Order`,stat:`bestRush`,n:9e4},{id:`bossrush`,name:`Five foremen`,desc:`Finish Boss Rush`,stat:`bossrush`,n:1,unlock:`outfit:foreman`},{id:`bossrush12`,name:`Quick word`,desc:`Finish Boss Rush in under 12 minutes`,stat:`bossrushFast`,n:1},{id:`keep1`,name:`Finders`,desc:`Find a hidden keepsake`,stat:`keepsakes`,n:1},{id:`keep5`,name:`Whole crew`,desc:`Find all five keepsakes`,stat:`keepsakes`,n:5,unlock:`outfit:crew`},{id:`max_rivet`,name:`Riveting`,desc:`Bring the rivet tool to level 5`,stat:`max_rivet`,n:1},{id:`max_fan`,name:`Wide berth`,desc:`Bring the fan tool to level 5`,stat:`max_fan`,n:1},{id:`max_slug`,name:`Heavy hand`,desc:`Bring the slug tool to level 5`,stat:`max_slug`,n:1},{id:`max_seeker`,name:`Good thread`,desc:`Bring the seeker tool to level 5`,stat:`max_seeker`,n:1},{id:`coop`,name:`Two lunch tins`,desc:`Finish a place with a second player`,stat:`coopzone`,n:1},{id:`lift`,name:`Thought about it`,desc:`Choose the lift`,stat:`lift`,n:1},{id:`hours10`,name:`Ten-hour shift`,desc:`Play for ten hours`,stat:`playHours`,n:10}];function l(...e){let t=0x811c9dc5;for(let n of e){let e=String(n);for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);t^=124,t=Math.imul(t,16777619)}return t>>>0}var u=class{constructor(e){this.s=e>>>0}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}r(e,t){return e+(t-e)*this.next()}i(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}},d=(e,t,n)=>e<t?t:e>n?n:e,f=(e,t,n)=>e+(t-e)*n,p=(e,t)=>{let n=(t-e)%6.283185307;return n>3.14159265&&(n-=6.283185307),n<-3.14159265&&(n+=6.283185307),n},m=(e,t,n)=>{let r=p(e,t);return Math.abs(r)<=n?t:e+Math.sign(r)*n},h=[[1,0],[0,1],[-1,0],[0,-1]],g={N:`S`,S:`N`,E:`W`,W:`E`},_=e=>e!==0&&e!==3;function v({seed:e,zone:t,zi:n,kind:r=`wave`,entry:i=`S`,hz:a,tier:o=0,secret:s=!1,only:c=null}){let d=new u(e),f=null;for(let e=0;e<12;e++){let e=y(d,t,n,r,i,a||t.hz,o,s,c);if(e){f=e;break}}return f||=y(new u(e^77),t,n,`plain`,i,[],o,s,c),f.seed=e,f.kind=r,f.entry=i,f.hash=l(f.W,f.H,f.grid.join(``),f.floor.join(``)),f}function y(e,t,n,r,i,a,o,s,c){let l=r===`boss`||r===`mini`,u=r===`rest`,d=l?27:u?17:e.i(22,28),f=l?18:u?13:e.i(15,19),p={W:d,H:f,grid:new Uint8Array(d*f),floor:new Uint8Array(d*f),exits:[],presses:[],gates:[],consoles:[],arche:``,spots:[],secretCell:-1,dark:a.includes(`dark`),rocks:a.includes(`rock`)&&r!==`rest`},m=(e,t)=>t*d+e,_=(e,t)=>e>0&&t>0&&e<d-1&&t<f-1,v=(e,t,n,r,i)=>{for(let a=t;a<t+r;a++)for(let t=e;t<e+n;t++)_(t,a)&&(p.grid[m(t,a)]=i)},y=(e,t,n,r,i)=>{for(let a=t;a<t+r;a++)for(let t=e;t<e+n;t++)_(t,a)&&!p.grid[m(t,a)]&&(p.floor[m(t,a)]=i)};for(let e=0;e<d;e++)p.grid[m(e,0)]=p.grid[m(e,f-1)]=1;for(let e=0;e<f;e++)p.grid[m(0,e)]=p.grid[m(d-1,e)]=1;let x=t=>{let n=t===`N`||t===`S`,r=n?(d>>1)+(u||l?0:e.i(-4,4)):(f>>1)+(u||l?0:e.i(-2,2));return{side:t,x:n?r+.5:t===`E`?d-.5:.5,z:n?t===`S`?f-.5:.5:r+.5,nx:t===`E`?1:t===`W`?-1:0,nz:t===`S`?1:t===`N`?-1:0,mod:``,open:!0}},S=u||l?[i,g[i]]:[`N`,`E`,`S`,`W`];for(let e of S)p.exits.push(x(e));let C=()=>{for(let e of p.exits){let t=Math.floor(e.x),n=Math.floor(e.z);for(let r=-1;r<=1;r++)for(let i=0;i<=3;i++){let a=t+(e.nz?r:-e.nx*i),o=n+(e.nx?r:-e.nz*i);a>=0&&o>=0&&a<d&&o<f&&(p.grid[m(a,o)]=0,p.floor[m(a,o)]>4&&p.floor[m(a,o)]<7&&(p.floor[m(a,o)]=0))}}},w=n===0?6:1;p.arche=l?`arena`:u?`rest`:r===`plain`?`plain`:e.pick(t.archetypes),{aisles(){let t=e.chance(.5),n=e.i(4,5),r=e.i(3,4);if(t)for(let t=r;t<d-3;t+=n){let n=e.i(2,4),r=e.i(3,5);v(t,n,1,f-n-r,w);let i=e.i(n+1,f-r-3);v(t,i,1,2,0),f>16&&v(t,e.i(n+1,f-r-3),1,2,0)}else for(let t=r;t<f-3;t+=n-1){let n=e.i(2,5),r=e.i(3,6);v(n,t,d-n-r,1,w);for(let i=0;i<3;i++)v(e.i(n+1,d-r-3),t,2,1,0)}},sorter(){let t=e.i(5,7),n=e.i(4,5);v(t,n,d-2*t,f-2*n,e.pick([6,6,2])),e.chance(.6)&&v(t+1,n+1,d-2*t-2,f-2*n-2,6),v((d>>1)-1,n,3,f,0),e.chance(.6)&&v(t,(f>>1)-1,d-2*t,2,0),a.includes(`belt`)&&(y(t-2,n-2,d-2*t+4,2,1),y(d-t,n-2,2,f-2*n+4,2),y(t-2,f-n,d-2*t+4,2,3),y(t-2,n-2,2,f-2*n+4,4)),p.ring=1},dock(){for(let t=e.i(9,13);t--;){let t=e.i(1,3),n=e.i(1,2);v(e.i(3,d-5),e.i(3,f-5),t,n,e.chance(.55)?2:6)}},presslines(){let t=f>16?3:2;for(let n=0;n<t;n++){let r=Math.round((n+1)*f/(t+1));for(let t=e.i(2,4);t<d-4;t+=5)v(t,r,2,1,4),e.chance(.3)&&v(t,r-1,1,3,1)}},gallery(){let t=e.i(3,4),n=e.i(3,4);for(let r=n;r<f-3;r+=t)for(let i=n+(r/t|0)%2*2;i<d-3;i+=t+1)e.chance(.82)&&v(i,r,1,1,4);for(let t=0;t<2;t++)v(e.i(4,d-9),e.i(3,f-5),e.i(3,5),1,1)},bays(){let t=e.i(3,4),n=d/t,r=f/2;for(let i=1;i<t;i++){let t=Math.round(i*n);v(t,1,1,f-2,1);for(let n=0;n<2;n++)v(t,Math.round((n+e.r(.25,.6))*r),1,3,0)}let i=Math.round(r);v(1,i,d-2,1,1);for(let r=0;r<t;r++)v(Math.round((r+e.r(.2,.5))*n),i,3,1,0);for(let t=0;t<4;t++)v(e.i(3,d-4),e.i(3,f-4),1,1,e.pick([2,4]))},channels(){let t=e.chance(.5),n=t?3:2;for(let r=0;r<n;r++){let i=Math.round((r+1)*(t?d:f)/(n+1))-1,a=5+r%2;if(t){y(i,1,2,f-2,a);let t=e.i(3,f-6);y(i,t,2,2,7)}else{y(1,i,d-2,2,a);for(let t=0;t<2;t++)y(e.i(3,d-6),i,2,2,7)}}for(let t=0;t<7;t++){let t=e.i(3,d-5),n=e.i(3,f-4);p.floor[m(t,n)]===0&&p.floor[m(t+1,n)]===0&&v(t,n,2,1,e.pick([4,1]))}},narrows(){let t=e.i(3,4);for(let r=1;r<=t;r++){let i=Math.round(r*d/(t+1)),a=r%2;v(i,a?1:5,2,f-6,n===4?3:1),e.chance(.7)&&v(i,e.i(4,f-7),2,2,0)}for(let t=0;t<5;t++)v(e.i(3,d-4),e.i(3,f-4),1,1,4)},maze(){let t=Math.floor((d-1)/4),n=Math.floor((f-1)/4);for(let r=1;r<t;r++)for(let t=1;t<n;t++){v(r*4,t*4,1,1,1);let n=e.pick(h),i=e.i(2,4);for(let e=1;e<=i;e++)v(r*4+n[0]*e,t*4+n[1]*e,1,1,1)}},gates(){let t=f>>1;for(let t of[Math.round(d/3),Math.round(2*d/3)]){v(t,1,1,f-2,1);for(let n of[3,f-6])v(t,n,1,3,0),a.includes(`gate`)&&e.chance(.75)&&p.gates.push({x1:t+.5,z1:n,x2:t+.5,z2:n+3})}v(Math.round(d/3)+3,t,3,1,1)},ledges(){for(let t=0;t<7;t++){let t=e.i(3,d-7),n=e.i(3,f-6),r=e.i(2,4),i=e.i(1,3);v(t,n,r,i,3),e.chance(.5)&&v(t+r-1,n+i-1,2,1,3)}for(let t=0;t<6;t++)v(e.i(3,d-4),e.i(3,f-4),1,1,4)},rubble(){for(let t=0;t<9;t++){let t=e.i(3,d-4),n=e.i(3,f-4);for(let r=e.i(2,5);r--;){v(t,n,1,1,4);let r=e.pick(h);t+=r[0],n+=r[1]}}for(let t=0;t<2;t++)v(e.i(4,d-7),e.i(4,f-6),3,2,3)},arena(){for(let[e,t]of[[6,5],[d-7,5],[6,f-6],[d-7,f-6]])v(e,t,1,1,n===0?2:4);r===`mini`&&(v(3,f>>1,2,1,2),v(d-5,f>>1,2,1,2))},rest(){v(2,2,2,1,4),v(d-4,2,2,1,4)},plain(){for(let t=0;t<5;t++)v(e.i(4,d-5),e.i(4,f-5),1,1,4)}}[p.arche](),C();let T=(e,t)=>e>=0&&t>=0&&e<d&&t<f&&p.grid[m(e,t)]===0,E=(e,t)=>T(e,t)&&T(e+1,t)&&T(e,t+1)&&T(e+1,t+1),D=e=>{let t=p.exits.find(e=>e.side===i),n=new Uint8Array(d*f),r=Math.floor(t.x)-+(t.nx>0),a=Math.floor(t.z)-+(t.nz>0);r=Math.max(0,r),a=Math.max(0,a);let o=[[r,a]];for(n[m(r,a)]=1;o.length;){let[t,r]=o.pop();for(let[i,a]of h){let s=t+i,c=r+a;s>=0&&c>=0&&s<d&&c<f&&!n[m(s,c)]&&e(s,c)&&(n[m(s,c)]=1,o.push([s,c]))}}return n},O;for(let t=0;;t++){O=D(E);let n=p.exits.every(e=>{let t=Math.floor(e.x)-+(e.nx>0),n=Math.floor(e.z)-+(e.nz>0);return O[m(Math.max(0,t),Math.max(0,n))]||O[m(Math.max(0,t-+!!e.nz),Math.max(0,n-+!!e.nx))]}),r=new Uint8Array(d*f),i=0,a=0;for(let e=0;e<f;e++)for(let t=0;t<d;t++)if(O[m(t,e)])for(let[n,i]of[[0,0],[1,0],[0,1],[1,1]])r[m(t+n,e+i)]=1;for(let e=0;e<d*f;e++)p.grid[e]||a++,r[e]&&!p.grid[e]&&i++;if(n&&i/a>.8){p.cover=r;break}if(t>26)return null;for(let t=0;t<3;t++)v(e.i(2,d-5),e.i(2,f-5),3,3,0);C()}let k=D(T);for(let e=1;e<f-1;e++)for(let t=1;t<d-1;t++)!p.grid[m(t,e)]&&!k[m(t,e)]&&(p.grid[m(t,e)]=4);if(a.includes(`belt`)&&!p.ring&&!u)for(let t=l?2:e.i(2,3);t--;){let n=e.chance(.5),r=n?e.pick([2,4]):e.pick([1,3]);n?y(l?t?9:d-11:e.i(3,d-6),2,2,f-4,r):y(2,l?8:e.i(3,f-6),d-4,2,r)}if(a.includes(`press`)&&!u)for(let t=l?3:e.i(3,5),n=0;t>0&&n<60;n++){let n=e.i(3,d-6),r=e.i(3,f-6);if(b(p,n+1,r+1,4)||p.presses.some(e=>Math.hypot(e.x-n-1,e.z-r-1)<5))continue;let i=1;for(let e=0;e<2;e++)for(let t=0;t<2;t++)p.grid[m(n+e,r+t)]&&(i=0);i&&(p.presses.push({x:n+1,z:r+1,period:e.pick([3.2,3.8,4.4]),t:e.r(0,3),h:1,down:0}),t--)}if(a.includes(`slag`)&&!u&&!p.floor.some(e=>e===5||e===6)){if(l)y(12,2,2,f-4,5);else{let t=e.i(5,d-8);y(t,2,2,f-4,5),y(t,e.i(4,f-7),2,2,7)}}if(a.includes(`gate`)&&!p.gates.length&&!u&&!l)for(let t=0,n=0;t<2&&n<50;n++){let n=e.i(4,d-5),r=e.i(3,f-6);T(n,r)&&T(n,r+1)&&T(n,r+2)&&p.grid[m(n,r-1)]&&p.grid[m(n,r+3)]&&!b(p,n,r+1,4)&&(p.gates.push({x1:n+.5,z1:r,x2:n+.5,z2:r+3}),t++)}for(let t of p.gates)t.t=e.r(0,4);let A=(t,n=0)=>{for(let n=0;n<80;n++){let n=e.i(2,d-3),r=e.i(2,f-3);if(T(n,r)&&k[m(n,r)]&&p.floor[m(n,r)]<5&&!b(p,n+.5,r+.5,t)&&!p.consoles.some(e=>Math.hypot(e.x-n,e.z-r)<5)&&!p.presses.some(e=>Math.hypot(e.x-n,e.z-r)<2))return{x:n+.5,z:r+.5}}return null};if(a.includes(`console`)&&!u&&r!==`mini`)for(let e=0;e<(r===`boss`?0:2);e++){let e=A(3);e&&p.consoles.push({...e,cd:0})}if(r===`boss`&&n===3&&p.consoles.push({x:4.5,z:f-4.5,cd:0},{x:d-4.5,z:f-4.5,cd:0},{x:d/2,z:f-5.5,cd:0}),!u&&!l&&n!==0&&e.chance(.5))for(let e=0;e<3;e++){let e=A(3);e&&(p.grid[m(Math.floor(e.x),Math.floor(e.z))]=2)}if(s){let t=[];for(let e=3;e<d-3;e++)!p.grid[m(e,1)]&&!b(p,e,1,4)&&t.push(e);if(t.length){let n=e.pick(t);p.grid[m(n,0)]=5,p.secretCell=m(n,0)}}if(l)for(let e of p.exits)e.open=!1;if(r===`wave`||r===`plain`){let t=e.shuffle([`rich`,`crib`,`quiet`,``]),n=0;for(let e of p.exits)e.side!==i&&(e.mod=c===`plain`?``:t[n++])}return p.light=[e.r(-.5,.5),e.r(0,1),e.next()],p}function b(e,t,n,r){return e.exits.some(e=>Math.hypot(e.x-t,e.z-n)<r)}var x=1,S=e=>{let t=0;for(let n of e.enemies)n.st===`wind`&&t++;return t};function C(e,t,n,r){let i=n.x,a=n.z;if(e.df.lead){let o=Math.hypot(n.x-t.x,n.z-t.z)/(r*e.df.shot)*e.df.lead;i+=n.vx*o,a+=n.vz*o}return Math.atan2(a-t.z,i-t.x)}function w(e,t,n){let r=e.D.enemies[t.type],i=e.df;if(t.px=t.x,t.pz=t.z,t.flash=Math.max(0,t.flash-n),t.glow=Math.max(0,t.glow-n*3),t.enter>0){t.enter-=n;return}if(t.stun>0){t.stun-=n,t.st=`move`,t.h=0,t.hop=0;return}let a=e.nearest(t.x,t.z),o=a.x-t.x,s=a.z-t.z,c=Math.hypot(o,s)||.01,l=Math.atan2(s,o);t.cd-=n*(a.down?.3:1),t.tm-=n,t.think-=n;let u=t.think<=0;u&&(t.think=.13,t.see=e.los(t.x,t.z,a.x,a.z));let d=t.fast?1.35:1,f=0,p=0,h=(e,n=1)=>{f=e[0]*t.spd*n*d,p=e[1]*t.spd*n*d},g=Math.sin(e.t*1.6+t.seed*7)*.75,_=e=>{let t=Math.cos(g),n=Math.sin(g);return[e[0]*t-e[1]*n,e[0]*n+e[1]*t]},v=()=>{if(u||!t.dir){let n=e.flow(t.x,t.z);if(n&&i.flank&&c>4){let e=t.id%2?.7:-.7,r=Math.cos(e),i=Math.sin(e);n=[n[0]*r-n[1]*i,n[0]*i+n[1]*r]}t.dir=n||[Math.cos(l),Math.sin(l)]}return t.dir},y=()=>((u||!t.adir)&&(t.adir=e.flow(t.x,t.z,!0)||[-Math.cos(l),-Math.sin(l)]),t.adir),b=()=>t.cd<=0&&!a.down&&S(e)<i.tokens,x=(n=1)=>{t.st=`wind`,t.tm=r.wind*i.wind*n,t.tm0=t.tm,e.ev.push({k:`wind`,x:t.x,z:t.z,type:t.type})},w=()=>{t.st=`move`,t.cd=r.cd*i.cd*e.rng.r(.8,1.25)};if(i.dodge&&u&&t.type!==`switchman`){for(let n of e.shots)if(n.on){let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(n.vx,n.vz),a=(e*n.vx+r*n.vz)/i;if(a>0&&a<4&&Math.abs(e*n.vz-r*n.vx)/i<.6){let a=Math.sign(e*-n.vz+r*n.vx)||1;t.side=[-n.vz/i*a,n.vx/i*a],t.sideT=.22}}}switch(t.type){case`stevedore`:case`riveter`:{let i=t.type===`riveter`?5:3.2;t.st===`move`?(!t.see||c>r.range*.8?h(_(v())):c<i*.7&&t.type===`riveter`?h(y(),.9):h([-Math.sin(l)*Math.sign(g||1),Math.cos(l)*Math.sign(g||1)],.55),b()&&t.see&&c<r.range&&x(),t.face=m(t.face,t.see?l:Math.atan2(p,f),5*n)):t.st===`wind`?(t.glow=1,t.face=m(t.face,l,4*n),t.tm<=0&&(t.st=`fire`,t.n=t.type===`riveter`?3:1,t.tm=0,t.aim=C(e,t,a,r.shot))):t.st===`fire`&&t.tm<=0&&(e.eshot(t.x+Math.cos(t.aim)*.55,t.z+Math.sin(t.aim)*.55,t.aim+(t.type===`riveter`?(t.n-2)*.05:0),r.shot,{own:t.id}),e.ev.push({k:`eshot`,x:t.x,z:t.z}),t.kick=1,t.tm=.13,--t.n<=0&&w());break}case`skip`:if(t.st===`move`){if(t.face=m(t.face,l,8*n),t.cd<=0){let n=v();t.hd=Math.atan2(n[1],n[0])+e.rng.r(-.75,.75),t.st=`wind`,t.tm=r.wind*i.wind}}else if(t.st===`wind`)t.sq=1,t.tm<=0&&(t.st=`hop`,t.tm=.55,t.hop=.55,t.sq=0,e.ev.push({k:`hop`,x:t.x,z:t.z}));else{t.hop-=n;let a=1-t.hop/.55;t.h=+Math.sin(Math.min(1,a)*Math.PI),t.hd=m(t.hd,l,1.3*n),h([Math.cos(t.hd),Math.sin(t.hd)]),t.face=t.hd,t.hop<=0&&(t.h=0,t.st=`move`,t.cd=r.cd*i.cd*e.rng.r(.8,1.4),e.ev.push({k:`hopland`,x:t.x,z:t.z}))}break;case`bulwark`:if(t.st===`move`){let i=null;for(let n of e.enemies)if(n!==t&&!n.dead&&(n.type===`welder`||n.type===`fitter`||n.type===`riveter`)){i=n;break}if(i&&c>3){let n=i.x+o/c*0+(a.x-i.x)*.35-t.x,r=i.z+(a.z-i.z)*.35-t.z,s=Math.hypot(n,r);s>.5&&e.los(t.x,t.z,t.x+n,t.z+r)?h([n/s,r/s]):s>.5&&h(v())}else h(_(v()));t.face=m(t.face,l,r.turn*n),b()&&c<3.2&&t.see&&x()}else t.st===`wind`?(t.glow=1,t.tm<=0&&(t.st=`bash`,t.tm=.38,t.hd=t.face,e.ev.push({k:`bash`,x:t.x,z:t.z}))):(h([Math.cos(t.hd),Math.sin(t.hd)],4.6),t.tm<=0&&(w(),t.stun=.9));break;case`welder`:if(t.st===`move`){let i=null;for(let t of e.enemies)if(t.type===`bulwark`&&!t.dead){i=t;break}if(i){let e=Math.atan2(i.z-a.z,i.x-a.x),n=i.x+Math.cos(e)*1.5-t.x,r=i.z+Math.sin(e)*1.5-t.z,o=Math.hypot(n,r);o>.4&&h([n/o,r/o],1.2)}else c<4?h(y()):h(_(v()),c>7?1:.5);t.face=m(t.face,l,5*n),b()&&c<r.range&&x()}else if(t.st===`wind`&&(t.glow=1,t.face=m(t.face,l,4*n),t.tm<=0)){let n=C(e,t,a,r.shot),o=Math.min(1.8,c/(r.shot*i.shot));for(let i of[-1,1])e.eshot(t.x,t.z,n+i*.85,r.shot*1.15,{own:t.id,av:-i*1.7/o,avT:o,kind:`arc`});e.ev.push({k:`arcshot`,x:t.x,z:t.z}),w()}break;case`slagger`:t.st===`move`?(c>8?h(_(v())):c<3.5?h(y()):h([-Math.sin(l)*Math.sign(g),Math.cos(l)*Math.sign(g)],.5),t.face=m(t.face,l,4*n),b()&&c<r.range&&x()):t.st===`wind`&&(t.glow=1,t.tm<=0&&(e.telegraph({x:a.x+(i.lead?a.vx*.5:0),z:a.z+(i.lead?a.vz*.5:0),r:1.05,T:1.05*Math.max(.8,i.wind),fall:`slag`,puddle:2.6,fx:t.x,fz:t.z}),e.ev.push({k:`lob`,x:t.x,z:t.z}),w()));break;case`bellows`:{t.h=.55+Math.sin(e.t*2.2+t.seed)*.12;let i=e.t*.8+t.seed,o=a.x+Math.cos(i)*3.8+Math.sin(i*2.3)*1.4-t.x,s=a.z+Math.sin(i)*3.8-t.z,u=Math.hypot(o,s)||1;if(t.st===`move`)h([o/u,s/u],Math.min(1.2,u)),t.face=m(t.face,l,3*n),b()&&c<8&&x();else if(t.st===`wind`&&(t.glow=1,t.sq=1,t.tm<=0)){t.sq=0;let n=e.rng.r(0,.78);for(let i=0;i<8;i++)e.eshot(t.x,t.z,n+i*.785,r.shot,{own:t.id});e.ev.push({k:`puff`,x:t.x,z:t.z}),w()}break}case`switchman`:{let o=e.override>0;t.ally=o;let s=a;if(o){let n=1e9;s=null;for(let r of e.foes())if(r!==t&&!r.dead&&r.type!==`switchman`){let e=Math.hypot(r.x-t.x,r.z-t.z);e<n&&(n=e,s=r)}}if(!s)break;let l=Math.atan2(s.z-t.z,s.x-t.x);if(t.st===`move`){if(t.face=m(t.face,l,2.2*n),o&&t.cd<2.2||b()&&c<13){t.st=`wind`,t.tm=r.wind*i.wind+1.3;let n=e.rng.chance(.5)?1:-1;t.beam=e.laser({x:t.x,z:t.z,a:l-n*.5,av:n*.85*i.spd,warn:r.wind*i.wind,on:1.3,owner:t,ally:o})}}else t.glow=1,t.face=t.beam.a,t.tm<=0&&w();break}case`courier`:if(t.st===`move`){let e=t.id%2?1:-1;if(!t.see||c>7.5)h(v());else{let t=(c-4.6)*.5,n=l+e*1.571;h([Math.cos(n)+Math.cos(l)*t,Math.sin(n)+Math.sin(l)*t],.9)}(f||p)&&(t.face=m(t.face,Math.atan2(p,f),9*n)),b()&&t.see&&c<r.range&&x()}else if(t.st===`wind`){t.glow=1;let n=l+(t.id%2?1:-1)*1.571;if(h([Math.cos(n),Math.sin(n)],.6),t.tm<=0){let n=C(e,t,a,r.shot);e.eshot(t.x,t.z,n,r.shot,{own:t.id}),e.ev.push({k:`eshot`,x:t.x,z:t.z}),w()}}break;case`fitter`:{let r=null,i=1e9;for(let n of e.enemies)if(n!==t&&!n.dead&&n.enter<=0&&n.hp<n.max){let e=Math.hypot(n.x-t.x,n.z-t.z);e<i&&(i=e,r=n)}if(e.boss&&!e.boss.dead&&!r&&e.boss.kind===`mini`&&(r=e.boss,i=Math.hypot(r.x-t.x,r.z-t.z)),t.mend=null,r&&i<3.6&&e.los(t.x,t.z,r.x,r.z))t.mend=r,r.isBoss?r.hp=Math.min(r.max*.9,r.hp+1.2*n):r.hp=Math.min(r.max,r.hp+1.8*n),t.face=m(t.face,Math.atan2(r.z-t.z,r.x-t.x),8*n),c<3&&h(y());else if(r){let e=i;h([(r.x-t.x)/e,(r.z-t.z)/e]),t.face=m(t.face,Math.atan2(p,f),8*n)}else h(c<7?y():[0,0]),(f||p)&&(t.face=m(t.face,Math.atan2(p,f),8*n));e.t%6<n&&!r&&c<6&&t.see&&e.eshot(t.x,t.z,l,4,{own:t.id})}}if(t.sideT>0&&(t.sideT-=n,f+=t.side[0]*3.4,p+=t.side[1]*3.4),!t.fix){let r=e.floorAt(t.x,t.z);if(r>=1&&r<=4&&t.type!==`bellows`){let t=e.B.hazards.belt;f+=[t,0,-t,0][r-1],p+=[0,t,0,-t][r-1]}for(let n of e.enemies)if(n!==t&&!n.dead){let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r),a=t.r+n.r;i<a&&i>.01&&(f+=e/i*(a-i)*9,p+=r/i*(a-i)*9)}t.type!==`bellows`&&t.type!==`skip`&&(f||p)&&e.isHot(t.x+Math.sign(f)*.7,t.z+Math.sign(p)*.7)&&!e.isHot(t.x,t.z)&&(f=p=0),t.x+=f*n,t.z+=p*n,t.walk+=Math.hypot(f,p)*n,t.vx=f,t.vz=p,e.collide(t,Math.min(t.r,.46),t.type===`bellows`)&&t.st===`bash`&&(w(),t.stun=1.1,e.ev.push({k:`tink`,x:t.x,z:t.z}))}!a.down&&c<t.r*.72+e.B.player.hitRadius&&t.h<.75&&e.hitPlayer(a,t.type)}function T(e,t,n,r,i,a,o){let s=n-t.x,c=r-t.z,l=Math.hypot(s,c);l>.15&&(t.x+=s/l*i*a,t.z+=c/l*i*a,t.walk=(t.walk||0)+i*a,E(e,t,o),e.collide(t,o,!0))}function E(e,t,n){for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t.x+r*n,o=t.z+i*n;e.cell(a,o)===2&&e.breakCrate(Math.floor(a),Math.floor(o),99)}}function D(e,t,n=t.x,r=t.z){return t.glow=1,e.ev.push({k:`bosswarn`,x:n,z:r}),.7*Math.max(.8,e.df.wind)}var O=(e,t,n=t.x,r=t.z)=>{let i=e.nearest(n,r);return Math.atan2(i.z-r,i.x-n)},k=(e,t,n,r,i,a,o={})=>e.eshot(n,r,i,a,{boss:!0,own:`boss`,r:.15,...o}),A=e=>e.parts&&(e.parts.filter(e=>e.hp>0&&!e.high)[0]||e.parts.find(e=>e.hp>0))||e,j=(e,t)=>t.phase+ +(e.df.tokens>4),ee={*fan(e,t){yield D(e,t);let n=A(t),r=5+j(e,t)*2;for(let i=0;i<2+ +(t.kind===`boss`);i++){let a=O(e,t,n.x,n.z),o=r-i%2;for(let r=0;r<o;r++)k(e,t,n.x,n.z,a+(r-(o-1)/2)*.2,4.6);e.ev.push({k:`bshot`,x:n.x,z:n.z}),yield .55}},*burst(e,t){yield D(e,t);for(let n=0;n<9+j(e,t)*3;n++){let r=A(t);k(e,t,r.x,r.z,O(e,t,r.x,r.z)+Math.sin(n*.9)*.16,6.2),e.ev.push({k:`eshot`,x:r.x,z:r.z}),yield .13}},*ring(e,t){yield D(e,t);for(let n=0;n<2+j(e,t);n++){let r=A(t),i=14+t.phase*2,a=n*.2;for(let n=0;n<i;n++)k(e,t,r.x,r.z,n/i*6.283+a,3.5);e.ev.push({k:`bshot`,x:r.x,z:r.z}),yield .75}},*spiral(e,t){yield D(e,t);let n=2+ +(t.phase>1),r=e.rng.chance(.5)?1:-1,i=e.rng.r(0,6);for(let a=0;a<34;a++){let o=A(t);i+=.23*r;for(let r=0;r<n;r++)k(e,t,o.x,o.z,i+r/n*6.283,3.7);a%3==0&&e.ev.push({k:`eshot`,x:o.x,z:o.z}),yield .095}},*curve(e,t){yield D(e,t);let n=A(t);for(let r=0;r<3;r++){let r=O(e,t,n.x,n.z);for(let i of[-1,1])for(let a=0;a<3;a++)k(e,t,n.x,n.z,r+i*(.6+a*.3),5,{av:-i*(.9+a*.3),avT:1.6,kind:`arc`});e.ev.push({k:`arcshot`,x:n.x,z:n.z}),yield .6}},*curtain(e,t){yield D(e,t);let n=e.room;for(let r=0;r<2+ +(t.phase>0);r++){let r=d(e.nearest(t.x,t.z).x+e.rng.r(-4,4),3,n.W-3);for(let i=1.6;i<n.W-1;i+=.85)Math.abs(i-r)>1.45&&k(e,t,i,1.4,1.571,3.4,{life:7});e.ev.push({k:`bshot`,x:r,z:2}),yield 1.5}},*lobs(e,t){yield D(e,t);for(let n=0;n<5+j(e,t)*2;n++){let r=e.nearest(t.x,t.z),i=n%2?3:.3;e.telegraph({x:d(r.x+e.rng.r(-i,i),1.5,e.room.W-1.5),z:d(r.z+e.rng.r(-i,i),1.5,e.room.H-1.5),r:1.05,T:1,fall:`slag`,puddle:2.4,fx:t.x,fz:t.z}),e.ev.push({k:`lob`,x:t.x,z:t.z}),yield .3}},*slam(e,t){let n=e.nearest(t.x,t.z);t.hold=!0,e.telegraph({x:n.x,z:n.z,r:2,T:.95*Math.max(.8,e.df.wind),fall:`slam`,ring:10+t.phase*2,spd:3.8,foes:!1}),t.arm=1,t.glow=1,yield 1,t.arm=0,yield .35,t.hold=!1},*slam3(e,t){for(let n=0;n<3;n++)yield*ee.slam(e,t)},*crates(e,t){yield D(e,t);for(let n=0;n<3+t.phase;n++){let n=e.nearest(t.x,t.z);e.telegraph({x:d(Math.floor(n.x+e.rng.r(-3.5,3.5))+.5,2.5,e.room.W-2.5),z:d(Math.floor(n.z+e.rng.r(-3,3))+.5,2.5,e.room.H-2.5),r:.9,T:1.05,fall:`crate`,crate:!0,foes:!1}),yield .28}yield .6},*charge(e,t){t.hold=t.lockFace=!0;let n=e.nearest(t.x,t.z),r=Math.atan2(n.z-t.z,n.x-t.x);t.face=r;let i=Math.min(14,e.ray(t.x,t.z,r,14,!0)-.5);e.telegraph({kind:`line`,x:t.x,z:t.z,x2:t.x+Math.cos(r)*i,z2:t.z+Math.sin(r)*i,w:.05,T:.8,show:t.r*.85}),yield D(e,t)+.1,e.ev.push({k:`charge`,x:t.x,z:t.z});let a=0;t.high=!1,t.mover=(function*(){for(;a<i/11;){let n=yield;a+=n,t.x+=Math.cos(r)*11*n,t.z+=Math.sin(r)*11*n,t.walk+=11*n;for(let n of[-1,0,1]){let i=t.x+Math.cos(r)*t.r-Math.sin(r)*n,a=t.z+Math.sin(r)*t.r+Math.cos(r)*n,o=e.cell(i,a);o===2?e.breakCrate(Math.floor(i),Math.floor(a),99):(o===4||o===6||o===3)&&i>1&&a>1&&i<e.room.W-1&&a<e.room.H-1&&(e.room.grid[Math.floor(a)*e.room.W+Math.floor(i)]=0,e.ev.push({k:`smash`,x:i,z:a,i:Math.floor(a)*e.room.W+Math.floor(i)}))}t.x=d(t.x,1+t.r,e.room.W-1-t.r),t.z=d(t.z,1+t.r,e.room.H-1-t.r)}})(),t.mover.next(),yield i/11+.05,e.ev.push({k:`land`,x:t.x,z:t.z,r:1.6,fall:`slam`});for(let n=0;n<8;n++)k(e,t,t.x,t.z,r+n*.785,3.6);t.stun=.9,yield .9,t.hold=t.lockFace=!1},*summon(e,t,n){if(yield D(e,t),e.enemies.length<6)for(let t=0;t<+n[2];t++)e.spawn(n[1]);yield .5},*laser(e,t){yield .1,t.hold=!0;let n=e.rng.chance(.5)?1:-1,r=O(e,t);e.laser({x:t.x,z:t.z,a:r-n*.8,av:n*.75,warn:.85,on:2,w:.24,owner:t,thru:t.kind===`boss`}),t.glow=1,yield 3,t.hold=!1},*laser2(e,t){yield .1,t.hold=!0;let n=t.bid===`b_switch`?4:3,r=e.rng.chance(.5)?1:-1;if(t.turrets)t.turrets.forEach((t,n)=>e.laser({x:t.x,z:t.z,a:Math.atan2(e.room.H/2-t.z,e.room.W/2-t.x)-r*.45,av:r*.31,warn:1.15,on:2.3,w:.2,thru:!0}));else{let i=e.rng.r(0,6);for(let a=0;a<n;a++)e.laser({x:t.x,z:t.z,a:i+a/n*6.283,av:r*.55,warn:.95,on:2.6,w:.24,owner:t,thru:!0})}if(t.glow=1,yield 1.6,t.phase>1)for(let n=0;n<5;n++)k(e,t,t.x,t.z,O(e,t)+(n-2)*.3,3.8);yield 2,t.hold=!1},*stomp(e,t){let n=t.parts.filter(e=>e.hp>0),r=n[(t.turn=(t.turn||0)+1)%n.length],i=n.find(e=>e!==r),a=i?2+t.phase:3+t.phase;r.busy=!0;for(let n=0;n<a&&r.hp>0;n++){r.high=!0,e.ev.push({k:`lift`,x:r.x,z:r.z});let a=e.nearest(r.x,r.z),o=r.x,s=r.z,c=d(a.x+a.vx*.25*e.df.lead,2.2,e.room.W-2.2),l=d(a.z+a.vz*.25*e.df.lead,2.2,e.room.H-2.2),u=.95*Math.max(.8,e.df.wind);e.telegraph({x:c,z:l,r:1.75,T:u,fall:`stomp`,foes:!1,ring:t.phase>0||!i?8:0,spd:3.4});for(let a=0;a<u;a+=.025){let d=Math.min(1,a/(u*.7));if(r.x=o+(c-o)*d,r.z=s+(l-s)*d,r.h=Math.sin(Math.min(1,a/u)*1.571*1.25)*3,i&&n%2==0&&Math.abs(a-.3)<.013){let n=O(e,t,i.x,i.z);for(let r=-1;r<=1;r++)k(e,t,i.x,i.z,n+r*.25,4.2);e.ev.push({k:`bshot`,x:i.x,z:i.z})}yield .025}r.h=0,r.high=!1,E(e,r,1.4),yield .5}r.busy=!1},*pour(e,t){let n=e.room,r=2+t.phase;for(let i=0;i<r;i++){let r=e.nearest(t.x,t.z);t.tx=d(r.x,4,n.W-4),t.tw=1,t.glow=1,e.telegraph({kind:`line`,x:r.x,z:2,x2:r.x+e.rng.r(-1,1),z2:n.H-1.5,w:.75,T:1.2,puddle:2.4,fall:`slag`}),yield .8}yield .6},*slosh(e,t){yield D(e,t);for(let n=0;n<4;n++){let r=n%2*.13;for(let i=0;i<11;i++)k(e,t,t.x,t.z+.6,.35+r+i*.245,3.4+Math.sin(i*1.3+n)*.5);e.ev.push({k:`bshot`,x:t.x,z:t.z}),yield .6}},*tip(e,t){let n=e.room,r=e.nearest(t.x,t.z),i=Math.floor((n.W-2)/2.5),a=d(Math.round((r.x-2.25)/2.5)+e.rng.pick([-2,-1,1,2]),0,i-1);e.ev.push({k:`bigwarn`,x:t.x,z:t.z}),t.glow=1,t.hold=!0;for(let t=0;t<i;t++)Math.abs(t-a)>.5&&e.telegraph({kind:`line`,x:2.25+t*2.5,z:2,x2:2.25+t*2.5,z2:n.H-1.5,w:1.1,T:1.9,puddle:1.5,fall:`slag`,quiet:!0});t.tip=1,yield 2.4,t.tip=0,t.hold=!1,yield 1},*roll(e,t){t.hold=!0,t.glow=1,t.plates=1,t.shieldOn=!0;let n=O(e,t);e.telegraph({kind:`line`,x:t.x,z:t.z,x2:t.x+Math.cos(n)*6,z2:t.z+Math.sin(n)*6,w:.05,T:.8,show:1.6}),yield .85,e.ev.push({k:`charge`,x:t.x,z:t.z});let r=0,i=Math.cos(n)*8.5,a=Math.sin(n)*8.5,o=2.4+t.phase*.4,s=e.room;t.mover=(function*(){for(;r<o;){let n=yield;r+=n,t.x+=i*n,t.z+=a*n,t.walk+=8.5*n;let o=t.r*.85+1,c=!1;if((t.x<o||t.x>s.W-o)&&(i=-i,t.x=d(t.x,o,s.W-o),c=!0),(t.z<o||t.z>s.H-o)&&(a=-a,t.z=d(t.z,o,s.H-o),c=!0),c){let n=e.nearest(t.x,t.z),r=Math.atan2(n.z-t.z,n.x-t.x),o=m(Math.atan2(a,i),r,.5);i=Math.cos(o)*8.5,a=Math.sin(o)*8.5,e.ev.push({k:`land`,x:t.x,z:t.z,r:1.4,fall:`slam`});for(let n=0;n<6+t.phase*2;n++)k(e,t,t.x,t.z,n/(6+t.phase*2)*6.283,3.3)}for(let n=0;n<8;n++){let r=t.x+Math.cos(n*.785)*t.r*.8,i=t.z+Math.sin(n*.785)*t.r*.8,a=e.cell(r,i);if((a===4||a===2)&&r>1&&i>1&&r<s.W-1&&i<s.H-1){let t=Math.floor(i)*s.W+Math.floor(r);s.grid[t]=0,e.ev.push({k:`smash`,x:r,z:i,i:t})}}}})(),t.mover.next(),yield o+.1,t.plates=0,t.shieldOn=!1,t.hold=!1,yield .4},*plates(e,t){yield D(e,t);for(let n=0;n<3;n++){let n=e.nearest(t.x,t.z),r=e.rng.r(0,6);for(let t=0;t<6;t++){let i=r+t*1.047;e.telegraph({x:d(n.x+Math.cos(i)*2.6,1.5,e.room.W-1.5),z:d(n.z+Math.sin(i)*2.6,1.5,e.room.H-1.5),r:1.05,T:1,fall:`plate`,quiet:t>0,foes:!1})}yield .35,e.telegraph({x:n.x,z:n.z,r:1,T:.95,fall:`plate`,foes:!1}),yield 1}}},M=e=>Array.from({length:e},()=>({on:!1,x:0,z:0,px:0,pz:0,vx:0,vz:0,av:0,life:0,dmg:1,pierce:0,home:0,own:0,r:.1,ally:!1,last:null,kind:``})),N=class{constructor(e,t,n){this.D=e,this.B=e.balance,this.run=t,this.df=this.B.difficulty[t.diff],this.spec=n,this.zone=e.zones[n.zi],this.zi=n.zi,this.kind=n.kind||`wave`,this.tier=n.tier||0,this.room=n.room||v({...n,zone:this.zone}),this.rng=new u(l(n.seed,`sim`)),this.ev=[],this.t=0,this.phase=`play`,this.shots=M(200),this.eshots=M(520),this.enemies=[],this.tele=[],this.lasers=[],this.puddles=[],this.pickups=[],this.lobs=[],this.sphere=null,this.boss=null,this.needle=0,this.cleared=!1,this.clearT=0,this.pot=0,this.potRate=0,this.hits=0,this.kills=0,this.chain=t.chain||0,this.chainT=2,this.override=0,this.rockT=2,this.waveI=0,this.waveT=.6,this.exit=null,this.thinkI=0,this.secretHp=6,this.potMul=1,this.fieldT=0;let r=this.room,i=r.exits.find(e=>e.side===r.entry);if(this.entry=i,this.closeDoor(i),this.kind===`boss`||this.kind===`mini`)for(let e of r.exits)this.closeDoor(e);this.crateHp=new Map,this.dist=new Int16Array(r.W*r.H),this.fdist=new Int16Array(r.W*r.H),this.queue=new Int32Array(r.W*r.H),this.players=t.players.map((e,n)=>({i:n,save:e,x:i.x-i.nx*1.6+(t.players.length>1?(n-.5)*.9*!!i.nz:0),z:i.z-i.nz*1.6+(t.players.length>1?(n-.5)*.9*!!i.nx:0),px:0,pz:0,vx:0,vz:0,face:Math.atan2(-i.nz,-i.nx),cd:0,dodge:0,dodgeCd:0,dx:0,dz:0,inv:1.2,down:0,moving:0,seams:e.seams??this.df.seams,fired:0,shotT:9,hitT:9,wantDodge:0}));for(let e of this.players)e.px=e.x,e.pz=e.z;this.waves=this.buildWaves(),this.totalFoes=this.waves.flat().reduce((e,t)=>e+t[1],0),this.bellTime=Math.max(this.B.bell.min,this.B.bell.base+this.totalFoes*this.B.bell.perEnemy-Math.min(8,this.tier*.5))*this.df.bell*(t.early?.7:1),t.early=!1,this.kind===`rest`&&(this.cleared=!0,this.setupRest()),n.boss&&(this.boss=function(e,t){let n=e.D.bosses[t],r=e.room,i=e.run.players.length>1?1.5:1,a=1+(e.spec.tier||0)*.06,o={id:`boss`,bid:t,isBoss:!0,kind:t[0]===`m`?`mini`:`boss`,type:n.model||t,name:n.name,title:n.title,hp:n.hp*i*a,max:n.hp*i*a,r:n.r,x:r.W/2,z:4.6,px:0,pz:0,spd:n.spd*e.df.spd,face:1.57,score:n.score,phase:0,phases:n.phases,gap:n.gap*e.df.cd,wait:2.4,co:null,i:0,enter:2.2,flash:0,glow:0,h:0,walk:0,scale:n.scale||1,foreman:n.foreman,shield:n.shield,shieldOn:!!n.shield,open:0,solid:t!==`b_auditor`,act:``,stun:0,front:n.model===`bulwark`,mx:0,mz:0,plates:1};return t===`b_switch`&&(o.z=2.4,o.turrets=[[2.2,5],[r.W-2.2,5],[2.2,r.H-2.6],[r.W-2.2,r.H-2.6]].map(([e,t])=>({x:e,z:t,a:0}))),t===`b_double`&&(o.parts=[0,1].map(e=>({id:`part`+e,i:e,isBoss:!0,part:o,x:r.W/2+(e?4:-4),z:5.5,px:0,pz:0,hp:o.hp/2,max:o.hp/2,r:n.r,h:0,high:!1,enter:2.2,flash:0,face:1.57,type:`press`}))),t===`b_ladle`&&(o.z=3.2),o.px=o.x,o.pz=o.z,o}(this,n.boss),this.say(`boss`)),t.mode===`rush`&&this.kind===`wave`&&(this.bellTime*=.8),this.field()}buildWaves(){if(this.kind!==`wave`&&this.kind!==`plain`)return[];let e=JSON.parse(JSON.stringify(this.spec.waves||[])),t=this.spec.mod,n=this.run.players.length,r=t=>{for(let n=0;n<t;n++){let t=this.rng.pick(e),n=this.rng.pick(t);n[0]!==`fitter`&&n[0]!==`switchman`?n[1]++:t[0][1]++}};if(t===`rich`&&(r(2),this.potMul=1.6),t===`crib`&&r(1),t===`quiet`){for(let t of e)for(let e of t)e[1]=Math.max(1,Math.round(e[1]*.6));this.potMul=.4}return r(Math.floor(this.tier*.8)+(n>1?2:0)),e}setupRest(){let e=this.room;this.rng.shuffle([`rivet`,`fan`,`slug`,`seeker`]).slice(0,2).concat(this.rng.pick([`boots`,`seam`,`life`])).forEach((t,n)=>this.pickups.push({k:t,x:e.W/2+(n-1)*3,z:e.H/2-.5,life:1e9,choice:!0,t:0}))}closeDoor(e){e.open=!1,this.doorCells(e,8)}openDoor(e){e.open||(e.open=!0,this.doorCells(e,0),this.ev.push({k:`door`,x:e.x,z:e.z}))}doorCells(e,t){let n=this.room,r=Math.floor(e.x),i=Math.floor(e.z);for(let a=-1;a<=1;a++)n.grid[(i+(e.nx?a:0))*n.W+r+(e.nz?a:0)]=t}cell(e,t){let n=this.room,r=Math.floor(e),i=Math.floor(t);return r<0||i<0||r>=n.W||i>=n.H?-1:n.grid[i*n.W+r]}floorAt(e,t){let n=this.room,r=Math.floor(e),i=Math.floor(t);return r<0||i<0||r>=n.W||i>=n.H?0:n.floor[i*n.W+r]}slagState(e){let t=this.B.hazards.slag,n=t.hot+t.warn+t.cool,r=(this.t+(e===6?n/2:0)+t.hot*.5)%n;return r<t.hot?`hot`:r<t.hot+t.cool?`cool`:`warn`}isHot(e,t){let n=this.floorAt(e,t);return(n===5||n===6)&&this.slagState(n)===`hot`}los(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/.3);for(let i=1;i<a;i++){let o=this.cell(e+(n-e)*i/a,t+(r-t)*i/a);if(o<0||_(o))return!1}return!0}ray(e,t,n,r=40,i=!1){let a=Math.cos(n)*.1,o=Math.sin(n)*.1,s=0;for(;s<r;){e+=a,t+=o,s+=.1;let n=this.cell(e,t);if(n<0||!i&&_(n))break}return s}collide(e,t,n=!1){let r=this.room,i=!1;for(let a=0;a<2;a++){let a=Math.floor(e.x-t),o=Math.floor(e.x+t),s=Math.floor(e.z-t),c=Math.floor(e.z+t);for(let l=s;l<=c;l++)for(let s=a;s<=o;s++){let a=s<0||l<0||s>=r.W||l>=r.H?+!this.outOK(s,l,e):r.grid[l*r.W+s];if(!a||n&&a===3)continue;let o=d(e.x,s,s+1),c=d(e.z,l,l+1),u=e.x-o,f=e.z-c,p=u*u+f*f;if(!(p>=t*t)){if(i=!0,p>1e-9){let n=Math.sqrt(p),r=(t-n)/n;e.x+=u*r,e.z+=f*r}else{let n=e.x-s,r=s+1-e.x,i=e.z-l,a=l+1-e.z,o=Math.min(n,r,i,a);o===n?e.x=s-t:o===r?e.x=s+1+t:e.z=o===i?l-t:l+1+t}}}}return i}outOK(e,t,n){if(n.i===void 0)return!1;for(let n of this.room.exits)if(n.open&&(n.nx?Math.abs(t+.5-n.z)<1.6&&Math.sign(e-this.room.W/2)===n.nx:Math.abs(e+.5-n.x)<1.6&&Math.sign(t-this.room.H/2)===n.nz))return!0;return!1}bfs(e,t){let n=this.room,r=this.queue;e.fill(9999);let i=0,a=0;for(let i of t){let t=d(Math.floor(i.z),0,n.H-1)*n.W+d(Math.floor(i.x),0,n.W-1);e[t]===9999&&(e[t]=0,r[a++]=t)}for(;i<a;){let t=r[i++],o=e[t]+1,s=t%n.W;for(let[i,c]of[[t+1,s<n.W-1],[t-1,s>0],[t+n.W,!0],[t-n.W,!0]])if(c&&i>=0&&i<n.grid.length&&e[i]===9999&&n.grid[i]===0){let t=n.floor[i];if((t===5||t===6)&&this.slagState(t)!==`cool`)continue;e[i]=o,r[a++]=i}}}field(){let e=this.players.filter(e=>!e.down);this.bfs(this.dist,e.length?e:this.players)}flow(e,t,n=!1){let r=this.room,i=Math.floor(e),a=Math.floor(t);if(i<0||a<0||i>=r.W||a>=r.H)return null;let o=this.dist,s=n?-1:o[a*r.W+i],c=0,l=0,u=!1;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){if(!f&&!d)continue;let p=i+f,m=a+d;if(p<0||m<0||p>=r.W||m>=r.H)continue;let h=m*r.W+p;if(r.grid[h]||o[h]===9999||f&&d&&(r.grid[a*r.W+p]||r.grid[m*r.W+i]))continue;let g=o[h]+(f&&d?.4:0);(n?g>s:g<s)&&(s=g,c=p+.5-e,l=m+.5-t,u=!0)}if(!u)return null;let d=Math.hypot(c,l)||1;return[c/d,l/d]}nearest(e,t){let n=null,r=1e9;for(let i of this.players)if(!i.down){let a=(i.x-e)**2+(i.z-t)**2;a<r&&(r=a,n=i)}return n||this.players[0]}foes(){return this.boss&&!this.boss.dead?this.boss.parts?this.enemies.concat(this.boss.parts.filter(e=>e.hp>0)):this.enemies.concat(this.boss):this.enemies}say(e){this.ev.push({k:`say`,kind:e,n:this.rng.i(0,9)})}eshot(e,t,n,r,i={}){let a=this.eshots.find(e=>!e.on);if(!a)return null;Object.assign(a,{on:!0,x:e,z:t,px:e,pz:t,av:0,life:9,r:.13,ally:!1,kind:``,own:i.own||0,dmg:1,...i});let o=r*this.df.shot;return a.vx=Math.cos(n)*o,a.vz=Math.sin(n)*o,a}fire(e){let t=this.B.tools[e.save.tool],n=t.levels[e.save.lvl];e.cd=1/n.rate;let r=e.face,i=this.run.assist??this.B.player.aimAssist;if(i){let n=i,a=null;for(let i of this.foes()){if(i.enter>0||Math.hypot(i.x-e.x,i.z-e.z)>t.range)continue;let o=Math.atan2(i.z-e.z,i.x-e.x),s=Math.abs(p(r,o));s<Math.max(n,0)&&this.los(e.x,e.z,i.x,i.z)&&(n=s,a=o)}a!==null&&(r=a)}let a=e.x+Math.cos(e.face)*.42,o=e.z+Math.sin(e.face)*.42;for(let i=0;i<n.n;i++){let s=this.shots.find(e=>!e.on);if(!s)break;let c=r+(n.n>1?(i/(n.n-1)-.5)*n.arc:0);Object.assign(s,{on:!0,x:a,z:o,px:a,pz:o,vx:Math.cos(c)*t.spd,vz:Math.sin(c)*t.spd,av:0,life:t.range/t.spd,dmg:n.dmg,pierce:n.pierce||0,home:n.home||0,own:e.i,r:e.save.tool===`slug`?.2:.13,ally:!0,last:null,kind:e.save.tool})}e.shotT=0,this.run.stats.shots=(this.run.stats.shots||0)+1,this.ev.push({k:`shot`,x:a,z:o,a:e.face,tool:e.save.tool})}telegraph(e){this.tele.push({t:0,r:1,T:.8,kind:`circle`,...e}),e.quiet||this.ev.push({k:`warn`,x:e.x,z:e.z})}laser(e){let t={t:0,warn:.8,on:1.2,av:0,w:.16,len:0,ally:!1,...e};return t.len=this.ray(t.x,t.z,t.a,40,t.thru),this.lasers.push(t),this.ev.push({k:`laserwarn`,x:t.x,z:t.z}),t}puddle(e,t,n,r){this.cell(e,t)===0&&this.puddles.push({x:e,z:t,r:n,life:r,t:0})}hurt(e,t,n,r=0){return e.dead||e.enter>0?!1:e.shieldOn?(this.ev.push({k:`tink`,x:e.x-Math.cos(r)*e.r,z:e.z-Math.sin(r)*e.r}),!1):(e.hp-=t,e.flash=.09,this.chainT=this.B.chain.hold,this.ev.push({k:`hit`,x:e.x,z:e.z,a:r,big:!!e.isBoss}),e.hp<=0&&!e.isBoss&&this.kill(e,n),!0)}kill(e,t){if(e.dead)return;e.dead=!0;let n=this.run.stats;this.kills++,n.kills=(n.kills||0)+1,n[`k_`+e.type]=(n[`k_`+e.type]||0)+1,t===`press`&&(n.pressKill=(n.pressKill||0)+1),t===`sphere`&&(n.sphereCrush=(n.sphereCrush||0)+1),this.run.chainN=(this.run.chainN||0)+1,this.chainT=this.B.chain.hold;let r=this.chainMul();r>(n.bestChain||0)&&(n.bestChain=r);let i=Math.round(e.score*r*(t===`sphere`?this.B.sphere.crushMul:1));this.score(i),this.ev.push({k:`boom`,x:e.x,z:e.z,type:e.type,pts:i,m:r,by:t});for(let t=this.rng.i(1,3);t--;)this.pickups.push({k:`washer`,x:d(e.x+this.rng.r(-.5,.5),1.3,this.room.W-1.3),z:d(e.z+this.rng.r(-.5,.5),1.3,this.room.H-1.3),life:16,t:0});if(this.run.dropT>=this.B.drops.every&&this.cell(e.x,e.z)===0&&(this.run.dropT=0,this.drop(e.x,e.z)),this.df.revenge&&t!==`press`&&t!==`sphere`){let t=this.nearest(e.x,e.z);this.eshot(e.x,e.z,Math.atan2(t.z-e.z,t.x-e.x),4)}if(e.type===`bellows`)for(let t=0;t<6;t++)this.eshot(e.x,e.z,t*1.047,2.6)}drop(e,t,n){if(!n){let e=this.B.drops.pool,t=[];for(let n in e)for(let r=0;r<e[n];r++)t.push(n);n=this.rng.pick(t);let r=this.players[0].save;n===`boots`&&r.boots>=this.B.player.bootMax&&(n=`snooze`),n===`seam`&&this.players.every(e=>e.seams>=this.df.seams)&&(n=r.tool)}this.pickups.push({k:n,x:e,z:t,life:22,t:0}),this.ev.push({k:`drop`,x:e,z:t})}chainMul(){return Math.min(this.B.chain.max,1+Math.floor((this.run.chainN||0)/this.B.chain.step))}score(e){let t=this.run;e=Math.round(e*this.df.score),t.score+=e;let n=this.B.extraLife;return t.nextLife||=n.first,t.score>=t.nextLife&&(t.nextLife+=n.every,t.lives++,this.ev.push({k:`life`})),e}hitPlayer(e,t){if(e.down||e.inv>0||e.dodge>this.B.player.dodgeTime-this.B.player.dodgeInv||this.phase!==`play`||this.run.god)return!1;this.hits++,this.run.zoneHits=(this.run.zoneHits||0)+1,e.seams--,e.hitT=0,this.run.chainN=0;let n=this.pot;return this.pot=e.seams>0?this.pot*.5:0,n>60&&this.ev.push({k:`potlost`}),e.seams>0?(e.inv=this.B.player.invAfterHit,this.ev.push({k:`phit`,x:e.x,z:e.z,i:e.i}),this.say(`hit`)):(e.down=this.B.player.downTime,e.save.lvl=Math.max(0,e.save.lvl-1),this.choice||this.run.lives--,this.run.stats.deaths=(this.run.stats.deaths||0)+1,this.ev.push({k:`pdown`,x:e.x,z:e.z,i:e.i,src:t}),this.say(`down`)),!0}step(e,t){if(this.t+=e,this.phase===`done`)return;let n=this.run;n.time+=e,this.kind!==`rest`&&(n.dropT+=e/this.df.drop),this.chainT-=e,this.chainT<=0&&n.chainN&&(n.chainN=0),this.fieldT-=e,this.fieldT<=0&&(this.fieldT=.16,this.field()),this.override=Math.max(0,this.override-e);for(let n of this.players)this.stepPlayer(n,e,t[n.i]||{});if(this.phase!==`done`){this.stepSpawns(e),this.thinkI++;for(let t of this.enemies)t.dead||w(this,t,e);this.boss&&!this.boss.dead&&function(e,t,n){if(t.px=t.x,t.pz=t.z,t.flash=Math.max(0,t.flash-n),t.glow=Math.max(0,t.glow-n*2),t.stun>0&&(t.stun-=n),t.enter>0){if(t.enter-=n,t.parts)for(let e of t.parts)e.enter=t.enter;return}if(t.parts){let r=0;for(let i of t.parts)i.px=i.x,i.pz=i.z,i.flash=Math.max(0,i.flash-n),r+=Math.max(0,i.hp),i.hp<=0&&!i.gone&&(i.gone=!0,e.ev.push({k:`bosspart`,x:i.x,z:i.z}));t.hp=r;let i=t.parts.filter(e=>e.hp>0);i.length&&(t.x=i.reduce((e,t)=>e+t.x,0)/i.length,t.z=i.reduce((e,t)=>e+t.z,0)/i.length)}if(t.shield&&t.open>0&&(t.open-=n,t.open<=0&&(t.shieldOn=!0,e.ev.push({k:`shieldup`,x:t.x,z:t.z}))),t.hp<=0)return function(e,t){t.dead=!0,t.hp=0;for(let t of e.eshots)t.on=!1;e.lasers.length=0,e.tele.length=0,e.puddles.length=0;for(let t of e.enemies)t.dead||e.kill(t,`slam`);let n=e.chainMul(),r=e.score(t.score*n),i=e.run.stats;if(e.ev.push({k:`bossdown`,x:t.x,z:t.z,pts:r,m:n,bid:t.bid,foreman:t.foreman}),e.hits||(i.nohitboss=1),t.kind===`boss`&&(i[`boss`+e.zi]=1,e.run.zoneHits||(i.nohitzone=1),e.run.players.length>1&&(i.coopzone=1)),e.pickups.push({k:`life`,x:e.room.W/2,z:e.room.H/2,life:60,t:0}),e.spec.final){let n=e.room;t.x=t.px=n.W/2,t.z=t.pz=4.2,e.choice={t:0,hold:0,lift:0,shot:1.5,lx:n.W/2-7,bx:n.W/2+7,z:n.H/2+1};for(let t of[e.choice.lx,e.choice.bx])for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)n.grid[Math.floor(e.choice.z+i)*n.W+Math.floor(t+r)]=0;for(let t=0;t<n.grid.length;t++){let r=t%n.W,i=t/n.W|0;r>0&&i>0&&r<n.W-1&&i<n.H-1&&n.grid[t]&&(n.grid[t]=0,e.ev.push({k:`smash`,x:r+.5,z:i+.5,i:t}))}e.needle=0,e.ev.push({k:`choice`})}else e.clear()}(e,t);let r=t.hp/t.max,i=Math.min(t.phases.length-1,Math.floor((1-r)*t.phases.length));if(i>t.phase){t.phase=i,t.co=null,t.wait=1.8,t.i=0,t.act=`phase`,t.vuln=0;for(let t of e.eshots)t.on=!1;e.lasers.length=0,e.tele.length=0,e.ev.push({k:`phase`,x:t.x,z:t.z,n:i}),function(e,t,n){let r=e.room,i=[];for(let e=0;e<r.grid.length;e++){let t=e%r.W,n=e/r.W|0;t>0&&n>0&&t<r.W-1&&n<r.H-1&&(r.grid[e]===4||r.grid[e]===2||r.grid[e]===6)&&i.push(e)}for(let t of i)(n>1||e.rng.chance(.5))&&(r.grid[t]=0,e.ev.push({k:`smash`,x:t%r.W+.5,z:(t/r.W|0)+.5,i:t}));t.bid===`b_auditor`&&n===2&&(r.dark=!0)}(e,t,i),e.players.some(e=>!e.down)&&e.drop(d(t.x,3,e.room.W-3),e.room.H/2)}let a=e.nearest(t.x,t.z);if((!t.mover||t.mover.next(n).done)&&(t.mover=null),t.wait-=n,t.wait<=0){if(!t.co){if(a.down){t.wait=.4;return}let n=t.phases[t.phase],r=n[t.i++%n.length].split(`:`);t.act=r[0],t.co=ee[r[0]](e,t,r)}let n=t.co.next();n.done?(t.co=null,t.act=``,t.wait=t.gap*e.rng.r(.8,1.2)):t.wait=n.value}if(!t.mover&&t.spd&&!t.hold&&function(e,t,n,r){let i=e.room;if(t.tw=(t.tw||0)-r,t.tw<=0){if(t.tw=e.rng.r(1.2,2.4),t.bid===`b_ladle`)t.tx=e.rng.r(5,i.W-5),t.tz=3.2;else{let r=e.rng.r(0,6.28),a=e.rng.r(4,6.5);t.tx=d(n.x+Math.cos(r)*a,3,i.W-3),t.tz=d(n.z+Math.sin(r)*a,3,i.H-4)}}if(t.parts)for(let a of t.parts)a.hp>0&&!a.busy&&T(e,a,d(n.x+(a.i?4.5:-4.5),3,i.W-3),d(n.z-5,3,i.H-5),t.spd*.55,r,t.r);else T(e,t,t.tx,t.tz,t.spd*(t.act?.45:1),r,Math.min(t.r,.95))}(e,t,a,n),t.lockFace||(t.face=m(t.face,Math.atan2(a.z-t.z,a.x-t.x),(t.front?1.6:3)*n)),!t.parts)for(let n of e.players)!n.down&&!t.high&&Math.hypot(n.x-t.x,n.z-t.z)<t.r*.8+.22&&e.hitPlayer(n,`boss`)}(this,this.boss,e),this.choice&&this.stepChoice(e),this.stepHazards(e),this.stepShots(e),this.stepSphere(e),this.stepPickups(e),this.stepBell(e);for(let e=this.enemies.length-1;e>=0;e--)this.enemies[e].dead&&this.enemies.splice(e,1)}}stepPlayer(e,t,n){let r=this.B.player;if(e.px=e.x,e.pz=e.z,e.cd-=t,e.dodgeCd-=t*(1+e.save.boots*.06),e.inv=Math.max(0,e.inv-t),e.shotT+=t,e.hitT+=t,e.wantDodge-=t,e.down>0){if(e.down-=t,e.down<=0){if(this.run.lives<0){e.gone=!0,e.down=1e9,this.players.every(e=>e.gone)&&(this.phase=`done`,this.ev.push({k:`gameover`}));return}e.down=0,e.x=e.px=this.entry.x-this.entry.nx*1.6,e.z=e.pz=this.entry.z-this.entry.nz*1.6,e.inv=r.invAfterDeath,e.seams=this.df.seams;for(let t of this.eshots)t.on&&Math.hypot(t.x-e.x,t.z-e.z)<5&&(t.on=!1);this.sphere&&=null,this.needle=Math.min(this.needle,.35),this.ev.push({k:`respawn`,x:e.x,z:e.z})}return}let i=n.mx||0,a=n.mz||0,o=Math.hypot(i,a);if(o>1&&(i/=o,a/=o),n.aim==null?o>.2&&!(n.fire&&n.lock)&&(e.face=Math.atan2(a,i)):e.face=n.aim,n.dodge&&(e.wantDodge=.12),e.wantDodge>0&&e.dodgeCd<=0&&e.dodge<=0){e.dodge=r.dodgeTime,e.dodgeCd=r.dodgeCd,e.wantDodge=0;let t=o>.2?Math.atan2(a,i):e.face;e.dx=Math.cos(t),e.dz=Math.sin(t),this.ev.push({k:`dodge`,x:e.x,z:e.z,i:e.i})}let s=r.speed*(1+e.save.boots*r.bootStep),c=i*s,l=a*s;if(e.dodge>0){let n=r.dodgeDist/r.dodgeTime;e.dodge-=t,e.vx=e.dx*n,e.vz=e.dz*n,e.dodge<=0&&(e.vx=c,e.vz=l)}else{let n=r.accel*t,i=c-e.vx,a=l-e.vz,o=Math.hypot(i,a);o<=n?(e.vx=c,e.vz=l):(e.vx+=i/o*n,e.vz+=a/o*n)}let u=0,d=0,f=this.floorAt(e.x,e.z);if(f>=1&&f<=4){let e=this.B.hazards.belt;u=[e,0,-e,0][f-1],d=[0,e,0,-e][f-1]}if(e.x+=(e.vx+u)*t,e.z+=(e.vz+d)*t,this.collide(e,r.radius),this.boss&&!this.boss.dead&&this.boss.solid){for(let t of this.boss.parts||[this.boss])if(t.hp>0&&!t.high){let n=e.x-t.x,i=e.z-t.z,a=Math.hypot(n,i),o=t.r*.8+r.radius;a<o&&a>.01&&(e.x+=n/a*(o-a),e.z+=i/a*(o-a),this.collide(e,r.radius))}}this.cell(e.x,e.z)<0&&!this.outOK(Math.floor(e.x),Math.floor(e.z),e)&&(e.x=this.entry.x-this.entry.nx*1.6,e.z=this.entry.z-this.entry.nz*1.6),e.moving=o>.15?o:0,e.dodge<=0&&this.isHot(e.x,e.z)&&this.hitPlayer(e,`slag`),n.fire&&e.cd<=0&&this.fire(e);for(let t of this.room.exits)if(t.open&&(t.nx?Math.abs(e.z-t.z)<1.6&&(e.x-t.x)*t.nx>.25:Math.abs(e.x-t.x)<1.6&&(e.z-t.z)*t.nz>.25))return this.leave(t)}leave(e){if(this.phase!==`play`)return;this.phase=`done`,this.exit=e;let t=this.run,n=0;this.cleared&&this.kind!==`rest`?((n=Math.round(this.pot))&&this.score(n),n>(t.stats.bestPot||0)&&(t.stats.bestPot=n)):this.cleared||(t.early=!0,this.say(`leave`));for(let e of this.players)e.save.seams=e.down?this.df.seams:e.seams;this.ev.push({k:`exit`,paid:n,cleared:this.cleared,mod:e.mod,side:e.side})}stepSpawns(e){if(this.kind===`rest`||this.boss||this.cleared)return;let t=this.enemies.length;if(this.waveI<this.waves.length){if(this.waveT-=e,this.waveT<=0||this.waveI>0&&t===0&&this.waveT>.5){if(this.waveT>.5){this.waveT=.5;return}for(let[e,t]of this.waves[this.waveI])for(let n=0;n<t;n++)this.spawn(e);this.waveI++,this.waveT=9,this.waveI===1&&this.rng.chance(.6)&&this.say(`spot`)}}else t||this.clear()}spot(e=6){let t=this.room,n=null;for(let r=0;r<60;r++){let r=this.rng.i(1,t.W-2),i=this.rng.i(1,t.H-2),a=i*t.W+r;if(t.grid[a]||t.floor[a]>4||this.dist[a]===9999||b(t,r+.5,i+.5,2.5))continue;let o=99;for(let e of this.players)o=Math.min(o,Math.hypot(e.x-r,e.z-i));if(!(this.enemies.some(e=>Math.hypot(e.x-r-.5,e.z-i-.5)<1.5)||t.presses.some(e=>Math.hypot(e.x-r,e.z-i)<1.8))){if(o>=e)return{x:r+.5,z:i+.5};(!n||o>n.d)&&(n={x:r+.5,z:i+.5,d:o})}}return n||{x:t.W/2,z:t.H/2}}spawn(e,t){let n=t||this.spot(),r=function(e,t,n,r){let i=e.D.enemies[t],a={id:x++,type:t,x:n,z:r,px:n,pz:r,hp:i.hp,max:i.hp,r:i.r,score:i.score,spd:i.spd*e.df.spd,face:0,st:`move`,tm:0,cd:i.cd*e.rng.r(.5,1.1),enter:1.05,stun:0,flash:0,glow:0,seed:e.rng.r(0,9),think:e.rng.r(0,.12),mx:0,mz:0,hop:0,h:0,walk:0,dead:!1},o=e.nearest(n,r);return a.face=Math.atan2(o.z-r,o.x-n),t===`switchman`&&(a.fix=!0),a}(this,e,n.x,n.z);return this.enemies.push(r),this.ev.push({k:`enter`,x:n.x,z:n.z,type:e}),r}clear(){if(this.cleared)return;this.cleared=!0,this.clearT=0;let e=this.run;e.stats.rooms=(e.stats.rooms||0)+1,this.pot+=this.B.pot.clearBase*(1+this.zi)*this.potMul;for(let e of this.room.exits)e!==this.entry&&this.openDoor(e);for(let e of this.eshots)e.on=!1;this.lasers.length=0,this.tele.length=0,this.spec.mod===`crib`&&this.drop(this.room.W/2,this.room.H/2+.1,this.rng.pick([`rivet`,`fan`,`slug`,`seeker`])),this.ev.push({k:`clear`}),this.say(`clear`)}stepBell(e){if(this.kind===`rest`&&(this.clearT+=e),this.kind===`rest`||this.phase!==`play`)return;let t=this.kind===`boss`||this.kind===`mini`;if(this.cleared&&(this.clearT+=e),(!t||this.cleared)&&!this.sphere){let t=this.needle;this.needle=Math.min(1,this.needle+e/this.bellTime*(this.cleared?Math.max(this.B.bell.afterClear,1):1)),t<.75&&this.needle>=.75&&this.ev.push({k:`bellsoon`}),this.needle>=1&&this.callSphere()}if(this.cleared){let t=this.B.pot,n=!1;if(this.sphere&&this.sphere.warn<=0)for(let e of this.players)!e.down&&Math.hypot(e.x-this.sphere.x,e.z-this.sphere.z)<t.nearDist&&(n=!0);n&&(this.run.stats.nearSec=(this.run.stats.nearSec||0)+e),this.near=n,this.potRate=t.perSec*(1+this.zi*.5)*(1+this.clearT/6)**t.power*(this.sphere?t.sphereMul:1)*(n?t.nearMul:1)*this.potMul,this.pot+=this.potRate*e}}stepChoice(e){let t=this.choice,n=this.room;if(t.t+=e,t.holding=t.lifting=!1,!(t.t<2)){for(let e of this.players)e.down||(Math.hypot(e.x-t.bx,e.z-t.z)<1.15&&(t.holding=!0),Math.hypot(e.x-t.lx,e.z-t.z)<1&&(t.lifting=!0));if(t.hold=t.holding?t.hold+e/9:Math.max(0,t.hold-e/14),t.lift=t.lifting?t.lift+e/1.4:0,this.needle=Math.min(1,t.hold),t.shot-=e,t.shot<=0){t.shot=(t.hold>.5?1.15:1.7)*this.df.cd;let e=this.nearest(t.bx,t.z),r=t.hold>.5?14:10,i=this.rng.r(0,1);for(let e=0;e<r;e++)this.eshot(this.boss.x,this.boss.z,i+e/r*6.283,3.1,{boss:!0,own:`boss`,r:.15});this.ev.push({k:`bshot`,x:this.boss.x,z:this.boss.z}),t.hold>.25&&this.rng.chance(.6)&&this.telegraph({x:d(e.x+this.rng.r(-2.4,2.4),1.5,n.W-1.5),z:d(e.z+this.rng.r(-2.4,2.4),1.5,n.H-1.5),r:.95,T:1.05,fall:`plate`,foes:!1})}if(t.lift>=1&&(t.lift=0,t.t=0,this.run.stats.lift=1,this.ev.push({k:`lift`})),t.hold>=1){this.phase=`choice`;for(let e of this.eshots)e.on=!1;this.tele.length=0,this.ev.push({k:`ending`})}}}callSphere(){let e=this.room,t=this.nearest(e.W/2,e.H/2),n=[[.8,e.H/2],[e.W-.8,e.H/2],[e.W/2,.8],[e.W/2,e.H-.8]].sort((e,n)=>Math.hypot(n[0]-t.x,n[1]-t.z)-Math.hypot(e[0]-t.x,e[1]-t.z))[0];this.sphere={x:n[0],z:n[1],px:n[0],pz:n[1],vx:0,vz:0,warn:this.B.sphere.warn,t:0,r:this.B.sphere.radius,a:Math.atan2(t.z-n[1],t.x-n[0])},this.ev.push({k:`bell`,x:n[0],z:n[1]}),this.say(this.cleared?`pot`:`sphere`)}stepSphere(e){let t=this.sphere,n=this.B.sphere;if(!t)return;if(t.px=t.x,t.pz=t.z,t.warn>0){t.warn-=e,t.warn<=0&&this.ev.push({k:`sphere`,x:t.x,z:t.z});return}t.t+=e;let r=this.nearest(t.x,t.z),i=Math.min(n.maxSpeed,n.speed+n.accelPerSec*t.t)*this.df.sphere;t.a=m(t.a,Math.atan2(r.z-t.z,r.x-t.x),n.turn*e),t.vx=Math.cos(t.a)*i,t.vz=Math.sin(t.a)*i,t.x+=t.vx*e,t.z+=t.vz*e;for(let e of this.players)!e.down&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+this.B.player.hitRadius&&this.hitPlayer(e,`sphere`);for(let e of this.enemies)!e.dead&&e.enter<=0&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+e.r*.8&&(e.shieldOn=!1,this.kill(e,`sphere`));let a=this.cell(t.x,t.z);a===2&&this.breakCrate(Math.floor(t.x),Math.floor(t.z),99),t.step=(t.step||0)+i*e,t.step>1.6&&(t.step=0,this.ev.push({k:`sphstep`,x:t.x,z:t.z,wall:a>0&&a!==3}))}breakCrate(e,t,n){let r=this.room,i=t*r.W+e,a=(this.crateHp.get(i)??5)-n;this.crateHp.set(i,a),a<=0&&r.grid[i]===2?(r.grid[i]=0,this.ev.push({k:`crate`,x:e+.5,z:t+.5,i})):this.ev.push({k:`cratehit`,x:e+.5,z:t+.5})}wallHit(e,t){let n=Math.floor(e.x),r=Math.floor(e.z);t===2?this.breakCrate(n,r,e.dmg||1):t===5&&e.ally&&(--this.secretHp,this.ev.push({k:`secrethit`,x:e.x,z:e.z}),this.secretHp<=0&&(this.room.grid[r*this.room.W+n]=4,this.pickups.push({k:`keep`,x:n+.5,z:r+1.5,life:1e9,t:0}),this.ev.push({k:`secret`,x:n+.5,z:r+.5}))),this.ev.push({k:`spark`,x:e.px,z:e.pz,ally:e.ally})}stepShots(e){let t=this.foes();for(let n of this.shots){if(!n.on)continue;if(n.px=n.x,n.pz=n.z,n.life-=e,n.home){let r=null,i=60;for(let e of t){if(e.dead||e.enter>0)continue;let t=(e.x-n.x)**2+(e.z-n.z)**2;if(t<i){let a=Math.atan2(e.z-n.z,e.x-n.x);Math.abs(p(Math.atan2(n.vz,n.vx),a))<1.7&&(i=t,r=a)}}if(r!==null){let t=Math.hypot(n.vx,n.vz),i=m(Math.atan2(n.vz,n.vx),r,n.home*e);n.vx=Math.cos(i)*t,n.vz=Math.sin(i)*t}}if(n.x+=n.vx*e,n.z+=n.vz*e,n.life<=0){n.on=!1;continue}let r=this.cell(n.x,n.z);if(r<0||_(r))n.on=!1,r>=0&&this.wallHit(n,r);else{for(let e of t){if(e.dead||e.enter>0||e===n.last||e.high)continue;let t=e.x-n.x,r=e.z-n.z,i=e.r+n.r;if(t*t+r*r<i*i){let t=Math.atan2(n.vz,n.vx);if((e.type===`bulwark`||e.front)&&Math.abs(p(e.face,t+Math.PI))<1.05&&!e.stun){this.ev.push({k:`tink`,x:n.x,z:n.z}),this.hurt(e,n.dmg*(n.kind===`slug`?.35:.16),n.own,t),n.on=!1;break}if(this.hurt(e,n.dmg,n.own,t),n.last=e,n.pierce--<=0){n.on=!1;break}}}n.on&&this.sphere&&this.sphere.warn<=0&&Math.hypot(n.x-this.sphere.x,n.z-this.sphere.z)<this.sphere.r+.1&&(n.on=!1,this.ev.push({k:`tink`,x:n.x,z:n.z}))}}let n=this.B.player.hitRadius;for(let r of this.eshots){if(!r.on)continue;if(r.px=r.x,r.pz=r.z,r.life-=e,r.av){let t=Math.cos(r.av*e),n=Math.sin(r.av*e),i=r.vx;r.vx=i*t-r.vz*n,r.vz=i*n+r.vz*t,r.avT!==void 0&&(r.avT-=e)<=0&&(r.av=0,r.avT=void 0)}let i=this.floorAt(r.x,r.z),a=0,o=0;if(i>=1&&i<=4){let e=this.B.hazards.belt*.45;a=[e,0,-e,0][i-1],o=[0,e,0,-e][i-1]}if(r.x+=(r.vx+a)*e,r.z+=(r.vz+o)*e,r.life<=0){r.on=!1;continue}let s=this.cell(r.x,r.z);if(s<0||_(s)&&!(r.thru>0))r.on=!1,s>=0&&this.wallHit(r,s);else if(r.thru>0&&(r.thru-=e),r.ally){for(let e of t)if(!e.dead&&e.enter<=0&&!e.high&&Math.hypot(e.x-r.x,e.z-r.z)<e.r+.15){this.hurt(e,1.5,`ally`,Math.atan2(r.vz,r.vx)),r.on=!1;break}}else{for(let e of this.players)!e.down&&Math.hypot(e.x-r.x,e.z-r.z)<n+r.r&&this.hitPlayer(e,`shot`)&&(r.on=!1);if(r.on&&r.life<8.6&&!r.boss){for(let e of this.enemies)if(!e.dead&&e.enter<=0&&e.id!==r.own&&Math.hypot(e.x-r.x,e.z-r.z)<e.r+.05){this.hurt(e,2,`friend`,Math.atan2(r.vz,r.vx)),r.on=!1;break}}}}}stepHazards(e){let t=this.B.hazards,n=this.room;for(let r of n.presses){r.t+=e;let n=r.t%r.period,i=r.period-t.press.hold-t.press.warn;r.warn=n>i&&n<i+t.press.warn?(n-i)/t.press.warn:0,r.warn&&!r.w0&&(r.w0=1,this.ev.push({k:`presswarn`,x:r.x,z:r.z}));let a=n>=i+t.press.warn;a&&!r.down&&(r.down=1,r.w0=0,this.ev.push({k:`press`,x:r.x,z:r.z}),this.area(r.x,r.z,1.05,`press`,!0)),a||(r.down=0),r.h=a?0:r.warn?1-r.warn*.12:Math.min(1,n/.8),a&&this.area(r.x,r.z,.95,`press`,!0)}let r=t.gate,i=r.on+r.off;for(let t of n.gates){t.t+=e;let n=t.t%i;if(t.state=this.cleared||n<r.off-r.warn?0:n<r.off?1:2,t.state===2){t.was||this.ev.push({k:`gate`,x:t.x1,z:(t.z1+t.z2)/2}),t.was=1;for(let e of this.players)!e.down&&te(e.x,e.z,t.x1,t.z1,t.x2,t.z2)<this.B.player.hitRadius+.08&&this.hitPlayer(e,`gate`)}else t.was=0}for(let r of n.consoles)if(r.cd=Math.max(0,r.cd-e),r.cd<=0&&this.kind!==`rest`&&!this.cleared)for(let e of this.players)!e.down&&Math.hypot(e.x-r.x,e.z-r.z)<.85&&(r.cd=t.override.cool,this.doOverride(r));if(n.rocks&&!this.cleared&&(this.rockT-=e,this.rockT<=0)){this.rockT=t.rock.every*this.df.cd*this.rng.r(.7,1.3);let e=this.rng.pick(this.players);this.telegraph({x:d(e.x+this.rng.r(-3,3),1.5,n.W-1.5),z:d(e.z+this.rng.r(-3,3),1.5,n.H-1.5),r:t.rock.r,T:t.rock.warn,fall:`rock`})}for(let t=this.tele.length-1;t>=0;t--){let r=this.tele[t];if(r.t+=e,r.t>=r.T){if(this.tele.splice(t,1),r.kind===`circle`){if(this.area(r.x,r.z,r.r,r.fall||`slam`,r.foes!==!1),this.ev.push({k:`land`,x:r.x,z:r.z,r:r.r,fall:r.fall}),r.puddle&&this.puddle(r.x,r.z,r.r*.95,r.puddle),r.crate){let e=Math.floor(r.x),t=Math.floor(r.z);this.cell(r.x,r.z)===0&&!this.players.some(n=>Math.hypot(n.x-e-.5,n.z-t-.5)<1)&&!b(n,r.x,r.z,2.5)&&(n.grid[t*n.W+e]=2,this.crateHp.delete(t*n.W+e),this.ev.push({k:`cratenew`,x:e+.5,z:t+.5,i:t*n.W+e}))}if(r.ring)for(let e=0;e<r.ring;e++)this.eshot(r.x,r.z,e/r.ring*6.283+(r.off||0),r.spd||3.6,{boss:!0})}else if(r.kind===`line`){for(let e of this.players)!e.down&&te(e.x,e.z,r.x,r.z,r.x2,r.z2)<r.w+this.B.player.hitRadius&&this.hitPlayer(e,`line`);if(r.puddle){let e=Math.hypot(r.x2-r.x,r.z2-r.z),t=Math.ceil(e/(r.w*1.4));for(let e=0;e<=t;e++)this.puddle(r.x+(r.x2-r.x)*e/t,r.z+(r.z2-r.z)*e/t,r.w,r.puddle)}this.ev.push({k:`landline`,...r})}}}for(let t=this.lasers.length-1;t>=0;t--){let n=this.lasers[t];if(n.t+=e,n.owner){if(n.owner.dead||n.owner.hp<=0||n.owner.stun>0){this.lasers.splice(t,1);continue}n.x=n.owner.x,n.z=n.owner.z}if(n.t>n.warn+n.on)this.lasers.splice(t,1);else if(n.t>n.warn&&(n.live||(n.live=!0,this.ev.push({k:`laser`,x:n.x,z:n.z})),n.a+=n.av*e),this.thinkI%3!=0&&n.len||(n.len=this.ray(n.x,n.z,n.a,40,n.thru)),n.live){let t=n.x+Math.cos(n.a)*n.len,r=n.z+Math.sin(n.a)*n.len;if(!n.ally)for(let e of this.players)!e.down&&te(e.x,e.z,n.x,n.z,t,r)<this.B.player.hitRadius+n.w*.6&&this.hitPlayer(e,`laser`);if(n.ally)for(let i of this.foes())!i.dead&&i!==n.owner&&i.enter<=0&&te(i.x,i.z,n.x,n.z,t,r)<i.r&&this.hurt(i,14*e,`ally`,n.a)}}for(let t=this.puddles.length-1;t>=0;t--){let n=this.puddles[t];if(n.t+=e,n.t>n.life)this.puddles.splice(t,1);else if(n.t<n.life-.6)for(let e of this.players)!e.down&&e.dodge<=0&&Math.hypot(e.x-n.x,e.z-n.z)<n.r*.85&&this.hitPlayer(e,`slag`)}}doOverride(e){this.override=this.B.hazards.override.time,this.run.stats.override=(this.run.stats.override||0)+1,this.ev.push({k:`override`,x:e.x,z:e.z});for(let e of this.enemies)e.type!==`switchman`&&(e.stun=this.B.hazards.override.stun);for(let e of this.lasers)e.ally=!0;for(let e of this.eshots)if(e.on){e.ally=!0,e.av=0;let t=this.foes().filter(e=>!e.dead);if(t.length){let n=this.rng.pick(t),r=Math.hypot(e.vx,e.vz)*1.6,i=Math.atan2(n.z-e.z,n.x-e.x);e.vx=Math.cos(i)*r,e.vz=Math.sin(i)*r,e.life=4}}this.boss&&this.boss.shield&&(this.boss.shieldOn=!1,this.boss.open=7.5)}area(e,t,n,r,i){for(let i of this.players)!i.down&&Math.hypot(i.x-e,i.z-t)<n+this.B.player.hitRadius*.5&&this.hitPlayer(i,r);if(i)for(let i of this.enemies)!i.dead&&i.enter<=0&&Math.hypot(i.x-e,i.z-t)<n+i.r*.3&&(i.shieldOn=!1,this.kill(i,r===`press`?`press`:`slam`))}stepPickups(e){let t=this.B;this.run.stats;for(let n=this.pickups.length-1;n>=0;n--){let r=this.pickups[n];if(r.t+=e,r.life-=e,r.life<=0)this.pickups.splice(n,1);else for(let i of this.players){if(i.down)continue;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o);if(!r.choice&&s<(r.k===`washer`?t.player.magnet:.9)&&s>.05&&r.t>.25){let t=7*e/s;r.x+=a*t,r.z+=o*t}if(s<(r.choice?.75:.5)&&r.t>.15){this.take(i,r),this.pickups.splice(n,1),r.choice&&(this.pickups=this.pickups.filter(e=>!e.choice));return}}}}take(e,t){let n=e.save,r=t.k;if(r===`washer`)this.pot+=this.B.pot.washer*(1+this.zi*.5)*this.potMul,this.run.stats.washers=(this.run.stats.washers||0)+1,this.ev.push({k:`washer`,x:t.x,z:t.z});else{if(this.B.tools[r])n.tool===r?n.lvl=Math.min(4,n.lvl+1):(n.tool=r,n.lvl=Math.min(4,Math.max(n.lvl,0)+ +!!t.choice)),n.lvl===4&&(this.run.stats[`max_`+r]=1);else if(r===`boots`)n.boots=Math.min(this.B.player.bootMax,n.boots+1);else if(r===`snooze`)this.needle=Math.max(0,this.needle-.5),this.sphere&&this.sphere.warn<=0&&(this.sphere=null,this.needle=.5);else if(r===`seam`)for(let e of this.players)e.seams=Math.min(this.df.seams+ +(this.df.seams<2),e.seams+1);else if(r===`life`)this.run.lives++;else if(r===`keep`){this.run.stats.keep||=[];let e=this.D.story.keepsakes[this.zi].id;this.run.stats.keep.includes(e)||this.run.stats.keep.push(e),this.score(2500)}this.score(100),this.ev.push({k:`take`,what:r,x:t.x,z:t.z,i:e.i,lvl:n.lvl})}}};function te(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c?d(((e-n)*o+(t-r)*s)/c,0,1):0;return Math.hypot(e-n-o*l,t-r-s*l)}function ne(e,t){let n=e.balance.difficulty[t.diff],r=(e,t=0)=>({tool:e,lvl:0,boots:t,seams:n.seams});return{v:1,mode:t.mode,diff:t.diff,seed:t.seed>>>0,seedText:t.seedText||``,zi:t.zone||0,startZone:t.zone||0,step:0,n:0,lives:n.lives,score:0,nextLife:0,continues:0,dropT:20,time:0,holes:[],players:Array.from({length:t.players||1},(e,n)=>r(n?t.tool2||`rivet`:t.tool||`rivet`)),stats:{},zoneHits:0,entry:`S`,mod:``,seen:{},over:!1,won:!1}}var re={N:`S`,S:`N`,E:`W`,W:`E`};function ie(e){let t=[];return e.zones.forEach((e,n)=>{let r=e.rooms.filter(e=>e.boss);t.push({zi:n,boss:r[0].boss,mini:!0},{zi:n,boss:r[1].boss}),n<4&&t.push({zi:n,rest:!0})}),t}var ae=1e3,oe=1001,se=1002,ce=1003,le=1004,ue=1005,de=1006,fe=1007,pe=1008,me=1009,he=1010,P=1011,ge=1012,_e=1013,et=1014,F=1015,tt=1016,nt=1017,I=1018,L=1020,rt=35902,it=35899,at=1021,ot=1022,st=1023,ct=1026,lt=1027,ut=1028,dt=1029,ft=1030,pt=1031,mt=1033,ht=33776,gt=33777,_t=33778,en=33779,tn=35840,nn=35841,rn=35842,an=35843,on=36196,sn=37492,cn=37496,ln=37808,un=37809,dn=37810,fn=37811,pn=37812,mn=37813,hn=37814,gn=37815,_n=37816,er=37817,tr=37818,nr=37819,rr=37820,ir=37821,ar=36492,or=36494,sr=36495,cr=36283,lr=36284,ur=36285,dr=36286,fr=2300,pr=2301,mr=2302,hr=2400,gr=2401,_r=2402,ei=3200,ti=3201,ni=`srgb`,ri=`srgb-linear`,ii=`linear`,ai=`srgb`,oi=7680,si=35044,ci=35048,li=2e3,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},di=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(di[e&255]+di[e>>8&255]+di[e>>16&255]+di[e>>24&255]+`-`+di[t&255]+di[t>>8&255]+`-`+di[t>>16&15|64]+di[t>>24&255]+`-`+di[n&63|128]+di[n>>8&255]+`-`+di[n>>16&255]+di[n>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function hi(e,t,n){return(1-n)*e+n*t}function gi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function _i(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var z=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ea=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(na.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(na.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ta.copy(this).projectOnVector(e),this.sub(ta)}reflect(e){return this.sub(ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ta=new B,na=new ea,V=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new V;function ia(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function aa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var oa={};function sa(e){e in oa||(oa[e]=!0,console.warn(e))}var ca=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),la=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),H=function(){let e={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ua(e.r),e.g=ua(e.g),e.b=ua(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=da(e.r),e.g=da(e.g),e.b=da(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ii:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return sa(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return sa(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ri]:{primaries:t,whitePoint:r,transfer:ii,toXYZ:ca,fromXYZ:la,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:r,transfer:ai,toXYZ:ca,fromXYZ:la,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),e}();function ua(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function da(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fa,pa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=aa(`canvas`)),fa.width=e.width,fa.height=e.height;let t=fa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=aa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ua(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ua(t[e]/255)*255):t[e]=ua(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ma=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ga(r[t].image)):e.push(ga(r[t]))}else e=ga(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ga(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var _a=0,eo=new B,to=class e extends ui{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=oe,i=oe,a=de,o=pe,s=st,c=me,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=mi(),this.name=``,this.source=new ha(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ae:e.x-=Math.floor(e.x);break;case oe:e.x=e.x<0?0:1;break;case se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ae:e.y-=Math.floor(e.y);break;case oe:e.y=e.y<0?0:1;break;case se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};to.DEFAULT_IMAGE=null,to.DEFAULT_MAPPING=300,to.DEFAULT_ANISOTROPY=1;var no=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new no(0,0,e,t),this.scissorTest=!1,this.viewport=new no(0,0,e,t);let r=new to({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},so=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lo):lo.fromBufferAttribute(r,t),lo.applyMatrix4(e.matrixWorld),this.expandByPoint(lo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lo),lo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),ts.subVectors(this.max,es),fo.subVectors(e.a,es),po.subVectors(e.b,es),mo.subVectors(e.c,es),ho.subVectors(po,fo),go.subVectors(mo,po),_o.subVectors(fo,mo);let t=[0,-ho.z,ho.y,0,-go.z,go.y,0,-_o.z,_o.y,ho.z,0,-ho.x,go.z,0,-go.x,_o.z,0,-_o.x,-ho.y,ho.x,0,-go.y,go.x,0,-_o.y,_o.x,0];return!is(t,fo,po,mo,ts)||(t=[1,0,0,0,1,0,0,0,1],!is(t,fo,po,mo,ts))?!1:(ns.crossVectors(ho,go),t=[ns.x,ns.y,ns.z],is(t,fo,po,mo,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(co[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),co[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),co[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),co[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),co[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),co[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),co[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),co[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(co)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},co=[new B,new B,new B,new B,new B,new B,new B,new B],lo=new B,uo=new so,fo=new B,po=new B,mo=new B,ho=new B,go=new B,_o=new B,es=new B,ts=new B,ns=new B,rs=new B;function is(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rs.fromArray(e,a);let o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),s=t.dot(rs),c=n.dot(rs),l=r.dot(rs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var as=new so,os=new B,ss=new B,cs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?as.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(os,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(ss)),this.expandByPoint(os.copy(e.center).sub(ss)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=new B,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,n=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){ps.subVectors(t,e),ms.subVectors(n,e),hs.crossVectors(ps,ms);let a=this.direction.dot(hs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fs.subVectors(this.origin,e);let s=o*this.direction.dot(ms.crossVectors(fs,ms));if(s<0)return null;let c=o*this.direction.dot(ps.cross(fs));if(c<0||s+c>a)return null;let l=-o*fs.dot(hs);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ec.setFromMatrixColumn(e,0).length(),i=1/ec.setFromMatrixColumn(e,1).length(),a=1/ec.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nc,e,rc)}lookAt(e,t,n){let r=this.elements;return oc.subVectors(e,t),oc.lengthSq()===0&&(oc.z=1),oc.normalize(),ic.crossVectors(n,oc),ic.lengthSq()===0&&(Math.abs(n.z)===1?oc.x+=1e-4:oc.z+=1e-4,oc.normalize(),ic.crossVectors(n,oc)),ic.normalize(),ac.crossVectors(oc,ic),r[0]=ic.x,r[4]=ac.x,r[8]=oc.x,r[1]=ic.y,r[5]=ac.y,r[9]=oc.y,r[2]=ic.z,r[6]=ac.z,r[10]=oc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ec.set(r[0],r[1],r[2]).length(),a=ec.set(r[4],r[5],r[6]).length(),o=ec.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],tc.copy(this);let s=1/i,c=1/a,l=1/o;return tc.elements[0]*=s,tc.elements[1]*=s,tc.elements[2]*=s,tc.elements[4]*=c,tc.elements[5]*=c,tc.elements[6]*=c,tc.elements[8]*=l,tc.elements[9]*=l,tc.elements[10]*=l,t.setFromRotationMatrix(tc),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=li,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=li,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ec=new B,tc=new _s,nc=new B(0,0,0),rc=new B(1,1,1),ic=new B,ac=new B,oc=new B,sc=new _s,cc=new ea,lc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lc.DEFAULT_ORDER=`XYZ`;var uc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dc=0,fc=new B,pc=new ea,mc=new _s,hc=new B,gc=new B,_c=new B,el=new ea,tl=new B(1,0,0),nl=new B(0,1,0),rl=new B(0,0,1),il={type:`added`},al={type:`removed`},ol={type:`childadded`,child:null},sl={type:`childremoved`,child:null},cl=class e extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new lc,r=new ea,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _s},normalMatrix:{value:new V}}),this.matrix=new _s,this.matrixWorld=new _s,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pc.setFromAxisAngle(e,t),this.quaternion.multiply(pc),this}rotateOnWorldAxis(e,t){return pc.setFromAxisAngle(e,t),this.quaternion.premultiply(pc),this}rotateX(e){return this.rotateOnAxis(tl,e)}rotateY(e){return this.rotateOnAxis(nl,e)}rotateZ(e){return this.rotateOnAxis(rl,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tl,e)}translateY(e){return this.translateOnAxis(nl,e)}translateZ(e){return this.translateOnAxis(rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hc.copy(e):hc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mc.lookAt(gc,hc,this.up):mc.lookAt(hc,gc,this.up),this.quaternion.setFromRotationMatrix(mc),r&&(mc.extractRotation(r.matrixWorld),pc.setFromRotationMatrix(mc),this.quaternion.premultiply(pc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(il),ol.child=e,this.dispatchEvent(ol),ol.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(al),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mc.multiply(e.parent.matrixWorld)),e.applyMatrix4(mc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(il),ol.child=e,this.dispatchEvent(ol),ol.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,e,_c),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,el,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};cl.DEFAULT_UP=new B(0,1,0),cl.DEFAULT_MATRIX_AUTO_UPDATE=!0,cl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ll=new B,ul=new B,dl=new B,fl=new B,pl=new B,ml=new B,hl=new B,gl=new B,_l=new B,eu=new B,tu=new no,nu=new no,ru=new no,iu=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ll.subVectors(e,t),r.cross(ll);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ll.subVectors(r,t),ul.subVectors(n,t),dl.subVectors(e,t);let a=ll.dot(ll),o=ll.dot(ul),s=ll.dot(dl),c=ul.dot(ul),l=ul.dot(dl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fl)!==null&&fl.x>=0&&fl.y>=0&&fl.x+fl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fl.x),s.addScaledVector(a,fl.y),s.addScaledVector(o,fl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tu.setScalar(0),nu.setScalar(0),ru.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tu,i.x),a.addScaledVector(nu,i.y),a.addScaledVector(ru,i.z),a}static isFrontFacing(e,t,n,r){return ll.subVectors(n,t),ul.subVectors(e,t),ll.cross(ul).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ll.subVectors(this.c,this.b),ul.subVectors(this.a,this.b),ll.cross(ul).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pl.subVectors(r,n),ml.subVectors(i,n),gl.subVectors(e,n);let s=pl.dot(gl),c=ml.dot(gl);if(s<=0&&c<=0)return t.copy(n);_l.subVectors(e,r);let l=pl.dot(_l),u=ml.dot(_l);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(pl,a);eu.subVectors(e,i);let f=pl.dot(eu),p=ml.dot(eu);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ml,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pl,a).addScaledVector(ml,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},au={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ou={h:0,s:0,l:0},su={h:0,s:0,l:0};function cu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,H.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=H.workingColorSpace){return this.r=e,this.g=t,this.b=n,H.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=H.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cu(i,r,e+1/3),this.g=cu(i,r,e),this.b=cu(i,r,e-1/3)}return H.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let n=au[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return H.workingToColorSpace(lu.copy(this),e),Math.round(R(lu.r*255,0,255))*65536+Math.round(R(lu.g*255,0,255))*256+Math.round(R(lu.b*255,0,255))}getHexString(e=ni){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=H.workingColorSpace){H.workingToColorSpace(lu.copy(this),t);let n=lu.r,r=lu.g,i=lu.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=H.workingColorSpace){return H.workingToColorSpace(lu.copy(this),t),e.r=lu.r,e.g=lu.g,e.b=lu.b,e}getStyle(e=ni){H.workingToColorSpace(lu.copy(this),e);let t=lu.r,n=lu.g,r=lu.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ou),this.setHSL(ou.h+e,ou.s+t,ou.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ou),e.getHSL(su);let n=hi(ou.h,su.h,t),r=hi(ou.s,su.s,t),i=hi(ou.l,su.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lu=new U;U.NAMES=au;var uu=0,du=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fu=class extends du{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pu=new B,mu=new z,hu=0,gu=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=si,this.updateRanges=[],this.gpuType=F,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix4(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyNormalMatrix(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.transformDirection(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array),r=_i(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array),r=_i(r,this.array),i=_i(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},_u=class extends gu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ed=class extends gu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},td=class extends gu{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=0,rd=new _s,id=new cl,ad=new B,od=new so,sd=new so,cd=new B,ld=class e extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ia(e)?ed:_u)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rd.makeRotationFromQuaternion(e),this.applyMatrix4(rd),this}rotateX(e){return rd.makeRotationX(e),this.applyMatrix4(rd),this}rotateY(e){return rd.makeRotationY(e),this.applyMatrix4(rd),this}rotateZ(e){return rd.makeRotationZ(e),this.applyMatrix4(rd),this}translate(e,t,n){return rd.makeTranslation(e,t,n),this.applyMatrix4(rd),this}scale(e,t,n){return rd.makeScale(e,t,n),this.applyMatrix4(rd),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ad).negate(),this.translate(ad.x,ad.y,ad.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new td(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];od.setFromBufferAttribute(n),this.morphTargetsRelative?(cd.addVectors(this.boundingBox.min,od.min),this.boundingBox.expandByPoint(cd),cd.addVectors(this.boundingBox.max,od.max),this.boundingBox.expandByPoint(cd)):(this.boundingBox.expandByPoint(od.min),this.boundingBox.expandByPoint(od.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(od.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sd.setFromBufferAttribute(n),this.morphTargetsRelative?(cd.addVectors(od.min,sd.min),od.expandByPoint(cd),cd.addVectors(od.max,sd.max),od.expandByPoint(cd)):(od.expandByPoint(sd.min),od.expandByPoint(sd.max))}od.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cd.fromBufferAttribute(a,t),o&&(ad.fromBufferAttribute(e,t),cd.add(ad)),r=Math.max(r,n.distanceToSquared(cd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new gu(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new z,f=new z,p=new z,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new gu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cd.fromBufferAttribute(e,t),cd.normalize(),e.setXYZ(t,cd.x,cd.y,cd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gu(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ud=new _s,dd=new n,fd=new cs,pd=new B,md=new B,hd=new B,gd=new B,_d=new B,ef=new B,tf=new B,nf=new B,W=class extends cl{constructor(e=new ld,t=new fu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ef.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_d.fromBufferAttribute(s,e),a?ef.addScaledVector(_d,r):ef.addScaledVector(_d.sub(t),r))}t.add(ef)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fd.copy(n.boundingSphere),fd.applyMatrix4(i),dd.copy(e.ray).recast(e.near),fd.containsPoint(dd.origin)===!1&&(dd.intersectSphere(fd,pd)===null||dd.origin.distanceToSquared(pd)>(e.far-e.near)**2)||(ud.copy(i).invert(),dd.copy(e.ray).applyMatrix4(ud),(n.boundingBox===null||dd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,dd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,md),e.getVertexPosition(c,hd),e.getVertexPosition(l,gd);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nf.copy(s),nf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nf);return c<n.near||c>n.far?null:{distance:c,point:nf.clone(),object:e}}(e,t,n,r,md,hd,gd,tf);if(u){let e=new B;iu.getBarycoord(tf,md,hd,gd,e),i&&(u.uv=iu.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=iu.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=iu.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};iu.getNormal(md,hd,gd,t.normal),u.face=t,u.barycoord=e}return u}var af=class e extends ld{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new td(c,3)),this.setAttribute(`normal`,new td(l,3)),this.setAttribute(`uv`,new td(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function of(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=of(e[n]);for(let e in r)t[e]=r[e]}return t}function cf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:H.workingColorSpace}var lf={clone:of,merge:r},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ff=class extends du{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=of(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pf=class extends cl{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _s,this.projectionMatrix=new _s,this.projectionMatrixInverse=new _s,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mf=new B,hf=new z,gf=new z,_f=class extends pf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mf.x,mf.y).multiplyScalar(-e/mf.z),mf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mf.x,mf.y).multiplyScalar(-e/mf.z)}getViewSize(e,t){return this.getViewBounds(e,hf,gf),t.subVectors(gf,hf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ep=-90,tp=1,np=class extends cl{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _f(ep,tp,e,t);r.layers=this.layers,this.add(r);let i=new _f(ep,tp,e,t);i.layers=this.layers,this.add(i);let a=new _f(ep,tp,e,t);a.layers=this.layers,this.add(a);let o=new _f(ep,tp,e,t);o.layers=this.layers,this.add(o);let s=new _f(ep,tp,e,t);s.layers=this.layers,this.add(s);let c=new _f(ep,tp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rp=class extends to{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ip=class extends io{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new af(5,5,5),i=new ff({name:`CubemapFromEquirect`,uniforms:of(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=de),new np(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ap=class extends cl{constructor(){super(),this.isGroup=!0,this.type=`Group`}},op={type:`move`},sp=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ap,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ap,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ap,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ap;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cp=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},lp=class extends cl{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lc,this.environmentIntensity=1,this.environmentRotation=new lc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},up=class extends to{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ce,l=ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=class extends gu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fp=new _s,pp=new _s,mp=[],hp=new so,gp=new _s,_p=new W,em=new cs,tm=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new so),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fp),hp.copy(e.boundingBox).applyMatrix4(fp),this.boundingBox.union(hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fp),em.copy(e.boundingSphere).applyMatrix4(fp),this.boundingSphere.union(em)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_p.geometry=this.geometry,_p.material=this.material,_p.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),em.copy(this.boundingSphere),em.applyMatrix4(n),e.ray.intersectsSphere(em)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fp),pp.multiplyMatrices(n,fp),_p.matrixWorld=pp,_p.raycast(e,mp);for(let e=0,n=mp.length;e<n;e++){let n=mp[e];n.instanceId=i,n.object=this,t.push(n)}mp.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new up(new Float32Array(r*this.count),r,this.count,ut,F));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nm=new B,rm=new B,im=new V,am=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nm.subVectors(n,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nm),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),r=this.coplanarPoint(nm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},om=new cs,sm=new z(.5,.5),cm=new B,lm=class{constructor(e=new am,t=new am,n=new am,r=new am,i=new am,a=new am){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),om.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),om.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(om)}intersectsSprite(e){return om.center.set(0,0,0),om.radius=.7071067811865476+sm.distanceTo(e.center),om.applyMatrix4(e.matrixWorld),this.intersectsSphere(om)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cm.x=r.normal.x>0?e.max.x:e.min.x,cm.y=r.normal.y>0?e.max.y:e.min.y,cm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},um=class extends to{constructor(e,t,n=et,r,i,a,o=ce,s=ce,c,l=ct,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dm=class extends to{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fm=class e extends ld{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new td(a,3)),this.setAttribute(`normal`,new td(o,3)),this.setAttribute(`uv`,new td(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pm=class e extends ld{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new td(u,3)),this.setAttribute(`normal`,new td(d,3)),this.setAttribute(`uv`,new td(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mm=class e extends ld{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new td(i,3)),this.setAttribute(`normal`,new td(i.slice(),3)),this.setAttribute(`uv`,new td(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},hm=class e extends mm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gm=class e extends ld{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new td(p,3)),this.setAttribute(`normal`,new td(m,3)),this.setAttribute(`uv`,new td(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_m=class e extends ld{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new td(s,3)),this.setAttribute(`normal`,new td(c,3)),this.setAttribute(`uv`,new td(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eh=class e extends ld{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new td(p,3)),this.setAttribute(`normal`,new td(m,3)),this.setAttribute(`uv`,new td(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},th=class e extends ld{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new B,u=new B,d=new B;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new td(o,3)),this.setAttribute(`normal`,new td(s,3)),this.setAttribute(`uv`,new td(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},nh=class extends ff{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rh=class extends du{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ih=class extends rh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ah=class extends du{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},oh=class extends du{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ei,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends du{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ch(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var lh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},uh=class extends lh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:i=e,o=2*t-n;break;case _r:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,s=2*n-t;break;case _r:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},dh=class extends lh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fh=class extends lh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ph=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ch(t,this.TimeBufferType),this.values=ch(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ch(e.times,Array),values:ch(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case mr:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return mr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ph.prototype.ValueTypeName=``,ph.prototype.TimeBufferType=Float32Array,ph.prototype.ValueBufferType=Float32Array,ph.prototype.DefaultInterpolation=pr;var mh=class extends ph{constructor(e,t,n){super(e,t,n)}};mh.prototype.ValueTypeName=`bool`,mh.prototype.ValueBufferType=Array,mh.prototype.DefaultInterpolation=fr,mh.prototype.InterpolantFactoryMethodLinear=void 0,mh.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}};hh.prototype.ValueTypeName=`color`;var gh=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}};gh.prototype.ValueTypeName=`number`;var _h=class extends lh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ea.slerpFlat(i,0,a,c-o,a,c,s);return i}},eg=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};eg.prototype.ValueTypeName=`quaternion`,eg.prototype.InterpolantFactoryMethodSmooth=void 0;var tg=class extends ph{constructor(e,t,n){super(e,t,n)}};tg.prototype.ValueTypeName=`string`,tg.prototype.ValueBufferType=Array,tg.prototype.DefaultInterpolation=fr,tg.prototype.InterpolantFactoryMethodLinear=void 0,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends ph{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`vector`;var rg=class extends cl{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ig=class extends rg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cl.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ag=new _s,og=new B,sg=new B,cg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=me,this.map=null,this.mapPass=null,this.matrix=new _s,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lm,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new no(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;og.setFromMatrixPosition(e.matrixWorld),t.position.copy(og),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),ag.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ag,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ag)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lg=class extends cg{constructor(){super(new _f(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ug=class extends rg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(cl.DEFAULT_UP),this.updateMatrix(),this.target=new cl,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new lg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dg=new _s,fg=new B,pg=new B,mg=class extends cg{constructor(){super(new _f(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new z(4,2),this._viewportCount=6,this._viewports=[new no(2,1,1,1),new no(0,1,1,1),new no(3,1,1,1),new no(1,1,1,1),new no(3,0,1,1),new no(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),fg.setFromMatrixPosition(e.matrixWorld),n.position.copy(fg),pg.copy(n.position),pg.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pg),n.updateMatrixWorld(),r.makeTranslation(-fg.x,-fg.y,-fg.z),dg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dg,n.coordinateSystem,n.reversedDepth)}},hg=class extends rg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gg=class extends pf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_g=class extends cg{constructor(){super(new gg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},e_=class extends rg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cl.DEFAULT_UP),this.updateMatrix(),this.target=new cl,this.shadow=new _g}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},t_=class extends ld{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},n_=class extends _f{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},r_=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},i_=RegExp(`[\\[\\]\\.:\\/]`,`g`),a_=`[^\\[\\]\\.:\\/]`,o_=`((?:WC+[\\/:])*)`.replace(`WC`,a_),s_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,a_),c_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,a_),l_=RegExp(`^`+o_+`([^\\[\\]:\\/]+)?`+s_+c_+`$`),u_=[`material`,`materials`,`bones`,`map`],d_=class{constructor(e,t,n){let r=n||f_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},f_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(i_,``)}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);u_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function p_(e,t,n,r){let i=function(e){switch(e){case me:case he:return{byteLength:1,components:1};case ge:case P:case tt:return{byteLength:2,components:1};case nt:case I:return{byteLength:2,components:4};case et:case _e:case F:return{byteLength:4,components:1};case rt:case it:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case at:return e*t;case ut:case dt:return e*t/i.components*i.byteLength;case ft:case pt:return e*t*2/i.components*i.byteLength;case ot:return e*t*3/i.components*i.byteLength;case st:case mt:return e*t*4/i.components*i.byteLength;case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _t:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nn:case an:return Math.max(e,16)*Math.max(t,8)/4;case tn:case rn:return Math.max(e,8)*Math.max(t,8)/2;case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ir:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ar:case or:case sr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cr:case lr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ur:case dr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}f_.Composite=d_,f_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},f_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},f_.prototype.GetterByBindingType=[f_.prototype._getValue_direct,f_.prototype._getValue_array,f_.prototype._getValue_arrayElement,f_.prototype._getValue_toArray],f_.prototype.SetterByBindingTypeAndVersioning=[[f_.prototype._setValue_direct,f_.prototype._setValue_direct_setNeedsUpdate,f_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[f_.prototype._setValue_array,f_.prototype._setValue_array_setNeedsUpdate,f_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[f_.prototype._setValue_arrayElement,f_.prototype._setValue_arrayElement_setNeedsUpdate,f_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[f_.prototype._setValue_fromArray,f_.prototype._setValue_fromArray_setNeedsUpdate,f_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function m_(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function h_(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},g_={basic:{uniforms:r([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:r([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:r([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:r([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:r([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:r([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:r([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:r([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:r([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:r([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:r([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distanceRGBA:{uniforms:r([K.common,K.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distanceRGBA_vert,fragmentShader:G.distanceRGBA_frag},shadow:{uniforms:r([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};g_.physical={uniforms:r([g_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var __={r:0,b:0,g:0},e1=new lc,t1=new _s;function n1(e,t,n,r,i,a,o){let s=new U(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(__,cf(e)),r.buffers.color.setClear(__.r,__.g,__.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new W(new af(1,1,1),new ff({name:`BackgroundCubeMaterial`,uniforms:of(g_.backgroundCube.uniforms),vertexShader:g_.backgroundCube.vertexShader,fragmentShader:g_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),e1.copy(n.backgroundRotation),e1.x*=-1,e1.y*=-1,e1.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(e1.y*=-1,e1.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(e1)),u.material.toneMapped=H.getTransfer(r.colorSpace)!==ai,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new W(new gm(2,2),new ff({name:`BackgroundMaterial`,uniforms:of(g_.background.uniforms),vertexShader:g_.background.vertexShader,fragmentShader:g_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=H.getTransfer(r.colorSpace)!==ai,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function r1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function i1(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function a1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function o1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new am,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function s1(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ip(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var c1=4,l1=[.125,.215,.35,.446,.526,.582],u1=20,d1=new gg,f1=new U,p1=null,m1=0,h1=0,g1=!1,_1=(1+Math.sqrt(5))/2,e0=1/_1,t0=[new B(-_1,e0,0),new B(_1,e0,0),new B(-e0,0,_1),new B(e0,0,_1),new B(0,_1,-e0),new B(0,_1,e0),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],n0=new B,r0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n0}=i;p1=this._renderer.getRenderTarget(),m1=this._renderer.getActiveCubeFace(),h1=this._renderer.getActiveMipmapLevel(),g1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(p1,m1,h1),this._renderer.xr.enabled=g1,e.scissorTest=!1,a0(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),p1=this._renderer.getRenderTarget(),m1=this._renderer.getActiveCubeFace(),h1=this._renderer.getActiveMipmapLevel(),g1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:de,minFilter:de,generateMipmaps:!1,type:tt,format:st,colorSpace:ri,depthBuffer:!1},r=i0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-c1+1+l1.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-c1?s=l1[o-e+c1-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ld;h.setAttribute(`position`,new gu(f,3)),h.setAttribute(`uv`,new gu(p,2)),h.setAttribute(`faceIndex`,new gu(m,1)),t.push(h),i>c1&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(u1),i=new B(0,1,0);return new ff({name:`SphericalGaussianBlur`,defines:{n:u1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:c0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new W(this._lodPlanes[0],e);this._renderer.compile(t,d1)}_sceneToCubeUV(e,t,n,r,i){let a=new _f(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(f1),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new fu({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new W(new af,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(f1),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;a0(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;a0(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,d1)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=t0[(r-t-1)%t0.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new W(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):u1;m>u1&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${u1}`);let h=[],g=0;for(let e=0;e<u1;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];a0(t,3*v*(r>_-c1?r-_+c1:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,d1)}};function i0(e,t,n){let r=new io(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function a0(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function o0(){return new ff({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:c0(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function s0(){return new ff({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:c0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function c0(){return`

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
	`}function l0(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new r0(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new r0(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function u0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sa(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function d0(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ia(n)?ed:_u)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function f0(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function p0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function m0(e,t,n){let r=new WeakMap,i=new no;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ao(h,p,m,u);g.type=F,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function h0(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var g0=new to,_0=new um(1,1),ev=new ao,tv=new t,nv=new rp,rv=[],iv=[],av=new Float32Array(16),ov=new Float32Array(9),sv=new Float32Array(4);function cv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rv[i];if(a===void 0&&(a=new Float32Array(i),rv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function uv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dv(e,t){let n=iv[t];n===void 0&&(n=new Int32Array(t),iv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2fv(this.addr,t),uv(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lv(n,t))return;e.uniform3fv(this.addr,t),uv(n,t)}}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4fv(this.addr,t),uv(n,t)}}function gv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;sv.set(r),e.uniformMatrix2fv(this.addr,!1,sv),uv(n,r)}}function _v(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;ov.set(r),e.uniformMatrix3fv(this.addr,!1,ov),uv(n,r)}}function ey(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;av.set(r),e.uniformMatrix4fv(this.addr,!1,av),uv(n,r)}}function ty(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2iv(this.addr,t),uv(n,t)}}function ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lv(n,t))return;e.uniform3iv(this.addr,t),uv(n,t)}}function iy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4iv(this.addr,t),uv(n,t)}}function ay(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2uiv(this.addr,t),uv(n,t)}}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lv(n,t))return;e.uniform3uiv(this.addr,t),uv(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4uiv(this.addr,t),uv(n,t)}}function ly(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(_0.compareFunction=515,a=_0):a=g0,n.setTexture2D(t||a,i)}function uy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tv,i)}function dy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||nv,i)}function fy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ev,i)}function py(e,t){e.uniform1fv(this.addr,t)}function my(e,t){let n=cv(t,this.size,2);e.uniform2fv(this.addr,n)}function hy(e,t){let n=cv(t,this.size,3);e.uniform3fv(this.addr,n)}function gy(e,t){let n=cv(t,this.size,4);e.uniform4fv(this.addr,n)}function _y(e,t){let n=cv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e2(e,t){let n=cv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t2(e,t){let n=cv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n2(e,t){e.uniform1iv(this.addr,t)}function r2(e,t){e.uniform2iv(this.addr,t)}function i2(e,t){e.uniform3iv(this.addr,t)}function a2(e,t){e.uniform4iv(this.addr,t)}function o2(e,t){e.uniform1uiv(this.addr,t)}function s2(e,t){e.uniform2uiv(this.addr,t)}function c2(e,t){e.uniform3uiv(this.addr,t)}function l2(e,t){e.uniform4uiv(this.addr,t)}function u2(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||g0,a[e])}function d2(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tv,a[e])}function f2(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||nv,a[e])}function p2(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ev,a[e])}var m2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return hv;case 35674:return gv;case 35675:return _v;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return ry;case 35669:case 35673:return iy;case 5125:return ay;case 36294:return oy;case 36295:return sy;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}(t.type)}},h2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return py;case 35664:return my;case 35665:return hy;case 35666:return gy;case 35674:return _y;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return r2;case 35668:case 35672:return i2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return s2;case 36295:return c2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return p2}}(t.type)}},g2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_2=/(\w+)(\])?(\[|\.)?/g;function e4(e,t){e.seq.push(t),e.map[t.id]=t}function t4(e,t,n){let r=e.name,i=r.length;for(_2.lastIndex=0;;){let a=_2.exec(r),o=_2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e4(n,l===void 0?new m2(s,e,t):new h2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g2(s),e4(n,e)),n=e}}}var n4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t4(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i4=37297,a4=0,o4=new V;function s4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c4=new B;function l4(e){return e!==``}function u4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function d4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f4=/^[ \t]*#include +<([\w\d./]+)>/gm;function p4(e){return e.replace(f4,h4)}var m4=new Map;function h4(e,t){let n=G[t];if(n===void 0){let e=m4.get(t);if(e!==void 0)n=G[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return p4(n)}var g4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _4(e){return e.replace(g4,e3)}function e3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t3(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function n3(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),d=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),f=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l4).join(`
`),h=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(l4).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(l4).join(`
`)).length>0&&(v+=`
`)):(_=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l4).join(`
`),v=[t3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){H._getMatrix(o4,H.workingColorSpace,e);let t=`mat3( ${o4.elements.map(e=>e.toFixed(4))} )`;switch(H.getTransfer(e)){case ii:return[t,`LinearTransferOETF`];case ai:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(H.getLuminanceCoefficients(c4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c4.x.toFixed(4)}, ${c4.y.toFixed(4)}, ${c4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l4).join(`
`)),s=p4(s),s=u4(s,n),s=d4(s,n),c=p4(c),c=u4(c,n),c=d4(c,n),s=_4(s),c=_4(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=r4(a,a.VERTEX_SHADER,b),C=r4(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=s4(a,S,`vertex`),n=s4(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new n4(a,g),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,i4)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a4++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var r3=0,i3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a3(e),t.set(e,n)),n}},a3=class{constructor(e){this.id=r3++,this.code=e,this.usedTimes=0}};function o3(e,t,n,r,i,a,o){let s=new uc,c=new i3,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=g_[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,te=!!a.map,ne=!!a.matcap,re=!!x,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.dispersion>0,he=a.iridescence>0,P=a.sheen>0,ge=a.transmission>0,_e=fe&&!!a.anisotropyMap,et=pe&&!!a.clearcoatMap,F=pe&&!!a.clearcoatNormalMap,tt=pe&&!!a.clearcoatRoughnessMap,nt=he&&!!a.iridescenceMap,I=he&&!!a.iridescenceThicknessMap,L=P&&!!a.sheenColorMap,rt=P&&!!a.sheenRoughnessMap,it=!!a.specularMap,at=!!a.specularColorMap,ot=!!a.specularIntensityMap,st=ge&&!!a.transmissionMap,ct=ge&&!!a.thicknessMap,lt=!!a.gradientMap,ut=!!a.alphaMap,dt=a.alphaTest>0,ft=!!a.alphaHash,pt=!!a.extensions,mt=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,batchingColor:N&&_._colorsTexture!==null,instancing:M,instancingColor:M&&_.instanceColor!==null,instancingMorph:M&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ri,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:_e,clearcoat:pe,clearcoatMap:et,clearcoatNormalMap:F,clearcoatRoughnessMap:tt,dispersion:me,iridescence:he,iridescenceMap:nt,iridescenceThicknessMap:I,sheen:P,sheenColorMap:L,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:ge,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:a.combine,mapUv:te&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:_e&&h(a.anisotropyMap.channel),clearcoatMapUv:et&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:F&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:I&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:L&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:rt&&h(a.sheenRoughnessMap.channel),specularMapUv:it&&h(a.specularMap.channel),specularColorMapUv:at&&h(a.specularColorMap.channel),specularIntensityMapUv:ot&&h(a.specularIntensityMap.channel),transmissionMapUv:st&&h(a.transmissionMap.channel),thicknessMapUv:ct&&h(a.thicknessMap.channel),alphaMapUv:ut&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(te||ut),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:te&&a.map.isVideoTexture===!0&&H.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&H.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:pt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&a.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=g_[t];n=lf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new n3(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function s3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u3(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c3),r.length>1&&r.sort(t||l3),i.length>1&&i.sort(t||l3)}}}function d3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u3,e.set(t,[i])):n>=r.length?(i=new u3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var p3=0;function m3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h3(e){let t=new f3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new _s,o=new _s;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(m3);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=p3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function g3(e){let t=new h3(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function _3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g3(e),t.set(n,[a])):r>=i.length?(a=new g3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t6=`uniform sampler2D shadow_pass;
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
}`;function n6(e,t,n){let r=new lm,i=new z,a=new z,o=new no,s=new oh({depthPacking:ti}),c=new sh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ff({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:e6,fragmentShader:t6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ld;m.setAttribute(`position`,new gu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:ce,magFilter:ce};d.map!==null&&d.map.dispose(),d.map=new io(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new io(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var r6={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function i6(e,t){let n=new function(){let t=!1,n=new no,r=null,i=new no(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=r6[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let ee=null,M={},N=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new no().fromArray(N),re=new no().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(se(e.BLEND),f=!1);else if(f===!1&&(oe(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(ce[n],ce[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function de(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function pe(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+O-1:ee);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},ee=null,M={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):aa(`canvas`)}function h(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?ii:H.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&w(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t)}function C(t){let n=t.target;n.removeEventListener(`dispose`,C),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function w(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}let T=0;function E(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{M(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let D={[ae]:e.REPEAT,[oe]:e.CLAMP_TO_EDGE,[se]:e.MIRRORED_REPEAT},O={[ce]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[ue]:e.NEAREST_MIPMAP_LINEAR,[de]:e.LINEAR,[fe]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},k={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function A(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,D[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,D[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,D[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,O[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,O[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,k[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function j(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&w(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ee(e,t,n){return Math.floor(Math.floor(e/n)/t)}function M(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=j(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=H.getPrimaries(H.workingColorSpace),r=o.colorSpace===``?null:H.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=ge(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);A(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===lt,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ee(n.start,r.width,4),c=ee(t.start,r.width,4);n.start<=i+1&&a===c&&ee(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=p_(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=p_(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=_e(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=_e(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=he(n);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=he(n);r&&P(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),E(i.depthTexture,0);let o=a.__webglTexture,c=he(i);if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function re(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?ne(i.__webglFramebuffer[0],t):ne(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ie=[],me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(H.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=T;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),T+=1,e},this.resetTextureUnits=function(){T=0},this.setTexture2D=E,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=j(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=H.getPrimaries(H.workingColorSpace),r=o.colorSpace===``?null:H.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(A(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&re(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),A(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),A(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),A(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&re(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ie.length=0,me.length=0,ie.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ie.push(l),me.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=N,this.useMultisampledRTT=P}function o6(e,t){return{convert:function(n,r=``){let i,a=H.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c6=`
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

}`,l6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ff({vertexShader:s6,fragmentShader:c6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new gm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u6=class extends ui{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=new _f;w.viewport=new no;let T=new _f;T.viewport=new no;let E=[w,T],D=new n_,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new sp,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new sp,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new sp,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lt:ct,a=_.stencil?L:et);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new io(d.textureWidth,d.textureHeight,{format:st,type:me,depthTexture:new um(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new io(f.framebufferWidth,f.framebufferHeight,{format:st,type:me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let M=new B,N=new B;function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;te(D,i);for(let e=0;e<a.length;e++)te(a[e],i);a.length===2?function(e,t,n){M.setFromMatrixPosition(t.matrixWorld),N.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(N),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new m_;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new _f,o.layers.enable(n),o.viewport=new no,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new dm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},d6=new lc,f6=new _s;function p6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,d6.copy(o),d6.x*=-1,d6.y*=-1,d6.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(d6.y*=-1,d6.z*=-1),e.envMapRotation.value.setFromMatrix4(f6.makeRotationFromEuler(d6)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m6(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var h6=class{constructor(e={}){let{canvas:t=function(){let e=aa(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=ni;let x=0,S=0,C=null,w=-1,T=null,E=new no,D=new no,O=null,k=new U(0),A=0,j=t.width,ee=t.height,M=1,N=null,te=null,ne=new no(0,0,j,ee),re=new no(0,0,j,ee),ie=!1,ae=new lm,oe=!1,se=!1,ce=new _s,le=new B,ue=new no,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function he(){return C===null?M:1}let P=n;function ge(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),P===null){let t=`webgl2`;if((P=ge(t,e))===null)throw ge(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let _e,et,F,nt,I,L,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,en,tn,nn;function rn(){_e=new u0(P),_e.init(),en=new o6(P,_e),et=new a1(P,_e,e,en),F=new i6(P,_e),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),nt=new p0(P),I=new s3,L=new a6(P,_e,F,I,et,en,nt),rt=new s1(y),it=new l0(y),at=new h_(P),tn=new r1(P,at),ot=new d0(P,at,nt,tn),st=new h0(P,ot,at,nt),ht=new m0(P,et,L),ft=new o1(I),ct=new o3(y,rt,it,_e,et,tn,ft),lt=new p6(y,I),ut=new d3,dt=new _3(_e),mt=new n1(y,rt,it,F,st,f,s),pt=new n6(y,st,et),nn=new m6(P,nt,et,F),gt=new i1(P,_e,nt),_t=new f0(P,_e,nt),nt.programs=ct.programs,y.capabilities=et,y.extensions=_e,y.properties=I,y.renderLists=ut,y.shadowMap=pt,y.state=F,y.info=nt}rn();let an=new u6(y,P);function on(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function sn(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=nt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;rn(),nt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function cn(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial&&ct.releaseShaderCache(e))})(e),I.remove(e)}(t)}function un(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,n),e.side=0,e.needsUpdate=!0,nr(e,t,n),e.side=2):nr(e,t,n)}this.xr=an,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(j,ee,!1))},this.getSize=function(e){return e.set(j,ee)},this.setSize=function(e,n,r=!0){an.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,ee=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*M,ee*M).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,ee=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),F.viewport(E.copy(ne).multiplyScalar(M).round())},this.getScissor=function(e){return e.copy(re)},this.setScissor=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),F.scissor(D.copy(re).multiplyScalar(M).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){F.setScissorTest(ie=e)},this.setOpaqueSort=function(e){N=e},this.setTransparentSort=function(e){te=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,P.clearBufferuiv(P.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,P.clearBufferiv(P.COLOR,0,m))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),mt.dispose(),ut.dispose(),dt.dispose(),I.dispose(),rt.dispose(),it.dispose(),st.dispose(),tn.dispose(),nn.dispose(),ct.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=de);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=de),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ri,c=(r.isMeshStandardMaterial?it:rt).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=I.get(r),b=g.state.lights;if(oe===!0&&(se===!0||e!==T)){let t=e===T&&r.id===w;ft.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=nr(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(F.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,le.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,L),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,L),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&ht.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(P,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&lt.refreshFogUniforms(A,a),lt.refreshMaterialUniforms(A,r,M,ee,g.state.transmissionRenderTarget[e.id]),n4.upload(P,rr(v),A,L)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n4.upload(P,rr(v),A,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,S),nn.bind(n,S)}}return S}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,_=gt;if(c!==null&&(h=at.get(c),(_=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*he()),_.setMode(P.LINES)):_.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*he()),i.isLineSegments?_.setMode(P.LINES):i.isLineLoop?_.setMode(P.LINE_LOOP):_.setMode(P.LINE_STRIP)}else i.isPoints?_.setMode(P.POINTS):i.isSprite&&_.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)sa(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(_e.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=dt.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];un(a,n,e),r.add(a)}else un(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_e.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new m_;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ae.intersectsSprite(e)){r&&ue.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ce);let t=st.update(e),i=e.material;i.visible&&h.push(e,t,i,n,ue.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ae.intersectsObject(e))){let t=st.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ue.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ue.copy(e.boundingSphere.center)),ue.applyMatrix4(e.matrixWorld).applyMatrix4(ce)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,ue.z,o)}}else i.visible&&h.push(e,t,i,n,ue.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),oe===!0&&ft.setGlobalState(y.clippingPlanes,n),r&&F.viewport(E.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new io(1,1,{generateMipmaps:!0,type:_e.has(`EXT_color_buffer_half_float`)||_e.has(`EXT_color_buffer_float`)?tt:me,minFilter:pe,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:H.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),(A=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),fe&&mt.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),oe===!0&&ft.setGlobalState(y.clippingPlanes,r),er(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),_e.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,tr(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function nr(e,t,n){t.isScene!==!0&&(t=de);let r=I.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?it:rt).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ir(e,s),u}else s.uniforms=ct.getUniforms(e),e.onBeforeCompile(s,y),u=ct.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ft.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=dt.get(e,v.length),g.init(t),v.push(g),ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ae.setFromProjectionMatrix(ce,li,t.reversedDepth),se=this.localClippingEnabled,oe=ft.init(this.clippingPlanes,se),h=ut.get(e,_.length),h.init(),_.push(h),an.enabled===!0&&an.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,y.sortObjects)}hn(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(N,te),(fe=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&mt.addToRenderList(h,e),this.info.render.frame++,oe===!0&&ft.beginShadows();let n=g.state.shadowsArray;pt.render(n,e,t),oe===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)_n(r,i,e,n[t]);fe&&mt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];gn(h,e,r,r.viewport)}}else i.length>0&&_n(r,i,e,t),fe&&mt.render(e),gn(h,e,t);C!==null&&S===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),tn.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],oe===!0&&ft.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ar=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=I.get(e);if(s.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(P.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(s.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ne).multiplyScalar(M).floor(),D.copy(re).multiplyScalar(M).floor(),O=ie;if(n!==0&&(i=ar),F.bindFramebuffer(P.FRAMEBUFFER,i)&&r&&F.drawBuffers(e,i),F.viewport(E),F.scissor(D),F.setScissorTest(O),a){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!et.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!et.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,en.convert(c),en.convert(l),a))}finally{let e=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!et.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!et.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,en.convert(l),en.convert(u),0);let f=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let or=P.createFramebuffer(),sr=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(sa(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(P.UNPACK_ROW_LENGTH),b=P.getParameter(P.UNPACK_IMAGE_HEIGHT),x=P.getParameter(P.UNPACK_SKIP_PIXELS),S=P.getParameter(P.UNPACK_SKIP_ROWS),C=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,l),P.pixelStorei(P.UNPACK_SKIP_ROWS,u),P.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,or),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,sr);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(P.UNPACK_ROW_LENGTH,y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(P.UNPACK_SKIP_PIXELS,x),P.pixelStorei(P.UNPACK_SKIP_ROWS,S),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,F.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=H._getDrawingBufferColorSpace(e),t.unpackColorSpace=H._getUnpackColorSpace()}},g6={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},_6=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},eb=new gg(-1,1,1,-1,0,1),tb=new class extends ld{constructor(){super(),this.setAttribute(`position`,new td([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new td([0,2,0,0,2,0],2))}},nb=class{constructor(e){this._mesh=new W(tb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},rb=class extends _6{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ff?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lf.clone(e.uniforms),this.material=new ff({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nb(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ib=class extends _6{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ab=class extends _6{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ob=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new io(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tt}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rb(g6),this.copyPass.material.blending=0,this.clock=new r_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ib!==void 0&&(r instanceof ib?n=!0:r instanceof ab&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},sb=class extends _6{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},cb={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},lb=class e extends _6{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new io(i,a,{type:tt}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new io(i,a,{type:tt});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new io(i,a,{type:tt});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=cb;this.highPassUniforms=lf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ff({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lf.clone(g6.uniforms),this.blendMaterial=new ff({uniforms:this.copyUniforms,vertexShader:g6.vertexShader,fragmentShader:g6.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new fu,this._fsQuad=new nb(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ff({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new ff({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};lb.BlurDirectionX=new z(1,0),lb.BlurDirectionY=new z(0,1);var ub={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},db=class extends _6{constructor(){super(),this.uniforms=lf.clone(ub.uniforms),this.material=new nh({name:ub.name,uniforms:this.uniforms,vertexShader:ub.vertexShader,fragmentShader:ub.fragmentShader}),this._fsQuad=new nb(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},H.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},fb={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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

		}`},pb={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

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
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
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
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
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
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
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
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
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
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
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

			return texture2D( areaTex, texcoord, 0.0 ).rg;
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
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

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
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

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

		}`},mb={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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
				return texture2D( colorTex, texcoord, 0.0 );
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
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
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

		}`},hb=class extends _6{constructor(){super(),this._edgesRT=new io(1,1,{depthBuffer:!1,type:tt}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new io(1,1,{depthBuffer:!1,type:tt}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new to,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=de,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new to,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=ce,this._searchTexture.minFilter=ce,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=lf.clone(fb.uniforms),this._materialEdges=new ff({defines:Object.assign({},fb.defines),uniforms:this._uniformsEdges,vertexShader:fb.vertexShader,fragmentShader:fb.fragmentShader}),this._uniformsWeights=lf.clone(pb.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new ff({defines:Object.assign({},pb.defines),uniforms:this._uniformsWeights,vertexShader:pb.vertexShader,fragmentShader:pb.fragmentShader}),this._uniformsBlend=lf.clone(mb.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new ff({uniforms:this._uniformsBlend,vertexShader:mb.vertexShader,fragmentShader:mb.fragmentShader}),this._fsQuad=new nb(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear()),this._fsQuad.render(e)}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII=`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},gb={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new _s},cameraProjectionMatrixInverse:{value:new _s},cameraWorldMatrix:{value:new _s},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},_b={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},e8={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function t8(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=function(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new B(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new up(i,t,t);return a.wrapS=ae,a.wrapT=ae,a.needsUpdate=!0,a}var n8={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:r8(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraProjectionMatrixInverse:{value:new _s},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function r8(e,t,n){let r=function(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new B(Math.cos(a),Math.sin(a),o))}return r}(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}var i8=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):(g>=v?(y=1,x=b=0,S=1):(b=y=0,S=x=1),C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,ee=_-1+3*d,M=v-1+3*d,N=c&255,te=l&255,ne=u&255,re=this.perm[N+this.perm[te+this.perm[ne]]]%12,ie=this.perm[N+y+this.perm[te+b+this.perm[ne+x]]]%12,ae=this.perm[N+S+this.perm[te+C+this.perm[ne+w]]]%12,oe=this.perm[N+1+this.perm[te+1+this.perm[ne+1]]]%12,se=.6-g*g-_*_-v*v;se<0?r=0:(se*=se,r=se*se*this._dot3(this.grad3[re],g,_,v));let ce=.6-T*T-E*E-D*D;ce<0?i=0:(ce*=ce,i=ce*ce*this._dot3(this.grad3[ie],T,E,D));let le=.6-O*O-k*k-A*A;le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[ae],O,k,A));let ue=.6-j*j-ee*ee-M*M;return ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[oe],j,ee,M)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,ee=T>D?2:0,M=+(E>D),N=O+k+A+j+ee+M,te=+(a[N][0]>=3),ne=+(a[N][1]>=3),re=+(a[N][2]>=3),ie=+(a[N][3]>=3),ae=+(a[N][0]>=2),oe=+(a[N][1]>=2),se=+(a[N][2]>=2),ce=+(a[N][3]>=2),le=+(a[N][0]>=1),ue=+(a[N][1]>=1),de=+(a[N][2]>=1),fe=+(a[N][3]>=1),pe=w-te+c,me=T-ne+c,he=E-re+c,P=D-ie+c,ge=w-ae+2*c,_e=T-oe+2*c,et=E-se+2*c,F=D-ce+2*c,tt=w-le+3*c,nt=T-ue+3*c,I=E-de+3*c,L=D-fe+3*c,rt=w-1+4*c,it=T-1+4*c,at=E-1+4*c,ot=D-1+4*c,st=h&255,ct=g&255,lt=_&255,ut=v&255,dt=o[st+o[ct+o[lt+o[ut]]]]%32,ft=o[st+te+o[ct+ne+o[lt+re+o[ut+ie]]]]%32,pt=o[st+ae+o[ct+oe+o[lt+se+o[ut+ce]]]]%32,mt=o[st+le+o[ct+ue+o[lt+de+o[ut+fe]]]]%32,ht=o[st+1+o[ct+1+o[lt+1+o[ut+1]]]]%32,gt=.6-w*w-T*T-E*E-D*D;gt<0?l=0:(gt*=gt,l=gt*gt*this._dot4(i[dt],w,T,E,D));let _t=.6-pe*pe-me*me-he*he-P*P;_t<0?u=0:(_t*=_t,u=_t*_t*this._dot4(i[ft],pe,me,he,P));let en=.6-ge*ge-_e*_e-et*et-F*F;en<0?d=0:(en*=en,d=en*en*this._dot4(i[pt],ge,_e,et,F));let tn=.6-tt*tt-nt*nt-I*I-L*L;tn<0?f=0:(tn*=tn,f=tn*tn*this._dot4(i[mt],tt,nt,I,L));let nn=.6-rt*rt-it*it-at*at-ot*ot;return nn<0?p=0:(nn*=nn,p=nn*nn*this._dot4(i[ht],rt,it,at,ot)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},a8=class e extends _6{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=t8(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new io(this.width,this.height,{type:tt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ff({defines:Object.assign({},gb.defines),uniforms:lf.clone(gb.uniforms),vertexShader:gb.vertexShader,fragmentShader:gb.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ah,this.normalMaterial.blending=0,this.pdMaterial=new ff({defines:Object.assign({},n8.defines),uniforms:lf.clone(n8.uniforms),vertexShader:n8.vertexShader,fragmentShader:n8.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ff({defines:Object.assign({},_b.defines),uniforms:lf.clone(_b.uniforms),vertexShader:_b.vertexShader,fragmentShader:_b.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ff({uniforms:lf.clone(g6.uniforms),vertexShader:g6.vertexShader,fragmentShader:g6.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new ff({uniforms:lf.clone(e8.uniforms),vertexShader:e8.vertexShader,fragmentShader:e8.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new nb(null),this._originalClearColor=new U,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new um,this.depthTexture.format=lt,this.depthTexture.type=L,this.normalRenderTarget=new io(this.width,this.height,{minFilter:ce,magFilter:ce,type:tt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=r8(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new i8,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new up(r,e,e,st,me);return i.wrapS=ae,i.wrapT=ae,i.needsUpdate=!0,i}};a8.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var o8=e({loadTextures:()=>u8}),s8={time:{value:0},tA:{value:null},tN:{value:null},wet:{value:0},grime:{value:1},dim:{value:1},heat:{value:0}},c8=14;async function l8(e){let t=await fetch(e);if(!t.ok)throw Error(e);let n=await t.blob();return createImageBitmap(n)}async function u8(e,t,n){let r=new Uint8Array(e*e*4*c8),i=new Uint8Array(e*e*4*c8),a=document.createElement(`canvas`);a.width=a.height=e;let o=a.getContext(`2d`,{willReadFrequently:!0}),s=0,c=async t=>{let n=await l8(new URL(`./assets/tex/${t}.jpg`,location.href).href);return o.drawImage(n,0,0,e,e),n.close?.(),o.getImageData(0,0,e,e).data};for(let t=0;t<c8;t++){let a=String(t).padStart(2,`0`),o=await c(a+`a`),l=await c(a+`m`),u=await c(a+`n`),d=t*e*e*4;for(let t=0;t<e*e*4;t+=4)r[d+t]=o[t],r[d+t+1]=o[t+1],r[d+t+2]=o[t+2],r[d+t+3]=l[t],i[d+t]=u[t],i[d+t+1]=u[t+1],i[d+t+2]=u[t+2],i[d+t+3]=l[t+1];n?.(++s/c8),await new Promise(e=>setTimeout(e))}let l=(n,r)=>{let i=new ao(n,e,e,c8);return i.format=st,i.wrapS=i.wrapT=ae,i.minFilter=pe,i.magFilter=de,i.generateMipmaps=!0,i.anisotropy=t,r&&(i.colorSpace=ni),i.needsUpdate=!0,i.onUpdate=()=>{i.image.data=null,i.onUpdate=null},i};s8.tA.value?.dispose(),s8.tN.value?.dispose(),s8.tA.value=l(r,!0),s8.tN.value=l(i,!1)}var d8=`attribute float aLayer; attribute vec3 aTint; attribute vec2 aScroll; varying float vLayer; varying vec3 vTint; varying vec2 vUvm; varying vec3 vW; uniform float uTime;
`,f8=`precision highp sampler2DArray; uniform sampler2DArray tA; uniform sampler2DArray tN; uniform float uWet, uDim, uHeat; varying float vLayer; varying vec3 vTint; varying vec2 vUvm; varying vec3 vW; vec4 gA; vec4 gN; float gMac;
vec3 pertN(vec3 eye, vec3 N, vec2 uv, vec3 m, float fd){ vec3 q0=dFdx(eye), q1=dFdy(eye); vec2 s0=dFdx(uv), s1=dFdy(uv); vec3 q1p=cross(q1,N), q0p=cross(N,q0); vec3 T=q1p*s0.x+q0p*s1.x, B=q1p*s0.y+q0p*s1.y; float d=max(dot(T,T),dot(B,B)); float s=d==0.?0.:inversesqrt(d); return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z); }
`;function p8(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{tA:s8.tA,tN:s8.tN,uTime:s8.time,uWet:s8.wet,uDim:s8.dim,uHeat:s8.heat}),e.vertexShader=d8+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLayer=aLayer; vTint=aTint; vUvm=uv+aScroll*uTime;
#ifdef USE_INSTANCING
 vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#else
 vW=(modelMatrix*vec4(position,1.)).xyz;
#endif
`),e.fragmentShader=f8+e.fragmentShader.replace(`#include <map_fragment>`,`float ly=floor(vLayer+.5); gA=texture(tA,vec3(vUvm,ly)); gN=texture(tN,vec3(vUvm,ly)); gMac=${t?`texture(tA,vec3(vW.xz*.083+vW.y*.05,0.)).g*1.6+texture(tA,vec3(vW.zx*.031,6.)).r*.35`:`.85`};
      vec3 tint=mix(vTint,mix(vec3(1.),vTint,${t?`.85`:`.4`}),gA.a); diffuseColor.rgb*=gA.rgb*tint*mix(1.,clamp(gMac+.35,.55,1.3),${t?`.75`:`0.`});`).replace(`#include <roughnessmap_fragment>`,`float wetm=uWet*smoothstep(.42,.25,gMac*.5)*smoothstep(.3,.9,normalize(vW-vW+vec3(0.,1.,0.)).y); float roughnessFactor=mix(gN.b,.2,wetm*.85); diffuseColor.rgb*=1.-wetm*.45;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=gA.a*(1.-wetm*.5);`).replace(`#include <normal_fragment_maps>`,`vec3 mn=vec3(gN.xy*2.-1.,0.); mn.y=-mn.y; mn.xy*=(1.-wetm*.7); mn.z=sqrt(max(.05,1.-dot(mn.xy,mn.xy))); normal=pertN(-vViewPosition,normal,vUvm,mn,faceDirection);`).replace(`#include <aomap_fragment>`,`float aoT=mix(1.,gN.a,.9); reflectedLight.indirectDiffuse*=aoT*uDim; reflectedLight.indirectSpecular*=aoT*mix(.6,1.,aoT)*uDim; reflectedLight.directDiffuse*=mix(.75,1.,aoT);${t?``:`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.2); reflectedLight.indirectDiffuse*=1.55; reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.35+.05)*fr*(1.+uDim)*.9;`}`)},e.customProgramCacheKey=()=>`uber`+ +!!t,e}var q={},m8=`attribute vec3 aCol; attribute float aFur; varying vec3 vCol; varying vec3 vB; varying float vS; varying float vFur; uniform float uLen; uniform float uLayers; uniform vec3 uBend;
`;function h8(e,t={}){let n=new rh({roughness:1,metalness:0}),r={uLen:{value:t.len??.03},uLayers:{value:t.layers||10},uBend:{value:new B(0,-.35,0)},uDen:{value:t.den||95},uFlash:{value:0},uDim:s8.dim};return n.userData.u=r,n.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=m8+t.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=position; vCol=aCol; vB=position; vFur=aFur; vS=${e?`(float(gl_InstanceID)+1.)/uLayers`:`0.`}; transformed+=(normal+uBend*vS*vS*.6)*uLen*aFur*vS;`),t.fragmentShader=`varying vec3 vCol; varying vec3 vB; varying float vS; varying float vFur; uniform float uDen,uFlash,uDim; vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
    float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}
`+t.fragmentShader.replace(`#include <map_fragment>`,e?`float clump=nz(vB*22.); vec3 q=vB*uDen+(clump-.5)*vS*2.2; vec3 c=floor(q); float bd=9.; vec3 bh=vec3(0.); for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){ vec3 o=c+vec3(x,y,z)-step(fract(q),vec3(.5)); vec3 h=h3(o); float d=length(q-o-.25-h*.5); if(d<bd){bd=d;bh=h;} } if(vFur<.05) discard; float ln=.55+.45*bh.x+.25*(clump-.5); if(vS>ln||bd>.62*(1.-vS/ln*.72)) discard;
        diffuseColor.rgb=vCol*(.42+.72*vS)*(.86+.28*bh.y)*(.9+.2*clump);`:`float cl=nz(vB*22.); diffuseColor.rgb=vCol*mix(.92+.16*nz(vB*260.),.42*(.8+.4*cl),clamp(vFur*2.,0.,1.));`).replace(`#include <aomap_fragment>`,`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5); reflectedLight.indirectDiffuse*=uDim; reflectedLight.indirectDiffuse+=diffuseColor.rgb*fr*.9*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse*.5)*3.; totalEmissiveRadiance+=vec3(1.,.5,.4)*uFlash;`)},n.customProgramCacheKey=()=>`fur`+ +!!e,n}var g8=new ih({color:`#120d0b`,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.03}),J={concrete:0,paint:1,tread:2,steel:3,rust:4,corr:5,brick:6,belt:7,grate:8,rock:9,planks:10,hazard:11,slag:12,cloth:13},_8=new U,ex=new B,tx=new B,nx=new V,rx=class{constructor(){this.p=[],this.n=[],this.u=[],this.l=[],this.t=[],this.s=[],this.scr=null,this.m=new _s,this.st=[]}push(e=0,t=0,n=0,r=0,i=0,a=0,o=1){return this.st.push(this.m.clone()),this.m.multiply(new _s().compose(new B(e,t,n),new ea().setFromEuler(new lc(r,i,a)),typeof o==`number`?new B(o,o,o):new B(...o))),this}pop(){return this.m=this.st.pop(),this}tri(e,t,n,r,i,a,o,s,c,l,u){nx.getNormalMatrix(this.m);let d=[[e,r,o],[t,i,s],[n,a,c]];for(let[e,t,n]of d){ex.set(e[0],e[1],e[2]).applyMatrix4(this.m),this.p.push(ex.x,ex.y,ex.z),tx.set(t[0],t[1],t[2]).applyMatrix3(nx).normalize(),this.n.push(tx.x,tx.y,tx.z);let r=l===13?3.5:l===12?1.6:1;if(this.u.push(n[0]*r,n[1]*r),this.scr){for(;this.s.length<this.l.length*2;)this.s.push(0);this.s.push(this.scr[0],this.scr[1])}this.l.push(l),this.t.push(u[0],u[1],u[2])}}quad(e,t,n,r,i,a,o,s){let c=s||(e=>Math.abs(i[1])>.7?[e[0]/2,e[2]/2]:Math.abs(i[0])>.7?[e[2]/2,-e[1]/2]:[e[0]/2,-e[1]/2]),l=c(e),u=c(t),d=c(n),f=c(r);this.tri(e,t,n,i,i,i,l,u,d,a,o),this.tri(e,n,r,i,i,i,l,d,f,a,o)}col(e){return Array.isArray(e)?e:(_8.set(e??`#ffffff`),[_8.r,_8.g,_8.b])}box(e,t,n,r,i,a,o=1,s,c=.02,l={}){let u=this.col(s),d=r/2,f=a/2;c=Math.min(c,r/2.01,i/2.01,a/2.01),this.push(e,t+i/2,n);let p=i/2,m=l.uv||[e*.5+n*.31,t*.5+e*.17],h=e=>t=>{let n=Math.abs(e[1])>.7?[t[0]/2,t[2]/2]:Math.abs(e[0])>.7?[t[2]/2,-t[1]/2]:[t[0]/2,-t[1]/2];return l.rot?[n[1]+m[0],n[0]+m[1]]:[n[0]+m[0],n[1]+m[1]]},g=(e,t)=>this.quad(...t,e,o,u,h(e)),_=d-c,v=p-c,y=f-c;if(g([0,1,0],[[-_,p,y],[_,p,y],[_,p,-y],[-_,p,-y]]),l.nobase||g([0,-1,0],[[-_,-p,-y],[_,-p,-y],[_,-p,y],[-_,-p,y]]),g([0,0,1],[[-_,-v,f],[_,-v,f],[_,v,f],[-_,v,f]]),g([0,0,-1],[[_,-v,-f],[-_,-v,-f],[-_,v,-f],[_,v,-f]]),g([1,0,0],[[d,-v,y],[d,-v,-y],[d,v,-y],[d,v,y]]),g([-1,0,0],[[-d,-v,-y],[-d,-v,y],[-d,v,y],[-d,v,-y]]),c>.001){let e=u.map(e=>Math.min(1.6,e*1.25)),t=.7071,n=(t,n)=>this.quad(...n,t,o,e,h(t));n([0,t,t],[[-_,v,f],[_,v,f],[_,p,y],[-_,p,y]]),n([0,t,-.7071],[[_,v,-f],[-_,v,-f],[-_,p,-y],[_,p,-y]]),n([t,t,0],[[d,v,y],[d,v,-y],[_,p,-y],[_,p,y]]),n([-.7071,t,0],[[-d,v,-y],[-d,v,y],[-_,p,y],[-_,p,-y]]);for(let[r,i]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let a=[r*d,-v,i*y],s=[r*d,v,i*y],c=[r*_,-v,i*f],l=[r*_,v,i*f];r*i>0?n([r*t,0,i*t],[c,a,s,l]):n([r*t,0,i*t],[a,c,l,s]);let u=[r*_,p,i*y],m=[r*.577,.577,i*.577];r*i>0?this.tri(l,s,u,m,m,m,[0,0],[0,.01],[.01,0],o,e):this.tri(s,l,u,m,m,m,[0,0],[0,.01],[.01,0],o,e)}}return this.pop(),this}lathe(e,t,n,r,i=20,a=3,o,s={}){let c=this.col(o);this.push(e,t,n,s.rx||0,s.ry||0,s.rz||0);let l=0,u=Math.max(...r.map(e=>e[0]),.05),d=+Math.max(1,Math.round(u*3.14));for(let e=0;e<r.length-1;e++){let[t,n]=r[e],[o,u]=r[e+1],f=Math.hypot(o-t,u-n);if(f<1e-6)continue;let p=(u-n)/f,m=-(o-t)/f,h=[p,m],g=[p,m];if(s.smooth){let t=r[e-1],n=r[e+2],i=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[(t[1]-e[1])/n,-(t[0]-e[0])/n]};if(t){let n=i(t,r[e]);n[0]*p+n[1]*m>.5&&(h=[(n[0]+p)/2,(n[1]+m)/2])}if(n){let t=i(r[e+1],n);t[0]*p+t[1]*m>.5&&(g=[(t[0]+p)/2,(t[1]+m)/2])}}for(let e=0;e<i;e++){let r=e/i*6.28319,s=(e+1)/i*6.28319,p=Math.cos(r),m=Math.sin(r),_=Math.cos(s),v=Math.sin(s),y=(e,t,n,r)=>[e*n,t,e*r],b=(e,t,n)=>[e[0]*t,e[1],e[0]*n],x=e/i*d,S=(e+1)/i*d,C=l/2,w=(l+f)/2,T=y(t,n,p,m),E=y(t,n,_,v),D=y(o,u,_,v),O=y(o,u,p,m);t>1e-5&&this.tri(T,D,E,b(h,p,m),b(g,_,v),b(h,_,v),[x,C],[S,w],[S,C],a,c),o>1e-5&&this.tri(T,O,D,b(h,p,m),b(g,p,m),b(g,_,v),[x,C],[x,w],[S,w],a,c)}l+=f}return this.pop(),this}cyl(e,t,n,r,i,a=3,o,s=18,c={}){let l=Math.min(.02,r*.25,i*.25);return this.lathe(e,t,n,[[0,0],[r-l,0],[r,l],[r,i-l],[r-l,i],[0,i]],s,a,o,c)}ring(e,t,n,r,i,a,o,s=1,c=1,l=26){let u=[];for(let e=0;e<=8;e++){let t=-e/8*6.283;u.push([r+Math.cos(t)*i,-Math.sin(t)*i])}return this.push(e,t,n,0,0,0,[s,1,c]),this.lathe(0,0,0,u,l,a,o,{smooth:!0}),this.pop()}rod(e,t,n,r=3,i,a=10){let o=new B(t[0]-e[0],t[1]-e[1],t[2]-e[2]),s=o.length(),c=new ea().setFromUnitVectors(new B(0,1,0),o.normalize()),l=new lc().setFromQuaternion(c);return this.push(e[0],e[1],e[2],l.x,l.y,l.z),this.lathe(0,0,0,[[0,0],[n,0],[n,s],[0,s]],a,r,i),this.pop()}sphere(e,t,n,r,i=3,a,o=20,s=1){let c=[],l=Math.ceil(o/2);for(let e=0;e<=l;e++){let t=-Math.PI/2+e/l*Math.PI;c.push([Math.max(0,Math.cos(t)*r),Math.sin(t)*r*s])}return this.lathe(e,t,n,c,o,i,a,{smooth:!0})}bolts(e,t,n,r,i,a,o=`z`,s=`#cfcac0`,c=.025){for(let l=0;l<a;l++){let u=a>1?l/(a-1)-.5:0;this.push(e+(o===`z`?u*r:0),t+u*i,n+(o===`x`?u*r:0),o===`z`?1.5708:0,0,o===`x`?-1.5708:0),this.lathe(0,0,0,[[c,0],[c*.8,c*.6],[0,c*.8]],7,3,s),this.pop()}return this}build(){let e=new ld;if(e.setAttribute(`position`,new gu(new Float32Array(this.p),3)),e.setAttribute(`normal`,new gu(new Float32Array(this.n),3)),e.setAttribute(`uv`,new gu(new Float32Array(this.u),2)),e.setAttribute(`aLayer`,new gu(new Float32Array(this.l),1)),e.setAttribute(`aTint`,new gu(new Float32Array(this.t),3)),this.s.length){for(;this.s.length<this.l.length*2;)this.s.push(0);e.setAttribute(`aScroll`,new gu(new Float32Array(this.s),2))}return e.computeBoundingSphere(),e}get empty(){return!this.p.length}},Y=J.steel,ix=J.paint,ax=J.rust,ox=(e,t)=>{let n=new U(e);return[n.r*t,n.g*t,n.b*t]};function sx(e,t){let{W:n,H:r,grid:i}=e,a=new Uint8Array(n*r),o=[],s=(e,o)=>e>0&&o>0&&e<n-1&&o<r-1&&!a[o*n+e]&&t.includes(i[o*n+e]);for(let e=1;e<r-1;e++)for(let t=1;t<n-1;t++)if(s(t,e)){let r=1,i=1;for(;s(t+r,e);)r++;for(;s(t,e+i);)i++;r>=i?i=1:r=1;for(let o=0;o<i;o++)for(let i=0;i<r;i++)a[(e+o)*n+t+i]=1;o.push({x:t,y:e,w:r,h:i})}return o}var cx=[(e,t,n)=>{e.box(t.x+t.w/2,0,t.y+t.h/2,t.w,1.3,t.h,J.corr,`#c8c2b4`,.03).box(t.x+t.w/2,1.3,t.y+t.h/2,t.w+.06,.08,t.h+.06,Y,`#999999`,.02)},(e,t,n)=>{let r=t.x+t.w/2,i=t.y+t.h/2,a=t.w>=t.h,o=Math.max(t.w,t.h);e.box(r,0,i,t.w-.1,1.25,t.h-.1,ix,`#7d8f7c`,.03).box(r,0,i,t.w,.3,t.h,J.hazard,`#ffffff`,.015).box(r,1.22,i,t.w,.12,t.h,Y,`#8d8a84`,.03);for(let n=.5;n<o;n+=1)e.box(a?t.x+n:r,.3,a?i:t.y+n,a?.1:t.w,.92,a?t.h:.1,ax,`#d8d0c4`,.015);if(o>2){let o=a?[t.x+.2,1.48,i]:[r,1.48,t.y+.2],s=a?[t.x+t.w-.2,1.48,i]:[r,1.48,t.y+t.h-.2];e.rod(o,s,.09,ix,n.pick([`#a8412c`,`#c9a23c`,`#4f7f86`]),14)}},(e,t,n)=>{let r=t.x+t.w/2,i=t.y+t.h/2;e.box(r,0,i,t.w,1.2,t.h,J.brick,`#ffffff`,.03).box(r,1.2,i,t.w+.08,.12,t.h+.08,J.slag,`#ffffff`,.03).box(r,.42,i,t.w+.05,.1,t.h+.05,ax,`#cccccc`,.02),n.chance(.5)&&e.cyl(r,1.32,i,.2,.3,ax,`#ffffff`,14).cyl(r,1.62,i,.26,.06,Y,`#887766`,14)},(e,t,n)=>{let r=t.w>=t.h,i=Math.max(t.w,t.h);for(let a=0;a<i;a++){let i=r?t.x+a+.5:t.x+.5,o=r?t.y+.5:t.y+a+.5;e.box(i,.06,o,.97,1.26,.94,ix,n.pick([`#66788a`,`#5b6b7c`,`#738596`]),.03).box(i,0,o,1,.07,1,Y,`#4a4d52`,.01).box(i,.2,o+.475,.74,.9,.02,J.grate,`#aab8c4`,.004).box(i,1.32,o,.7,.06,.5,Y,`#777f88`,.015),n.chance(.4)&&e.rod([i-.3,1.42,o-.2],[i+.3,1.42,o+.3],.035,J.belt,n.pick([`#c8452f`,`#e0b040`,`#3f9f90`]))}},(e,t,n)=>{let r=t.w>=t.h,i=Math.max(t.w,t.h);for(let a=0;a<i;a++)lx(e,r?t.x+a+.5:t.x+.5,r?t.y+.5:t.y+a+.5,n,1.25)}];function lx(e,t,n,r,i){for(let a=0;a<4;a++)e.push(t+r.r(-.2,.2),r.r(-.25,.05),n+r.r(-.2,.2),r.r(-.25,.25),r.r(0,6),r.r(-.25,.25)),e.box(0,0,0,r.r(.55,.95),i*r.r(.5,1),r.r(.55,.95),J.rock,r.pick([`#ffffff`,`#d8d4d0`,`#c8ccd4`]),.12),e.pop()}function ux(e,t,n){let r=t.w>=t.h,i=Math.max(t.w,t.h),a=(e,n)=>r?[t.x+e,t.y+.5+n]:[t.x+.5+n,t.y+e];for(let t=0;t<=i&&!(t>i);t+=Math.max(1,Math.min(2,i)))for(let n of[-.4,.4]){let[r,o]=a(Math.min(Math.max(t,.06),i-.06),n);e.box(r,0,o,.08,1.62,.08,ix,`#c2541c`,.008)}for(let o of[.16,.82]){let s=[t.x+t.w/2,t.y+t.h/2];e.box(s[0],o,s[1],r?t.w:.92,.06,r?.92:t.h,J.planks,`#d8c8b0`,.01);for(let n of[-.42,.42]){let[s,c]=a(0,n),[l,u]=a(i,n);e.box((s+l)/2,o-.05,(c+u)/2,r?t.w:.06,.12,r?.06:t.h,ix,`#d9762a`,.01)}for(let t=0;t<i;t++){if(n.chance(.14))continue;let[r,i]=a(t+.5,0),s=n.r(.32,.52),c=n.i(0,3);e.push(r,o+.06,i,0,n.r(-.12,.12)),c===0?e.cyl(0,0,0,.3,s+.05,ix,n.pick([`#3f6f86`,`#8a3b2a`,`#7a7f55`]),16):c===1?e.box(-.2,0,0,.36,s,.6,J.planks,`#e0cdb0`,.02).box(.21,0,.02,.34,s*.75,.56,J.planks,`#c8b090`,.02):e.box(0,0,0,n.r(.6,.82),s,n.r(.55,.75),c===2?J.planks:ix,c===2?`#e6d3b4`:n.pick([`#b8a070`,`#6a7f70`]),.025),e.pop()}}}var dx=[(e,t,n,r)=>{for(let[i,a]of[[-.22,-.2],[.24,-.16],[0,.24]])e.lathe(t+i,0,n+a,[[0,0],[.21,0],[.23,.02],[.22,.3],[.235,.32],[.22,.34],[.22,.62],[.235,.64],[.22,.66],[.22,.94],[.23,.96],[.2,.96],[.19,.93],[0,.93]],18,ix,r.pick([`#3f6f86`,`#b8541f`,`#8f8a50`]),{ry:r.r(0,6)})},(e,t,n,r)=>{e.box(t,0,n,.95,.12,.95,Y,`#77736c`,.02).box(t,.12,n,.62,1.5,.12,ix,`#7d8f7c`,.01).box(t-.3,.12,n,.09,1.5,.62,ix,`#7d8f7c`,.01).box(t+.3,.12,n,.09,1.5,.62,ix,`#7d8f7c`,.01).box(t,1.62,n,.8,.1,.8,Y,`#88847c`,.02).box(t,.3,n,.72,.36,.66,J.hazard,`#ffffff`,.01).bolts(t,.1,n+.4,.7,0,4)},(e,t,n,r)=>{e.box(t,0,n,.98,1.15,.98,J.brick,`#ffffff`,.03).box(t,.25,n,1.03,.12,1.03,ax,`#ffffff`,.02).box(t,.85,n,1.03,.12,1.03,ax,`#ffffff`,.02).box(t,1.15,n,1.06,.1,1.06,J.slag,`#ffffff`,.03).cyl(t,1.25,n,.24,.24,ax,`#ffffff`,14)},(e,t,n,r)=>{e.box(t,0,n,.96,.1,.96,Y,`#4a4d52`,.02).box(t,.1,n,.9,1.35,.86,ix,r.pick([`#5b6b7c`,`#7a868f`]),.04).box(t,.3,n+.44,.7,.9,.02,J.grate,`#aab8c4`,.004).box(t,1.45,n,.5,.14,.4,Y,`#8a929a`,.02)},(e,t,n,r)=>{r.chance(.3)?e.push(t,0,n,0,r.r(-.2,.2)).box(0,0,0,.34,1.9,.34,J.planks,`#8f7a62`,.03).box(0,1.6,0,1.5,.28,.32,J.planks,`#8a745c`,.03).box(0,0,0,.6,.16,.6,J.rock,`#ffffff`,.03).pop():lx(e,t,n,r,1.1)}],fx=[(e,t,n)=>[J.concrete,[.84,.83,.81]],(e,t,n)=>[(Math.floor(e/2)+Math.floor(t/2))%3?J.tread:J.concrete,[.66,.64,.63]],(e,t)=>(Math.floor(e/2)+Math.floor(t/2)*3)%7>1?[J.slag,[1.5,1.5,1.55]]:[J.brick,[.42,.44,.46]],(e,t)=>[(Math.floor(e/2)+Math.floor(t/2)*2)%5==0?J.grate:J.steel,[.27,.31,.36]],()=>[J.rock,[.85,.87,.92]]];function px(e,t,n,r,i,a=3.4,o=!1){if(t===0){e.box(n,0,.5,r,.9,1,J.concrete,`#cfc8bc`,.02).box(n,.9,.4,r,a-.9,.5,J.corr,`#d8d2c4`,.01).box(n,2.95,.6,r,.16,.5,ix,`#c2541c`,.02);for(let t of[-.5,.5])e.box(n+t*r,0,.8,.16,a,.5,ix,`#c2541c`,.02);if(r>1.6)for(let t=-1;t<=1;t++)e.box(n+t*r*.28,1.35,.67,r*.24,1.2,.05,ix,`#efe2c0`,.01,{})}else if(t===1){e.box(n,0,.5,r,1,1,ix,`#6f8270`,.03).box(n,0,.52,r,.26,1,J.hazard,`#ffffff`,.01).box(n,1,.3,r,.12,.6,Y,`#88847c`,.02);for(let t=0;t<=4;t++)e.box(n-r/2+t*r/4,1.1,.3,.07,a-1.1,.1,ax,`#aaa49a`,.01);for(let t of[1.9,2.7])e.box(n,t,.3,r,.07,.1,ax,`#aaa49a`,.01);e.rod([n-r/2,1.25,.75],[n+r/2,1.25,.75],.1,ix,`#a8412c`,14).rod([n-r/2,.75,1.06],[n+r/2,.75,1.06],.045,Y,mx,10)}else if(t===2){e.box(n,0,.5,r,a,1,J.brick,`#e8dcd4`,.02);for(let t of[.6,1.7,2.8])e.box(n,t,.53,r,.14,1,ax,`#ffffff`,.02);i.chance(.5)&&e.push(n,1.25,1,1.5708).lathe(0,0,0,[[0,0],[.42,0],[.46,.04],[.46,.14],[.34,.16],[.34,.04],[0,.04]],26,J.slag,`#ffffff`).pop(),e.cyl(n+r*.4,0,1.12,.13,a,ax,`#ffffff`,14)}else if(t===3){e.box(n,0,.5,r,a,.9,ix,`#52606e`,.03);for(let t=0;t<3;t++){let i=n-r/3+t*r/3;e.box(i,.25,.95,r/3-.1,1.7,.06,Y,`#7a838d`,.02).box(i,.4,.99,r/3-.3,.7,.03,J.grate,`#aab8c4`,.004).box(i,2.15,.95,r/3-.1,.9,.05,ix,`#3d4853`,.02)}e.box(n,0,.6,r,.16,.9,Y,`#44484e`,.01)}else{for(let t=0;t<r*1.6;t++)e.push(n-r/2+i.r(0,r),i.r(-.4,a-1),.5+i.r(-.3,.15),i.r(-.3,.3),i.r(0,6),i.r(-.3,.3)),e.box(0,0,0,i.r(.9,1.6),i.r(.8,1.7),i.r(.8,1.2),J.rock,i.pick([`#ffffff`,`#c8ccd4`]),.18),e.pop();e.box(n,-.1,.2,r,a,.6,J.rock,`#888888`,.05)}}var mx=`#c4924a`,hx={rich:`#ffb347`,crib:`#5fd0c0`,quiet:`#a9b7ff`,"":`#efe6d2`},gx=class{constructor(e,t,n){let r=this.R=e.room,i=this.zi=e.zi,{W:a,H:o,grid:s,floor:c}=r,l=new u(r.seed^991);this.group=new ap;let d=new rx,f=(e,t)=>t*a+e;this.w=e,this.q=n,this.lights=[],this.glows=[];let p=(e,t)=>e<0||t<0||e>=a||t>=o?1:s[f(e,t)]===0||s[f(e,t)]===3||s[f(e,t)]===8?0:1,m=(e,t)=>1-.13*(p(e-1,t-1)+p(e,t-1)+p(e-1,t)+p(e,t)),h=[[],[]];for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=s[f(n,t)],a=c[f(n,t)],o=[m(n,t),m(n+1,t),m(n+1,t+1),m(n,t+1)];if(r===3){for(let[e,r,a]of[[0,-1,[0,0,1]],[0,1,[0,0,-1]],[-1,0,[1,0,0]],[1,0,[-1,0,0]]])if(s[f(n+e,t+r)]!==3){let o=[.35,.35,.38];r===-1?d.quad([n,-3,t],[n+1,-3,t],[n+1,0,t],[n,0,t],a,J.rock,o):e&&(e<0?d.quad([n,-3,t+1],[n,-3,t],[n,0,t],[n,0,t+1],a,J.rock,o):d.quad([n+1,-3,t],[n+1,-3,t+1],[n+1,0,t+1],[n+1,0,t],a,J.rock,o)),d.push(n+.5+e*.46,-.06,t+.5+r*.46,l.r(-.2,.2),l.r(-.2,.2)).box(0,0,0,e?.16:1,.1,e?1:.16,i===4?J.rock:J.hazard,`#ffffff`,.03).pop()}d.quad([n,-3,t+1],[n+1,-3,t+1],[n+1,-3,t],[n,-3,t],[0,1,0],J.rock,[.03,.035,.05]);continue}if(a===5||a===6){h[a-5].push([n,t]);for(let[e,r]of[[0,-1],[0,1],[-1,0],[1,0]])c[f(n+e,t+r)]!==a&&d.box(n+.5+e*.47,-.1,t+.5+r*.47,e?.12:1.02,.13,e?1.02:.12,J.slag,`#d8c8c0`,.03);continue}let[u,p]=a===7?[J.grate,[.75,.7,.66]]:fx[i](n,t,l);if(a>=1&&a<=4){let r=a===2||a===4;d.scr=[0,(a===1||a===2?-1:1)*e.B.hazards.belt/2],d.quad([n,.012,t+1],[n+1,.012,t+1],[n+1,.012,t],[n,.012,t],[0,1,0],J.belt,[1.3,1.25,1.2],e=>r?[e[0]/2,e[2]/2]:[e[2]/2,e[0]/2]),d.scr=null;for(let[e,i]of r?[[-1,0],[1,0]]:[[0,-1],[0,1]]){let r=c[f(n+e,t+i)];if(!(r>=1&&r<=4)){d.box(n+.5+e*.46,0,t+.5+i*.46,e?.09:1,.035,e?1:.09,Y,`#b8b2a6`,.008);let[r,o]=[[1,0],[0,1],[-1,0],[0,-1]][a-1];if((n+t)%2)for(let a of[-1,1])d.push(n+.5+e*.3,.02,t+.5+i*.3,0,-Math.atan2(o,r)).push(0,0,a*.055,0,a*.75).box(0,0,0,.2,.008,.045,ix,`#f2b233`,.002).pop().pop()}}continue}let g=e=>[p[0]*o[e],p[1]*o[e],p[2]*o[e]],_=e=>[e[0]/2,e[2]/2],v=[0,1,0];d.tri([n,0,t+1],[n+1,0,t+1],[n+1,0,t],v,v,v,_([n,0,t+1]),_([n+1,0,t+1]),_([n+1,0,t]),u,g(3));for(let e=0;e<3;e++){let t=d.t.length-9+e*3,n=g([3,2,1][e]);d.t[t]=n[0],d.t[t+1]=n[1],d.t[t+2]=n[2]}d.tri([n,0,t+1],[n+1,0,t],[n,0,t],v,v,v,_([n,0,t+1]),_([n+1,0,t]),_([n,0,t]),u,g(3));for(let e=0;e<3;e++){let t=d.t.length-9+e*3,n=g([3,1,0][e]);d.t[t]=n[0],d.t[t+1]=n[1],d.t[t+2]=n[2]}}if(i===1||i===3)for(let e=2;e<a-1;e+=2)for(let t=1;t<o-1;t++)s[f(e,t)]||s[f(e-1,t)]||c[f(e,t)]||c[f(e-1,t)]||d.box(e,-.012,t+.5,.035,.016,1,Y,`#2c2a28`,.003);for(let e=0;e<(i===4?40:26);e++){let e=l.r(1.2,a-1.2),t=l.r(1.2,o-1.2),n=f(Math.floor(e),Math.floor(t));if(s[n]||c[n])continue;d.push(e,0,t,0,l.r(0,6));let r=l.i(0,3);i===4||r===0?d.push(0,0,0,l.r(-.4,.4),0,l.r(-.4,.4)).box(0,-.03,0,l.r(.06,.2),l.r(.05,.12),l.r(.06,.2),i===4?J.rock:i===0?J.planks:J.slag,`#ffffff`,.02).pop():r===1?d.push(0,.02,0,1.57).lathe(0,0,0,[[.03,0],[.05,0],[.05,.015],[.03,.015],[.03,0]],10,Y,`#bbb4a8`).pop():r===2&&d.box(0,0,0,.34,.008,.022,ax,`#ffffff`,.002),d.pop()}if(i===0)for(let e of r.exits){let t=[-e.nx,-e.nz];for(let n of[-1.5,1.5])d.box(e.x+t[0]*2.4+(e.nz?n:0),.002,e.z+t[1]*2.4+(e.nx?n:0),e.nz?.1:3,.006,e.nz?3:.1,ix,`#e8b62c`,.001)}for(let e of sx(r,[1]))cx[i](d,e,l);for(let e of sx(r,[6]))ux(d,e,l);this.cells=new Map;for(let t=1;t<o-1;t++)for(let n=1;n<a-1;n++)if(s[f(n,t)]===4){if(e.boss){let e=new rx;dx[i](e,0,0,l);let r=new W(e.build(),q.world);r.position.set(n+.5,0,t+.5),r.castShadow=r.receiveShadow=!0,this.group.add(r),this.cells.set(f(n,t),r)}else dx[i](d,n+.5,t+.5,l)}let g=(e,t)=>r.exits.some(n=>n.side===e&&Math.abs((n.nz?n.x:n.z)-t)<1.5),_=(e,t,n)=>{let r=0;for(;r<t;){if(g(e,r+.5)){r++;continue}let i=r;for(;i<t&&!g(e,i+.5)&&i-r<3;)i++;n((r+i)/2,i-r),r=i}};_(`N`,a,(e,t)=>px(d,i,e,t,l));for(let[e,t]of[[`W`,.5],[`E`,a-.5]])_(e,o,(n,r)=>{if(i===4)for(let i=0;i<r*1.5;i++)lx(d,t+l.r(-.3,.1)*(e===`W`?1:-1),n-r/2+l.r(0,r),l,1.7);else cx[i](d,{x:t-.5,y:n-r/2,w:1,h:r},l)});if(_(`S`,a,(e,t)=>{if(i===4)for(let n=0;n<t;n++)lx(d,e-t/2+n+.5,o-.3,l,.6);else d.box(e,0,o-.5,t,.42,1,i===2?J.brick:i===3?ix:J.concrete,i===3?`#52606e`:`#b8b0a4`,.03).box(e,.42,o-.5,t,.07,1.04,Y,`#77736c`,.02)}),this.doors=r.exits.map(e=>this.door(d,e,i)),r.secretCell>=0){let e=r.secretCell%a;d.box(e+.5,0,1.02,1.06,1.7,.1,i===4?J.rock:J.brick,`#c8a890`,.02);let t=new W(new gm(1,1.6),new ff({transparent:!0,depthWrite:!1,uniforms:{uTime:s8.time},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float uTime;float h(vec2 p){return fract(sin(dot(p,vec2(41.,289.)))*4375.);}void main(){vec2 p=v*vec2(4.,6.);vec2 i=floor(p);float d=9.,e=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 o=i+vec2(x,y);float q=length(p-o-vec2(h(o),h(o+7.)));if(q<d){e=d;d=q;}else if(q<e)e=q;}float c=smoothstep(.09,.0,e-d);gl_FragColor=vec4(vec3(1.9,1.2,.5)*(.7+.3*sin(uTime*3.)),c*smoothstep(.0,.2,v.y)*smoothstep(1.,.75,v.y));}`}));t.position.set(e+.5,.85,1.08),this.group.add(t),this.secret=t,this.light(e+.5,1,1.8,`#ffb060`,3,4)}let v=ox(`#ffffff`,i===4?.3:.5);d.quad([-14,-.25,o+9],[a+14,-.25,o+9],[a+14,-.25,-7],[-14,-.25,-7],[0,1,0],i===4?J.rock:i===2?J.slag:J.concrete,v.map(e=>e*.5));for(let e of r.exits)d.box(e.x+e.nx*2.4,-.24,e.z+e.nz*2.4,e.nx?4:3,.24,e.nx?3:4,fx[i](1,1,l)[0],v,.01);for(let e=0;e<34;e++){let e=l.i(0,2),t=e===0?l.r(-9,-1.6):e===1?a+l.r(1.6,9):l.r(-5,a+5),n=e===2?o+l.r(1.6,6):l.r(-3,o+4);r.exits.some(e=>Math.abs(e.x+e.nx*2.5-t)<2.6&&Math.abs(e.z+e.nz*2.5-n)<2.6)||this.scenery(d,i,t,n,l,e===2?.6:1)}let y=this.static=new W(d.build(),q.world);y.receiveShadow=y.castShadow=!0,this.group.add(y),y.matrixAutoUpdate=!1,this.molten=h.map((e,t)=>{if(!e.length)return null;let n=[];for(let[t,r]of e)n.push(t,-.03,r+1,t+1,-.03,r+1,t+1,-.03,r,t,-.03,r+1,t+1,-.03,r,t,-.03,r);let r=new ld;r.setAttribute(`position`,new gu(new Float32Array(n),3));let i=q.molten.clone();i.uniforms.uTime=s8.time;let a=new W(r,i);a.userData.code=t+5,this.group.add(a);let o=Math.max(1,Math.floor(e.length/5));for(let n=o>>1;n<e.length;n+=o){let r=this.light(e[n][0]+.5,.8,e[n][1]+.5,`#ff6a1c`,7,6);r&&(r.code=t+5)}return a}),this.crates=new Map;for(let e=0;e<s.length;e++)s[e]===2&&this.addCrate(e);this.presses=r.presses.map(e=>this.press(e,i)),this.gates=r.gates.map(e=>this.gate(e)),this.consoles=r.consoles.map(e=>this.console(e)),this.dress(e,t,l)}light(e,t,n,r,i,a){if(this.lights.length>24)return null;let o={x:e,y:t,z:n,c:new U(r),i,d:a,k:1};return this.lights.push(o),o}scenery(e,t,n,r,i,a){let o=[.55,.55,.55],s=i.i(0,3);if(e.push(n,-.25,r,0,i.r(0,6)),t===4)lx(e,0,0,i,2.2*a);else if(s===0)e.lathe(0,0,0,[[0,0],[.9,0],[.95,.1],[.95,1.8*a],[.6,2.3*a],[0,2.4*a]],20,ix,ox([`#a08a5a`,`#6f7f70`,`#6a4434`,`#4c5866`][t],.5),{smooth:!0});else if(s===1)e.box(0,0,0,1.6,1.1*a,1.2,ix,ox(`#77706a`,.5),.05).cyl(.4,1.1*a,0,.16,1.1*a,ax,o,12);else if(s===2)for(let t of[-.4,.1,.6])e.rod([-3,.5+t*.6,t],[3,.5+t*.6,t],.14,ax,o,10);else e.box(0,0,0,1.2,.9*a,1.2,t===0?J.planks:Y,o,.03).box(.1,.9*a,0,.9,.7*a,.9,t===0?J.planks:ax,o,.03);e.pop()}door(e,t,n){let r=+!!t.nx,i=r?1.5708:0,a=t.side===`N`?2.6:t.side===`S`?.5:1.75,o=[`#c2541c`,`#a8412c`,`#7a3a22`,`#46586a`,`#8f7a62`][n];e.push(t.x,0,t.z,0,i);for(let r of[-1,1])e.box(r*1.62,0,0,.28,a,1.1,n===4?J.planks:ix,o,.03).box(r*1.62,a,0,.36,.1,1.18,Y,`#8d8983`,.02).box(r*1.62,.1,t.side===`N`?.56:0,.3,.5,.04,J.hazard,`#ffffff`,.01);t.side===`N`&&e.box(0,a,0,3.6,.42,1,n===4?J.planks:ix,o,.03).box(0,3.02,0,3.6,.4,.9,Y,`#6b6864`,.02),e.box(0,-.01,0,3,.025,.9,J.hazard,`#ffffff`,.005),e.pop();let s=new rx;s.push(0,0,0,0,i);let c=Math.max(.9,Math.min(a,1.9));for(let e=0;e<6;e++)s.box(0,e*c/6,0,2.98,c/6-.015,.13,Y,e%2?`#8b8781`:`#7a7670`,.02);s.box(0,c*.35,0,1.1,c*.3,.16,J.hazard,`#ffffff`,.01);let l=new W(s.build(),q.prop);l.castShadow=l.receiveShadow=!0,l.position.set(t.x,0,t.z),this.group.add(l);let u=new fu({color:`#f0643c`}),d=new W(new af(r?.08:2.6,.06,r?2.6:.08),u);return d.position.set(t.x-t.nx*.42,t.side===`N`?2.52:.05,t.z+(t.side===`N`?.52:-t.nz*.5)),this.group.add(d),{e:t,m:l,h:c,y:0,strip:d,l:this.light(t.x-t.nx*1.2,1.5,t.z-t.nz*1.2,`#f0643c`,2.4,5)}}addCrate(e){let t=this.R.W,n=e%t,r=e/t|0;if(!this.crateGeo){let e=this.zi,t=new rx;if(e===1)t.box(0,0,0,.9,.8,.9,ix,`#b89a4a`,.04).box(0,.3,0,.95,.08,.95,Y,`#888888`,.01);else if(e===2)t.lathe(0,0,0,[[0,0],[.36,0],[.42,.06],[.42,.74],[.36,.8],[.3,.8],[.28,.7],[0,.7]],18,ax,`#ffffff`);else if(e===3)t.box(0,0,0,.86,.82,.86,ix,`#8896a4`,.05).box(0,.1,.43,.6,.5,.02,J.grate,`#ffffff`,.003);else{t.box(0,.04,0,.84,.8,.84,J.planks,`#f0dfc4`,.02);for(let e of[-1,1])for(let n of[-1,1])t.box(e*.41,0,n*.41,.11,.9,.11,J.planks,`#c9ab84`,.012);for(let e of[-1,1])for(let n of[0,.79])t.box(0,n,e*.42,.78,.11,.06,J.planks,`#c9ab84`,.01).box(e*.42,n,0,.06,.11,.78,J.planks,`#c9ab84`,.01)}this.crateGeo=t.build()}let i=new W(this.crateGeo,q.prop);return i.castShadow=i.receiveShadow=!0,i.position.set(n+.5,0,r+.5),i.rotation.y=(e*7%5-2)*.04,this.group.add(i),this.crates.set(e,i),i}removeCell(e){let t=this.crates.get(e)||this.cells.get(e);return t?(this.group.remove(t),this.crates.delete(e),this.cells.delete(e),t.position):null}press(e,t){let n=new rx,r=new rx;n.box(0,-.02,0,2,.045,2,Y,`#8d8983`,.01);for(let[e,t]of[[-1,-1],[1,-1]])n.cyl(e*.98,0,t*.98,.1,2.5,Y,`#cfcac0`,14);n.box(0,2.45,-.98,2.4,.25,.4,ix,`#a8412c`,.03),r.box(0,0,0,1.85,.3,1.85,Y,`#99948c`,.03).box(0,.3,0,1.6,.3,1.6,ix,`#a8412c`,.04).box(0,.36,.8,1.3,.16,.03,J.hazard,`#ffffff`,.005).cyl(0,.6,0,.22,.9,Y,`#dedad0`,16);let i=new W(n.build(),q.world),a=new W(r.build(),q.prop);for(let t of[i,a])t.position.set(e.x,0,e.z),t.castShadow=t.receiveShadow=!0,this.group.add(t);let o=new W(new gm(2.1,2.1),new ff({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float k;void main(){vec2 p=abs(v-.5)*2.;float d=max(p.x,p.y);float e=smoothstep(.86,.9,d)*smoothstep(1.,.97,d);float f=step(1.-k,d)*step(.5,fract((v.x+v.y)*6.));gl_FragColor=vec4(2.4,.75,.35,(e*(.35+k)+f*.4*step(.01,k)));}`}));return o.rotation.x=-1.5708,o.position.set(e.x,.035,e.z),this.group.add(o),{p:e,h:a,ring:o}}gate(e){let t=new rx;for(let n of[e.z1,e.z2])t.cyl(e.x1,0,n,.14,.16,Y,`#777f88`,14).cyl(e.x1,.16,n,.09,1.1,ix,`#46586a`,14).cyl(e.x1,1.2,n,.13,.12,Y,mx,14);let n=new W(t.build(),q.world);n.castShadow=!0,this.group.add(n);let r=e.z2-e.z1,i=new ap;for(let t of[.35,.65,.95]){let n=new W(new pm(.03,.03,r,8),new fu({color:new U(4,.7,.4),transparent:!0}));n.rotation.x=1.5708,n.position.set(e.x1,t,(e.z1+e.z2)/2),i.add(n)}let a=new W(new gm(.35,r),new fu({color:new U(1.4,.25,.12),transparent:!0,opacity:.5,blending:2,depthWrite:!1}));return a.rotation.x=-1.5708,a.position.set(e.x1,.03,(e.z1+e.z2)/2),i.add(a),this.group.add(i),{q:e,bars:i,l:this.light(e.x1,.8,(e.z1+e.z2)/2,`#ff5a3c`,4,4)}}console(e){let t=new rx;t.cyl(0,0,0,.85,.05,Y,`#6b7078`,28).lathe(0,.05,0,[[.6,0],[.75,0],[.75,.015],[.6,.015]],28,Y,`#d8a24a`),t.box(0,0,-.95,.7,.8,.3,ix,`#c4924a`,.03).push(0,.85,-.85,.7).box(0,-.05,0,.74,.08,.5,Y,`#8a9098`,.02).pop();let n=new W(t.build(),q.prop);n.position.set(e.x,0,e.z),n.castShadow=n.receiveShadow=!0,this.group.add(n);let r=new fu({color:`#40e0b0`}),i=new W(new _m(.42,.56,4),r);return i.rotation.x=-1.5708,i.rotation.z=.785,i.position.set(e.x,.075,e.z),this.group.add(i),{c:e,r:i,l:this.light(e.x,1,e.z,`#40e0b0`,4,5)}}dress(e,t,n){let{W:r,H:i}=this.R,a=this.zi,o=this.group,s=new B(...t.dir).normalize();this.moving=[];let c=(e,t,n,r,i,a)=>{let s=new W(_x,q.shadowOnly);return s.scale.set(r,i,a),s.position.set(e,t,n),s.castShadow=!0,o.add(s),s};if(a===0){for(let e=-4;e<r+6;e+=5.5)c(e,7.5,i/2-5,.5,.3,i+16);for(let e=-10;e<i;e+=6)c(r/2,7.7,e,r+14,.25,.35)}if(a===1){for(let e=-14;e<r+16;e+=3.6)c(e,7,i/2-6,2.1,.2,i+20);for(let e=-14;e<i+2;e+=4.5)c(r/2,7.2,e,r+34,.2,.3)}if(a===3)for(let e=1;e<r+6;e+=4)c(e,6,i/2-2,.7,.2,i+6);if(t.shaftI>.1){let e=function(e,t){let n=new U(e);return new ff({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:s8.time,c:{value:new B(n.r,n.g,n.b).multiplyScalar(t)}},vertexShader:`varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying vec3 w;uniform float uTime;uniform vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float e=smoothstep(0.,.35,v.x)*smoothstep(1.,.65,v.x);float d=.55+.6*n(w.xy*.9+vec2(uTime*.08,uTime*.05))*n(w.zy*1.7-uTime*.06);gl_FragColor=vec4(c*e*d*smoothstep(0.,.25,v.y)*(.35+.65*v.y),1.);}`})}(t.shaft,t.shaftI),n=a===1?6:4;for(let t=0;t<n;t++){let i=(t+.5)*r/n,c=a===1?1.5:2.4;for(let t=0;t<3;t++){let n=new B(i+(t-1)*.5,6,-1),r=6/s.y,a=n.clone().addScaledVector(s,-r),l=new Float32Array([n.x-c/2,n.y,n.z,n.x+c/2,n.y,n.z,a.x+c/2,a.y,a.z,a.x-c/2,a.y,a.z]),u=new ld;u.setAttribute(`position`,new gu(l,3)),u.setAttribute(`uv`,new gu(new Float32Array([0,1,1,1,1,0,0,0]),2)),u.setIndex([0,1,2,0,2,3]);let d=new W(u,e);d.renderOrder=5,o.add(d)}}}let l=()=>{for(let e=0;e<20;e++){let e=n.r(2.5,r-2.5);if(!this.R.exits.some(t=>t.side===`N`&&Math.abs(t.x-e)<2.8))return e}return 2};for(let e=0;e<2;e++){let t=l(),n=new rx;for(let e=0;e<5;e++)n.push(0,0,0,0,0,e*1.2566).push(0,.3,0,0,.5).box(0,-.22,0,.2,.44,.02,Y,`#aaa49a`,.005).pop().pop();n.push(0,0,0,1.5708).cyl(0,-.05,0,.09,.12,Y,mx,12).pop();let r=new W(n.build(),q.prop);r.position.set(t,2.25,1.12),o.add(r);let i=new rx;i.push(t,2.25,1.02,1.5708).lathe(0,0,0,[[.56,0],[.66,0],[.66,.2],[.56,.2],[.56,0]],28,ax,`#ffffff`).pop();let a=new W(i.build(),q.world);a.castShadow=!0,o.add(a),this.moving.push(t=>{r.rotation.z=t*(1.5+e)})}if(a!==4)for(let e=0;e<2;e++){let t=n.r(4,r-4),i=new rx;i.rod([0,0,0],[0,3,0],.02,Y).box(0,-.12,0,.16,.16,.1,ix,`#d89a26`,.02).push(0,-.24,0,1.5708).lathe(0,0,0,[[.07,-.02],[.11,-.02],[.11,.02],[.07,.02],[.07,-.02]],14,Y,`#bbbbbb`).pop();let a=new W(i.build(),q.prop);a.position.set(t,2.3,1.7),a.castShadow=!0,o.add(a),this.moving.push(t=>{a.rotation.z=Math.sin(t*1.1+e*2)*.1,a.rotation.x=Math.sin(t*.8+e)*.06})}if(a===3)for(let e=0;e<4;e++){let t=(e+.5)*r/4,n=new fu({color:new U(1.8,2.4,2.8)}),i=new W(new af(2.4,.07,.07),n);i.position.set(t,3.15,1.15),o.add(i);let a=this.light(t,2.8,2,`#bfe4ff`,7,9);e===this.R.seed%4&&this.moving.push(e=>{let t=Math.sin(e*31)*Math.sin(e*7.3)>.1||e%5>3?1:.12;n.color.setRGB(1.8*t,2.4*t,2.8*t),a&&(a.k=t)})}if(a===3){let e=new tm(new af(.05,.05,.03),new fu,90),t=new _s;for(let i=0;i<90;i++)t.setPosition(n.r(1,r-1),n.r(2.25,2.95),1),e.setMatrixAt(i,t),e.setColorAt(i,new U().setHSL(n.pick([.02,.1,.45]),.95,.5).multiplyScalar(1.7));o.add(e),this.moving.push((t,n)=>{if(n%12==0)for(let t=0;t<8;t++){let t=Math.floor(Math.random()*90);e.setColorAt(t,new U().setHSL([.02,.1,.45][t%3],.95,.5).multiplyScalar(Math.random()<.5?1.7:.1))}e.instanceColor.needsUpdate=!0})}if(a===4)for(let e=0;e<5;e++){let t=e%2,n=t?r-1.2:1.2,a=2.5+e*(i-5)/4;if(this.R.exits.some(e=>Math.hypot(e.x-n,e.z-a)<2.5))continue;let s=new rx;s.box(0,0,0,.12,1.6,.12,J.planks,`#8a745c`,.01).push(t?-.18:.18,1.35,0).cyl(0,0,0,.08,.05,Y,mx,10).cyl(0,.22,0,.1,.04,Y,mx,10).rod([0,.26,0],[0,.34,0],.012,Y).pop();let c=new W(s.build(),q.prop);c.position.set(n,0,a),c.castShadow=!0,o.add(c);let l=new W(new eh(.07,12,10),new fu({color:new U(4,2.2,.8)}));l.position.set(n+(t?-.18:.18),1.47,a),o.add(l);let u=this.light(l.position.x,1.5,a,`#ffae5c`,6,7);u&&this.moving.push(t=>{u.k=.85+.15*Math.sin(t*9+e*3)*Math.sin(t*3.7)})}if(a===1)for(let e=0;e<3;e++){let t=l(),n=new rx;n.box(0,-.5,0,.3,1,.2,Y,`#8d8983`,.02).cyl(0,.5,0,.09,.9,Y,`#dedad0`,12);let r=new W(n.build(),q.prop);r.position.set(t,1.7,.9),o.add(r),this.moving.push(t=>{r.position.y=1.7+Math.max(-.35,Math.sin(t*3.5+e*2)*.5)})}if(a===0){let e=new rx;for(let t=0;t<6;t++)e.box(t*1.6,0,0,.7,.5,.6,J.planks,`#d8c4a0`,.02).rod([t*1.6,.5,0],[t*1.6,1.4,0],.015,Y);let t=new W(e.build(),q.prop);t.position.set(0,2.55,.55),o.add(t),this.moving.push(e=>{t.position.x=e*.5%1.6+2})}if(a===2)for(let e=0;e<3;e++){let e=l(),t=new W(new fm(.32,24),q.molten.clone());t.material.uniforms.uTime=s8.time,t.position.set(e,1.25,1.18),o.add(t);let n=new rx;n.push(e,1.25,1.05,1.5708).lathe(0,0,0,[[.32,0],[.46,0],[.46,.16],[.34,.18],[.32,0]],26,J.slag,`#ffffff`).pop();let r=new W(n.build(),q.world);o.add(r),this.light(e,1.3,2,`#ff6a1c`,9,7)}}update(e,t,n,r){for(let e of this.doors){let r=e.e.open?-e.h-.05:0;e.y+=(r-e.y)*Math.min(1,n*7),e.m.position.y=e.y,e.m.visible=e.y>-e.h;let i=e.e.open?hx[e.e.mod]||`#efe6d2`:`#f0643c`;e.strip.material.color.set(i).multiplyScalar(e.e.open?1.8+.5*Math.sin(t*5):1.2),e.l&&(e.l.c.set(i),e.l.k=e.e.open?1.6:.7)}for(let t of this.molten)if(t){let r=e.slagState(t.userData.code),i=t.material.uniforms,a=+(r===`hot`);i.hot.value+=(a-i.hot.value)*Math.min(1,n*(a?9:2.5)),i.warn.value=+(r===`warn`)}for(let e of this.lights)e.code&&(e.k=.12+this.molten[e.code-5].material.uniforms.hot.value);for(let e of this.presses)e.h.position.y=.03+e.p.h*1.75,e.ring.material.uniforms.k.value=e.p.warn;for(let e of this.gates){let n=e.q.state||0;e.bars.visible=n>0;let r=n===2?1:Math.sin(t*50)>0?.25:.05;e.bars.children.forEach((e,t)=>{e.material.opacity=t<3?r:r*.5}),e.l&&(e.l.k=+(n===2))}for(let n of this.consoles){let r=n.c.cd<=0&&!e.cleared;n.r.material.color.set(r?`#40e0b0`:`#5a3a30`).multiplyScalar(r?1.6+.8*Math.sin(t*6):.6),n.r.rotation.z=.785+(r?t:0),n.l&&(n.l.k=r?1:.1)}for(let e of this.moving)e(t,r)}dispose(){let e=new Set(Object.values(q));this.group.traverse(t=>{t.isMesh&&(t.geometry!==_x&&t.geometry.dispose(),t.material&&!e.has(t.material)&&!t.material.userData.keep&&t.material.dispose(),t.isInstancedMesh&&t.dispose())}),this.group.removeFromParent()}},_x=new af(1,1,1),e5=e=>{let t=new U(e);return[t.r,t.g,t.b]},t5=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},n5=(e,t)=>{let n=(e[0]-t[0])/t[3],r=(e[1]-t[1])/t[4],i=(e[2]-t[2])/t[5],a=Math.hypot(n,r,i),o=Math.hypot(n/t[3],r/t[4],i/t[5]);return a<1e-6?-Math.min(t[3],t[4],t[5]):a*(a-1)/o},r5={};function i5({blobs:e,k:t=.05,c:n=[0,0,0],n:r=20,col:i,fur:a,seam:o,keep:s,grow:c=0}){let{v:l,idx:u}=function(e){if(r5[e])return r5[e];let t=new hm(1,e).attributes.position,n=new Map,r=[],i=[];for(let e=0;e<t.count;e++){let a=`${Math.round(t.getX(e)*1e4)},${Math.round(t.getY(e)*1e4)},${Math.round(t.getZ(e)*1e4)}`,o=n.get(a);o===void 0&&(o=r.length/3,r.push(t.getX(e),t.getY(e),t.getZ(e)),n.set(a,o)),i.push(o)}return r5[e]={v:r,idx:i}}(r),d=l.length/3,f=new Float32Array(d*3),p=new Float32Array(d*3),m=new Float32Array(d),h=n=>{let r=9;for(let i of e)r=r>8?n5(n,i):t5(r,n5(n,i),t);return r-c};for(let e=0;e<d;e++){let t=[l[e*3],l[e*3+1],l[e*3+2]],r=1.2,s;for(let e=0;e<34;e++){s=[n[0]+t[0]*r,n[1]+t[1]*r,n[2]+t[2]*r];let e=h(s);if(r-=e*.85,Math.abs(e)<1e-4)break}let c=a?a(s,t):1,u=o?o(s,t):9;if(u<.012){let e=1-u/.012;r-=.01*e,s=[n[0]+t[0]*r,n[1]+t[1]*r,n[2]+t[2]*r],c*=1-e*.85}f.set(s,e*3);let d=i(s,t);p.set(u<.005?d.map(e=>e*.55):d,e*3),m[e]=c}let g=u;if(s){g=[];for(let e=0;e<u.length;e+=3){let t=u[e],n=u[e+1],r=u[e+2],i=e=>[f[e*3],f[e*3+1],f[e*3+2]];s(i(t))&&s(i(n))&&s(i(r))&&g.push(t,n,r)}}let _=new ld;return _.setAttribute(`position`,new gu(f,3)),_.setAttribute(`aCol`,new gu(p,3)),_.setAttribute(`aFur`,new gu(m,1)),_.setIndex(g),_.computeVertexNormals(),_.computeBoundingSphere(),_.boundingSphere.radius+=.08,_}var a5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],o5=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},s5=(e,t,n,r,i,a=.12)=>1-o5(1-a,1+a,Math.hypot((e[0]-t)/r,(e[1]-n)/i)),c5={panda:{a:`#b4481c`,b:`#fff1dc`,d:`#38201a`,head:[[0,.02,0,.235,.2,.195],[-.13,-.05,.05,.11,.1,.11],[.13,-.05,.05,.11,.1,.11],[0,-.06,.13,.095,.072,.1]],ear:[.075,.085,.035,`round`],tail:`ring`,limb:`d`,belly:`d`,mark:(e,t,n)=>{if(e[2]>-.02){t=a5(t,n.b,Math.max(s5(e,-.135,-.045,.085,.075),s5(e,.135,-.045,.085,.075))),t=a5(t,n.b,Math.max(s5(e,-.085,.105,.038,.024),s5(e,.085,.105,.038,.024))),t=a5(t,n.b,s5(e,0,-.062,.098,.062));let r=Math.max(s5(e,-.098,-.03,.026,.085),s5(e,.098,-.03,.026,.085));t=a5(t,e5(`#7c2c12`),r*.85*(e[1]<.01))}return t}},otter:{a:`#7a5236`,b:`#e6cfa8`,d:`#543522`,head:[[0,.02,0,.215,.185,.19],[-.075,-.05,.12,.09,.072,.08],[.075,-.05,.12,.09,.072,.08]],ear:[.042,.045,.03,`round`],tail:`thick`,limb:`a`,belly:`b`,whisk:1,mark:(e,t,n)=>e[2]>-.05?a5(t,n.b,o5(0,-.05,e[1]-Math.abs(e[0])*.12)):t},fox:{a:`#8d8f99`,b:`#f7f3ee`,d:`#33343c`,head:[[0,.02,0,.215,.185,.18],[-.12,-.04,.03,.1,.085,.09],[.12,-.04,.03,.1,.085,.09],[0,-.06,.16,.062,.052,.12]],ear:[.075,.15,.03,`point`],tail:`brush`,limb:`d`,belly:`b`,mark:(e,t,n)=>e[2]>-.03?a5(t,n.b,o5(.015,-.02,e[1]-Math.abs(e[0])*.35+(e[2]>.16?.03:0))):t},badger:{a:`#74767a`,b:`#f6f2ea`,d:`#26262a`,head:[[0,.02,0,.225,.185,.19],[0,-.055,.15,.085,.068,.11]],ear:[.05,.05,.03,`round`],tail:`stub`,limb:`d`,belly:`d`,mark:(e,t,n)=>{let r=Math.abs(e[0]);return t=n.b,a5(t,n.d,o5(.04,.055,r)*(1-o5(.12,.137,r))*o5(-.1,-.07,e[1]+e[2]*.1))}},hedgehog:{a:`#6b4a34`,b:`#f0dcbb`,d:`#3b261a`,head:[[0,0,.02,.2,.175,.175],[0,-.04,.16,.055,.05,.1]],ear:[.045,.045,.03,`round`],tail:`none`,limb:`b`,belly:`b`,spines:1,mark:(e,t,n)=>a5(t,n.b,o5(-.01,.03,e[2]-Math.max(0,e[1])*.5))},mole:{a:`#3d3a44`,b:`#e9a593`,d:`#2a2730`,head:[[0,0,0,.205,.18,.185],[0,-.045,.15,.055,.05,.13]],ear:[0,0,0,`none`],tail:`stub`,limb:`b`,belly:`a`,glasses:1,tinyEye:1,mark:(e,t,n)=>a5(t,n.b,o5(.2,.235,e[2]))},owl:{a:`#8b6a48`,b:`#f4e6cc`,d:`#5a4029`,head:[[0,.02,0,.235,.2,.19],[-.09,0,.09,.12,.12,.09],[.09,0,.09,.12,.12,.09]],ear:[.045,.11,.03,`point`],tail:`stub`,limb:`a`,belly:`b`,owl:1,mark:(e,t,n)=>{if(e[2]<.02)return t;let r=Math.min(Math.hypot(e[0]-.09,e[1]),Math.hypot(e[0]+.09,e[1]));return a5(t,a5(n.b,e5(`#d8b98c`),.5+.5*Math.sin(r*190)),1-o5(.1,.115,r))}}},l5=new Map,u5={hivis:{name:`Hi-vis orange`,vest:`#e8571f`,stripe:`#f2f0d8`,hat:`#f2b21c`},mustard:{name:`Mustard shift`,vest:`#d59a22`,stripe:`#4a3018`,hat:`#7b3f1c`},welder:{name:`Welder blue`,vest:`#2c5aa0`,stripe:`#dfe7ef`,hat:`#e4e6ea`},raincoat:{name:`Raincoat`,vest:`#f3c81f`,stripe:`#e07a10`,hat:`#f3c81f`},snow:{name:`Snow day`,vest:`#e9eef4`,stripe:`#c43c3c`,hat:`#c43c3c`},ember:{name:`Ember`,vest:`#8f1f18`,stripe:`#ffb347`,hat:`#2a2526`},midnight:{name:`Midnight`,vest:`#232a4d`,stripe:`#9fb4ff`,hat:`#39427a`},gold:{name:`Golden bell`,vest:`#c7962c`,stripe:`#fff2c0`,hat:`#e8c25a`},brass:{name:`Brass tacks`,vest:`#7a5a2c`,stripe:`#e0b060`,hat:`#b98a3c`},ghost:{name:`Ghost shift`,vest:`#d9d9e2`,stripe:`#8f8fa8`,hat:`#f4f4fa`},badge:{name:`One credit`,vest:`#1f6f54`,stripe:`#ffd75e`,hat:`#1f6f54`},clock:{name:`Punch card`,vest:`#efe0b8`,stripe:`#c2452d`,hat:`#c2452d`},stripe:{name:`Overtime stripe`,vest:`#5a2a68`,stripe:`#ff9ec4`,hat:`#ff9ec4`},foreman:{name:`Foreman white`,vest:`#4a4d52`,stripe:`#ff7a30`,hat:`#fafafa`},crew:{name:`Whole crew`,vest:`#b8372f`,stripe:`#ffe08a`,hat:`#2f7f8c`}},d5=class{constructor(e,t={}){let n=c5[e],r=t.quality??1,i=r>1?20:r?13:9,a=r>1?13:r?8:5;this.sp=e,this.S=n;let o=this.z={a:e5(n.a),b:e5(n.b),d:e5(n.d)},s=t.len??.017,c=this.fm={base:h8(!1,{len:s}),shell:h8(!0,{len:s,layers:a,den:t.den||(r>1?165:110)})},l=(t,n,r=a)=>function(e,t,n,r){let i=l5.get(e);i||(i=t(),l5.set(e,i));let a=new ap,o=new W(i,n.base);if(o.castShadow=!0,o.receiveShadow=!0,a.add(o),r){let t=e+`s`+r,o=l5.get(t);if(!o){o=new t_,o.index=i.index;for(let e in i.attributes)o.setAttribute(e,i.attributes[e]);o.instanceCount=r,o.boundingSphere=i.boundingSphere,l5.set(t,o)}let s=new W(o,n.shell);s.receiveShadow=!0,a.add(s)}return a}((t=>e+t+i)(t),n,c,r),u=this.root=new ap,d=this.hips=new ap;u.add(d),d.position.y=.34;let f=o[n.limb],p=o[n.belly],m=[[0,.02,0,.185,.2,.16],[0,.16,0,.14,.13,.125],[0,-.04,.01,.195,.15,.17]];this.body=l(`body`,()=>i5({blobs:m,k:.08,c:[0,.04,0],n:i,col:e=>a5(o.a,p,s5(e,0,.02,.125,.19,.1)*o5(0,.05,e[2])),seam:e=>e[2]>.02?Math.abs(e[0]):Math.abs(e[0])+0})),d.add(this.body),this.neck=new ap,this.neck.position.set(0,.27,0),d.add(this.neck),this.head=new ap,this.head.position.set(0,.16,.01),this.neck.add(this.head),this.head.add(l(`head`,()=>i5({blobs:n.head,k:.07,c:[0,-.01,.03],n:Math.round(i*1.7),col:e=>n.mark(e,o.a,o),fur:e=>{let t=1;e[2]>.1&&(t*=.4+.6*o5(0,.06,Math.hypot(e[0],e[1]+.04)-.03));for(let r of[-1,1])t*=o5(.022,.05,Math.hypot(e[0]-r*(n.owl?.09:.083),e[1]-.02))*.8+.2;return t},seam:e=>e[2]>0&&e[1]>.06||e[2]<=0?Math.abs(e[0]):9})));let h=(e,t)=>{let r=.5,i=n.head;for(let n=0;n<40;n++){let n=9;for(let a of i)n=n>8?n5([e,t,r],a):t5(n,n5([e,t,r],a),.07);if(r-=n*.9,Math.abs(n)<1e-4)break}return r};this.eyes=[];let g=n.tinyEye?.016:n.owl?.045:.041,_=n.owl?.09:.083,v=n.owl?0:.018;for(let e of[-1,1]){let t=new W(new eh(g,20,14),g8);t.position.set(e*_,v,h(e*_,v)-g*.25),t.castShadow=!1,this.head.add(t),this.eyes.push(t);let r=new W(new eh(g*.26,8,6),new fu({color:`#fff8ee`}));if(r.position.set(g*.3-e*0,g*.42,g*.8),t.add(r),n.owl){let e=new W(new th(g*1.15,.009,8,24),new rh({color:`#e59a2b`,roughness:.7}));e.position.copy(t.position),e.position.z-=.004,this.head.add(e)}}let y=n.owl?-.045:-.035,b=h(0,y),x=new rh({color:e===`mole`?`#d9705f`:n.owl?`#e0a032`:`#241713`,roughness:.38}),S=new W(new eh(1,16,12),x);if(n.owl?S.scale.set(.022,.038,.03):S.scale.set(.03,.021,.02),S.position.set(0,y+(n.owl?0:.012),b+(n.owl?.008:0)),this.head.add(S),this.nose=S,!n.owl){let e=new rh({color:`#2a1712`,roughness:.9}),t=this.mouth=new ap;for(let n of[-1,1]){let r=new W(new th(.021,.0042,6,14,Math.PI*.8),e);r.position.set(n*.021,0,h(n*.02,-.066)+.006),r.rotation.z=Math.PI*1.1,t.add(r)}t.position.y=-.058,this.head.add(t)}if(n.whisk){let e=new rh({color:`#f5eee0`,roughness:.8});for(let t of[-1,1])for(let n=0;n<3;n++){let r=new W(new pm(.0022,.0016,.15,5),e);r.position.set(t*.15,-.05+n*.02-.02,.15),r.rotation.set(0,t*.35,t*(1.45+n*.14-.14)),this.head.add(r)}}if(this.ears=[],n.ear[3]!==`none`)for(let r of[-1,1]){let[a,s,c,u]=n.ear,d=new ap;d.position.set(r*(u===`point`?.125:.15),u===`point`?.135:.13,-.005),d.rotation.z=-r*(u===`point`?.25:.55);let f=e===`panda`?o.b:e===`fox`?o.d:a5(o.a,e5(`#f0a896`),.6);d.add(l(`ear`+r,()=>i5({blobs:u===`point`?[[0,s*.3,0,a*.85,s*.55,c],[0,s*.75,0,a*.4,s*.5,c*.7]]:[[0,s*.45,0,a,s*.85,c]],k:.05,c:[0,s*.4,0],n:Math.round(i*.6),col:t=>{let n=s5(t,0,s*.45,a*.62,s*.55)*o5(0,.008,t[2]);return a5(e===`fox`&&t[1]>s*.8?o.d:e===`panda`?a5(o.b,o.a,o5(0,-.01,t[2])):o.a,f,n)},fur:e=>e[2]>.005?.5:1}))),t.wear?.hat&&(d.position.set(r*.212,.065,-.03),d.rotation.z=-r*1.15),d.userData.rz=d.rotation.z,this.head.add(d),this.ears.push(d)}this.arms=[],this.legs=[];for(let t of[-1,1]){let r=new ap;r.position.set(t*.155,.17,.01),r.add(l(`arm`,()=>i5({blobs:n.owl?[[0,-.1,0,.05,.16,.1]]:[[0,-.07,0,.058,.11,.06],[0,-.18,.012,.066,.07,.07]],k:.06,c:[0,-.1,0],n:Math.round(i*.8),col:t=>a5(n.owl?o.a:e===`panda`?a5(o.a,f,o5(-.02,-.06,t[1])):o.a,f,n.owl?0:o5(-.1,-.125,t[1])),fur:e=>e[1]<-.2?.5:1,seam:e=>Math.abs(e[1]+.115)}))),r.rotation.z=t*.35,d.add(r),this.arms.push(r);let a=new ap;a.position.set(t*.095,-.09,.01),a.add(l(`leg`,()=>i5({blobs:[[0,-.06,0,.078,.11,.078],[0,-.195,.045,.08,.052,.11]],k:.06,c:[0,-.12,.015],n:Math.round(i*.8),col:e=>a5(e[1]<-.215?a5(f,e5(`#d9b8a0`),.8):f,f,0),fur:e=>e[1]<-.225?.12:1,seam:e=>Math.abs(e[1]+.135)}))),d.add(a),this.legs.push(a)}if(this.tail=[],n.tail===`ring`||n.tail===`brush`||n.tail===`thick`){let e=d,t=n.tail===`thick`?.1:.13;for(let r=0;r<4;r++){let a=new ap;a.position.set(0,r?0:-.05,r?-t*.82:-.13);let s=r/3,c=n.tail===`thick`?.075*(1-s*.5):n.tail===`brush`?.062+Math.sin(s*2.6)*.05:.078+Math.sin(s*2.4)*.028;a.add(l(`tail`+r,()=>i5({blobs:[[0,0,-t*.4,c,c,t*.85]],c:[0,0,-t*.4],n:Math.round(i*.7),col:e=>n.tail===`ring`?a5(o.a,r===3?o.d:e5(`#e8b98a`),o5(0,.16,Math.sin((e[2]-r*t*.82)*62))):n.tail===`brush`&&(r>2||r>1&&e[2]<-t*.6)?o.b:o.a}))),e.add(a),this.tail.push(a),e=a}}else if(n.tail===`stub`){let e=new ap;e.position.set(0,-.05,-.16),e.add(l(`stub`,()=>i5({blobs:[[0,0,-.03,.05,.05,.07]],n:9,col:()=>o.a}))),d.add(e),this.tail.push(e)}if(n.spines){new rx,o.d;let e=(e,t)=>e+(t-e)*Math.random();for(let[t,n,r,i,a,o,s,c]of[[0,.05,-.01,.2,.22,.17,330,0],[0,0,0,.205,.18,.18,230,1]]){let l=new rx;for(let u=0;u<s;u++){let s;do s=new B(e(-1,1),e(-1,1),e(-1,1));while(s.length()>1||s.length()<.2);if(s.normalize(),s.z>(c?-.05+s.y*.45:-.1)){u--;continue}let d=e(.07,.11),f=[t+s.x*i*.93,n+s.y*a*.93,r+s.z*o*.93],p=s.clone().add(new B(0,.1,-.35)).normalize();l.push(f[0],f[1],f[2],...new lc().setFromQuaternion(new ea().setFromUnitVectors(new B(0,1,0),p)).toArray().slice(0,3)),l.lathe(0,0,0,[[.011,0],[.009,d*.6],[0,d]],5,J.cloth,u%3?`#4a3122`:`#c9a57a`),l.pop()}let u=new W(l.build(),q.prop);u.castShadow=!0,(c?this.head:d).add(u)}}this.outfit(t),this.anim={t:Math.random()*9,walk:0,lag:0,lagV:0,sq:0,sqV:0,talk:0,blink:2,face:0,tw:0,lean:0},u.traverse(e=>{e.frustumCulled=!1})}outfit(e){for(let e of this.worn||[])e.parent.remove(e),e.geometry?.dispose();this.worn=[];let t=(e,t)=>{let n=new W(t.build(),q.prop);return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,e.add(n),this.worn.push(n),n},n=e.wear||{};if(n.vest){let e=e5(n.vest),t=e5(n.stripe||`#eee`),r=i5({blobs:[[0,.02,0,.185,.2,.16],[0,.16,0,.14,.13,.125],[0,-.04,.01,.195,.15,.17]],k:.08,c:[0,.04,0],n:30,grow:.024,col:n=>Math.abs(n[1]+.02)<.017||Math.abs(Math.abs(n[0])-.075)<.016&&n[1]>-.02?t:Math.abs(n[0])<.012&&n[2]>0?e.map(e=>e*.4):e,keep:e=>e[1]>-.1&&e[1]<.245&&!(Math.hypot(e[1]-.15,e[2])<.062&&Math.abs(e[0])>.1),fur:()=>0}),i=r.attributes.position.count,a=new Float32Array(i*2),o=new Float32Array(i).fill(J.cloth);for(let e=0;e<i;e++)a[e*2]=Math.atan2(r.attributes.position.getX(e),r.attributes.position.getZ(e))*.3,a[e*2+1]=r.attributes.position.getY(e)*1.6;r.setAttribute(`uv`,new gu(a,2)),r.setAttribute(`aLayer`,new gu(o,1)),r.setAttribute(`aTint`,r.attributes.aCol);let s=new W(r,(f5||(f5=q.prop.clone(),f5.onBeforeCompile=q.prop.onBeforeCompile,f5.customProgramCacheKey=q.prop.customProgramCacheKey,f5.side=2),f5));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.hips.add(s),this.worn.push(s)}if(n.hat){let e=new rx;e.lathe(0,0,0,[[.24,0],[.262,.004],[.262,.014],[.222,.022],[.218,.06],[.2,.1],[.165,.14],[.11,.165],[.05,.174],[0,.176]],28,J.paint,n.hat,{smooth:!0}),e.push(0,.02,.2),e.lathe(0,-.01,0,[[.1,0],[.1,.01],[0,.014]],18,J.paint,n.hat),e.pop();for(let t of[-.055,0,.055])for(let r=0;r<9;r++){let i=-1.15+r*.29;e.push(t,Math.cos(i)*.172,Math.sin(i)*.205,i,0,0).box(0,-.006,0,.016,.014,.066,J.paint,n.hat,.005).pop()}e.push(0,.085,.19,-.35),e.cyl(0,0,0,.03,.03,J.steel,`#ffffff`,14,{rx:1.5708}),e.pop();let r=t(this.head,e);r.position.set(0,.125,-.005),r.rotation.x=-.1,this.hat=r;let i=new W(new fm(.022,16),new fu({color:new U(3,2.6,1.8)}));i.position.set(0,.085,.224),r.add(i)}if(n.scarf){let e=new rx;e.ring(0,.262,0,.128,.036,J.cloth,n.scarf,1.05,.98).ring(0,.225,.005,.135,.032,J.cloth,n.scarf2||n.scarf,1.08,1),e.push(.07,.16,.165,-.12,.1,.12).box(0,-.1,0,.075,.17,.03,J.cloth,n.scarf,.012).box(0,-.13,0,.075,.032,.03,J.cloth,n.scarf2||n.scarf,.012).pop(),t(this.hips,e)}if(n.goggles||this.S.glasses){let e=new rx;for(let t of[-1,1])e.push(t*.075,n.goggles?.1:.02,n.goggles?.165:.178,1.5708-(n.goggles?.45:0)).lathe(0,0,0,[[.05,0],[.055,.01],[.055,.026],[.04,.026],[.04,.01]],20,J.steel,`#d8a24a`).pop();e.rod([-.03,n.goggles?.1:.02,.19],[.03,n.goggles?.1:.02,.19],.006,J.steel,`#d8a24a`),t(this.head,e)}if(n.headset){let e=new rx;for(let t of[-1,1])e.push(t*.222,.02,0,0,0,t*1.5708).cyl(0,-.01,0,.055,.04,J.paint,`#3b4046`).pop();for(let t=0;t<12;t++){let n=t/11*3.1416;e.push(Math.cos(n)*.235,.03+Math.sin(n)*.205,0,0,0,n).box(0,-.02,0,.014,.062,.03,J.steel,`#cccccc`,.004).pop()}e.rod([.22,0,.03],[.1,-.08,.2],.006,J.steel),e.sphere(.1,-.08,.2,.016,J.cloth,`#222222`,10),t(this.head,e)}if(n.bow){let e=new rx;for(let t of[-1,1])e.push(t*.045,0,0,0,0,t*.2).box(0,-.03,0,.07,.06,.03,J.cloth,n.bow,.02).pop();e.box(0,-.018,.005,.03,.036,.036,J.cloth,n.bow,.01),t(this.hips,e).position.set(0,.235,.155)}if(n.tool){let e=t(this.arms[1],p5(n.tool));e.position.set(0,-.2,.06),e.rotation.x=1.5708,this.toolMesh=e}}setTool(e){this.curTool!==e&&this.toolMesh&&(this.curTool=e,this.toolMesh.geometry.dispose(),this.toolMesh.geometry=p5(e).build())}update(e,t={}){let n=this.anim;n.t+=e;let r=Math.min(1,e/.1),i=t.speed||0;n.move=(n.move||0)+(+(i>.2)-(n.move||0))*r,n.walk+=i*e/.62*Math.PI;let a=n.walk,o=n.move,s=-i*.05-(t.turn||0)*.02;n.lagV+=(s-n.lag)*90*e-n.lagV*9*e,n.lag+=n.lagV*e,n.sqV+=-n.sq*260*e-n.sqV*16*e,n.sq+=n.sqV*e;let c=Math.sin(n.t*2.1)*.012,l=n.down=(n.down||0)+(+!!t.down-(n.down||0))*Math.min(1,e/.14),u=Math.abs(Math.sin(a))*.045*o;if(this.hips.position.y=.34+u+c*.4-l*.2+(t.cheer?Math.abs(Math.sin(n.t*6))*.1:0),this.hips.scale.set(1-n.sq*.5,1+n.sq+c,1-n.sq*.5),this.hips.rotation.set((o*.13+(t.aimed?.04:0))*(1-l)-l*1.45,Math.sin(a)*.09*o,Math.cos(a)*.06*o),t.dodge>0){let e=1-t.dodge;this.hips.rotation.x=e*6.283,this.hips.position.y=.36+Math.sin(e*3.14)*.22}this.legs.forEach((e,n)=>{let r=a+(n?Math.PI:0),i=Math.cos(r),s=Math.max(0,Math.sin(r));e.rotation.x=-i*.62*o-this.hips.rotation.x*(t.dodge>0||l>.1?0:1)+(t.dodge>0?-1.1:0),e.position.y=-.09+s*.06*o-u*.5});let d=t.talk?Math.abs(Math.sin(n.t*11)*Math.sin(n.t*4.7)):0;n.talk+=(d-n.talk)*Math.min(1,e*20);let f=Math.cos(a)*.75*o;this.arms[0].rotation.set(t.cheer?-2.7:f+(t.talk?-Math.max(0,Math.sin(n.t*2.3))*.8:0)+(t.aimed?-1.05:0),0,-.32-(t.cheer?.2:0)),this.arms[1].rotation.set(t.cheer?-2.7:t.aimed||t.hold?-1.5-n.lagV*0+(t.kick||0)*-.22:-f,t.aimed?-.12:0,t.aimed?.02:.32),this.neck.rotation.set(-this.hips.rotation.x*(t.dodge>0||l>.1?0:.8)-n.talk*.1+(t.lookY||0),(t.look||0)+Math.sin(n.t*.7)*.06*(1-o),Math.sin(n.t*.9)*.04+n.talk*.05),this.head.position.y=.16-n.sq*.06,this.ears.forEach((e,r)=>{e.rotation.x=n.lag*1.4+(t.down?.5:0),e.rotation.z=e.userData.rz+Math.sin(n.t*3+r)*.02+(Math.sin(n.t*.61+r*2)>.985?.22:0)+n.lagV*.02}),this.tail.forEach((e,t)=>{e.rotation.x=(t?.22:.25)-n.lag*.5+Math.sin(n.t*2+t*.7)*.05,e.rotation.y=Math.sin(n.t*1.9-t*.7+a*.5)*(.14+o*.12)}),n.blink-=e,n.blink<0&&(n.blink=1.8+Math.random()*3);let p=n.blink<.11||t.down?.12:1;for(let e of this.eyes)e.scale.y=p;this.mouth&&(this.mouth.scale.y=1+n.talk*1.3),this.fm.base.userData.u.uFlash.value=this.fm.shell.userData.u.uFlash.value=t.flash||0}squash(e){this.anim.sqV+=e}},f5;function p5(e){let t=new rx;if(t.push(0,0,0,-1.5708),e===`fan`){t.box(0,-.04,.06,.1,.09,.2,J.paint,`#2f8f86`,.015);for(let e of[-.05,0,.05])t.push(e,.005,.15,1.5708,0,-e*4).cyl(0,0,0,.021,.15,J.steel,`#dddddd`,12).pop();t.box(0,.05,.05,.05,.03,.1,J.steel,`#d8a24a`)}else e===`slug`?(t.box(0,-.045,.05,.085,.1,.2,J.paint,`#8f2f22`,.015),t.push(0,.005,.13,1.5708).lathe(0,0,0,[[0,0],[.045,0],[.045,.16],[.056,.17],[.056,.22],[.03,.22],[.03,.1]],16,J.steel,`#bbbbbb`).pop(),t.push(0,.07,.05,1.5708).cyl(0,-.05,0,.028,.14,J.steel,`#d8a24a`,12).pop()):e===`seeker`?(t.box(0,-.04,.06,.06,.085,.2,J.paint,`#5b4a9c`,.015),t.push(0,.055,.07,0,0,1.5708).lathe(0,-.04,0,[[0,0],[.05,0],[.05,.012],[.03,.016],[.03,.064],[.05,.068],[.05,.08],[0,.08]],16,J.steel,`#d8a24a`).pop(),t.push(0,0,.15,1.5708).lathe(0,0,0,[[0,0],[.018,0],[.018,.1],[.032,.13],[.02,.16],[0,.16]],14,J.steel,`#cfd6ff`).pop()):(t.box(0,-.04,.06,.07,.09,.22,J.paint,`#d9581f`,.015),t.push(0,.005,.16,1.5708).lathe(0,0,0,[[0,0],[.03,0],[.03,.05],[.02,.06],[.02,.15],[.028,.155],[.028,.18],[0,.18]],14,J.steel,`#dddddd`).pop(),t.push(0,.055,.06,1.5708).cyl(0,-.07,0,.024,.15,J.steel,`#aab4bc`,12).pop());return t.box(0,-.13,0,.04,.1,.05,J.belt,`#ffffff`,.01),t.pop(),t}var m5={mina:{sp:`panda`,wear:{vest:`#e8571f`,stripe:`#f2f0d8`,hat:`#f2b21c`}},otto:{sp:`otter`,wear:{headset:1,scarf:`#2f6f8c`,scarf2:`#e8dcc0`}},vesper:{sp:`fox`,wear:{scarf:`#a8283a`,scarf2:`#7c1c2c`,goggles:1}},barnaby:{sp:`badger`,wear:{vest:`#3f5f3a`,stripe:`#e0c060`,hat:`#f4f1e8`}},prickle:{sp:`hedgehog`,wear:{bow:`#c23b52`}},delver:{sp:`mole`,wear:{vest:`#7a4a24`,stripe:`#caa15c`}},hoot:{sp:`owl`,wear:{bow:`#33508f`,scarf:`#5b3f7a`,scarf2:`#8d6bb0`}}},h5=new Map,g5={calm:new U(1.7,.95,.26),mad:new U(4,.42,.1),ally:new U(.12,2.2,1.3),stun:new U(.25,.3,.4)},X=J.steel,Z=J.paint,_5=J.rust,e7=`#c4924a`,t7=`#4a484a`,n7=(e,t)=>{let n=h5.get(e);if(!n){let r=new rx;t(r),n=r.build(),h5.set(e,n)}let r=new W(n,q.prop);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r},r7=class{constructor(){this.root=new ap,this.body=new ap,this.root.add(this.body),this.eyeMat=new fu({color:g5.calm.clone()}),this.legs=[],this.arms=[],this.parts={},this.meshes=[],this.t=Math.random()*9}add(e,t,n,r=0,i=0,a=0){let o=n7(t,n);return o.position.set(r,i,a),e.add(o),this.meshes.push(o),o}eye(e,t,n,r,i,a={}){let o=new W(a.w?new af(a.w,a.h,.02):new fm(i,20),this.eyeMat);return o.position.set(t,n,r),a.rx&&(o.rotation.x=a.rx),e.add(o),o}grp(e,t,n,r){let i=new ap;return i.position.set(t,n,r),e.add(i),i}leg2(e,t,n,r,i=.17){for(let a of[-1,1]){let o=this.grp(this.root,a*i,n,0);this.add(o,e+`leg`,e=>{e.box(0,-n*.95,0,t*.7,n*.9,t*.7,X,`#999999`,.015).box(0,-n,.05,t*1.25,.09,t*1.9,Z,r,.02).cyl(0,-n*.55,0,t*.5,.05,X,e7,12)}),this.legs.push(o)}}},i7=(e,t,n,r,i,a=.05,o=`#8c8a86`)=>e.push(t,n,r,1.5708).lathe(0,0,0,[[i*.82,0],[i*1.15,0],[i*1.15,a],[i*.92,a+.012],[i*.82,a*.3]],20,X,o).pop(),a7={stevedore(e){e.leg2(`st`,.14,.34,`#d08a1e`);let t=e.grp(e.body,0,.34,0);e.torso=t,e.add(t,`stb`,e=>{e.box(0,0,0,.56,.46,.42,Z,`#d89a26`,.035).box(0,.04,.215,.4,.1,.03,J.hazard,`#ffffff`,.008).box(0,-.05,0,.46,.07,.36,X,t7).box(0,.46,-.02,.48,.05,.36,X,`#77736c`,.015).cyl(-.17,.5,-.1,.035,.16,_5,`#ffffff`,10).box(0,.1,-.27,.34,.3,.12,_5,`#dddddd`,.02).bolts(0,.42,.215,.46,0,6),e.box(0,.2,.2,.42,.18,.05,X,`#3a3a3c`,.012)}),e.eye(t,0,.29,.232,0,{w:.3,h:.055});for(let n of[-1,1]){let r=e.grp(t,n*.34,.34,0);e.add(r,`sta`+n,e=>{e.sphere(0,0,0,.085,X,`#888888`,12).box(0,-.26,.02,.09,.26,.1,Z,`#d89a26`,.02).box(0,-.3,.14,.12,.06,.3,X,`#aaaaaa`,.01).box(0,-.3,.27,.05,.05,.22,X,`#dddddd`,.008)}),e.arms.push(r)}},skip(e){let t=e.spring=e.grp(e.root,0,0,0);e.add(t,`sksp`,e=>{for(let t=0;t<44;t++){let n=t*.62,r=.05+t*.0072;e.push(Math.cos(n)*.12,r,Math.sin(n)*.12,0,-n,.1).box(0,0,0,.03,.024,.085,X,`#c8c4ba`,.005).pop()}e.cyl(0,0,0,.17,.05,J.belt,`#ffffff`,16)});let n=e.torso=e.grp(e.body,0,.38,0);e.add(n,`skb`,e=>{e.lathe(0,0,0,[[0,0],[.2,0],[.225,.03],[.29,.32],[.315,.33],[.315,.37],[.28,.37],[.26,.3],[0,.27]],22,Z,`#3f7f86`).box(0,.3,0,.02,.2,.02,X),e.push(0,.37,-.05,.5).lathe(0,0,0,[[0,.05],[.2,.035],[.31,0],[.31,-.02],[0,-.01]],22,Z,`#356c72`,{smooth:!0}).pop(),i7(e,-.09,.17,.23,.065),i7(e,.09,.17,.23,.065);for(let t of[-1,1])e.push(t*.3,.2,0,0,0,t*1.5708).cyl(0,-.03,0,.05,.06,X,e7,12).pop()}),e.eye(n,-.09,.17,.262,.055),e.eye(n,.09,.17,.262,.055)},riveter(e){e.leg2(`rv`,.1,.42,`#8a3626`,.13);let t=e.torso=e.grp(e.body,0,.42,0);e.add(t,`rvb`,e=>{e.lathe(0,0,0,[[0,0],[.17,0],[.2,.04],[.2,.36],[.15,.44],[0,.44]],20,Z,`#a8412c`).lathe(0,.1,0,[[.205,0],[.215,.01],[.215,.05],[.205,.06]],20,X,e7).push(-.23,.05,-.08).lathe(0,0,0,[[0,0],[.07,0],[.08,.03],[.08,.32],[.05,.37],[0,.38]],14,Z,`#dedad0`,{smooth:!0}).pop().rod([-.2,.38,-.06],[-.08,.46,0],.018,_5)});let n=e.head=e.grp(t,0,.47,0);e.add(n,`rvh`,e=>{e.cyl(0,-.02,0,.11,.19,X,`#99948a`,16),i7(e,0,.1,.09,.05,.06),i7(e,-.075,.05,.08,.034,.05),i7(e,.075,.05,.08,.034,.05),e.box(0,.17,0,.03,.12,.03,_5)}),e.eye(n,0,.1,.135,.042),e.eye(n,-.075,.05,.118,.028),e.eye(n,.075,.05,.118,.028);let r=e.grp(t,.23,.3,0);e.add(r,`rva`,e=>{e.sphere(0,0,0,.08,X,`#888888`,12).push(0,0,0,1.5708).lathe(0,0,0,[[0,0],[.06,0],[.06,.2],[.035,.24],[.035,.5],[.055,.5],[.055,.58],[.025,.58],[.025,.5]],14,X,`#b0aba0`).pop().push(0,.06,.1).cyl(0,0,0,.07,.06,Z,`#a8412c`,14).pop()}),e.arms.push(r),e.gun=r},bulwark(e){e.leg2(`bw`,.17,.3,`#4d5a4a`,.2);let t=e.torso=e.grp(e.body,0,.3,0);e.add(t,`bwb`,e=>{e.box(0,0,-.06,.66,.5,.4,Z,`#5f7059`,.04).box(0,.5,-.06,.4,.14,.28,Z,`#5f7059`,.03).box(0,.05,-.3,.5,.34,.1,_5,`#cccccc`,.02).cyl(-.2,.4,-.28,.045,.34,_5,`#ffffff`,10).cyl(.2,.4,-.28,.045,.34,_5,`#ffffff`,10)}),e.eye(t,-.09,.6,.095,0,{w:.1,h:.05}),e.eye(t,.09,.6,.095,0,{w:.1,h:.05});let n=e.shield=e.grp(t,0,.02,.36);e.add(n,`bws`,e=>{e.box(0,-.24,0,.96,.82,.07,_5,`#d5cfc6`,.03).box(0,-.17,.04,.8,.68,.05,X,`#7d7a75`,.02).box(0,-.02,.07,.5,.34,.05,_5,`#ffffff`,.03);for(let t=-2;t<=2;t++)e.box(t*.085,.02,.11,.035,.26,.02,X,`#2b2928`,.006);e.bolts(0,.53,.045,.84,0,8,`z`,`#e8e0d0`,.032).bolts(0,-.19,.045,.84,0,8,`z`,`#e8e0d0`,.032),e.box(0,.27,.1,.2,.04,.06,X,e7,.012)})},welder(e){e.leg2(`wd`,.1,.36,`#3a5f86`,.13);let t=e.torso=e.grp(e.body,0,.36,0);e.add(t,`wdb`,e=>{e.box(0,0,0,.36,.38,.3,Z,`#3f6a96`,.05).box(0,.02,.155,.24,.26,.02,J.belt,`#c08a5a`,.01);for(let t of[-1,1])e.lathe(t*.1,.02,-.22,[[0,0],[.085,0],[.09,.03],[.09,.38],[.05,.45],[.02,.47],[.02,.52],[0,.52]],14,Z,t>0?`#c9b23c`:`#7e2f2a`,{smooth:!0});e.rod([.1,.5,-.2],[.3,.3,.1],.012,J.belt).rod([-.1,.5,-.2],[-.3,.3,.1],.012,J.belt)});let n=e.head=e.grp(t,0,.42,.02);e.add(n,`wdh`,e=>{e.sphere(0,.1,-.02,.16,Z,`#55524e`,18).push(0,.09,.1,-.12).box(0,-.17,0,.27,.31,.08,Z,`#2f3134`,.045).box(0,-.02,.04,.19,.1,.025,X,e7,.01).pop()}),e.eye(n,0,.13,.172,0,{w:.15,h:.045,rx:-.12});for(let n of[-1,1]){let r=e.grp(t,n*.24,.3,0);e.add(r,`wda`,e=>{e.sphere(0,0,0,.07,X,`#888888`,12).push(0,0,0,1.2).lathe(0,0,0,[[0,0],[.045,0],[.045,.24],[.025,.27],[.02,.4],[.03,.41],[.012,.44]],12,X,e7).pop()}),e.arms.push(r)}},slagger(e){e.leg2(`sg`,.18,.26,`#55504c`,.2);let t=e.torso=e.grp(e.body,0,.26,0);e.add(t,`sgb`,e=>{e.lathe(0,0,0,[[0,0],[.24,0],[.36,.12],[.4,.28],[.36,.44],[.3,.5],[.33,.52],[.33,.57],[.25,.57],[.24,.46],[0,.44]],24,J.slag,`#ffffff`,{smooth:!0}).lathe(0,.24,0,[[.4,0],[.425,.01],[.425,.07],[.4,.08]],24,_5);for(let t of[-1,1])e.push(t*.42,.3,0,0,0,t*1.5708).cyl(0,-.03,0,.09,.08,X,`#999999`,14).pop();e.push(0,.5,.26,.7).box(0,0,0,.18,.05,.24,J.slag,`#ffffff`,.015).pop(),i7(e,-.11,.3,.34,.06),i7(e,.11,.3,.34,.06)}),e.eye(t,-.11,.3,.375,.05),e.eye(t,.11,.3,.375,.05);let n=new W(new fm(.24,24),new fu({color:new U(3.4,1,.18)}));n.rotation.x=-1.5708,n.position.y=.5,t.add(n)},bellows(e){let t=e.torso=e.grp(e.body,0,.35,0),n=e.pleat=e.grp(t,0,0,0);e.add(n,`blp`,e=>{let t=[[.12,0]];for(let e=0;e<6;e++)t.push([.36-Math.abs(e-2.5)*.035,.04+e*.08],[.27-Math.abs(e-2.5)*.03,.08+e*.08]);t.push([.1,.54]),e.lathe(0,0,0,t,26,J.cloth,`#7f3b34`)}),e.add(t,`blb`,e=>{e.cyl(0,-.05,0,.17,.07,X,e7,18).cyl(0,.52,0,.15,.07,X,e7,18).lathe(0,.58,0,[[.05,0],[.05,.06],[.09,.1],[.07,.1],[0,.06]],14,X,e7);for(let t=0;t<8;t++){let n=t*.785;e.push(Math.cos(n)*.15,-.02,Math.sin(n)*.15,0,-n,-1.9).lathe(0,0,0,[[.025,0],[.025,.1],[.045,.14],[.03,.14],[0,.1]],10,X,`#c9a25c`).pop()}e.box(0,.16,.33,.26,.14,.05,X,`#6d5a3a`,.02),i7(e,-.065,.23,.35,.05),i7(e,.065,.23,.35,.05)}),e.eye(t,-.065,.23,.378,.042),e.eye(t,.065,.23,.378,.042),e.float=!0},switchman(e){e.add(e.root,`swf`,e=>{e.cyl(0,0,0,.42,.08,X,`#6b6966`,24).cyl(0,.08,0,.3,.1,Z,`#46505c`,20).cyl(0,.18,0,.13,.34,X,`#8d8a85`,16).bolts(0,.1,.36,.4,0,4)});let t=e.torso=e.grp(e.body,0,.56,0);e.add(t,`swb`,e=>{e.box(0,0,-.03,.42,.34,.42,Z,`#56606c`,.04).box(0,.34,-.05,.3,.05,.3,J.hazard,`#ffffff`,.01).push(0,.17,.16,1.5708).lathe(0,0,0,[[0,0],[.13,0],[.13,.12],[.1,.16],[.1,.3],[.125,.31],[.125,.36],[.08,.36],[.07,.2]],22,X,`#8a8782`).pop();for(let t of[-1,1])e.box(t*.27,.06,0,.08,.16,.26,_5,`#cccccc`,.015).push(t*.3,.3,-.1,0,0,-t*.6).box(0,0,0,.05,.36,.03,Z,`#c8452f`,.008).pop()}),e.eye(t,0,.17,.46,.075),e.fixed=!0},courier(e){let t=e.wheel=e.grp(e.root,0,.19,0);e.add(t,`crw`,e=>e.push(0,0,0,0,0,1.5708).lathe(0,-.06,0,[[.1,0],[.17,0],[.19,.03],[.19,.09],[.17,.12],[.1,.12]],22,J.belt,`#ffffff`).cyl(0,-.05,0,.11,.1,X,e7,16).pop());let n=e.torso=e.grp(e.body,0,.3,0);e.add(n,`crb`,e=>{e.box(0,-.12,0,.05,.2,.08,X,`#888888`).box(-.1,-.14,0,.03,.22,.08,X).box(.1,-.14,0,.03,.22,.08,X).lathe(0,.06,0,[[0,0],[.13,0],[.17,.06],[.17,.24],[.12,.31],[0,.32]],20,Z,`#c33f6a`,{smooth:!0}).box(-.2,.08,-.06,.1,.22,.24,J.cloth,`#8a6236`,.03).box(-.2,.24,-.06,.115,.08,.255,J.cloth,`#6d4a26`,.02).rod([.08,.34,-.08],[.13,.74,-.12],.009,X),e.box(.2,.6,-.12,.16,.12,.012,J.cloth,`#f0b429`,.004),e.box(0,.17,.15,.24,.12,.06,X,`#3a3638`,.025)}),e.eye(n,0,.23,.186,0,{w:.17,h:.05})},fitter(e){for(let t=0;t<4;t++){let n=t*1.571+.785,r=e.grp(e.root,0,.4,0);r.rotation.y=n,e.add(r,`ftl`,e=>{e.rod([.1,0,0],[.34,.12,0],.025,Z,`#d6d2c4`).sphere(.34,.12,0,.04,X,e7,10).rod([.34,.12,0],[.4,-.38,0],.02,X).cyl(.4,-.4,0,.045,.03,J.belt,`#ffffff`,10)}),e.legs.push(r)}e.spider=!0;let t=e.torso=e.grp(e.body,0,.34,0);e.add(t,`ftb`,e=>{e.sphere(0,.1,0,.19,Z,`#e3dfd2`,22,.8).lathe(0,.1,0,[[.19,-.02],[.205,-.015],[.205,.02],[.19,.025]],22,X,e7).box(0,.24,-.05,.14,.07,.14,Z,`#2d8a72`,.02).box(0,.31,-.05,.05,.012,.11,Z,`#ffffff`).box(0,.305,-.05,.11,.014,.05,Z,`#ffffff`),i7(e,0,.12,.155,.07)}),e.eye(t,0,.12,.195,.06);let n=e.grp(t,0,.3,.02);e.add(n,`fta`,e=>e.rod([0,0,0],[0,.2,.1],.02,X).sphere(0,.2,.1,.032,X,e7,10).rod([0,.2,.1],[0,.12,.34],.016,X).box(0,.06,.33,.08,.05,.05,X,`#dddddd`,.008)),e.arms.push(n),e.torch=n}},o7={b_tare(e){for(let[t,n]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let r=e.grp(e.root,t*1.15,1.5,n*.9);e.add(r,`trl`+t+n,e=>{e.sphere(0,0,0,.24,X,`#8a857c`,14).rod([0,0,0],[t*.45,-.5,n*.2],.14,Z,`#d89a26`,12).sphere(t*.45,-.5,n*.2,.18,X,e7,14).rod([t*.45,-.5,n*.2],[t*.5,-1.32,n*.25],.11,X,`#9a958b`,12).cyl(t*.5,-1.5,n*.25,.36,.2,J.tread,`#ffffff`,18),e.push(t*.28,-.3,n*.1).cyl(0,0,0,.07,.3,X,`#e8e4da`,10).pop()}),e.legs.push(r)}e.quad=!0;let t=e.torso=e.grp(e.body,0,1.35,0);e.add(t,`trb`,e=>{e.box(0,0,0,2.2,.55,1.7,Z,`#d89a26`,.08).box(0,-.16,0,1.8,.16,1.3,X,t7,.03).box(0,.08,.86,2,.3,.06,J.hazard,`#ffffff`,.012).box(0,.55,-.35,1.1,.75,.9,Z,`#c98a1c`,.05).box(0,1.3,-.35,1.25,.08,1.05,X,`#77736c`,.02),e.push(0,.98,.16,1.5708).lathe(0,0,0,[[0,0],[.62,0],[.66,.04],[.66,.16],[.56,.18],[.56,.1],[0,.1]],36,X,`#b9a27a`).lathe(0,.101,0,[[.55,0],[0,0]],36,Z,`#efe6d2`).pop(),e.bolts(0,.47,.9,2,0,12,`z`,`#e8e0d0`,.04);for(let t of[-1,1])e.cyl(t*.9,.5,-.5,.12,.7,_5,`#ffffff`,14).box(t*.95,.5,.3,.3,.3,.5,_5,`#cccccc`,.03);for(let t=0;t<11;t++){let n=-.9+t*.18+1.5708;e.push(Math.cos(n)*.45,.98+Math.sin(n)*.45,.275,0,0,n-1.5708).box(0,-.04,0,.018,.08,.012,X,`#2b2928`,.002).pop()}});let n=e.dial=e.grp(t,0,.98,.29);e.add(n,`trd`,e=>e.box(0,-.06,0,.045,.5,.02,Z,`#d23a20`,.006).cyl(0,0,-.01,.07,.05,X,e7,14,{rx:1.5708})),e.eye(t,-.2,.8,.285,.075),e.eye(t,.2,.8,.285,.075);for(let n of[-1,1]){let r=e.grp(t,n*1.25,.35,.3);e.add(r,`tra`+n,e=>{e.sphere(0,0,0,.26,X,`#8a857c`,14).rod([0,0,0],[n*.35,.5,.5],.15,Z,`#d89a26`,12).sphere(n*.35,.5,.5,.18,X,e7,12).rod([n*.35,.5,.5],[n*.1,.1,1.35],.11,X,`#9a958b`,12);for(let t of[-1,1])e.push(n*.1+t*.14,.05,1.45,.5,0,t*.35).box(0,-.55,0,.12,.6,.16,_5,`#ffffff`,.03).pop();e.cyl(n*.1,.02,1.4,.2,.18,X,`#777777`,16)}),e.arms.push(r)}e.seat=[0,1.38,-.35]},press(e){let t=e.torso=e.grp(e.body,0,0,0);e.add(t,`dpb`,e=>{e.box(0,0,0,2.2,.3,2.2,X,`#8d8983`,.05).box(0,.3,0,1.9,.5,1.9,Z,`#8a3626`,.08).box(0,.42,.96,1.6,.24,.05,J.hazard,`#ffffff`,.01).box(0,.8,0,1.3,.7,1.3,Z,`#a8412c`,.06).cyl(0,1.5,0,.42,.7,X,`#d8d4ca`,24).cyl(0,2.2,0,.55,.25,_5,`#ffffff`,24);for(let[t,n]of[[-1,1],[1,1],[-1,-1],[1,-1]])e.cyl(t*.82,.8,n*.82,.11,.7,X,`#cfcac0`,14).cyl(t*.82,1.5,n*.82,.15,.1,X,e7,14);e.bolts(0,.72,.97,1.7,0,10,`z`,`#e8e0d0`,.04),i7(e,-.33,1.16,.62,.2,.1),i7(e,.33,1.16,.62,.2,.1),e.push(-.33,1.4,.72,0,0,-.35).box(0,0,0,.46,.07,.1,X,t7,.015).pop().push(.33,1.4,.72,0,0,.35).box(0,0,0,.46,.07,.1,X,t7,.015).pop()}),e.eye(t,-.33,1.16,.69,.16),e.eye(t,.33,1.16,.69,.16)},b_ladle(e){let t=e.grp(e.root,0,0,0);e.add(t,`ldf`,e=>{for(let t of[-1,1]){e.box(t*1.75,.5,0,.3,2.1,.7,Z,`#5a5450`,.05).box(t*1.75,.1,0,.4,.45,1.9,J.hazard,`#ffffff`,.04).cyl(t*1.75,2.2,0,.32,.42,X,e7,20,{rz:0,rx:0});for(let n of[-.7,.7])e.push(t*1.75,.26,n,0,0,1.5708).cyl(0,-.2,0,.27,.4,X,`#77736c`,20).pop()}});let n=e.torso=e.grp(e.body,0,2.1,0);e.add(n,`ldb`,e=>{e.lathe(0,-1.25,0,[[0,0],[.85,0],[1.1,.12],[1.3,.9],[1.42,1.75],[1.52,1.78],[1.52,1.95],[1.3,1.95],[1.2,1.5],[0,1.45]],36,J.slag,`#ffffff`).lathe(0,-.65,0,[[1.18,0],[1.3,.02],[1.32,.2],[1.22,.22]],36,_5).lathe(0,.1,0,[[1.33,0],[1.46,.02],[1.48,.16],[1.4,.18]],36,_5),e.push(0,.52,1.4,.5).box(0,0,0,.8,.14,.7,J.slag,`#ffffff`,.04).pop();for(let t of[-1,1])e.push(t*1.45,.05,0,0,0,1.5708).cyl(0,-.25,0,.28,.5,X,`#99948a`,20).pop();i7(e,-.45,-.2,1.16,.24,.3,`#8a6a3a`),i7(e,.45,-.2,1.16,.24,.3,`#8a6a3a`),e.push(0,-.72,1.1,-.1).box(0,0,0,.9,.16,.14,_5,`#ffffff`,.03).pop();for(let t=-3;t<=3;t++)e.box(t*.12,-.66,1.19,.05,.1,.05,X,`#d8d4ca`,.01)}),e.eye(n,-.45,-.2,1.4,.2),e.eye(n,.45,-.2,1.4,.2);let r=e.melt=new W(new fm(1.22,40),q.molten.clone());r.material.uniforms.uTime=q.molten.uniforms.uTime,r.rotation.x=-1.5708,r.position.y=.45,n.add(r),e.seat=[1.75,2.62,0]},b_switch(e){let t=e.torso=e.grp(e.body,0,0,0),n=[];e.add(t,`swbB`,e=>{e.box(0,0,-.4,8.6,.5,1.5,X,`#5b5f66`,.05).box(0,.5,-.75,8.6,2.6,.7,Z,`#4c5866`,.06);for(let t=-4;t<=4;t++)t&&e.box(t*.95,.6,-.36,.82,2.3,.1,Z,t%2?`#5f6d7d`:`#55616f`,.03);e.push(0,.5,.1,-.6).box(0,0,0,8.2,.1,.7,X,`#7b8088`,.02).pop();for(let t=-14;t<=14;t++)Math.abs(t)>3&&(e.push(t*.28,.66+.03,.16,-.6).cyl(0,0,0,.05,.06,X,t%3?e7:`#c8452f`,10).pop(),t%2&&e.push(t*.28,.8,-.1,-.5+t%5*.2).box(0,0,0,.03,.22,.03,X,`#dddddd`,.006).sphere(0,.24,0,.045,Z,`#c8452f`,10).pop());e.box(0,.7,-.25,2.5,1.8,.3,X,`#3b4048`,.08),i7(e,-.6,1.75,-.08,.3,.1,`#8d99a8`),i7(e,.6,1.75,-.08,.3,.1,`#8d99a8`),e.box(0,3.1,-.75,8.7,.1,.9,X,`#777777`,.02);for(let t of[-1,1])for(let n=0;n<4;n++)e.rod([t*(1.6+n*.5),3.1,-.8],[t*(2+n*.55),3.9,-1],.06,J.belt,n%2?`#c8452f`:`#e0b040`,8);for(let t of[-1,1])for(let n=0;n<3;n++)i7(e,t*(1.9+n*.95),2.35,-.32,.26,.05,e7)});for(let r of[-1,1]){e.eye(t,r*.6,1.75,-0,.24);for(let e=0;e<3;e++)for(let i=0;i<6;i++){let a=new W(new af(.07,.07,.03),new fu({color:new U().setHSL([.03,.12,.45][(e+i)%3],.9,.5).multiplyScalar(1.8)}));a.position.set(r*(1.62+e*.95+i%3*.22),1.5-(i>2?.25:0),-.29),t.add(a),n.push(a)}}e.lamps=n,e.eye(t,0,1.15,-.08,0,{w:1.2,h:.07});let r=e.bubble=new W(new eh(1,40,20,0,6.3,0,1.6),new fu({color:new U(.25,.8,1.1),transparent:!0,opacity:.16,depthWrite:!1,blending:2}));r.scale.set(4.8,3.4,1.9),t.add(r),e.turretM=[],e.seat=[-3.4,3.2,-.75]}},s7=class{constructor(e){this.root=new ap,this.ball=new ap,this.root.add(this.ball),this.plates=[];let t=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];this.eyeMat=new fu({color:new U(5,.8,.25)});let n=new W(new hm(.62,4),this.coreMat=new fu({color:new U(3.6,.9,.25)}));this.ball.add(n),this.core=n;let r=n7(`sph_cage`,e=>{for(let[t,n]of[[0,0],[1.5708,0],[0,1.5708]])e.push(0,0,0,t,0,n).lathe(0,0,0,[[.78,-.05],[.86,-.05],[.86,.05],[.78,.05],[.78,-.05]],40,X,e7).pop()});this.ball.add(r),t.forEach((e,t)=>{let n=new ap,r=n7(`sph_pl`,e=>{let t=[];for(let e=0;e<=7;e++){let n=.2+e/7*.58;t.push([Math.sin(n),Math.cos(n)])}let n=t.map(e=>[e[0]*.9,e[1]*.9]);e.lathe(0,0,0,[[.13,.9],...t,...n.reverse()].reverse(),40,X,`#8f8a84`,{smooth:!0});for(let t=0;t<12;t++){let n=t*.5236;e.push(Math.cos(n)*.6,.78,Math.sin(n)*.6,Math.sin(n)*.65,0,-Math.cos(n)*.65).lathe(0,0,0,[[.035,0],[.028,.025],[0,.03]],8,X,e7).pop()}e.lathe(0,.93,0,[[.13,0],[.26,0],[.26,.07],[.2,.1],[.14,.1],[.13,0]],30,X,e7);for(let t=0;t<4;t++){let n=t*1.5708+.785;e.push(Math.cos(n)*.4,.905,Math.sin(n)*.4,Math.sin(n)*.42,-n,0).box(0,0,0,.16,.02,.05,J.hazard,`#ffffff`,.004).pop()}});n.add(r);let i=new W(new fm(.135,24),this.eyeMat);i.rotation.x=-1.5708,i.position.y=.95,n.add(i),n.quaternion.setFromUnitVectors(new B(0,1,0),new B(...e)),n.userData.d=new B(...e),this.ball.add(n),this.plates.push(n)}),this.open=0,this.q=new ea,this.ax=new B}roll(e,t,n){let r=Math.hypot(e,t);r<1e-6||(this.ax.set(t/r,0,-e/r),this.q.setFromAxisAngle(this.ax,r/n),this.ball.quaternion.premultiply(this.q))}update(e,t,n){this.open+=(t-this.open)*Math.min(1,e*7);for(let e of this.plates)e.position.copy(e.userData.d).multiplyScalar(this.open*.55);this.eyeMat.color.setRGB(3.4+n*4,.7+n,.22);let r=.8+this.open*1.2;this.coreMat.color.setRGB(3.2*r,.85*r,.22*r)}};function c7(e){let t=new r7;return(a7[e]||o7[e])(t),t.type=e,t.root.traverse(e=>{e.frustumCulled=!1}),t}function l7(e,t,n,r){let i=Math.min(1,Math.hypot(t.vx||0,t.vz||0)/1.2),a=(t.walk||0)*(e.quad?1.6:5.2);e.wind=(e.wind||0)+(+(t.st===`wind`||t.glow>.3)-(e.wind||0))*Math.min(1,n*14),e.kick=Math.max(0,(t.kick||e.kick||0)-n*6),t.kick=0,e.sq=(e.sq||0)+(+!!t.sq-(e.sq||0))*Math.min(1,n*16);let o=t.stun>0,s=o?g5.stun:t.ally?g5.ally:g5.calm;e.eyeMat.color.copy(s).lerp(g5.mad,o||t.ally?0:e.wind*(.7+.3*Math.sin(r*40)));let c=e.torso,l=c.userData.y??=c.position.y;if(e.spider?(e.legs.forEach((e,t)=>{e.rotation.z=Math.sin(a*1.4+t*1.57)*.25*i,e.rotation.y=t*1.571+.785+Math.cos(a*1.4+t*3.14)*.22*i}),c.position.y=l+Math.sin(r*3+e.t)*.025):e.quad?(e.legs.forEach((e,t)=>{let n=a+(t===0||t===3?0:3.14);e.rotation.x=Math.cos(n)*.28*i,e.position.y=1.5+Math.max(0,Math.sin(n))*.3*i}),c.position.y=l+Math.sin(a*2)*.05*i+Math.sin(r*2)*.02,c.rotation.z=Math.sin(a)*.04*i):e.legs.length&&(e.legs.forEach((e,t)=>{let n=a+t*3.1416,r=e.userData.y??=e.position.y;e.rotation.x=-Math.cos(n)*.5*i,e.position.y=r+Math.max(0,Math.sin(n))*.07*i}),c.position.y=l+Math.abs(Math.sin(a))*.035*i+(o?-.05:Math.sin(r*2.4+e.t)*.008),c.rotation.z=Math.cos(a)*.07*i,c.rotation.x=i*.08-e.wind*.14-e.kick*.2+(o?.25:0)),e.wheel&&(e.wheel.rotation.x=a*1.1,c.rotation.z=Math.sin(r*5+e.t)*.08,c.rotation.x=i*.25-e.wind*.3),e.spring){let n=t.h||0,r=1-e.sq*.5+(n>.02?.5:0)*(1-Math.min(1,n));e.spring.scale.y=r,c.position.y=l*r,c.rotation.x=n*.25}if(e.pleat){let t=1+Math.sin(r*2.2+e.t)*.06-e.sq*.35;e.pleat.scale.set(1+(1-t)*.6,t,1+(1-t)*.6),c.rotation.z=Math.sin(r*1.7+e.t)*.1}e.arms.length===2&&!e.quad&&e.arms.forEach((t,n)=>{t.rotation.x=(n?1:-1)*Math.cos(a)*.5*i-e.wind*.8-e.kick*.4}),e.quad&&e.arms.forEach((n,i)=>{n.rotation.x=Math.sin(r*1.3+i)*.08-(t.arm?1.1:0)+e.kick}),e.gun&&(e.gun.rotation.x=-e.kick*.35),e.torch&&(e.torch.rotation.x=t.mend?.5+Math.sin(r*30)*.06:-.3,e.torch.rotation.y=Math.sin(r*2)*.3),e.dial&&(e.dial.rotation.z=1.2-2.4*(1-t.hp/t.max)+Math.sin(r*9)*.02),e.head&&(e.head.rotation.y=Math.sin(r*.9+e.t)*.25*(1-e.wind)),e.lamps&&e.lamps.forEach((t,n)=>{t.visible=Math.sin(r*3+n*2.3)>-.3*(1+e.wind*3)}),e.bubble&&(e.bubble.visible=!!t.shieldOn,e.bubble.material.opacity=.12+.05*Math.sin(r*6));let u=t.flash>0;if(u!==e.fl){e.fl=u;for(let t of e.meshes)t.material=u?q.propFlash:q.prop}}var u7=()=>{let e=new t_;return e.setAttribute(`position`,new gu(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.boundingSphere=new cs(new B,1e5),e},d7=(e,t,n,r)=>{let i=new dp(new Float32Array(n*r),n);return i.setUsage(ci),e.setAttribute(t,i),i},f7=class{constructor(e,t){let n=this.g=u7();this.n=e,this.i=0,this.p=d7(n,`aP`,3,e),this.v=d7(n,`aV`,3,e),this.s=d7(n,`aS`,4,e),this.c=d7(n,`aC`,4,e),this.k=d7(n,`aK`,4,e),this.k.array.fill(-99),n.instanceCount=e,this.mesh=new W(n,new ff({side:2,transparent:!0,depthWrite:!1,blending:t?5:1,blendSrc:204,blendDst:201,uniforms:{uTime:s8.time,amb:this.amb={value:new B(1,1,1)}},vertexShader:`attribute vec3 aP,aV;attribute vec4 aS,aC,aK;varying vec2 v;varying vec4 c;varying float k,l;uniform float uTime;void main(){float t=uTime-aK.x;l=t/aK.y;k=aK.z;v=position.xy;c=aC;if(l<0.||l>1.){gl_Position=vec4(9.,9.,9.,1.);return;}float d=max(aS.w,.01);vec3 q=aP+aV*(1.-exp(-d*t))/d;q.y+=.5*aS.z*t*t;if(aS.z<-3.)q.y=max(q.y,.04);vec3 vel=aV*exp(-d*t)+vec3(0.,aS.z*t,0.);float s=mix(aS.x,aS.y,l);vec4 m=viewMatrix*vec4(q,1.);if(k>.5&&k<1.5){vec3 vv=(viewMatrix*vec4(vel,0.)).xyz;vec2 dd=normalize(vv.xy+1e-4);float ln=1.+length(vv.xy)*.22;m.xy+=dd*position.y*s*ln+vec2(-dd.y,dd.x)*position.x*s;}else{float a=aK.w+t*(fract(aK.w*7.)-.5)*1.5;m.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s;}gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying vec4 c;varying float k,l;uniform vec3 amb;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(v),a;vec3 col=c.rgb;if(k<.5){float f=n(v*2.2+c.a*9.+l*1.5)*.6+n(v*5.+l*2.)*.4;a=smoothstep(1.,.15,r+f*.55-.1)*(1.-l)*smoothstep(0.,.08,l)*c.a;col*=(.65+.5*(v.y*.5+.5))*(.7+.5*f)${t?``:`*amb`};}else if(k<1.5){a=smoothstep(1.,.0,abs(v.x))*smoothstep(1.,.2,abs(v.y))*c.a*(1.-l*l);}else if(k<2.5){float f=n(v*3.+c.a*20.);a=step(r+f*.5,.85)*c.a*(1.-smoothstep(.7,1.,l));col*=(.75+.45*f)*(.8+.3*v.y)${t?``:`*amb`};}else if(k<3.5){a=smoothstep(.08,.0,abs(r-.88))*(1.-l)*c.a;}else{a=exp(-r*r*4.5)*c.a*(1.-l);}if(a<.004)discard;gl_FragColor=vec4(col,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?8:7,this.dirty=0}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g=0){let _=this.i;this.i=(_+1)%this.n,this.p.setXYZ(_,e,t,n),this.v.setXYZ(_,r,i,a),this.s.setXYZW(_,o,s,c,l),this.c.setXYZW(_,u,d,f,p),this.k.setXYZW(_,s8.time.value+g,m,h,Math.random()*6.28),this.dirty=1}flush(){if(this.dirty){this.dirty=0;for(let e of[this.p,this.v,this.s,this.c,this.k])e.needsUpdate=!0}}},Q=(e,t)=>e+Math.random()*(t-e),p7=class{constructor(e){this.scene=e,this.solid=new f7(1400,!1),this.lit=new f7(1800,!0),e.add(this.solid.mesh,this.lit.mesh),this.dens=1;let t=this.sg=u7();this.sP=d7(t,`aP`,4,720),this.sD=d7(t,`aD`,4,720),t.instanceCount=0;let n=e=>new ff({side:2,transparent:!0,depthWrite:!1,depthFunc:e?6:3,uniforms:{uTime:s8.time},vertexShader:`attribute vec4 aP,aD;varying vec2 v;varying float k;varying float l;void main(){k=aD.z;v=position.xy*1.5;l=aD.w;vec4 m=viewMatrix*vec4(aP.xyz,1.);vec3 vv=(viewMatrix*vec4(aD.x,0.,aD.y,0.)).xyz;vec2 d=normalize(vv.xy+1e-5);vec2 q=position.xy*1.5*aP.w;q.y*=l;m.xy+=d*q.y+vec2(-d.y,d.x)*q.x;m.z+=.25;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float k,l;uniform float uTime;void main(){vec3 c;float a;vec2 p=v;p.y*=l;float r=length(vec2(p.x,max(0.,abs(p.y)-(l-1.))));if(k<.5){vec3 rim=vec3(.05,.01,.01);vec3 co=vec3(2.9,.30,.05);vec3 hot=vec3(3.2,1.7,.7);c=mix(hot,co,smoothstep(.2,.42,r));c=mix(c,rim,smoothstep(.76,.84,r));a=smoothstep(1.02,.95,r);float g=exp(-max(0.,r-.95)*5.)*.35;a=max(a,g*step(.95,r));if(r>1.)c=vec3(2.2,.3,.1);}else{vec3 t=k<1.5?vec3(1.6,2.9,2.6):k<2.5?vec3(1.3,2.8,1.9):k<3.5?vec3(3.2,2.7,1.5):k<4.5?vec3(2.,1.9,3.4):vec3(.3,2.9,1.7);c=mix(vec3(3.2),t,smoothstep(.1,.6,r));a=smoothstep(1.,.35,r);}gl_FragColor=vec4(c,a*${e?`.28`:`1.`});
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let r of[0,1]){let i=new W(t,n(r));i.frustumCulled=!1,i.renderOrder=10-r,e.add(i)}let r=this.fg=u7();this.fP=d7(r,`aP`,4,760),this.fD=d7(r,`aD`,4,760),r.instanceCount=0;let i=new W(r,new ff({side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:s8.time},vertexShader:`attribute vec4 aP,aD;varying vec2 v,s;varying float k,p;void main(){k=aD.w;p=aD.z;s=vec2(aP.z,aP.w);v=position.xy;vec2 q=position.xy*s;float a=aD.x;vec2 w=vec2(cos(a)*q.x-sin(a)*q.y,sin(a)*q.x+cos(a)*q.y);gl_Position=projectionMatrix*viewMatrix*vec4(aP.x+w.x,.03+k*.002+aD.y,aP.y+w.y,1.);}`,fragmentShader:`varying vec2 v,s;varying float k,p;uniform float uTime;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(v);vec4 o=vec4(0.);if(k<.5){float px=fwidth(r)*1.5;float e=smoothstep(.93-px,.95,r)*smoothstep(1.,1.-px,r);float da=smoothstep(.86-px,.87,r)*smoothstep(1.,.99,r);float f=smoothstep(p+px,p-px,r);float st=step(.5,fract((v.x+v.y)*s.x*2.2));o=vec4(mix(vec3(.04,.01,.0),vec3(3.,.55,.14),max(e,f*(.35+.4*st))),max(max(e,da*.8),f*(.22+.3*p)*step(r,1.)));}else if(k<1.5){vec2 q=abs(v);float ed=min((1.-q.x)*s.x,(1.-q.y)*s.y);float e=smoothstep(.0,.02,ed)*smoothstep(.09,.07,ed);float f=step(q.y,p);float st=step(.5,fract((v.x*s.x+q.y*s.y)*1.4-uTime*2.));o=vec4(vec3(3.,.55,.14),max(e*.95,f*(.16+.22*st)));}else if(k<2.5){float nn=n(v*3.+uTime*.3+h(s)*9.);float m=smoothstep(1.,.86,r+nn*.22);float hot=smoothstep(1.05,.2,r+nn*.4);o=vec4(mix(vec3(.10,.03,.02),mix(vec3(2.2,.2,.02),vec3(4.,1.7,.3),hot*n(v*4.-uTime*.4)*1.4),smoothstep(0.,.35,p)*smoothstep(.95,.75,r+nn*.2)),m*smoothstep(0.,.1,p));}else if(k<3.5){float px=fwidth(r)*1.3;float e=smoothstep(.8-px,.82,r)*smoothstep(1.,1.-px,r);o=vec4(vec3(.9,2.4,2.2),e*p);}else if(k<4.5){float e=smoothstep(.7,.98,r)*smoothstep(1.,.985,r);o=vec4(vec3(.3,2.6,1.6),e*(1.-p));}else if(k<5.5){o=vec4(vec3(1.9,.34,.12),exp(-r*r*5.)*.55*p);}else if(k<6.5){float a=atan(v.y,v.x);float iris=smoothstep(.95,.9,r)*step(.2+p*.75,r+.05*sin(a*8.+p*9.));float e=smoothstep(.88,.92,r)*smoothstep(1.,.97,r);o=vec4(mix(vec3(.03),vec3(2.4,1.4,.4),e*(.5+.5*sin(uTime*18.))),max(e,smoothstep(.95,.9,r)*(1.-p)*.95));}else if(k<7.5){o=vec4(0.,0.,0.,exp(-r*r*3.2)*p);}else if(k<8.5){float nn=n(v*4.+s*3.)*.5+n(v*9.)*.25;o=vec4(.015,.012,.01,smoothstep(1.,.1,r+nn*.7)*.75*p);}else{float e=smoothstep(.0,.98,r)*smoothstep(1.,.97,r);o=vec4(vec3(3.2,1.5,.5),e*e*e*(1.-p)*smoothstep(0.,.12,p)*.7);}if(o.a<.004)discard;gl_FragColor=o;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.frustumCulled=!1,i.renderOrder=3,e.add(i),this.fc=0,this.rings=[],this.scorch=[],this.wrecks=[],this.beams=Array.from({length:14},()=>{let t=new ap,n=new W(h7,new fu({color:new U(5,3,2.2),transparent:!0})),r=new W(g7,new ff({side:2,transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new B(3,.4,.15)},uTime:s8.time},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 c;uniform float uTime;void main(){float d=abs(v.y-.5)*2.;gl_FragColor=vec4(c*(exp(-d*d*7.)*(.8+.2*sin(v.x*60.-uTime*40.))),1.);}`}));return t.add(n,r),t.visible=!1,e.add(t),{g:t,core:n,hal:r}});let a=new rx;a.box(0,-.5,0,1,1,.6,J.steel,`#aaa49a`,.1),this.chunks=new tm(a.build(),q.prop,200),this.chunks.castShadow=!0,this.chunks.frustumCulled=!1,this.cd=Array.from({length:200},()=>({on:0,p:new B,v:new B,r:new lc,w:new B,s:0,l:0})),this.ci=0,this.mm=new _s,this.qq=new ea,this.vs=new B;let o=new U(`#fff`);for(let e=0;e<200;e++)this.mm.makeScale(0,0,0),this.chunks.setMatrixAt(e,this.mm),this.chunks.setColorAt(e,o);e.add(this.chunks),this.lights=[]}spark(e,t,n,r,i=5,a=[3.5,1.9,.7],o=null,s=6.28){r=Math.ceil(r*this.dens);for(let c=0;c<r;c++){let r=o===null?Q(0,6.28):o+Q(-s/2,s/2),c=Q(.3,1)*i;this.lit.add(e,t,n,Math.cos(r)*c,Q(.5,1)*i*.7,Math.sin(r)*c,Q(.015,.035),.008,-11,1.4,a[0],a[1],a[2],1,Q(.25,.7),1)}}smoke(e,t,n,r,i=.5,a=[.32,.3,.28],o=1.1,s=1.4,c=.5){r=Math.ceil(r*this.dens);for(let l=0;l<r;l++)this.solid.add(e+Q(-.2,.2)*i,t+Q(0,.3),n+Q(-.2,.2)*i,Q(-1,1)*i*1.4,Q(.4,1)*o,Q(-1,1)*i*1.4,i*Q(.35,.6),i*Q(1.1,1.9),.1,1.6,a[0],a[1],a[2],c,Q(.6,1)*s,0)}fluff(e,t,n,r,i=2.6){for(let a=0;a<r;a++)this.solid.add(e,t,n,Q(-1,1)*i,Q(.6,1.6)*i*.7,Q(-1,1)*i,Q(.05,.1),Q(.08,.15),-1.3,2.4,.98,.95,.88,1,Q(.9,2),2)}glow(e,t,n,r,i,a=.16,o=.9){this.lit.add(e,t,n,0,0,0,r,r*1.2,0,1,i[0],i[1],i[2],o,a,4)}flash(e,t,n,r,i,a,o){this.lights.push({x:e,y:t,z:n,c:new U(...r),i,d:a,t:0,life:o,k:1}),this.lights.length>14&&this.lights.shift()}chunk(e,t,n,r,i=.14,a=4,o=`#ffffff`){r=Math.ceil(r*this.dens);for(let s=0;s<r;s++){let r=this.cd[this.ci],s=this.ci;this.ci=(s+1)%200,r.on=1,r.p.set(e+Q(-.3,.3),t+Q(0,.4),n+Q(-.3,.3)),r.v.set(Q(-1,1)*a,Q(.6,1.4)*a,Q(-1,1)*a),r.r.set(Q(0,6),Q(0,6),Q(0,6)),r.w.set(Q(-12,12),Q(-12,12),Q(-12,12)),r.s=i*Q(.5,1.4),r.l=Q(1.2,2.4),this.chunks.setColorAt(s,m7.set(o)),this.chunks.instanceColor.needsUpdate=!0}}explode(e,t,n=1,r=[4,1.6,.4]){this.glow(e,.7,t,1.6*n,r,.22,1),this.flash(e,1.1,t,r,26*n,7*n,.3),this.spark(e,.6,t,16*n,6*n),this.smoke(e,.4,t,6*n,.7*n),this.ring(e,t,1.7*n,.35,9),this.addScorch(e,t,.75*n);for(let r=0;r<5*n;r++)this.lit.add(e,.5,t,Q(-1,1)*1.5,Q(.5,2),Q(-1,1)*1.5,.3*n,.7*n,0,2,3.4,1.1,.25,.55,Q(.2,.45),0)}ring(e,t,n,r,i=4){this.rings.push({x:e,z:t,r:n,t:0,life:r,k:i})}addScorch(e,t,n){this.scorch.push({x:e,z:t,r:n,t:0,a:Q(0,6)}),this.scorch.length>26&&this.scorch.shift()}wreck(e){e.root.updateMatrixWorld(!0);let t=0,n=e.root.position;for(let r of e.meshes){if(t++>7){r.visible=!1;continue}let e=new B,i=new ea,a=new B;r.matrixWorld.decompose(e,i,a),r.material=q.prop;let o=r.clone();o.position.copy(e),o.quaternion.copy(i),o.scale.copy(a),this.scene.add(o),this.wrecks.push({o,v:new B((e.x-n.x)*3+Q(-2,2),Q(3,6),(e.z-n.z)*3+Q(-2,2)),w:new B(Q(-7,7),Q(-7,7),Q(-7,7)),l:Q(1,1.7),s0:a.x})}for(;this.wrecks.length>60;)this.wrecks.shift().o.removeFromParent()}begin(){this.fc=0,this.sc=0,this.bc=0}mark(e,t,n,r,i,a,o,s=0){let c=this.fc;c>=760||(this.fc++,this.fP.setXYZW(c,e,t,n,r),this.fD.setXYZW(c,i,s,a,o))}shot(e,t,n,r,i,a,o,s){let c=this.sc;c>=720||(this.sc++,this.sP.setXYZW(c,e,t,n,r),this.sD.setXYZW(c,i,a,o,s))}beam(e,t,n,r,i,a,o,s=.55){let c=this.beams[this.bc++];if(!c)return;c.g.visible=!0,c.g.position.set(e,s,t),c.g.rotation.y=-n;let l=a?i*(1+.12*Math.sin(s8.time.value*60)):.018;c.core.scale.set(r,l,l),c.hal.scale.set(r,1,a?i*5:.25),c.core.material.color.setRGB(...o?[.6,4,2.4]:a?[4.4,1,.35]:[3.4,.4,.1]),c.core.material.opacity=a?1:.55+.45*Math.sin(s8.time.value*45),c.hal.material.uniforms.c.value.set(...o?[.2,2.6,1.5]:[2.6,.22,.05]).multiplyScalar(a?.8:.4)}end(e){for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.t+=e,n.t>n.life){this.rings.splice(t,1);continue}let r=n.t/n.life,i=n.r*(1-(1-r)**3);this.mark(n.x,n.z,i,i,0,r,n.k,.02)}for(let t of this.scorch)t.t+=e,this.mark(t.x,t.z,t.r,t.r,t.a,Math.min(1,Math.max(0,14-t.t)/4),8,-.008);this.fg.instanceCount=this.fc,this.sg.instanceCount=this.sc;for(let e of[this.fP,this.fD,this.sP,this.sD])e.needsUpdate=!0;for(let e=this.bc;e<14;e++)this.beams[e].g.visible=!1;this.solid.flush(),this.lit.flush();let t=!1;this.cd.forEach((n,r)=>{if(!n.on)return;t=!0,n.l-=e,n.v.y-=14*e,n.p.addScaledVector(n.v,e),n.p.y<n.s*.4&&(n.p.y=n.s*.4,n.v.y*=-.35,n.v.x*=.6,n.v.z*=.6,n.w.multiplyScalar(.5)),n.r.x+=n.w.x*e,n.r.y+=n.w.y*e,n.r.z+=n.w.z*e;let i=n.l<.3?n.s*Math.max(0,n.l/.3):n.s;n.l<=0&&(n.on=0),this.mm.compose(n.p,this.qq.setFromEuler(n.r),this.vs.set(i,i,i)),this.chunks.setMatrixAt(r,this.mm)}),t&&(this.chunks.instanceMatrix.needsUpdate=!0);for(let t=this.wrecks.length-1;t>=0;t--){let n=this.wrecks[t];n.l-=e,n.v.y-=13*e,n.o.position.addScaledVector(n.v,e),n.o.position.y<.12&&(n.o.position.y=.12,n.v.y*=-.3,n.v.x*=.55,n.v.z*=.55,n.w.multiplyScalar(.5)),n.o.rotation.x+=n.w.x*e,n.o.rotation.z+=n.w.z*e,n.l<.35&&n.o.scale.setScalar(Math.max(.001,n.l/.35)*n.s0),n.l<=0&&(n.o.removeFromParent(),this.wrecks.splice(t,1))}for(let t=this.lights.length-1;t>=0;t--){let n=this.lights[t];n.t+=e,n.k=1-n.t/n.life,n.k<=0&&this.lights.splice(t,1)}}clear(){for(let e of this.wrecks)e.o.removeFromParent();this.wrecks.length=this.rings.length=this.scorch.length=this.lights.length=0;for(let e of this.cd)e.l=Math.min(e.l,.01);this.solid.k.array.fill(-99),this.lit.k.array.fill(-99),this.solid.dirty=this.lit.dirty=1,this.begin(),this.end(0)}},m7=new U,h7=new pm(1,1,1,10,1);h7.rotateZ(1.5708),h7.translate(.5,0,0);var g7=new gm(1,1);g7.rotateX(-1.5708),g7.translate(.5,0,0);var _7=(e,t,n)=>{let r=(t-e)%6.28319;return r>3.14159&&(r-=6.28319),r<-3.14159&&(r+=6.28319),e+r*n},e9={laptop:{res:720,tex:512,shadow:1024,ao:0,msaa:0,lights:4,plush:0,dens:.5,aniso:2},"1080p":{res:1080,tex:1024,shadow:2048,ao:0,msaa:0,lights:7,plush:1,dens:1,aniso:4},"1440p":{res:1440,tex:1024,shadow:2048,ao:1,msaa:4,lights:8,plush:1,dens:1,aniso:8},"4K":{res:2160,tex:1024,shadow:4096,ao:1,msaa:4,lights:10,plush:1,dens:1.3,aniso:16}},t9=class{constructor(e,t){this.D=t;let n=this.r=new h6({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});n.toneMapping=6,n.shadowMap.enabled=!0,n.shadowMap.type=2,n.info.autoReset=!1,this.scene=new lp,this.cam=new _f(40,1,.3,90),this.scale=1,this.frame=0,this.shakeV=0,this.shakeOn=1,this.flashOn=1,this.camT=new B,this.camP=new B,this.scene.fog=new cp(`#000`,.01),this.scene.background=new U(`#000`),this.bots=new Map,this.picks=new Map,this.plush=[],this.t=0}async load(e,t){this.setQ(e),await u8(this.q.tex,Math.min(this.q.aniso,this.r.capabilities.getMaxAnisotropy()),t),q.world=p8(new rh({envMapIntensity:1}),!0),q.prop=p8(new rh,!1),q.propFlash=p8(new rh({emissive:new U(.3,.19,.12)}),!1),q.glow=e=>new fu({color:new U(e)}),q.shadowOnly=new fu({colorWrite:!1,depthWrite:!1}),q.molten=new ff({uniforms:{uTime:s8.time,hot:{value:1},warn:{value:0}},vertexShader:`varying vec3 vW; varying float vA; attribute float aHot; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vA=aHot; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; varying float vA; uniform float uTime,hot,warn; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
    void main(){ vec2 p=vW.xz*1.5; float t=uTime*.22; vec2 q=vec2(fb(p+t),fb(p-t*.8+4.)); float f=fb(p*1.3+q*2.2+vec2(t*.6,0.)); float cr=smoothstep(.36,.62,f); float H=hot; float k=mix(smoothstep(.55,.35,f)*.0+.02,1.,H); vec3 crust=mix(vec3(.035,.03,.032),vec3(.10,.085,.08),fb(p*5.)); vec3 lava=mix(vec3(1.3,.10,.008),vec3(2.7,.95,.14),smoothstep(.45,.8,f+q.x*.25)); float vein=smoothstep(.055,.0,abs(f-.47)); vec3 hc=mix(crust*1.5+vec3(.5,.04,0.)*.5,lava,smoothstep(.30,.5,f)); vec3 cc=crust+vein*vec3(.85,.14,.02)*(.35+warn*3.)+warn*vec3(.6,.12,.02)*(.5+.5*sin(uTime*22.)); gl_FragColor=vec4(mix(cc,hc,H),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),this.fx=new p7(this.scene),this.fx.dens=this.q.dens;let n=this.sun=new e_(`#fff`,3);n.castShadow=!0,n.shadow.normalBias=.03,n.shadow.bias=-4e-4,this.scene.add(n,n.target),this.hemi=new ig(`#fff`,`#000`,.5),this.scene.add(this.hemi),this.lamp=new ug(`#ffdcae`,0,17,.62,.55,1.3),this.lamp.castShadow=!0,this.lamp.shadow.mapSize.set(1024,1024),this.lamp.shadow.bias=-.002,this.lamp.shadow.normalBias=.02,this.scene.add(this.lamp,this.lamp.target),this.pool=Array.from({length:10},()=>{let e=new hg(`#fff`,0,6,1.8);return this.scene.add(e),e}),this.sphere=new s7,this.sphere.root.visible=!1,this.sphere.root.traverse(e=>{e.frustumCulled=!1}),this.scene.add(this.sphere.root),this.washG=this.makePicks(),this.fall=Array.from({length:16},()=>{let e=new W(this.pg.glob,this.moltenBall);return e.visible=!1,e.castShadow=!0,this.scene.add(e),e}),this.resize()}setQ(e){this.qname=e,this.q=e9[e]}applyQ(){let e=this.q;this.fx&&(this.fx.dens=e.dens),this.sun.shadow.mapSize.set(e.shadow,e.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.composer=null,this.resize()}makePicks(){let e=this.pg={},t=e=>{let t=new rx;return e(t),t.build()},n=J.steel,r=J.paint;for(let t of[`rivet`,`fan`,`slug`,`seeker`])e[t]=p5(t).build().rotateX(1.5708).scale(2.1,2.1,2.1);e.boots=t(e=>{for(let t of[-1,1])e.box(t*.13,0,.05,.17,.1,.36,J.belt,`#ffffff`,.03).box(t*.13,.08,-.03,.16,.26,.19,r,`#c2541c`,.04).box(t*.13,.28,-.03,.18,.05,.21,J.cloth,`#efe6d2`,.02)}),e.snooze=t(e=>{e.lathe(0,.06,0,[[.26,0],[.27,.02],[.2,.1],[.17,.3],[.1,.38],[0,.4]],24,n,`#e0b050`,{smooth:!0}).sphere(0,.05,0,.06,n,`#aaaaaa`,12).cyl(0,.44,0,.04,.07,n,`#e0b050`,10)}),e.seam=t(e=>{e.lathe(0,0,0,[[0,0],[.18,0],[.18,.05],[.1,.07],[.1,.33],[.18,.35],[.18,.4],[0,.4]],20,J.planks,`#f0dfc4`).lathe(0,.075,0,[[.1,0],[.16,.02],[.165,.12],[.16,.24],[.1,.26]],20,J.cloth,`#c8452f`,{smooth:!0}).rod([.1,.05,.2],[.3,.5,.1],.012,n)}),e.life=t(e=>{for(let t of[-1,1])e.push(t*.09,.2,0,0,0,t*.75).box(0,-.17,0,.2,.34,.16,J.cloth,`#e0573f`,.09).pop()}),e.keep=t(e=>{e.box(0,0,0,.46,.24,.3,r,`#4f8f86`,.04).box(0,.23,0,.48,.05,.32,n,`#d8a24a`,.015).box(0,.3,0,.16,.05,.05,n,`#d8a24a`,.015)}),e.washer=t(e=>e.lathe(0,0,0,[[.05,0],[.11,0],[.11,.03],[.05,.03],[.05,0]],14,n,`#ffcf70`)),e.pad=t(e=>e.box(0,0,0,1.2,.08,1.2,n,`#6b6864`,.02).box(0,.08,0,1,.02,1,J.hazard,`#ffffff`,.005)),e.glob=new eh(.24,16,12),e.rock=t(e=>{e.push(0,0,0,.3,.5,.2).box(0,-.4,0,1,.8,.9,J.rock,`#ffffff`,.2).pop().push(.1,.1,0,-.4,1,.5).box(0,-.35,0,.8,.7,.9,J.rock,`#dddddd`,.2).pop()}),e.crate=t(e=>e.box(0,-.4,0,.85,.85,.85,J.planks,`#f0dfc4`,.03)),e.plate=t(e=>e.lathe(0,0,0,[[0,0],[.7,.12],[.75,.16],[.6,.18],[0,.2]],26,n,`#aaa49a`)),this.moltenBall=new fu({color:new U(4,1.3,.25)}),this.wash=new tm(e.washer,q.prop,90),this.wash.frustumCulled=!1,this.wash.count=0,this.wash.castShadow=!0,this.scene.add(this.wash)}resize(){let e=innerWidth,t=innerHeight,n=this.q,r=Math.min(devicePixelRatio||1,n.res/Math.min(t,e*.75),3)*this.scale*(this.rs||1);if(this.r.setPixelRatio(r),this.r.setSize(e,t,!1),this.cam.aspect=e/t,!this.composer){let e=new io(4,4,{type:tt,samples:n.msaa}),t=this.composer=new ob(this.r,e);if(t.addPass(new sb(this.scene,this.cam)),n.ao){let e=this.ao=new a8(this.scene,this.cam,4,4);e.updateGtaoMaterial({radius:.55,distanceExponent:1.6,thickness:1.2,scale:1.1,samples:10,screenSpaceRadius:!1}),e.blendIntensity=.85,t.addPass(e)}else this.ao=null;this.bloom=new lb(new z(4,4),.34,.55,1.02),t.addPass(this.bloom),t.addPass(new db),this.grade=new rb({uniforms:{tDiffuse:{value:null},uTime:s8.time,sat:{value:1.1},tint:{value:new B(1,1,1)},vig:{value:.32},hurt:{value:0},danger:{value:0},fade:{value:0},bright:{value:1},asp:{value:1.7}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float uTime,sat,vig,hurt,danger,fade,bright,asp;uniform vec3 tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=texture2D(tDiffuse,v).rgb*tint*bright;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c,c*c*(3.-2.*c),.38);vec2 q=(v-.5)*2.;float r=dot(q*vec2(.82,.95),q*vec2(.82,.95));c*=1.-vig*smoothstep(.25,1.9,r);float e=smoothstep(.75,1.9,r+.15*sin(uTime*3.));c=mix(c,vec3(.93,.28,.16),e*clamp(hurt+danger*(.22+.16*sin(uTime*7.)),0.,.75));c+=(h(v*vec2(913.,717.)+fract(uTime))-.5)*.014;gl_FragColor=vec4(c*(1.-fade),1.);}`}),t.addPass(this.grade),n.msaa||t.addPass(new hb),this.look&&this.applyLook(this.look)}this.composer.setPixelRatio(r),this.composer.setSize(e,t),this.w=e,this.h=t}applyLook(e){this.look=e;let t=this.scene;t.fog.color.set(e.fog).multiplyScalar(.5),t.fog.density=e.fogD,t.background.set(e.bg),this.r.toneMappingExposure=e.exp,this.sun.color.set(e.sun),this.sun.intensity=e.sunI,this.hemi.color.set(e.sky),this.hemi.groundColor.set(e.ground),this.hemi.intensity=e.hemi,s8.wet.value=e.wet;let n=this.grade.uniforms;n.sat.value=e.sat,n.tint.value.set(...e.tint),this.fx&&this.fx.solid.amb.value.set(1,1,1).multiplyScalar(e===this.D.looks[4]?.35:.85),t.environmentIntensity=e.env;let r=e.sky+e.panel+e.ground;if(this.envs||={},!this.envs[r]){this.pm||=new r0(this.r);let t=new lp,n=new W(new af(20,12,20),new ff({side:1,uniforms:{a:{value:new U(e.sky)},b:{value:new U(e.ground)}},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform vec3 a,b;void main(){float t=smoothstep(-6.,6.,p.y);gl_FragColor=vec4(mix(b*.5,a*.9,t),1.);}`}));t.add(n);for(let[n,r,i,a,o,s,c]of[[0,5.8,-3,12,.2,2,9],[0,5.8,3,12,.2,1,5],[-9,2,0,.2,4,8,4],[6,3,-9,5,4,.2,6],[-5,1,9,6,2,.2,2]]){let l=new W(new af(a,o,s),new fu({color:new U(e.panel).multiplyScalar(c)}));l.position.set(n,r,i),t.add(l)}this.envs[r]=this.pm.fromScene(t,.02).texture}t.environment=this.envs[r]}setWorld(e,t){this.clearWorld(),this.world=e;let n=this.D.looks[e.zi];this.applyLook(n),this.room=new gx(e,n,this.q),this.scene.add(this.room.group);let{W:r,H:i}=e.room,a=this.sun;a.target.position.set(r/2,0,i/2),a.position.set(r/2,0,i/2).addScaledVector(new B(...n.dir).normalize(),22);let o=a.shadow.camera,s=Math.hypot(r,i)/2+1;if(Object.assign(o,{left:-s,right:s,top:s,bottom:-s,near:1,far:48}),o.updateProjectionMatrix(),this.sunNeeds=1,e.players.forEach((e,n)=>{let r=u5[t?.[n]]||u5.hivis,i=n?{sp:`fox`,wear:{...m5.vesper.wear,vest:`#3a4a7c`,stripe:`#dfe7ff`,tool:e.save.tool}}:{sp:`panda`,wear:{vest:r.vest,stripe:r.stripe,hat:r.hat,tool:e.save.tool}},a=n+(t?.[n]||``),o=this.plush[n];o&&o.key===a&&o.pq===this.q.plush||(o?.root.removeFromParent(),o=this.plush[n]=new d5(i.sp,{quality:this.q.plush,wear:i.wear}),o.key=a,o.pq=this.q.plush),o.curTool=null,o.setTool(e.save.tool),o.root.visible=!0,this.scene.add(o.root)}),this.bossBot=null,e.boss){let t=e.boss;if(t.bid===`b_auditor`?(this.big=new s7,this.big.root.traverse(e=>{e.frustumCulled=!1}),this.scene.add(this.big.root)):t.parts?this.partBots=t.parts.map(()=>{let e=c7(`press`);return this.scene.add(e.root),e}):(this.bossBot=c7(t.kind===`mini`?t.type:t.bid),this.bossBot.root.scale.setScalar(t.scale),this.scene.add(this.bossBot.root)),t.foreman){let e=m5[t.foreman];this.fore=new d5(e.sp,{quality:this.q.plush,wear:e.wear}),this.scene.add(this.fore.root),t.bid===`b_switch`&&(this.turrets=t.turrets.map(e=>{let t=c7(`switchman`);return t.root.position.set(e.x,0,e.z),this.scene.add(t.root),t}))}}e.kind===`rest`&&!e.stageOnly&&(this.npc=new d5(`fox`,{quality:this.q.plush,wear:m5.vesper.wear}),this.npc.root.position.set(e.room.W-4.2,0,3.6),this.scene.add(this.npc.root)),this.icons=[];for(let t of e.room.exits)if(t.mod){let e=new W(this.pg[{rich:`washer`,crib:`rivet`,quiet:`snooze`}[t.mod]],q.prop);e.position.set(t.x-t.nx*.2,1.5,t.z-t.nz*.2),e.scale.setScalar(t.mod===`rich`?5:1.6),e.userData.e=t,e.castShadow=!0,this.scene.add(e),this.icons.push(e)}(e.choice||e.spec?.final)&&this.stations(e);let c=e.players[0];this.camT.set(c.x,0,c.z),this.snap=!0,this.fx.clear()}stations(e){let t=e.room,n=t.H/2+1,r=new rx,i=new rx;r.box(0,0,0,2.1,.1,2.1,J.tread,`#ffffff`,.02).box(0,.1,-1.05,2.1,2.3,.1,J.steel,`#99948a`,.02);for(let e of[-1,1])r.box(e*1.05,.1,0,.1,2.3,.1,J.paint,`#d8a24a`,.02).box(e*1.05,.1,-1,.1,2.3,.1,J.paint,`#d8a24a`,.02);r.box(0,2.4,-.5,2.2,.12,1.2,J.steel,`#99948a`,.02),i.box(0,0,0,2,.08,2,J.hazard,`#ffffff`,.01).box(0,.08,-1,1.5,1.7,.4,J.paint,`#a8412c`,.04).box(0,.5,-.78,.5,.9,.06,J.steel,`#777777`,.01),this.lever=new ap;let a=new rx;a.box(0,0,0,.12,.75,.1,J.steel,`#dddddd`,.02).sphere(0,.8,0,.12,J.paint,`#d23a20`,14),this.lever.add(new W(a.build(),q.prop)),this.lever.position.set(0,.95,-.7);let o=new W(r.build(),q.prop),s=new W(i.build(),q.prop);s.add(this.lever),o.position.set(t.W/2-7,0,n),s.position.set(t.W/2+7,0,n);for(let e of[o,s])e.castShadow=e.receiveShadow=!0,e.visible=!1,this.scene.add(e);this.stat=[o,s]}clearWorld(){this.stage&&Object.values(this.stage.act).forEach(e=>e.root.removeFromParent()),this.stage=null,this.icons?.forEach(e=>e.removeFromParent()),this.icons=[],this.stat?.forEach(e=>e.removeFromParent()),this.stat=null,this.npc&&=(this.npc.root.removeFromParent(),null),this.room?.dispose(),this.room=null;for(let e of this.bots.values())e.root.removeFromParent();this.bots.clear();for(let e of this.picks.values())e.removeFromParent();this.picks.clear();for(let e of[`bossBot`,`big`,`fore`])this[e]?.root.removeFromParent(),this[e]=null;for(let e of[`partBots`,`turrets`])this[e]?.forEach(e=>e.root.removeFromParent()),this[e]=null;for(let e of this.plush)e&&(e.root.visible=!1);this.sphere.root.visible=!1;for(let e of this.fall)e.visible=!1;this.wash.count=0,this.world=null,this.lamp.intensity=0}project(e,t,n){return c9.set(e,t,n).project(this.cam),{x:(c9.x*.5+.5)*this.w,y:(-c9.y*.5+.5)*this.h}}floor(e,t){c9.set(e/this.w*2-1,-t/this.h*2+1,.5).unproject(this.cam).sub(this.cam.position);let n=(.5-this.cam.position.y)/c9.y;return n>0?{x:this.cam.position.x+c9.x*n,z:this.cam.position.z+c9.z*n}:null}setStage(e,t,n,r){this.setWorld(e,null);for(let e of this.plush)e&&(e.root.visible=!1);this.applyLook(t);let i=this.sun,a=e.room.W,o=e.room.H;i.position.set(a/2,0,o/2).addScaledVector(c9.set(...t.dir).normalize(),22),this.stage={act:{},w:e};let s=n.filter(e=>e!==`auditor`).length,c=0,l=a/2;for(let e of n){if(e===`auditor`){this.big=new s7,this.big.root.traverse(e=>{e.frustumCulled=!1}),this.big.root.position.set(l+(n.length>1?2:0),n.length>1?1.65:2.1,2.2),this.big.root.scale.setScalar(1.25),this.scene.add(this.big.root);continue}let t=m5[e],i=u5[r],a=e===`mina`?{...t.wear,...i?{vest:i.vest,stripe:i.stripe,hat:i.hat}:{},tool:0}:t.wear,o=new d5(t.sp,{quality:2,wear:a}),u=c-(s-1)/2;o.root.position.set(l+u*(s>4?.8:1.02),0,5.2+Math.abs(u)*-.02*s+(c%2?-.28:0)),o.base=-u*.16,o.root.rotation.y=o.base,this.scene.add(o.root),this.stage.act[e]=o,c++}this.stage.cx=l,this.stage.cz=5.2}stageSync(e,t){let n=this.stage,r=this.t,i=this.fx;i.begin(),this.room.update(n.w,r,e,this.frame);let a=null;for(let r in n.act){let o=n.act[r],s=t.talk===r,c=n.act[t.talk]?.root.position.x,l=s||c===void 0?0:Math.max(-.7,Math.min(.7,(c-o.root.position.x)*.55));o.lk=f(o.lk||0,l,Math.min(1,e*4)),o.update(e,{talk:s,look:o.lk,cheer:t.cheer,hold:!1}),i.mark(o.root.position.x,o.root.position.z,.42,.36,0,.75,7),s&&(a=o)}this.big&&(this.big.ball.rotation.y=Math.sin(r*.7)*.3,this.big.update(e,t.talk===`auditor`?.55+.25*Math.abs(Math.sin(r*9)):.08,t.talk===`auditor`?.5:0),t.talk===`auditor`&&(a=this.big));let o=this.cam,s=t.shot||`wide`,c=t.k||0,l=this.w/this.h,u=l<1.2?1.5:1,d,p,m,h,g,_,v;if(t.title)d=n.cx-.1+Math.sin(r*.13)*.35,p=1.25,m=n.cz+3.7,h=n.cx-1.05,g=.95,_=n.cz-1,v=34,l<1.2&&(h=n.cx,v=52,g=.3);else if(s===`wide`||!a){let e=Object.keys(n.act).length>4;d=n.cx+(e?.3:.8)-c*.5,p=1.5,m=n.cz+(e?5.9:4.6)*u,h=n.cx,g=.62,_=n.cz,v=34}else{let e=a.root.position,n=a===this.big,r=t.side||1,i=n?4.6:2.15;d=e.x+r*(.55-c*.16)*(n?1.4:1),p=n?1.5:.98,m=e.z+i*(1-c*.06)*u,h=e.x-r*.1,g=n?1.9:.66,_=e.z,v=32}o.fov=v,o.position.set(d,p,m),o.lookAt(h,g,_),o.updateProjectionMatrix(),this.camT.set(n.cx,0,n.cz),Math.random()<e*14*this.look.dust&&i.lit.add(n.cx+n9(-4,4),n9(.3,2.6),n.cz+n9(-3,3),.05,-.03,.02,.012,.012,0,.1,1,.85,.6,.6,6,4);let y=[{x:n.cx-1.8,y:2.3,z:n.cz+2.4,c:r9,i:this.look.sunI<1.5?9:5,d:9,k:1},{x:n.cx+2.2,y:1.8,z:n.cz-1.6,c:i9,i:7,d:6,k:1}];this.lamps(null,this.room.lights.concat(y),e),i.end(e)}shake(e){this.shakeV=Math.min(1,this.shakeV+e*this.shakeOn)}sync(e,t,n,r={}){let i=this.fx,a=this.t;i.begin();let o=(e,n)=>f(e,n,t),s=this.room.lights;this.room.update(e,e.t,n,this.frame),e.players.forEach((t,s)=>{let c=this.plush[s];if(t.gone){c.root.visible=!1;return}let l=o(t.px,t.x),u=o(t.pz,t.z),d=Math.hypot(t.vx,t.vz);c.root.position.set(l,0,u),c.vf=_7(c.vf??t.face,t.face,Math.min(1,n*24)),c.root.rotation.y=1.5708-c.vf,c.setTool(t.save.tool);let f=Math.max(0,1-t.shotT*9);c.update(n,{speed:t.dodge>0?0:d,aimed:t.shotT<.5,hold:!0,kick:f,dodge:t.dodge>0?t.dodge/e.B.player.dodgeTime:0,down:t.down>0,flash:t.hitT<.1?.8:0}),c.root.visible=!(t.inv>0&&t.hitT>.3&&Math.sin(a*28)>.55&&!t.down),i.mark(l,u,.55,.55,0,.5,7),r.showHit||t.inv>0?i.mark(l,u,.24,.24,0,.9,3,0):i.mark(l,u,.22,.22,0,.5,3),d>2&&Math.random()<n*7*this.q.dens&&i.smoke(l,.04,u,1,.22,[.5,.46,.42],.25,.6,.3)});let c=new Set;for(let t of e.enemies){c.add(t.id);let r=this.bots.get(t.id);r||(r=c7(t.type),this.bots.set(t.id,r),this.scene.add(r.root));let a=o(t.px,t.x),s=o(t.pz,t.z),l=r.float?t.h-.1:t.type===`skip`?t.h:0;if(t.enter>0){let e=1-t.enter/1.05;i.mark(a,s,.85,.85,0,e,6),l-=(1-e)**2*1.7,r.root.visible=e>.12}if(r.root.position.set(a,l,s),r.root.rotation.y=1.5708-t.face,l7(r,t,n,e.t),i.mark(a,s,t.r*1.35,t.r*1.35,0,.55*(1-Math.min(.7,l>0?l:0)),7),t.mend){let e=t.mend;Math.random()<n*30&&i.spark(e.x,.7,e.z,1,2,[.5,3,2]),this.link(a,.6,s,e.x,.5,e.z)}t.stun>0&&Math.random()<n*8&&i.spark(a,.8,s,1,1.5,[1,2,3])}for(let[e,t]of this.bots)c.has(e)||(t.root.removeFromParent(),this.bots.delete(e));let l=e.boss;if(l){let t=l.enter>0?1-l.enter/2.2:1,r=l.dead;if(this.bossBot){let s=this.bossBot,c=o(l.px,l.x),u=o(l.pz,l.z);if(s.root.visible=!r,s.root.position.set(c,l.bid===`b_switch`?0:(s.float?.2:0)+(1-t)*6*(l.kind===`boss`)-(l.kind===`mini`?(1-t)**2*3:0),l.bid===`b_switch`?1.3:u),l.bid!==`b_switch`&&(s.root.rotation.y=l.bid===`b_ladle`?0:1.5708-l.face),l.vx=(l.x-l.px)*120,l.vz=(l.z-l.pz)*120,l7(s,l,n,e.t),l.bid===`b_ladle`&&(s.torso.rotation.x=f(s.torso.rotation.x,l.tip?.75:l.act===`pour`?.3:Math.sin(a)*.03,n*4)),l.bid!==`b_switch`&&i.mark(c,u,l.r*1.4,l.r*1.3,0,.7,7),this.fore&&!r){let e=s.seat;this.fore.root.position.set(...e).applyMatrix4(s.torso.matrixWorld),this.fore.root.rotation.y=s.root.rotation.y,this.fore.update(n,{talk:l.act,down:!1})}}if(this.partBots&&this.partBots.forEach((a,s)=>{let c=l.parts[s];a.root.visible=c.hp>0&&!r;let u=o(c.px,c.x),d=o(c.pz,c.z);a.root.position.set(u,c.h+(1-t)*7,d),l7(a,{...l,flash:c.flash,vx:0,vz:0,walk:0},n,e.t),i.mark(u,d,1.7,1.7,0,.75-Math.min(.45,c.h*.15),7),s===(l.parts[0].hp>0?0:1)&&this.fore&&!r&&(this.fore.root.position.set(u,a.root.position.y+2.5,d),this.fore.update(n,{talk:l.act}))}),this.big){let c=this.big,u=o(l.px,l.x),d=o(l.pz,l.z);c.root.visible=!r||!!e.choice,c.root.scale.setScalar(l.r),c.root.position.set(u,l.r*.95+(1-t)*8-(r?.5:0),d),c.roll(l.x-(this.bx??l.x),l.z-(this.bz??l.z),l.r),this.bx=l.x,this.bz=l.z,c.update(n,r?Math.max(.1,1.4-(e.choice?.t||0)*.12-(e.choice?.hold||0)):l.plates?.02:.75+.15*Math.sin(a*3),l.glow),l.flash>0&&c.coreMat.color.setRGB(7,5,3),i.mark(u,d,l.r*1.3,l.r*1.3,0,.8,7),i.flash,s=s.concat({x:u,y:2,z:d,c:c.coreMat.color.clone().multiplyScalar(.25),i:14,d:10,k:1})}this.turrets&&this.turrets.forEach((t,i)=>{let a=e.lasers.find(e=>Math.abs(e.x-l.turrets[i].x)<.1&&Math.abs(e.z-l.turrets[i].z)<.1);t.root.visible=!r,t.root.rotation.y=a?1.5708-a.a:t.root.rotation.y+n*.3,l7(t,{glow:+!!a,ally:e.override>0},n,e.t)})}if(this.fore&&l&&l.dead&&(this.fore.root.position.set(d(l.x,3,e.room.W-3),0,d(l.z+.4,2.5,e.room.H-3)),this.fore.root.rotation.y=0,this.fore.update(n,{cheer:e.t%3<2,talk:!0}),i.mark(this.fore.root.position.x,this.fore.root.position.z,.5,.5,0,.6,7)),this.npc){let t=e.players[0];this.npc.root.rotation.y=Math.atan2(t.x-this.npc.root.position.x,t.z-this.npc.root.position.z),this.npc.update(n,{talk:r.npcTalk}),i.mark(this.npc.root.position.x,this.npc.root.position.z,.5,.5,0,.6,7)}for(let e of this.icons)e.visible=e.userData.e.open,e.rotation.y=a*1.4,e.rotation.x=e.userData.e.mod===`rich`?1.2:0,e.position.y=1.45+Math.sin(a*2.4)*.08;if(this.stat){let t=e.choice;this.stat.forEach(e=>{e.visible=!!t}),t&&(this.lever.rotation.x=-.7+t.hold*1.9,i.mark(t.bx,t.z,1.15,1.15,0,.6+.4*Math.sin(a*5),3),i.mark(t.lx,t.z,1,1,0,.5,3),t.hold>.02&&i.mark(t.bx,t.z,1.4,1.4,0,1-t.hold,4),s=s.concat({x:t.bx,y:1.6,z:t.z,c:o9,i:7,d:6,k:1},{x:t.lx,y:1.6,z:t.z,c:r9,i:7,d:6,k:1}))}let u=e.sphere,p=this.sphere;if(p.root.visible=!!u,u){let t=o(u.px,u.x),r=o(u.pz,u.z),c=u.warn>0?1-u.warn/e.B.sphere.warn:1;p.root.scale.setScalar(u.r),p.root.position.set(t,u.r*.98+(1-c)**2*5,r),c>=1&&p.roll(t-(p.lx??t),r-(p.lz??r),u.r),p.lx=t,p.lz=r,p.update(n,.06+.05*Math.sin(a*8),.4),i.mark(t,r,1.05,1.05,0,c*.85,c<1?0:7),c>=1&&(i.mark(t,r,2.6,2.6,0,.55,5),Math.random()<n*20&&i.spark(t,.08,r,1,2.5)),s=s.concat({x:t,y:1.2,z:r,c:a9,i:12,d:7,k:1})}for(let t of e.shots)t.on&&i.shot(o(t.px,t.x),.52,o(t.pz,t.z),t.kind===`slug`?.2:.11,t.vx,t.vz,{rivet:1,fan:2,slug:3,seeker:4}[t.kind]||1,t.kind===`slug`?2:3);for(let t of e.eshots)if(t.on){let e=o(t.px,t.x),n=o(t.pz,t.z);i.shot(e,.5,n,t.r*1.55,t.vx,t.vz,t.ally?5:0,t.kind===`arc`?1.5:1),t.ally||i.mark(e,n,.62,.62,0,1,5)}let m=0;for(let t of e.tele){let e=t.t/t.T;if(t.kind===`circle`){i.mark(t.x,t.z,t.r,t.r,0,e,0);let r=t.fall;if(r&&r!==`slam`&&r!==`stomp`&&m<16){let a=this.fall[m++];a.visible=!0;let o=r===`slag`?this.pg.glob:r===`rock`?this.pg.rock:r===`crate`?this.pg.crate:this.pg.plate;if(a.geometry!==o&&(a.geometry=o,a.material=r===`slag`?this.moltenBall:q.prop),t.fx!==void 0)a.position.set(f(t.fx,t.x,e),.6+Math.sin(e*3.1416)*3.2,f(t.fz,t.z,e)),Math.random()<n*40&&i.spark(a.position.x,a.position.y,a.position.z,1,.8);else{let n=Math.max(0,(e-.45)/.55);a.position.set(t.x,.45+(1-n*n)*11,t.z),a.visible=n>0,a.rotation.y=t.x*3}}}else{let n=t.x2-t.x,r=t.z2-t.z,a=Math.hypot(n,r)/2;i.mark((t.x+t.x2)/2,(t.z+t.z2)/2,t.show||t.w,a,Math.atan2(r,n)-1.5708,e,1)}}for(;m<16;m++)this.fall[m].visible=!1;for(let t of e.puddles)i.mark(t.x,t.z,t.r,t.r,t.x,Math.min(1,t.t*5)*d((t.life-t.t)/.7,0,1),2);for(let t of e.lasers)i.beam(t.x,t.z,t.a,t.len,t.w,t.live,t.ally);let h=0,g=new Set;for(let t of e.pickups){if(t.k===`washer`){h<90&&(t.life>3||Math.sin(a*20)>0)&&(s9.compose(c9.set(t.x,.16+Math.sin(a*4+t.x*5)*.04,t.z),l9.setFromEuler(u9.set(1.1,a*2.5+t.z,0)),d9),this.wash.setMatrixAt(h++,s9));continue}g.add(t);let n=this.picks.get(t);if(!n){n=new ap;let e=new W(this.pg[t.k],q.prop);if(e.castShadow=!0,n.add(e),t.choice){let e=new W(this.pg.pad,q.prop);e.receiveShadow=!0,n.add(e)}this.picks.set(t,n),this.scene.add(n)}n.position.set(t.x,0,t.z),n.children[0].position.y=.5+Math.sin(a*2.6+t.x)*.08+(t.k in e.B.tools?.15:0),n.children[0].rotation.y=a*1.6,n.children[0].visible=t.life>4||Math.sin(a*16)>0,i.mark(t.x,t.z,.75,.75,a*.5,.75+.25*Math.sin(a*4),3),s=s.concat({x:t.x,y:1,z:t.z,c:o9,i:3,d:3,k:1})}this.wash.count=h,this.wash.instanceMatrix.needsUpdate=!0;for(let[e,t]of this.picks)g.has(e)||(t.removeFromParent(),this.picks.delete(e));if(Math.random()<n*26*this.look.dust*this.q.dens&&i.lit.add(this.camT.x+(Math.random()-.5)*18,1+Math.random()*3,this.camT.z+(Math.random()-.5)*13,.15,-.05,.1,.02,.02,0,.1,1,.85,.6,.5,5,4),e.zi===2&&Math.random()<n*10&&i.lit.add(Math.random()*e.room.W,.1,Math.random()*e.room.H,n9(-.3,.3),n9(.6,1.4),n9(-.3,.3),.025,.01,.2,.4,3.5,1.2,.3,1,2.4,4),e.zi===4&&Math.random()<n*24){let e=this.camT.x+n9(-9,9),t=this.camT.z+n9(-7,7);i.lit.add(e,6,t,0,-7,0,.012,.012,-4,.01,.6,.75,1,.5,.75,1)}this.camera(e,t,n,r),this.lamps(e,s,n),i.end(n)}link(e,t,n,r,i,a){for(let o=0;o<3;o++){let o=Math.random();this.fx.lit.add(f(e,r,o),f(t,i,o)+n9(-.06,.06),f(n,a,o),0,0,0,.06,.02,0,1,.4,2.6,1.7,.9,.09,4)}}camera(e,t,n,r){let i=e.players.filter(e=>!e.down&&!e.gone),a=i.length?i:[e.players[0]],o=0,s=0;for(let e of a)o+=f(e.px,e.x,t),s+=f(e.pz,e.z,t);o/=a.length,s/=a.length;let c=a.length===1?1.5:0,l=Math.cos(a[0].face)*c,u=Math.sin(a[0].face)*c;if(e.sphere){let t=e.sphere.x-o,n=e.sphere.z-s,r=Math.hypot(t,n)||1;l=l*.5+t/r*1.4,u=u*.5+n/r*1.4}e.boss&&!e.boss.dead&&(l=d((e.boss.x-o)*.4,-4,4),u=d((e.boss.z-s)*.4,-3,3)),this.leadX=f(this.leadX||0,l,Math.min(1,n*2.2)),this.leadZ=f(this.leadZ||0,u,Math.min(1,n*2.2));let p=o+this.leadX,m=s+this.leadZ,h=this.w/this.h,g=a.length>1?Math.max(Math.abs(a[0].x-a[1].x),Math.abs(a[0].z-a[1].z)*1.6):0,_=(e.boss?17.5:14)+Math.max(0,g-9)*.75;h<1.45&&(_*=1.45/h*.92),this.dist=this.snap?_:f(this.dist,_,Math.min(1,n*2));let v=this.dist*Math.tan(.349),y=v*h,b=e.room,x=Math.min(y-1.5,b.W/2),S=Math.min(v/.82-.8,b.H/2);p=d(p,x,b.W-x),m=d(m,S-(e.boss?2:.3),b.H-S+2.4);let C=p-this.camT.x,w=m-this.camT.z,T=Math.hypot(C,w);if(this.snap)this.camT.set(p,0,m),this.snap=!1;else if(T>.25){let e=Math.min(1,n*6.5)*(T-.25)/T;this.camT.x+=C*e,this.camT.z+=w*e}this.shakeV=Math.max(0,this.shakeV-n*1.9);let E=this.shakeV**2*.45,D=this.t*38;this.cam.fov=40,this.cam.position.set(this.camT.x+Math.sin(D)*E,this.dist*.819,this.camT.z+this.dist*.574+Math.cos(D*1.3)*E),this.cam.lookAt(this.camT.x+Math.sin(D)*E,.3,this.camT.z+Math.cos(D*1.3)*E),this.cam.updateProjectionMatrix()}lamps(e,t,n){let r=this.camT,i=this.q.lights,a=t.concat(this.fx.lights);if(e&&e.zi===4){let e=this.plush[0].root.position;a.push({x:e.x,y:1.9,z:e.z+.8,c:r9,i:9,d:8,k:1})}for(let e of a)e.w=e.i*e.k*d(1.6-Math.hypot(e.x-r.x,e.z-r.z)/11,0,1);a.sort((e,t)=>t.w-e.w),this.pool.forEach((e,t)=>{let n=t<i?a[t]:null;n&&n.w>.05?(e.position.set(n.x,n.y,n.z),e.color.copy(n.c),e.intensity=n.w*2.2,e.distance=n.d):e.intensity=0});let o=e&&(e.zi===4||e.room.dark)&&!e.choice;if(this.sun.intensity=f(this.sun.intensity,o&&e.zi!==4?this.look.sunI*.3:this.look.sunI,.05),e&&e.zi===4){let e=this.plush[0].root.position,t=this.plush[0].vf||0;this.lamp.intensity=f(this.lamp.intensity,95,.1),this.lamp.position.set(e.x-Math.cos(t)*.7,2.7,e.z-Math.sin(t)*.7),this.lamp.target.position.set(e.x+Math.cos(t)*5,.2,e.z+Math.sin(t)*5),this.lamp.shadow.autoUpdate=!0}else this.lamp.intensity=0,this.lamp.shadow.autoUpdate=!1}render(e){if(this.t+=e,this.frame++,s8.time.value=this.t,this.stop)return;let t=this.r.shadowMap;t.autoUpdate=!0,this.r.info.reset(),this.composer.render(e)}},n9=(e,t)=>e+Math.random()*(t-e),r9=new U(`#ffd6a0`),i9=new U(`#bcd4ff`),a9=new U(`#ff5a2a`),o9=new U(`#7fffe0`),s9=new _s,c9=new B,l9=new ea,u9=new lc,d9=new B(1,1,1),f9=class{constructor(e){this.set=e,this.ready=!1,this.buf={},this.last={},this.music=null,this.lvl=0,this.pend=null}async load(){try{let e=new URL(`./assets/audio/`,location.href).href;this.meta=await(await fetch(e+`audio.json`)).json(),this.raw=await(await fetch(e+`sfx.mp3`)).arrayBuffer(),this.base=e}catch{this.meta=null}}start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{});return}if(!this.meta)return;let e=self.AudioContext||self.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`});t.resume?.().catch(()=>{}),this.out=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-5,n.ratio.value=12,n.attack.value=.002,n.release.value=.12,this.out.connect(n).connect(t.destination),this.bus={};for(let e of[`music`,`sfx`,`voice`,`menu`])this.bus[e]=t.createGain(),this.bus[e].connect(this.out);if(this.duck=t.createGain(),this.duck.connect(this.bus.music),this.verb=t.createConvolver(),this.verbG=t.createGain(),this.verbG.gain.value=.22,this.send=t.createGain(),this.send.connect(this.verb).connect(this.verbG).connect(this.bus.sfx),this.space(0),this.vol(),this.decode(),this.ready=!0,this.pend){let e=this.pend;this.pend=null,this.play(...e)}}async decode(){let e=Object.entries(this.meta.sfx);for(let[t,n]of e)this.buf[t]=[],await Promise.all(n.v.map(async([e,n],r)=>{try{this.buf[t][r]=await this.ctx.decodeAudioData(this.raw.slice(e,e+n))}catch{}}))}vol(){if(!this.ctx)return;let e=this.set;e.master/100;let t=e=>(e/100)**1.6;this.out.gain.value=t(e.master),this.bus.music.gain.value=t(e.music)*.8,this.bus.sfx.gain.value=t(e.sfx),this.bus.voice.gain.value=t(e.voice)*1.1,this.bus.menu.gain.value=t(e.menu)}space(e){if(!this.ctx)return;let t=[.7,1.4,1.1,.5,2.8][e]||1,n=this.ctx.sampleRate*t|0,r=this.ctx.createBuffer(2,n,this.ctx.sampleRate);for(let t=0;t<2;t++){let i=r.getChannelData(t),a=0;for(let t=0;t<n;t++){let r=(Math.random()*2-1)*Math.exp(-t/n*5.5);a+=(r-a)*(e===3?.6:.3),i[t]=a}}this.verb.buffer=r}sfx(e,t={}){if(!this.ready)return null;let n=this.meta.sfx[e],r=this.buf[e];if(!n||!r?.length)return null;let i=this.ctx.currentTime,a=t.gap??.035;if(i-(this.last[e]||-9)<a)return null;this.last[e]=i;let o=r[(t.i??Math.floor(Math.random()*r.length))%r.length];if(!o)return null;let s=this.ctx.createBufferSource();s.buffer=o,s.playbackRate.value=(t.rate||1)*(t.fix?1:1+(Math.random()-.5)*.12);let c=this.ctx.createGain();c.gain.value=n.g*(t.gain??1),s.connect(c);let l=c;if(t.pan){let e=this.ctx.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,t.pan)),c.connect(e),l=e}return l.connect(this.bus[t.bus||`sfx`]),(t.bus||`sfx`)===`sfx`&&!t.dry&&l.connect(this.send),s.start(),s}at(e,t,n,r={}){let i=this.ear||{x:0,z:0},a=t-i.x,o=n-i.z,s=Math.hypot(a,o);return this.sfx(e,{...r,pan:a/12,gain:(r.gain??1)/(1+(s/9)**2)})}say(e,t){if(!this.set.speech||!this.ready)return;let n=this.ctx.currentTime;if(n<(this.sayT||0))return;let r=this.meta.sfx[`say_`+e];if(!r)return;let i=this.sfx(`say_`+e,{bus:`voice`,i:t%r.v.length,fix:1,gap:0});return i&&(this.sayT=n+i.buffer.duration+2.2,this.dip(i.buffer.duration)),t%r.v.length}dip(e){let t=this.duck.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(.6,n,.06),t.setTargetAtTime(1,n+e,.3)}async play(e,t=0){if(!this.ready){this.pend=[e,t];return}if(this.cur===e){this.level(t);return}this.cur=e;let n=this.music;if(this.music=null,n){let e=this.ctx.currentTime;for(let t of n.l)t.g.gain.cancelScheduledValues(e),t.g.gain.setTargetAtTime(0,e,.25),t.s.stop(e+1.6)}let r=this.meta.music[e];if(r)try{let n=await Promise.all(Array.from({length:r[1]},async(t,n)=>this.ctx.decodeAudioData(await(await fetch(`${this.base}${e}_${n}.mp3`)).arrayBuffer())));if(this.cur!==e)return;let i=this.ctx.currentTime+.08,a={len:r[0],t0:i,l:n.map((e,t)=>{let n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,n.loopStart=.2,n.loopEnd=.2+r[0];let a=this.ctx.createGain();return a.gain.value=0,n.connect(a).connect(this.duck),n.start(i,.2),{s:n,g:a}})};this.music=a,this.lvl=-1,this.level(t,!0)}catch{this.cur=null}}level(e,t){if(e=Math.max(0,Math.min(2,e)),!this.music||e===this.lvl)return;this.lvl=e;let n=this.ctx.currentTime,r=this.music.len/16,i=t?n:this.music.t0+Math.ceil((n-this.music.t0)/r*2)*r/2;this.music.l.forEach((r,a)=>{let o=this.music.l.length===1?1:a===0?[1,.8,.65][e]:+(a<=e);r.g.gain.cancelScheduledValues(n),r.g.gain.setTargetAtTime(o,Math.max(n,i),t?.5:.12)})}hush(){if(this.cur=null,this.music){let e=this.ctx.currentTime;for(let t of this.music.l)t.g.gain.setTargetAtTime(0,e,.4),t.s.stop(e+2.5);this.music=null}}loop(e,t,n=0){if(!this.ready)return;this.loops||={};let r=this.loops[e];if(!r){let n=this.buf[e]?.[0];if(!n||t<.01)return;let i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,i.loopStart=.2,i.loopEnd=4.2;let a=this.ctx.createGain();a.gain.value=0,i.connect(a).connect(this.bus.sfx),i.start(0,.2),r=this.loops[e]={s:i,q:a,m:this.meta.sfx[e].g}}r.q.gain.setTargetAtTime(t*r.m,this.ctx.currentTime,.12),e===`hum`&&r.s.playbackRate.setTargetAtTime(1+t*.9,this.ctx.currentTime,.2)}still(){for(let e in this.loops||{})this.loop(e,0)}},p9={up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],fire:[`KeyJ`,`Mouse0`],dodge:[`Space`,`KeyK`],map:[`Tab`,`KeyM`],pause:[`Escape`,`KeyP`]},m9={up:[`ArrowUp`],down:[`ArrowDown`],left:[`ArrowLeft`],right:[`ArrowRight`],fire:[`Period`,`Numpad0`],dodge:[`Slash`,`NumpadDecimal`]},h9={fire:[0,7],dodge:[1,5],map:[8],pause:[9]},g9={up:`Walk up`,down:`Walk down`,left:`Walk left`,right:`Walk right`,fire:`Fire`,dodge:`Dodge roll`,map:`Map and bag`,pause:`Pause`},_9={Mouse0:`Left click`,Mouse2:`Right click`,Mouse1:`Middle click`,Space:`Space`,Escape:`Esc`,ArrowUp:`Up`,ArrowDown:`Down`,ArrowLeft:`Left`,ArrowRight:`Right`,Period:`.`,Slash:`/`,Comma:`,`,Tab:`Tab`,Enter:`Enter`,ShiftLeft:`Shift`,ControlLeft:`Ctrl`},eS=e=>_9[e]||e.replace(/^Key|^Digit/,``).replace(`Numpad`,`Num `),tS=e=>[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`L3`,`R3`,`Up`,`Down`,`Left`,`Right`][e]||`Button `+e,nS=class{constructor(e,t){this.cv=e,this.set=t,this.down=new Set,this.hit=new Set,this.device=matchMedia(`(pointer:coarse)`).matches?`touch`:`keys`,this.mouse={x:0,y:0,t:-9},this.padPrev={},this.onDevice=()=>{},this.toggle=[!1,!1],this.rebind=null,this.touch={sx:0,sy:0,id:null,x:0,y:0,fire:!1,dodge:!1,tap:null},addEventListener(`keydown`,e=>{if(this.rebind){e.preventDefault(),e.stopPropagation();let t=this.rebind;this.rebind=null,t({key:e.code})}else e.target.tagName!==`INPUT`&&([`Tab`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),this.dev(`keys`),e.repeat||(this.down.add(e.code),this.hit.add(e.code)),this.onKey?.(e))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>{this.down.clear(),this.toggle=[!1,!1],this.onBlur?.()}),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&Math.abs(e.movementX)+Math.abs(e.movementY)>0&&(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.t=performance.now(),this.dev(`keys`))}),addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`){if(this.rebind){let e=this.rebind;this.rebind=null,t.preventDefault(),t.stopPropagation(),e({key:`Mouse`+t.button});return}this.mouse.x=t.clientX,this.mouse.y=t.clientY,this.mouse.t=performance.now(),t.target===e&&(this.down.add(`Mouse`+t.button),this.hit.add(`Mouse`+t.button))}else this.dev(`touch`)},!0),addEventListener(`pointerup`,e=>{e.pointerType===`mouse`&&this.down.delete(`Mouse`+e.button)}),addEventListener(`contextmenu`,e=>e.preventDefault())}dev(e){e!==this.device&&(this.device=e,this.onDevice(e))}keys(e=0,t=!1){return e?m9:{...t?{...p9,up:[`KeyW`],down:[`KeyS`],left:[`KeyA`],right:[`KeyD`]}:p9,...this.set.keys||{}}}pads(){return[...navigator.getGamepads?.()||[]].filter(e=>e&&e.connected&&e.mapping!==void 0&&e.axes.length>=2)}btn(e,t){let n=e.buttons[t];return n?n.pressed||n.value>.4:!1}padEdge(e,t){let n=e.index+`:`+t,r=this.btn(e,t),i=this.padPrev[n];return this.padNow||={},this.padNow[n]=r,r&&!i}endFrame(){let e={};for(let t of this.pads())for(let n=0;n<t.buttons.length;n++)e[t.index+`:`+n]=this.btn(t,n);this.padPrev=e,this.hit.clear(),this.touch.dodge=!1}read(e,t,n,r){let i=this.set,a=t>1,o=this.keys(e,a),s=e=>(o[e]||[]).some(e=>this.down.has(e)),c=+!!s(`right`)-!!s(`left`),l=+!!s(`down`)-!!s(`up`),u=s(`fire`),d=(o.dodge||[]).some(e=>this.hit.has(e)),f=null;e===0&&this.hit.has(`Mouse2`)&&(d=!0);let p=this.pads(),m=a?p.length>1?p[e]:e===1?p[0]:null:p[0];if(m){let e={...h9,...i.pad||{}},t=i.deadzone/100,n=m.axes[0],r=m.axes[1],o=Math.hypot(n,r);if(o>t){let e=Math.min(1,(o-t)/(1-t)*1.15)/o;c=n*e,l=r*e,a||this.dev(`pad`)}let s=e=>m.buttons[e]?.pressed;s(12)&&(l=-1),s(13)&&(l=1),s(14)&&(c=-1),s(15)&&(c=1),m.buttons.some(e=>e.pressed)&&!a&&this.dev(`pad`),e.fire.some(e=>this.btn(m,e))&&(u=!0),e.dodge.some(e=>this.padEdge(m,e))&&(d=!0);let p=m.axes[2]||0,h=(m.axes[3]||0)*(i.invertAim?-1:1);Math.hypot(p,h)>Math.max(.3,t)&&i.aim!==`facing`&&(f=Math.atan2(h,p),i.aim===`twin`&&(u=!0))}if(e===0&&!a||e===0&&this.device===`touch`){let e=this.touch;if(e.id!==null){let t=Math.hypot(e.x,e.y);if(t>.16){let n=Math.round(Math.atan2(e.y,e.x)/.7854)*.7854,r=Math.min(1,t*1.3);c=Math.cos(n)*r,l=Math.sin(n)*r}e.tap=null}e.fire&&(u=!0),e.dodge&&(d=!0)}if(e===0&&this.device===`keys`&&i.aim!==`facing`&&n){let e=this.down.has(`Mouse0`),t=performance.now()-this.mouse.t<1600;if(e||i.aim===`twin`||t&&this.mouseAim){let e=r(this.mouse.x,this.mouse.y);e&&(f=Math.atan2(e.z-n.z,e.x-n.x))}this.hit.has(`Mouse0`)&&(this.mouseAim=!0),this.hit.has(`KeyJ`)&&(this.mouseAim=!1)}if(i.fire===`toggle`){let t=u;t&&!this[`fw`+e]&&(this.toggle[e]=!this.toggle[e]),this[`fw`+e]=t,u=this.toggle[e]}return(i.fire===`auto`||i.oneHand)&&(u=!0),{mx:c,mz:l,fire:u,dodge:d,aim:f,lock:i.lock&&i.fire===`hold`&&!i.oneHand}}pressed(e){let t=this.keys(0),n={...h9,...this.set.pad||{}};return(t[e]||[]).some(e=>this.hit.has(e))||this.pads().some(t=>(n[e]||[]).some(e=>this.padEdge(t,e)))}rumble(e,t,n){if(this.set.rumble){for(let r of this.pads())r.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:n,strongMagnitude:e,weakMagnitude:t}).catch?.(()=>{});this.device===`touch`&&navigator.vibrate?.(Math.min(60,n*.5))}}},rS=globalThis.foundry,iS={},aS=e=>`foundrynine.`+e,oS={app:!!rS,async load(e){if(rS)return rS.load(e);for(let t of[aS(e),aS(e)+`.bak`])try{let e=JSON.parse(localStorage.getItem(t));if(e)return e}catch{}return iS[e]||null},async save(e,t){if(iS[e]=t,rS)return rS.save(e,t);try{let n=localStorage.getItem(aS(e));return n&&localStorage.setItem(aS(e)+`.bak`,n),localStorage.setItem(aS(e),JSON.stringify(t)),!0}catch{return!1}},async clear(e){if(delete iS[e],rS)return rS.save(e,null);try{localStorage.removeItem(aS(e)),localStorage.removeItem(aS(e)+`.bak`)}catch{}},async mods(){return rS?rS.mods():[]},window(e){rS?.window(e)},quit(){rS?.quit()},flags(e){rS?.flags(e)}},sS={v:1,quality:`auto`,scale:100,win:`full`,fps:`screen`,bright:100,shake:100,flash:!0,shadows:!0,master:80,music:70,sfx:85,voice:85,menu:70,speech:!0,subs:`medium`,hints:!0,markers:!0,hit:!1,aim:`auto`,fire:`hold`,lock:!0,assist:`normal`,oneHand:!1,deadzone:18,sens:100,invertAim:!1,rumble:!0,touchSize:100,leftHanded:!1,tapWalk:!1,keys:null,pad:null};function cS(e,t){if(t&&typeof t==`object`&&!Array.isArray(t))for(let n in t)n!==`__proto__`&&(e[n]&&typeof e[n]==`object`&&!Array.isArray(e[n])&&typeof t[n]==`object`?cS(e[n],t[n]):e[n]=t[n]);return e}var $=(e,t={},...n)=>{let r=document.createElement(e);for(let e in t){let n=t[e];n!=null&&n!==!1&&(e===`class`?r.className=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e===`style`?r.style.cssText=n:r.setAttribute(e,n===!0?``:n))}for(let e of n.flat(9))e!=null&&e!==!1&&r.append(e.nodeType?e:document.createTextNode(e));return r},lS=e=>Math.round(e).toLocaleString(`en-US`),uS=e=>`./assets/ui/${e}.jpg`,dS={shift:[`Shift`,`The full story: five places, 55 rooms, one way home.`],endless:[`Overtime`,`Rooms without end. A great machine every ten.`],bossrush:[`Boss Rush`,`All ten great machines, one after another.`],rush:[`Rush Order`,`Five minutes. Highest score wins.`]},fS={easy:[`Easy`,`More seams, later bell, slower shots.`],normal:[`Normal`,`Two seams a life. Aimed where you are.`],hard:[`Hard`,`One seam. Machines lead their shots and flank.`],brutal:[`Brutal`,`They dodge, gang up and fire back when scrapped.`]},pS={rivet:[`Rivet gun`,`Fast and straight. Good at everything.`],fan:[`Fan riveter`,`Wide spread, short reach.`],slug:[`Slug hammer`,`Slow, heavy, goes through machines.`],seeker:[`Seeker spool`,`Threads that bend toward machines.`]},mS=(e,t=()=>``)=>$(`div`,{class:`holes`},Array.from({length:e},(e,n)=>$(`i`,{class:t(n)}))),hS=class{constructor(e){this.g=e,this.root=document.getElementById(`ui`),this.stack=[],this.mem={},this.toasts=$(`div`,{id:`toast`}),this.pops=[],this.popN=0;let t=this.root;this.hud=this.mkHud(),this.hud.style.display=`none`,this.radioEl=$(`div`,{id:`radio`,style:`display:none`}),this.touchEl=this.mkTouch(),this.cross=$(`div`,{id:`cross`,style:`display:none`}),this.layer=$(`div`),t.append(this.hud,this.cross,this.touchEl,this.radioEl,this.layer,this.toasts);for(let e=0;e<18;e++){let e=$(`div`,{class:`pop`,style:`display:none`});this.hud.append(e),this.pops.push({e,t:9})}}sfx(e){this.g.audio.sfx(e,{bus:`menu`,fix:1})}show(e,t,n={}){this.layer.replaceChildren(t),this.name=e,this.el=t,this.opt=n,t.addEventListener(`pointerover`,e=>{let t=e.target.closest?.(`[data-f]`);t&&e.pointerType===`mouse`&&this.focus(t,!0)}),t.addEventListener(`click`,e=>{let t=e.target.closest?.(`[data-f]`);t&&!t.hasAttribute(`disabled`)&&(this.focus(t,!0),this.act(t,e))});let r=this.items(),i=r.find(t=>t.dataset.k===this.mem[e]);this.focus(i||r.find(e=>e.dataset.first!==void 0)||r[0],!0),document.body.classList.toggle(`play`,!1)}close(){this.layer.replaceChildren(),this.name=``,this.el=null,this.cur=null}items(){return this.el?[...this.el.querySelectorAll(`[data-f]`)].filter(e=>e.offsetParent!==null):[]}focus(e,t){e&&e!==this.cur&&(this.cur?.classList.remove(`foc`),this.cur=e,e.classList.add(`foc`),this.name&&(this.mem[this.name]=e.dataset.k),t||(this.sfx(`ui_move`),e.scrollIntoView({block:`nearest`,inline:`nearest`})),e._foc?.())}act(e,t){if(!e||e.hasAttribute(`disabled`))this.sfx(`ui_back`);else if(this.g.audio.start(),this.sfx(e.dataset.s||`ui_ok`),e.classList.add(`press`),setTimeout(()=>e.classList.remove(`press`),110),e._set){e.getBoundingClientRect();let n=t&&t.clientX&&t.target.closest(`.arrow`)?.dataset.d===`-1`;if(t&&e._slide&&t.target.closest(`.slots`)){let n=e.querySelector(`.slots`).getBoundingClientRect();e._slide((t.clientX-n.left)/n.width)}else e._set(n?-1:1,!0)}else e._go?.()}nav(e){if(!this.el)return;let t=this.items();if(!t.length)return;if(!this.cur||!t.includes(this.cur)){this.focus(t[0]);return}if(e===`ok`)return this.act(this.cur);if(this.cur._ud&&(e===`up`||e===`down`))return this.cur._ud(e===`up`?1:-1);if(e===`back`){this.opt.back&&(this.sfx(`ui_back`),this.opt.back());return}if(this.cur._set&&(e===`left`||e===`right`)){this.cur._set(e===`left`?-1:1),this.sfx(`ui_slide`);return}let n=this.cur.getBoundingClientRect(),r=(n.left+n.right)/2,i=(n.top+n.bottom)/2,a=null,o=1e9;for(let s of t){if(s===this.cur)continue;let t=s.getBoundingClientRect(),c=(t.left+t.right)/2,l=(t.top+t.bottom)/2,u=c-r,d=l-i,f,p;if(e===`up`||e===`down`){if(f=e===`up`?n.top-t.top:t.top-n.top,Math.abs(t.top-n.top)<6)continue;p=Math.max(0,Math.max(t.left-n.right,n.left-t.right))+Math.abs(t.left-n.left)*.1}else if(f=e===`left`?-u:u,p=Math.abs(d)*5,Math.abs(d)>Math.max(n.height,t.height)*.7)continue;if(f<=3)continue;let m=f+p*1.2;m<o&&(o=m,a=s)}a&&this.focus(a)}btn(e,t,n,r={}){let i=$(`button`,{class:`btn`+(r.on?` on`:``),"data-f":!0,"data-k":e,"data-first":r.first,disabled:r.off,tabindex:-1,"data-s":r.s},t,r.sub&&$(`small`,{},r.sub));return i._go=n,i._foc=r.foc,i}pic(e,t,n,r,i={}){let a=$(`button`,{class:`pic`+(i.sq?` sq`:``)+(i.sel?` sel`:``)+(i.lock?` lock`:``),"data-f":!0,"data-k":e,tabindex:-1},$(`img`,{src:uS(t),alt:``,loading:`eager`}),$(`span`,{},i.lock?`Locked`:n));return a._go=r,a._foc=i.foc,a}title(){let e=this.g,t=e.slot.run,n=$(`div`,{class:`card`},mS(11,t=>`f`.repeat(+(t>(e.prog.reached||0)*2))),$(`div`,{class:`body`},$(`h1`,{},`Foundry`,$(`br`),`Nine`),$(`p`,{class:`dim`},`Time card ${e.slotN}. Dask, M. Engineer.`),t?this.btn(`go`,`Clock back in`,()=>e.resume(),{first:!0,sub:`${dS[t.mode][0]}, ${e.D.zones[t.zi].name}, ${lS(t.score)}`}):this.btn(`go`,`Clock in`,()=>e.quick(),{first:!0}),this.btn(`new`,`Loadout`,()=>this.loadout()),this.btn(`goals`,`Goals`,()=>this.goals()),this.btn(`hi`,`High scores`,()=>this.scores()),this.btn(`slots`,`Time cards`,()=>this.slots()),this.btn(`set`,`Settings`,()=>this.settings(0,()=>this.title())),this.btn(`cred`,`Credits`,()=>this.credits()),oS.app&&this.btn(`quit`,`Quit`,()=>this.confirm(`Leave the foundry?`,`Your card is saved.`,`Quit`,()=>oS.quit(),()=>this.title()))),mS(11));this.show(`title`,$(`div`,{class:`scr title`},n))}loadout(){let e=this.g,t=e.load,n=e.prog,r=$(`p`,{class:`note`}),i=e=>()=>{r.textContent=e},a=()=>{e.saveSys(),e.titleOutfit(),this.loadout()},o=(e,...t)=>$(`div`,{class:`row`},$(`h3`,{},e),$(`div`,{class:`pics`},t)),s=t=>t!==`bossrush`||e.unlocked(`mode:bossrush`),c=$(`div`,{class:`scr load dimbg`},$(`div`,{class:`card`},mS(22),$(`div`,{class:`body`},$(`div`,{class:`keys-row`,style:`justify-content:space-between`},$(`h2`,{},`Loadout`),r),o(`Job`,Object.keys(dS).map(e=>this.pic(`m`+e,`mode_`+e,dS[e][0],()=>{s(e)?(t.mode=e,a()):this.sfx(`ui_back`)},{sel:t.mode===e,lock:!s(e),foc:i(s(e)?dS[e][1]:`Stop Big Tare to unlock Boss Rush.`)}))),t.mode===`shift`&&o(`Start at`,e.D.zones.map((e,r)=>this.pic(`z`+r,`zone_`+r,e.name,()=>{r<=(n.reached||0)?(t.zone=r,a()):this.sfx(`ui_back`)},{sel:t.zone===r,lock:r>(n.reached||0),foc:i(r>(n.reached||0)?`Reach this place to start here.`:e.sub+`.`)}))),o(`Difficulty`,Object.keys(fS).map(e=>this.pic(`d`+e,`diff_`+e,fS[e][0],()=>{t.diff=e,a()},{sel:t.diff===e,foc:i(fS[e][1])}))),o(`Tool`,Object.keys(pS).map(e=>this.pic(`t`+e,`tool_`+e,pS[e][0],()=>{t.tool=e,a()},{sel:t.tool===e,foc:i(pS[e][1])}))),o(`Vest`,Object.keys(u5).map(n=>{let r=e.unlocked(`outfit:`+n),o=e.D.goals.find(e=>e.unlock===`outfit:`+n);return this.pic(`o`+n,`outfit_`+n,u5[n].name,()=>{r?(t.outfit=n,a()):this.sfx(`ui_back`)},{sq:1,sel:t.outfit===n,lock:!r,foc:i(r?u5[n].name:o?o.name+`: `+o.desc+`.`:``)})})),o(`Players`,this.pic(`p1`,`play_1`,`Mina`,()=>{t.players=1,a()},{sel:t.players===1,foc:i(`One player.`)}),this.pic(`p2`,`play_2`,`Mina and Vesper`,()=>{t.players=2,a()},{sel:t.players===2,foc:i(`Second player: arrow keys, full stop to fire, slash to dodge, or a controller.`)}))),$(`div`,{class:`body`,style:`flex:none;padding-top:0;display:grid;grid-template-columns:1fr 1fr 2fr;gap:.6em`},this.btn(`back`,`Back`,()=>this.title(),{s:`ui_back`}),this.btn(`seed`,t.seed?`Seed `+t.seed:`Random rooms`,()=>this.seed()),this.btn(`go`,`Punch in`,()=>e.begin(),{first:!0})),mS(22))),l=this.el?.querySelector(`.load .body`)?.scrollTop||0;this.show(`loadout`,c,{back:()=>this.title()}),c.querySelector(`.body`).scrollTop=l}seed(){let e=this.g,t=e.load.seed||``,n=$(`div`,{class:`big`,style:`min-height:1.1em`},t||`Random`),r=e=>{t=(t+e).slice(0,8),n.textContent=t};this.show(`seed`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},`Room seed`),$(`p`,{class:`dim`},`The same number makes the same rooms, so two players can race.`),n,$(`div`,{style:`display:grid;grid-template-columns:repeat(5,1fr);gap:.3em`},`1234567890`.split(``).map(e=>this.btn(`n`+e,e,()=>r(e)))),this.btn(`rnd`,`Use random rooms`,()=>{e.load.seed=``,e.saveSys(),this.loadout()}),this.btn(`ok`,`Use this seed`,()=>{e.load.seed=t,e.saveSys(),this.loadout()},{first:!0})),mS(11))),{back:()=>this.loadout()})}goals(){let e=this.g,t=e.prog.stats,n=e.D.goals.map(n=>{let r=n.stat===`keepsakes`?(t.keep||[]).length:t[n.stat]||0,i=e.prog.goals[n.id],a=Math.min(1,r/n.n),o=n.unlock?.startsWith(`outfit:`)&&n.unlock.slice(7);return $(`button`,{class:`goal`+(i?` done`:``),"data-f":!0,"data-k":n.id,tabindex:-1},o?$(`img`,{src:uS(`outfit_`+o),alt:``}):$(`div`,{class:`gi`},i?`Done`:Math.floor(a*100)+`%`),$(`div`,{},$(`b`,{},n.name),n.desc+`.`,o?` Unlocks the `+u5[o].name+` vest.`:n.unlock?` Unlocks Boss Rush.`:``),$(`div`,{class:`slots`},Array.from({length:10},(e,t)=>$(`i`,{class:t<Math.floor(a*10)?`p`:``}))))}),r=Object.keys(e.prog.goals).length,i=e.D.story.keepsakes.map(e=>(t.keep||[]).includes(e.id)?`${e.name}: ${e.note}`:null).filter(Boolean);this.show(`goals`,$(`div`,{class:`scr wide over`},$(`div`,{class:`card`},mS(22),$(`div`,{class:`body`},$(`h2`,{},`Goals: ${r} of ${n.length}`),$(`p`,{class:`dim`},`Played ${(t.playHours||0).toFixed(1)} hours. `,i.length?i.join(` `):`Five keepsakes are hidden behind cracked walls.`),$(`div`,{class:`scroll`},n),this.btn(`back`,`Back`,()=>this.title(),{s:`ui_back`})),mS(22))),{back:()=>this.title()})}scores(e=this.g.load.mode){let t=this.g.sys.scores[e]||[];this.show(`scores`,$(`div`,{class:`scr wide over`},$(`div`,{class:`card`},mS(22),$(`div`,{class:`body`},$(`h2`,{},`High scores`),$(`div`,{class:`tabs`},Object.keys(dS).map(t=>this.btn(`t`+t,dS[t][0],()=>this.scores(t),{on:t===e,first:t===e}))),$(`div`,{class:`scroll`},$(`table`,{},$(`tr`,{},[``,`Name`,`Score`,`Reached`,`Level`,`Date`].map(e=>$(`th`,{},e))),t.length?t.map((e,t)=>$(`tr`,{},[t+1,e.name,lS(e.score),e.where,fS[e.diff][0],e.date].map(e=>$(`td`,{},e)))):$(`tr`,{},$(`td`,{colspan:6},`No cards stamped yet.`)))),this.btn(`back`,`Back`,()=>this.title(),{s:`ui_back`})),mS(22))),{back:()=>this.title()})}slots(){let e=this.g;this.show(`slots`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},`Time cards`),$(`p`,{class:`dim`},`Each card keeps its own shift, goals and vests. The game saves at every door and keeps a backup.`),[1,2,3].map(t=>{let n=e.slots[t],r=n?.run;return $(`div`,{style:`display:grid;grid-template-columns:7em 1fr 6.5em;gap:.5em;align-items:stretch`},$(`img`,{src:n?.thumb||uS(`zone_`+(r?.zi??0)),style:`width:7em;height:100%;object-fit:cover;`+(n?``:`filter:brightness(.25)`),alt:``}),this.btn(`s`+t,`Card `+t,()=>{e.useSlot(t),this.title()},{on:t===e.slotN,first:t===e.slotN,sub:n?`${Object.keys(n.prog.goals).length} goals, ${r?e.D.zones[r.zi].name+`, `+lS(r.score):`no open shift`}`:`Empty`}),this.btn(`d`+t,`Erase`,()=>this.confirm(`Erase card ${t}?`,`Its shift, goals and vests will be gone.`,`Erase`,()=>{e.eraseSlot(t),this.slots()},()=>this.slots()),{off:!n}))}),this.btn(`back`,`Back`,()=>this.title(),{s:`ui_back`})),mS(11))),{back:()=>this.title()})}confirm(e,t,n,r,i){this.show(`confirm`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},e),$(`p`,{},t),this.btn(`no`,`Stay`,i,{first:!0,s:`ui_back`}),this.btn(`yes`,n,r)),mS(11))),{back:i}),this.mem.confirm=null}credits(){let e=this.g,t=$(`div`,{},e.D.story.credits.map((e,t)=>$(`div`,{class:t?``:`t`,style:`position:static;`+(t?``:`font:800 2.6em/1 Saira`)},e||`\xA0`)),$(`div`,{style:`position:static;font-size:.8em`},`Voices: eSpeak NG (GPL) was used as a tool to render the machine lines. Fonts and Three.js licences are in the assets folder.`));this.show(`credits`,$(`div`,{class:`scr wide over`},$(`div`,{class:`card`},mS(22),$(`div`,{class:`body`},$(`div`,{class:`cred`},t),this.btn(`back`,`Back`,()=>e.toTitle(),{s:`ui_back`})),mS(22))),{back:()=>e.toTitle()}),this.cred={d:t,y:0}}settings(e,t){let n=this.g,r=n.set,i=[`Picture`,`Sound`,`Controls`,`Help`],a=e=>{n.applySet(e)},o=(e,t,n,i,o)=>{let s=$(`span`,{style:`min-width:6.5em;text-align:center`}),c=$(`span`),l=()=>{s.textContent=(i.find(t=>t[0]===r[e])||i[0])[1],e===`subs`&&(c.style.cssText=`font:500 ${{small:.8,medium:1,large:1.45}[r[e]]}em Barlow`,c.textContent=`Soup.`)},u=$(`button`,{class:`set`,"data-f":!0,"data-k":e,tabindex:-1},$(`div`,{},$(`b`,{},t),n),$(`div`,{class:`val`},e===`subs`&&c,$(`span`,{class:`arrow`,"data-d":-1},`‹`),s,$(`span`,{class:`arrow`,"data-d":1},`›`)));return u._set=t=>{let n=i.findIndex(t=>t[0]===r[e]);n=(n+t+i.length)%i.length,r[e]=i[n][0],l(),a(),o?.()},l(),u},s=(e,t,n,r)=>o(e,t,n,[[!0,`On`],[!1,`Off`]],r),c=(e,t,n,i=0,o=100,s=10)=>{let c=Math.round((o-i)/s),l=$(`div`,{class:`slots`}),u=$(`span`,{style:`min-width:3em;text-align:right`}),d=()=>{l.replaceChildren(...Array.from({length:c},(t,n)=>$(`i`,{class:n<Math.round((r[e]-i)/s)?`p`:``}))),u.textContent=r[e]+`%`},f=$(`button`,{class:`set`,"data-f":!0,"data-k":e,tabindex:-1},$(`div`,{},$(`b`,{},t),n),$(`div`,{class:`val`},l,u));return f._set=(t,n)=>{r[e]=Math.min(o,Math.max(i,r[e]+t*s)),n&&r[e]===o&&t>0&&f._w&&(r[e]=i),f._w=r[e]===o,d(),a(!0)},f._slide=t=>{r[e]=i+Math.round(Math.min(1,Math.max(0,t))*c)*s,d(),a(!0)},d(),f},l=(e,t)=>{let i=()=>t?{...h9,...r.pad||{}}[e]?.map(tS).join(` or `):{...p9,...r.keys||{}}[e].map(eS).join(` or `),o=$(`span`,{},i()),s=$(`button`,{class:`set`,"data-f":!0,"data-k":(t?`p`:`k`)+e,tabindex:-1},$(`div`,{},$(`b`,{},g9[e])),$(`div`,{class:`val`},o));return s._go=()=>{o.textContent=t?`Press a button`:`Press a key`;let s=s=>{t?(r.pad||={},r.pad[e]=[s.pad]):(s.key!==`Escape`||e===`pause`)&&(r.keys||={},r.keys[e]=e===`pause`?[...new Set([`Escape`,s.key])]:[s.key]),o.textContent=i(),n.input.hit.clear(),a()};t?n.padBind=s:n.input.rebind=s},s},u=[[o(`quality`,`Detail`,`Auto picks one and keeps play smooth.`,[[`auto`,`Auto`],[`4K`,`4K`],[`1440p`,`1440p`],[`1080p`,`1080p`],[`laptop`,`Laptop`]],()=>n.reQ()),c(`scale`,`Drawing size`,`Lower is faster.`,50,100,10),oS.app&&o(`win`,`Window`,`A framed window reloads the game. Your card is safe.`,[[`full`,`Full screen`],[`border`,`Borderless`],[`window`,`Window`]],()=>{n.saveSys(),oS.window(r.win)}),o(`fps`,`Frame limit`,oS.app?`No limit needs a restart.`:`Browsers follow the screen.`,[[`screen`,`Screen`],[`30`,`30`],[`60`,`60`],[`120`,`120`],...oS.app?[[`free`,`No limit`]]:[]],()=>oS.flags({free:r.fps===`free`})),c(`bright`,`Brightness`,``,60,160,10),c(`shake`,`Screen shake`,``,0,100,20),s(`flash`,`Flashes`,`Hit flashes and danger glow.`),s(`shadows`,`Shadows`,``)],[c(`master`,`Everything`,``),c(`music`,`Music`,``),c(`sfx`,`Effects`,``),c(`voice`,`Voices`,``),c(`menu`,`Menus`,``),s(`speech`,`Machine speech`,`Warnings are also written.`)],[o(`aim`,`Aiming`,`Auto: J fires where you face, a click faces the pointer.`,[[`auto`,`Auto`],[`facing`,`Facing only`],[`twin`,`Always pointer or stick`]]),o(`fire`,`Fire button`,``,[[`hold`,`Hold`],[`toggle`,`Tap on and off`],[`auto`,`Always fire`]]),s(`lock`,`Hold aim while firing`,`Your feet keep moving, your aim stays.`),o(`assist`,`Aim help`,``,[[`off`,`Off`],[`normal`,`Normal`],[`strong`,`Strong`]]),s(`oneHand`,`One-hand play`,`Walk with one hand. Firing is automatic.`),c(`deadzone`,`Stick dead zone`,``,6,42,4),s(`invertAim`,`Flip aim stick`,`Up aims down.`),s(`rumble`,`Vibration`,``),c(`touchSize`,`Touch button size`,``,70,150,10),s(`leftHanded`,`Swap touch sides`,``),s(`tapWalk`,`Tap to walk`,`Tap the floor and Mina walks there.`),$(`h3`,{style:`margin:.7em 0 .2em`},`Keys`),Object.keys(g9).map(e=>l(e)),$(`h3`,{style:`margin:.7em 0 .2em`},`Controller`),[`fire`,`dodge`,`map`,`pause`].map(e=>l(e,1)),this.btn(`rk`,`Reset all controls`,()=>{r.keys=r.pad=null;for(let e of[`aim`,`fire`,`lock`,`assist`,`deadzone`,`invertAim`,`oneHand`])r[e]=sS[e];a(),this.settings(2,t)})],[o(`subs`,`Subtitle size`,``,[[`small`,`Small`],[`medium`,`Medium`],[`large`,`Large`]]),s(`hints`,`Hints`,`Short tips the first time.`),s(`markers`,`Off-screen markers`,`Arrows point to doors and the sphere.`),s(`hit`,`Always show hit area`,`The small ring is all that can be hit.`),$(`p`,{class:`dim`},oS.app?`Mods: put .json files in the mods folder at %APPDATA%\\FoundryNine\\mods. They can change any number, room list or line. `+(n.modN?n.modN+` loaded.`:`None loaded.`):`Mods work in the Windows app.`)]];this.show(`settings`+e,$(`div`,{class:`scr wide over`},$(`div`,{class:`card`},mS(22),$(`div`,{class:`body`},$(`h2`,{},`Settings`),$(`div`,{class:`tabs`},i.map((n,r)=>this.btn(`tab`+r,n,()=>this.settings(r,t),{on:r===e,first:r===e}))),$(`div`,{class:`scroll`},u[e]),this.btn(`back`,`Back`,t,{s:`ui_back`})),mS(22))),{back:t})}pause(){let e=this.g;this.show(`pause`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11,t=>e.run.holes[t]?``:`f`),$(`div`,{class:`body`},$(`h2`,{},`On a break`),$(`p`,{class:`dim`},`${e.D.zones[e.run.zi].name}, ${e.spec.name}. The card was saved at the last door.`),this.btn(`res`,`Back to work`,()=>e.unpause(),{first:!0}),this.btn(`map`,`Map and bag`,()=>this.map()),this.btn(`re`,`Restart this room`,()=>e.retryRoom()),this.btn(`set`,`Settings`,()=>this.settings(0,()=>this.pause())),this.btn(`quit`,`Save and leave`,()=>e.leaveRun())),mS(11))),{back:()=>e.unpause()})}map(){let e=this.g,t=e.run,n=$(`canvas`,{width:560,height:380,style:`width:100%;max-height:27vh;object-fit:contain;background:#2B2F36`}),r=t.players[0];this.show(`map`,$(`div`,{class:`scr side`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},e.spec.name),$(`p`,{class:`dim`},e.D.zones[e.spec.zi].name),n,$(`hr`,{class:`rule`}),$(`h3`,{},`Bag`),$(`div`,{class:`pics`,style:`margin:.4em 0`},$(`div`,{class:`pic sq`},$(`img`,{src:uS(`tool_`+r.tool)}),$(`span`,{},`Level `+(r.lvl+1))),$(`p`,{style:`flex:1;margin:0`},pS[r.tool][0]+`. `+pS[r.tool][1],$(`br`),r.boots?`Boots: ${r.boots*5}% faster.`:`No boots yet.`)),$(`hr`,{class:`rule`}),t.mode===`shift`&&$(`div`,{class:`map`},e.D.zones.map((e,n)=>$(`div`,{class:`z`},$(`b`,{},e.name),$(`div`,{class:`hs`},e.rooms.map((e,r)=>$(`i`,{class:n<t.zi||n===t.zi&&r<t.step?`p`:n===t.zi&&r===t.step?`n`:``})))))),$(`div`,{style:`flex:1`}),this.btn(`back`,`Back to work`,()=>e.unpause(),{s:`ui_back`})),mS(11))),{back:()=>e.unpause()}),this.drawMap(n,e.world)}drawMap(e,t){let n=e.getContext(`2d`),r=t.room,i=Math.min(540/r.W,360/r.H),a=(560-i*r.W)/2,o=(380-i*r.H)/2;n.fillStyle=`#2B2F36`,n.fillRect(0,0,560,380);for(let e=0;e<r.grid.length;e++){let t=e%r.W,s=e/r.W|0,c=r.grid[e],l=r.floor[e];n.fillStyle=c===3?`#0b0c0e`:c===2?`#a07a4a`:c&&c!==8?`#EFE6D2`:l>0&&l<5?`#4a5058`:l===5||l===6?`#b8431c`:`#363b43`,n.fillRect(a+t*i,o+s*i,i+.5,i+.5)}for(let e of r.exits)n.fillStyle=e.open?`#7fe0c6`:`#F0643C`,n.fillRect(a+(e.x-(e.nz?1.5:.3))*i,o+(e.z-(e.nx?1.5:.3))*i,(e.nz?3:.6)*i,(e.nx?3:.6)*i);n.fillStyle=`#F0643C`;for(let e of t.enemies)n.fillRect(a+(e.x-.4)*i,o+(e.z-.4)*i,.8*i,.8*i);n.fillStyle=`#7fe0c6`;for(let e of t.players)n.fillRect(a+(e.x-.5)*i,o+(e.z-.5)*i,i,i)}over(){let e=this.g,t=e.run,n=e.D.balance.difficulty[t.diff].continues-t.continues,r=t.mode===`shift`&&n>0;this.show(`over`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11,e=>t.holes[e]?``:`f`),$(`div`,{class:`body`},$(`h2`,{},`Out of stuffing`),$(`p`,{class:`dim`},e.D.story.death[t.n%e.D.story.death.length]),$(`div`,{class:`big`},lS(t.score)),r?this.btn(`con`,`Restuff and retry`,()=>e.cont(),{first:!0,sub:n>50?`This room again, with a better tool. The score starts over.`:`${n} left. This room again, a better tool, and a new score.`}):this.btn(`again`,`New shift`,()=>e.finish(()=>e.begin()),{first:!0}),this.btn(`end`,`Stamp out`,()=>e.finish(()=>e.toTitle()))),mS(11)))),this.mem.over=null}result(e){let t=this.g,n=t.run,r=n.stats,i=t.rank(n),a=(e,t)=>$(`tr`,{},$(`td`,{style:`font:500 1em Barlow`},e),$(`td`,{style:`text-align:right`},t)),o=e=>()=>t.finish(e);this.show(`result`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},e?n.mode===`shift`?`Shift over, for good`:`Job done`:`Shift ended`),$(`div`,{class:`big`},lS(n.score)),i&&$(`p`,{},$(`b`,{},`Number ${i} on this PC.`)),$(`table`,{},a(`Time`,(e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`)(n.time)),a(`Rooms cleared`,lS(r.rooms||0)),a(`Machines scrapped`,lS(r.kills||0)),a(`Best overtime pot`,lS(r.bestPot||0)),a(`Best chain`,`x`+(r.bestChain||1)),a(`Seconds beside the sphere`,(r.nearSec||0).toFixed(1)),a(`Continues`,n.continues)),$(`div`,{style:`height:.6em`}),this.btn(`again`,n.mode===`shift`&&e?`Another shift`:`Again`,o(()=>t.begin()),{first:!0}),this.btn(`ti`,e&&n.mode===`shift`?`Credits`:`Title`,o(()=>e&&n.mode===`shift`?this.credits():t.toTitle()))),mS(11)))),this.mem.result=null}signCard(e){let t=this.g,n=(t.sys.name||`MINA`).padEnd(4).slice(0,4).split(``),r=0,i=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 `,a=n.map((e,t)=>{let r=$(`button`,{class:`btn`,"data-f":!0,"data-k":`c`+t,tabindex:-1,"data-first":t===0,style:`font:800 3em/1 Saira;padding:.35em 0;text-align:center;width:1.6em`},n[t]),a=e=>{n[t]=i[(i.indexOf(n[t])+e+37)%37],r.textContent=n[t]===` `?`\xA0`:n[t],this.sfx(`ui_slide`)};return r._go=()=>a(1),r._ud=a,r.classList.add(`nm`),r});this.show(`name`,$(`div`,{class:`scr mid over`},$(`div`,{class:`card`},mS(11),$(`div`,{class:`body`},$(`h2`,{},`Sign the card`),$(`p`,{class:`dim`},`Type, or press up and down on each letter.`),$(`div`,{style:`display:flex;gap:.7em;margin:.6em 0;justify-content:center`},a),this.btn(`ok`,`Stamp it`,()=>{t.sys.name=n.join(``).trim()||`MINA`,e()})),mS(11)))),this.nameKey=e=>{if(/^Key[A-Z]$|^Digit\d$/.test(e)&&r<4)return n[r]=e.slice(-1),a[r].textContent=n[r],this.sfx(`ui_slide`),++r>3?this.focus(this.el.querySelector(`[data-k=ok]`)):this.focus(a[r]),!0;if(e===`Backspace`&&r>0)return r--,this.focus(a[r]),!0},this.mem.name=null}line(e,t,n){let r=this.g.D.story.cast[e];if(this.name!==`scene`){this.lineEl=$(`div`,{class:`line`});let e=$(`button`,{class:`skip`},`Hold to skip`,$(`i`));e.addEventListener(`pointerdown`,()=>{this.g.skipHold=!0}),addEventListener(`pointerup`,()=>{this.g.skipHold=!1}),this.skipBar=e.querySelector(`i`);let t=$(`div`,{class:`scr scene`},this.lineEl,e);t.addEventListener(`pointerdown`,e=>{e.target.closest(`.skip`)||this.g.nextLine()}),this.show(`scene`,t)}this.lineEl.replaceChildren($(`img`,{src:uS(`cast_`+e),alt:``}),$(`div`,{},$(`b`,{},r.name),$(`span`,{},t)))}radio(e,t,n){let r=this.radioEl;t?(r.className=n?`mach`:``,r.replaceChildren($(`img`,{src:uS(`cast_`+e),alt:``}),$(`div`,{},$(`b`,{},this.g.D.story.cast[e].name),$(`span`,{},t))),r.style.display=`flex`):r.style.display=`none`}mkHud(){let e=this.q={};return $(`div`,{id:`hud`},$(`div`,{class:`slip`},e.score=$(`div`,{class:`score`},`0`),e.holes=mS(11,()=>`f`)),$(`div`,{},e.chain=$(`div`,{class:`chain`,style:`visibility:hidden`})),$(`div`,{class:`lives`},$(`img`,{src:uS(`cast_mina`),alt:``}),e.lives=$(`span`,{},`3`),e.seams=$(`div`,{class:`seams`})),e.dial=$(`div`,{class:`dial`},e.dc=$(`canvas`,{width:380,height:204}),e.pot=$(`div`,{class:`pot`})),e.boss=$(`div`,{class:`boss`,style:`display:none`}),e.tag=$(`div`),e.marks=$(`div`),e.info=$(`div`,{class:`info`,style:`display:none`}),e.ban=$(`div`))}mkTouch(){return $(`div`,{id:`touch`},$(`div`,{id:`tbase`},$(`div`,{id:`tknob`})),$(`div`,{class:`tb`,id:`tfire`},`Fire`),$(`div`,{class:`tb`,id:`tdodge`},`Dodge`),$(`div`,{class:`tb`,id:`tpause`},`II`),$(`div`,{class:`tb`,id:`tmap`},`Map`))}popup(e,t,n,r){let i=this.pops[this.popN=(this.popN+1)%18];i.t=0,i.x=e,i.y=t,i.e.textContent=n,i.e.style.display=``,i.e.style.fontSize=r?`2.4em`:``}banner(e,t){let n=$(`div`,{id:`banner`},e,t&&$(`small`,{},t));this.q.ban.replaceWith(n),this.q.ban=n}tag(e,t){let n=$(`div`,{class:`tag`},t,$(`b`,{},e));this.q.tag.replaceWith(n),this.q.tag=n}toast(e,t,n){let r=$(`div`,{},n&&$(`img`,{src:uS(n)}),$(`span`,{},$(`b`,{},e),t));for(this.toasts.append(r),setTimeout(()=>r.remove(),3300);this.toasts.children.length>4;)this.toasts.firstChild.remove()}sync(e,t,n,r){let i=this.q;this.sc===void 0&&(this.sc=t.score),this.sc>t.score&&(this.sc=t.score),this.sc+=(t.score-this.sc)*Math.min(1,n*9);let a=lS(t.score-this.sc<3?t.score:this.sc);a!==this.ls&&(this.ls=a,i.score.textContent=a);let o=Math.max(0,t.lives);o!==this.ll&&(this.ll=o,i.lives.textContent=o);let s=e.players.map(e=>e.seams).join()+e.df.seams;if(s!==this.lsm){this.lsm=s;let t=e.players[0];i.seams.replaceChildren(...Array.from({length:e.df.seams},(e,n)=>$(`i`,{class:n<t.seams?``:`x`})))}let c=t.holes.join(``)+t.step+e.cleared+t.n;c!==this.lh&&(this.lh=c,[...i.holes.children].forEach((n,r)=>{let i=t.holes.length;n.className=r<i?t.holes[r]?``:`miss`:r===i?e.cleared&&e.kind!==`rest`?``:`f now`:`f`}));let l=e.chainMul();l!==this.lm&&(this.lm=l,i.chain.style.visibility=l>1?``:`hidden`,i.chain.textContent=`x`+l),l>1&&(i.chain.style.transform=`scaleX(${Math.max(.45,Math.min(1,e.chainT/1.2))})`);let u=e.cleared&&e.kind!==`rest`?`+`+lS(e.pot):``;u!==this.lp&&(this.lp=u,i.pot.textContent=u,i.pot.className=`pot`+(e.sphere?` hot`:``)),this.dial(i.dc,e),i.dial.style.visibility=e.kind===`rest`?`hidden`:``;let d=e.boss;if(d&&!d.dead){this.lb!==d&&(this.lb=d,i.boss.replaceChildren($(`b`,{},d.name),$(`div`,{class:`bar`},Array.from({length:24},()=>$(`i`)))),i.boss.style.display=``);let e=Math.ceil(d.hp/d.max*24);e!==this.lbn&&(this.lbn=e,[...i.boss.querySelectorAll(`i`)].forEach((t,n)=>{t.className=n<e?``:`o`}))}else this.lb&&(this.lb=null,this.lbn=-1,i.boss.style.display=`none`);for(let e of this.pops)if(e.t<.9){e.t+=n;let t=r(e.x,.9+e.t*1.1,e.y);e.e.style.transform=`translate(${t.x}px,${t.y}px) translate(-50%,-50%) scale(${Math.min(1,.5+e.t*5)})`,e.e.style.left=e.e.style.top=0,e.e.style.opacity=e.t>.6?1-(e.t-.6)/.3:1,e.t>=.9&&(e.e.style.display=`none`)}if(e.kind===`rest`){let t=e.players[0],n=null,r=9;for(let i of e.pickups)if(i.choice){let e=Math.hypot(i.x-t.x,i.z-t.z);e<r&&(r=e,n=i)}let a=n&&r<3.4?n.k:``;if(a!==this.li&&(this.li=a,i.info.style.display=a?``:`none`,a)){let t={boots:[`Boots`,`Walk a little faster.`],seam:[`Needle and thread`,`Sews one seam back.`],life:[`Spare Mina`,`One more life.`]}[a]||pS[a],n=e.players[0].save.tool===a;i.info.replaceChildren($(`b`,{},t[0]),t[1]+(n?` You have it, so it gets stronger.`:``)+` Take one of three.`)}}else this.li&&(this.li=``,i.info.style.display=`none`);let f=[];if(this.g.set.markers){if(e.cleared)for(let t of e.room.exits)t.open&&f.push([t.x,t.z,`#7fe0c6`]);e.sphere&&f.push([e.sphere.x,e.sphere.z,`#F0643C`]),e.choice&&f.push([e.choice.bx,e.choice.z,`#7fe0c6`])}for(;i.marks.children.length<6;)i.marks.append($(`div`,{style:`position:absolute;left:0;top:0;width:1.5em;height:1.5em;clip-path:polygon(100% 50%,0 0,28% 50%,0 100%);display:none`}));[...i.marks.children].forEach((e,t)=>{let n=f[t];if(!n){e.style.display=`none`;return}let i=r(n[0],.5,n[1]),a=innerWidth,o=innerHeight;if(i.x>46&&i.x<a-46&&i.y>46&&i.y<o-46){e.style.display=`none`;return}let s=Math.max(46,Math.min(a-46,i.x)),c=Math.max(69,Math.min(o-46,i.y)),l=Math.atan2(i.y-c,i.x-s);e.style.display=``,e.style.background=n[2],e.style.transform=`translate(${s}px,${c}px) translate(-50%,-50%) rotate(${l}rad)`})}dial(e,t){let n=e.getContext(`2d`),r=t.needle,i=performance.now()/1e3,a=!!t.sphere;n.clearRect(0,0,380,204),n.fillStyle=`#EFE6D2`,n.beginPath(),n.moveTo(14,204),n.lineTo(14,120),n.lineTo(62,44),n.lineTo(130,8),n.lineTo(250,8),n.lineTo(318,44),n.lineTo(366,120),n.lineTo(366,204),n.fill();for(let e=0;e<=12;e++){let t=Math.PI*(1.08-e/12*1.16),r=e>=9;n.save(),n.translate(190,182),n.rotate(-t),n.fillStyle=r?`#F0643C`:`#2a2723`,n.fillRect(158-(e%3?26:38),-(r?6:4),e%3?20:32,r?12:8),n.restore()}let o=a?1+.03*Math.sin(i*30):r+(r>.75?.008*Math.sin(i*40):0),s=Math.PI*(1.08-o*1.16);n.save(),n.translate(190,182),n.rotate(-s),n.fillStyle=a||r>.75?`#d2401a`:`#2a2723`,n.beginPath(),n.moveTo(-26,-9),n.lineTo(124,-3),n.lineTo(124,3),n.lineTo(-26,9),n.fill(),n.restore(),n.fillStyle=`#2a2723`,n.fillRect(175,167,30,30),a&&Math.sin(i*9)>0&&(n.fillStyle=`#F0643C`,n.fillRect(181,173,18,18))}},gS=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),_S={},eC={},tC=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},nC=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return tC(_S,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?eC[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:gS,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete eC[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(eC[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rC=1/120,iC=/^best|^boss\d|^win_|^max_|^nohit|^onecredit|^coopzone|^lift|^bossrush/,aC=e=>String(e).padStart(2,`0`),oC=()=>({v:1,prog:{stats:{},goals:{},reached:0,scenes:{},log:{}},run:null,thumb:null}),sC=new class{constructor(){this.D={balance:gs,enemies:sf,zones:i,bosses:a,story:o,looks:s,goals:c},this.state=`load`,this.acc=0,this.last=0,this.freeze=0,this.slow=0,this.fade=0,this.fadeTo=0,this.time=0,this.radioQ=[],this.stepD=[0,0],this.navT=0,this.skipT=0}async boot(){let e=document.getElementById(`stamp`),t=new Date(`2026-12-25T17:57:42-05:00`);e.textContent=`Last updated ${t.toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`})} ${t.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`})}`;let n=document.getElementById(`ui`),r=$(`div`,{class:`holes`},Array.from({length:16},()=>$(`i`,{class:`f`}))),i=$(`p`,{class:`dim`},`Lighting the furnaces`),a=$(`div`,{class:`scr`,id:`loading`},$(`div`,{class:`card`},$(`div`,{class:`body`},$(`h1`,{},`Foundry Nine`),i),r,$(`div`,{class:`body`,style:`padding:.3em`})));n.append(a);let o=e=>{[...r.children].forEach((t,n)=>{n<e*16&&(t.className=``)})};try{for(let e of await oS.mods())cS(this.D,e),this.modN=(this.modN||0)+1;this.sys={v:1,set:{},scores:{},slot:1,name:`MINA`,load:{},...await oS.load(`system`)||{}},this.set=this.sys.set={...sS,...this.sys.set},this.load=this.sys.load={mode:`shift`,zone:0,diff:`normal`,tool:`rivet`,outfit:`hivis`,players:1,seed:``,...this.sys.load},this.slots={};for(let e of[1,2,3]){let t=await oS.load(`slot`+e);this.slots[e]=t?{...oC(),...t}:null}this.slotN=this.sys.slot||1,this.slot=this.slots[this.slotN]||oC(),o(.1),this.audio=new f9(this.set);let e=document.getElementById(`view`);this.input=new nS(e,this.set),this.view=new t9(e,this.D),await this.audio.load(),o(.2),this.qn=this.pickQ(),await this.view.load(this.qn,e=>o(.2+e*.55)),this.view.applyQ(),this.applySet(),i.textContent=`Warming the machines`,await new Promise(e=>setTimeout(e,30)),await this.warm(),o(1)}catch(e){console.error(e),i.textContent=this.view?.r?`Something did not load. Close other programs and try again.`:`This needs WebGL 2 graphics. Update your graphics driver or browser.`;return}a.remove(),this.ui=new hS(this),this.timeEl=$(`div`,{style:`position:absolute;right:max(1.3em,env(safe-area-inset-right));top:4.2em;font:800 2em/1 Saira;color:#fff3dc;text-shadow:0 0 .3em #000,0 2px 2px #000`}),this.ui.hud.append(this.timeEl),this.applySet(),this.bindTouch(),this.input.onBlur=()=>{this.state===`play`&&document.visibilityState!==void 0&&!this.noBlur&&this.pause()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`play`&&this.pause()}),this.input.onKey=e=>this.key(e),this.input.onDevice=e=>{document.body.classList.toggle(`touch`,e===`touch`),document.body.classList.toggle(`keys`,e===`keys`)},this.input.onDevice(this.input.device),addEventListener(`resize`,()=>this.view.resize()),addEventListener(`pointerdown`,()=>this.audio.start(),!0),addEventListener(`keydown`,()=>this.audio.start(),!0),addEventListener(`popstate`,()=>{this.state===`play`&&(this.pause(),history.pushState(0,``))}),this.toTitle(),requestAnimationFrame(e=>{this.last=e,this.loop(e)})}get prog(){return this.slot.prog}pickQ(){if(this.set.quality!==`auto`)return this.set.quality;let e=``;try{let t=this.view.r.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);e=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}this.gpu=e;let t=Math.min(screen.width,screen.height)*(devicePixelRatio||1);return/swiftshader|llvmpipe|basic render|software/i.test(e)?`laptop`:matchMedia(`(pointer:coarse)`).matches?/Apple/i.test(e)?`1080p`:`laptop`:/RTX|RX ?[6-9]\d{3}|Apple M\d (Pro|Max|Ultra)|Arc/i.test(e)?t>1500?`4K`:`1440p`:/Intel|UHD|Iris|Vega \d\b/i.test(e)?`1080p`:t>1200?`1440p`:`1080p`}async warm(){let e=this.D,t=new N(e,ne(e,{mode:`shift`,diff:`normal`,seed:1}),{seed:5,zi:1,kind:`wave`,name:``,entry:`S`,waves:[[[`stevedore`,1]]],hz:[`belt`,`press`,`slag`,`gate`,`console`,`rock`],secret:!0});for(let n in e.enemies){let e=t.spawn(n);e.enter=0}t.sphere={x:5,z:5,px:5,pz:5,vx:0,vz:0,warn:0,r:.8,t:0,a:0},t.eshot(6,6,1,1),t.fire(t.players[0]),t.laser({x:5,z:5,a:0}),t.telegraph({x:5,z:5,fall:`slag`,fx:1,fz:1}),t.drop(6,6,`boots`),t.puddle(7,7,1,5),this.view.setWorld(t),this.view.fx.explode(6,6),this.view.fx.fluff(6,1,6,3),this.view.sync(t,1,.016),this.view.render(.016),await new Promise(e=>setTimeout(e)),this.warmRoom=this.view.room,this.view.room.group.removeFromParent(),this.view.room=null,this.view.clearWorld(),this.view.fx.clear()}applySet(e){let t=this.set,n=this.view;if(this.audio?.vol(),n){n.shakeOn=t.shake/100,n.flashOn=+!!t.flash;let r=t.scale/100;n.rs!==r&&!e?(n.rs=r,n.resize()):n.rs!==r&&(n.rs=r,clearTimeout(this.rsT),this.rsT=setTimeout(()=>n.resize(),250)),n.sun&&(n.sun.castShadow=t.shadows)}document.documentElement.style.setProperty(`--sub`,{small:`.85em`,medium:`1em`,large:`1.4em`}[t.subs]),document.getElementById(`touch`)?.style.setProperty(`--ts`,t.touchSize/100),document.body.classList.toggle(`left`,t.leftHanded),this.ui&&this.saveSys()}reQ(){let e=this.pickQ();if(e===this.view.qname)return;let t=this.view.q.tex;this.view.setQ(e),this.view.applyQ(),t!==this.view.q.tex&&((e,t,n)=>nC(e,t,n).then(e=>e?.()))(()=>Promise.resolve().then(()=>o8).then(e=>()=>e.loadTextures(this.view.q.tex,this.view.q.aniso)),void 0,import.meta.url),this.view.scale=1}saveSys(){this.sys.slot=this.slotN,oS.save(`system`,this.sys)}saveSlot(){return this.slot.savedAt=Date.now(),this.slots[this.slotN]=this.slot,oS.save(`slot`+this.slotN,this.slot)}useSlot(e){this.slotN=e,this.slot=this.slots[e]||oC(),this.load.zone=Math.min(this.load.zone,this.prog.reached||0),this.unlocked(`outfit:`+this.load.outfit)||(this.load.outfit=`hivis`),this.load.mode===`bossrush`&&!this.unlocked(`mode:bossrush`)&&(this.load.mode=`shift`),this.saveSys(),this.titleOutfit()}eraseSlot(e){oS.clear(`slot`+e),this.slots[e]=null,e===this.slotN&&(this.slot=oC(),this.useSlot(e))}unlocked(e){if(e===`outfit:hivis`)return!0;let t=this.D.goals.find(t=>t.unlock===e);return!t||!!this.prog.goals[t.id]}stageWorld(e){let t=new N(this.D,ne(this.D,{mode:`shift`,diff:`normal`,seed:9}),{seed:40+e,zi:e,kind:`rest`,name:``,entry:`S`,hz:[]});return t.pickups=[],t.stageOnly=!0,t}toTitle(){this.state=`menu`,this.run=null,this.ui.hud.style.display=`none`,this.ui.radio(),this.radioQ=[],this.audio.still(),this.audio.play(`menu`),this.titleSet(),this.ui.title(),this.fade=1,this.fadeTo=0,this.view.grade.uniforms.danger.value=0,this.view.grade.uniforms.hurt.value=0}titleSet(){let e=Math.min(this.prog.reached||0,4);this.view.setStage(this.stageWorld(e),this.D.looks[e],this.load.players>1?[`mina`,`vesper`,`auditor`]:[`mina`,`auditor`],this.load.outfit),this.stK=this.load.outfit+this.load.players+e}titleOutfit(){this.stK!==this.load.outfit+this.load.players+Math.min(this.prog.reached||0,4)&&this.titleSet()}quick(){this.load.mode=`shift`,this.begin()}begin(){let e=this.load,t=e.seed?+e.seed:Math.random()*4294967296>>>0;this.run=ne(this.D,{mode:e.mode,diff:e.diff,seed:t,seedText:e.seed,zone:e.mode===`shift`?Math.min(e.zone,this.prog.reached||0):0,players:e.players,tool:e.tool,tool2:`rivet`}),this.run.snap={},this.saveSys();let n=e.mode===`shift`?this.run.zi===0?`intro`:`z`+this.run.zi:null;n&&!this.prog.scenes[n]?this.scene(n,()=>this.enter()):this.enter()}resume(){this.run=JSON.parse(JSON.stringify(this.slot.run)),this.enter()}enter(e){let t=this.run;this.ui.close(),this.spec=function(e,t){let n=l(t.seed,t.mode,t.zi,t.step,t.n),r=new u(n);if(t.mode===`shift`){let r=e.zones[t.zi],i=r.rooms[t.step],a=l(t.seed,`secret`,t.zi)%4+1,o=[...r.hz,...i.hz||[]];return{seed:n,zi:t.zi,kind:i.kind||`wave`,name:i.name,waves:i.waves,boss:i.boss,entry:i.boss?`S`:t.entry,mod:i.kind?``:t.mod,hz:o,secret:t.step===a,tier:i.kind||t.step<7?0:1,only:i.kind||((e,t)=>e.rooms[t+1]&&e.rooms[t+1].kind)(r,t.step)?`plain`:null,final:i.boss===`b_auditor`}}if(t.mode===`bossrush`){let r=ie(e)[t.n];return r.rest?{seed:n,zi:r.zi,kind:`rest`,name:`Breather`,entry:`S`,hz:e.zones[r.zi].hz}:{seed:n,zi:r.zi,kind:r.mini?`mini`:`boss`,name:e.bosses[r.boss].name,boss:r.boss,entry:`S`,hz:e.zones[r.zi].hz}}let i=t.n,a=Math.floor(i/5)%5,o=Math.floor(i/25),s=Math.floor(i/4)*(t.mode===`rush`?1.2:.8);if(t.mode===`endless`&&i%10==9){let t=[`m_tallow`,`b_tare`,`m_gauge`,`b_double`,`m_stoker`,`b_ladle`,`m_clerk`,`b_switch`,`m_watch`,`b_auditor`][Math.floor(i/10)%10],r=Math.floor(Math.floor(i/10)%10/2);return{seed:n,zi:r,kind:t[0]===`m`?`mini`:`boss`,name:e.bosses[t].name,boss:t,entry:`S`,hz:e.zones[r].hz,tier:o*3}}let c=e.zones[a].rooms.filter(e=>e.waves),d=c[Math.min(c.length-1,Math.max(0,r.i(0,3)+Math.floor(i/6)))],f=JSON.parse(JSON.stringify(d.waves)).slice(0,t.mode===`rush`?2:3);i>20&&f.push([[r.pick([`courier`,`bellows`,`welder`,`bulwark`]),2]]);let p=i>12?[r.pick([`belt`,`press`,`slag`,`gate`,`rock`])]:[];return{seed:n,zi:a,kind:`wave`,name:`Room ${i+1}`,waves:f,entry:t.entry,mod:t.mod,hz:[...new Set([...e.zones[a].hz,...p])],tier:Math.min(9,s),secret:!1}}(this.D,t),t.assist={off:0,normal:this.input.device===`touch`?.3:.16,strong:.42}[this.set.assist],this.keepRun=JSON.stringify(t),this.world=new N(this.D,t,this.spec),this.view.setWorld(this.world,[this.load.outfit]),this.state=`play`,this.acc=0,this.fade=1,this.fadeTo=0,document.body.classList.add(`play`),this.ui.hud.style.display=``,this.ui.radio(),this.radioQ=[],this.noInput=.12,e||(this.slot.run=JSON.parse(this.keepRun),this.thumbT=40,this.saveSlot());let n=this.D.zones[this.spec.zi];this.ui.tag(this.spec.name,t.mode===`shift`?`${n.name}, room ${t.step+1} of 11`:n.name),this.world.boss&&setTimeout(()=>{this.world?.boss&&this.ui.banner(this.world.boss.name,this.world.boss.title)},700),this.audio.space(this.spec.zi),this.music(!0);let r=t.mode===`shift`&&this.D.story.radio[t.zi+`-`+t.step];if(r)for(let e of r)this.radio(...e,1.1);this.hints()}music(e){let t=this.world;t&&(t.boss&&!t.boss.dead?this.audio.play(`boss`):t.kind===`rest`?this.audio.play(`rest`):t.boss?.dead&&!t.choice?this.audio.play(t.zone.id,0):t.boss||this.audio.play(t.zone.id,t.sphere||t.needle>.82?2:t.cleared?1:+!!t.enemies.length))}hints(){if(!this.set.hints)return;let e=this.run,t=this.prog;t.hints||={};let n={move:{keys:`WASD to walk. J or left click to fire. Space to roll.`,pad:`Left stick to walk. A to fire. B to roll.`,touch:`Slide the left thumb to walk. Hold Fire.`}[this.input.device],pot:`The pot grows while you stay. Walk out of a door to keep it.`,press:`Machines can be lured under a press.`,slag:`Dark crust is safe to cross. It glows before it melts.`,console:`Stand on the green square to turn the guns around.`,signs:`The sign on a door shows the next room: washers pay more, a tool brings a tool, a bell is quiet.`},r=e=>{t.hints[e]||(t.hints[e]=1,this.radio(`otto`,n[e],2.2,1))};e.mode===`shift`&&e.step===0&&e.zi===0&&r(`move`),this.world.room.presses.length&&r(`press`),e.zi===2&&this.spec.zi===2&&r(`slag`),this.world.room.consoles.length&&r(`console`),this.hintSay=r}radio(e,t,n=0){this.radioQ.push({who:e,text:t,t:-n})}stepRadio(e){let t=this.radioQ[0];if(!t)return;let n=t.t;t.t+=e,(n<0&&t.t>=0||n===0)&&(this.ui.radio(t.who,t.text,t.mach),t.mach||this.audio.sfx(`v_`+t.who,{bus:`voice`,fix:1}),t.t=Math.max(t.t,.001)),t.t>1.7+t.text.length*.045&&(this.radioQ.shift(),(!this.radioQ[0]||this.radioQ[0].t<0)&&this.ui.radio(),this.radioQ[0]&&(this.radioQ[0].t=Math.max(-.2,this.radioQ[0].t)))}leaveRoom(){let e=this.world,t=this.run;this.commit();let n=this.prog.log[e.zone.id]||={t:0,n:0,hits:0};n.t+=e.t,n.n++,n.hits+=e.hits,t.chain=0,t.zi;let r=function(e,t,n,r){return t.entry=re[n.side]||`S`,t.mod=n.mod||``,t.n++,t.mode===`shift`?(t.holes.push(+!!r),t.step++,t.step>=e.zones[t.zi].rooms.length?(t.zi++,t.step=0,t.holes=[],t.zoneHits=0,t.entry=`S`,t.mod=``,t.zi>=e.zones.length?(t.won=!0,`end`):`zone`):`room`):(t.holes.push(+!!r),t.holes.length>11&&(t.holes=[t.holes.at(-1)]),t.mode===`bossrush`?t.n>=ie(e).length?(t.won=!0,`end`):(t.zi=ie(e)[t.n].zi,t.entry=`S`,`room`):(t.zi=Math.floor(t.n/5)%5,`room`))}(this.D,t,e.exit,e.cleared);t.mode===`shift`&&t.zi>(this.prog.reached||0)&&t.zi<5&&(this.prog.reached=t.zi),t.mode===`endless`&&(t.stats.bestEndless=t.n),this.state=`trans`,this.fadeTo=1,this.after=()=>{if(r===`end`)this.win();else{if(r===`zone`){this.commit();let e=`z`+t.zi;if(this.slot.run=JSON.parse(JSON.stringify(t)),!this.prog.scenes[e]){this.scene(e,()=>this.enter());return}}this.enter()}}}commit(){let e=this.prog.stats,t=this.run,n=t.stats;t.snap||={},n.playHours=t.time/3600,t.mode===`shift`&&!t.continues&&(n.bestShift=t.score),t.mode===`rush`&&(n.bestRush=t.score);for(let r in n)r===`keep`?e.keep=[...new Set([...e.keep||[],...n.keep])]:iC.test(r)?e[r]=Math.max(e[r]||0,n[r]):(e[r]=(e[r]||0)+n[r]-(t.snap[r]||0),t.snap[r]=n[r]);for(let t of this.D.goals)if(!this.prog.goals[t.id]&&(t.stat===`keepsakes`?(e.keep||[]).length:e[t.stat]||0)>=t.n){this.prog.goals[t.id]=Date.now();let e=t.unlock?.startsWith(`outfit:`)&&t.unlock.slice(7);this.ui.toast(t.name,t.unlock?` New: `+(e?`a vest`:`Boss Rush`):` Goal stamped`,e?`outfit_`+e:null),this.audio.sfx(`goal`,{bus:`menu`,fix:1})}this.saveSlot()}retryRoom(){this.run=JSON.parse(this.keepRun),this.run.lives=Math.max(0,this.run.lives),this.enter(!0)}cont(){let e=this.run.continues,t=this.run.stats,n=this.run.snap,r=this.run.time;this.run=JSON.parse(this.keepRun);let i=this.D.balance.difficulty[this.run.diff];Object.assign(this.run,{continues:e+1,stats:t,snap:n,time:r,score:0,nextLife:0,lives:i.lives,chainN:0});for(let e of this.run.players)e.seams=i.seams,e.lvl=Math.min(4,e.lvl+1);this.enter()}pause(){this.state===`play`&&(this.state=`pause`,this.audio.still(),this.audio.sfx(`ui_open`,{bus:`menu`}),this.ui.pause())}unpause(){this.state=`play`,this.ui.close(),document.body.classList.add(`play`),this.noInput=.12,this.last=performance.now()}leaveRun(){this.commit(),this.toTitle()}rank(e){let t=(this.sys.scores[e.mode]||[]).filter(t=>t.score>=e.score).length;return e.score>0&&t<10?t+1:0}finish(e){let t=this.run,n=()=>{this.slot.run=null,this.saveSlot(),this.saveSys(),this.run=null,e()};t&&this.rank(t)&&!t.signed?this.ui.signCard(()=>{t.signed=1;let e=this.sys.scores[t.mode]||=[],r=new Date;e.push({name:this.sys.name,score:t.score,diff:t.diff,where:t.mode===`shift`?t.won?`Home`:this.D.zones[Math.min(4,t.zi)].name:t.mode===`bossrush`?t.won?`All ten`:`Machine ${t.n+1}`:`Room ${t.n+1}`,date:`${r.getFullYear()}-${aC(r.getMonth()+1)}-${aC(r.getDate())}`}),e.sort((e,t)=>t.score-e.score),e.length=Math.min(10,e.length),this.audio.sfx(`stamp`,{bus:`menu`}),n()}):n()}win(){this.ui.radio(),this.radioQ=[];let e=this.run,t=e.stats;e.won=!0,e.mode===`shift`&&(t[`win_`+e.diff]=1,!e.continues&&e.startZone===0&&(t.onecredit=1)),e.mode===`bossrush`&&(t.bossrush=1,e.time<720&&(t.bossrushFast=1)),this.commit(),this.state=`result`,this.fadeTo=0,this.ui.hud.style.display=`none`,this.audio.still(),this.audio.play(`victory`),this.view.stage||(this.view.setStage(this.stageWorld(0),this.D.looks[0],[`mina`,`otto`],this.load.outfit),this.stK=``),this.ui.result(!0)}lose(){this.commit(),this.state=`result`,this.audio.still(),this.audio.hush(),this.audio.sfx(`gameover`,{fix:1}),this.ui.radio(),this.radioQ=[],this.run.mode===`shift`?this.ui.over():this.ui.result(!1)}scene(e,t){let n=this.D.story.scenes[e];this.prog.scenes[e]=1,this.ui.hud.style.display=`none`,this.ui.radio(),this.radioQ=[],this.audio.still();let r=[...new Set(n.lines.map(e=>e[0]))];e===`end`&&!r.includes(`auditor`)&&r.sort((e,t)=>[`delver`,`barnaby`,`otto`,`mina`,`vesper`,`prickle`,`hoot`].indexOf(e)-[`delver`,`barnaby`,`otto`,`mina`,`vesper`,`prickle`,`hoot`].indexOf(t));let i=n.set===`dawn`?0:this.D.zones.findIndex(e=>e.id===n.set),a=n.set===`dawn`?{...this.D.looks[0],sun:`#ffb070`,sunI:6,dir:[-7,4.2,6],sky:`#ffd0a0`,bg:`#e8b088`,fog:`#e8b890`,tint:[1.05,1,.93],exp:1.2}:this.D.looks[i];this.view.setStage(this.stageWorld(i),a,r,this.load.outfit),this.audio.play(e===`end`?`victory`:`rest`),this.sc={S:n,i:-1,t:0,done:t,id:e},this.state=`scene`,this.fade=1,this.fadeTo=0,this.nextLine()}nextLine(){let e=this.sc;if(!e||e.i>=0&&e.t<.18)return;if(e.i++,e.t=0,e.i>=e.S.lines.length){this.endScene();return}let[t,n]=e.S.lines[e.i];if(e.who=t,e.len=1.5+n.length*.055,this.ui.line(t,n),t===`auditor`){let e=Object.values(this.D.story.scenes).flatMap(e=>e.lines).filter(e=>e[0]===`auditor`);this.audio.sfx(`aud_`+e.findIndex(e=>e[1]===n),{bus:`voice`,fix:1})}else this.audio.sfx(`v_`+t,{bus:`voice`,fix:1})}endScene(){let e=this.sc;e&&(this.sc=null,this.skipHold=!1,this.skipT=0,this.state=`trans`,this.fadeTo=1,this.after=e.done)}key(e){let t=e.code;if(this.state===`play`||this.ui.nameKey&&this.ui.name===`name`&&this.ui.nameKey(t))return;if(this.state===`scene`){!e.repeat&&[`Enter`,`Space`,`KeyJ`].includes(t)&&this.nextLine();return}let n={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Enter:`ok`,Space:`ok`,KeyJ:`ok`,Escape:`back`,Backspace:`back`}[t];n&&(!e.repeat||n!==`ok`&&n!==`back`)&&(this.ui.nav(n),this.state!==`play`&&this.input.hit.clear())}padNav(e){let t=this.input;for(let n of t.pads()){if(this.padBind){let e=n.buttons.findIndex((e,r)=>t.padEdge(n,r));if(e>=0){let n=this.padBind;this.padBind=null,n({pad:e}),t.dev(`pad`);return}continue}if(this.state===`scene`){t.padEdge(n,0)&&this.nextLine(),this.skipPad=!!t.btn(n,1);continue}let r=n.axes[0],i=n.axes[1],a=t.btn(n,12)||i<-.6?`up`:t.btn(n,13)||i>.6?`down`:t.btn(n,14)||r<-.6?`left`:t.btn(n,15)||r>.6?`right`:null;if(this.navT-=e,a&&(t.dev(`pad`),a===this.navD?this.navT<=0&&(this.ui.nav(a),this.navT=.1):(this.ui.nav(a),this.navT=.36)),this.navD=a,t.padEdge(n,0)){t.dev(`pad`),this.audio.start(),this.ui.nav(`ok`);return}if(t.padEdge(n,1)){this.ui.nav(`back`);return}if(this.state===`pause`&&t.padEdge(n,9)){this.unpause();return}}}bindTouch(){let e=this.input.touch,t=e=>document.getElementById(e),n=this.view.r.domElement,r=t(`tbase`),i=t(`tknob`);n.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`||this.state!==`play`)return;let i=this.set.leftHanded?t.clientX>innerWidth*.5:t.clientX<innerWidth*.5;if(this.set.tapWalk&&!(i&&t.clientY>innerHeight*.45)){let n=this.view.floor(t.clientX,t.clientY);n&&(e.tap=n)}else i&&e.id===null&&(e.id=t.pointerId,e.sx=t.clientX,e.sy=t.clientY,e.x=e.y=0,r.style.cssText=`display:block;left:${e.sx}px;top:${e.sy}px`,n.setPointerCapture?.(t.pointerId))}),n.addEventListener(`pointermove`,t=>{if(t.pointerId!==e.id)return;let n=t.clientX-e.sx,r=t.clientY-e.sy,a=Math.hypot(n,r),o=a>56?56/a:1;e.x=n*o/56,e.y=r*o/56,i.style.transform=`translate(${n*o}px,${r*o}px)`});let a=t=>{t.pointerId===e.id&&(e.id=null,e.x=e.y=0,r.style.display=`none`,i.style.transform=``)};addEventListener(`pointerup`,a),addEventListener(`pointercancel`,a);let o=t(`tfire`);o.addEventListener(`pointerdown`,t=>{e.fire=!0,o.classList.add(`a`),o.setPointerCapture?.(t.pointerId)});for(let t of[`pointerup`,`pointercancel`])o.addEventListener(t,()=>{e.fire=!1,o.classList.remove(`a`)});t(`tdodge`).addEventListener(`pointerdown`,()=>{e.dodge=!0}),t(`tpause`).addEventListener(`pointerdown`,()=>this.pause()),t(`tmap`).addEventListener(`pointerdown`,()=>this.openMap())}openMap(){this.state===`play`&&(this.state=`pause`,this.audio.still(),this.audio.sfx(`ui_open`,{bus:`menu`}),this.ui.map())}tapMove(e){let t=this.world,n=t.players[0],r=this.input.touch.tap;if(!r||Math.hypot(e.mx,e.mz)>.1){Math.hypot(e.mx,e.mz)>.1&&(this.input.touch.tap=null);return}if(Math.hypot(r.x-n.x,r.z-n.z)<.3){this.input.touch.tap=null;return}let i=r.x-n.x,a=r.z-n.z;if(!t.los(n.x,n.z,r.x,r.z)){t.bfs(t.fdist,[r]);let e=t.room,o=Math.floor(n.x),s=Math.floor(n.z),c=t.fdist[s*e.W+o]??9999;for(let[r,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=o+r,d=s+l;if(u<0||d<0||u>=e.W||d>=e.H)continue;let f=t.fdist[d*e.W+u];f<c&&(c=f,i=u+.5-n.x,a=d+.5-n.z)}}let o=Math.hypot(i,a)||1;e.mx=i/o,e.mz=a/o}loop(e){requestAnimationFrame(e=>this.loop(e));let t=this.set.fps,n=t===`30`?33:t===`60`?16.2:t===`120`?8:0;if(e-this.last<n)return;let r=e-this.last;this.last=e,this.frame(Math.min(.1,r/1e3),r)}frame(e,t=e*1e3){let n=this.input,r=this.view;this.time+=e,this.state!==`play`&&this.padNav(e);let i=this.fadeTo>this.fade?1:-1;if(this.fade=Math.max(0,Math.min(1,this.fade+i*e*(i>0?7:4))),i<0&&this.fade<this.fadeTo&&(this.fade=this.fadeTo),this.state===`trans`&&this.fade>=1){let e=this.after;this.after=null,this.state=`wait`,e?.()}let a=this.world;this.state===`play`?this.play(e):this.state===`scene`?this.sceneStep(e):this.state===`power`?this.power(e):r.stage?r.stageSync(e,{title:this.state===`menu`||this.state===`result`,cheer:this.state===`result`&&this.run?.won}):a&&r.room&&r.sync(a,1,this.state===`pause`?0:e*.5,{});let o=r.grade.uniforms;if(o.fade.value=this.fade,o.bright.value=this.set.bright/100*(this.dimK??1),this.ui.cred&&this.ui.name===`credits`){let t=this.ui.cred;t.y+=e*38;let n=t.d.parentElement;if(n){let e=n.clientHeight;t.y>t.d.offsetHeight+e&&(t.y=0),t.d.style.transform=`translateY(${e-t.y}px)`}}this.stepRadio(this.state===`play`?e:0),r.render(e),this.tune(t),this.thumbT&&this.state===`play`&&--this.thumbT<=0&&this.thumb(),n.endFrame()}tune(e){if(document.hidden||e>400||this.state===`load`||(this.avg=(this.avg??16)+(e-(this.avg??16))*.04,this.tn=(this.tn||0)+1,this.tn<90))return;let t=this.view,n=t.scale,r=this.set.fps===`30`?40:20.5;if(this.avg>r){if((n=Math.max(.6,n-.1))===t.scale&&this.set.quality===`auto`&&t.qname!==`laptop`){let e=[`4K`,`1440p`,`1080p`,`laptop`],n=e[e.indexOf(t.qname)+1];t.setQ(n),t.scale=1,t.applyQ(),this.tn=-120,this.avg=16;return}}else this.avg<17.4&&n<1&&this.tn>900&&(n=Math.min(1,n+.1));Math.abs(n-t.scale)>.01?(t.scale=n,t.resize(),this.tn=0,this.avg=16):this.tn>900&&(this.tn=90)}thumb(){try{let e=document.createElement(`canvas`);e.width=192,e.height=120;let t=this.view.r.domElement,n=Math.min(t.width/192,t.height/120);e.getContext(`2d`).drawImage(t,(t.width-192*n)/2,(t.height-120*n)/2,192*n,120*n,0,0,192,120),this.slot.thumb=e.toDataURL(`image/jpeg`,.7),this.saveSlot()}catch{}}sceneStep(e){let t=this.sc;t.t+=e;let n=this.skipHold||this.skipPad||this.input.down.has(`Escape`);if(this.skipT=n?this.skipT+e:0,this.ui.skipBar&&(this.ui.skipBar.style.width=Math.min(100,this.skipT/.55*100)+`%`),this.skipT>.55){this.endScene();return}if(t.t>t.len&&(this.nextLine(),!this.sc))return;let r=this.view,i=t.i===0||t.i===t.S.lines.length-1&&t.id===`end`;r.stageSync(e,{talk:t.t<t.len-.7?t.who:null,shot:i?`wide`:`close`,side:t.i%2?1:-1,k:Math.min(1,t.t/4),cheer:t.id===`end`&&t.i===t.S.lines.length-1}),!i&&t.who}power(e){this.pw+=e;let t=this.view,n=Math.min(1,this.pw/3.2);this.dimK=Math.max(.05,1-n*.95+(Math.random()<.3*(1-n)?-.25:0)),t.sync(this.world,1,e,{}),this.pw>4.2&&(this.dimK=1,this.world=null,this.scene(`end`,()=>this.win()))}play(e){let t=this.world,n=this.input,r=this.view,i=this.set;if(n.pressed(`pause`)){this.pause();return}if(n.pressed(`map`)){this.openMap();return}let a=t.players.length,o=t.players.map((e,t)=>n.read(t,a,e,(e,t)=>r.floor(e,t)));if(n.device===`touch`&&this.tapMove(o[0]),this.noInput>0){this.noInput-=e;for(let e of o)e.fire=e.dodge=!1}if(this.run.mode===`rush`){let e=this.D.balance.scoreAttackTime-this.run.time;if(this.timeEl.textContent=e>0?`${Math.floor(e/60)}:${aC(Math.floor(e%60))}`:`0:00`,e<=0){this.win();return}}else this.timeEl.textContent&&(this.timeEl.textContent=``);let s=e;this.freeze>0?(this.freeze-=e,s=0):this.slow>0&&(this.slow-=e,s*=.3),this.acc+=s;let c=0;for(;this.acc>=rC&&c++<14;){this.acc-=rC,t.step(rC,o);for(let e of o)e.dodge=!1;if(t.phase===`done`||t.phase===`choice`)break}c>=14&&(this.acc=0);for(let e of t.ev)this.event(e,t);if(t.ev.length=0,this.state!==`play`)return;let l=t.players[0];this.audio.ear=l,t.players.forEach((n,r)=>{let i=Math.hypot(n.vx,n.vz);if(i>.8&&!n.down&&n.dodge<=0&&(this.stepD[r]+=i*e,this.stepD[r]>.62)){this.stepD[r]=0;let e=t.floorAt(n.x,n.z);this.audio.at(`step_`+(e===7?3:e&&e<5?0:t.zi),n.x,n.z)}}),r.sync(t,this.acc/rC,e,{showHit:i.hit,npcTalk:this.radioQ[0]?.who===`vesper`&&this.radioQ[0].t>0}),this.ui.sync(t,this.run,e,(e,t,n)=>r.project(e,t,n));let u=r.grade.uniforms,d=t.sphere?Math.max(0,1-Math.hypot(t.sphere.x-l.x,t.sphere.z-l.z)/7):0;u.danger.value=i.flash?t.sphere?.3+d*.7:t.needle>.8&&!t.boss?(t.needle-.8)*1.4:0:0,u.hurt.value=Math.max(0,u.hurt.value-e*2.2),this.audio.loop(`hum`,t.sphere?.5+d*.9:t.kind===`rest`?0:Math.max(0,t.needle-.45)*.7),this.audio.loop(`belt`,t.room.floor.some(e=>e&&e<5)?.35:0),this.audio.loop(`melt`,t.zi===2||t.puddles.length?.5:0),this.mt=(this.mt||0)-e,this.mt<=0&&(this.mt=.4,this.music(),t.zi===4&&Math.random()<.25&&this.audio.sfx(`drip`,{pan:Math.random()*2-1}));let f=this.ui.cross,p=n.device===`keys`&&i.aim!==`facing`&&performance.now()-n.mouse.t<2500;f.style.display=p?``:`none`,p&&(f.style.left=n.mouse.x+`px`,f.style.top=n.mouse.y+`px`)}event(e,t){let n=this.audio,r=this.view.fx,i=this.view,a=e.x,o=e.z,s=this.set,c=(e,t)=>this.ui.popup(a,o,e,t);switch(e.k){case`shot`:n.at(`shot_`+e.tool,a,o,{gap:.03}),r.glow(a,.55,o,.3,[2.4,2.6,2.2],.06),r.flash(a,.8,o,[1,.95,.8],5,4,.07),e.tool===`slug`&&i.shake(.1);break;case`eshot`:n.at(`eshot`,a,o),r.glow(a,.5,o,.35,[3,.8,.3],.1);break;case`bshot`:n.at(`eshot`,a,o,{rate:.7,gain:1.5}),r.glow(a,.7,o,.9,[3,.9,.3],.14);break;case`arcshot`:n.at(`arcshot`,a,o),r.glow(a,.5,o,.45,[1.6,2.4,3.4],.15);break;case`hit`:n.at(`hit`,a,o,{gain:e.big?.7:1,gap:.05}),r.spark(a-Math.cos(e.a)*.3,.6,o-Math.sin(e.a)*.3,3,4,[3.4,2.4,1.2],e.a+3.14,1.8);break;case`tink`:n.at(`tink`,a,o,{gap:.06}),r.spark(a,.6,o,3,3.5,[2.4,2.8,3.2]);break;case`spark`:n.at(`spark`,a,o,{gap:.05}),r.spark(a,.55,o,3,2.6,e.ally?[2.4,2.6,2]:[3.4,.9,.3]);break;case`boom`:{n.at(`boom`,a,o),r.explode(a,o,e.type===`bulwark`||e.type===`slagger`?1.25:1),r.chunk(a,.5,o,6,.13,4);let s=[...i.bots.entries()].find(([t,n])=>n.type===e.type&&Math.hypot(n.root.position.x-a,n.root.position.z-o)<.8);s&&r.wreck(s[1]),i.shake(.22),c((e.by===`press`?`Pressed `:e.by===`sphere`?`Counted `:``)+`+`+lS(e.pts*t.df.score)),this.input.rumble(.3,.5,90),this.freeze=Math.max(this.freeze,.022);break}case`bosspart`:case`bossdown`:n.at(`bigboom`,a,o);for(let s=0;s<(e.k===`bossdown`?7:3);s++)setTimeout(()=>{this.world===t&&(r.explode(a+(Math.random()-.5)*3,o+(Math.random()-.5)*2.4,1.6),n.at(`boom`,a,o,{gap:0}),i.shake(.5))},s*170);if(r.chunk(a,1.2,o,40,.22,7),e.k===`bossdown`){let t=i.bossBot;t&&r.wreck(t),i.partBots?.forEach(e=>{e.root.visible=!1}),this.freeze=.2,this.slow=.9,e.foreman&&(n.sfx(`foreman`,{fix:1}),this.radio(e.foreman,{barnaby:`Is it knocking-off time?`,prickle:`Oh! Quiet. How lovely.`,delver:`Who turned the light on?`,hoot:`Finally. My tea is nine years cold.`}[e.foreman],1.6)),c(`+`+lS(e.pts),1)}i.shake(1),this.input.rumble(1,1,500);break;case`phase`:n.at(`bigwarn`,a,o),n.at(`smash`,a,o),r.explode(a,o,2),r.chunk(a,1,o,22,.2,6),i.shake(.8),this.freeze=.1;break;case`smash`:n.at(`smash`,a,o),i.room.removeCell(e.i),r.chunk(a,.6,o,10,.2,5),r.smoke(a,.4,o,4,.7),i.shake(.3);break;case`crate`:n.at(`crate`,a,o),i.room.removeCell(e.i),r.chunk(a,.4,o,9,.14,3.6,t.zi===0||t.zi===4?`#d9a870`:`#aab0b8`),r.smoke(a,.3,o,3,.5,[.5,.42,.32]);break;case`cratehit`:n.at(`crate`,a,o,{gain:.35,gap:.08});break;case`cratenew`:i.room.crates.has(e.i)||i.room.addCrate(e.i);break;case`press`:n.at(`press`,a,o),i.shake(Math.max(0,.35-Math.hypot(a-this.view.camT.x,o-this.view.camT.z)*.03)),r.smoke(a,.1,o,5,.7,[.5,.46,.4],.4,.8,.4),r.ring(a,o,1.7,.3,9);break;case`presswarn`:n.at(`presswarn`,a,o);break;case`land`:n.at(e.fall===`slag`?`slag`:`slam`,a,o,{gain:Math.min(1.1,e.r*.6)}),r.ring(a,o,e.r*1.4,.35,9),e.fall===`slag`?(r.spark(a,.2,o,14,4,[3.6,1.3,.3]),r.flash(a,.8,o,[4,1.3,.3],14,5,.35)):(r.smoke(a,.15,o,7,e.r*.7,[.45,.42,.38],.7,1,.5),r.chunk(a,.2,o,5,.1,3.4),r.addScorch(a,o,e.r*.6)),i.shake(.18*e.r);break;case`landline`:if(n.at(`slag`,(e.x+e.x2)/2,(e.z+e.z2)/2,{gain:e.puddle?1.3:0}),e.puddle){for(let t=0;t<8;t++)r.spark(e.x+(e.x2-e.x)*t/7,.2,e.z+(e.z2-e.z)*t/7,4,4,[3.6,1.3,.3]);i.shake(.3)}break;case`warn`:n.at(`warn`,a,o,{gap:.09});break;case`bosswarn`:n.at(`bosswarn`,a,o),r.glow(a,1,o,2,[3,.7,.2],.5,.5);break;case`bigwarn`:n.sfx(`bigwarn`,{fix:1});break;case`laserwarn`:n.at(`laserwarn`,a,o);break;case`laser`:n.at(`laser`,a,o);break;case`gate`:n.at(`gate`,a,o);break;case`wind`:Math.random()<.4&&n.at(`warn`,a,o,{gain:.25,rate:1.4});break;case`lob`:n.at(`lob`,a,o);break;case`puff`:n.at(`puff`,a,o),r.smoke(a,.8,o,5,.5,[.6,.56,.5],.8);break;case`hop`:n.at(`hop`,a,o);break;case`hopland`:n.at(`hopland`,a,o),r.smoke(a,.05,o,2,.3,[.5,.46,.4],.2,.5,.35);break;case`bash`:case`charge`:n.at(e.k,a,o),r.smoke(a,.2,o,4,.6);break;case`enter`:n.at(`enter`,a,o);break;case`lift`:if(a===void 0){this.world.ev=[],this.scene(`lift`,()=>this.reChoice(t));return}n.at(`lift`,a,o);break;case`shieldup`:n.sfx(`shieldup`);break;case`dodge`:n.at(`dodge`,a,o),r.smoke(a,.1,o,5,.4,[.55,.5,.45],.4,.6,.4),i.plush[e.i]?.squash(-2);break;case`phit`:case`pdown`:n.sfx(e.k),r.fluff(a,.6,o,e.k===`pdown`?34:14,e.k===`pdown`?3.4:2.4),i.shake(e.k===`pdown`?.8:.5),s.flash&&(i.grade.uniforms.hurt.value=e.k===`pdown`?.8:.5),this.freeze=e.k===`pdown`?.14:.07,this.input.rumble(.8,.8,220);break;case`potlost`:n.sfx(`potlost`),this.ui.popup(t.players[0].x,t.players[0].z-1,`Pot torn`,1);break;case`respawn`:n.sfx(`respawn`,{fix:1}),r.fluff(a,.4,o,12,1.6),r.ring(a,o,1.6,.5,4);break;case`washer`:n.at(`washer`,a,o,{gap:.02}),r.glow(a,.3,o,.3,[2.6,1.9,.8],.12);break;case`drop`:n.at(`drop`,a,o),r.ring(a,o,1.2,.5,4);break;case`life`:n.sfx(`life`,{fix:1}),this.ui.toast(`Spare Mina`,` One more life`,`cast_mina`);break;case`take`:if(n.sfx(e.what in t.B.tools?`tool`:e.what===`life`?`life`:`take`,{fix:1}),r.ring(a,o,1.4,.45,4),i.plush[e.i]?.squash(3),c({rivet:`Rivet gun`,fan:`Fan riveter`,slug:`Slug hammer`,seeker:`Seeker spool`,boots:`Faster boots`,snooze:`Bell snoozed`,seam:`Seam sewn`,life:`Spare Mina`,keep:`Keepsake`}[e.what]+(e.what in t.B.tools?` `+(e.lvl+1):``),1),e.what===`keep`){let e=this.D.story.keepsakes[t.zi];this.ui.toast(e.name,` `+e.note)}break;case`clear`:n.sfx(`clear`,{fix:1}),setTimeout(()=>n.sfx(`stamp`,{bus:`menu`}),160),t.boss&&this.ui.banner(`Stopped`,t.boss.name),this.hintSay?.(`pot`),t.room.exits.some(e=>e.mod)&&this.hintSay?.(`signs`);break;case`door`:n.at(`door`,a,o);break;case`bellsoon`:n.sfx(`bellsoon`,{fix:1});break;case`bell`:n.sfx(`bell`,{fix:1}),this.ui.banner(`Overtime`,`The Auditor is coming`);break;case`sphere`:n.at(`sphere`,a,o),i.shake(.8),r.smoke(a,.3,o,14,1.2),r.chunk(a,.5,o,14,.18,5);break;case`sphstep`:n.at(`sphstep`,a,o),i.shake(Math.max(0,.24-Math.hypot(a-i.camT.x,o-i.camT.z)*.025)),e.wall&&(r.chunk(a,.8,o,4,.16,3.5),r.smoke(a,.6,o,3,.8));break;case`override`:n.sfx(`override`,{fix:1}),r.ring(a,o,9,.9,4),r.flash(a,1.4,o,[.4,2.6,1.8],40,14,.6),this.ui.banner(`Override`,`The guns are yours`);break;case`secrethit`:n.at(`secrethit`,a,o),r.chunk(a,.8,o,4,.1,2.6,`#c8a890`);break;case`secret`:n.sfx(`secret`,{fix:1}),i.room.secret&&(i.room.secret.visible=!1),r.chunk(a,.8,o+.6,16,.18,4,`#c8a890`),r.smoke(a,.6,o+.6,8,.8);break;case`say`:{let t=this.D.story.robot[e.kind];if(!t)break;let r=n.say(e.kind,e.n);if(r!==void 0||!s.speech&&Math.random()<.4){let n=t[(r??e.n)%t.length];(!this.radioQ.length||this.radioQ[0].t<0)&&this.radioQ.unshift({who:`auditor`,text:n,t:0,mach:1})}break}case`exit`:e.paid>0?(n.sfx(`bank`,{bus:`menu`,fix:1}),this.ui.toast(`+`+lS(e.paid),` Overtime paid`)):e.cleared||this.ui.toast(`No stamp`,` Left early`),this.leaveRoom();break;case`gameover`:this.lose();break;case`choice`:this.radio(`auditor`,`COUNT... COUNT... RECOUNTING.`,1.8),this.radioQ[0].mach=1,this.radio(`vesper`,`It is getting up again!`),this.radio(`hoot`,`Lift, or breaker. Quickly, dear.`),setTimeout(()=>n.sfx(`aud_1`,{bus:`voice`,fix:1}),1800);break;case`ending`:this.pw=0,this.state=`power`,this.audio.hush(),this.audio.still(),this.audio.sfx(`powerdown`,{fix:1}),this.ui.hud.style.display=`none`,this.ui.radio(),this.radioQ=[],this.ui.cross.style.display=`none`}}reChoice(e){this.world=e,this.view.setWorld(e,[this.load.outfit]);for(let t of e.players)t.x=t.px=e.room.W/2,t.z=t.pz=e.room.H-3,t.inv=2;this.ui.close(),this.state=`play`,document.body.classList.add(`play`),this.ui.hud.style.display=``,this.fade=1,this.fadeTo=0,this.radio(`hoot`,`The breaker is on the right.`,.6)}};globalThis.game=sC,sC.boot();