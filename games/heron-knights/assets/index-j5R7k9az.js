(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var so=1/120,K={run:7,runStop:.1,airV:11.5,airA:34,airDrag:7,G:15,fall:-11,foldG:40,foldV:-19,flap:5.8,up:8.2,beat:.34,beatLo:.29,beatHi:.47,beatBonus:1.16,takeoff:8.8,flare:1.18,hitR:.34,hitY:1.15,bodyR:.92,bodyY:1,lanceY:1.55,level:.24,inv:2.2,stun:.24,buffer:.12,tall:1.9,half:.5},_m={easy:{name:`Easy`,mounts:6,spd:.85,fire:1.35,warn:1.35,level:.34,drop:38,lead:0,smart:0,chain:3,cont:9},normal:{name:`Normal`,mounts:5,spd:1,fire:1,warn:1,level:.24,drop:45,lead:0,smart:0,chain:2.4,cont:5},hard:{name:`Hard`,mounts:3,spd:1.1,fire:.85,warn:.9,level:.2,drop:52,lead:.6,smart:1,chain:2,cont:3},brutal:{name:`Brutal`,mounts:3,spd:1.15,fire:.75,warn:.85,level:.16,drop:60,lead:1,smart:2,chain:2,cont:1}},_h=Object.keys(_m),i=25e3,a={drifter:{name:`Drifter`,spd:5.2,hp:1,pts:300,bird:`petrel`,rider:`stoat`,sz:1,bob:4.6},skimmer:{name:`Skimmer`,spd:8.6,hp:1,pts:400,bird:`tern`,rider:`ferret`,sz:.92,bob:3.6},plunger:{name:`Plunger`,spd:7.2,hp:1,pts:500,bird:`gannet`,rider:`polecat`,sz:1.08,bob:5},slinger:{name:`Slinger`,spd:6,hp:1,pts:500,bird:`cormorant`,rider:`marten`,sz:1.02,bob:4.2},bulwark:{name:`Bulwark`,spd:6,hp:2,pts:700,bird:`skua`,rider:`badger`,sz:1.22,bob:4.4},hunter:{name:`Hunter`,spd:7.8,hp:1,pts:700,bird:`shrike`,rider:`weasel`,sz:.98,bob:4.8},bellows:{name:`Bellows`,spd:5,hp:1,pts:600,bird:`puffin`,rider:`mole`,sz:1.05,bob:4},thief:{name:`Magpie`,spd:10.5,hp:1,pts:350,bird:`magpie`,rider:null,sz:.82,bob:4},moth:{name:`Cinder Moth`,spd:3.4,hp:1,pts:100,bird:`moth`,rider:null,sz:.7,bob:1.6},lancer:{name:`Stormlancer`,spd:7.5,hp:2,pts:1e3,bird:`albatross`,rider:`wolverine`,sz:1.2,bob:4.4}},o={quill:{name:`Ember quills`,max:4,steps:[``,`Quills`,`Wide quills`,`Strong quills`,`Seeking quills`]},wing:{name:`Wing oil`,max:2,steps:[``,`Oiled wings`,`Storm wings`]},lance:{name:`Long lance`,max:2,steps:[``,`Long lance`,`Longest lance`]},guard:{name:`Guard plume`,max:1,steps:[``,`Guard plume`]}},s=[{id:`fennel`,name:`Fennel`,kind:`Gray heron`,note:`Steady and kind`,run:1,air:1,flap:1,fold:1},{id:`wisp`,name:`Wisp`,kind:`White egret`,note:`Quick, but light`,run:1.05,air:1.12,flap:.97,fold:.85,need:`zone2`},{id:`boulder`,name:`Boulder`,kind:`Great blue`,note:`Heavy, falls like a stone`,run:.92,air:.92,flap:1.06,fold:1.3,need:`zone3`},{id:`saffron`,name:`Saffron`,kind:`Purple heron`,note:`Climbs best on the beat`,run:1,air:1.02,flap:1,fold:1,beat:1.1,need:`zone4`},{id:`inkwell`,name:`Inkwell`,kind:`Night heron`,note:`Quills fly further`,run:1,air:1.05,flap:1,fold:1.1,range:1.4,need:`ending`}],c=[{id:`ash`,name:`Ash lance`,note:`Starts with quills`,quill:1},{id:`fan`,name:`Fan lance`,note:`Starts with wide quills`,quill:2,need:`chain12`},{id:`bare`,name:`Bare lance`,note:`No quills. Every duel pays half again`,quill:0,pay:1.5,need:`zone1`},{id:`long`,name:`Heron spear`,note:`Longer reach, no quills at first`,quill:0,lance:1,need:`zone5`}],l=[{id:`perch`,name:`Basalt Perch`,W:112,H:21,nest:9,drake:1,music:`perch`,idea:`The drake hunts whoever flies low`,solids:[[0,3.2,18,6],[25,5.4,6,1.6],[34,8.2,5,1.4],[42,11,5,1.4],[50,14,9,1.7],[57,3,14,5],[74,8.6,7,1.6],[84,12.2,5,1.4],[90,5.2,8,2],[101,9.8,6,1.5]],secret:{x:54.5,y:1.9,name:`Salt crystal`,how:`Under the high shelf, close to the lava`}},{id:`steam`,name:`Steam Vents`,W:124,H:25,nest:60,drake:1,music:`steam`,idea:`Ride the steam to win the height`,solids:[[4,4,11,6],[21,7,4,1.6],[28,15.5,7,1.7],[38,2.8,9,5],[52,5.5,16,7],[56,14,8,1.6],[73,2.6,8,5],[78,17,6,1.6],[87,8,5,1.6],[96,3.4,12,6],[99,13.4,5,1.5],[113,9.6,6,1.7]],vents:[[9.5,4,13,6.5,0],[42.5,2.8,15,7,2.2],[77,2.6,16,6,4],[102,3.4,9.6,6.5,1.4],[18,0,12,8,5.2],[92,0,13,8,3]],secret:{x:81,y:19.6,name:`Smoked onion`,how:`Above the highest shelf, on the steam`}},{id:`arch`,name:`Broken Arch`,W:118,H:19,nest:8,drake:1,music:`arch`,idea:`Low ceilings and swinging stones`,solids:[[0,3.6,16,6],[24,21,40,7.6],[24,13.4,4,3],[26,3.2,9,5],[40,6.4,6,1.7],[51,3,11,5],[60,13.4,4,3.4],[68,9,6,1.7],[77,4.4,9,6],[82,21,20,8.4],[91,7.2,5,1.6],[101,3,8,5],[106,12,5,1.6]],swings:[[37.5,13.6,5.2,.9,4.4,1.05],[49,13.6,6.2,1,5.2,1.15],[88.5,12.8,5,.95,4.2,1],[99,12.8,6,.85,4.8,1.05]],secret:{x:62,y:9.2,name:`Old thyme`,how:`Tucked behind the hanging tooth of the arch`}},{id:`sea`,name:`Lava Sea`,W:130,H:22,nest:64,drake:1.4,music:`sea`,idea:`The tide rises and the rafts sink`,solids:[[58,6.4,12,9],[20,10.5,4,14],[97,11,4,14],[41,15.2,6,1.6],[84,16,6,1.6],[122,13.4,5,1.6],[4,14.6,5,1.6]],rafts:[[8,7],[28,8],[44,6],[76,7],[88,6],[106,8],[118,6]],secret:{x:22,y:12.8,name:`Fire pepper`,how:`On the lone spire, when the tide is high`}},{id:`crown`,name:`Crown Rock`,W:104,H:37,nest:50,drake:1.4,music:`crown`,idea:`A tall tower in a thunderstorm`,solids:[[38,4.6,26,8],[28,9.6,6,1.7],[68,9.8,6,1.7],[44,13.6,14,2.2],[34,18.2,6,1.7],[62,18.6,6,1.7],[46,23.4,10,2],[36,27.6,5,1.6],[61,28,5,1.6],[47,32,8,2],[6,5.4,10,7],[12,14.6,6,1.7],[3,22,6,1.7],[86,6,9,7],[84,15.4,6,1.7],[93,23.6,6,1.7],[98,11,5,1.6]],rods:[16,31,71,90],wind:1,secret:{x:51,y:35.4,name:`Crown mushroom`,how:`On the very top of the crown`}}],u=[[{n:`First Wingbeat`,w:`Teach the flap`,s:[[.4,`drifter`,1,`R`],[4,`drifter`,1,`L`]],par:18},{n:`Higher Wins`,w:`Teach the clash`,s:[[0,`drifter`,2,`B`],[5,`drifter`,1,`R`]],par:20},{n:`The Skim`,w:`New foe that holds one height`,s:[[0,`skimmer`,2,`L`],[5,`skimmer`,1,`R`]],par:20},{n:`Stone Stairs`,w:`Climb from ledge to ledge`,s:[[0,`drifter`,3,`S`],[6,`drifter`,1,`T`]],ev:[[1,`updrop`]],par:24},{n:`Skim and Drift`,w:`Mix both`,s:[[0,`drifter`,2,`B`],[2,`skimmer`,2,`R`],[7,`skimmer`,1,`L`]],par:26},{rest:1,n:`The Nest`,t:7},{boss:`nettle`,n:`Sergeant Nettle`},{n:`Gull Road`,w:`Surprise: a flock lifts everyone`,s:[[1,`drifter`,2,`L`],[3,`skimmer`,2,`R`]],ev:[[.5,`gulls`],[9,`gulls`]],par:24},{n:`Two Storeys`,w:`Fight low and high at once`,s:[[0,`skimmer`,3,`L`],[2,`drifter`,3,`T`]],par:28},{n:`Full Morning`,w:`First plunger, then all three`,s:[[0,`plunger`,1,`T`],[4,`drifter`,2,`B`],[6,`skimmer`,2,`R`],[9,`plunger`,1,`T`]],par:32},{boss:`ironbeak`,n:`Old Ironbeak`,big:1}],[{n:`Kettle Song`,w:`Teach the steam`,s:[[.5,`drifter`,3,`B`],[5,`skimmer`,1,`R`]],par:24},{n:`Ride the Steam`,w:`Foes sit above you: take the vent`,s:[[0,`skimmer`,3,`T`],[5,`drifter`,1,`L`]],hi:1,par:24},{n:`The Slinger`,w:`New foe that shoots`,s:[[0,`slinger`,1,`R`],[4,`slinger`,1,`L`],[5,`drifter`,1,`B`]],par:24},{n:`Shield Over Sling`,w:`Two foes that cover each other`,s:[[0,`slinger`,1,`B`],[.2,`bulwark`,1,`B`]],ev:[[1,`updrop`]],par:24},{n:`Two Pairs`,w:`Twice the cover`,s:[[0,`slinger`,1,`L`],[.2,`bulwark`,1,`L`],[3,`slinger`,1,`R`],[3.2,`bulwark`,1,`R`]],par:32},{rest:1,n:`Warm Pools`,t:7},{boss:`maud`,n:`Dame Maud Larke`},{n:`All Vents Open`,w:`Surprise: every vent at once`,s:[[1,`drifter`,3,`S`],[4,`plunger`,1,`T`],[6,`skimmer`,2,`L`]],ev:[[.5,`vents`],[8,`vents`],[15,`vents`]],par:28},{n:`Plunge and Guard`,w:`Threats from above and from the side`,s:[[0,`plunger`,2,`T`],[2,`slinger`,1,`B`],[2.2,`bulwark`,1,`B`]],par:32},{n:`Boiling Point`,w:`All of it`,s:[[0,`slinger`,2,`B`],[1,`bulwark`,1,`B`],[4,`skimmer`,2,`R`],[7,`plunger`,1,`T`]],ev:[[6,`vents`]],par:36},{boss:`kettle`,n:`The Kettle Twins`,big:1}],[{n:`Under the Arch`,w:`Duel with a roof over you`,s:[[0,`drifter`,3,`B`],[4,`skimmer`,1,`L`]],par:24},{n:`Swinging Stones`,w:`Teach the moving hazard`,s:[[0,`skimmer`,2,`R`],[4,`drifter`,2,`B`],[6,`slinger`,1,`L`]],par:28},{n:`Hunter Above`,w:`New foe that always climbs over you`,s:[[0,`hunter`,1,`T`],[6,`hunter`,1,`T`]],ev:[[1,`updrop`]],par:26},{n:`Bellows`,w:`New foe that blows you down`,s:[[0,`bellows`,1,`R`],[3,`drifter`,2,`B`],[6,`bellows`,1,`L`]],par:28},{n:`Needle and Thread`,w:`Gusts between the stones`,s:[[0,`bellows`,1,`B`],[1,`hunter`,1,`T`],[4,`skimmer`,2,`R`],[7,`hunter`,1,`T`]],par:32},{rest:1,n:`The Keystone`,t:7},{boss:`gate`,n:`The Gatekeeper`},{n:`The Arch Gives Way`,w:`Surprise: the roof falls in`,s:[[2.5,`drifter`,2,`B`],[4,`hunter`,2,`T`],[7,`skimmer`,1,`L`]],ev:[[.6,`archfall`]],par:30},{n:`Moth Lantern`,w:`A swarm to scatter`,s:[[0,`moth`,7,`S`],[5,`bellows`,1,`R`],[7,`moth`,5,`B`]],par:28},{n:`Last Stones`,w:`All of it`,s:[[0,`bellows`,1,`L`],[1,`slinger`,1,`R`],[1.2,`bulwark`,1,`R`],[5,`hunter`,2,`T`],[8,`moth`,4,`B`]],par:38},{boss:`scissor`,n:`Scissorwing`,big:1}],[{n:`Rafts`,w:`Footing that sinks`,s:[[0,`drifter`,2,`B`],[2,`slinger`,1,`R`],[5,`skimmer`,2,`L`]],par:28},{n:`High Tide`,w:`Teach the tide`,s:[[1,`skimmer`,2,`R`],[3,`plunger`,2,`T`],[7,`drifter`,2,`L`]],ev:[[.5,`tide`]],par:30},{n:`Broadside`,w:`Heavy fire from the side`,s:[[0,`slinger`,3,`R`],[6,`slinger`,2,`L`]],par:32},{n:`Sound the Horn`,w:`One power to turn the fight`,s:[[0,`slinger`,2,`L`],[.2,`bulwark`,1,`L`],[2,`moth`,5,`B`],[5,`hunter`,1,`T`],[6,`skimmer`,2,`R`]],ev:[[3,`horn`]],par:34},{n:`Crossfire`,w:`Shots from both sides`,s:[[0,`slinger`,2,`L`],[0,`slinger`,2,`R`],[5,`plunger`,2,`T`]],ev:[[2,`updrop`],[8,`horn`]],par:36},{rest:1,n:`The Quiet Spire`,t:7},{boss:`rises`,n:`The Drake Rises`},{n:`Tide Surge`,w:`Surprise: the sea takes the rafts`,s:[[1,`hunter`,2,`T`],[3,`skimmer`,3,`L`],[7,`bellows`,1,`R`]],ev:[[.4,`surge`]],par:34},{n:`Thief Weather`,w:`New foe that steals your catch`,s:[[0,`drifter`,4,`B`],[1,`thief`,2,`T`],[7,`thief`,1,`R`]],par:32},{n:`Hundred Darts`,w:`All of it`,s:[[0,`slinger`,3,`B`],[.4,`bulwark`,1,`B`],[4,`moth`,5,`S`],[6,`slinger`,2,`R`],[8,`hunter`,1,`T`]],ev:[[7,`horn`]],par:42},{boss:`barge`,n:`The Gale Barge`,big:1}],[{n:`The Long Climb`,w:`Teach the tall tower`,s:[[0,`drifter`,2,`T`],[2,`hunter`,1,`T`],[5,`skimmer`,2,`R`]],hi:1,par:32},{n:`Lightning Rods`,w:`Teach the lightning`,s:[[0,`slinger`,2,`B`],[3,`plunger`,2,`T`]],ev:[[1,`bolts`],[6,`bolts`],[11,`bolts`]],par:32},{n:`Stormlancers`,w:`New elite that charges`,s:[[0,`lancer`,1,`L`],[6,`lancer`,1,`R`]],ev:[[1,`updrop`]],par:34},{n:`Old Friends`,w:`Everyone you have met`,s:[[0,`drifter`,1,`L`],[.5,`skimmer`,1,`R`],[1,`plunger`,1,`T`],[3,`slinger`,1,`B`],[3.2,`bulwark`,1,`B`],[6,`hunter`,1,`T`],[7,`bellows`,1,`L`],[8,`thief`,1,`R`]],par:44},{n:`Crown Guard`,w:`Elites with cover`,s:[[0,`lancer`,1,`R`],[.5,`slinger`,2,`L`],[.7,`bulwark`,1,`L`],[6,`lancer`,1,`L`]],ev:[[5,`bolts`],[9,`horn`]],par:42},{rest:1,n:`The High Nest`,t:7},{boss:`lances`,n:`The Four Lances`},{n:`Moon Goes Out`,w:`Surprise: the light goes`,s:[[1,`moth`,6,`S`],[3,`hunter`,2,`T`],[6,`skimmer`,3,`L`]],ev:[[.3,`dark`]],par:34},{n:`Storm of Wings`,w:`The biggest crowd`,s:[[0,`drifter`,3,`S`],[1,`skimmer`,3,`R`],[4,`plunger`,2,`T`],[6,`slinger`,2,`L`],[9,`thief`,1,`T`]],ev:[[4,`bolts`],[8,`horn`],[12,`bolts`]],par:46},{n:`Last Rung`,w:`All of it, at the top`,s:[[0,`lancer`,1,`L`],[1,`hunter`,1,`T`],[3,`slinger`,2,`B`],[3.2,`bulwark`,1,`B`],[7,`lancer`,1,`R`],[8,`moth`,4,`S`]],ev:[[5,`bolts`],[10,`horn`]],hi:1,par:48},{boss:`hail`,n:`Marshal Hail`,big:1}]],d=[``,`Night`,`Storm`,`Night Storm`],f=(e,t,n)=>e<t?t:e>n?n:e,p=(e,t,n)=>e+(t-e)*n,m=e=>e<0?-1:1,h=e=>e*e*(3-2*e),g=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),_=Math.PI*2;function v(e){let t=e>>>0||1,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+n()*(t-e),n.pick=e=>e[n()*e.length|0],n.sign=()=>n()<.5?-1:1,n}var y=(e,t)=>(e%t+t)%t,b=(e,t,n)=>{let r=(e-t)%n;return r>n/2?r-=n:r<-n/2&&(r+=n),r},x=1,S={nettle:{name:`Sergeant Nettle`,spd:7.5,hp:4,pts:2500,bird:`skua`,rider:`stoat`,sz:1.45,bob:4.8},maud:{name:`Dame Maud Larke`,spd:9.2,hp:5,pts:4e3,bird:`nightheron`,rider:`cat`,sz:1.05,bob:5},gate:{name:`The Gatekeeper`,spd:5.8,hp:3,pts:4e3,bird:`pelican`,rider:`badger`,sz:1.75,bob:4.6},lance4:{name:`The Four Lances`,spd:7.4,hp:1,pts:1500,bird:`albatross`,rider:`wolverine`,sz:1.15,bob:4.4}};function C(e,t,n,r,i={}){let o=a[t]||S[t],s={id:x++,type:t,T:o,sz:o.sz,x:y(n,e.W),y:r,z:0,vx:0,vy:0,dir:1,hp:o.hp,shield:+(t===`bulwark`),st:`fly`,t:0,ay:r,wx:0,ft:e.rnd()*.3,think:e.rnd()*.12,cd:0,qh:0,ghost:0,sp:0,px:n,py:r,pt:1.2,angry:i.angry||0,ph:e.rnd()*6,tk:0,wing:0,k:i.k||0,fire:e.rnd.range(1.2,2.6)*e.d.fire,...i.set||{}};i.how&&(s.sp=1.25,s.ent={how:i.how,side:i.side||1,x:s.x,y:s.y,T:1.25},s.z=i.how===`B`?-34:i.how===`S`?-14:-9);let c=e.near(n,r);return s.dir=c?m(b(c.x,n,e.W)):1,e.foes.push(s),s}var w=(e,t)=>{if(t.ghost>0||t.st===`plunge`)return;let n=m(t.vx||t.wx);for(let r of[1.6,3.2]){let i=e.inRock(t.x+n*r,t.y+1,.9);if(i){let n=i.y+.9,r=i.y-i.h-2.5*t.sz,a=t.ay,o=Math.abs(n-t.y)+(n>e.H-2?99:0),s=Math.abs(r-t.y)+(r<e.L+2.8?99:0);t.route=o+Math.abs(a-n)*.4<s+Math.abs(a-r)*.4?n:r,t.rt=.7;return}}let r=t.ay>t.y+1?3.2:t.ay<t.y-1.4?-1.4:0;if(r){let n=e.inRock(t.x,t.y+r,.4);n&&(t.side=b(t.x,n.x+n.w/2,e.W)>=0?1:-1,t.sideT=.6)}};function T(e,t,n){if(t.sp>0&&t.ent)return function(e,t,n){t.sp-=n;let r=t.ent;if(!r)return;let i=1-h(1-Math.max(0,t.sp)/r.T);if(r.how===`B`)t.z=-34*i,t.x=y(r.x+Math.sin(i*3)*9*r.side,e.W),t.y=r.y+i*i*9;else if(r.how===`T`)t.z=-9*i,t.x=y(r.x+Math.sin(i*2.4)*5*r.side,e.W),t.y=r.y+i*11;else if(r.how===`S`){let n=i*5+t.k;t.z=-14*i,t.x=y(r.x+Math.cos(n)*8*i,e.W),t.y=r.y+Math.sin(n)*6*i+i*3}else t.z=-9*i*i,t.x=y(r.x+r.side*12*i,e.W),t.y=r.y+Math.sin(i*3.1)*3;t.vx=0,t.vy=0,t.wing+=n*9,t.sp<=0&&(t.z=0,t.ent=null,t.vx=-r.side*3)}(e,t,n);t.sp>0&&(t.sp-=n);let r=e.W,i=t.T,a=e.spd*(t.angry?1.18:1),o=e.near(t.x,t.y)||e.players[0],s=b(o.x,t.x,r),c=o.y-t.y;t.t-=n,t.fire-=n,t.rt>0&&(t.rt-=n),t.sideT>0&&(t.sideT-=n),t.ghost>0&&(t.ghost-=n),t.hurtT>0&&(t.hurtT-=n),t.dip>0&&(t.dip-=n),t.scare>0&&(t.scare-=n),t.stun>0&&(t.stun-=n);let l=0;if(t.st===`stag`?(t.wx=t.vx*.5,t.ay=t.y-2,t.t<=0&&(t.st=`fly`,t.t=.3)):E[t.type](e,t,n,{p:o,dx:s,dy:c,S:a,spd:i.spd*a,hardOn:()=>{l=1}}),!l&&t.st!==`stag`&&e.phase===`wave`&&e.wt>(e.w.par||30)+22&&(t.ay=o.y-.8,t.wx=m(s)*i.spd*a*.8),t.think-=n,t.think<=0&&(t.think=.14,w(e,t)),!l){let r=f(t.rt>0?t.route:t.ay,e.L+2.6,e.H-2.6),o=t.sideT>0?t.side*i.spd*a:t.wx;if(t.stun>0||(t.vx+=f(o-t.vx,-16*a*n,16*a*n)),t.ft-=n,t.st!==`stag`&&!(t.dip>0)&&t.ft<=0&&t.y+t.vy*.14<r){let n=f((r-t.y)/5,0,1);t.vy=Math.max(t.vy,-3)*.25+i.bob*(.62+.5*n),t.ft=.32-.1*n,t.flapT=0,e.emit(`fflap`,t.x,t.y,{sz:t.sz})}t.flapT=(t.flapT||0)+n,t.vy=f(t.vy-11*n,t.y>r+3?-8:-6,8.5)}t.tk-=n,e.air(t,n,!1),t.ground=e.solid(t,n,.5*t.sz,1.8*t.sz),t.ground&&t.st===`plunge`&&(t.st=`low`,t.t=1.1,t.vy=0,e.emit(`thud`,t.x,t.y)),t.ground&&t.type!==`thief`&&(t.ft=Math.min(t.ft,.1),t.ay<t.y+1&&(t.ay=t.y+1.5)),t.y<e.L+.3&&(t.y=e.L+.3,t.vy=8);for(let n of e.bolts)n.hot&&!t.boss&&Math.abs(b(t.x,n.x,r))<1.1&&t.y>n.y-1&&e.beat(t,null);Math.abs(t.vx)>1.2&&!t.lock&&(t.dir=m(t.vx)),t.pt-=n,t.pt<=0&&(Math.hypot(b(t.x,t.px,r),t.y-t.py)<.7&&Math.abs(t.wx)>1&&(t.ghost=1.1),t.px=t.x,t.py=t.y,t.pt=1.2)}var E={drifter(e,t,n,{p:r,dx:i,dy:a,spd:o}){if(t.t<=0){t.t=e.rnd.range(1.6,3);let n=e.rnd()<.55+.2*e.d.smart;t.go=n?m(i):t.go||e.rnd.sign(),t.ay=n?r.y+e.rnd.range(-1.6,1.4):e.rnd.range(e.L+4,e.H-5),Math.abs(i)>26&&(t.go=m(i))}t.wx=(t.go||1)*o,t.y0=t.ay,t.ay+=Math.sin(e.t*1.6+t.ph)*.02},skimmer(e,t,n,{p:r,dx:i,spd:a}){t.go||(t.go=m(i),t.lane=t.y),Math.abs(i)>(e.d.smart>1?7:9.5)&&m(i)!==t.go&&t.t<=2&&(t.go=m(i),t.t=3),t.t<=0&&(t.t=3,e.lap>1&&(t.lane=f(t.lane+e.rnd.range(-2,2),e.L+4,e.H-4))),t.age=(t.age||0)+n,t.age>9&&(t.lane+=f(r.y-.8-t.lane,-1,1)*.5*n),t.wx=t.go*a,t.ay=t.lane+Math.sin(e.t*1.9+t.ph)*1.25,t.side>.1&&t.rt<=0&&(t.go*=-1)},plunger(e,t,n,{p:r,dx:i,dy:a,spd:o,S:s,hardOn:c}){t.st===`fly`?(t.ay=Math.min(e.H-2.8,r.y+7),t.wx=f(i*1.6,-o,o),t.high=t.y>r.y+3.6?0:(t.high||0)+n,t.high>5&&(t.ay=r.y-.8,t.high>9&&(t.high=0)),Math.abs(i)<1.6&&t.y>r.y+3.6&&t.t<=0&&(t.st=`warn`,t.t=.7*e.d.warn,e.emit(`cry`,t.x,t.y,{id:t.id}),t.lx=t.x+(e.d.lead?f(r.vx*.3,-2,2):0))):t.st===`warn`?(c(),t.vx=b(t.lx,t.x,e.W)*3,t.vy=.8,t.t<=0&&(t.st=`plunge`,t.t=1.3,t.vx=0,t.vy=-12,e.emit(`plunge`,t.x,t.y))):t.st===`plunge`?(c(),t.vy=Math.max(-21*s,t.vy-60*n),t.vx*=.95,(t.t<=0||t.y<e.L+3.2)&&(t.st=`low`,t.t=1.2,t.vy=-2)):(t.ay=Math.max(e.L+3,t.y-.2),t.wx=t.dir*2,t.t<=0&&(t.st=`fly`,t.t=1.4))},slinger(e,t,n,{p:r,dx:i,dy:a,spd:o}){if(t.lock=1,t.dir=m(i),t.wx=Math.abs(i)>10.5?m(i)*o:Math.abs(i)<6?-m(i)*o*.7:Math.sin(e.t+t.ph)*2,t.ay=f(r.y-.8+Math.sin(e.t*.8+t.ph)*1.6,e.L+3.6,e.H-5),t.st===`aim`){if(t.wx*=.3,t.t<=0){t.st=`fly`,t.fire=2.9*e.d.fire/(1+.12*e.lap);let n=Math.min(3,1+(e.z>=3)+ +!!t.angry+(e.lap>0)+(e.d.smart>1));e.fan(`dart`,t.x+t.dir*1.2,t.y+1.2,n,.16*n,7.7*(1+.06*e.lap),{w:e.rnd.range(-.12,.12)})}}else t.fire<=0&&Math.abs(i)<17&&(t.st=`aim`,t.t=.5*e.d.warn,e.emit(`aim`,t.x,t.y+1.2,{id:t.id}))},bulwark(e,t,n,{p:r,dx:i,spd:a}){let o=null,s=30;for(let n of e.foes)if(n.type===`slinger`&&!n.gone&&!(n.guard&&n.guard!==t)){let r=Math.abs(b(n.x,t.x,e.W));r<s&&(s=r,o=n)}o?(o.guard=t,t.wx=f(b(o.x+m(i)*.8,t.x,e.W)*2.4,-a*1.4,a*1.4),t.ay=o.y+2.5):(t.wx=m(i)*a*.8,t.ay=r.y+(t.shield?.9:.1))},hunter(e,t,n,{p:r,dx:i,dy:a,spd:o}){t.st===`fly`?(t.ay=r.y+2.1,t.wx=Math.abs(i)<1.4?t.dir*o*.7:m(i)*o*(t.y>r.y+.6?1:.55),t.pat=(t.pat??4.2)-n,t.pat<=0&&(t.st=`tired`,t.t=1.9,e.emit(`tired`,t.x,t.y,{id:t.id}))):(t.ay=Math.max(e.L+3,t.y-2.4),t.wx=-m(i)*o*.35,t.t<=0&&(t.st=`fly`,t.pat=4.2/(1+.3*e.d.smart)))},bellows(e,t,n,{p:r,dx:i,spd:a}){if(t.lock=1,t.st!==`blow`&&(t.dir=m(i)),t.wx=Math.abs(i)>8?m(i)*a:Math.abs(i)<5?-m(i)*a:0,t.ay=f(r.y+.2,e.L+3.6,e.H-4),t.st===`puff`)t.wx=0,t.t<=0&&(t.st=`blow`,t.t=1.1,e.gusts.push({x:t.x+t.dir,y:t.y+1.1,dir:t.dir,t:1.1,by:t}),e.emit(`gust`,t.x+t.dir,t.y+1.1,{dir:t.dir}));else if(t.st===`blow`){t.wx=-t.dir*1.5;for(let n of e.gusts)n.by===t&&(n.x=t.x+t.dir,n.y=t.y+1.1);t.t<=0&&(t.st=`fly`,t.fire=2.6*e.d.fire)}else t.fire<=0&&Math.abs(i)<11&&(t.st=`puff`,t.t=.65*e.d.warn,e.emit(`puff`,t.x,t.y+1,{id:t.id}))},thief(e,t,n,{p:r,dx:i,dy:a,spd:o}){if(t.load){if(t.wx=-m(i)*o,t.ay=e.H-4,t.lt=(t.lt||0)+n,t.lt>5){let n=t.load;t.load=null,t.lt=0,n.gone=1,C(e,n.type,t.x,t.y-1,{angry:1}).sp=.4,e.emit(`remount`,t.x,t.y)}return}let s=null,c=40;for(let n of[...e.riders,...e.items])if(!n.gone&&n.st!==`taken`&&![`pie`,`horn`].includes(n.kind)){let r=Math.hypot(b(n.x,t.x,e.W),n.y-t.y);r<c&&(c=r,s=n)}s?(t.wx=f(b(s.x,t.x,e.W)*3,-o,o),t.ay=s.y-.6,c<1.4&&(s.kind?s.gone=1:(s.st=`taken`,s.by=t,t.load=s,t.lt=0),e.emit(`stolen`,t.x,t.y))):(t.wx=Math.abs(i)<7?-m(i)*o*.9:Math.sin(e.t*.7+t.ph)*o*.7,t.ay=f(r.y+Math.sin(e.t*.9+t.ph)*5,e.L+4,e.H-4),t.idle=(t.idle||0)+n,t.idle>16&&(t.wx=m(i)*o*.5,t.ay=r.y))},moth(e,t,n,{p:r,dx:i,dy:a,spd:o,hardOn:s}){s();let c=t.scare>0?-1.6:1,l=Math.atan2(a+.6,i)+Math.sin(e.t*2.2+t.ph)*.9;t.vx=g(t.vx,Math.cos(l)*o*c,2.4,n),t.vy=g(t.vy,Math.sin(l)*o*.8*c+Math.sin(e.t*9+t.ph)*1.2,3.4,n),t.y<e.L+2.5&&(t.vy+=20*n)},lancer(e,t,n,{p:r,dx:i,dy:a,spd:o,S:s,hardOn:c}){t.st===`fly`?(t.wx=Math.abs(i)>10?m(i)*o:Math.abs(i)<7?-m(i)*o*.9:0,t.ay=r.y+.5,t.lock=1,t.dir=m(i),t.t<=0&&Math.abs(a)<3&&Math.abs(i)<14&&(t.st=`set`,t.t=.65*e.d.warn,t.ly=r.y+.3,e.emit(`glint`,t.x,t.y+1.4,{id:t.id}))):t.st===`set`?(c(),t.vx=-t.dir*1.5,t.vy=g(t.vy,(t.ly-t.y)*4,10,n),e.d.smart&&(t.ly+=f(r.y+.3-t.ly,-1.5*n,1.5*n)),t.t<=0&&(t.st=`charge`,t.t=1.05,e.emit(`charge`,t.x,t.y,{id:t.id}))):t.st===`charge`?(c(),t.vx=g(t.vx,t.dir*17.5*s,8,n),t.vy=Math.sin((1.05-t.t)*3)*1.6,t.t<=0&&(t.st=`low`,t.t=1.5)):(t.wx=t.dir*3,t.ay=t.y-1.6,t.t<=0&&(t.st=`fly`,t.t=e.rnd.range(.7,1.4)*e.d.fire))},nettle(e,t,n,r){t.boss=1;let i=t.T.hp-t.hp;if(t.bt=(t.bt??7)-n,t.bt<=0&&e.foes.length<4){t.bt=11;let n=e.rnd.sign();for(let r=0;r<1+(i>1);r++)C(e,`drifter`,t.x+n*(6+r*3),Math.min(e.H-4,t.y+3),{how:`B`,side:n,k:r});e.emit(`whistle`,t.x,t.y)}i>=1?E.plunger(e,t,n,r):(t.st=`fly`,E.drifter(e,t,n,r),e.t%6<3&&(t.ay=r.p.y+1.2))},maud(e,t,n,r){t.boss=1;let{p:i,dx:a,dy:o,spd:s}=r;if(t.cy=(t.cy||0)+n,[`set`,`charge`,`low`].includes(t.st))return E.lancer(e,t,n,r);t.lock=0,t.cy%5.4<5.4*.62?(t.ay=i.y+1.3+Math.sin(e.t*1.3)*1.2,t.wx=Math.abs(a)<2?t.dir*s:m(a)*s):(t.ay=i.y+.3,t.wx=Math.abs(a)<9?-m(a)*s*.8:0,Math.abs(a)>7&&Math.abs(o)<2.4&&(t.dir=m(a),t.st=`set`,t.t=.6*e.d.warn,t.ly=i.y+.3,t.cy=0,e.emit(`glint`,t.x,t.y+1.4,{id:t.id})))},gate(e,t,n,{p:r,dx:i,dy:a,spd:o}){t.boss=1,t.lock=1,t.dir=m(i),t.cy=(t.cy??0)+n;let s=4.4-.4*(t.T.hp-t.hp),c=t.cy<40&&t.cy%s<s*.42;c&&!t.up&&e.emit(`shieldup`,t.x,t.y+3),!c&&t.up&&(e.emit(`shielddown`,t.x,t.y+3),t.fire=.5),t.up=c,t.wx=f(i*.9,-o,o),t.ay=r.y+(c?.6:-.6),!c&&t.fire<=0&&(t.fire=2.4*e.d.fire,e.fan(`hail`,t.x,t.y+2.4,3+e.d.smart,1.1,8,{g:6}))},lance4(e,t,n,r){let{p:i,dx:a,S:o,hardOn:s}=r;if(t.boss=1,t.st!==`ring`)return E.lancer(e,t,n,r);s();let c=e.ring;if(!c){t.st=`fly`;return}let l=c.a+t.k*_/4,u=c.x+Math.cos(l)*7.5,d=f(c.y+Math.sin(l)*4.6,e.L+3,e.H-3);t.vx=f(b(u,t.x,e.W)*5,-15,15),t.vy=f((d-t.y)*5,-13,13)}},D=class{constructor(e,t){this.g=e,this.id=t;let n=e.near(0,0)||e.players[0],r=e.rnd.sign();this.x=n.x,this.y=n.y,this.pts=2e3,t===`lances`?(e.ring={x:n.x,y:f(n.y+3,e.L+7,e.H-8),a:0},this.f=[0,1,2,3].map(t=>C(e,`lance4`,n.x+Math.cos(t*1.57)*9,e.ring.y+Math.sin(t*1.57)*5,{how:`S`,side:r,k:t,set:{st:`ring`,last:0}})),this.nt=3):this.f=[C(e,t,n.x+r*12,f(n.y+3,e.L+5,e.H-4),{how:`B`,side:r,set:{boss:1}})],this.max=this.f.reduce((e,t)=>e+t.hp,0)}get hp(){return this.f.reduce((e,t)=>e+(t.gone?0:t.hp),0)}step(e){let t=this.g,n=this.f.filter(e=>!e.gone);if(!n.length){if(!t.foes.length||(this.wait=(this.wait||0)+e)>1){for(let e of t.foes)t.beat(e,null);this.dead=1,t.ring=null}}else if(this.x=n[0].x,this.y=n[0].y,this.id===`lances`){let r=t.ring,i=t.near(r.x,r.y)||t.players[0];r.a+=e*(.8+.25*(4-n.length))*t.spd,r.x=y(r.x+f(b(i.x,r.x,t.W),-3,3)*e,t.W),r.y=f(r.y+f(i.y-r.y,-2,2)*e,t.L+7,t.H-7),this.nt-=e;let a=n.filter(e=>e.st!==`ring`);for(let e of a)e.st===`low`&&e.t<.1&&(e.st=`ring`);if(this.nt<=0&&a.length<1+(t.d.smart>1)){this.nt=2.6*t.d.fire;let e=t.rnd.pick(n.filter(e=>e.st===`ring`))||n[0];e.st=`fly`,e.t=.2,e.dir=m(b(i.x,e.x,t.W))}}}},O=class{constructor(e,t){this.g=e,this.id=t;let n=e.near(0,0)||e.players[0],r=e.rnd.sign();this.x=y(n.x+r*24,e.W),this.y=9,this.vx=0,this.vy=0,this.dir=-r,this.t=0,this.st=`in`,this.inv=1,this.cd={},this.pts=8e3,this.age=0,this.z=-20,this.anim=0,this.flash=0}p(){return this.g.near(this.x,this.y)||this.g.players[0]}dx(e=this.p()){return b(e.x,this.x,this.g.W)}set(e,t){this.st=e,this.t=t}get S(){return this.g.spd}get F(){return this.g.d.fire}get Wn(){return this.g.d.warn}base(e){this.t-=e,this.age+=e,this.inv-=e,this.flash-=e,this.z=g(this.z,0,2.2,e),this.z>-.4&&(this.z=0)}weak(e,t,n,r,i,a={}){let o=this.g;if(this.z<-2)return;let s=e.i+(a.k||0)*9;if((this.cd[s]||0)>o.t)return;let c=b(e.x,t,o.W),l=e.y+K.bodyY-n;if(c*c+l*l>(r+K.bodyR)**2)return;let u=o.lance(e)-i;if(this.cd[s]=o.t+.4,u>.1&&this.inv<=0&&!a.shut)return e.vy=8,e.vx=m(c||1)*5,o.fz=.1,this.inv=a.inv??1.2,this.flash=.4,o.link(e),o.add(e,800,t,i+1),o.emit(`wound`,t,i,{big:1}),!0;u<-(a.deep??.9)&&!a.soft&&this.inv<=0?o.hurt(e,`clash`):(e.vx=m(c||1)*9,e.vy=Math.max(e.vy,5),this.inv<=0&&(o.fz=.03,o.emit(`clang`,t+c/2,n)))}bump(e,t,n,r,i,a=5){let o=this.g;if(this.z<-2)return;let s=b(e.x,t,o.W),c=e.y+K.bodyY-n,l=Math.hypot(s,c);if(l>r+.75)return;if(i&&this.inv<=.4){o.hurt(e,`body`);return}let u=8/(l||1);e.vx=s*u,e.vy=Math.max(e.vy,c*u*.8+1),(this.cd[`b`+e.i+a]||0)<o.t&&(this.cd[`b`+e.i+a]=o.t+.5,o.emit(`bump`,e.x,e.y))}end(){this.dead=1}},k={};k.ironbeak=class extends O{constructor(e,t){super(e,t),this.max=this.hp=6,this.y=10,this.set(`cruise`,5),this.bag=1.5,this.rock=0}get ph(){return this.hp>4?0:this.hp>2?1:2}how(){return{x:this.x-this.dir*.7,y:this.y+2.3,top:this.y+3.7}}step(e){this.base(e);let t=this.g,n=this.p(),r=this.dx(n),i=this.S;this.x=y(this.x+this.vx*e,t.W),this.y+=this.vy*e;let a=8.6+2.6*Math.sin(this.age*.7),o=this.dir*6.2*i;if(this.st===`cruise`){if(r*this.dir<-15&&(this.dir*=-1),this.bag-=e,this.bag<=0){this.bag=(this.ph?1.9:1.6)*this.F,t.emit(`heave`,this.x,this.y-2);let e=2+(this.ph>1);for(let n=0;n<e;n++)t.shot(`hail`,this.x+(n-.5)*1.4,this.y-2.2,this.vx*.4+m(r)*(1+n*2.4),1.5,{g:8,r:.36})}this.t<=0&&(this.ph===1?(this.set(`gulpwarn`,.8*this.Wn),this.dir=m(r),t.emit(`bosscry`,this.x,this.y,{k:`gulp`})):this.ph===2?(this.set(`dashwarn`,.8*this.Wn),this.dir=m(r),this.dy=n.y-.4,t.emit(`bosscry`,this.x,this.y,{k:`dash`})):this.t=3)}else if(this.st===`gulpwarn`)o=0,a=n.y,this.t<=0&&(this.set(`gulp`,2.8),t.emit(`gulp`,this.x+this.dir*3.4,this.y));else if(this.st===`gulp`){o=this.dir*.8,a=this.y;let n=this.x+this.dir*3.6,r=this.y-.1;for(let i of t.players)if(!i.dead&&!i.out){let a=b(n,i.x,t.W),o=r-i.y-1,s=Math.hypot(a,o);if(s<15&&a*this.dir<0){let t=26*(1-s/18);i.vx+=a/s*t*e,i.vy+=o/s*t*.7*e}}this.t<=0&&(this.set(`cruise`,4.5*this.F),t.fan(`hail`,n,r,5,1.2,8,{r:.34}))}else this.st===`dashwarn`?(o=-this.dir*1.5,a=this.dy,this.t<=0&&(this.set(`dash`,1.9),t.emit(`dash`,this.x,this.y))):this.st===`dash`?(o=this.dir*16*i,a=this.dy+Math.sin(this.age*2)*.8,this.smash(),this.t<=0&&this.set(`puffed`,2.2)):this.st===`puffed`&&(o=this.dir*1.5,a=6,this.t<=0&&this.set(`cruise`,2.6*this.F));this.vx=g(this.vx,o,this.st===`dash`?4:2,e),this.vy=g(this.vy,f((a-this.y)*1.8,-9,9),4,e),this.inv>0&&this.age>2&&(this.vy-=6*e),Math.abs(this.vx)>2&&this.st===`cruise`&&(this.dir=(this.vx,this.dir,this.dir))}smash(){let e=this.g;for(let t of e.solids)if(t.on&&t.h<3&&Math.abs(b(this.x+this.dir*2.5,t.x+t.w/2,e.W))<t.w/2+1.4&&this.y+2>t.y-t.h&&this.y-2<t.y&&this.rock<3){this.rock++,e.breakSolid(t.i);for(let n=0;n<5;n++)e.stones.push({x:y(t.x+(n+.5)/5*t.w,e.W),y:t.y,vx:e.rnd.range(-2,2)+this.dir*3,vy:e.rnd.range(1,5),r:e.rnd.range(.5,1),a:0,va:e.rnd.range(-4,4)})}}clash(e){let t=this.how();if(this.weak(e,t.x,t.y,1.25,t.top)){this.hp--,this.vy=-5,this.hp<=0?this.end():this.hp%2==0&&(this.set(`cruise`,1.6),this.inv=1.8,this.g.emit(`phase`,this.x,this.y,{ph:this.ph}));return}let n=this.g;Math.hypot(b(e.x,this.x+this.dir*3.4,n.W),e.y+1-this.y)<1.7?this.st===`gulp`||this.st===`dash`?n.hurt(e,`beak`)&&(this.t=Math.min(this.t,.3)):this.bump(e,this.x+this.dir*3.4,this.y,1,!1,6):this.bump(e,this.x,this.y,1.9,this.st===`dash`)}quill(e){return Math.hypot(b(e.x,this.x,this.g.W),e.y-this.y)<2.1}},k.kettle=class extends O{constructor(e,t){super(e,t),this.hp=this.max=6,this.y=12,this.a=0,this.tw=[{hp:3,x:this.x,y:this.y,inv:0},{hp:3,x:this.x,y:this.y,inv:0}],this.set(`spin`,0),this.boil=3,this.kx=this.x,this.ky=this.y}get ph(){return this.tw.filter(e=>e.hp>0).length<2?2:this.hp>4?0:1}step(e){this.base(e);let t=this.g,n=this.p(),r=this.dx(n),i=this.ph,a=this.S;for(let t of this.tw)t.inv-=e;this.boil-=e;let o=this.tw;if(i<2){let s=(i?1.15:.85)*a;this.x=y(this.x+f(r,-5.2,5.2)*.75*e,t.W),this.y=g(this.y,f(n.y+.8,t.L+7,t.H-8),.7,e),this.a+=s*e,i?Math.sin(this.a)*1.25+(this.flip?Math.PI:0):this.a;let c=i?5.2:4.4;if(i){this.ft=(this.ft??5)-e,this.ft<=0&&(this.ft=5,this.flip=!this.flip,t.emit(`bosscry`,this.x,this.y,{k:`swap`}));let n=o[+!!this.flip],r=o[+!this.flip],i=this.x,a=this.y+3.6;n.x=y(n.x+b(i,n.x,t.W)*4*e,t.W),n.y=g(n.y,a,4,e);let s=Math.sin(this.a*1.5)*1.3,c=i+Math.sin(s)*7.4,l=a-Math.cos(s)*7.4;r.x=y(r.x+b(c,r.x,t.W)*7*e,t.W),r.y=g(r.y,Math.max(t.L+3,l),7,e)}else for(let e=0;e<2;e++){let n=this.a+e*Math.PI;o[e].x=y(this.x+Math.cos(n)*c,t.W),o[e].y=this.y+Math.sin(n)*c*.8}this.kx=y(o[0].x+b(o[1].x,o[0].x,t.W)/2,t.W),this.ky=(o[0].y+o[1].y)/2-1.2}else{let r=o.find(e=>e.hp>0)||o[0];r.vx=g(r.vx||0,m(b(n.x,r.x,t.W))*7.5*a,1.6,e),r.x=y(r.x+r.vx*e,t.W),this.up=(this.up??3)-e;let i=this.up>0;this.up<-2.4&&(this.up=3.2,t.emit(`bosscry`,r.x,r.y,{k:`climb`})),r.y=g(r.y,f(i?n.y+3:n.y-2.2,t.L+3.4,t.H-4),1.8,e),this.x=r.x,this.y=r.y,this.kx=y(r.x-(r.vx||0)*.08,t.W),this.ky=r.y-2.6,this.drip=(this.drip??1)-e,this.drip<=0&&(this.drip=.5*this.F,t.shot(`hail`,this.kx,this.ky-.6,t.rnd.range(-1.5,1.5),-1,{g:7,r:.3}))}if(this.boil<=0&&this.st!==`whistle`&&(this.set(`whistle`,.75*this.Wn),t.emit(`bosscry`,this.kx,this.ky,{k:`boil`})),this.st===`whistle`&&this.t<=0){this.set(`spin`,0),this.boil=(3.5-.5*i)*this.F,t.circle(`ring`,this.kx,this.ky,9+i*3,5.6,this.age,{w:i?.35:0}),i===1&&!this.vent&&(this.vent=1);for(let e of t.vents)this.hp<=3&&(e.force=3.5)}}clash(e){this.tw.forEach((t,n)=>{if(t.hp<=0)return;let r=this.tw[1-n],i=r.hp>0&&r.y>t.y+1&&Math.abs(b(r.x,t.x,this.g.W))<2;this.weak(e,t.x,t.y+1.4,1.35,t.y+2.7,{k:n+1,shut:i||t.inv>0,inv:.7})&&(t.hp--,this.hp--,t.inv=1.4,t.hp<=0?(this.g.emit(`beat`,t.x,t.y+1.4,{type:`bellows`,big:1,sz:2,dir:1}),this.g.emit(`phase`,t.x,t.y,{ph:2}),this.wreck()):this.hp===4&&this.g.emit(`phase`,this.x,this.y,{ph:1}),this.hp<=0&&this.end())}),this.bump(e,this.kx,this.ky,.9,!1,7)}wreck(){let e=this.g;for(let t of e.vents)t.force=5;let t=0;for(let n of e.solids)n.on&&n.h<3&&Math.abs(b(n.x,this.x,e.W))<26&&t<2&&(t++,e.breakSolid(n.i))}quill(e){return Math.hypot(b(e.x,this.kx,this.g.W),e.y-this.ky)<1}},k.scissor=class extends O{constructor(e,t){super(e,t),this.hp=this.max=6,this.y=11,this.set(`hover`,2.5),this.pass=2,this.ang=0,this.dirY=0}get ph(){return this.hp>4?0:this.hp>2?1:2}step(e){this.base(e);let t=this.g,n=this.p(),r=this.dx(n),i=this.S,a=this.ph;if(this.st===`hover`){this.dir=m(r);let i=Math.abs(r)>9?m(r)*7:Math.abs(r)<5?-m(r)*5:0;this.vx=g(this.vx,i,3,e),this.vy=g(this.vy,f((Math.min(t.H-5,n.y-.4)-this.y)*1.6,-5,5),3,e),a&&(this.ff=(this.ff??1)-e)<=0&&(this.ff=2.1*this.F,t.fan(`blade`,this.x+this.dir*2,this.y+1,2+a,.8,7,{w:t.rnd.sign()*.45})),this.t<=0&&(this.pass=2+(a>0),a===2?(this.set(`loopwarn`,.7*this.Wn),t.emit(`bosscry`,this.x,this.y,{k:`loop`})):this.line())}else if(this.st===`away`)this.x=y(this.x+this.vx*e*0,t.W),this.t<=0&&this.line();else if(this.st===`line`)this.t<=0?(this.set(`pass`,44/(24*i)),this.vx=this.dir*24*i,this.x=y(this.lx-this.dir*22,t.W),this.y=this.ly,t.emit(`dash`,this.x,this.y),this.z=0):(this.z=-26,this.vx=0,this.vy=0);else if(this.st===`pass`){let e=1-this.t/(44/(24*i));this.y=this.ly+this.dirY*(e-.5)*9+Math.sin(e*Math.PI)*1.2,this.vy=0,this.t<=0&&(--this.pass>0?this.line():(this.set(`hover`,3.3-.4*a),this.y=this.ly,this.z=-14,this.x=y(n.x-this.dir*10,t.W),this.vx=0))}else if(this.st===`loopwarn`)this.vx*=.96,this.t<=0&&(this.set(`loop`,3.6),this.cx=n.x,this.cy=f(n.y+1,t.L+7,t.H-6.5),this.ang=Math.atan2(this.y-this.cy,b(this.x,this.cx,t.W)),this.ff=.3);else if(this.st===`loop`){this.ang+=1.9*i*e,this.cx=y(this.cx+f(b(n.x,this.cx,t.W),-2,2)*e,t.W);let r=y(this.cx+Math.cos(this.ang)*6,t.W),a=this.cy+Math.sin(this.ang)*6*.8;if(this.vx=b(r,this.x,t.W)*6,this.vy=(a-this.y)*6,this.dir=m(this.vx),(this.ff-=e)<=0){this.ff=.55*this.F;let[e,n]=t.aim(this.x,this.y+1,6.6);t.shot(`blade`,this.x,this.y+1,e,n,{w:.3})}this.t<=0&&this.set(`hover`,3)}this.st!==`line`&&(this.x=y(this.x+this.vx*e,t.W),this.y+=this.vy*e)}line(){let e=this.g,t=this.p();this.dir=e.rnd.sign(),this.lx=t.x,this.ly=f(t.y+.2,e.L+2.6,e.H-4),this.dirY=this.ph?e.rnd.sign()*e.rnd():0,this.set(`line`,.85*this.Wn),e.emit(`linewarn`,this.lx,this.ly+1,{dir:this.dir,dy:this.dirY,t:this.t})}clash(e){let t=this.g;if(this.st!==`line`){if(this.weak(e,this.x-this.dir*.3,this.y+1.7,1.2,this.y+2.7,{soft:this.st===`hover`})){if(this.hp--,this.hp<=0)return this.end();this.hp===4&&(t.emit(`phase`,this.x,this.y,{ph:1}),this.cut([8])),this.hp===2&&(t.emit(`phase`,this.x,this.y,{ph:2}),this.cut([1,2,6,4,7])),this.set(`hover`,1.4)}else this.st===`pass`||this.st===`loop`?Math.hypot(b(e.x,this.x+this.dir*1.5,t.W),e.y+1-this.y-.8)<1.3&&t.hurt(e,`shears`):this.bump(e,this.x,this.y+.4,1.2,!1)}}cut(e){let t=this.g;t.emit(`rumble`,this.x,this.y);for(let n of e){let e=t.solids[n];if(e&&e.on){t.breakSolid(n);for(let n=0;n<Math.min(12,e.w/2);n++)t.later(n*.12,()=>t.stones.push({x:y(e.x+t.rnd()*e.w,t.W),y:e.y-e.h/2,vx:t.rnd.range(-1,1),vy:0,r:t.rnd.range(.6,1.2),a:0,va:t.rnd.range(-3,3)}))}}for(let e of t.swings)t.solids[e.i<2?1:8].on||(e.off=1)}quill(e){return Math.hypot(b(e.x,this.x,this.g.W),e.y-this.y-.4)<1.3&&this.st!==`line`}},k.barge=class extends O{constructor(e,t){super(e,t),this.g6=[-7,-4.2,-1.4,1.4,4.2,7].map((e,t)=>({o:e,i:t,on:!0,inv:0,y:0})),this.hp=this.max=9,this.y=9.5,this.tilt=0,this.pat=0,this.set(`sail`,2),this.pts=12e3}get left(){return this.g6.filter(e=>e.on).length}get ph(){let e=this.left;return e>4?0:e>2?1:e>0?2:3}gull(e){let t=this.tilt;return{x:y(this.x+e.o,this.g.W),y:this.y+5+e.o*t+Math.sin(this.age*2+e.i)*.25}}step(e){this.base(e);let t=this.g,n=this.p(),r=this.dx(n),i=this.ph,a=this.S;if(i<3){let n=this.g6.filter(e=>e.on),o=n.reduce((e,t)=>e+t.o,0)/n.length;this.tilt=g(this.tilt,f(o*.045,-.2,.2),1.5,e),this.vx=g(this.vx,Math.abs(r)>6?m(r)*3.4*a:0,1,e),this.x=y(this.x+this.vx*e,t.W),this.y=g(this.y,t.L+3.6+this.left*.85+Math.sin(this.age*.8)*.7,.9,e),this.st===`sail`&&this.t<=0?(this.pat=(this.pat+1)%(2+i),this.set(`load`,.8*this.Wn),this.sd=m(r),t.emit(`bosscry`,this.x+this.sd*6,this.y,{k:`load`})):this.st===`load`&&this.t<=0&&(this.fire(i),this.set(`sail`,(2.5-.35*i)*this.F))}else if(this.st===`sink`)this.tilt=g(this.tilt,.5,1,e),this.y-=(2+(3-this.t)*2.4)*e,this.t<=0&&(this.set(`admiral`,1),t.emit(`splash`,this.x,t.L,{big:6}),t.tide=2.2,t.tideT=7,this.ax=this.x,this.ay=t.L+3,this.fl=1.6,this.inv=.6);else{let r=b(n.x,this.ax,t.W);this.ax=y(this.ax+f(-m(r)*3.2+Math.sin(this.age)*2,-5,5)*e,t.W),this.ay=g(this.ay,f(n.y+Math.sin(this.age*.9)*3.2-.6,t.L+5,t.H-6),1.2,e),this.x=this.ax,this.y=this.ay,this.fl-=e,this.fl<=0&&(this.fl=2.1*this.F,t.circle(`ring`,this.ax,this.ay,12,5.4,this.age,{w:t.rnd.sign()*.3})),this.fl<.5&&!this.fw&&(this.fw=1,t.emit(`aim`,this.ax,this.ay)),this.fl>1&&(this.fw=0)}}fire(e){let t=this.g,n=this.x+this.sd*7.5,r=this.y+.6,i=this.sd;if(this.pat===0)for(let e=0;e<3;e++)t.later(e*.22,()=>t.fan(`dart`,this.x+i*(3+e*2),this.y+.6,4,.8,6.8));else if(this.pat===1){let a=3+(t.rnd()*7|0);for(let o=0;o<1+(e>0);o++)t.later(o*.9,()=>{for(let e=0;e<13;e++)Math.abs(e-a-o*2)>1.6&&t.shot(`dart`,n,t.L+2+e*1.35,i*6.2,0,{thru:1,r:.22});t.emit(`fire`,n,r,{kind:`dart`,n:9})})}else if(this.pat===2)for(let e=0;e<8;e++)t.later(e*.1,()=>t.shot(`hail`,this.x+(e-3.5)*1.8,this.y+1.4,(e-3.5)*1.1+this.sd*2,10+t.rnd()*2,{g:8,r:.36}));else for(let e=0;e<24;e++)t.later(e*.07,()=>{let n=this.age*2.4+e*.55;t.shot(`ring`,this.x,this.y+1.5,Math.cos(n)*5.6,Math.sin(n)*5.6,{r:.26})})}clash(e){let t=this.g;if(this.ph<3){for(let n of this.g6)if(n.on){let r=this.gull(n);if(this.weak(e,r.x,r.y+1,.95,r.y+1.75,{k:n.i+1,inv:.25})){n.on=!1,this.hp--,t.emit(`beat`,r.x,r.y+1,{type:`slinger`,sz:1.2,dir:1}),this.vy=0;let e=this.left;(e===4||e===2)&&t.emit(`phase`,this.x,this.y,{ph:this.ph}),e||(this.set(`sink`,2.4),this.inv=4,t.emit(`phase`,this.x,this.y,{ph:3}),t.emit(`rumble`,this.x,this.y));return}}for(let t of[-5,-1.7,1.7,5])this.bump(e,this.x+t,this.y+t*this.tilt+.2,1.7,!1,8+t)}else this.st===`admiral`&&this.weak(e,this.ax,this.ay+.6,1.2,this.ay+1.6,{k:8,inv:1.3})&&(this.hp--,this.hp<=0&&this.end())}quill(e){return this.ph<3&&Math.abs(b(e.x,this.x,this.g.W))<8&&Math.abs(e.y-this.y-.2)<1.3}},k.rises=class extends O{constructor(e,t){super(e,t),this.usesDrake=1,this.hp=this.max=3,this.pts=5e3,this.z=0;let n=this.p();this.x=n.x,this.hx=n.x,this.hy=-4,this.y=-4,this.set(`under`,1.6),this.open=0,e.emit(`rumble`,this.x,0)}step(e){this.base(e),this.z=0;let t=this.g,n=this.p(),r=b(n.x,this.hx,t.W);this.S,this.x=this.hx,this.y=this.hy;let i=this.max-this.hp;if(this.st===`under`)this.hy=g(this.hy,t.L-5,4,e),this.hx=y(this.hx+f(r,-10,10)*1.4*e,t.W),this.open=0,this.t<=0&&(this.set(`warn`,.9*this.Wn),t.emit(`drakewarn`,this.hx,t.L,{big:1}),t.emit(`bosscry`,this.hx,t.L,{k:`drake`}));else if(this.st===`warn`)this.t<=0&&(this.set(`lunge`,.75),this.dir=m(r)||1,this.sx=this.hx,this.ex=this.hx+f(r,-4,4),this.ty=f(n.y+.6,t.L+4,t.L+13),t.emit(`drakeleap`,this.hx,t.L,{big:1}));else if(this.st===`lunge`){let e=1-this.t/.75;this.open=1,this.hx=y(this.sx+(this.ex-this.sx)*h(e),t.W),this.hy=t.L-5+(this.ty-t.L+5)*Math.sin(Math.min(1,e*1.05)*Math.PI/2),this.t<=0&&(this.set(`rest`,2.3-.25*i),this.open=0,t.fan(`hail`,this.hx,this.hy+1,5+i*2,2.6,7,{g:6}))}else this.st===`rest`?(this.hy=g(this.hy,t.L+4.2,1.6,e),this.t<=0&&this.set(`sinkd`,.8)):(this.hy-=11*e,this.t<=0&&this.set(`under`,1.4*this.F))}clash(e){let t=this.g;this.st!==`under`&&(this.st===`rest`&&this.weak(e,this.hx,this.hy+.8,1.6,this.hy+1.6,{soft:1})?(this.hp--,this.set(`sinkd`,1),t.emit(`phase`,this.hx,this.hy,{ph:1}),this.hp<=0&&(this.end(),this.how=`dive`)):this.st===`lunge`&&Math.hypot(b(e.x,this.hx,t.W),e.y+1-this.hy)<2?e.pepper?(e.pepper=0,this.hp--,t.stat.fed++,t.add(e,1500,this.hx,this.hy,`Fed the drake`),t.emit(`fed`,this.hx,this.hy),this.set(`sinkd`,1),this.hp<=0&&this.end()):t.hurt(e,`drake`):this.bump(e,this.hx,this.hy,1.6,!1))}quill(e){return Math.hypot(b(e.x,this.hx,this.g.W),e.y-this.hy)<1.7}},k.hail=class extends O{constructor(e,t){super(e,t),this.hp=this.max=11,this.pts=25e3,this.y=14,this.drake=0,this.mx=this.x,this.my=this.y,this.set(`stalk`,2.4),this.hx=0,this.hy=-6,this.open=0,this.flame=0,this.nose=0}get ph(){return this.hp>7?0:this.hp>3?1:2}get usesDrake(){return this.drake}step(e){this.base(e),this.drake&&(this.z=0),this.g,this.drake?this.beast(e):this.duel(e),this.x=this.drake?this.hx:this.mx,this.y=this.drake?this.hy:this.my}duel(e){let t=this.g,n=this.p(),r=b(n.x,this.mx,t.W),i=this.S;this.st===`stalk`?(this.dir=m(r),this.vx=g(this.vx,Math.abs(r)>9?m(r)*9*i:Math.abs(r)<6?-m(r)*7:0,3,e),this.vy=g(this.vy,f((n.y+1+Math.sin(this.age*1.7)*1.3-this.my)*2.4,-9,9),5,e),this.t<=0&&(this.n=(this.n||0)+1,this.n%3==0?(this.set(`vwarn`,.6*this.Wn),t.emit(`aim`,this.mx,this.my+1.5)):(this.set(`set`,.62*this.Wn),this.ly=n.y+.35,t.emit(`glint`,this.mx,this.my+1.5)))):this.st===`vwarn`?(this.vx*=.95,this.vy*=.95,this.t<=0&&(t.circle(`hail`,this.mx,this.my+1.4,10,6,this.age),t.later(.3,()=>t.circle(`hail`,this.mx,this.my+1.4,10,6,this.age+.3)),this.set(`low`,1.4))):this.st===`set`?(this.vx=g(this.vx,-this.dir*2,6,e),this.vy=g(this.vy,(this.ly-this.my)*5,10,e),this.t<=0&&(this.set(`charge`,1),t.emit(`charge`,this.mx,this.my))):this.st===`charge`?(this.vx=g(this.vx,this.dir*19*i,8,e),this.vy=Math.sin(this.t*4)*2,this.t<=0&&this.set(`low`,1.6)):(this.vx=g(this.vx,this.dir*3,3,e),this.vy=g(this.vy,this.my>t.L+4?-2:0,4,e),this.t<=0&&this.set(`stalk`,t.rnd.range(.9,1.7)*this.F)),this.mx=y(this.mx+this.vx*e,t.W),this.my=f(this.my+this.vy*e,t.L+3,t.H-3)}rise(){let e=this.g,t=this.p();this.drake=1,this.hx=y(t.x+m(e.rnd()-.5)*9,e.W),this.hy=e.L-7,this.set(`erupt`,3),this.inv=3.2,e.emit(`erupt`,this.hx,e.L),e.emit(`rumble`,this.hx,0);let n=0;for(let t of[...e.solids].sort((t,n)=>Math.abs(b(t.x+t.w/2,this.hx,e.W))-Math.abs(b(n.x+n.w/2,this.hx,e.W))))t.on&&t.h<3&&n<5&&(n++,e.later(.5+n*.3,()=>{e.breakSolid(t.i);for(let n=0;n<4;n++)e.stones.push({x:y(t.x+e.rnd()*t.w,e.W),y:t.y,vx:e.rnd.range(-4,4),vy:e.rnd.range(2,7),r:e.rnd.range(.5,1),a:0,va:e.rnd.range(-4,4)})}))}beast(e){let t=this.g,n=this.p(),r=b(n.x,this.hx,t.W);this.S;let i=this.ph===2;this.dir=Math.abs(r)>1&&this.st!==`breath`?m(r):this.dir;let a=(n,r,i)=>{this.hx=y(this.hx+b(n,this.hx,t.W)*(1-Math.exp(-i*e)),t.W),this.hy=g(this.hy,r,i,e)};if(this.flame=Math.max(0,this.flame-e),this.st===`erupt`)this.open=+(this.t<1.6),a(this.hx,t.L+12,1.3),this.t<=0&&this.set(`sway`,1.6);else if(this.st===`sway`)this.open=g(this.open,0,6,e),a(n.x-this.dir*8+Math.sin(this.age)*2,f(n.y+2.5+Math.sin(this.age*1.4)*2,t.L+6,t.L+24),1.5),this.t<=0&&(this.n=(this.n||0)+1,i&&this.n%2==0?(this.set(`hungry`,2.9),t.emit(`bosscry`,this.hx,this.hy,{k:`hungry`})):this.n%2?(this.set(`bwarn`,.8*this.Wn),t.emit(`bosscry`,this.hx,this.hy,{k:`breath`})):(this.set(`bitewarn`,.75*this.Wn),t.emit(`bosscry`,this.hx,this.hy,{k:`bite`})));else if(this.st===`bwarn`)this.open=g(this.open,.7,6,e),a(this.hx,n.y+1.5,1),this.ba=-.5,this.t<=0&&(this.set(`breath`,2.1),this.bs=n.y+1>this.hy?1:-1,this.ba=-this.bs*.55,t.emit(`breath`,this.hx,this.hy));else if(this.st===`breath`){this.open=1,this.flame=.1,this.ba+=this.bs*.62*e;for(let e of t.players)if(!e.dead&&!e.out&&e.inv<=0){let n=b(e.x,this.hx+this.dir*2.4,t.W)*this.dir,r=e.y+1-this.hy;if(n>0&&n<17){let i=Math.tan(this.ba)*n;Math.abs(r-i)<.55+n*.07&&t.hurt(e,`fire`)}}this.t<=0&&this.set(`low`,2.1)}else this.st===`bitewarn`?(this.open=g(this.open,1,8,e),a(this.hx-this.dir*.8,this.hy+.4,1),this.t<=0&&(this.set(`bite`,.42),this.bx=n.x,this.by=n.y+.6,t.emit(`dash`,this.hx,this.hy))):this.st===`bite`?(a(this.bx,this.by,9),this.t<=0&&(this.open=0,this.set(`low`,2.4),t.emit(`chomp`,this.hx,this.hy),t.fz=.05,t.circle(`hail`,this.hx,this.hy,i?0:6,6,this.age,{g:5}))):this.st===`low`?(this.open=g(this.open,0,6,e),a(this.hx,f(n.y-3.4,t.L+3.6,t.L+20),1.7),this.t<=0&&this.set(`sway`,t.rnd.range(1,1.8)*this.F)):this.st===`hungry`&&(this.open=g(this.open,1,5,e),a(this.hx,f(n.y,t.L+5,t.L+22),.8),this.t<=0&&this.set(`sway`,1.2))}clash(e){let t=this.g;if(!this.drake){this.weak(e,this.mx,this.my+1.35,1.1,this.my+2,{soft:this.st===`low`})&&(this.hp--,this.set(`low`,.8),this.hp===7&&(t.emit(`phase`,this.mx,this.my,{ph:1}),this.rise()));return}if(this.st===`erupt`)return this.bump(e,this.hx,this.hy,2.2,!1);if(this.ph===1){let n=this.hx-this.dir*.8;if(this.weak(e,n,this.hy+2.4,1.25,this.hy+3.3,{soft:this.st===`low`,k:1})){if(this.hp--,this.set(`sway`,1.6),this.hp===3){t.emit(`phase`,this.hx,this.hy,{ph:2}),t.emit(`marshalfall`,this.hx,this.hy+3);for(let e of t.players)if(!e.out){t.item(`pie`,e.x,Math.min(t.H-4,e.y+3));break}}return}}else{let n=this.hx+this.dir*1.6,r=Math.hypot(b(e.x,n,t.W),e.y+1-this.hy);if(e.pie&&this.open>.55&&r<2.6&&this.st!==`breath`)return e.pie=0,this.hp=0,this.how=`fed`,t.stat.fed++,t.emit(`fed`,n,this.hy,{big:1}),this.end();if(this.nose<6&&this.weak(e,this.hx,this.hy+1.5,1.3,this.hy+2.4,{soft:this.st===`low`,k:2,inv:1.6})){this.nose++,this.set(`sway`,1.2),this.nose>=6&&(this.hp=0,this.how=`fought`,this.end());return}}let n=Math.hypot(b(e.x,this.hx+this.dir*1.4,t.W),e.y+1-this.hy);this.st===`bite`&&n<2.3?t.hurt(e,`bite`):this.bump(e,this.hx,this.hy,1.8,!1)}quill(e){let t=this.g;return this.drake?Math.hypot(b(e.x,this.hx,t.W),e.y-this.hy)<2:!1}horn(){(this.st===`stalk`||this.st===`sway`)&&this.set(`low`,2)}};var A=class e{constructor(e={}){this.o=e,this.mode=e.mode||`quest`,this.diff=e.diff||`normal`,this.d={..._m[this.diff],...e.tune||{}},this.rnd=v(e.seed??7),this.ev=[],this.t=0,this.fz=0,this.lap=e.lap||0,this.assist=e.assist||{},this.found=new Set(e.found||[]),this.conts=this.d.cont,this.contUsed=0,this.stat={time:0,clash:0,catch:0,beats:0,flaps:0,lost:0,graze:0,quills:0,hits:0,chain:0,fed:0,stoop:0,bosses:0,waves:0,bolts:0,parry:0},this.shots=Array.from({length:640},()=>({on:!1})),this.quills=Array.from({length:128},()=>({on:!1})),this.players=[],(e.players||[{}]).forEach((e,t)=>this.addPlayer(e,t)),this.order=e.order||[0,1,2,3,4],this.clock=this.mode===`attack`?180:0,this.dropT=16,this.dropped=0,this.loadZone(e.zone||0,e.wave||0)}emit(e,t=0,n=0,r){this.ev.push({t:e,x:t,y:n,...r})}get spd(){return this.d.spd*(1+.1*Math.min(6,this.lap))}get level(){return Math.max(.12,this.d.level*(this.lap?.9:1))}addPlayer(e={},t=this.players.length){let n=s.find(n=>n.id===(e.mount||(t?`inkwell`:`fennel`)))||s[0],r=c.find(t=>t.id===(e.lance||`ash`))||c[0],a={i:t,m:n,la:r,coat:e.coat||`ember`,x:0,y:0,vx:0,vy:0,dir:1,ground:null,tools:{quill:r.quill,wing:0,lance:r.lance||0,guard:0},mounts:this.d.mounts,score:0,chain:0,ct:0,since:9,buf:0,inv:0,stun:0,dead:!1,rt:0,out:!1,burst:0,bt:0,nextUp:i,wing:0,fold:!1,duck:!1,pepper:0,pie:0,beatT:0,down:0,rel:0};return this.players.push(a),this.solids&&this.place(a,this.nestX()+(t?3:0)),a}loadZone(e,t=0){let n=l[e];this.z=e,this.Z=n,this.W=n.W,this.H=n.H,this.L=0,this.tide=0,this.tideT=0,this.foes=[],this.riders=[],this.items=[],this.stones=[],this.bolts=[],this.gusts=[],this.flocks=[],this.boss=null,this.dark=0,this.zt=0,this.zlost=0,this.solids=n.solids.map((e,t)=>({i:t,x:e[0],y:e[1],w:e[2],h:e[3],on:!0,y0:e[1],kind:`rock`,load:0})),(n.rafts||[]).forEach((e,t)=>this.solids.push({i:this.solids.length,x:e[0],w:e[1],y:1,y0:1,h:.9,on:!0,kind:`raft`,load:0,sink:0,ph:t*1.7})),this.vents=(n.vents||[]).map((e,t)=>({i:t,x:e[0],y:e[1],h:e[2],per:e[3],off:e[4],on:0,warn:0,force:0})),this.swings=(n.swings||[]).map((e,t)=>({i:t,px:e[0],py:e[1],len:e[2],amp:e[3],per:e[4],r:e[5],x:e[0],y:e[1]-e[2],a:0})),this.drake={st:`swim`,x:this.W/2,y:-2,vx:3,t:4,dir:1,calm:0};for(let e of this.shots)e.on=!1;for(let e of this.quills)e.on=!1;this.secret=this.found.has(n.id)?null:{...n.secret};for(let e of this.players)e.out||(this.place(e,this.nestX()+e.i*3),e.inv=1.5);this.wi=t-1,this.phase=`card`,this.pt=this.mode===`rush`?1.2:2.2,this.q=[],this.w=null,this.emit(`zone`,0,0,{z:e,lap:this.lap})}nestX(){return this.Z.nest}topAt(e,t=99){let n=null;for(let r of this.solids)r.on&&r.y<=t&&Math.abs(b(e,r.x+r.w/2,this.W))<r.w/2-.2&&(!n||r.y>n.y)&&(n=r);return n}inRock(e,t,n=0){for(let r of this.solids)if(r.on&&t<r.y+n&&t>r.y-r.h-n&&Math.abs(b(e,r.x+r.w/2,this.W))<r.w/2+n)return r;return null}place(e,t){t=y(t,this.W);let n=this.topAt(t,this.H-3);e.x=t,e.y=n?n.y:this.L+6,e.vx=e.vy=0,e.ground=n,e.fold=e.duck=!1}breakSolid(e){let t=this.solids[e];t&&t.on&&(t.on=!1,this.emit(`break`,t.x+t.w/2,t.y,{i:e,w:t.w,h:t.h}))}near(e,t){let n=null,r=1e9;for(let i of this.players)if(!i.dead&&!i.out){let a=Math.hypot(b(i.x,e,this.W),i.y-t);a<r&&(r=a,n=i)}return n}step(e,t){for(let e of this.players)t[e.i]&&t[e.i].flap&&(e.buf=K.buffer);if(this.fz>0)this.fz-=e;else{this.t+=e,this.zt+=e,this.phase!==`over`&&(this.stat.time+=e),this.stepPlace(e);for(let n of this.players)this.stepPlayer(n,t[n.i]||{},e);this.stepDrake(e);for(let t of this.foes)T(this,t,e);this.boss&&this.boss.step(e),this.stepRiders(e),this.stepItems(e),this.stepQuills(e),this.stepShots(e),this.clashes(e),this.direct(e),this.foes=this.foes.filter(e=>!e.gone),this.riders=this.riders.filter(e=>!e.gone),this.items=this.items.filter(e=>!e.gone),this.stones=this.stones.filter(e=>!e.gone)}}stepPlace(e){let t=this.W;this.tideT=Math.max(0,this.tideT-e),this.L=g(this.L,this.tideT>0?this.tide:0,.7,e);for(let t of this.solids)if(t.kind===`raft`){t.away>0&&(t.away-=e,t.on=t.away<=0),t.sink=f(t.sink+(t.load?.75:-.6)*e,0,2.2);let n=this.L+1.15+Math.sin(this.t*.9+t.ph)*.12-t.sink;t.vy=(n-t.y)/e,t.y=n,t.load=0}for(let t of this.vents){let n=y(this.t+t.off,t.per);t.force>0&&(t.force-=e);let r=n<2.5||t.force>0&&t.force<3,i=!r&&(n>t.per-1||t.force>=3);r&&!t.on&&this.emit(`vent`,t.x,t.y,{i:t.i}),i&&!t.warn&&this.emit(`hiss`,t.x,t.y,{i:t.i}),t.on=+!!r,t.warn=+!!i}for(let n of this.swings){if(n.off)continue;let r=n.a;n.a=n.amp*Math.sin(_*this.t/n.per+n.i*1.9),n.va=(n.a-r)/e,n.x=y(n.px+Math.sin(n.a)*n.len,t),n.y=n.py-Math.cos(n.a)*n.len}for(let n of this.stones)n.vy-=13*e,n.x=y(n.x+n.vx*e,t),n.y+=n.vy*e,n.a+=n.va*e,n.y<this.L-1&&(n.gone=1,this.emit(`splash`,n.x,this.L,{big:n.r}));for(let t of this.bolts)t.t-=e,!t.hot&&t.t<=0?(t.hot=1,t.t=.26,this.emit(`bolt`,t.x,t.y,{top:this.H+6})):t.hot&&t.t<=0&&(t.gone=1);this.bolts=this.bolts.filter(e=>!e.gone);for(let t of this.flocks)t.x+=t.vx*e,t.t-=e;this.flocks=this.flocks.filter(e=>e.t>0);for(let t of this.gusts)t.t-=e;this.gusts=this.gusts.filter(e=>e.t>0)}air(e,t,n){let r=this.W;for(let n of this.vents)n.on&&Math.abs(b(e.x,n.x,r))<1.7&&e.y>n.y-.3&&e.y<n.y+n.h&&(e.vy+=(10.5-e.vy)*Math.min(1,5.5*t),e.lift=.15);for(let n of this.flocks)Math.abs(b(e.x,n.x,r))<6.5&&e.y>2&&(e.vy+=(6.4-e.vy)*Math.min(1,3*t),e.lift=.15);for(let i of this.gusts){let a=b(e.x,i.x,r);e!==i.by&&(n||!i.by)&&a*i.dir>0&&a*i.dir<10&&Math.abs(e.y+1-i.y)<.9+a*i.dir*.2&&(e.vx+=i.dir*30*t,e.vy-=17*t)}this.Z.wind&&(e.vx+=2.6*Math.sin(this.t*.23+e.y*.17)*t);for(let t of this.swings)if(!t.off&&!(e.sk>0)){let n=b(e.x,t.x,r),i=e.y+1-t.y,a=Math.hypot(n,i);if(a<t.r+.75){let r=9/(a||1);e.vx=n*r+t.va*t.len*.6,e.vy=i*r*.7-1,e.stun=.35,e.sk=.5,this.emit(`knock`,e.x,e.y+1,{stone:1})}}for(let t of this.stones)if(!(e.sk>0)){let n=b(e.x,t.x,r),i=e.y+1-t.y;Math.hypot(n,i)<t.r+.7&&(e.vx=n*5,e.vy=-7,e.stun=.35,e.sk=.5,this.emit(`knock`,e.x,e.y+1,{stone:1}))}e.sk>0&&(e.sk-=t),e.lift>0&&(e.lift-=t),e.y>this.H-2&&(e.vy-=(e.y-this.H+2)*30*t)}solid(e,t,n,r){let i=this.W,a=null;if(e.x=y(e.x+e.vx*t,i),e.y+=e.vy*t,!(e.ghost>0))for(let o of this.solids){if(!o.on)continue;let s=b(e.x,o.x+o.w/2,i),c=o.w/2+n-Math.abs(s);if(c<=0)continue;let l=o.y-e.y,u=e.y+r-(o.y-o.h);l<-.02||u<=0||(l<=.5+Math.max(0,-(e.vy-(o.vy||0)))*t*2&&e.vy<=(o.vy||0)+.6?(e.y=o.y,e.vy<0&&(e.vy=0),a=o,o.load=1):l<0||(u<.7&&u<c?(e.y-=u,e.vy>0&&(e.vy>3&&this.emit(`bump`,e.x,e.y+r),e.vy=-1.5)):(e.x=y(e.x+m(s)*c,i),e.vx*s<0&&(e.vx*=-.35,e.side=.2))))}return a}stepPlayer(e,t,n){if(e.out)return;if(e.dead){e.rt-=n,e.y+=e.vy*n,e.vy-=12*n,e.rt<=0&&(e.mounts>0?this.respawn(e):e.out=!0);return}let r=e.m,i=this.W;e.inv=Math.max(0,e.inv-n),e.stun=Math.max(0,e.stun-n),e.since+=n,e.buf-=n,e.beatT-=n,e.rel+=n,e.side>0&&(e.side-=n);let a=f(t.x||0,-1,1);Math.abs(a)>.2&&(e.dir=m(a)),e.duck=!!t.duck&&!!e.ground,e.fold=!!t.duck&&!e.ground;let o=1+.06*e.tools.wing;if(e.buf>0){e.buf=0;let t=e.since,n=t>=K.beatLo&&t<=K.beatHi,i=f(t/K.beat,.3,1);n&&(i=K.beatBonus*(r.beat||1),this.stat.beats++,e.beatT=.18),(e.fold||e.wasFold>0)&&(i*=K.flare),e.ground?(e.vy=K.takeoff*r.flap*o,e.ground=null):e.vy=Math.min(K.up*o*(n?1.06:1),Math.max(e.vy,-4.5)+K.flap*i*r.flap*o),e.since=0,this.stat.flaps++,this.emit(`flap`,e.x,e.y+1,{p:e.i,k:i,on:n}),e.tools.quill>0&&!this.assist.noquill&&(e.burst=2,e.bt=0)}if(e.wasFold=e.fold?.25:(e.wasFold||0)-n,e.ground){let t=e.duck?0:a*K.run*r.run;e.vx+=f(t-e.vx,-K.run/(t?.06:K.runStop)*n,K.run/(t?.06:K.runStop)*n)}else{let t=K.airV*r.air;if(Math.abs(a)>.05&&e.stun<=0){let r=a*t,i=K.airA*(e.vx*a<0?1.45:1)*n;Math.abs(e.vx)<t||e.vx*a<0?e.vx+=f(r-e.vx,-i,i):e.vx=g(e.vx,r,3,n)}else e.vx=g(e.vx,0,K.airDrag*.25,n);e.vy=e.fold?Math.max(K.foldV*r.fold,e.vy-K.foldG*r.fold*n):Math.max(K.fall,e.vy-K.G*n)}this.air(e,n,!0);let s=e.ground,c=e.vy;if(e.ground=this.solid(e,n,K.half,e.duck?1.2:K.tall),e.ground&&!s&&(e.since=9,this.emit(`land`,e.x,e.y,{v:-c,p:e.i}),c<-14&&(this.fz=.03)),this.assist.float&&e.y<this.L+2.2&&e.vy<2&&(e.vy+=40*n),e.y<this.L+.15)this.emit(`splash`,e.x,this.L,{big:1}),this.hurt(e,`lava`,!0);else{for(let t of this.bolts)t.hot&&Math.abs(b(e.x,t.x,i))<1.15&&e.y>t.y-1.5&&this.hurt(e,`bolt`);e.burst>0&&(e.bt-=n,e.bt<=0&&(e.bt=.125,e.burst--,this.loose(e))),e.chain>0&&(this.phase===`wave`||this.boss)&&(e.ct-=n,e.ct<=0&&(e.chain=Math.max(0,e.chain-2),e.ct=this.d.chain*.7,e.chain||this.emit(`chainend`,e.x,e.y,{p:e.i}))),this.secret&&Math.hypot(b(e.x,this.secret.x,i),e.y+1-this.secret.y)<1.7&&(this.found.add(this.Z.id),this.emit(`secret`,this.secret.x,this.secret.y,{name:this.secret.name,id:this.Z.id}),this.add(e,2e3,e.x,e.y),this.secret=null)}}loose(e){let t=e.tools.quill,n=t>=2?3:1,r=t>=3?2:1;for(let i=0;i<n;i++){let a=this.quills.find(e=>!e.on);if(!a)return;let o=(n>1?(i-1)*.2:0)-.02;Object.assign(a,{on:!0,x:e.x+e.dir*1.3,y:e.y+1.25,vx:Math.cos(o)*23*e.dir+e.vx*.35,vy:Math.sin(o)*23+e.vy*.12,life:.62*(e.m.range||1),str:r,home:t>=4,p:e.i}),this.stat.quills++}this.emit(`quill`,e.x+e.dir*1.3,e.y+1.25,{L:t})}respawn(e){e.dead=!1;let t=null,n=-1e9;for(let r of this.solids){if(!r.on||r.kind===`raft`&&this.solids.length>14||r.y>this.H-4)continue;let i=y(r.x+r.w/2,this.W),a=Math.abs(b(i,e.x,this.W)),o=0;for(let e of this.foes)o+=Math.max(0,9-Math.hypot(b(e.x,i,this.W),e.y-r.y));this.boss&&(o+=Math.max(0,12-Math.abs(b(this.boss.x,i,this.W)))*.6);let s=-a*.35-o*1.6-Math.max(0,4-r.w);s>n&&(n=s,t=r)}this.place(e,t?t.x+t.w/2:this.nestX()),e.inv=K.inv,e.stun=0,e.since=9,this.emit(`back`,e.x,e.y,{p:e.i})}add(e,t,n,r,a){let o=this.mult(e),s=Math.round(t*o*(e.la.pay||1)/10)*10;for(e.score+=s,this.emit(`pts`,n,r,{v:s,m:o,label:a});e.score>=e.nextUp;)e.nextUp+=i*2,e.mounts++,this.emit(`extra`,e.x,e.y+2,{p:e.i});return s}mult(e){return Math.min(8,1+Math.floor(e.chain/2))}link(e,t=1){let n=this.mult(e);e.chain+=t,e.ct=this.d.chain,this.stat.chain=Math.max(this.stat.chain,e.chain),this.mult(e)>n&&this.emit(`chain`,e.x,e.y+2.5,{m:this.mult(e),p:e.i})}hurt(e,t,n){if(e.dead||e.out||e.inv>0&&!n||this.assist.safe&&!n)return!1;if(this.phase===`clear`)return e.inv=1,n&&this.respawn(e),!1;if(n&&(e.inv>0||this.assist.safe))return e.vy=10,e.y=this.L+.3,e.inv=Math.max(e.inv,.8),!1;if(e.tools.guard>0)return e.tools.guard=0,e.inv=1.3,e.vy=t===`lava`?11:5,n&&(e.y=this.L+.3),this.fz=.06,this.emit(`guard`,e.x,e.y+1,{p:e.i}),!0;e.mounts--,e.dead=!0,e.rt=.85,e.vy=5,e.chain=0,this.stat.lost++,this.zlost++,this.fz=.1;let r=e.tools;if(r.wing+r.lance+r.quill>(e.la.quill||0)){let t=r.quill>=Math.max(r.wing,r.lance)&&r.quill>Math.min(1,e.la.quill)?`quill`:r.wing>=r.lance?`wing`:`lance`;r[t]=Math.max(0,r[t]-1)}return e.pie&&(e.pie=0,this.item(`pie`,e.x,Math.max(e.y,this.L+7))),this.emit(`down`,e.x,e.y+1,{p:e.i,why:t,left:e.mounts}),!0}stepRiders(e){for(let t of this.riders){if(t.st===`taken`){let e=t.by;!e||e.gone?(t.st=`fall`,t.vy=0):(t.x=e.x,t.y=e.y-1)}else if(t.st===`fall`){t.t+=e,t.vy=g(t.vy,-1.7,3,e),t.vx=g(t.vx,Math.sin(t.t*1.7+t.ph)*1.1,2,e),t.x=y(t.x+t.vx*e,this.W),t.y+=t.vy*e;let n=this.topAt(t.x,t.y+.3);n&&t.y<=n.y+.05&&t.y>n.y-.8&&(t.y=n.y,t.st=`sit`,t.t=0,t.s=n,this.emit(`sit`,t.x,t.y)),t.y<this.L+.3&&(t.gone=1,this.emit(`hotseat`,t.x,this.L))}else if(t.st===`sit`){t.t+=e,t.s&&t.s.on?t.y=t.s.y:t.st=`fall`,t.y<this.L&&(t.gone=1,this.emit(`hotseat`,t.x,this.L));let n=this.d.smart>1?4:5.5;if(!t.wh&&t.t>n-1.6&&(t.wh=1,this.emit(`whistle`,t.x,t.y)),t.t>n){t.gone=1;let e=C(this,t.type,t.x,t.y+.2,{angry:1});e.vy=7,e.sp=.5,this.emit(`remount`,t.x,t.y)}}if(t.t>.22||t.st!==`fall`)for(let e of this.players)!e.dead&&!e.out&&!t.gone&&Math.hypot(b(e.x,t.x,this.W),e.y+1-t.y-.4)<1.65&&(t.gone=1,this.stat.catch++,this.link(e),this.add(e,t.st===`fall`?250:150,t.x,t.y+1,t.st===`fall`?`Caught`:``),this.emit(`catch`,t.x,t.y,{p:e.i,air:t.st===`fall`}))}}beat(e,t,n){e.gone=1;let r=e.T;if(t&&(this.stat.clash++,this.link(t),n&&this.stat.stoop++,this.add(t,r.pts*(n?1.5:1)*(e.angry?1.5:1),e.x,e.y+1.6,n?`Stoop`:``)),this.emit(`beat`,e.x,e.y+1,{type:e.type,dir:e.dir,sz:e.sz,id:e.id,dive:n}),r.rider&&!e.last&&this.riders.push({x:e.x,y:e.y+1.4,vx:e.vx*.3,vy:4,st:`fall`,t:0,type:e.type,rider:r.rider,ph:this.rnd()*6,id:e.id}),e.type===`thief`&&e.load&&(e.load.st=`fall`),e.type===`moth`)for(let e of this.foes)e.type===`moth`&&!e.gone&&(e.scare=.8)}item(e,t,n,r){let i={kind:e,x:y(t,this.W),y:n,vy:0,t:0,life:e===`pie`?1e9:15,ph:this.rnd()*6,...r};return this.items.push(i),this.emit(`item`,i.x,i.y,{kind:e}),i}freeSpot(){let e=this.players.find(e=>!e.out&&!e.dead)||this.players[0];for(let t=0;t<30;t++){let t=y(e.x+this.rnd.sign()*this.rnd.range(4,11),this.W),n=this.rnd.range(Math.max(this.L+5,e.y-4),Math.min(this.H-3,e.y+6));if(!this.inRock(t,n,1.2))return[t,n]}return[e.x,Math.min(this.H-3,e.y+4)]}nextTool(){let e=this.players.find(e=>!e.out)||this.players[0],t=e.tools,n=[];return this.assist.noquill||e.la.id===`bare`||t.quill<4&&n.push(`quill`,`quill`),t.wing<2&&n.push(`wing`),t.lance<2&&n.push(`lance`),t.guard||n.push(`guard`),this.z>=2&&!e.pepper&&n.push(`pepper`),this.stat.lost>2&&this.dropped%6==5?`feather`:n.length?this.rnd.pick(n):`feather`}stepItems(e){for(let t of this.items)if(t.t+=e,t.y+=Math.sin(t.t*1.6+t.ph)*.25*e-(t.t<3?.5:0)*e,t.y<this.L+2.5&&(t.y+=2*e),t.t>t.life)t.gone=1;else for(let e of this.players)!e.dead&&!e.out&&!t.gone&&Math.hypot(b(e.x,t.x,this.W),e.y+1-t.y)<1.75&&this.take(e,t);if((this.phase===`wave`||this.boss)&&(this.dropT-=e,this.dropT<=0)){this.dropT=this.d.drop,this.dropped++;let[e,t]=this.freeSpot();this.item(this.nextTool(),e,t)}}take(e,t){t.gone=1;let n=e.tools,r=t.kind;r===`horn`?this.horn(e):r===`pepper`?e.pepper=1:r===`feather`?(e.mounts++,this.emit(`extra`,e.x,e.y+2,{p:e.i})):r===`pie`?e.pie=1:n[r]<o[r].max?n[r]++:this.add(e,1e3,e.x,e.y+2),this.add(e,200,t.x,t.y),this.emit(`take`,t.x,t.y,{kind:r,p:e.i,lvl:n[r]})}horn(e){let t=0;for(let e of this.shots)e.on&&(e.on=!1,t++,this.emit(`pop`,e.x,e.y,{k:e.kind}));for(let t of this.foes)Math.abs(b(t.x,e.x,this.W))<24&&(t.vy=-9,t.st=`stag`,t.t=1.6);e.inv=Math.max(e.inv,1),this.add(e,20*t,e.x,e.y+2),this.fz=.1,this.emit(`horn`,e.x,e.y+1,{p:e.i}),this.boss&&this.boss.horn&&this.boss.horn()}stepQuills(e){for(let t of this.quills){if(!t.on)continue;if(t.life-=e,t.home){let n=null,r=9;for(let e of this.foes){let i=Math.hypot(b(e.x,t.x,this.W),e.y+1-t.y);i<r&&e.z>-1&&(r=i,n=e)}if(n){let r=Math.atan2(t.vy,t.vx),i=r+f(y(Math.atan2(n.y+1-t.y,b(n.x,t.x,this.W))-r+Math.PI,_)-Math.PI,-7*e,7*e),a=Math.hypot(t.vx,t.vy);t.vx=Math.cos(i)*a,t.vy=Math.sin(i)*a}}if(t.x=y(t.x+t.vx*e,this.W),t.y+=t.vy*e,t.life<=0||this.inRock(t.x,t.y)){t.on=!1,t.life>0&&this.emit(`qhit`,t.x,t.y);continue}let n=this.players[t.p];for(let e of this.foes)if(!e.gone&&e.z>-.8&&Math.hypot(b(e.x,t.x,this.W),e.y+1*e.sz-t.y)<+e.sz){t.on=!1,this.stat.hits++,n.chain&&(n.ct=Math.max(n.ct,this.d.chain*.8)),e.type===`moth`?this.beat(e,n):e.type===`thief`?++e.qh>=3&&this.beat(e,n):e.shield?(++e.qh>=9&&(e.shield=0,this.emit(`shield`,e.x,e.y+1)),this.emit(`ting`,t.x,t.y)):(e.vy=Math.max(-6,e.vy-1.9*t.str),e.dip=.3),n.score+=10,this.emit(`qhit`,t.x,t.y,{foe:1});break}if(t.on&&this.boss&&this.boss.quill&&this.boss.quill(t)&&(t.on=!1,this.emit(`ting`,t.x,t.y)),t.on&&t.str>1){for(let e of this.shots)if(e.on&&Math.hypot(b(e.x,t.x,this.W),e.y-t.y)<e.r+.3){e.on=!1,t.on=!1,this.emit(`pop`,e.x,e.y,{k:e.kind});break}}}}shot(e,t,n,r,i,a){let o=this.shots.find(e=>!e.on);return o?(Object.assign(o,{on:!0,kind:e,x:y(t,this.W),y:n,vx:r,vy:i,w:0,g:0,r:e===`hail`?.3:e===`ring`?.34:.2,life:7,t:0,gz:0,ph:0,...a}),o):null}aim(e,t,n){let r=this.near(e,t);if(!r)return[n,0];let i=b(r.x,e,this.W),a=r.y+K.hitY-t,o=Math.hypot(i,a)/n*this.d.lead;i+=r.vx*o*.7,a+=r.vy*o*.3;let s=Math.hypot(i,a)||1;return[i/s*n,a/s*n]}fan(e,t,n,r,i,a,o){let[s,c]=this.aim(t,n,a),l=Math.atan2(c,s);for(let s=0;s<r;s++){let c=l+(r>1?(s/(r-1)-.5)*i:0);this.shot(e,t,n,Math.cos(c)*a,Math.sin(c)*a,o)}this.emit(`fire`,t,n,{kind:e,n:r})}circle(e,t,n,r,i,a=0,o){for(let s=0;s<r;s++){let c=a+s/r*_;this.shot(e,t,n,Math.cos(c)*i,Math.sin(c)*i,o)}this.emit(`fire`,t,n,{kind:e,n:r})}stepShots(e){for(let t of this.shots)if(t.on){if(t.t+=e,t.life-=e,t.w){let n=Math.cos(t.w*e),r=Math.sin(t.w*e),i=t.vx;t.vx=i*n-t.vy*r,t.vy=i*r+t.vy*n}if(t.g&&(t.vy-=t.g*e),t.x=y(t.x+t.vx*e,this.W),t.y+=t.vy*e,t.life<=0||t.y>this.H+6)t.on=!1;else if(t.y<this.L)t.on=!1,this.emit(`splash`,t.x,this.L,{big:.2});else if(t.t>.25&&!t.thru&&this.inRock(t.x,t.y))t.on=!1,this.emit(`pop`,t.x,t.y,{k:t.kind});else for(let e of this.players){if(e.dead||e.out)continue;let n=Math.hypot(b(e.x,t.x,this.W),e.y+(e.duck?.5:K.hitY)-t.y);if(n<t.r+K.hitR){if(e.inv>0)continue;t.on=!1,this.hurt(e,`shot`);break}n<1.15&&!t.gz&&e.inv<=0&&(t.gz=1,this.stat.graze++,e.chain&&(e.ct=Math.max(e.ct,this.d.chain*.8)),e.score+=20,this.emit(`graze`,t.x,t.y))}}}lance(e){return e.y+K.lanceY+.17*e.tools.lance}clashes(e){for(let t of this.players)if(!t.dead&&!t.out){for(let n of this.foes){if(n.gone||n.z<-.9||n.sp>0||(n.cd-=e,n.cd>0))continue;let r=b(t.x,n.x,this.W),i=t.y+K.bodyY-n.y-n.sz;if(r*r+i*i>(K.bodyR+.86*n.sz)**2)continue;let a=this.lance(t)-(n.y+K.lanceY*n.sz+(n.tip||0)),o=n.T,s=t.vy<-9||t.wasFold>0;n.cd=.4;let c=this.level*(n.type===`lancer`||n.boss?1.3:1),l=(e,i)=>{t.vx=m(r||t.dir)*e,t.vy=Math.max(t.vy,i),n.vx=-m(r||t.dir)*e*.8};if(!o.rider&&n.type===`thief`||n.type===`moth`&&a>-.25)this.fz=.03,this.beat(n,t,s),t.vy=Math.max(t.vy,3.5);else if(a>c&&!n.up){if(n.shield){n.shield=0,this.fz=.05,l(7,6),n.vy=-5,this.link(t),this.add(t,150,n.x,n.y+2,`Shield`),this.emit(`shield`,n.x,n.y+1.4),n.cd=.7;continue}n.hp--,this.fz=n.boss?.1:s?.075:.045,t.vy=Math.max(t.vy*-.25,6.4),t.since=.2,n.hp<=0?this.beat(n,t,s):(n.vy=-7,n.st=`stag`,n.t=1,n.cd=1.4,n.hurtT=1,this.link(t),this.add(t,400,n.x,n.y+2),this.emit(`wound`,n.x,n.y+1.4,{type:n.type}),n.onHit&&n.onHit(this,n))}else a<-c&&t.inv<=0&&!n.meek&&n.st!==`stag`?this.hurt(t,`clash`)&&(n.vy=Math.max(n.vy,3)):(l(9.5,2.5),n.vy=Math.max(n.vy,1.5),this.stat.parry++,this.fz=.03,t.chain&&(t.ct=this.d.chain),this.emit(`clang`,t.x-r/2,t.y+1.6,{up:n.up}))}this.boss&&this.boss.clash&&this.boss.clash(t,e);let n=this.drake;n.st===`leap`&&Math.hypot(b(t.x,n.x,this.W),t.y+1-n.y)<1.75&&(t.pepper?(t.pepper=0,n.calm=30,n.st=`fall`,this.stat.fed++,this.link(t),this.add(t,1500,n.x,n.y+1,`Fed the drake`),t.vy=8,this.emit(`fed`,n.x,n.y)):this.hurt(t,`drake`)&&(n.st=`fall`))}if(this.players.length>1){let[t,n]=this.players;if(!t.dead&&!n.dead&&!t.out&&!n.out&&(this.pp=(this.pp||0)-e)<=0){let e=b(t.x,n.x,this.W);Math.hypot(e,t.y-n.y)<1.5&&(t.vx=m(e)*7,n.vx=-m(e)*7,this.pp=.5,this.emit(`clang`,n.x+e/2,t.y+1.5,{soft:1}))}}}stepDrake(e){let t=this.drake,n=this.W;if(this.boss&&this.boss.usesDrake){t.st=`away`,t.y=-4;return}t.st===`away`&&(t.st=`swim`),t.calm-=e;let r=this.w&&this.phase===`wave`&&this.wt>(this.w.par||30)+14?1:0;if(t.late=r,t.st===`swim`){t.y=this.L-1.6,t.t-=e;let i=null,a=1e9,o=this.L+3.6+r*2.5;for(let e of[...this.players.filter(e=>!e.dead&&!e.out),...this.foes.filter(e=>e.z>-.5)]){if(e.y>o||e.ground)continue;let r=Math.abs(b(e.x,t.x,n));r<a&&(a=r,i=e)}let s=i&&t.calm<=0?m(b(i.x,t.x,n))*(7+3*r):t.dir*2.4;t.vx=g(t.vx,s,2.5,e),t.x=y(t.x+t.vx*e,n),this.rnd()<.1*e&&(t.dir*=-1),i&&t.calm<=0&&t.t<=0&&a<2.2&&!this.rockLow(t.x)&&(t.st=`warn`,t.t=.72*this.d.warn,t.dir=m(i.vx||t.vx),this.emit(`drakewarn`,t.x,this.L))}else if(t.st===`warn`)t.t-=e,t.t<=0&&(t.st=`leap`,t.t=0,t.x0=t.x,this.rockLow(t.x+t.dir*3)&&(t.dir*=-1),this.emit(`drakeleap`,t.x,this.L));else if(t.st===`leap`||t.st===`fall`){t.t+=e;let i=t.t/1.15;if(t.x=y(t.x0+t.dir*3.4*i,n),t.y=this.L-1.6+(6.4+2.4*r)*Math.sin(Math.PI*Math.min(1,i)),t.st===`leap`)for(let e of this.foes)!e.gone&&e.z>-.5&&Math.hypot(b(e.x,t.x,n),e.y+1-t.y)<1.6&&(this.beat(e,null),this.emit(`chomp`,t.x,t.y));i>=1&&(t.st=`swim`,t.t=4.5/this.Z.drake*this.d.fire*(r?.4:1),this.emit(`splash`,t.x,this.L,{big:1.6}))}}rockLow(e){for(let t of this.solids)if(t.on&&t.kind===`rock`&&t.y-t.h<this.L+1&&Math.abs(b(e,t.x+t.w/2,this.W))<t.w/2+1.2)return!0;return!1}list(){return this.mode===`attack`||this.mode===`endless`?null:u[this.z]}begin(e){if(this.w=e,this.wt=0,this.wlost=this.stat.lost,this.q=[],this.eq=[],e.rest){this.phase=`rest`,this.pt=e.t;let t=this.nestX(),n=this.topAt(t)||{y:4};this.emit(`rest`,t,n.y,{n:e.n}),this.item(this.nextTool(),t-3,n.y+2.4),this.item(this.stat.lost&&this.zlost>1?`feather`:`guard`,t+3,n.y+2.4);return}if(e.boss){this.phase=`bosscard`,this.pt=e.big?2.6:1.6,this.emit(`bosswarn`,0,0,{n:e.n,id:e.boss,big:e.big});return}this.phase=`wave`,this.emit(`wave`,0,0,{n:e.n,wi:this.wi});let t=this.lap+ +(this.diff===`brutal`);for(let[n,r,i,a]of e.s){let e=i+(t&&r!==`moth`&&r!==`bulwark`?+(this.rnd()<.35*t):0);this.q.push({t:n,type:r,n:e,how:a})}for(let[t,n]of e.ev||[])this.eq.push({t,k:n});this.players.length>1&&this.q.push({t:3,type:`drifter`,n:1+(this.z>1),how:`B`}),this.dark=0}spawnGroup(e){let t=this.players.find(e=>!e.out&&!e.dead)||this.players[0],n=e.n,r=this.w&&this.w.hi,i=e.how===`L`?-1:e.how===`R`?1:this.rnd.sign();for(let a=0;a<n;a++){let o=i*(13+a*2.6),s;if(e.how===`B`&&(o=(a-(n-1)/2)*6+i*7),e.how===`S`){let e=a/n*_;o=Math.cos(e)*11}e.how===`T`&&(o=i*(6+a*4.5)),s=f(t.y+this.rnd.range(-1.5,3)+(r?4:0)+(e.how===`T`?6:0)+(e.how===`S`?Math.sin(a/n*_)*4:0),this.L+4.5,this.H-3.2),e.type===`skimmer`&&(s=f(this.L+5+(a*2+(this.rnd()*3|0))%5*2.8+(r?4:0),this.L+4.5,this.H-3.5));let c=y(t.x+o,this.W);for(let e=0;e<12&&this.inRock(c,s+1,1);e++)(s+=1.4)>this.H-3&&(s=this.L+5,c=y(c+i*2,this.W));C(this,e.type,c,s,{how:e.how,side:i,k:a})}this.emit(`enter`,y(t.x+i*10,this.W),t.y+3,{type:e.type,n,how:e.how,side:i})}event(e){let t=this.players.find(e=>!e.out&&!e.dead)||this.players[0],n=this.rnd;if(this.emit(`event`,0,0,{k:e}),e===`updrop`){let[e,t]=this.freeSpot();this.item(this.nextTool(),e,t),this.dropT=Math.max(this.dropT,30)}if(e===`horn`){let[e,t]=this.freeSpot();this.item(`horn`,e,t)}if(e===`gulls`){let e=n.sign();this.flocks.push({x:t.x-e*24,vx:e*8.5,t:7,s:e})}if(e===`vents`)for(let e of this.vents)e.force=4;if(e===`tide`&&(this.tide=3.1,this.tideT=11),e===`surge`){this.tide=4.4,this.tideT=13;for(let e of this.solids)e.kind===`raft`&&(e.away=15,e.on=!1)}if(e===`dark`&&(this.dark=1),e===`archfall`&&(this.emit(`rumble`,44,13),this.later(1.5,()=>{for(let e of[1,2,6])this.breakSolid(e);for(let e of this.swings)e.i<2&&(e.off=1);for(let e=0;e<16;e++)this.later(e*.16,()=>this.stones.push({x:y(25+e*7.3%38,this.W),y:15+n()*5,vx:n.range(-1,1),vy:-1,r:n.range(.6,1.25),a:n()*6,va:n.range(-3,3)}))})),e===`bolts`)for(let e=0;e<5;e++)this.later(e*.45,()=>{let r=this.near(t.x,t.y)||t,i=y(e<2&&this.Z.rods?this.Z.rods.reduce((e,t)=>Math.abs(b(t,r.x,this.W))<Math.abs(b(e,r.x,this.W))?t:e):r.x+n.range(-9,9),this.W);this.strike(i)})}strike(e){let t=this.topAt(e);this.bolts.push({x:e,y:t?t.y:this.L,t:+this.d.warn,hot:0}),this.stat.bolts++,this.emit(`boltwarn`,e,t?t.y:this.L)}later(e,t){(this.lt||=[]).push({t:e,f:t})}alive(){return this.foes.length||this.riders.some(e=>e.st!==`taken`)}makeEndless(){let e=this.stat.waves,t=Math.min(4,Math.floor(e/4)+(this.rnd()<.5?0:this.z)),n=u[Math.min(4,t)].filter(e=>e.s&&!(e.ev||[]).some(e=>e[1]===`archfall`&&this.z!==2)),r={...this.rnd.pick(n)};return r.ev&&=r.ev.filter(e=>e[1]===`archfall`?this.solids[1].on&&this.z===2:e[1]===`vents`?this.vents.length:e[1]!==`surge`||this.z===3),this.rnd()<.25&&(r.ev||=[]).push([4,this.rnd.pick([`gulls`,`horn`,`tide`])]),r}direct(e){if(this.lt)for(let t of this.lt)t.t-=e,t.t<=0&&!t.done&&(t.done=1,t.f());if(this.lt&&this.t*2%1<.01&&(this.lt=this.lt.filter(e=>!e.done)),this.clock>0&&this.phase!==`over`&&this.phase!==`card`&&(this.clock-=e,this.clock<=0))this.clock=0,this.phase=`over`,this.timeUp=1,this.emit(`over`,0,0,{time:1});else if(this.phase!==`over`&&this.players.every(e=>e.out))this.phase=`over`,this.emit(`over`);else if(this.phase===`card`||this.phase===`gap`)this.pt-=e,this.pt<=0&&this.advance();else if(this.phase===`rest`)this.pt-=e,this.pt<=0&&this.advance();else if(this.phase===`bosscard`)this.pt-=e,this.pt<=0&&(this.phase=`boss`,this.boss=function(e,t){return S[t]||t===`lances`?new D(e,t):new k[t](e,t)}(this,this.w.boss),this.emit(`boss`,this.boss.x,this.boss.y,{id:this.w.boss}));else if(this.phase===`wave`){this.wt+=e;for(let e of this.q)!e.done&&this.wt>=e.t&&(e.done=1,this.spawnGroup(e));for(let e of this.eq)!e.done&&this.wt>=e.t&&(e.done=1,this.event(e.k));let t=this.q.some(e=>!e.done);if(t&&!this.foes.length&&this.wt>1.5){let e=this.q.filter(e=>!e.done).sort((e,t)=>e.t-t.t)[0];e.t-this.wt>1.2&&(e.t=this.wt+1.2)}!t&&!this.alive()&&this.waveDone()}else if(this.phase===`boss`&&this.boss.dead){let e=this.boss;this.boss=null,this.stat.bosses++;for(let e of this.shots)e.on&&(e.on=!1,this.emit(`pop`,e.x,e.y,{k:e.kind}));for(let t of this.players)t.out||(this.link(t,2),this.add(t,e.pts||5e3,t.x,t.y+3,this.w.n));this.emit(`bossdown`,e.x,e.y,{id:this.w.boss,big:this.w.big,how:e.how}),this.phase=`gap`,this.pt=this.w.big?3.4:2.2}}waveDone(){this.stat.waves++;let e=this.stat.lost===this.wlost,t=this.wt<this.w.par*.75;for(let n of this.players)n.out||(n.score+=500+(e?500:0)+(t?500:0));this.emit(`wavedone`,0,0,{clean:e,fast:t,wi:this.wi}),this.phase=`gap`,this.pt=1.1}advance(){if(this.wi++,this.mode===`attack`)return this.begin(this.makeEndless());if(this.mode===`endless`){if(this.wi&&this.wi%5==0){let e=(this.z+1)%5;return e||this.lap++,this.emit(`passzone`,0,0,{z:this.z}),this.loadZone(e)}if(this.wi===4&&this.stat.waves>8){let e=u[this.z].filter(e=>e.boss&&!e.big)[0];return this.begin(e)}return this.begin(this.makeEndless())}let e=this.list();if(this.mode===`rush`)for(;this.wi<e.length&&!e[this.wi].boss&&!e[this.wi].rest;)this.wi++;if(this.wi>=e.length){this.phase=`clear`;for(let e of this.players)e.inv=9;this.emit(`zoneclear`,0,0,{z:this.z,lost:this.zlost,time:this.zt})}else this.begin(e[this.wi])}nextZone(){let e=this.z+1;e>4&&(e=0,this.lap++);for(let e of this.players)e.out&&this.players.length>1&&(e.out=!1,e.dead=!1,e.mounts=1);this.loadZone(e,0)}continue(){if(this.conts<=0||this.mode===`attack`)return!1;this.conts--,this.contUsed++;let e=this.wi;for(let e of this.players)e.out=e.dead=!1,e.mounts=this.d.mounts,e.score=0,e.chain=0,e.nextUp=i;let t=this.z,n=this.solids.filter(e=>!e.on&&e.kind===`rock`).map(e=>e.i),r=this.w&&this.w.boss;if(this.loadZone(t,e),!r)for(let e of n)this.solids[e].on=!1;return this.phase=`gap`,this.pt=1.2,this.dropT=6,!0}snapshot(){return{mode:this.mode,diff:this.diff,zone:this.z,wave:Math.max(0,this.wi),lap:this.lap,conts:this.conts,contUsed:this.contUsed,stat:{...this.stat},found:[...this.found],players:this.players.map(e=>({mount:e.m.id,lance:e.la.id,coat:e.coat,tools:{...e.tools},mounts:Math.max(1,e.mounts),score:e.score,nextUp:e.nextUp}))}}static restore(t,n={}){let r=new e({...n,mode:t.mode,diff:t.diff,zone:t.zone,wave:t.wave,lap:t.lap,players:t.players,found:t.found,seed:Date.now()&65535});return r.conts=t.conts,r.contUsed=t.contUsed,Object.assign(r.stat,t.stat),r.players.forEach((e,n)=>{let r=t.players[n];Object.assign(e.tools,r.tools),e.mounts=r.mounts,e.score=r.score,e.nextUp=r.nextUp}),r}},ee=class{constructor(e=1,t=0){this.s=e,this.i=t,this.think=0,this.out={x:0,duck:!1,flap:!1},this.since=0,this.ay=8,this.wx=0}step(e,t){let n=this.out,r=e.players[this.i];if(e.W,n.flap=!1,!r||r.dead||r.out)return n;this.think-=t,this.since+=t,this.think<=0&&(this.think=.24-.17*this.s,this.plan(e,r)),n.x=this.wx;let i=r.y+r.vy*.16<this.ay,a=this.s>.4?.3:.2;return i&&this.since>a&&(n.flap=!0,this.since=0),n.duck=this.dive&&!i&&r.y>this.ay+1.5,n}plan(e,t){let n=e.W,r=e.L,i=null,a=null,o=1e9;this.dive=!1;let s=t.y+1,c=e.boss;for(let r of e.items){let e=Math.hypot(b(r.x,t.x,n),r.y-s),c=e-(r.kind===`pie`?60:4);c<o&&e<30&&(o=c,i=r.x,a=r.y-1)}for(let r of e.riders)if(r.st!==`taken`){let e=Math.hypot(b(r.x,t.x,n),r.y-s);e-5<o&&(o=e-5,i=r.x,a=r.y-.6)}let l=null,u=1e9;for(let r of e.foes)if(r.z>-4){let e=Math.hypot(b(r.x,t.x,n),r.y-t.y);e<u&&(u=e,l=r)}if(l&&u-3<o){let e=l,r=b(e.x,t.x,n),s=e.y+.95*e.sz+(e.vy>0?.7:.15);t.y>s||e.type===`thief`?(i=e.x+e.vx*.15,a=Math.max(s,e.y+.5),this.dive=t.y>s+4&&Math.abs(r)<3):(a=s+1.6,i=Math.abs(r)<4.5?t.x-m(r||1)*5:e.x),e.up&&(a+=3),o=0}if(c&&!c.dead&&c.weak&&!e.items.some(e=>e.kind===`pie`)){let s=null;if(c.id===`ironbeak`){let e=c.how();s=[e.x,e.top]}else if(c.id===`kettle`){let e=c.tw.filter(e=>e.hp>0).sort((e,t)=>e.y-t.y)[0];e&&(s=[e.x,e.y+2.7])}else if(c.id===`scissor`)s=c.st===`line`?null:[c.x,c.y+2.7];else if(c.id===`barge`){if(c.ph<3){let e=c.g6.filter(e=>e.on).map(e=>c.gull(e)).sort((e,r)=>Math.abs(b(e.x,t.x,n))-Math.abs(b(r.x,t.x,n)))[0];e&&(s=[e.x,e.y+1.75])}else c.st===`admiral`&&(s=[c.ax,c.ay+1.6])}else if(c.id===`rises`)s=c.st===`rest`?[c.hx,c.hy+1.6]:null;else if(c.id===`hail`){if(!c.drake)s=[c.mx,c.my+2];else if(c.ph===1)s=[c.hx-c.dir*.8,c.hy+3.3];else if(t.pie){if(s=c.open>.5?[c.hx+c.dir*1.6,c.hy-.4]:null){this.go(e,t,s[0],s[1]-.6);return}}else s=[c.hx,c.hy+2.4]}if(s){let e=b(s[0],t.x,n),r=s[1]-K.lanceY+.35;t.y>r?(i=s[0],a=r+.2):(i=Math.abs(e)<5?t.x-m(e||1)*6:s[0],a=r+2.2),o=0}else i=c.id===`rises`?t.x+3:t.x+(e.t%4<2?3:-3),a=c.id===`rises`?r+13.5:c.st===`line`?c.ly>r+9?c.ly-5:c.ly+5:e.L+11}i===null&&(i=t.x+2,a=Math.max(r+7,8)),this.go(e,t,i,a)}go(e,t,n,r){let i=e.W,a=e.L,o=f(b(n,t.x,i)*.9-t.vx*.12,-1,1),s=Math.max(r,a+4.4);if(e.d.smart!==void 0&&e.drake.st===`warn`&&Math.abs(b(e.drake.x,t.x,i))<5&&(s=a+8),this.s>.3){for(let n of e.shots)if(n.on){let e=b(n.x,t.x,i),r=n.y-t.y-1.15,a=n.vx-t.vx*.8,c=n.vy-t.vy*.5-n.g*.3,l=a*a+c*c||1,u=f(-(e*a+r*c)/l,0,.8*this.s),d=e+a*u,p=r+c*u;if(Math.hypot(d,p)<1.05&&u>0){s+=p>0?-2.5:2.5,o=f(o-m(d)*.7,-1,1);break}}}for(let n of e.bolts)Math.abs(b(n.x,t.x,i))<2.4&&n.t<.9&&(o=-m(b(n.x,t.x,i))||1);for(let n of e.stones.concat(e.swings.filter(e=>!e.off)))Math.hypot(b(n.x,t.x,i),n.y-t.y-1)<3.4&&(o=-m(b(n.x,t.x,i))||1);let c=m(o||t.vx),l=e.inRock(t.x+c*2,t.y+1,.8)||e.inRock(t.x+c*3.6,t.y+1,.8);if(l&&Math.abs(o)>.15){let n=l.y+.8,r=l.y-l.h-2.4;s=r>a+3&&Math.abs(r-t.y)+Math.abs(s-r)*.5<Math.abs(n-t.y)+Math.abs(s-n)*.5||n>e.H-2?r:n}let u=e.inRock(t.x,t.y+3.4,.3);u&&s>t.y+1.5&&(o=b(t.x,u.x+u.w/2,i)>=0?1:-1);let d=e.inRock(t.x,t.y-1,.3);d&&s<t.y-1.5&&(o=b(t.x,d.x+d.w/2,i)>=0?1:-1),this.wx=o,this.ay=Math.min(s,e.H-3)}},te=`attached`,j=1e3,M=1001,ne=1002,re=1003,ie=1004,ae=1005,oe=1006,se=1007,ce=1008,le=1009,ue=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,ge=1016,_e=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,at=1022,ot=1023,st=1026,ct=1027,lt=1028,ut=1029,dt=1030,ft=1031,pt=1033,mt=33776,ht=33777,gt=33778,_t=33779,N=35840,en=35841,tn=35842,nn=35843,P=36196,rn=37492,F=37496,I=37488,an=37489,on=37490,sn=37491,cn=37808,ln=37809,un=37810,dn=37811,fn=37812,pn=37813,mn=37814,hn=37815,gn=37816,_n=37817,er=37818,tr=37819,nr=37820,rr=37821,ir=36492,ar=36494,or=36495,sr=36283,cr=36284,lr=36285,ur=36286,dr=2300,fr=2301,pr=2302,mr=2303,hr=2400,gr=2401,_r=2402,ei=3200,ti=`srgb`,ni=`srgb-linear`,ri=`linear`,ii=`srgb`,ai=7680,oi=35044,si=35048,ci=2e3;function li(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ui={};function di(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=fi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pi(...e){let t=e.join(` `);t in ui||(ui[t]=!0,L(...e))}var mi={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_i=Math.PI/180,ea=180/Math.PI;function ta(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gi[e&255]+gi[e>>8&255]+gi[e>>16&255]+gi[e>>24&255]+`-`+gi[t&255]+gi[t>>8&255]+`-`+gi[t>>16&15|64]+gi[t>>24&255]+`-`+gi[n&63|128]+gi[n>>8&255]+`-`+gi[n>>16&255]+gi[n>>24&255]+gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function na(e,t,n){return(1-n)*e+n*t}function ra(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ia(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},aa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new V,sa=new aa,H=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ca=new H,la=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ua=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),U=function(){let e={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=da(e.r),e.g=da(e.g),e.b=da(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fa(e.r),e.g=fa(e.g),e.b=fa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ri:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return pi(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return pi(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ni]:{primaries:t,whitePoint:r,transfer:ri,toXYZ:la,fromXYZ:ua,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:r,transfer:ii,toXYZ:la,fromXYZ:ua,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),e}();function da(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pa,ma=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pa===void 0&&(pa=li(`canvas`)),pa.width=e.width,pa.height=e.height;let t=pa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=li(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=da(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(da(t[e]/255)*255):t[e]=da(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ha=0,ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_a(r[t].image)):e.push(_a(r[t]))}else e=_a(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _a(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ma.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var eo=0,to=new V,no=class e extends hi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=M,i=M,a=oe,o=ce,s=ot,c=le,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=ta(),this.name=``,this.source=new ga(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case j:e.x-=Math.floor(e.x);break;case M:e.x=e.x<0?0:1;break;case ne:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case j:e.y-=Math.floor(e.y);break;case M:e.y=e.y<0?0:1;break;case ne:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};no.DEFAULT_IMAGE=null,no.DEFAULT_MAPPING=300,no.DEFAULT_ANISOTROPY=1;var ro=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ro(0,0,e,t),this.scissorTest=!1,this.viewport=new ro(0,0,e,t),this.textures=[];let r=new no({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ga(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},ao=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends no{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=M,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends no{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=M,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},W=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/co.setFromMatrixColumn(e,0).length(),i=1/co.setFromMatrixColumn(e,1).length(),a=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uo,e,fo)}lookAt(e,t,n){let r=this.elements;return ho.subVectors(e,t),ho.lengthSq()===0&&(ho.z=1),ho.normalize(),po.crossVectors(n,ho),po.lengthSq()===0&&(Math.abs(n.z)===1?ho.x+=1e-4:ho.z+=1e-4,ho.normalize(),po.crossVectors(n,ho)),po.normalize(),mo.crossVectors(ho,po),r[0]=po.x,r[4]=mo.x,r[8]=ho.x,r[1]=po.y,r[5]=mo.y,r[9]=ho.y,r[2]=po.z,r[6]=mo.z,r[10]=ho.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=co.set(r[0],r[1],r[2]).length(),o=co.set(r[4],r[5],r[6]).length(),s=co.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lo.copy(this);let c=1/a,l=1/o,u=1/s;return lo.elements[0]*=c,lo.elements[1]*=c,lo.elements[2]*=c,lo.elements[4]*=l,lo.elements[5]*=l,lo.elements[6]*=l,lo.elements[8]*=u,lo.elements[9]*=u,lo.elements[10]*=u,t.setFromRotationMatrix(lo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ci,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ci,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},co=new V,lo=new W,uo=new V(0,0,0),fo=new V(1,1,1),po=new V,mo=new V,ho=new V,go=new W,_o=new aa,es=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return go.makeRotationFromQuaternion(e),this.setFromRotationMatrix(go,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _o.setFromEuler(this),this.setFromQuaternion(_o,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER=`XYZ`;var ts=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ns=0,rs=new V,is=new aa,as=new W,os=new V,ss=new V,cs=new V,ls=new aa,us=new V(1,0,0),ds=new V(0,1,0),fs=new V(0,0,1),ps={type:`added`},ms={type:`removed`},hs={type:`childadded`,child:null},gs={type:`childremoved`,child:null},_s=class e extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=ta(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new es,r=new aa,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new H}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(us,e)}rotateY(e){return this.rotateOnAxis(ds,e)}rotateZ(e){return this.rotateOnAxis(fs,e)}translateOnAxis(e,t){return rs.copy(e).applyQuaternion(this.quaternion),this.position.add(rs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(us,e)}translateY(e){return this.translateOnAxis(ds,e)}translateZ(e){return this.translateOnAxis(fs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?os.copy(e):os.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(ss,os,this.up):as.lookAt(os,ss,this.up),this.quaternion.setFromRotationMatrix(as),r&&(as.extractRotation(r.matrixWorld),is.setFromRotationMatrix(as),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ps),hs.child=e,this.dispatchEvent(hs),hs.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ms),gs.child=e,this.dispatchEvent(gs),gs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ps),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,cs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,ls,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};_s.DEFAULT_UP=new V(0,1,0),_s.DEFAULT_MATRIX_AUTO_UPDATE=!0,_s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ec=class extends _s{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tc={type:`move`},nc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ec,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ec,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ec,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ec;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ic={h:0,s:0,l:0},ac={h:0,s:0,l:0};function oc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,U.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=U.workingColorSpace){return this.r=e,this.g=t,this.b=n,U.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=U.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oc(i,r,e+1/3),this.g=oc(i,r,e),this.b=oc(i,r,e-1/3)}return U.colorSpaceToWorking(this,r),this}setStyle(e,t=ti){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let n=rc[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return U.workingToColorSpace(sc.copy(this),e),Math.round(z(sc.r*255,0,255))*65536+Math.round(z(sc.g*255,0,255))*256+Math.round(z(sc.b*255,0,255))}getHexString(e=ti){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=U.workingColorSpace){U.workingToColorSpace(sc.copy(this),t);let n=sc.r,r=sc.g,i=sc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=U.workingColorSpace){return U.workingToColorSpace(sc.copy(this),t),e.r=sc.r,e.g=sc.g,e.b=sc.b,e}getStyle(e=ti){U.workingToColorSpace(sc.copy(this),e);let t=sc.r,n=sc.g,r=sc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ic),this.setHSL(ic.h+e,ic.s+t,ic.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ic),e.getHSL(ac);let n=na(ic.h,ac.h,t),r=na(ic.s,ac.s,t),i=na(ic.l,ac.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sc=new G;G.NAMES=rc;var cc=class extends _s{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lc=new V,uc=new V,dc=new V,fc=new V,pc=new V,mc=new V,hc=new V,gc=new V,_c=new V,el=new V,tl=new ro,nl=new ro,rl=new ro,il=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lc.subVectors(e,t),r.cross(lc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lc.subVectors(r,t),uc.subVectors(n,t),dc.subVectors(e,t);let a=lc.dot(lc),o=lc.dot(uc),s=lc.dot(dc),c=uc.dot(uc),l=uc.dot(dc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fc)!==null&&fc.x>=0&&fc.y>=0&&fc.x+fc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fc.x),s.addScaledVector(a,fc.y),s.addScaledVector(o,fc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tl.setScalar(0),nl.setScalar(0),rl.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tl,i.x),a.addScaledVector(nl,i.y),a.addScaledVector(rl,i.z),a}static isFrontFacing(e,t,n,r){return lc.subVectors(n,t),uc.subVectors(e,t),lc.cross(uc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lc.subVectors(this.c,this.b),uc.subVectors(this.a,this.b),lc.cross(uc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pc.subVectors(r,n),mc.subVectors(i,n),gc.subVectors(e,n);let s=pc.dot(gc),c=mc.dot(gc);if(s<=0&&c<=0)return t.copy(n);_c.subVectors(e,r);let l=pc.dot(_c),u=mc.dot(_c);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(pc,a);el.subVectors(e,i);let f=pc.dot(el),p=mc.dot(el);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pc,a).addScaledVector(mc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},al=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sl):sl.fromBufferAttribute(r,t),sl.applyMatrix4(e.matrixWorld),this.expandByPoint(sl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sl),sl.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),gl.subVectors(this.max,hl),ll.subVectors(e.a,hl),ul.subVectors(e.b,hl),dl.subVectors(e.c,hl),fl.subVectors(ul,ll),pl.subVectors(dl,ul),ml.subVectors(ll,dl);let t=[0,-fl.z,fl.y,0,-pl.z,pl.y,0,-ml.z,ml.y,fl.z,0,-fl.x,pl.z,0,-pl.x,ml.z,0,-ml.x,-fl.y,fl.x,0,-pl.y,pl.x,0,-ml.y,ml.x,0];return!tu(t,ll,ul,dl,gl)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,ll,ul,dl,gl))?!1:(_l.crossVectors(fl,pl),t=[_l.x,_l.y,_l.z],tu(t,ll,ul,dl,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ol[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ol[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ol[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ol[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ol[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ol[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ol[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ol[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ol)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ol=[new V,new V,new V,new V,new V,new V,new V,new V],sl=new V,cl=new al,ll=new V,ul=new V,dl=new V,fl=new V,pl=new V,ml=new V,hl=new V,gl=new V,_l=new V,eu=new V;function tu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eu.fromArray(e,a);let o=i.x*Math.abs(eu.x)+i.y*Math.abs(eu.y)+i.z*Math.abs(eu.z),s=t.dot(eu),c=n.dot(eu),l=r.dot(eu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var nu=new V,ru=new B,iu=0,au=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=oi,this.updateRanges=[],this.gpuType=he,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix3(e),this.setXY(t,ru.x,ru.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix4(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyNormalMatrix(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.transformDirection(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ra(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ia(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ra(t,this.array)),t}setX(e,t){return this.normalized&&(t=ia(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ra(t,this.array)),t}setY(e,t){return this.normalized&&(t=ia(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ra(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ia(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ra(t,this.array)),t}setW(e,t){return this.normalized&&(t=ia(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ia(t,this.array),n=ia(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ia(t,this.array),n=ia(n,this.array),r=ia(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ia(t,this.array),n=ia(n,this.array),r=ia(r,this.array),i=ia(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},ou=class extends au{constructor(e,t,n){super(new Uint16Array(e),t,n)}},su=class extends au{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cu=class extends au{constructor(e,t,n){super(new Float32Array(e),t,n)}},lu=new al,uu=new V,du=new V,fu=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uu.subVectors(e,this.center);let t=uu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uu.copy(e.center).add(du)),this.expandByPoint(uu.copy(e.center).sub(du)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pu=0,mu=new W,hu=new _s,gu=new V,_u=new al,ed=new al,td=new V,nd=class e extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ta(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?su:ou)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mu.makeRotationFromQuaternion(e),this.applyMatrix4(mu),this}rotateX(e){return mu.makeRotationX(e),this.applyMatrix4(mu),this}rotateY(e){return mu.makeRotationY(e),this.applyMatrix4(mu),this}rotateZ(e){return mu.makeRotationZ(e),this.applyMatrix4(mu),this}translate(e,t,n){return mu.makeTranslation(e,t,n),this.applyMatrix4(mu),this}scale(e,t,n){return mu.makeScale(e,t,n),this.applyMatrix4(mu),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gu).negate(),this.translate(gu.x,gu.y,gu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_u.setFromBufferAttribute(n),this.morphTargetsRelative?(td.addVectors(this.boundingBox.min,_u.min),this.boundingBox.expandByPoint(td),td.addVectors(this.boundingBox.max,_u.max),this.boundingBox.expandByPoint(td)):(this.boundingBox.expandByPoint(_u.min),this.boundingBox.expandByPoint(_u.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(_u.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ed.setFromBufferAttribute(n),this.morphTargetsRelative?(td.addVectors(_u.min,ed.min),_u.expandByPoint(td),td.addVectors(_u.max,ed.max),_u.expandByPoint(td)):(_u.expandByPoint(ed.min),_u.expandByPoint(ed.max))}_u.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)td.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(td));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)td.fromBufferAttribute(a,t),o&&(gu.fromBufferAttribute(e,t),td.add(gu)),r=Math.max(r,n.distanceToSquared(td))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new au(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new au(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)td.fromBufferAttribute(e,t),td.normalize(),e.setXYZ(t,td.x,td.y,td.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new au(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},rd=0,id=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ta(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ad=new V,od=new V,sd=new V,cd=new V,ld=new V,ud=new V,dd=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ad)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ad.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ad.copy(this.origin).addScaledVector(this.direction,t),ad.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){od.copy(e).add(t).multiplyScalar(.5),sd.copy(t).sub(e).normalize(),cd.copy(this.origin).sub(od);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sd),o=cd.dot(this.direction),s=-cd.dot(sd),c=cd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(od).addScaledVector(sd,d),f}intersectSphere(e,t){ad.subVectors(e.center,this.origin);let n=ad.dot(this.direction),r=ad.dot(ad)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ad)!==null}intersectTriangle(e,t,n,r,i){ld.subVectors(t,e),ud.subVectors(n,e),dd.crossVectors(ld,ud);let a=this.direction.dot(dd),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cd.subVectors(this.origin,e);let s=o*this.direction.dot(ud.crossVectors(cd,ud));if(s<0)return null;let c=o*this.direction.dot(ld.cross(cd));if(c<0||s+c>a)return null;let l=-o*cd.dot(dd);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fd=class extends id{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new W,md=new t,hd=new fu,gd=new V,_d=new V,ef=new V,tf=new V,nf=new V,rf=new V,af=new V,of=new V,sf=class extends _s{constructor(e=new nd,t=new fd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nf.fromBufferAttribute(s,e),a?rf.addScaledVector(nf,r):rf.addScaledVector(nf.sub(t),r))}t.add(rf)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hd.copy(n.boundingSphere),hd.applyMatrix4(i),md.copy(e.ray).recast(e.near),hd.containsPoint(md.origin)===!1&&(md.intersectSphere(hd,gd)===null||md.origin.distanceToSquared(gd)>(e.far-e.near)**2)||(pd.copy(i).invert(),md.copy(e.ray).applyMatrix4(pd),(n.boundingBox===null||md.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,md)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_d),e.getVertexPosition(c,ef),e.getVertexPosition(l,tf);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;of.copy(s),of.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(of);return c<n.near||c>n.far?null:{distance:c,point:of.clone(),object:e}}(e,t,n,r,_d,ef,tf,af);if(u){let e=new V;il.getBarycoord(af,_d,ef,tf,e),i&&(u.uv=il.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=il.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=il.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};il.getNormal(_d,ef,tf,t.normal),u.face=t,u.barycoord=e}return u}var lf=new ro,uf=new ro,df=new ro,ff=new ro,pf=new W,mf=new V,hf=new fu,gf=new W,_f=new t,ep=class extends sf{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=te,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new al),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mf),this.boundingBox.expandByPoint(mf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fu),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mf),this.boundingSphere.expandByPoint(mf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hf.copy(this.boundingSphere),hf.applyMatrix4(r),e.ray.intersectsSphere(hf)!==!1&&(gf.copy(r).invert(),_f.copy(e.ray).applyMatrix4(gf),this.boundingBox===null||_f.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,_f))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ro,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;uf.fromBufferAttribute(r.attributes.skinIndex,e),df.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(lf.copy(t),t.set(0,0,0,0)):(lf.set(...t,1),t.set(0,0,0)),lf.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=df.getComponent(e);if(r!==0){let i=uf.getComponent(e);pf.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ff.copy(lf).applyMatrix4(pf),r)}}return t.isVector4&&(t.w=lf.w),t.applyMatrix4(this.bindMatrixInverse)}},tp=class extends _s{constructor(){super(),this.isBone=!0,this.type=`Bone`}},np=class extends no{constructor(e=null,t=1,n=1,r,i,a,o,s,c=re,l=re,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new W,ip=new W,ap=class e{constructor(e=[],t=[]){this.uuid=ta(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ip;rp.multiplyMatrices(i,t[r]),rp.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new np(t,e,e,ot,he);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new tp),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},op=class extends au{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sp=new W,cp=new W,lp=[],up=new al,dp=new W,fp=new sf,pp=new fu,mp=class extends sf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new op(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new al),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sp),up.copy(e.boundingBox).applyMatrix4(sp),this.boundingBox.union(up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sp),pp.copy(e.boundingSphere).applyMatrix4(sp),this.boundingSphere.union(pp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fp.geometry=this.geometry,fp.material=this.material,fp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pp.copy(this.boundingSphere),pp.applyMatrix4(n),e.ray.intersectsSphere(pp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sp),cp.multiplyMatrices(n,sp),fp.matrixWorld=cp,fp.raycast(e,lp);for(let e=0,n=lp.length;e<n;e++){let n=lp[e];n.instanceId=i,n.object=this,t.push(n)}lp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new op(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new np(new Float32Array(r*this.count),r,this.count,lt,he));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hp=new V,gp=new V,_p=new H,em=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hp.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hp),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_p.getNormalMatrix(e),r=this.coplanarPoint(hp).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tm=new fu,nm=new B(.5,.5),rm=new V,im=class{constructor(e=new em,t=new em,n=new em,r=new em,i=new em,a=new em){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tm)}intersectsSprite(e){return tm.center.set(0,0,0),tm.radius=.7071067811865476+nm.distanceTo(e.center),tm.applyMatrix4(e.matrixWorld),this.intersectsSphere(tm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rm.x=r.normal.x>0?e.max.x:e.min.x,rm.y=r.normal.y>0?e.max.y:e.min.y,rm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},am=class extends no{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},om=class extends no{constructor(e,t,n=me,r,i,a,o=re,s=re,c,l=st,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sm=class extends om{constructor(e,t=me,n=301,r,i,a=re,o=re,s,c=st){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cm=class extends no{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lm=class e extends nd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cu(c,3)),this.setAttribute(`normal`,new cu(l,3)),this.setAttribute(`uv`,new cu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},um=class e extends nd{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new cu(a,3)),this.setAttribute(`normal`,new cu(o,3)),this.setAttribute(`uv`,new cu(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dm=class e extends nd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new cu(u,3)),this.setAttribute(`normal`,new cu(d,3)),this.setAttribute(`uv`,new cu(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fm=class e extends nd{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new cu(i,3)),this.setAttribute(`normal`,new cu(i.slice(),3)),this.setAttribute(`uv`,new cu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pm=class e extends fm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mm=class e extends nd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cu(p,3)),this.setAttribute(`normal`,new cu(m,3)),this.setAttribute(`uv`,new cu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=class e extends nd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new cu(p,3)),this.setAttribute(`normal`,new cu(m,3)),this.setAttribute(`uv`,new cu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(eh(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(eh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=gm(e[n]);for(let e in r)t[e]=r[e]}return t}function eh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function th(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:U.workingColorSpace}var nh={clone:gm,merge:n},rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ah=class extends id{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},oh=class extends ah{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sh=class extends id{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ch=class extends id{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ei,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends id{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var dh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},fh=class extends dh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:i=e,o=2*t-n;break;case _r:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,s=2*n-t;break;case _r:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ph=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mh=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hh=class extends dh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},gh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=uh(t,this.TimeBufferType),this.values=uh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uh(e.times,Array),values:uh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case pr:t=this.InterpolantFactoryMethodSmooth;break;case mr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return pr;case this.InterpolantFactoryMethodBezier:return mr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};gh.prototype.ValueTypeName=``,gh.prototype.TimeBufferType=Float32Array,gh.prototype.ValueBufferType=Float32Array,gh.prototype.DefaultInterpolation=fr;var r=class extends gh{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=dr,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var eg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};eg.prototype.ValueTypeName=`color`;var tg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};tg.prototype.ValueTypeName=`number`;var ng=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)aa.slerpFlat(i,0,a,c-o,a,c,s);return i}},rg=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}};rg.prototype.ValueTypeName=`quaternion`,rg.prototype.InterpolantFactoryMethodSmooth=void 0;var ig=class extends gh{constructor(e,t,n){super(e,t,n)}};ig.prototype.ValueTypeName=`string`,ig.prototype.ValueBufferType=Array,ig.prototype.DefaultInterpolation=dr,ig.prototype.InterpolantFactoryMethodLinear=void 0,ig.prototype.InterpolantFactoryMethodSmooth=void 0;var ag=class extends gh{constructor(e,t,n,r){super(e,t,n,r)}};ag.prototype.ValueTypeName=`vector`;var og={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(sg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!sg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function sg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var cg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lg=class{constructor(e){this.manager=e===void 0?cg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ug=new WeakMap,dg=class extends lg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=og.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ug.get(a);e===void 0&&(e=[],ug.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=li(`img`);function s(){l(),t&&t(this);let n=ug.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ug.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),og.remove(`image:${e}`);let n=ug.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ug.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),og.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},fg=class extends lg{constructor(e){super(e)}load(e,t,n,r){let i=new no,a=new dg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},pg=class extends _s{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mg=new W,hg=new V,gg=new V,_g=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=le,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new im,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ro(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hg.setFromMatrixPosition(e.matrixWorld),t.position.copy(hg),gg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gg),t.updateMatrixWorld(),mg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mg,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},e_=new V,t_=new aa,n_=new V,r_=class extends _s{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(e_,t_,n_),n_.x===1&&n_.y===1&&n_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e_,t_,n_.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(e_,t_,n_),n_.x===1&&n_.y===1&&n_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e_,t_,n_.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},i_=new V,a_=new B,o_=new B,s_=class extends r_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_i*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(_i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){i_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(i_.x,i_.y).multiplyScalar(-e/i_.z),i_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(i_.x,i_.y).multiplyScalar(-e/i_.z)}getViewSize(e,t){return this.getViewBounds(e,a_,o_),t.subVectors(o_,a_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_i*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},c_=class extends _g{constructor(){super(new s_(90,1,.5,500)),this.isPointLightShadow=!0}},l_=class extends pg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new c_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},u_=class extends r_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},d_=class extends _g{constructor(){super(new u_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},f_=class extends pg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_s.DEFAULT_UP),this.updateMatrix(),this.target=new _s,this.shadow=new d_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},p_=class extends nd{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},m_=-90,h_=1,g_=class extends _s{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new s_(m_,h_,e,t);r.layers=this.layers,this.add(r);let i=new s_(m_,h_,e,t);i.layers=this.layers,this.add(i);let a=new s_(m_,h_,e,t);a.layers=this.layers,this.add(a);let o=new s_(m_,h_,e,t);o.layers=this.layers,this.add(o);let s=new s_(m_,h_,e,t);s.layers=this.layers,this.add(s);let c=new s_(m_,h_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},__=class extends s_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},e1=RegExp(`[\\[\\]\\.:\\/]`,`g`),t1=`[^\\[\\]\\.:\\/]`,n1=`((?:WC+[\\/:])*)`.replace(`WC`,t1),r1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,t1),i1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,t1),a1=RegExp(`^`+n1+`([^\\[\\]:\\/]+)?`+r1+i1+`$`),o1=[`material`,`materials`,`bones`,`map`],s1=class{constructor(e,t,n){let r=n||c1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},c1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(e1,``)}static parseTrackName(e){let t=a1.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);o1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function l1(e,t,n,r){let i=function(e){switch(e){case le:case ue:return{byteLength:1,components:1};case fe:case de:case ge:return{byteLength:2,components:1};case _e:case et:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case it:return e*t;case lt:case ut:return e*t/i.components*i.byteLength;case dt:case ft:return e*t*2/i.components*i.byteLength;case at:return e*t*3/i.components*i.byteLength;case ot:case pt:return e*t*4/i.components*i.byteLength;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:case nn:return Math.max(e,16)*Math.max(t,8)/4;case N:case tn:return Math.max(e,8)*Math.max(t,8)/2;case P:case rn:case I:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case on:case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ln:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ir:case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sr:case cr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lr:case ur:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}c1.Composite=s1,c1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},c1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},c1.prototype.GetterByBindingType=[c1.prototype._getValue_direct,c1.prototype._getValue_array,c1.prototype._getValue_arrayElement,c1.prototype._getValue_toArray],c1.prototype.SetterByBindingTypeAndVersioning=[[c1.prototype._setValue_direct,c1.prototype._setValue_direct_setNeedsUpdate,c1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_array,c1.prototype._setValue_array_setNeedsUpdate,c1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_arrayElement,c1.prototype._setValue_arrayElement_setNeedsUpdate,c1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_fromArray,c1.prototype._setValue_fromArray_setNeedsUpdate,c1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function u1(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function d1(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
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
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},f1={basic:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:n([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:n([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:n([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:n([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:n([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:n([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:n([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:n([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};f1.physical={uniforms:n([f1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var p1={r:0,b:0,g:0},m1=new W,h1=new H;h1.set(-1,0,0,0,1,0,0,0,1);function g1(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(p1,th(e)),n.buffers.color.setClear(p1.r,p1.g,p1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new sf(new lm(1,1,1),new ah({name:`BackgroundCubeMaterial`,uniforms:gm(f1.backgroundCube.uniforms),vertexShader:f1.backgroundCube.vertexShader,fragmentShader:f1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h1),l.material.toneMapped=U.getTransfer(i.colorSpace)!==ii,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new sf(new mm(2,2),new ah({name:`BackgroundMaterial`,uniforms:gm(f1.background.uniforms),vertexShader:f1.background.vertexShader,fragmentShader:f1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=U.getTransfer(i.colorSpace)!==ii,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function _1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new em,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r0=4,i0=[.125,.215,.35,.446,.526,.582],a0=20,o0=256,s0=new u_,c0=new G,l0=null,u0=0,d0=0,f0=!1,p0=new V,m0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p0}=i;l0=this._renderer.getRenderTarget(),u0=this._renderer.getActiveCubeFace(),d0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(l0,u0,d0),this._renderer.xr.enabled=f0,e.scissorTest=!1,g0(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),l0=this._renderer.getRenderTarget(),u0=this._renderer.getActiveCubeFace(),d0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:oe,minFilter:oe,generateMipmaps:!1,type:ge,format:ot,colorSpace:ni,depthBuffer:!1},r=h0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-r0+1+i0.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-r0?s=i0[o-e+r0-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new nd;h.setAttribute(`position`,new au(f,3)),h.setAttribute(`uv`,new au(p,2)),h.setAttribute(`faceIndex`,new au(m,1)),r.push(new sf(h,null)),i>r0&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(a0),i=new V(0,1,0);return new ah({name:`SphericalGaussianBlur`,defines:{n:a0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tv(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new ah({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:o0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tv(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new sf(new nd,e);this._renderer.compile(t,s0)}_sceneToCubeUV(e,t,n,r,i){let a=new s_(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(c0),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new sf(new lm,new fd({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(c0),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;g0(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_0());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;g0(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,s0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-r0?n-d+r0:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,g0(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,s0),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,g0(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,s0)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&R(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):a0;m>a0&&L(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${a0}`);let h=[],g=0;for(let e=0;e<a0;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];g0(t,3*v*(r>_-r0?r-_+r0:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,s0)}};function h0(e,t,n){let r=new ao(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function g0(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _0(){return new ah({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:tv(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ev(){return new ah({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tv(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tv(){return`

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
	`}var nv=class extends ao{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new am(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lm(5,5,5),i=new ah({name:`CubemapFromEquirect`,uniforms:gm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new sf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=oe),new g_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function rv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new m0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new m0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new nv(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function iv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function av(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?su:ou)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ov(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function cv(e,t,n){let r=new WeakMap,i=new ro;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new oo(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var uv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dv(e,t,n,r,i){let a=new ao(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new om(t,n):void 0}),o=new ao(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}),s=new nd;s.setAttribute(`position`,new cu([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new cu([0,2,0,0,2,0],2));let c=new oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new sf(s,c),u=new u_(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},U.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=uv[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var fv=new no,pv=new om(1,1),mv=new oo,hv=new e,gv=new am,_v=[],ey=[],ty=new Float32Array(16),ny=new Float32Array(9),ry=new Float32Array(4);function iy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_v[i];if(a===void 0&&(a=new Float32Array(i),_v[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ay(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sy(e,t){let n=ey[t];n===void 0&&(n=new Int32Array(t),ey[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2fv(this.addr,t),oy(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ay(n,t))return;e.uniform3fv(this.addr,t),oy(n,t)}}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4fv(this.addr,t),oy(n,t)}}function fy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ry.set(r),e.uniformMatrix2fv(this.addr,!1,ry),oy(n,r)}}function py(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ny.set(r),e.uniformMatrix3fv(this.addr,!1,ny),oy(n,r)}}function my(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ay(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oy(n,t)}else{if(ay(n,r))return;ty.set(r),e.uniformMatrix4fv(this.addr,!1,ty),oy(n,r)}}function hy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2iv(this.addr,t),oy(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ay(n,t))return;e.uniform3iv(this.addr,t),oy(n,t)}}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4iv(this.addr,t),oy(n,t)}}function t2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ay(n,t))return;e.uniform2uiv(this.addr,t),oy(n,t)}}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ay(n,t))return;e.uniform3uiv(this.addr,t),oy(n,t)}}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ay(n,t))return;e.uniform4uiv(this.addr,t),oy(n,t)}}function a2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(pv.compareFunction=n.isReversedDepthBuffer()?518:515,a=pv):a=fv,n.setTexture2D(t||a,i)}function o2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hv,i)}function s2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||gv,i)}function c2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mv,i)}function l2(e,t){e.uniform1fv(this.addr,t)}function u2(e,t){let n=iy(t,this.size,2);e.uniform2fv(this.addr,n)}function d2(e,t){let n=iy(t,this.size,3);e.uniform3fv(this.addr,n)}function f2(e,t){let n=iy(t,this.size,4);e.uniform4fv(this.addr,n)}function p2(e,t){let n=iy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m2(e,t){let n=iy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h2(e,t){let n=iy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g2(e,t){e.uniform1iv(this.addr,t)}function _2(e,t){e.uniform2iv(this.addr,t)}function e4(e,t){e.uniform3iv(this.addr,t)}function t4(e,t){e.uniform4iv(this.addr,t)}function n4(e,t){e.uniform1uiv(this.addr,t)}function r4(e,t){e.uniform2uiv(this.addr,t)}function i4(e,t){e.uniform3uiv(this.addr,t)}function a4(e,t){e.uniform4uiv(this.addr,t)}function o4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i),o;ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pv:fv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i);ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hv,a[e])}function c4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i);ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||gv,a[e])}function l4(e,t,n){let r=this.cache,i=t.length,a=sy(n,i);ay(r,a)||(e.uniform1iv(this.addr,a),oy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mv,a[e])}var u4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return cy;case 35664:return ly;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return hy;case 35667:case 35671:return gy;case 35668:case 35672:return _y;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return r2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return c2}}(t.type)}},d4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l2;case 35664:return u2;case 35665:return d2;case 35666:return f2;case 35674:return p2;case 35675:return m2;case 35676:return h2;case 5124:case 35670:return g2;case 35667:case 35671:return _2;case 35668:case 35672:return e4;case 35669:case 35673:return t4;case 5125:return n4;case 36294:return r4;case 36295:return i4;case 36296:return a4;case 35678:case 36198:case 36298:case 36306:case 35682:return o4;case 35679:case 36299:case 36307:return s4;case 35680:case 36300:case 36308:case 36293:return c4;case 36289:case 36303:case 36311:case 36292:return l4}}(t.type)}},f4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p4=/(\w+)(\])?(\[|\.)?/g;function m4(e,t){e.seq.push(t),e.map[t.id]=t}function h4(e,t,n){let r=e.name,i=r.length;for(p4.lastIndex=0;;){let a=p4.exec(r),o=p4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m4(n,l===void 0?new u4(s,e,t):new d4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f4(s),m4(n,e)),n=e}}}var g4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e3=37297,t3=0,n3=new H;function r3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a3=new V;function o3(e){return e!==``}function s3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function u3(e){return e.replace(l3,f3)}var d3=new Map;function f3(e,t){let n=q[t];if(n===void 0){let e=d3.get(t);if(e!==void 0)n=q[e],L(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return u3(n)}var p3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m3(e){return e.replace(p3,h3)}function h3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g3(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e6={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},t6={302:`ENVMAP_MODE_REFRACTION`},n6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:e6[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n6[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o3).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(o3).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(o3).join(`
`)).length>0&&(_+=`
`)):(g=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o3).join(`
`),_=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i3[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){U._getMatrix(n3,U.workingColorSpace,e);let t=`mat3( ${n3.elements.map(e=>e.toFixed(4))} )`;switch(U.getTransfer(e)){case ri:return[t,`LinearTransferOETF`];case ii:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(U.getLuminanceCoefficients(a3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a3.x.toFixed(4)}, ${a3.y.toFixed(4)}, ${a3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o3).join(`
`)),o=u3(o),o=s3(o,n),o=c3(o,n),s=u3(s),s=s3(s,n),s=c3(s,n),o=m3(o),s=m3(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=_4(i,i.VERTEX_SHADER,y),S=_4(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=r3(i,x,`vertex`),n=r3(i,S,`fragment`);R(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new g4(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,e3)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t3++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var i6=0,a6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o6(e),t.set(e,n)),n}},o6=class{constructor(e){this.id=i6++,this.code=e,this.usedTimes=0}};function s6(e,t,n,r,i,a){let o=new ts,s=new a6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,ee;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=f1[w];O=e.vertexShader,k=e.fragmentShader}else O=i.vertexShader,k=i.fragmentShader,s.update(i),A=s.getVertexShaderID(i),ee=s.getFragmentShaderID(i);let te=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!S,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.dispersion>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=me&&!!i.anisotropyMap,rt=he&&!!i.clearcoatMap,it=he&&!!i.clearcoatNormalMap,at=he&&!!i.clearcoatRoughnessMap,ot=_e&&!!i.iridescenceMap,st=_e&&!!i.iridescenceThicknessMap,ct=et&&!!i.sheenColorMap,lt=et&&!!i.sheenRoughnessMap,ut=!!i.specularMap,dt=!!i.specularColorMap,ft=!!i.specularIntensityMap,pt=tt&&!!i.transmissionMap,mt=tt&&!!i.thicknessMap,ht=!!i.gradientMap,gt=!!i.alphaMap,_t=i.alphaTest>0,N=!!i.alphaHash,en=!!i.extensions,tn=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(tn=e.toneMapping);let nn={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:U.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&S.mapping,envMapCubeUVHeight:C,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:nt,clearcoat:he,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,dispersion:ge,iridescence:_e,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:et,sheenColorMap:ct,sheenRoughnessMap:lt,specularMap:ut,specularColorMap:dt,specularIntensityMap:ft,transmission:tt,transmissionMap:pt,thicknessMap:mt,gradientMap:ht,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:N,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:fe&&m(i.metalnessMap.channel),roughnessMapUv:pe&&m(i.roughnessMap.channel),anisotropyMapUv:nt&&m(i.anisotropyMap.channel),clearcoatMapUv:rt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:lt&&m(i.sheenRoughnessMap.channel),specularMapUv:ut&&m(i.specularMap.channel),specularColorMapUv:dt&&m(i.specularColorMap.channel),specularIntensityMapUv:ft&&m(i.specularIntensityMap.channel),transmissionMapUv:pt&&m(i.transmissionMap.channel),thicknessMapUv:mt&&m(i.thicknessMap.channel),alphaMapUv:gt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||me),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(re||gt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&U.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&U.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=f1[t];n=nh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l6),r.length>1&&r.sort(t||u6),i.length>1&&i.sort(t||u6)}}}function f6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d6,e.set(t,[i])):n>=r.length?(i=new d6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new G};break;case`SpotLight`:n={position:new V,direction:new V,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var m6=0;function h6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g6(e){let t=new p6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(h6);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=m6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function _6(e){let t=new g6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function eb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _6(e),t.set(n,[a])):r>=i.length?(a=new _6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ib=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ab=new W,ob=new V,sb=new V;function cb(e,t,n){let r=new im,i=new B,a=new B,o=new ro,s=new ch,c=new lh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ah({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:tb,fragmentShader:nb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nd;m.setAttribute(`position`,new au(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new sf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ao(i.x,i.y,{format:dt,type:ge,minFilter:oe,magFilter:oe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new om(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=st,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re}else l.isPointLight?(d.map=new nv(i.x),d.map.depthTexture=new sm(i.x,me)):(d.map=new ao(i.x,i.y),d.map.depthTexture=new om(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=st,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ob.setFromMatrixPosition(l.matrixWorld),e.position.copy(ob),sb.copy(e.position),sb.add(rb[t]),e.up.copy(ib[t]),e.lookAt(sb),e.updateMatrixWorld(),n.makeTranslation(-ob.x,-ob.y,-ob.z),ab.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ab,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ao(i.x,i.y,{format:dt,type:ge})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lb(e,t){let n=new function(){let t=!1,n=new ro,r=null,i=new ro(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ro().fromArray(ne),ae=new ro().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ub(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):li(`canvas`)}function g(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ri:U.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[j]:e.REPEAT,[M]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},k={[re]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[ae]:e.NEAREST_MIPMAP_LINEAR,[oe]:e.LINEAR,[se]:e.LINEAR_MIPMAP_NEAREST,[ce]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=tt(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ee(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===ct,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=l1(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=l1(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=nt(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=nt(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=_e(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[],ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function et(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(U.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=tt(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(ee(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=nt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&et(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ee(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ee(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,ge.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(he.push(l),ge.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=et,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function db(e,t){return{convert:function(n,r=``){let i,a=U.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,mb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ah({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sf(new mm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hb=class extends hi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new mb,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=new s_;w.viewport=new ro;let T=new s_;T.viewport=new ro;let E=[w,T],D=new __,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ct:st,a=_.stencil?tt:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ao(d.textureWidth,d.textureHeight,{format:ot,type:le,depthTexture:new om(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ao(f.framebufferWidth,f.framebufferHeight,{format:ot,type:le,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let j=new V,M=new V;function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;ne(D,i);for(let e=0;e<a.length;e++)ne(a[e],i);a.length===2?function(e,t,n){j.setFromMatrixPosition(t.matrixWorld),M.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(M),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ea*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new u1;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new s_,o.layers.enable(n),o.viewport=new ro,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},gb=new W,_b=new H;_b.set(-1,0,0,0,1,0,0,0,1);function e8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_b),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,th(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t8(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return R(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var n8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r8=null,i8=class{constructor(e={}){let{canvas:t=function(){let e=li(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=le}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pt,ft,ut]),g=new Set([le,me,fe,tt,_e,et]),_=new Uint32Array(4),v=new Int32Array(4),y=new V,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null;this._outputColorSpace=ti;let O=0,k=0,A=null,ee=-1,te=null,j=new ro,ne=new ro,re=null,ie=new G(0),ae=0,se=t.width,ue=t.height,de=1,pe=null,he=null,nt=new ro(0,0,se,ue),rt=new ro(0,0,se,ue),it=!1,at=new im,ot=!1,st=!1,ct=new W,lt=new V,mt=new ro,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function _t(){return A===null?de:1}let N=n;function en(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,or,!1),t.addEventListener(`webglcontextrestored`,sr,!1),t.addEventListener(`webglcontextcreationerror`,cr,!1),N===null){let t=`webgl2`;if((N=en(t,e))===null)throw en(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw R(`WebGLRenderer: `+e.message),e}let tn,nn,P,rn,F,I,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr;function ir(){tn=new iv(N),tn.init(),tr=new db(N,tn),nn=new t0(N,tn,e,tr),P=new lb(N,tn),nn.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),rn=new sv(N),F=new c6,I=new ub(N,tn,P,F,nn,tr,rn),an=new rv(T),on=new d1(N),nr=new _1(N,on),sn=new av(N,on,rn,nr),cn=new lv(N,sn,on,nr,rn),gn=new cv(N,nn,I),pn=new n0(F),ln=new s6(T,an,tn,nn,nr,pn),un=new e8(T,F),dn=new f6,fn=new eb(tn),hn=new g1(T,an,P,cn,p,s),mn=new cb(T,cn,nn),rr=new t8(N,rn,nn,P),_n=new e0(N,tn,rn),er=new ov(N,tn,rn),rn.programs=ln.programs,T.capabilities=nn,T.extensions=tn,T.properties=F,T.renderLists=dn,T.shadowMap=mn,T.state=P,T.info=rn}ir(),m!==1009&&(w=new dv(m,t.width,t.height,r,i));let ar=new hb(T,N);function or(e){e.preventDefault(),di(`WebGLRenderer: Context Lost.`),E=!0}function sr(){di(`WebGLRenderer: Context Restored.`),E=!1;let e=rn.autoReset,t=mn.enabled,n=mn.autoUpdate,r=mn.needsUpdate,i=mn.type;ir(),rn.autoReset=e,mn.enabled=t,mn.autoUpdate=n,mn.needsUpdate=r,mn.type=i}function cr(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lr(e){let t=e.target;t.removeEventListener(`dispose`,lr),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial&&ln.releaseShaderCache(e))})(e),F.remove(e)}(t)}function ur(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ri(e,t,n),e.side=0,e.needsUpdate=!0,ri(e,t,n),e.side=2):ri(e,t,n)}this.xr=ar,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(se,ue,!1))},this.getSize=function(e){return e.set(se,ue)},this.setSize=function(e,n,r=!0){ar.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(j)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),P.viewport(j.copy(nt).multiplyScalar(de).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),P.scissor(ne.copy(rt).multiplyScalar(de).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){P.setScissorTest(it=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(hn.getClearColor())},this.setClearColor=function(){hn.setClearColor(...arguments)},this.getClearAlpha=function(){return hn.getClearAlpha()},this.setClearAlpha=function(){hn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(A!==null){let t=A.texture.format;e=h.has(t)}if(e){let e=A.texture.type,t=g.has(e),n=hn.getClearColor(),r=hn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),hn.dispose(),dn.dispose(),fn.dispose(),F.dispose(),an.dispose(),cn.dispose(),nr.dispose(),rr.dispose(),ln.dispose(),ar.dispose(),ar.removeEventListener(`sessionstart`,fr),ar.removeEventListener(`sessionend`,pr),mr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ht);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ht),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:U.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=an.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ot===!0&&(st===!0||e!==te)){let t=e===te&&r.id===ee;pn.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==pn.numPlanes||v.numIntersection!==pn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=ri(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),j=v.uniforms;if(P.useProgram(C.program)&&(O=E=w=!0),r.id!==ee&&(ee=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||te!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,lt.setFromMatrixPosition(e.matrixWorld)),nn.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=E=!0)}if(v.needsLights&&(b.state.directionalShadowMap.length>0&&k.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,I),b.state.spotShadowMap.length>0&&k.setValue(N,`spotShadowMap`,b.state.spotShadowMap,I),b.state.pointShadowMap.length>0&&k.setValue(N,`pointShadowMap`,b.state.pointShadowMap,I)),i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,I),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,I),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&gn.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(r8===null&&(r8=new np(n8,16,16,dt,ge),r8.name=`DFG_LUT`,r8.minFilter=oe,r8.magFilter=oe,r8.wrapS=M,r8.wrapT=M,r8.generateMipmaps=!1,r8.needsUpdate=!0),r8)),E){if(k.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&un.refreshFogUniforms(j,a),un.refreshMaterialUniforms(j,r,de,ue,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;j.probesSH.value=e.texture,j.probesMin.value.copy(e.boundingBox.min),j.probesMax.value.copy(e.boundingBox.max),j.probesResolution.value.copy(e.resolution)}g4.upload(N,ii(v),j,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g4.upload(N,ii(v),j,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rr.update(n,C),rr.bind(n,C)}}return C}(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=sn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nr.setup(i,r,s,n,c);let h,g=_n;if(c!==null&&(h=on.get(c),(g=er).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*_t()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*_t()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(tn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?on.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),x=fn.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ur(a,n,e),r.add(a)}else ur(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new u1;function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||at.intersectsSprite(e)){r&&mt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let t=cn.update(e),i=e.material;i.visible&&b.push(e,t,i,n,mt.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||at.intersectsObject(e))){let t=cn.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),mt.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),mt.copy(e.boundingSphere.center)),mt.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,mt.z,o)}}else i.visible&&b.push(e,t,i,n,mt.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ot===!0&&pn.setGlobalState(T.clippingPlanes,n),r&&P.viewport(j.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=tn.has(`EXT_color_buffer_half_float`)||tn.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ao(1,1,{generateMipmaps:!0,type:e?ge:le,minFilter:ce,samples:Math.max(4,nn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:U.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||j;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),gt&&hn.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ot===!0&&pn.setGlobalState(T.clippingPlanes,r),ei(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),tn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ni(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ni(o,t,n,s,l,c)}}function ni(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ri(e,t,n){t.isScene!==!0&&(t=ht);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=an.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lr),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ai(e,s),d}else s.uniforms=ln.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pn.uniform),ai(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function ii(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ai(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,ar.setAnimationLoop(e),e===null?mr.stop():mr.start()},ar.addEventListener(`sessionstart`,fr),ar.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ar.enabled===!0&&ar.isPresenting===!0,r=w!==null&&(A===null||n)&&w.begin(T,A);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ar.enabled===!0&&ar.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ar.cameraAutoUpdate===!0&&ar.updateCamera(t),t=ar.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,A),x=fn.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),at.setFromProjectionMatrix(ct,ci,t.reversedDepth),st=this.localClippingEnabled,ot=pn.init(this.clippingPlanes,st),b=dn.get(e,S.length),b.init(),S.push(b),ar.enabled===!0&&ar.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,T.sortObjects)}hr(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(pe,he),(gt=ar.enabled===!1||ar.isPresenting===!1||ar.hasDepthSensing()===!1)&&hn.addToRenderList(b,e),this.info.render.frame++,ot===!0&&pn.beginShadows();let i=x.state.shadowsArray;if(mn.render(i,e,t),ot===!0&&pn.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);gt&&hn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(b,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),gt&&hn.render(e),gr(b,e,t)}A!==null&&k===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nr.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),ot===!0&&pn.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let oi=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){A=e,O=t,k=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),j.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,P.viewport(j),P.scissor(ne),P.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,j.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else j.copy(nt).multiplyScalar(de).floor(),ne.copy(rt).multiplyScalar(de).floor(),re=it;if(n!==0&&(r=oi),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(j),P.scissor(ne),P.setScissorTest(re),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!nn.textureFormatReadable(c)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!nn.textureTypeReadable(l)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,tr.convert(c),tr.convert(l),a)}finally{let e=A===null?null:F.get(A).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!nn.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!nn.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,tr.convert(l),tr.convert(u),0);let f=A===null?null:F.get(A).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()};let si=N.createFramebuffer(),ui=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tr.convert(t.format),_=tr.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,si),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ui);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){O=0,k=0,A=null,P.reset(),nr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U._getDrawingBufferColorSpace(e),t.unpackColorSpace=U._getUnpackColorSpace()}},Y={time:{value:0},lavaY:{value:0},lavaC:{value:new G(5,1.5,.35)},sunDir:{value:new V(.4,.6,.5)},sunC:{value:new G(1,1,1)},fogC:{value:new G(.5,.6,.7)},fogS:{value:new G(1,.8,.6)},fogD:{value:new ro(.006,.05,0,40)},camP:{value:new V},wind:{value:1},flashSky:{value:0}},a8={},o8={oct:4},s8=new fg,c8=[`felt`,`basalt`,`rockgrey`,`rockmoss`,`lavarock`,`crust`,`sulphur`,`ashg`];function l8(e,t,n=!0){return new Promise((r,i)=>s8.load(`./tex/${e}.webp`,i=>{n&&(i.wrapS=i.wrapT=j),i.colorSpace=t?ti:``,i.anisotropy=8,a8[e]=i,r(i)},void 0,i))}var u8=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }

#ifndef OCT
#define OCT 4
#endif
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=.5; } return s; }`,d8=`
uniform vec3 uFogC,uFogS,uSunDir,uCamP; uniform vec4 uFogD; uniform float uLavaY,uTime,uFlash; uniform vec3 uLavaC,uSunC;
vec3 airMix(vec3 c, vec3 wp){ vec3 d=wp-uCamP; float L=length(d); vec3 r=d/L; float s=pow(max(dot(r,uSunDir),0.),6.); vec3 f=mix(uFogC,uFogS,s*.8)*(1.+uFlash*1.5);
  float base=max(L-uFogD.w,0.)*uFogD.x; float h0=uCamP.y-uLavaY,h1=wp.y-uLavaY; float k=uFogD.y; float hm=k>0.0?exp(-k*max(min(h0,h1),0.)):1.; float a=1.-exp(-base*(.35+1.4*hm)); vec3 warm=uLavaC*.028*exp(-max(h1,0.)*.16)*(1.-exp(-L*.012)); return mix(c,f,a)+warm*(1.-uFogD.z); }
vec3 lavaLight(vec3 wp, vec3 n){ float h=max(wp.y-uLavaY,0.); float up=clamp(.5-.55*n.y,0.,1.); float fl=.86+.14*sin(uTime*1.7+wp.x*.5+wp.z*.3)*sin(uTime*2.3+wp.x*.23); return uLavaC*up*up*fl/(1.+h*h*.03+h*.12); }`,f8=e=>Object.assign(e.uniforms,{uFogC:Y.fogC,uFogS:Y.fogS,uSunDir:Y.sunDir,uCamP:Y.camP,uFogD:Y.fogD,uLavaY:Y.lavaY,uTime:Y.time,uLavaC:Y.lavaC,uSunC:Y.sunC,uFlash:Y.flashSky,uWind:Y.wind}),p8=`if(!(dot(gl_FragColor.rgb,vec3(1.))<1e5)) gl_FragColor.rgb=diffuseColor.rgb*.2; if(!(dot(gl_FragColor.rgb,vec3(1.))<1e5)) gl_FragColor.rgb=vec3(.02); gl_FragColor.rgb = airMix(max(gl_FragColor.rgb,0.), vWP);`;function m8(e={}){let t=new sh({roughness:1,metalness:0,envMapIntensity:e.env??1}),n={tF:{value:a8.felt_c},tFn:{value:a8.felt_n},uHit:{value:0},uTint:{value:new G(e.tint??0xffffff)},uScale:{value:e.scale||1},uGhost:{value:0},uShell:{value:e.shell||0},uHot:{value:0}};return t.userData.u=n,e.shells&&(t.defines={...t.defines,SHELLS:1}),t.side=e.side??2,t.customProgramCacheKey=()=>`toy`+ +!!e.shells,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),f8(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aCol; attribute vec4 aMat; varying vec4 vCol; varying vec4 vMat; varying vec3 vBP; varying vec3 vBN; varying vec3 vWP; varying vec3 vX; varying vec3 vY; varying vec3 vZ; uniform float uScale;
      #ifdef SHELLS
      attribute float aSh; varying float vSh; uniform float uShell;
      #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vCol=aCol; vMat=aMat; vBP=position*uScale; vBN=normal; { mat3 rr=mat3(1.);
      #ifdef USE_SKINNING
      rr=mat3(skinMatrix);
      #endif
      #ifdef USE_INSTANCING
      rr=mat3(instanceMatrix)*rr;
      #endif
      vX=normalize(normalMatrix*(rr*vec3(1.,0.,0.))); vY=normalize(normalMatrix*(rr*vec3(0.,1.,0.))); vZ=normalize(normalMatrix*(rr*vec3(0.,0.,1.))); }
      #ifdef SHELLS
      vSh=aSh; transformed+=normal*aSh*uShell*aMat.x; transformed.y-=aSh*aSh*uShell*.25*aMat.x;
      #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 w=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      vWP=(modelMatrix*w).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vCol; varying vec4 vMat; varying vec3 vBP; varying vec3 vBN; varying vec3 vWP; varying vec3 vX; varying vec3 vY; varying vec3 vZ; uniform sampler2D tF,tFn; uniform float uHit,uGhost,uHot; uniform vec3 uTint; vec3 tN3; float tR; float tH;
      #ifdef SHELLS
      varying float vSh;
      #endif
      ${u8}${d8}`).replace(`#include <map_fragment>`,`
      vec3 bw=pow(abs(normalize(vBN)),vec3(4.)); bw/=bw.x+bw.y+bw.z; vec3 q=vBP*1.9;
      vec3 a=texture2D(tF,q.zy).rgb*bw.x+texture2D(tF,q.xz).rgb*bw.y+texture2D(tF,q.xy).rgb*bw.z; vec3 nx=texture2D(tFn,q.zy).rgb,ny=texture2D(tFn,q.xz).rgb,nz=texture2D(tFn,q.xy).rgb;
      vec2 ax=nx.rg*2.-1.,ay=ny.rg*2.-1.,az=nz.rg*2.-1.; tN3=bw.x*vec3(0.,ax.y,ax.x)+bw.y*vec3(ay.x,0.,ay.y)+bw.z*vec3(az.x,az.y,0.); tR=nx.b*bw.x+ny.b*bw.y+nz.b*bw.z; tH=a.r;
      vec3 base=pow(max(vCol.rgb,0.),vec3(2.2))*uTint; float fur=clamp(vMat.x,0.,1.); float l=dot(base,vec3(.3,.6,.1)); base=mix(base,base*(.45+.85*a.r/.78),fur); base*=mix(1.,.9+.2*vn3(vBP*9.),fur); diffuseColor.rgb=base;
      #ifdef SHELLS
      if(vMat.x<.35&&vSh>0.) discard; { vec3 g=vBP*150.; vec3 w=pow(abs(normalize(vBN)),vec3(8.)); vec2 uv=w.x>w.y&&w.x>w.z?g.zy:w.y>w.z?g.xz:g.xy; vec2 c=floor(uv); float r=h21(c); float d=length(fract(uv)-.5); if(vSh>0.&&(r<vSh*.85+.08||d>.62*(1.12-vSh))) discard; diffuseColor.rgb*=.62+.55*vSh; }
      #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(mix(vMat.y,.82+.18*tR,vMat.x),.04,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=clamp(vMat.w,0.,1.);`).replace(`#include <normal_fragment_maps>`,`{ vec3 pn=normalize(normalize(vBN)+tN3*vMat.x*.5); normal=normalize(vX*pn.x+vY*pn.y+vZ*pn.z); }`).replace(`#include <emissivemap_fragment>`,`
      vec3 Vv=normalize(vViewPosition); vec3 wN=inverseTransformDirection(normal,viewMatrix); float fz=pow(1.-clamp(dot(normal,Vv),0.,1.),2.6); float ao=clamp(vCol.a,0.,1.);
      vec3 lit=lavaLight(vWP,wN); totalEmissiveRadiance+=diffuseColor.rgb*lit*ao*(1.-vMat.w)*.9+lit*vMat.w*.35*diffuseColor.rgb;
      { float wrap=clamp(dot(wN,uSunDir)*.5+.5,0.,1.); vec3 vd=normalize(uCamP-vWP); float back=smoothstep(-.35,.75,dot(-vd,uSunDir)); float rim=pow(1.-clamp(dot(normal,Vv),0.,1.),3.2)*smoothstep(-.35,.45,dot(wN,uSunDir)); totalEmissiveRadiance+=(diffuseColor.rgb*.85+.035)*uSunC*rim*(.25+.55*back)*(.35+.65*vMat.x)*ao; totalEmissiveRadiance+=vMat.x*fz*(diffuseColor.rgb*.8+.012)*(uSunC*wrap*wrap*.12+uFogC*.30)*ao; }
      totalEmissiveRadiance+=pow(max(vCol.rgb,0.),vec3(2.2))*max(vMat.z,0.)*2.55*2.2; diffuseColor.rgb*=mix(1.,ao,.75);
      totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(2.6,2.2,1.9),uHit*.8); totalEmissiveRadiance+=uHot*vec3(2.4,.6,.1)*(.3+fz);`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=vCol.a; reflectedLight.indirectSpecular*=mix(vCol.a,1.,.3);`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
 if(uGhost>0.){ float n=h21(floor(gl_FragCoord.xy)); if(n<uGhost) discard; }`).replace(`#include <fog_fragment>`,p8)},t}function h8(e={}){let t=new sh({roughness:1,metalness:0,envMapIntensity:e.env??.9}),n={tA:{value:a8[(e.tex||`basalt`)+`_c`]},tN:{value:a8[(e.tex||`basalt`)+`_n`]},tB:{value:a8[(e.top||`rockmoss`)+`_c`]},tBn:{value:a8[(e.top||`rockmoss`)+`_n`]},uTone:{value:new G(e.tone??0xffffff)},uTopC:{value:new G(e.topc??7309882)},uTopK:{value:e.topk??.6},uWet:{value:e.wet||0},uBright:{value:e.bright||1},uHeat:{value:e.heat??1},uS:{value:e.scale||.45},uCr:{value:e.crack??1},uGuano:{value:e.guano??.6}};return t.userData.u=n,t.defines={...t.defines,OCT:o8.oct},t.vertexColors=!1,t.customProgramCacheKey=()=>`rock`+ +!!e.inst+t.defines.OCT,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),f8(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aRk; varying vec4 vRk; varying vec3 vWP; varying vec3 vRP; varying vec3 vRN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vRk=aRk; vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
      #endif
      vRP=w.xyz; vRN=normalize(mat3(modelMatrix)*wn); vWP=(modelMatrix*w).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vRk; varying vec3 vWP,vRP,vRN; uniform sampler2D tA,tN,tB,tBn; uniform vec3 uTone,uTopC; uniform float uTopK,uWet,uBright,uHeat,uS,uCr,uGuano; float rR; vec3 rN; float rHeat; float rTop;
      ${u8}${d8}`).replace(`#include <map_fragment>`,`
      vec3 gn=normalize(vRN); vec3 bw=pow(abs(gn),vec3(6.)); bw/=bw.x+bw.y+bw.z; vec3 off=vRk.x*vec3(7.3,3.1,5.7); vec3 q=vRP*uS+off;
      vec3 a=texture2D(tA,q.zy).rgb*bw.x+texture2D(tA,q.xz).rgb*bw.y+texture2D(tA,q.xy).rgb*bw.z; vec3 nx=texture2D(tN,q.zy).rgb,ny=texture2D(tN,q.xz).rgb,nz=texture2D(tN,q.xy).rgb; rR=nx.b*bw.x+ny.b*bw.y+nz.b*bw.z;
      vec2 ax=nx.rg*2.-1.,ay=ny.rg*2.-1.,az=nz.rg*2.-1.; rN=(bw.x*vec3(0.,ax.y,ax.x)+bw.y*vec3(ay.x,0.,ay.y)+bw.z*vec3(az.x,az.y,0.))*1.35; a=mix(a,a*a*3.2,.45);
      float m1=vn3(vRP*.55),m2=vn3(vRP*2.7+9.); a*=(.72+.6*vRk.x)*(.8+.45*m1); a*=uTone*uBright; { float st=vn3(vRP*vec3(1.9,.13,1.9)+3.); a*=.72+.55*st; 
#if OCT>2
float gu=smoothstep(.66,.86,vn3(vRP*vec3(2.6,.22,2.6)+21.))*smoothstep(.2,1.,vRk.z)*(1.-abs(gn.y)); a=mix(a,vec3(.42,.40,.36),gu*.55*uGuano); a=mix(a,a*vec3(1.22,.92,.74),smoothstep(.6,.85,vn3(vRP*.8+40.))*.35);
#endif
 }
      // cooling cracks across each column
      float cy=vRP.y*1.05+vRk.x*13.+m2*.10; float seg=floor(cy); float cr=smoothstep(.035,.0,abs(fract(cy)-.5)-.004)*step(.35,h21(vec2(seg,vRk.x*91.)))*(1.-abs(gn.y))*uCr; a*=1.-.62*cr; rN.y+=cr*.9*sign(fract(cy)-.5);
      float edge=vRk.y; float side=1.-smoothstep(.25,.6,abs(gn.y)); a=mix(a,a*1.7+vec3(.026,.025,.024),smoothstep(.25,1.,edge)*(.35+.65*m2)*(1.-side)); a*=mix(1.,.22,side*smoothstep(.62,1.,edge+.12*(m2-.5))); a*=1.+side*.35*smoothstep(.62,.40,edge)*smoothstep(.12,.40,edge);
      // whatever lies on top
      vec3 tq=vRP*.5; vec3 b=texture2D(tB,tq.xz).rgb; vec2 bn=texture2D(tBn,tq.xz).rg*2.-1.; float up=smoothstep(.45,.85,gn.y); float cov=up*smoothstep(.62-uTopK*.75,.78-uTopK*.6,m1*.6+m2*.4+b.g*.25); float drip=smoothstep(.0,.6,vRk.z)*smoothstep(.55,.8,vn3(vRP*vec3(3.,.5,3.)+4.))*(1.-up)*uTopK*.6; rTop=max(cov,drip);
      vec3 tc=b*uTopC*2.6; a=mix(a,tc,rTop); rN=mix(rN,vec3(bn.x,0.,bn.y)*1.1,cov);
      float ao=vRk.w; a*=mix(1.,ao,.9);
      float hy=vWP.y-uLavaY; rHeat=smoothstep(1.7,-.3,hy+(m2-.5)*1.6)*uHeat; a*=1.-.35*rHeat; diffuseColor.rgb=a;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(mix(.42+.62*rR,.95,rTop)-uWet*(.38+.25*smoothstep(.4,.9,vRN.y))*(1.-rTop*.92)*(.4+.9*vn3(vRP*1.3)),.06,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=0.;`).replace(`#include <normal_fragment_maps>`,`normal=normalize((viewMatrix*vec4(normalize(normalize(vRN)+rN*.95),0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`
      { vec3 wN=normalize(normalize(vRN)+rN*.6); vec3 lit=lavaLight(vWP,wN); totalEmissiveRadiance+=diffuseColor.rgb*lit*vRk.w*.72; if(rHeat>.01){ float ck=pow(1.-abs(vn3(vRP*vec3(2.2,1.6,2.2)+vec3(0.,-uTime*.05,0.))*2.-1.),9.); totalEmissiveRadiance+=uLavaC*rHeat*rHeat*(.05+1.1*ck)*.8; } float gl=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.); totalEmissiveRadiance+=gl*lit*.10*(1.-roughnessFactor*.6); float tr=smoothstep(-.3,.6,dot(normalize(vWP-uCamP),uSunDir)); totalEmissiveRadiance+=rTop*diffuseColor.rgb*uSunC*tr*(.10+.35*gl)*vRk.w; }`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=vRk.w; reflectedLight.indirectSpecular*=vRk.w*vRk.w;`).replace(`#include <fog_fragment>`,p8)},t}var g8={};new aa;var _8=new es,ex=class{constructor(e,t={}){this.d=e,this.mat=m8(t),this.u=this.mat.userData.u,this.root=new ec,this.b={};let n=e.bones.map(e=>{let t=new tp;return t.name=e.n,this.b[e.n]=t,t});e.bones.forEach((t,r)=>{let i=t.p>=0?e.bones[t.p].o:[0,0,0];n[r].position.set(t.o[0]-i[0],t.o[1]-i[1],t.o[2]-i[2]),n[r].userData.p0=n[r].position.clone(),t.p>=0&&n[t.p].add(n[r])}),this.mesh=new ep(e.g,this.mat),this.mesh.castShadow=t.shadow??!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let r=n.filter((t,n)=>e.bones[n].p<0);if(this.mesh.add(...r),this.root.add(this.mesh),this.skel=new ap(n,e.bones.map(e=>new W().makeTranslation(-e.o[0],-e.o[1],-e.o[2]))),this.mesh.bind(this.skel,new W),t.fur){let n=m8({...t,shells:1,shell:t.fur});this.fur=new ep(function(e,t){if(e.userData.sh)return e.userData.sh;let n=new nd,r=e.attributes.position.count,i=e.index.array,a=e.attributes.aMat.array,o=[];for(let e=0;e<i.length;e+=3)a[i[e]*4]>100&&o.push(i[e],i[e+1],i[e+2]);for(let r in e.attributes){let i=e.attributes[r],a=new i.array.constructor(i.array.length*t);for(let e=0;e<t;e++)a.set(i.array,e*i.array.length);n.setAttribute(r,new au(a,i.itemSize,i.normalized))}let s=new Float32Array(r*t);for(let e=0;e<t;e++)s.fill((e+1)/t,e*r,(e+1)*r);n.setAttribute(`aSh`,new au(s,1));let c=new Uint32Array(o.length*t);for(let e=0;e<t;e++)for(let t=0;t<o.length;t++)c[e*o.length+t]=o[t]+e*r;return n.setIndex(new au(c,1)),n.boundingSphere=e.boundingSphere.clone(),e.userData.sh=n,n}(e.g,t.furN||12),n),this.fur.bind(this.skel,new W),this.fur.frustumCulled=!1,this.fur.castShadow=!1,this.fur.receiveShadow=!0,this.root.add(this.fur)}}r(e,t=0,n=0,r=0){let i=this.b[e];i&&i.rotation.set(t,n,r)}dispose(){this.skel.dispose(),this.mat.dispose(),this.fur&&this.fur.material.dispose(),this.root.removeFromParent()}},tx=new V,nx=class{constructor(e,t,n={}){if(this.bird=new ex(e,n),this.rider=t?new ex(t,n):null,this.root=new ec,this.yaw=new ec,this.tilt=new ec,this.root.add(this.yaw),this.yaw.add(this.tilt),this.tilt.add(this.bird.root),this.kind=e.meta.kind,this.rider){this.seat=new ec;let t=e.meta.seat||[0,1.3,0];this.seatP=new V(...t),(this.bird.b.body||this.bird.b.root).add(this.seat);let r=e.bones.find(e=>e.n===`body`).o;this.seat.position.set(t[0]-r[0],t[1]-r[1],0),this.tilt.add(this.rider.root),this.rs=n.riderScale||1}this.s={wing:.2,wv:0,flapT:9,k:1,fold:0,ground:0,run:0,turn:1,pitch:0,roll:0,neck:0,nv:0,look:0,t:Math.random()*9,vy:0,duck:0,legs:0,sway:0,hit:0}}flap(e=1){this.s.flapT=0,this.s.k=f(e,.45,1.25),this.s.nv-=1.4*e}update(e,t){let n=this.s,r=this.bird,i=r.b;n.t+=t,n.flapT+=t;let a=e.slow||1,o=n.flapT/a,s;s=o<.13?p(.75,-.95*n.k,h(o/.13)):o<.36?p(-.95*n.k,.62,h((o-.13)/.23)):p(.62,.3+Math.sin(n.t*1.7)*.05,f((o-.36)/.3,0,1));let c=+!!e.ground;n.ground=g(n.ground,c,14,t),n.fold=g(n.fold,e.fold?.82:c&&o>.4?1:0,e.fold?18:c?9:22,t),n.wing=g(n.wing,s,45,t),n.duck=g(n.duck,+!!e.duck,20,t);let l=n.fold,u=n.wing,d=o<.13?.35:o<.36?-.3:0;n.tw=g(n.tw||0,d,30,t);let m=o>.13&&o<.36?Math.sin((o-.13)/.23*Math.PI)*.75:0;n.bend=g(n.bend||0,m,40,t);for(let[e,t]of[[`R`,1],[`L`,-1]]){let r=p(u*.95+.12,-.5,l);_8.set(-r*t,-t*p(.3+.22*Math.max(0,u),1.18,l),n.tw*.5*(1-l),`YXZ`),i[`wa`+e]?.quaternion.setFromEuler(_8),_8.set(-t*(u*.32+n.bend*.5)*(1-l),t*p(n.bend*.5,2.35,l),0,`YXZ`),i[`wb`+e]?.quaternion.setFromEuler(_8),_8.set(-t*(u*.3-n.bend*.6)*(1-l),-t*p(.1+n.bend*1.1,2.5,l),0,`YXZ`),i[`wc`+e]?.quaternion.setFromEuler(_8)}let _=e.vx||0,v=e.vy||0,y=_*(e.dir||1),b=c?0:e.fold?-.95:f(v*.035+(o<.2?.08:0)-y*.008,-.45,.42);n.pitch=g(n.pitch,b,10,t),n.turn=g(n.turn,e.dir||1,e.quick?40:13,t);let x=n.turn;this.yaw.rotation.y=p(-.34,-Math.PI+.34,(1-x)/2)+(e.yaw||0),n.roll=g(n.roll,f((n.lvx??_)-_,-3,3)*.05*(e.dir||1),8,t),n.lvx=g(n.lvx??_,_,6,t),this.tilt.rotation.set(n.roll+(e.roll||0),0,n.pitch),this.tilt.position.y=0,n.nv+=(((o<.13?.09:o<.36?-.05:0)-(e.duck?.5:0)+n.pitch*-.45-n.neck)*130-n.nv*13)*t,n.neck=f(n.neck+n.nv*t,-.9,.7);let S=n.neck,C=Math.sin(n.t*1.1)*.03,w=+!!e.fold;n.reach=g(n.reach||0,w,14,t),this.nb=this.nb||Object.keys(i).filter(e=>e.startsWith(`neck`));let T=this.nb.length||1;this.nb.forEach((e,t)=>{t/T,i[e].rotation.set(0,Math.sin(n.t*.7+t)*.02,S*(.5-.15*t)+C*(t?1:-1)+(t===0?n.reach*.1:t===1?-n.reach*.5:0)+c*(t===0?.15:0)-n.duck*(t===0?1:t===1?-.4:-.1))}),i.head&&i.head.rotation.set(0,(e.look||0)*.5+Math.sin(n.t*.53)*.08,-S*.9-n.pitch*.45+n.reach*.35+n.duck*.5),i.jaw&&(i.jaw.rotation.z=-(e.jaw||0)*.5-(o<.1?.1:0)),n.run+=Math.abs(_)*t*2.9;let E=f(Math.abs(_)/4,0,1)*n.ground,D=!c&&e.near>0?e.near:0;for(let[e,t]of[[`R`,0],[`L`,Math.PI]]){let i=Math.sin(n.run+t),a=Math.cos(n.run+t),s=p(p(-1.18,.25,D)+(o<.13?.15:0)+Math.sin(n.t*2+t)*.05,i*.75*E-n.duck*.5,n.ground),c=p(p(-.25,.1,D),-Math.max(0,a)*1.1*E+n.duck*1.2,n.ground),l=p(-.9*(1-D),-s-c,n.ground);r.r(`hip`+e,0,0,s),r.r(`shin`+e,0,0,c),r.r(`foot`+e,0,0,l)}let O=n.ground*Math.abs(Math.sin(n.run))*.07*E-n.duck*.28+(1-n.ground)*(o<.36?Math.sin(o/.36*Math.PI)*.09*n.k:0);if(i.body&&(i.body.position.y=i.body.userData.p0.y+O,i.body.rotation.z=n.ground*.05),i.tail&&i.tail.rotation.set(0,0,f(-v*.03,-.3,.35)+(o<.2?-.18:0)+Math.sin(n.t*1.9)*.03),i.waR&&!i.wbR){let e=Math.sin(n.t*16)*.95;i.waR.rotation.set(-e,0,0),i.waL.rotation.set(e,0,0)}this.rider&&this.ride(e,t,o);let k=e.hit||0;r.u.uHit.value=k,this.rider&&(this.rider.u.uHit.value=k)}ride(e,t,n){let r=this.s,i=this.rider,a=i.b;this.tilt.updateMatrixWorld(!0),this.seat.getWorldPosition(tx),this.tilt.worldToLocal(tx),i.root.position.copy(tx),i.root.scale.setScalar(this.rs);let o=e.vy||0,s=e.vx||0;r.rs=g(r.rs||0,f(-o*.03,-.3,.3),9,t);let c=n<.13?.12:n<.36?-.05:0;r.kk=g(r.kk||0,c,25,t);let l=r.reach||0;i.root.rotation.z=-r.pitch*.45,i.r(`chest`,0,0,-r.kk+r.rs*.4-l*.35-r.duck*.5),i.r(`head`,Math.sin(r.t*.9)*.05,(e.look||0)+Math.sin(r.t*.61)*.12,r.kk*.8+r.rs*.2+l*.3+r.duck*.3-r.pitch*.2);let u=f(o*.02,-.25,.35)+Math.sin(r.t*3)*.04;i.r(`earR`,0,0,u+l*.4),i.r(`earL`,0,0,u+l*.4);let d=e.aim||0;r.aim=g(r.aim||0,d,14,t),i.r(`armR`,0,0,r.kk*.6+r.aim*.2),i.r(`foreR`,0,0,-r.kk*.5),i.r(`lance`,0,0,-(r.kk*.35-r.kk+r.rs*.4-l*.35)*.9+r.aim*.12+Math.sin(r.t*2.2)*.012-(i.root.rotation.z+r.pitch)*.8),i.r(`armL`,0,0,r.kk*1.2+(e.wave||0)*(1.8+Math.sin(r.t*9)*.35)),i.r(`foreL`,0,0,0),i.r(`legR`,0,0,-r.kk*.5),i.r(`legL`,0,0,-r.kk*.5);let p=f(-s*(e.dir||1)*.02,-.25,.1),m=f(-o*.045,-.45,.45);r.tl=g(r.tl||0,m,7,t),r.tl2=g(r.tl2||0,m,4,t);for(let e=1;e<6;e++)a[`tail`+e]&&a[`tail`+e].rotation.set(0,Math.sin(r.t*2.4-e*.8)*.07,(e<3?r.tl:r.tl2)*.55+p*.5+Math.sin(r.t*3.1-e)*.05);a.cape1&&(a.cape1.rotation.set(0,0,-f(Math.abs(s)*.05,0,.5)+r.tl*.8-.1),a.cape2.rotation.set(0,0,-f(Math.abs(s)*.045,0,.45)+r.tl2+Math.sin(r.t*7)*.09))}tint(e){this.bird.u.uTint.value.set(e)}ghost(e){this.bird.u.uGhost.value=e,this.rider&&(this.rider.u.uGhost.value=e)}hot(e){this.bird.u.uHot.value=e,this.rider&&(this.rider.u.uHot.value=e)}dispose(){this.bird.dispose(),this.rider?.dispose(),this.root.removeFromParent()}},rx=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},ix=class{constructor(){this.p=[],this.n=[],this.k=[],this.i=[]}v(e,t,n,r,i,a,o,s,c,l){return this.p.push(e,t,n),this.n.push(r,i,a),this.k.push(o,s,c,l),this.p.length/3-1}quad(e,t,n,r){this.i.push(e,t,n,e,n,r)}field(e,t,n,r,i,a,o=0,s={}){let c=i*Math.sqrt(3),l=i*1.5,u=new Map,d=Math.floor(n/l)-1,f=Math.ceil(r/l)+1,p=Math.floor(e/c)-1,m=Math.ceil(t/c)+1,h=(e,t)=>e*4096+t,g=(e,t)=>[c*(e+(t&1?.5:0)),l*t];for(let s=d;s<=f;s++)for(let c=p;c<=m;c++){let[l,d]=g(c,s);if(l<e-i*.4||l>t+i*.4||d<n||d>r)continue;let f=rx(c*7+o,s*13+o*3),p=a(l,d,f);p&&p[0]>p[1]&&u.set(h(c,s),{t:p[0],b:p[1],r:f,x:l,z:d})}let _=(e,t)=>{let n=Math.round(e/i*8),r=Math.round(t/i*8),a=i*(s.jit??.26);return[e+(rx(n+o,r)-.5)*2*a,t+(rx(r,n+o+5)-.5)*2*a]};for(let[e,t]of u){let n=Math.round(e/4096),r=e-n*4096>2048?e-n*4096-4096:e-n*4096;this.col(t,n,r,i,_,u,h)}return this}col(e,t,n,r,i,a,o){let s=[];for(let t=0;t<6;t++){let n=Math.PI/6+t*Math.PI/3;s.push(i(e.x+r*Math.cos(n),e.z+r*Math.sin(n)))}let c=n&1,l=[[t+ +!!c,n+1],[t+(c?0:-1),n+1],[t-1,n],[t+(c?0:-1),n-1],[t+ +!!c,n-1],[t+1,n]],u=e.r,d=(rx(t*31,n*17)-.5)*.1,f=(rx(t*13,n*37)-.5)*.1,p=Math.min(.055,r*.12),m=(t,n)=>e.t+(t-e.x)*d+(n-e.z)*f,h=s.reduce((e,t)=>e+t[0],0)/6,g=s.reduce((e,t)=>e+t[1],0)/6,_=l.map(([e,t])=>a.get(o(e,t))),v=s.map(e=>{let t=1-p/r*1.1;return[h+(e[0]-h)*t,g+(e[1]-g)*t]});for(let t=0;t<6;t++){let n=s[t],r=s[(t+1)%6],i=_[t],a=r[0]-n[0],o=r[1]-n[1],c=Math.hypot(a,o)||1,l=o/c,y=-a/c;l*((n[0]+r[0])/2-h)+y*((n[1]+r[1])/2-g)<0&&(l=-l,y=-y);let b=[(n[0]+r[0])/2,(n[1]+r[1])/2],x=(e,t,i,a,o,s)=>{let c=[];for(let[d,f]of[[n,1],[b,0],[r,1]]){let n=typeof e==`number`?e:e(d[0],d[1]);c.push(this.v(d[0],t,d[1],l,0,y,u,f,s,a),this.v(d[0],n,d[1],l,0,y,u,f,o,i))}for(let e of[0,2])this.quad(c[e],c[e+2],c[e+3],c[e+1])},S=(e,t)=>m(e,t)-p;if(i?Math.max(i.t,e.b):e.b,!i||i.t<e.t-.015){let t=i?Math.max(i.t-.1,e.b):e.b,n=e.t-t;if(n>1.4){let n=e.t-1.1;x(S,n,1,i?.8:.95,1,0),x(n,t,i?.8:.95,i?.3:.85,0,0)}else x(S,t,1,i?.36+.3*Math.min(1,n):.9,1,1-n/1.1)}i&&i.b>e.b+.02&&i.b<e.t&&x(Math.min(i.b+.05,e.t-p),e.b,.4,.85,0,0);let C=i&&i.t>e.t+.03?.45:1,w=this.v(n[0],S(...n),n[1],l*.75,.66,y*.75,u,1,1,C),T=this.v(r[0],S(...r),r[1],l*.75,.66,y*.75,u,1,1,C),E=this.v(v[(t+1)%6][0],m(...v[(t+1)%6]),v[(t+1)%6][1],l*.2,.98,y*.2,u,.8,1,C),D=this.v(v[t][0],m(...v[t]),v[t][1],l*.2,.98,y*.2,u,.8,1,C);this.quad(w,T,E,D);let O=this.v(h,m(h,g),g,-d,1,-f,u,0,1,1);if(this.i.push(D,E,O),e.b>-2.5){let t=this.v(n[0],e.b,n[1],0,-1,0,u,1,0,.8),i=this.v(r[0],e.b,r[1],0,-1,0,u,1,0,.8),a=this.v(h,e.b-.08*u,g,0,-1,0,u,0,0,.8);this.i.push(t,i,a)}}}geo(){let e=new nd,t=new Float32Array(this.p),n=new Float32Array(this.n),r=this.i,i=new V,a=new V,o=new V;for(let e=0;e<r.length;e+=3){let s=r[e]*3,c=r[e+1]*3,l=r[e+2]*3;if(i.set(t[c]-t[s],t[c+1]-t[s+1],t[c+2]-t[s+2]),a.set(t[l]-t[s],t[l+1]-t[s+1],t[l+2]-t[s+2]),o.crossVectors(i,a),o.x*n[s]+o.y*n[s+1]+o.z*n[s+2]<0){let t=r[e+1];r[e+1]=r[e+2],r[e+2]=t}}return e.setAttribute(`position`,new au(t,3)),e.setAttribute(`normal`,new au(n,3)),e.setAttribute(`aRk`,new au(new Float32Array(this.k),4)),e.setIndex(r.length>196605||t.length/3>65535?new au(new Uint32Array(r),1):new au(new Uint16Array(r),1)),e.computeBoundingSphere(),e}},ax=`uniform sampler2D tS; vec3 dome(vec3 d){ float az=atan(d.x,-d.z)/2.0943951; float u=az+.5; u=abs(mod(u+1.,2.)-1.); u=clamp(u,.001,.999); float el=degrees(asin(clamp(d.y,-1.,1.))); vec3 c=textureLod(tS,vec2(u,clamp((el+3.)/36.,.002,.998)),0.).rgb; return c*6.; }`;function ox(){let e=new ah({defines:{OCT:3},transparent:!0,depthWrite:!1,toneMapped:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec3 aF; varying vec3 vW,vF; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vF=aF; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW,vF; varying vec2 vU; ${u8}${d8} void main(){ if(vF.x>1.5){ float r=length(vU*2.-1.); float g=pow(max(0.,1.-r),2.); vec3 c=uLavaC.r*vec3(.34,.055,.008)*g*(.85+.15*sin(uTime*3.+vF.y)); gl_FragColor=vec4(airMix(c,vW)*smoothstep(0.,.05,g),0.); return; }
      float y=(1.-vU.y)*vF.z; float x=vU.x*2.-1.; float s=fbm2(vec2(x*2.6+vF.y,y*.42-uTime*1.5)); float s2=fbm2(vec2(x*7.+vF.y*3.,y*.9-uTime*2.6)); float e=1.-abs(x)*(1.05+.35*s2); float a=smoothstep(.0,.28,e+(s-.5)*.55); float str=fbm2(vec2(x*11.+vF.y*5.,y*.22-uTime*1.1)); float t=clamp(.10+s*.75+str*.85-abs(x)*.42+.25*smoothstep(.9,1.,vU.y),0.,1.4); vec3 c=vec3(1.15,.10,.02)*smoothstep(.02,.4,t)+vec3(1.9,.62,.10)*smoothstep(.28,.72,t)+vec3(2.6,1.9,.72)*smoothstep(.62,1.05,t); c*=uLavaC.r*.40; c=mix(vec3(.02,.012,.01),c,smoothstep(.25,.5,s2+.22*s)); gl_FragColor=vec4(airMix(c,vW)*a,a); }`});return f8(e),e}var sx=class{constructor(e,t){this.R=e,this.S=t,this.sky=new sf(new hm(10,48,32),new ah({side:1,depthWrite:!1,toneMapped:!1,uniforms:{tS:{value:null},uK:{value:1},uT:{value:new G},uSun:{value:new V},uFog:Y.fogC,uFogS:Y.fogS,uFl:Y.flashSky,uMoon:{value:0},uStars:{value:0},uTime:Y.time,uDark:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uK,uFl,uMoon,uStars,uTime,uDark; uniform vec3 uT,uSun,uFog,uFogS; ${u8}${ax}
    void main(){ vec3 d=normalize(vD); vec2 w=vec2(vn2(d.xy*60.+uTime*.03),vn2(d.xy*60.+9.))-.5; vec3 q=normalize(d+vec3(w*.0022,0.)); vec3 c=dome(q)*uT*uK; float l=max(c.r,max(c.g,c.b)); float s=max(dot(d,uSun),0.);
      if(uMoon>0.){ vec3 a=normalize(cross(vec3(0.,1.,0.),uSun)),b=cross(uSun,a); vec2 p=vec2(dot(d,a),dot(d,b))/.040; float r=length(p); if(r<1.&&s>0.){ float z=sqrt(1.-r*r); float mar=smoothstep(.42,.62,fbm2(p*1.7+3.)); float cr=vn2(p*9.)*.5+vn2(p*21.)*.5; vec3 m=vec3(1.,.97,.9)*(.95-.42*mar)*(.75+.4*cr)*(.55+.55*z); c=mix(c,m*5.5*uMoon,smoothstep(1.,.965,r)); } c+=vec3(.5,.62,.9)*uMoon*.35/(1.+pow(max(r-1.,0.)*1.2,1.7)); }
      if(uStars>0.){ vec3 g=d*210.; vec3 i=floor(g); float r=h31(i); float st=smoothstep(.45,.0,length(fract(g)-.5))*step(.992,r); c+=st*uStars*(.7+.5*sin(uTime*3.+r*900.))*vec3(.9,.95,1.1)*smoothstep(.02,.2,d.y)*(1.-smoothstep(.05,.22,l)); }
      vec3 f=mix(uFog,uFogS,pow(s,8.)*.8); c=mix(c,f,smoothstep(.030,-.012,d.y)*.85); c+=vec3(.7,.8,1.)*uFl*(.3+1.6*smoothstep(.02,.5,l)); c*=1.-.86*uDark; gl_FragColor=vec4(c,1.); }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);let n=new mm(460,330,200,130);n.rotateX(-Math.PI/2);let r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getZ(e)/330+.5;t=1-(1-t)**.42;let n=20-(1-(r.getZ(e)/330+.5)**.45)*345;r.setZ(e,n);let i=r.getX(e)/230;r.setX(e,Math.sign(i)*(Math.abs(i)*55+Math.abs(i)**3*330))}this.lava=new sf(n,new ah({toneMapped:!1,uniforms:{uFogC:Y.fogC,uFogS:Y.fogS,uSunDir:Y.sunDir,uCamP:Y.camP,uFogD:Y.fogD,uLavaY:Y.lavaY,uTime:Y.time,uLavaC:Y.lavaC,uSunC:Y.sunC,uFlash:Y.flashSky,tC:{value:a8.crust_c},tN:{value:a8.crust_n},tR:{value:a8.lavarock_n},uCrust:{value:.7},uDist:{value:[0,1,2,3,4,5].map(()=>new ro(0,0,1,0))},uSkyC:{value:new G(.4,.5,.6)}},vertexShader:`varying vec3 vW; uniform float uTime; uniform vec4 uDist[6]; ${u8} void main(){ vec4 w=modelMatrix*vec4(position,1.); float h=(vn2(w.xz*.35+uTime*.25)-.5)*.34+(vn2(w.xz*1.1-uTime*.35)-.5)*.12; for(int i=0;i<6;i++){ float d=length(w.xz-uDist[i].xy); h+=uDist[i].w*(.75*exp(-d*d/(uDist[i].z*uDist[i].z))+.16*sin(d*3.-uTime*7.)*exp(-d*.45)); } w.y+=h; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; uniform sampler2D tC,tN,tR; uniform float uCrust; uniform vec3 uSkyC; uniform vec4 uDist[6]; ${u8}${d8}
    vec2 vor(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+37.)); o=.5+.40*sin(uTime*.10+6.28*o); float d=length(g+o-f); if(d<a){b=a;a=d;}else if(d<b)b=d; } return vec2(a,b-a); }
    vec3 heat(float t){ vec3 c=vec3(0.); c+=vec3(1.15,.10,.02)*smoothstep(.02,.40,t); c+=vec3(1.9,.62,.10)*smoothstep(.28,.72,t); c+=vec3(2.6,1.9,.72)*smoothstep(.66,1.12,t); return c*uLavaC.r*.42; }
    void main(){ vec2 p=vW.xz; float dist=length(vW-uCamP); float ft=clamp(dist/170.,0.,1.); vec2 w=vec2(fbm2(p*.09+uTime*.02),fbm2(p*.09+9.-uTime*.017))-.5; vec2 q=p+w*9.+vec2(uTime*.16,uTime*.04); float big=fbm2(q*.060+3.); float mid=fbm2(q*.22+7.);
      vec2 v=vor(q*.40+w*1.5); float m=.35+1.1*smoothstep(.30,.62,mid); float core=exp(-v.y*34.*(1.-.5*ft))*m; float halo=exp(-v.y*7.5)*.42*m; vec2 v2=vor(q*1.35+4.); float fine=exp(-v2.y*30.)*.34*smoothstep(.45,.7,mid)*(1.-ft);
      float open=smoothstep(uCrust-.13,uCrust+.05,big*1.42); vec2 fq=q+vec2(fbm2(q*.5-uTime*.06),fbm2(q*.5+5.+uTime*.05))*3.2; float flow=fbm2(fq*vec2(.55,1.7)); float skin=smoothstep(.36,.62,fbm2(fq*vec2(1.3,2.9)+3.)); float river=open*(1.02-.62*skin+.25*flow);
      float t=max(max(core,halo)+fine,river); for(int i=0;i<6;i++){ float d=length(p-uDist[i].xy); t+=uDist[i].w*exp(-d*d/(uDist[i].z*uDist[i].z*2.2))*.95; } t=mix(t,mix(.20,.80,open)+.12*(mid-.5),ft*ft*.9); t*=.93+.10*sin(uTime*1.3+p.x*.4+mid*9.);
      vec3 n1=texture2D(tN,q*.16).rgb*2.-1.,n2=texture2D(tR,q*.42).rgb*2.-1.; vec3 n=normalize(vec3((n1.x+n2.x*.7)*1.1,1.,(n1.y+n2.y*.7)*1.1)); vec3 V=normalize(uCamP-vW); float cc=texture2D(tC,q*.16).g; vec3 c=vec3(.020,.018,.018)+cc*cc*vec3(.12,.11,.105); float plate=.6+.8*h21(floor(q*.40)+3.); c*=plate; c*=.35+.65*smoothstep(.0,.22,v.y);
      vec3 H=normalize(V+uSunDir); float nh=max(dot(n,H),0.); float sp=pow(nh,34.)*1.1+pow(nh,220.)*3.; float fr=.03+.6*pow(1.-max(dot(n,V),0.),4.5); vec3 col=c*(uSunC*max(dot(n,uSunDir),0.)*.42+uSkyC*.55)+uSkyC*fr*.30*(1.-ft*.5)+uSunC*sp*.075*plate; float k=smoothstep(.10,.55,t); col=mix(col,vec3(0.),k)+heat(t); gl_FragColor=vec4(airMix(col,vW),1.); }`})),this.lava.frustumCulled=!1,t.add(this.lava),this.pm=new m0(e),this.far=[],this.envS=new cc,this.esky=new sf(new hm(50,48,32),this.sky.material),this.efl=new sf(new um(48,40),new fd),this.efl.rotation.x=-Math.PI/2,this.efl.position.y=-3,this.envS.add(this.esky,this.efl),this.skies={}}async setSky(e){let t=this.sky.material.uniforms;if(!this.skies[e.sky]){let t=await l8(`dome_`+e.sky,!0,!1);t.wrapS=t.wrapT=M,t.generateMipmaps=!1,t.minFilter=oe,t.needsUpdate=!0,this.skies[e.sky]=t}t.tS.value=this.skies[e.sky],t.uK.value=e.skyK,t.uT.value.setRGB(...e.skyT),t.uSun.value.set(...e.skySun),t.uMoon.value=e.moon||0,t.uStars.value=e.stars||0,t.uDark.value=0}bakeEnv(e){this.efl.material.color.setRGB(e.lava[0]*.24*(1.25-e.crust),e.lava[1]*.24*(1.25-e.crust),e.lava[2]*.3*(1.25-e.crust)),this.rt&&this.rt.dispose(),this.rt=this.pm.fromScene(this.envS,.015,.1,100),this.S.environment=this.rt.texture,this.S.environmentIntensity=e.env;let t=e.fog;this.lava.material.uniforms.uSkyC.value.setRGB(t[0]*1.1,t[1]*1.15,t[2]*1.25),this.lava.material.uniforms.uCrust.value=e.crust}buildFar(e,t,n){for(let e of this.far)e.m.forEach(e=>{e.removeFromParent()}),e.g.dispose();this.far=[],this.cone=null,this.fm?.dispose(),this.spots=[];let r=v(n*77+5),i=this.fm=h8({...t.rock,scale:.12,topk:t.rock.topk*1.15,heat:1,crack:.8}),a=(e,t,n,a,o,s,c,l)=>{let u=[],d=new ix;for(let i=0;i<a;i++){let f=(i+.2+r()*.6)/a*e,p=r.range(t,n),m=r.range(...c),h=r.range(...s),g=r()*999|0,_=r.range(-.3,.3);d.field(-m-o,m+o,-m-o,m+o,o,(e,t,n)=>{let r=Math.hypot(e,t*1.25)/m;if(r>1+n*.12)return null;let i=(1-Math.min(1,r))**.55,a=rx(Math.round(e/o*.7)+g,Math.round(t/o*.7));return[h*(.22+.78*i)*(.72+.34*n)*(a<.16?.55:1)+e*_,-3]},g,{jit:.3}),r()<l&&u.push([f+r.range(-.4,.4)*m,p+m*.82,h*r.range(.35,.62),m*r.range(.1,.24)+o*.4,r()*40]);let v=d.mark||0;for(let e=v;e<d.p.length;e+=3)d.p[e]+=f,d.p[e+2]+=p;d.mark=d.p.length}let f=d.geo(),p=[0,1].map(()=>{let e=new sf(f,i);return e.frustumCulled=!1,e.receiveShadow=!1,e.castShadow=!1,this.S.add(e),e});this.far.push({P:e,m:p,g:f}),u.length&&this.pour(u,e)},o=e===`crown`?1.7:e===`sea`?.7:1;if(a(170,-32,-17,7,.6,[3*o,12*o],[1.8,4.4],.42),a(270,-80,-42,13,1.05,[9*o,27*o],[4,9.5],.5),a(560,-200,-115,14,2.4,[18*o,58*o],[10,25],.55),t.arch){let e=new ix;for(let[t,n,r,i,a]of[[60,-62,26,30,9],[210,-48,17,22,6]]){e.field(-r-9,r+9,-6,6,1.5,(e,n,o)=>{let s=e/r,c=Math.abs(s)<1?i*Math.sqrt(1-s*s*.92)-2:-4,l=i*(1.18-.32*s*s)+a*.3+o*2.4;return Math.abs(s)>1.32+o*.1||l<1||t===210&&e>3&&e<11?null:[l-Math.abs(n)*.4,Math.abs(s)<.98?c-o*2.2:-3]},t);let o=e.mark||0;for(let r=o;r<e.p.length;r+=3)e.p[r]+=t,e.p[r+2]+=n;e.mark=e.p.length}let t=e.geo(),n=[0,1].map(()=>{let e=new sf(t,i);return e.frustumCulled=!1,this.S.add(e),e});this.far.push({P:300,m:n,g:t})}if(t.cone){let e=new dm(16,190,120,90,40,!0),n=e.attributes.position,i=new V;for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e);let t=Math.atan2(i.z,i.x),r=i.y/120+.5,a=Math.hypot(i.x,i.z),o=1-.32*Math.sin(r*Math.PI)+(rx(Math.round(t*9)+99,3)-.5)*.16*(1-r*.6)+(rx(Math.round(t*26)+9,Math.round(r*14))-.5)*.06;n.setXYZ(e,Math.cos(t)*a*o,i.y+(r>.97?(rx(Math.round(t*7),5)-.5)*9:0),Math.sin(t)*a*o)}e.computeVertexNormals();let a=new Float32Array(n.count*4);for(let e=0;e<n.count;e++)a[e*4]=.4,a[e*4+3]=1;e.setAttribute(`aRk`,new au(a,4)),e.deleteAttribute(`uv`),this.cm?.dispose(),this.cm=h8({...t.rock,scale:.02,crack:0,topk:t.rock.topk*.6,heat:0});let o=new sf(e,this.cm);o.frustumCulled=!1,this.S.add(o);let s=[];for(let e=0;e<6;e++){let t=Math.PI/2+(e-2.5)*.36+r.range(-.17,.17),n=e===2||e===4?r.range(.7,.95):r.range(.18,.45);s.push([t,n,r.range(.7,1.5),r()*40]),n>.6&&s.push([t+.05,n*.62,.7,r()*40])}let c=[],l=[],u=[],d=[];for(let[e,t,n,r]of s){let i=c.length/3;for(let i=0;i<=16;i++){let a=i/16*t,o=1-a,s=(16+174*a)*(1-.32*Math.sin(o*Math.PI))+1.5,d=e+Math.sin(a*11+r)*.045+Math.sin(a*27+r*2)*.016;for(let e of[-1,1]){let f=d+e*n*(.8+a)/s;c.push(Math.cos(f)*s,(o-.5)*120+1.2,Math.sin(f)*s),l.push(e*.5+.5,1-i/16),u.push(1,r,90*t)}}for(let e=0;e<16;e++){let t=i+e*2;d.push(t,t+2,t+1,t+1,t+2,t+3)}}let f=new nd;f.setAttribute(`position`,new cu(c,3)),f.setAttribute(`uv`,new cu(l,2)),f.setAttribute(`aF`,new cu(u,3)),f.setIndex(d),this.fallM=this.fallM||ox();let p=new sf(f,this.fallM);p.frustumCulled=!1,p.renderOrder=1,o.add(p),this.cone=o,this.far.push({cone:1,m:[o],g:e,ox:60,k:t.cone})}}pour(e,t){let n=[],r=[],i=[],a=[],o=(e,t,o,s,c)=>{let l=n.length/3;for(let a=0;a<=9;a++){let l=a/9,u=o*(1-l),d=.5*(1-l)**3*-s*1.4+l*.5,f=s*(.75+.55*l);for(let a of[-1,1])n.push(e+a*f+Math.sin(l*4+c)*s*.25,u-.4,t+d),r.push(a*.5+.5,1-l),i.push(1,c,o)}for(let e=0;e<9;e++){let t=l+e*2;a.push(t,t+2,t+1,t+1,t+2,t+3)}let u=n.length/3,d=s*4.5+o*.22;for(let[a,l]of[[0,0],[1,0],[1,1],[0,1]])n.push(e+(a*2-1)*d,(l*2-1)*d*.75+d*.12,t+s+.8),r.push(a,l),i.push(2,c,o);a.push(u,u+1,u+2,u,u+2,u+3)};for(let t of e)o(...t);let s=new nd;s.setAttribute(`position`,new cu(n,3)),s.setAttribute(`uv`,new cu(r,2)),s.setAttribute(`aF`,new cu(i,3)),s.setIndex(a),this.fallM=this.fallM||ox();let c=[0,1].map(()=>{let e=new sf(s,this.fallM);return e.frustumCulled=!1,e.renderOrder=2,this.S.add(e),e});this.far.push({P:t,m:c,g:s}),(this.spots=this.spots||[]).push(...e.map(e=>({P:t,x:e[0],z:e[1]+e[3]+.6,w:e[3]})))}mist(e,t){this.ms||=[[-13,13,1.1],[-37,24,.7],[-105,52,.36]].map(([e,t,n])=>{let r=new mm(1,1),i=function(){let e=new ah({defines:{OCT:2},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uA:{value:.5},uS:{value:1}},vertexShader:`varying vec3 vW; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; varying vec2 vU; uniform float uA,uS; ${u8}${d8} void main(){ vec2 p=vW.xy*vec2(.045,.11)*uS+vec2(uTime*.012,0.)+vW.z; float n=fbm2(p+fbm2(p*2.+uTime*.02)); float a=uA*smoothstep(.27,.55,n)*smoothstep(1.,.35,vU.y)*smoothstep(0.,.12,vU.y); if(a<.004) discard; vec3 r=normalize(vW-uCamP); float s=pow(max(dot(r,uSunDir),0.),4.); vec3 c=mix(uFogC*1.15,uFogS*1.1,s)+uLavaC*.05*exp(-max(vW.y-uLavaY,0.)*.30); gl_FragColor=vec4(c*a,a); }`});return f8(e),e}();i.uniforms.uS.value=n;let a=new sf(r,i);return a.scale.set(Math.abs(e)*1.6+70,t,1),a.position.set(0,t/2-2,e),a.frustumCulled=!1,a.renderOrder=3,this.S.add(a),a}),this.ms.forEach((n,r)=>{n.visible=e,n.material.uniforms.uA.value=t*[.24,.5,.72][r]})}update(e,t){if(this.ms)for(let e of this.ms)e.position.x=t,e.position.y=e.scale.y/2-2+Y.lavaY.value;this.sky.position.copy(e.position),this.lava.position.set(t,Y.lavaY.value,0);for(let n of this.far){if(n.cone){n.m[0].position.set(e.position.x+n.ox,28*n.k-6,-330),n.m[0].scale.setScalar(n.k);continue}let r=Math.floor((t-n.P/2)/n.P)*n.P;n.m[0].position.x=r,n.m[1].position.x=r+n.P;{let e=n.P<200?62:n.P<400?105:250;n.m[0].visible=t-e<r+n.P,n.m[1].visible=t+e>r+n.P}}}},cx=`varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,lx=(e,t)=>new ah({uniforms:e,vertexShader:cx,fragmentShader:`varying vec2 vUv;`+t,depthTest:!1,depthWrite:!1,toneMapped:!1}),ux=class{constructor(e){this.R=e,this.cam=new u_(-1,1,1,-1,0,1);let t=new nd;t.setAttribute(`position`,new au(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.q=new sf(t),this.q.frustumCulled=!1,this.sc=new cc,this.sc.add(this.q),this.opt={ao:1,rays:1,bloom:1,msaa:4,sharp:.32,dof:1};let n=()=>({value:null}),r=()=>({value:new B});this.ao=lx({tD:n(),uP:{value:new ro},uR:r(),uNF:r()},`uniform sampler2D tD; uniform vec4 uP; uniform vec2 uR,uNF; float lz(vec2 u){ float d=texture2D(tD,u).r; return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); } vec3 vp(vec2 u){ float z=lz(u); return vec3((u*2.-1.)*uP.xy*z,z); }
      void main(){ vec3 p=vp(vUv); if(p.z>120.){ gl_FragColor=vec4(1.); return; } vec3 dx=vp(vUv+vec2(uR.x,0.))-p,dx2=p-vp(vUv-vec2(uR.x,0.)); vec3 dy=vp(vUv+vec2(0.,uR.y))-p,dy2=p-vp(vUv-vec2(0.,uR.y)); dx=abs(dx.z)<abs(dx2.z)?dx:dx2; dy=abs(dy.z)<abs(dy2.z)?dy:dy2; vec3 n=normalize(cross(dy,dx)); if(n.z>0.)n=-n; float a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float o=0.; float R=.95; for(int i=0;i<12;i++){ float r=(float(i)+.5)/12.; float t=a+float(i)*2.4; vec2 s=vUv+vec2(cos(t),sin(t))*r*R/p.z/uP.xy*.5; vec3 d=vp(s)-p; float l=length(d); o+=max(dot(n,d)/l-.12,0.)*smoothstep(R*1.6,0.,l); } gl_FragColor=vec4(1.-clamp(o/12.*2.6,0.,1.),0.,0.,1.); }`),this.blur=lx({tA:n(),uR:r()},`uniform sampler2D tA; uniform vec2 uR; void main(){ float s=0.; for(int y=-2;y<2;y++)for(int x=-2;x<2;x++) s+=texture2D(tA,vUv+(vec2(x,y)+.5)*uR).r; gl_FragColor=vec4(s/16.); }`),this.mask=lx({tC:n(),tD:n(),uS:{value:new ro},uA:{value:1}},`uniform sampler2D tC,tD; uniform vec4 uS; uniform float uA; void main(){ float d=texture2D(tD,vUv).r; vec3 c=min(texture2D(tC,vUv).rgb,vec3(4.)); vec2 q=(vUv-uS.xy)*vec2(uA,1.); float g=exp(-dot(q,q)*3.2); gl_FragColor=vec4(d>=.99999?c*(.25+g*1.6):vec3(0.),1.); }`),this.ray=lx({tC:n(),uS:{value:new ro},uL:{value:.5}},`uniform sampler2D tC; uniform vec4 uS; uniform float uL; void main(){ vec2 d=(uS.xy-vUv)*uL/10.; vec2 u=vUv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); vec3 s=vec3(0.); float w=1.,W=0.; for(int i=0;i<10;i++){ s+=texture2D(tC,u).rgb*w; W+=w; w*=.93; u+=d; } gl_FragColor=vec4(s/W,1.); }`),this.pre=lx({tC:n(),tD:n(),uNF:r(),uFo:r(),uPx:r()},`uniform sampler2D tC,tD; uniform vec2 uNF,uFo,uPx; void main(){ float c=0.; for(int i=0;i<4;i++){ vec2 o=(vec2(float(i-(i/2)*2),float(i/2))-.5)*uPx*1.4; float d=texture2D(tD,vUv+o).r; float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); float k=clamp((z-uFo.x)/uFo.y,0.,1.); k=max(k,clamp((uFo.x*.62-z)/3.,0.,1.)*.8); c+=k*.25; } gl_FragColor=vec4(min(texture2D(tC,vUv).rgb,vec3(14.)),c); }`),this.bok=lx({tC:n(),uR:r(),uK:{value:1}},`uniform sampler2D tC; uniform vec2 uR; uniform float uK; void main(){ vec4 c=texture2D(tC,vUv); float r=c.a*uK; vec3 s=c.rgb*.4; float w=.4; float a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); for(int i=0;i<18;i++){ float q=sqrt((float(i)+.5)/18.); float t=float(i)*2.39996+a; vec4 k=texture2D(tC,vUv+vec2(cos(t),sin(t))*q*r*uR); float e=smoothstep(0.,.35,k.a)*(1.+.12*max(k.r,max(k.g,k.b))); s+=k.rgb*e; w+=e; } gl_FragColor=vec4(s/w,c.a); }`),this.down=lx({tC:n(),uR:r(),uF:{value:0}},`uniform sampler2D tC; uniform vec2 uR; uniform float uF; vec3 s(float x,float y){ vec3 c=texture2D(tC,vUv+vec2(x,y)*uR).rgb; if(uF>0.){ c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.1,4.2,l); c/=1.+l*.06; } return c; } void main(){ vec3 c=s(0.,0.)*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.))*.0625+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125; gl_FragColor=vec4(max(c,0.),1.); }`),this.up=lx({tC:n(),tB:n(),uR:r(),uM:{value:.6}},`uniform sampler2D tC,tB; uniform vec2 uR; uniform float uM; vec3 s(float x,float y){ return texture2D(tC,vUv+vec2(x,y)*uR).rgb; } void main(){ vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,1.)+s(0.,-1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.); gl_FragColor=vec4(texture2D(tB,vUv).rgb+c/16.*uM,1.); }`),this.fin=lx({tC:n(),tB:n(),tA:n(),tG:n(),tF:n(),uDof:{value:0},uSun:{value:new V},uSunC:{value:new G},uAs:{value:1.78},uR:r(),uE:{value:1},uT:{value:new V(1,1,1)},uCS:r(),uBl:{value:.05},uRy:{value:.4},uAo:{value:.8},uTime:{value:0},uHit:{value:0},uSh:{value:.25},uFade:{value:0},uHeat:{value:0},uLow:{value:0},uCb:{value:0}},`uniform sampler2D tC,tB,tA,tG,tF; uniform float uDof,uAs; uniform vec3 uSun,uSunC; uniform vec2 uR,uCS; uniform vec3 uT; uniform float uE,uBl,uRy,uAo,uTime,uHit,uSh,uFade,uHeat,uLow,uCb;
      vec3 agx(vec3 v){ const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=clamp(log2(max(m*v,1e-10)),-12.47393,4.026069); v=(v+12.47393)/16.5; vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.16*uCS.x)); l=dot(v,vec3(.2126,.7152,.0722)); v=l+1.32*uCS.y*(v-l); const mat3 i=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return i*v; }
      float hs(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      void main(){ vec2 u=vUv; if(uHeat>0.){ float k=uHeat*smoothstep(.62,.0,u.y); u+=vec2(sin(u.y*90.+uTime*5.)+sin(u.y*47.-uTime*3.3+u.x*20.),0.)*.00055*k; } vec2 cc=u-.5; vec3 c; float ca=uHit*.0025; c=texture2D(tC,u).rgb; if(ca>1e-4){ c.r=texture2D(tC,u+cc*ca).r; c.b=texture2D(tC,u-cc*ca).b; }
        if(uSh>0.){ vec3 n=texture2D(tC,u+vec2(0.,uR.y)).rgb,s=texture2D(tC,u-vec2(0.,uR.y)).rgb,e=texture2D(tC,u+vec2(uR.x,0.)).rgb,w=texture2D(tC,u-vec2(uR.x,0.)).rgb; vec3 mn=min(c,min(min(n,s),min(e,w))),mx=max(c,max(max(n,s),max(e,w))); c=clamp(c+(c*4.-n-s-e-w)*uSh*.5,mn,mx); }
        float fk=0.; if(uDof>0.){ vec4 f=texture2D(tF,u); fk=smoothstep(.02,.34,f.a); c=mix(c,f.rgb,fk); } float ao=mix(1.,texture2D(tA,u).r,uAo*(1.-fk)); c*=mix(vec3(1.),vec3(ao,ao*.98+.02,ao*.95+.05),1.); float nearK=uDof>0.?mix(.22,1.,fk):.55; c+=texture2D(tG,u).rgb*uRy*nearK; c+=texture2D(tB,u).rgb*uBl; if(uSun.z>0.){ vec2 a=vec2(uAs,1.); vec2 sd=(u-uSun.xy)*a; float r=length(sd); c+=uSunC*uSun.z*(.012*exp(-r*3.2)+.05*exp(-r*11.))*nearK; vec2 g=(u-.5)*a,h=(uSun.xy-.5)*a; for(int i=0;i<4;i++){ float k=float(i); float q=length(g+h*(.35+k*.42)); float R=.035+.03*k; c+=uSunC*uSun.z*mix(vec3(.6,.9,.5),vec3(1.,.55,.8),k/3.)*.0035*smoothstep(R,R*.86,q)*(.4+.6*smoothstep(R*.5,R,q)); } } c*=uE*uT; float vg=smoothstep(1.15,.30,length(cc*vec2(1.05,1.0))); c*=mix(.62,1.,vg); c+=vec3(.9,.16,.06)*uHit*.35*(1.-vg); c=agx(c); if(uLow>0.){ float l=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(l),uLow); }
        c+=(hs(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.022; c*=1.-uFade; gl_FragColor=vec4(clamp(c,0.,1.),1.); }`),this.edge=lx({tC:n(),uR:r()},`uniform sampler2D tC; uniform vec2 uR; float L(vec3 c){ return dot(c,vec3(.299,.587,.114)); } void main(){ vec3 m=texture2D(tC,vUv).rgb; float nw=L(texture2D(tC,vUv+vec2(-1.,-1.)*uR).rgb),ne=L(texture2D(tC,vUv+vec2(1.,-1.)*uR).rgb),sw=L(texture2D(tC,vUv+vec2(-1.,1.)*uR).rgb),se=L(texture2D(tC,vUv+vec2(1.,1.)*uR).rgb),l=L(m); float mn=min(l,min(min(nw,ne),min(sw,se))),mx=max(l,max(max(nw,ne),max(sw,se))); if(mx-mn<max(.035,mx*.10)){ gl_FragColor=vec4(m,1.); return; } vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se)); float r=max((nw+ne+sw+se)*.03125,.0078125); float k=1./(min(abs(d.x),abs(d.y))+r); d=clamp(d*k,-8.,8.)*uR; vec3 a=.5*(texture2D(tC,vUv+d*(1./3.-.5)).rgb+texture2D(tC,vUv+d*(2./3.-.5)).rgb); vec3 b=a*.5+.25*(texture2D(tC,vUv-d*.5).rgb+texture2D(tC,vUv+d*.5).rgb); float lb=L(b); gl_FragColor=vec4(lb<mn||lb>mx?a:b,1.); }`);let i=new np(new Uint8Array([255,255,255,255]),1,1);i.needsUpdate=!0;let a=new np(new Uint8Array([0,0,0,255]),1,1);a.needsUpdate=!0,this.white=i,this.black=a,this.rt={},this.sunS=new V}size(e,t){if(e=Math.max(16,e|0),t=Math.max(16,t|0),this.w===e&&this.h===t&&this.ms===this.opt.msaa)return;this.w=e,this.h=t,this.ms=this.opt.msaa;for(let e in this.rt)this.rt[e].dispose();let n=ge,r={type:n,depthBuffer:!1,minFilter:oe,magFilter:oe},i=new ao(e,t,{type:n,samples:this.opt.msaa,minFilter:oe,magFilter:oe});i.depthTexture=new om(e,t,me),this.rt={m:i,a:new ao(e>>1,t>>1,{...r,type:le}),a2:new ao(e>>1,t>>1,{...r,type:le}),r:new ao(e>>2,t>>2,r),r2:new ao(e>>2,t>>2,r),f1:new ao(e>>1,t>>1,r),f2:new ao(e>>1,t>>1,r),l:new ao(e,t,{...r,type:le})};for(let n=0;n<6;n++){let i=Math.max(2,e>>n+1),a=Math.max(2,t>>n+1);this.rt[`d`+n]=new ao(i,a,r),n<5&&(this.rt[`u`+n]=new ao(i,a,r))}}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}render(e,t,n){let r=this.R,i=this.rt,a=r.autoClear;r.setRenderTarget(i.m),r.autoClear=!0,r.render(e,t);let o=i.m.texture,s=i.m.depthTexture,c=this.fin.uniforms,l=Math.tan(t.fov*Math.PI/360);if(this.opt.ao){let e=this.ao.uniforms;e.tD.value=s,e.uP.value.set(l*t.aspect,l,0,0),e.uR.value.set(2/this.w,2/this.h),e.uNF.value.set(t.near,t.far),this.pass(this.ao,i.a),this.blur.uniforms.tA.value=i.a.texture,this.blur.uniforms.uR.value.set(2/this.w,2/this.h),this.pass(this.blur,i.a2),c.tA.value=i.a2.texture}else c.tA.value=this.white;let u=this.sunS.copy(n.sun).multiplyScalar(500).add(t.position).project(t);if(n.sunFront,this.opt.rays&&n.rays>0){let e=this.mask.uniforms;e.tC.value=o,e.tD.value=s,e.uS.value.set(n.rx??u.x*.5+.5,n.ry??u.y*.5+.5,0,0),e.uA.value=t.aspect,this.pass(this.mask,i.r);let r=this.ray.uniforms;r.uS.value.copy(e.uS.value),r.tC.value=i.r.texture,r.uL.value=.75,this.pass(this.ray,i.r2),r.tC.value=i.r2.texture,r.uL.value=.12,this.pass(this.ray,i.r),c.tG.value=i.r.texture,c.uRy.value=n.rays}else c.tG.value=this.black;if((this.opt.dof||n.close&&this.opt.portrait)&&n.focus){let e=this.pre.uniforms;e.tC.value=o,e.tD.value=s,e.uNF.value.set(t.near,t.far),e.uFo.value.set(n.focus,n.fall),e.uPx.value.set(1/this.w,1/this.h),this.pass(this.pre,i.f1);let r=this.bok.uniforms,a=this.h/1080*(n.blur||1);r.uR.value.set(1/this.w,1/this.h),r.tC.value=i.f1.texture,r.uK.value=17*a,this.pass(this.bok,i.f2),r.tC.value=i.f2.texture,r.uK.value=7*a,this.pass(this.bok,i.f1),c.tF.value=i.f1.texture,c.uDof.value=1}else c.uDof.value=0,c.tF.value=this.black;if(this.opt.bloom){let e=o;for(let t=0;t<6;t++){let n=this.down.uniforms;n.tC.value=e,n.uF.value=+!t,n.uR.value.set(1/Math.max(2,this.w>>t),1/Math.max(2,this.h>>t)),this.pass(this.down,i[`d`+t]),e=i[`d`+t].texture}for(let t=4;t>=0;t--){let n=this.up.uniforms;n.tC.value=e,n.tB.value=i[`d`+t].texture,n.uR.value.set(1/Math.max(2,this.w>>t+2),1/Math.max(2,this.h>>t+2)),n.uM.value=.85,this.pass(this.up,i[`u`+t]),e=i[`u`+t].texture}c.tB.value=e,c.uBl.value=.075*(n.bloom??1)}else c.tB.value=this.black;{let e=u.z<1&&u.z>-1&&n.flare?n.flare*Math.max(0,1-Math.max(0,Math.max(Math.abs(u.x),Math.abs(u.y))-1)*2.5):0;c.uSun.value.set(u.x*.5+.5,u.y*.5+.5,e),n.sunC&&c.uSunC.value.setRGB(...n.sunC),c.uAs.value=t.aspect}c.tC.value=o,c.uR.value.set(1/this.w,1/this.h),c.uE.value=n.e,c.uT.value.set(...n.t),c.uCS.value.set(n.c,n.s),c.uTime.value=n.time%100,c.uHit.value=n.hit||0,c.uSh.value=this.opt.sharp,c.uFade.value=n.fade||0,c.uHeat.value=n.heat||0,c.uLow.value=n.low||0,c.uAo.value=.85,this.opt.edge===!1?this.pass(this.fin,null):(this.pass(this.fin,i.l),this.edge.uniforms.tC.value=i.l.texture,this.edge.uniforms.uR.value.set(1/this.w,1/this.h),this.pass(this.edge,null)),r.autoClear=a}},dx=()=>{let e=new p_;return e.setAttribute(`position`,new au(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e},fx=class{constructor(e,t,n,r){this.n=t,this.g=dx(),this.a=new op(new Float32Array(t*4),4),this.b=new op(new Float32Array(t*4),4),this.c=new op(new Float32Array(t*4),4);for(let e of[`a`,`b`,`c`])this[e].setUsage(si),this.g.setAttribute(`i`+e.toUpperCase(),this[e]);this.m=new sf(this.g,n),this.m.frustumCulled=!1,this.m.renderOrder=r,e.add(this.m),this.k=0}begin(){this.k=0}put(e,t,n,r,i,a,o,s,c,l,u,d){if(this.k>=this.n)return;let f=this.k++*4,p=this.a.array,m=this.b.array,h=this.c.array;p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=s,h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=d}end(){this.g.instanceCount=this.k,this.m.visible=this.k>0;for(let e of[`a`,`b`,`c`])this[e].clearUpdateRanges(),this[e].addUpdateRange(0,this.k*4),this[e].needsUpdate=!0}},px=`attribute vec4 iA,iB,iC; varying vec2 vU; varying vec4 vB,vC; varying vec3 vWP;`,mx=e=>new ah({transparent:!0,depthWrite:!0,depthTest:!e,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uTime:Y.time},vertexShader:px+` void main(){ float c=cos(iB.x),s=sin(iB.x); vec2 p=position.xy*vec2(iB.z,1.); vU=position.xy; vB=iB; vC=iC; vec4 v=viewMatrix*vec4(iA.xyz,1.); v.xy+=vec2(p.x*c-p.y*s,p.x*s+p.y*c)*iA.w; vWP=iA.xyz; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 vU; varying vec4 vB,vC; uniform float uTime; vec4 lay(float d,float w,vec3 c){ float a=smoothstep(w,-w,d); return vec4(c*a,a); }
  void main(){ vec2 p=vU; float k=floor(vB.y+.5); vec3 col=vC.rgb; vec4 o=vec4(0.); float e=fwidth(p.x)*1.2+.015; float d;
    if(k<4.){ if(k<1.){ d=abs(p.x)*.62+abs(p.y)*1.7-.60; d+=.12*max(p.x,0.); } else if(k<2.) d=length(p)-.62; else if(k<3.){ d=abs(length(p)-.50)-.17; } else { vec2 q=p; q.y+=.42*q.x*q.x-.1; d=max(abs(q.y)*2.6+abs(q.x)*.62-.58,-1.); }
      float gl=exp(-max(d,0.)*4.2)*(1.-smoothstep(.5,1.,length(p))); vec4 rim=lay(d-.20,e+.03,vec3(.004,.010,.03)); vec4 body=lay(d,e,col*(1.1+.2*sin(uTime*18.))); vec4 core=lay(d+(k<3.&&k>=2.?.09:.24),e+.05,vec3(3.4,3.8,4.2)); o=vec4(col*gl*.42,gl*.10); o=rim*.88+o*(1.-rim.a*.88); o=body+o*(1.-body.a); o=core+o*(1.-core.a); }
    else if(k<5.){ vec2 q=vec2(abs(p.x),p.y); d=abs(q.y+q.x*.8-.32)*.75-.16; d=max(d,q.x-.74); vec4 r=lay(d-.12,e,vec3(.02,.01,.01)); vec4 b=lay(d,e,col); o=b+r*.8*(1.-b.a); }
    else if(k<6.){ d=abs(length(p)-.82)-.05; float a=atan(p.y,p.x); d=max(d,-(abs(fract(a*1.2732+uTime*.4)-.5)-.18)*1.); vec4 b=lay(d,e,col); o=b; o+=lay(length(p)-.16,e,col)*.7; }
    else if(k<7.){ d=abs(p.y)-.055-.05*abs(p.x); float dash=step(.35,fract(p.x*vB.z*.9-uTime*3.*vB.w)); float f=smoothstep(1.,.75,abs(p.x)); o=vec4(col*.9,.9)*smoothstep(e,-e,d)*dash*f; float g=exp(-abs(p.y)*5.)*f*.35; o+=vec4(col*g,g*.3); }
    else if(k<8.){ float g=smoothstep(1.,.0,abs(p.x)); float f=.5+.5*sin(p.y*30.*vB.w-uTime*20.); float ed=smoothstep(.12,.0,abs(abs(p.x)-.86)); o=vec4(col*(g*.16+ed*.75*f),g*.05+ed*.3); }
    else if(k<9.){ float g=exp(-abs(p.x+.18*sin(p.y*9.+uTime*50.)+.10*sin(p.y*23.-uTime*90.))*13.); o=vec4(col*g*5.+vec3(1.,1.1,1.3)*pow(g,4.)*9.,g*.6); }
    else if(k<10.){ float a=(1.-length(p)); if(a<0.) discard; float q=length(p)-vB.w; float w=exp(-q*q*900.)+.16*exp(-max(-q,0.)*7.)*step(q,0.)*smoothstep(0.,1.,length(p)/max(vB.w,.01)); o=vec4(col*w*.55,w*.10)*smoothstep(0.,.15,a); }
    else if(k<11.){ float u=p.x*.5+.5; float w=.16+.84*u; float y=abs(p.y)/w; float s=smoothstep(1.,.5,y)*smoothstep(0.,.1,u)*(1.-smoothstep(.75,1.,u)); float st=.35+.65*smoothstep(.3,.8,sin(p.y*22./w+sin(u*9.-uTime*11.)*1.4)*.5+.5); st*=.5+.5*sin(u*16.-uTime*26.); o=vec4(col,.6)*s*st*.55; }
    else if(k<12.){ float u=p.x*.5+.5,w=.10+.9*u; float y=abs(p.y)/w; float n=sin(u*26.-uTime*34.+p.y*9.)*.18+sin(u*51.-uTime*61.-p.y*17.)*.1; float s=smoothstep(1.,.35,y+n)*smoothstep(0.,.03,u)*(1.-smoothstep(.72,1.,u+n*.3)); vec3 h=mix(vec3(5.,1.1,.12),vec3(9.,6.,2.6),pow(max(0.,1.-y*1.3-u*.35),1.2)); o=vec4(h*s*1.2,s*.55); }
    else { float r=length(p); d=r-.9; o=lay(d,e,col)*.5; } o*=vC.a; if(o.a<.05&&o.r+o.g+o.b<.10) discard; gl_FragColor=o; }`}),hx={dart:0,hail:1,ring:2,blade:3},gx={chev:4,hit:5,line:6,column:7,bolt:8,wave:9,gust:10,fire:11,dot:12},_x=class{constructor(e){this.S=e,this.sm=function(){let e=new ah({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{tS:{value:a8.smoke},uEnv:{value:new G(.5,.55,.6)}},vertexShader:px+` void main(){ float c=cos(iB.x),s=sin(iB.x); vec2 p=position.xy; vU=(vec2(p.x*c+p.y*s,-p.x*s+p.y*c)*.5+.5); vU=clamp(vU,.02,.98); float f=floor(iB.y); vU=(vU+vec2(mod(f,4.),3.-floor(f/4.)))/4.; vB=iB; vC=iC; vec4 v=viewMatrix*vec4(iA.xyz,1.); v.xy+=p*iA.w*1.42*vec2(1.,iB.w); vWP=iA.xyz; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 vU; varying vec4 vB,vC; varying vec3 vWP; uniform sampler2D tS; uniform vec3 uEnv; ${u8}${d8} void main(){ vec4 t=texture2D(tS,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 L=uSunC*(.5*t.r*clamp(.45+uSunDir.y,0.,1.)+.35*(uSunDir.x<0.?t.b:1.-t.b*.7))*.34+uEnv*(.45+.55*t.r); vec3 lv=uLavaC*t.g*.42/(1.+max(vWP.y-uLavaY,0.)*.22); vec3 c=vC.rgb*(L+lv); c+=vB.z*vec3(3.2,.95,.18)*t.g*t.g; c+=uFlash*vec3(.5,.6,.8)*t.r; c=airMix(c,vWP); gl_FragColor=vec4(c*a,a); }`});return f8(e),e}(),this.smoke=new fx(e,900,this.sm,5),this.spark=new fx(e,1400,new ah({transparent:!0,depthWrite:!0,toneMapped:!1,blending:2,vertexShader:px+` void main(){ vU=position.xy; vB=iB; vC=iC; vec4 v=viewMatrix*vec4(iA.xyz,1.); vec3 w=(viewMatrix*vec4(iB.xyz,0.)).xyz; float l=length(w.xy); vec2 d=l>.001?w.xy/l:vec2(1.,0.); vec2 n=vec2(-d.y,d.x); v.xy+=(d*position.x*(iA.w+l*.5)+n*position.y*iA.w); vWP=iA.xyz; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 vU; varying vec4 vC; void main(){ float d=max(0.,1.-length(vU)); if(d*vC.a<.10) discard; gl_FragColor=vec4(vC.rgb*(d*d*.5+pow(d,5.)*3.4)*vC.a,1.); }`}),6),this.shots=new fx(e,760,mx(!1),7),this.over=new fx(e,160,mx(!0),9),this.P=Array.from({length:820},()=>({t:1,L:0})),this.pi=0,this.K=Array.from({length:1200},()=>({t:1,L:0})),this.ki=0,this.dens=1;let t=new nd,n=[],r=[],i=[];for(let e=0;e<=9;e++){let t=e/9,i=.17*Math.max(0,Math.sin(Math.PI*Math.min(1,t*.9+.08)**.8))**.7*(t===1?0:1),a=t-.5,o=-t*t*.16;for(let e=0;e<5;e++){let t=(e/4-.5)*2;n.push(a-Math.abs(t)*.05,i*t,o+.022*(1-t*t)-Math.abs(t)*i*.18),r.push(.1,t*.45,.9)}}for(let e=0;e<9;e++)for(let t=0;t<4;t++){let n=e*5+t;i.push(n,n+5,n+1,n+1,n+5,n+5+1)}t.setAttribute(`position`,new cu(n,3)),t.setAttribute(`normal`,new cu(r,3)),t.setIndex(i);let a=n.length/3,o=new Uint8Array(a*4).fill(255),s=new Uint8Array(a*4);for(let e=0;e<a;e++)s[e*4]=200,s[e*4+1]=230;t.setAttribute(`aCol`,new au(o,4,!0)),t.setAttribute(`aMat`,new au(s,4,!0)),this.NF=220,this.fm=m8({});let c=this.fm.onBeforeCompile;this.fm.onBeforeCompile=e=>{c(e),e.vertexShader=e.vertexShader.replace(`vCol=aCol;`,`vCol=vec4(instanceColor,1.);`)},this.fm.customProgramCacheKey=()=>`toyfeather`,this.fe=new mp(t,this.fm,this.NF),this.fe.instanceColor=new op(new Float32Array(this.NF*3).fill(1),3),this.fe.frustumCulled=!1,this.fe.castShadow=!1,e.add(this.fe),this.F=Array.from({length:this.NF},()=>({t:1,L:0,c:new G})),this.fi=0,this.o=new _s}rocks(e){this.rk?.removeFromParent(),this.rkm?.dispose(),this.rkm=h8({...e.rock,inst:1,scale:.5,crack:0}),this.rk=this.rk||new mp(function(e){let t=new pm(1,5),n=t.attributes.position,r=new V,i=[];for(let t=0;t<11;t++){let n=1-2*(t+.5)/11,r=t*2.4+e,a=Math.sqrt(1-n*n);i.push([new V(Math.cos(r)*a,n,Math.sin(r)*a),.7+.24*rx(t,e)])}let a=(t,n,r)=>{let i=(t,n,r)=>{let i=Math.floor(t),a=Math.floor(n),o=Math.floor(r),s=t-i,c=n-a,l=r-o,u=(t,n,r)=>rx(t*57+r*113+e,n*31+r),d=(e,t,n)=>e+(t-e)*n*n*(3-2*n);return d(d(d(u(i,a,o),u(i+1,a,o),s),d(u(i,a+1,o),u(i+1,a+1,o),s),c),d(d(u(i,a,o+1),u(i+1,a,o+1),s),d(u(i,a+1,o+1),u(i+1,a+1,o+1),s),c),l)};return i(t*2.3+9,n*2.3+9,r*2.3+9)*.6+i(t*5.7+9,n*5.7+9,r*5.7+9)*.28+i(t*13+20,n*13+20,r*13+20)*.12},o=new Float32Array(n.count*4);for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t).normalize();let s=1.06,c=9;for(let[e,t]of i){let n=r.dot(e);if(n>.05){let e=t/n;e<s?(c=s-e,s=e):c=Math.min(c,e-s)}}let l=a(r.x,r.y,r.z);s*=.9+.2*l,r.multiplyScalar(s),n.setXYZ(t,r.x,r.y,r.z),o[t*4]=rx(e,7),o[t*4+1]=Math.max(0,1-c*14)*.9,o[t*4+3]=.55+.6*l}t.deleteAttribute(`uv`),t.deleteAttribute(`normal`);let s=new Map,c=[],l=[];for(let e=0;e<n.count;e++){let t=[n.getX(e),n.getY(e),n.getZ(e)].map(e=>Math.round(e*1e4)).join();s.has(t)||(s.set(t,l.length),l.push(e)),c.push(s.get(t))}let u=new nd,d=new Float32Array(l.length*3),f=new Float32Array(l.length*4);return l.forEach((e,t)=>{for(let r=0;r<3;r++)d[t*3+r]=n.array[e*3+r];for(let n=0;n<4;n++)f[t*4+n]=o[e*4+n]}),u.setAttribute(`position`,new au(d,3)),u.setAttribute(`aRk`,new au(f,4)),u.setIndex(c),u.computeVertexNormals(),u}(3),this.rkm,130),this.rk.material=this.rkm,this.rk.frustumCulled=!1,this.rk.castShadow=!0,this.S.add(this.rk),this.D=this.D||Array.from({length:100},()=>({t:1,L:0})),this.di=0}puff(e,t,n,r={}){let i=this.P[this.pi=(this.pi+1)%this.P.length],a=Math.random;Object.assign(i,{x:e,y:t,z:n,vx:(r.vx||0)+(a()-.5)*(r.j??1),vy:(r.vy||0)+(a()-.5)*(r.j??1),vz:(a()-.5)*(r.j??1)*.6,s0:r.s0??.4,s1:r.s1??1.8,L:(r.L??1.4)*(.75+a()*.5),t:0,a:r.a??.5,r:a()*_,vr:(a()-.5)*.7,f:a()*16|0,h:r.h||0,c:r.c||[.8,.8,.82],up:r.up??.2,dr:r.dr??1.6})}sp(e,t,n,r,i,a={}){let o=this.K[this.ki=(this.ki+1)%this.K.length];Object.assign(o,{x:e,y:t,z:n,vx:r,vy:i,vz:(Math.random()-.5)*(a.vz??2),L:(a.L??.6)*(.6+Math.random()*.8),t:0,s:a.s??.05,g:a.g??6,c:a.c||[6,2.2,.5],d:a.d??.8})}burst(e,t,n,r,i={}){for(let a=0;a<n*this.dens;a++){let n=Math.random()*_,a=r*(.3+Math.random()*.9);this.sp(e,t,i.z||0,Math.cos(n)*a+(i.vx||0),Math.sin(n)*a+(i.vy||0),i)}}feathers(e,t,n,r,i={}){for(let a=0;a<n;a++){let n=this.F[this.fi=(this.fi+1)%this.NF],a=Math.random;Object.assign(n,{x:e,y:t,z:(a()-.5)*.8,vx:(a()-.5)*7+(i.vx||0),vy:a()*5+(i.vy||0),vz:(a()-.5)*4,t:0,L:1.6+a()*1.6,rx:a()*6,ry:a()*6,rz:a()*6,wx:(a()-.5)*8,wy:(a()-.5)*8,wz:(a()-.5)*8,s:(i.s||.5)*(.6+a()*.7)}),n.c.set(Array.isArray(r)?r[a()*r.length|0]:r)}}chunks(e,t,n,r={}){for(let i=0;i<n;i++){let n=this.D[this.di=(this.di+1)%this.D.length],i=Math.random;Object.assign(n,{x:e+(i()-.5)*(r.w||1),y:t+(i()-.5)*(r.h||.6),z:(i()-.5)*3+(r.z||0),vx:(i()-.5)*9,vy:i()*7,vz:(i()-.3)*5,t:0,L:2.6,s:(r.s||.28)*(.4+i()),rx:i()*6,ry:i()*6,w:(i()-.5)*9})}}begin(){for(let e of[`smoke`,`spark`,`shots`,`over`])this[e].begin()}update(e,t){let n=this.smoke;for(let r of this.P){if(r.t>=r.L)continue;r.t+=e;let i=r.t/r.L;if(i>=1){r.t=r.L;continue}let a=Math.exp(-r.dr*e);r.vx=r.vx*a+t*(1-a),r.vy=r.vy*a+r.up*(1-a),r.vz*=a,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.vr*e;let o=r.s0+(r.s1-r.s0)*(1-(1-i)**2.2);n.put(r.x,r.y,r.z,o,r.r,r.f,r.h*(1-i)**2,1,r.c[0],r.c[1],r.c[2],r.a*Math.min(1,i*9)*(1-i)**1.3)}for(let t of this.K){if(t.t>=t.L)continue;t.t+=e;let n=t.t/t.L;if(n>=1){t.t=t.L;continue}t.vy-=t.g*e;let r=Math.exp(-t.d*e);t.vx*=r,t.vy*=r,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let i=(1-n)**1.2;this.spark.put(t.x,t.y,t.z,t.s*(.5+.5*i),t.vx*.06,t.vy*.06,t.vz*.06,0,t.c[0],t.c[1],t.c[2],i)}let r=this.o;for(let n=0;n<this.NF;n++){let i=this.F[n];if(i.t<i.L){i.t+=e;let a=Math.exp(-2.6*e);i.vx=i.vx*a+(t+Math.sin(i.t*3+n)*1.4)*(1-a),i.vy=i.vy*a-1.3*(1-a),i.vz*=a,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let o=.25+.75*Math.exp(-i.t*1.5);i.rx+=i.wx*o*e,i.ry+=i.wy*o*e,i.rz+=i.wz*o*e,r.position.set(i.x,i.y,i.z),r.rotation.set(i.rx,i.ry,i.rz),r.scale.setScalar(i.s*Math.min(1,(i.L-i.t)*3)),this.fe.instanceColor.setXYZ(n,i.c.r,i.c.g,i.c.b)}else r.scale.setScalar(0);r.updateMatrix(),this.fe.setMatrixAt(n,r.matrix)}this.fe.instanceMatrix.needsUpdate=!0,this.fe.instanceColor.needsUpdate=!0}stones(e,t,n){if(!this.rk)return;let r=this.o,i=0;for(let t of e){if(i>=30)break;r.position.set(n(t.x),t.y,0),r.rotation.set(t.a,t.a*.7,0),r.scale.setScalar(t.r*1.15),r.updateMatrix(),this.rk.setMatrixAt(i++,r.matrix)}for(let e of this.D)e.t>=e.L||(e.t+=t,e.vy-=13*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.rx+=e.w*t,e.ry+=e.w*.7*t,e.y<Y.lavaY.value-.5&&(e.t=e.L),r.position.set(e.x,e.y,e.z),r.rotation.set(e.rx,e.ry,0),r.scale.setScalar(e.s),r.updateMatrix(),this.rk.setMatrixAt(i++,r.matrix));this.rk.count=i,this.rk.visible=i>0,this.rk.instanceMatrix.needsUpdate=!0}end(){for(let e of[`smoke`,`spark`,`shots`,`over`])this[e].end()}clear(){for(let e of[...this.P,...this.K,...this.F,...this.D||[]])e.t=e.L}},e5={perch:{sky:`perch`,skyK:1,skyT:[1,1,1],rotY:1.2,sun:[-19,8.5],sunC:[5.2,3.9,2.6],env:.8,fog:[.36,.45,.58],fogS:[1.35,.98,.62],fogD:[.0021,.1,0,44],lava:[3.4,.95,.2],crust:.86,rock:{tex:`basalt`,top:`rockmoss`,tone:0xd6dbe2,topc:0x9dbb52,topk:.72,bright:1.45,wet:.12},grade:{c:1.34,s:1.2,t:[1,1,1.02],e:.92},grass:[7311157,0xa7b85a,26],amb:`mist`,vol:`far`,birds:1,flowers:1.5,props:[`lantern`,`banner`,`nest`,`crates`],cone:1},steam:{sky:`steam`,skyK:1,skyT:[1,1,1],rotY:2.6,sun:[20,7.5],sunC:[5.6,3.5,1.9],env:.95,fog:[.34,.27,.36],fogS:[1.7,.9,.46],fogD:[.0026,.09,0,42],lava:[3.8,1.05,.2],crust:.8,rock:{tex:`basalt`,top:`sulphur`,tone:0xc6c4d4,topc:0xaab0c4,topk:.4,bright:1.7,wet:.5,guano:.15},grade:{c:1.28,s:1.12,t:[.97,.99,1.05],e:.98},grass:[9075258,0xd0b060,9],amb:`steam`,props:[`lantern`,`crates`,`banner`],cone:1},arch:{sky:`arch`,skyK:1,skyT:[1,1,1],rotY:.6,sun:[-8,15],sunC:[2.4,2.6,3.1],env:1.35,fog:[.28,.33,.45],fogS:[.5,.54,.66],fogD:[.0036,.07,0,38],lava:[3.6,.95,.17],crust:.82,rock:{tex:`rockgrey`,top:`rockmoss`,tone:0xb4bace,topc:8824942,topk:.6,bright:2.1,wet:.8,guano:.3},grade:{c:1.28,s:1.16,t:[.98,.99,1.03],e:1.12},grass:[5203536,8362616,14],amb:`rain`,props:[`lantern`,`crates`],arch:1},sea:{sky:`sea`,skyK:1.25,skyT:[1,1,1],rotY:3.4,sun:[10,10],sunC:[5.6,4,2.4],env:.75,fog:[.4,.36,.39],fogS:[1.7,1.15,.74],fogD:[.003,.08,0,38],lava:[3.9,1.1,.2],crust:.7,rock:{tex:`basalt`,top:`ashg`,tone:0xb2b8c8,topc:0x9a9a9e,topk:.62,bright:1.6,wet:.2,guano:.1},grade:{c:1.3,s:1.1,t:[.98,.99,1.03],e:.92},grass:null,amb:`ash`,props:[`lantern`,`crates`],cone:1.5},crown:{sky:`night`,skyK:.75,skyT:[1,1,1],rotY:.2,sun:[-17,8.2],sunC:[1.35,1.8,2.8],env:1.6,fog:[.022,.038,.08],fogS:[.13,.19,.34],fogD:[.0044,.06,0,38],lava:[5,1.35,.24],crust:.8,rock:{tex:`basalt`,top:`rockmoss`,tone:0xaebcd6,topc:5929578,topk:.45,bright:1.7,wet:.7},grade:{c:1.2,s:1.18,t:[.96,.99,1.06],e:1.28},grass:[4481102,8364170,14],amb:`storm`,props:[`lantern`,`banner`],moon:1,stars:.6}},t5=(e,t)=>e.map((e,n)=>e*(t[n]??t)),X={ice:[.5,2.2,4.2],hail:[1,1.9,4.4],blade:[2,1.4,4.4],ember:[4.5,1.7,.35],coral:[4.4,.75,.5],gold:[4,2.6,.7]},n5=class{constructor(e,t){this.set=t;let n=this.R=new i8({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!t.keep});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1,this.S=new cc,this.cam=new s_(35,16/9,.5,900),this.post=new ux(n),this.scale=1,this.cx=0,this.cy=8,this.cd=26,this.shake=0,this.hit=0,this.t=0,this.act=new Map,this.pool={},this.sol=[],this.dist=[],this.marks=[],this.away=[],this.sun=new f_(0xffffff,3),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-24,right:24,top:18,bottom:-18,near:1,far:90}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.09,this.fill=new f_(0xffffff,.5),this.S.add(this.sun,this.sun.target,this.fill,this.fill.target),this.pl=[0,1,2].map(()=>{let e=new l_(0xff8040,0,18,1.6);return this.S.add(e),{l:e,t:0,T:1,k:0}})}async load(e){await(e=>Promise.all(c8.flatMap(t=>[l8(t+`_c`,!0).then(e),l8(t+`_n`,!1).then(e)])))(e),await l8(`smoke`,!1,!1),a8.smoke.flipY=!0,this.env=new sx(this.R,this.S),this.fx=new _x(this.S),this.toys={},await Promise.all(`fennel.corin.bee.seed.inkwell.maud.wisp.boulder.saffron.petrel.stoat.tern.ferret.gannet.polecat.skua.pelican.tuppence.howdah.lantern.banner.nest.crates.pie.pepper.horn.gull.drake`.split(`.`).map(t=>this.toy(t).then(e))),this.rest=Promise.all([`cormorant`,`marten`,`badger`,`shrike`,`weasel`,`puffin`,`mole`,`magpie`,`moth`,`albatross`,`wolverine`,`nightheron`,`hail`,`frigate`,`kettle`,`barge`,`barrel`,`pudding`,`rod`,`pippa`,`thrift`].map(e=>this.toy(e))),this.quality()}async toy(e){return e===`nightheron`&&(e=`inkwell`),this.toys[e]||(this.toys[e]=await function(e){return g8[e]||(g8[e]=fetch(`./toys/${e}.bin`).then(t=>{if(!t.ok)throw Error(`toy `+e);return t.arrayBuffer()}).then(t=>{let n=new DataView(t).getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,n))),i=r.v,a=8+n,o=new nd,s=(e,n,r)=>{let o=new au(new e(t,a,i*n),n,r);return a+=i*n*e.BYTES_PER_ELEMENT,o},c=s(Int16Array,4,!0),l=new Float32Array(i*3);for(let e=0;e<i;e++)for(let t=0;t<3;t++)l[e*3+t]=c.array[e*4+t]/32767*r.s;o.setAttribute(`position`,new au(l,3));let u=s(Int8Array,4,!0),d=new Int8Array(i*3);for(let e=0;e<i;e++)for(let t=0;t<3;t++)d[e*3+t]=u.array[e*4+t];return o.setAttribute(`normal`,new au(d,3,!0)),o.setAttribute(`aCol`,s(Uint8Array,4,!0)),o.setAttribute(`aMat`,s(Uint8Array,4,!0)),o.setAttribute(`skinIndex`,s(Uint8Array,4)),o.setAttribute(`skinWeight`,s(Uint8Array,4,!0)),o.setIndex(new au(r.u===2?new Uint16Array(t,a,r.i):new Uint32Array(t.slice(a,a+r.i*4)),1)),o.computeBoundingSphere(),o.boundingSphere.radius*=1.5,{name:e,g:o,bones:r.bones,meta:r.meta}}))}(e))}get_(e){return this.toys[e===`nightheron`?`inkwell`:e]}quality(){let e=this.set.quality||`high`,t=this.post.opt;t.msaa=e===`low`?0:e===`mid`?2:4,t.ao=e!==`low`,t.rays=e!==`low`,t.dof=e===`high`&&this.set.dof!==!1,t.portrait=e!==`low`&&this.set.dof!==!1,o8.oct=e===`low`?2:e===`mid`?3:4;let n=this.env.lava.material;n.defines={OCT:e===`low`?2:e===`mid`?3:4},n.needsUpdate=!0,this.L&&this.env.mist(e!==`low`,this.L.amb===`ash`?.8:1),this.sun.shadow.mapSize.setScalar(e===`low`?1024:e===`mid`?2048:3072),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.fx.dens=e===`low`?.5:1,this.auto=1,this.resize()}resize(){let e=innerWidth,t=innerHeight,n={p1080:1080,p1440:1440,p2160:2160}[this.set.res]||2160,r=Math.min(devicePixelRatio||1,n/t);this.R.setPixelRatio(r),this.R.setSize(e,t,!1),this.R.domElement.style.width=e+`px`,this.R.domElement.style.height=t+`px`;let i=r*this.auto;this.post.size(e*i,t*i),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}tune(e){if(this.set.keep)return;this.avg=this.avg?this.avg+(e-this.avg)*.05:16;let t=this.auto;this.avg>19?t-=.06:this.avg<17.2&&++this.calm>500&&(t+=.05,this.calm=0),t=f(t,.5,1),Math.abs(t-this.auto)>.01&&this.t-(this.lastT||0)>1&&(this.auto=t,this.lastT=this.t,this.avg=17.5,t<=.62&&(this.post.opt.dof?this.post.opt.dof=!1:this.post.opt.ao?this.post.opt.ao=!1:this.env.ms&&this.env.ms.forEach(e=>e.visible=!1)),this.resize())}async zone(e){await this.rest;let t=e.Z,n=this.L=function(e,t){let n=JSON.parse(JSON.stringify(e5[e])),r=t%4,i=()=>{let e=n.sun[0]*Math.PI/180,t=n.sun[1]*Math.PI/180,r=(t,n)=>[Math.sin(e*t)*Math.cos(n),Math.sin(n),-Math.cos(e*t)*Math.cos(n)];return n.skySun=r(1,t),n.sun=r(2.1,t+.38),n.side=Math.sign(e),n};return!t||!r||((r===1||r===3)&&(e===`crown`?(n.sky=`storm`,n.skyK=.8,n.skyT=[.9,.75,1.15],n.sun=[-30,12],n.moon=0,n.stars=0):(n.sky=`night`,n.skyK=.8,n.skyT=[1,1,1],n.sun=[-17,8.2],n.moon=1,n.stars=.9),n.sunC=[1.7,2.2,3.3],n.fog=[.05,.07,.12],n.fogS=[.16,.22,.34],n.lava=t5(n.lava,1.15),n.env=1.25,n.grade.e=1.3,n.grade.t=[.95,.99,1.08],n.birds=0),(r===2||r===3)&&(r===2&&(n.sky=`storm`,n.skyK=1,n.skyT=[1,1,1],n.sun=[-30,12],n.sunC=[1.6,1.8,2.3],n.fog=[.2,.235,.29],n.fogS=[.3,.33,.38],n.grade.e=1.22),n.fogD[0]*=1.35,n.rock.wet=.85,n.amb=e===`sea`?`ashstorm`:`storm`,n.wind=2.4,n.moon=0,n.stars=0)),i()}(t.id,e.lap),r=e.z*13+3;for(let e of this.sol)e.m.removeFromParent(),e.g.dispose();this.sol=[];for(let e of this.dress||[])e.removeFromParent(),e.dispose?.();this.dress=[];for(let[,e]of this.act)this.free(e);this.act.clear(),this.fx.clear(),this.bossOff(),Y.sunDir.value.set(...n.sun).normalize(),Y.sunC.value.setRGB(...n.sunC),this.sun.color.setRGB(...n.sunC),this.sun.intensity=1,this.fill.color.setRGB(...n.sunC.map((e,t)=>(e*.35+n.fog[t]*5.5)*.3)),this.env.mist(this.set.quality!==`low`,n.amb===`ash`?.8:1),Y.fogC.value.setRGB(...n.fog),Y.fogS.value.setRGB(...n.fogS),Y.fogD.value.set(...n.fogD),Y.lavaC.value.setRGB(...n.lava),this.fx.sm.uniforms.uEnv.value.setRGB(...n.fog),await this.env.setSky(n),this.env.bakeEnv(n),this.env.buildFar(t.id,n,r),this.rock?.dispose(),this.rock=h8(n.rock);let i=[];for(let t of e.solids){if(t.kind===`raft`){let e=new ix;e.field(-t.w/2,t.w/2,-2.4,1.7,.5,(e,n,r)=>Math.hypot(e/(t.w/2+.2),n/2.6)>1.04?null:[Math.abs(n)<.9?(r-.5)*.06:(r-.6)*.3,-.9-r*.5],t.i),this.put(e,t,0);continue}let n=new ix,a=t.w/2,o=t.h>=5&&t.y-t.h<2,s=t.y>e.H;if(n.field(-a-.1,a+.1,-4.4,1.5,.43,(e,n,r)=>{if(Math.abs(e)>a+.12)return null;let i=Math.abs(n)<.95?(r-.5)*.06:n>0?-.12-r*.55:(r-.32)*Math.min(1,-n-.9)*1.5;s&&(i=r*1.2+1);let c=o?-t.y-3:-t.h-(n>-1?r*.28:r*1.3+(-n-1)*.2);return[i,c]},t.i*5+r),this.put(n,t,0),!o&&!s){let e=new ix,n=Math.max(1.6,t.w*.36),i=v(t.i*9+r).range(-.2,.2)*t.w;e.field(-n-.6,n+.6,-9.5,-3.4,.62,(e,r,i)=>{let a=Math.hypot(e/n,(r+6.3)/3);return a>1.05+i*.15?null:[-.5-i*1.5+(1-a)*1.1,-t.y-3]},t.i*11+r);for(let t=0;t<e.p.length;t+=3)e.p[t]+=i;this.put(e,{...t,i:-1},1)}!s&&t.w>3&&i.push(t)}let a=v(r*3),o=(e,t)=>{let n=this.get_(e);if(!n||!t.length)return;let r=new mp(n.g,this.pm||=m8({}),t.length);r.frustumCulled=!1,r.castShadow=e!==`thrift`,r.receiveShadow=!0,r.userData.L=t,this.S.add(r),this.dress.push(r)},s={};for(let e of i){let t=1+(e.w>8)+(e.w>14);for(let r=0;r<t;r++){let i=n.props[a()*n.props.length|0];(s[i]||(s[i]=[])).push({x:e.x+e.w*(.18+.64*((r+a())/t)),y:e.y,z:-1.9-a()*.8,i:e.i,ry:a.range(-.5,.5),s:i===`nest`?.9:.95})}}t.rods&&(s.rod=t.rods.map(t=>{let n=e.topAt(t);return{x:t,y:n?n.y:0,z:-1.7,i:n?n.i:-1,ry:0,s:1}}).filter(e=>e.i>=0)),n.flowers&&(s.thrift=i.flatMap(e=>Array.from({length:Math.round(e.w*n.flowers)},()=>({x:e.x+.3+a()*(e.w-.6),y:e.y-.02,z:a()<.72?a.range(-3.6,-.95):a.range(.85,1.15),i:e.i,ry:a()*6,s:a.range(.55,1.05)}))));for(let e in s)o(e,s[e]);if(n.grass){let[e,t,r]=n.grass,o=[];for(let e of i)for(let t=0;t<e.w*r;t++){let t=a()<.75?a.range(-4,-.9):a.range(.8,1.2);o.push([e.x+.2+a()*(e.w-.4),e.y+(t>0?-.25:.05),t,e.i,a.range(.25,.75),a()*6])}let s=new mm(.075,1,1,3);s.translate(0,.5,0);let c=s.attributes.position;for(let e=0;e<c.count;e++)c.setX(e,c.getX(e)*(1-c.getY(e)*.85));let l=c.count,u=s.attributes.normal;for(let e=0;e<l;e++)u.setXYZ(e,0,.8,.6);let d=new sh({roughness:.8,side:2});d.onBeforeCompile=e=>{e.uniforms.uTime=Y.time,e.uniforms.uWind=Y.wind,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
 uniform float uTime,uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 float bn=position.y*position.y; vec3 wp=instanceMatrix[3].xyz; transformed.x+=bn*(.35+.35*sin(uTime*(2.+uWind)+wp.x*.7+wp.z))*.45*uWind; transformed.y-=bn*.12;`)};let f=new mp(s,d,o.length);f.frustumCulled=!1,f.receiveShadow=!0,f.userData.G=o;let p=new G(e),m=new G(t),h=new G;o.forEach((e,t)=>f.setColorAt(t,h.copy(p).lerp(m,a()).multiplyScalar(.7+a()*.5))),this.S.add(f),this.dress.push(f)}this.fx.rocks(n),Y.wind.value=n.wind||1,this.dk||(this.dk=new ex(this.get_(`drake`),{}),this.S.add(this.dk.root)),this.dk.root.visible=!1;let c=e.players[0];this.cx=c.x,this.cy=c.y+2,this.lastCam=null,this.seen=0,this.first=1,this.layAll(e)}put(e,t,n){let r=e.geo(),i=new sf(r,this.rock);i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,this.S.add(i),this.sol.push({m:i,g:r,s:t,i:t.i,back:n})}X(e){return this.cx+b(e,y(this.cx,this.W),this.W)}layAll(e){this.W=e.W;let t=this.fx.o,n=Math.min(e.W/2,this.cd*.32*Math.max(1,this.cam.aspect)+15);for(let r of this.dress){let i=r.userData.L||r.userData.G,a=!!r.userData.L,o=0;for(let s of i){let i=this.X(a?s.x:s[0]);Math.abs(i-this.cx)>n||!e.solids[a?s.i:s[3]].on||(a?(t.position.set(i,s.y,s.z),t.rotation.set(0,s.ry,0),t.scale.setScalar(s.s)):(t.position.set(i,s[1],s[2]),t.rotation.set(0,s[5],0),t.scale.set(1,s[4],1)),t.updateMatrix(),r.setMatrixAt(o++,t.matrix))}r.count=o,r.visible=o>0,r.instanceMatrix.needsUpdate=!0}this.laid=this.cx,this.lim=n}flyer(e,t){let n=e+`+`+t,r=(this.pool[n]||(this.pool[n]=[])).pop()||new nx(this.get_(e),t?this.get_(t):null);return r.key=n,this.S.add(r.root),r.root.visible=!0,r.ghost(0),r.hot(0),r.s.hitT=0,r}free(e){e.root.removeFromParent(),e.key&&(this.pool[e.key]||(this.pool[e.key]=[])).push(e)}ridero(e){let t=`r`+e,n=(this.pool[t]||(this.pool[t]=[])).pop();return n||((n={root:new ec,toy:new ex(this.get_(e),{}),seed:new ex(this.get_(`seed`),{})}).root.add(n.toy.root,n.seed.root),n.toy.root.position.y=-.7,n.seed.root.position.y=.45,n.seed.root.scale.setScalar(1.15),n.toy.b.lance&&n.toy.b.lance.scale.setScalar(.001)),n.key=t,this.S.add(n.root),n}bossOff(){for(let e in this.bo||{})this.free(this.bo[e]);this.bo={};for(let e in this.bt||{})this.bt[e].dispose();this.bt={}}bf(e,t,n,r){let i=this.bo[e];return i||(i=this.bo[e]=this.flyer(t,n)).root.scale.setScalar(r),i}btoy(e){let t=this.bt[e];return t||(t=this.bt[e]=new ex(this.get_(e),{}),this.S.add(t.root)),t}light(e,t,n,r,i,a){let o=this.pl.reduce((e,t)=>t.t/t.T>e.t/e.T?t:e);o.l.position.set(e,t,n),o.l.color.setRGB(...r),o.k=i,o.t=0,o.T=a}event(e,t){let n=this.fx,r=this.X(e.x),i=e.y,o=Math.random;switch(e.t){case`flap`:this.act.get(`p`+e.p)?.flap(e.k);for(let t=0;t<2;t++)n.puff(r,i-.6,0,{vy:-3*e.k,vx:(o()-.5)*2,s0:.2,s1:.9,a:.1*e.k,L:.5});e.on&&n.burst(r,i-.5,5,3,{vy:-2,s:.035,L:.35,c:X.gold});break;case`quill`:n.sp(r,i,0,0,0,{s:.16,L:.08,g:0,c:X.ember});break;case`qhit`:n.burst(r,i,e.foe?6:4,4,{s:.04,L:.3});break;case`ting`:n.burst(r,i,5,5,{s:.03,L:.25,c:[3,3,3.4]});break;case`clang`:n.burst(r,i,26,9,{s:.045,L:.45,c:[5,4,2.4]}),this.light(r,i,1.5,[1,.8,.5],60,.25),this.shake=Math.max(this.shake,.25),n.rg=[r,i],this.ring(r,i,[3,2.6,2],1.8);break;case`beat`:{let t=a[e.type]||S[e.type]||a.drifter,o={petrel:[4936799,8226964],tern:[0xf4f6f8,0xc8d1d9],gannet:[0xf4f2ea,2237738],cormorant:[2898490,5929584],skua:[8217936,0xa58a68],shrike:[0xc9ccd0,2369066],puffin:[2369324,0xf4f2ec],magpie:[1916012,0xeceae4],moth:[0xc06a34,0xffc860],albatross:[0xf1eee6,3883596],nightheron:[8885152,0xe6e6e2],pelican:[0xe9e2d2,0xb9b2a4]}[t.bird]||[0xffffff];n.feathers(r,i,e.big?40:e.type===`moth`?8:18,o,{s:.55*(e.sz||1)}),n.burst(r,i,24,8,{s:.05,L:.5});for(let e=0;e<4;e++)n.puff(r,i,0,{s0:.3,s1:1.5,a:.16,j:4,L:.6,c:[.9,.9,.9]});this.light(r,i,2,[1,.6,.3],80,.3),this.ring(r,i,X.gold,e.dive?3.4:2.4),this.shake=Math.max(this.shake,e.dive?.4:.22),t.rider&&e.id&&this.away.push({bird:t.bird,x:e.x,y:i-1,sz:e.sz||1,d:-e.dir||1,t:0});break}case`wound`:case`shield`:n.feathers(r,i,14,[0xffffff,0x9aa6b2]),n.burst(r,i,34,10,{s:.055,L:.5,c:e.t===`shield`?[3,3.4,4]:[6,3,.8]}),this.light(r,i,2,[1,.7,.4],120,.35),this.ring(r,i,X.gold,3.4),this.shake=Math.max(this.shake,.5);break;case`down`:this.hit=1,this.shake=.8,n.feathers(r,i,26,[0xb9c2ca,0xd8482a,0xf0ead8]),n.burst(r,i,30,8,{s:.05});break;case`guard`:n.feathers(r,i,12,[0xf6c65a,0xffffff]),this.ring(r,i,X.gold,3),this.shake=.4;break;case`catch`:n.burst(r,i+1,16,5,{s:.045,c:X.gold,g:2,L:.6}),this.ring(r,i+.8,X.gold,1.6);break;case`take`:case`secret`:n.burst(r,i,30,6,{s:.05,c:X.gold,g:1,L:.8}),this.ring(r,i,X.gold,2.4),this.light(r,i,1,[1,.8,.4],60,.5);break;case`pop`:n.burst(r,i,6,4,{s:.04,L:.3,c:[1,2.6,4.4],g:2});break;case`fire`:n.sp(r,i,0,0,0,{s:.6,L:.12,g:0,c:[1,2.4,4.4]});break;case`knock`:case`bump`:n.chunks(r,i,4,{s:.12});for(let e=0;e<3;e++)n.puff(r,i,0,{s0:.3,s1:1.1,a:.3,j:3,L:.6});this.shake=Math.max(this.shake,.15);break;case`land`:if(e.v>3)for(let e=0;e<4;e++)n.puff(r+(o()-.5),i+.1,.3,{vx:(o()-.5)*5,s0:.2,s1:1,a:.22,L:.6});break;case`thud`:for(let e=0;e<6;e++)n.puff(r,i+.2,.3,{vx:(o()-.5)*8,s0:.3,s1:1.4,a:.35,L:.7});this.shake=Math.max(this.shake,.2);break;case`splash`:case`drakeleap`:case`hotseat`:{let t=e.big||(e.t===`hotseat`?.6:1);n.burst(r,Y.lavaY.value+.2,26*Math.min(4,t+.3),6+t*1.5,{vy:5+t*1.5,s:.09,g:15,L:.9,c:[7,2.1,.35],vz:6});for(let e=0;e<3+t*3;e++)n.puff(r+(o()-.5)*t,Y.lavaY.value+.3,0,{vy:3,s0:.5,s1:2.6,a:.5,h:.8,L:1.3,j:3,c:[.35,.33,.33]});this.dist.push({x:e.x,r:1+t*.8,a:Math.min(1.6,.6+t*.5),t:0}),this.light(r,Y.lavaY.value+2,2,[1,.4,.1],90*Math.min(3,t),.7),t>2&&(this.shake=1);break}case`break`:t.solids[e.i],n.chunks(r,i-e.h/2,34,{w:e.w,h:e.h,s:.5});for(let t=0;t<16;t++)n.puff(r+(o()-.5)*e.w,i-o()*e.h,0,{s0:.8,s1:3.6,a:.6,j:4,L:1.8,c:[.6,.56,.52]});this.shake=1,this.layAll(t);break;case`rumble`:case`erupt`:this.shake=1.4,this.dist.push({x:e.x,r:5,a:1.8,t:-1});break;case`bolt`:this.fl=1,this.shake=Math.max(this.shake,.5),n.burst(r,i,40,10,{s:.05,c:[3,3.6,5]}),this.light(r,i+2,2,[.6,.8,1],300,.35);break;case`horn`:this.ring(r,i,X.gold,26,.9),this.shake=.6,this.light(r,i,3,[1,.8,.4],300,.8);break;case`linewarn`:this.marks.push({k:`line`,x:e.x,y:e.y,t:0,T:e.t,dy:e.dy,d:e.dir});break;case`fed`:this.ring(r,i,X.gold,6),n.burst(r,i,60,9,{s:.07,c:X.gold,g:2,L:1.1});break;case`bossdown`:n.burst(r,i,160,14,{s:.08,c:X.gold,g:4,L:1.4}),n.feathers(r,i,60,[0xffffff,0xf6c65a,0x9fd8e8]),this.shake=1.4,this.ring(r,i,X.gold,12,.8);break;case`phase`:this.shake=1;break;case`marshalfall`:n.feathers(r,i,40,[2764626,0xbfeaff])}}ring(e,t,n,r,i=.4){this.marks.push({k:`ring`,X:e,y:t,c:n,s:r,t:0,T:i})}draw(e,t,n=1,r={}){if(!this.L)return;if(this.po&&(this.po.root.visible=!!r.who),this.poNib&&(this.poNib.root.visible=!!r.who),r.who){this.portrait(e,r.who,r.mount),this.cx+=b(e.Z.nest,y(this.cx,e.W),e.W),this.W=e.W;let n=this.pose(e,Math.min(t,.05),r);n&&(r={...r,cam:n.cam,focus:n.cam.d+1.2,fall:16,blur:1.15,close:1})}let i=this.L,a=this.fx,o=Math.min(t,.05);this.t+=o,Y.time.value=this.t,this.W=e.W;let s=e.W,c=(1-n)*so*(e.fz>0?0:1),l=e=>this.X(e);this.away=this.away||[];let u=e.players.filter(e=>!e.out),d=u.length?u:[e.players[0]],p=0,m=0,h=0,_=y(this.cx,s);for(let e of d){let t=b(e.x,_,s);p+=t+(d.length>1?0:e.dir*2+f(e.vx*.12,-1.5,1.5)),m+=e.y}p/=d.length,m/=d.length,d.length>1&&(h=Math.max(Math.abs(b(d[0].x,d[1].x,s))*.62,Math.abs(d[0].y-d[1].y)));let v=e.boss,x=22.5+f(h*1.15-8,0,22);v&&v.weak&&(x+=v.id===`hail`&&v.drake?7:4,p+=f(b(v.x,_+p,s),-10,10)*.3,m+=f(v.y-m,-6,6)*.22);let S=f(1.6/this.cam.aspect,1,1.35);x*=S,r.cam&&(x=r.cam.d);let C=r.cam?0:this.first?1:1-Math.exp(-6.5*o);this.cx+=p*C,this.cd+=(x-this.cd)*(this.first?1:1-Math.exp(-2*o));let w=this.cd*Math.tan(.305),T=f(m+1.2,e.L*.6+w*.62,e.H-w*.72+2.5),E=d[0].vy<-12?9:4.2;this.cy+=(T-this.cy)*(this.first?1:1-Math.exp(-E*o)),this.first=0,this.shake=Math.max(0,this.shake-o*2.2);let D=this.shake*this.shake*(this.set.shake??1)*.35,O=this.cam;r.cam?(O.position.set(this.cx+r.cam.x,r.cam.y,r.cam.d),O.lookAt(this.cx+r.cam.lx,r.cam.ly,0)):(O.position.set(this.cx+Math.sin(this.t*43)*D,this.cy+2+Math.cos(this.t*37)*D,this.cd),O.lookAt(this.cx+Math.sin(this.t*43)*D,this.cy-.6,0)),O.updateMatrixWorld(),Y.camP.value.copy(O.position),Y.lavaY.value=e.L,this.env.update(O,this.cx),(Math.abs(this.cx-this.laid)>6||this.cd*.32*this.cam.aspect+8>this.lim&&this.lim<e.W/2-.1)&&this.layAll(e);for(let t of this.sol){let n=t.i>=0?e.solids[t.i]:t.s;if(t.m.visible=!(t.i>=0&&!e.solids[t.i].on),!t.m.visible)continue;let r=l(t.s.x+t.s.w/2);t.m.position.set(r,n.kind===`raft`?n.y:t.s.y0??t.s.y,0),t.m.visible=Math.abs(r-this.cx)<this.cd*.8+t.s.w/2+8}this.sun.position.set(this.cx,this.cy,0).addScaledVector(Y.sunDir.value,44),this.sun.target.position.set(this.cx,this.cy,0),this.sun.target.updateMatrixWorld(),this.fill.position.set(this.cx-i.side*14,this.cy+12,30),this.fill.target.position.set(this.cx,this.cy,0),this.fill.target.updateMatrixWorld(),a.begin();for(let t of e.players){let n=`p`+t.i,r=this.act.get(n);r||(r=this.flyer(t.m.id,t.i?`maud`:`corin`),this.act.set(n,r),t.i||(r.nib=new ex(this.get_(`bee`),{}),r.nib.root.scale.setScalar(1.25),this.S.add(r.nib.root),r.rider.u.uTint.value.set(0xffffff))),r.root.visible=!t.out&&!(t.dead&&t.rt<.3);let i=l(t.x-t.vx*c),s=t.y-t.vy*c;r.root.position.set(i,s,t.dead?1.5*(.85-t.rt):0);let u=0;if(!t.ground&&t.vy<-1){let n=e.topAt(t.x,t.y+.5);n&&t.y-n.y<3&&(u=1-(t.y-n.y)/3)}if(r.update({vx:t.vx,vy:t.vy,dir:t.dir,ground:!!t.ground,fold:t.fold,duck:t.duck,near:u,hit:0,roll:t.dead?t.rt*6:0},o),r.ghost(t.inv>0&&!t.dead?.32+.22*Math.sin(this.t*24):0),r.nib){let e=r.nib;e.root.visible=r.root.visible,r.rider.b.head.getWorldPosition(e.root.position),e.root.position.add(new V(-t.dir*.34,.62+Math.sin(this.t*3)*.05,.42)),e.root.rotation.y=g(e.root.rotation.y,t.dir>0?-.5:-2.6,10,o),e.r(`wR`,Math.sin(this.t*90)*.7),e.r(`wL`,-Math.sin(this.t*90)*.7)}if(t.fold&&!t.dead&&a.sp(i-t.dir*.4,s+1.6,(Math.random()-.5)*2,0,5,{s:.02,L:.25,g:0,c:[1.2,1.2,1.3]}),this.set.hit!==!1&&!t.dead&&!t.out&&a.over.put(i,s+(t.duck?.5:K.hitY),.9,.34,0,gx.hit,1,1,...X.gold,.35),t.tools.guard&&a.sp(i+Math.sin(this.t*5)*1.1,s+1.2+Math.cos(this.t*5)*1.1,.4,0,0,{s:.05,L:.3,g:0,c:X.gold}),t.pie){let e=this.btoy(`pie`);e.root.position.set(i,s+2.9+Math.sin(this.t*4)*.08,.3),e.root.rotation.y=this.t,e.root.visible=!0}else this.bt.pie&&!e.items.some(e=>e.kind===`pie`)&&(this.bt.pie.root.visible=!1)}let k=new Set,A=e.players[0],ee=e.lance(A);for(let t of e.foes){let n=`f`+t.id;k.add(n);let r=this.act.get(n);r||(r=this.flyer(t.T.bird,t.T.rider),r.root.scale.setScalar(t.sz),this.act.set(n,r)),t.flapT!==void 0&&t.flapT<(r.lf??0)&&r.flap(.9),r.lf=t.flapT,t.ent&&Math.random()<o*3&&r.flap(1);let i=l(t.x-t.vx*c),u=t.y-t.vy*c;r.root.visible=!0,r.root.position.set(i,u,t.z);let d=+!![`warn`,`set`,`aim`,`puff`].includes(t.st);if(r.update({vx:t.vx,vy:t.vy,dir:t.dir,ground:!!t.ground,fold:t.st===`plunge`||t.st===`warn`,aim:d,hit:t.hurtT>0?t.hurtT*.8:d*(.12+.12*Math.sin(this.t*30))},o),r.hot(t.angry?.25:0),t.z>-1&&this.set.marks!==!1&&!A.dead){let n=Math.hypot(b(t.x,A.x,s),t.y-A.y);if(n<9&&t.type!==`thief`&&t.type!==`moth`){let r=ee-(t.y+K.lanceY*t.sz),o=e.level,s=r>o&&!t.up?1:r<-o||t.up?-1:0,c=f((9-n)/4,0,1)*.9;s?a.over.put(i,u+2.55*t.sz+(s>0?0:Math.sin(this.t*14)*.06),.5,.26,s>0?Math.PI:0,gx.chev,1,1,...s>0?X.gold:X.coral,c):a.over.put(i,u+2.55*t.sz,.5,.5,0,gx.line,.5,0,3,3,3,c)}d&&(a.over.put(i,u+1.5*t.sz,.6,1.5*t.sz*(.7+.5*t.t),0,gx.wave,1,.7,...X.coral,.9),t.st===`warn`&&a.over.put(i,t.y-5,.5,1,Math.PI/2,gx.line,6,1,...X.coral,.7),t.st===`set`&&a.over.put(i+t.dir*6,u+1.5*t.sz,.5,1,t.dir>0?0:Math.PI,gx.line,6,1,...X.coral,.7)),t.shield&&a.over.put(i,u+1.9*t.sz,.6,1,0,gx.ring,1,1,0,0,0,0),t.up&&a.shots.put(i,u+3.4*t.sz,.4,1.5,0,gx.wave,1.4,.75,2.4,3,4,.8)}}for(let t of e.riders){let e=`r`+t.id;k.add(e);let n=this.act.get(e);n||(n=this.ridero(t.rider),this.act.set(e,n));let r=l(t.x);n.root.position.set(r,t.y+.35,t.st===`taken`?.4:.3),n.root.rotation.z=t.st===`fall`?Math.sin(t.t*1.7+t.ph)*.22:0,n.root.rotation.y=-.6+Math.sin(t.t*.8)*.5,n.seed.root.visible=t.st!==`sit`,n.toy.root.position.y=t.st===`sit`?-.12:-.7;let i=Math.sin(this.t*11);n.toy.r(`armR`,0,0,t.st===`sit`?.5:2.2+i*.2),n.toy.r(`armL`,0,0,t.st===`sit`&&t.wh?2.4:2.2-i*.2),n.toy.r(`legR`,0,0,i*.4),n.toy.r(`legL`,0,0,-i*.4),t.wh&&a.over.put(r,t.y+1.6,.6,.9,0,gx.wave,1,.6+.3*Math.sin(this.t*12),...X.coral,.8)}for(let[e,t]of this.act)e[0]!==`p`&&!k.has(e)&&(this.free(t),this.act.delete(e));for(let e of this.away)e.t+=o,e.f||(e.f=this.flyer(e.bird,null),e.f.root.scale.setScalar(e.sz)),e.x+=e.d*(5+e.t*6)*o,e.y+=(2+e.t*4)*o,e.t%.36<o&&e.f.flap(1.1),e.f.root.position.set(l(e.x),e.y,-e.t*e.t*3),e.f.update({vx:e.d*9,vy:5,dir:e.d},o),e.t>2.4&&(this.free(e.f),e.gone=1);this.away=this.away.filter(e=>!e.gone);for(let t of e.shots)if(t.on){let e=l(t.x-t.vx*c),n=t.y-t.vy*c,r=Math.atan2(t.vy,t.vx),i=hx[t.kind],o=t.kind===`ring`?X.hail:X[t.kind]||X.ice;a.shots.put(e,n,.3,t.kind===`dart`?.52:t.kind===`blade`?.62:t.r*1.75,t.kind===`blade`?this.t*14:r,i,t.kind===`dart`?1.5:1,1,...o,Math.min(1,t.t*12))}for(let t of e.quills)t.on&&a.spark.put(l(t.x),t.y,.2,.09+.04*t.str,t.vx*.035,t.vy*.035,0,0,...X.ember,1);let te={quill:`pepper`,pepper:`pepper`,horn:`horn`,pie:`pie`};for(let t of e.items){let e=l(t.x),n=t.y+Math.sin(this.t*2+t.ph)*.1,r=t.life-t.t<3?Math.sin(this.t*16)>0?1:.25:1,i={quill:X.ember,wing:[1.4,3,4],lance:[3,3,3.4],guard:X.gold,horn:X.gold,pepper:[4.4,.6,.3],feather:[3.4,3,2.6],pie:X.gold}[t.kind]||X.gold;if(te[t.kind]&&t.kind!==`quill`){let r=this.btoy(t.kind);r.root.visible=!0,r.root.position.set(e,n,.2),r.root.rotation.y=this.t*1.4,r.root.scale.setScalar(t.kind===`horn`?1:1.2)}else a.shots.put(e,n,.2,.5,t.kind===`lance`?.8:t.kind===`wing`?0:1.57,t.kind===`guard`?hx.ring:t.kind===`wing`?hx.blade:hx.dart,1.2,1,...i,r);a.over.put(e,n,.4,1,0,gx.wave,1,.8,...i,.55*r),Math.random()<o*9&&a.sp(e+Math.random()-.5,n-.5,0,0,1.4,{s:.03,g:-1,c:X.gold,L:.7})}for(let t of[`horn`,`pepper`])this.bt[t]&&!e.items.some(e=>e.kind===t)&&(this.bt[t].root.visible=!1);if(e.secret){let t=l(e.secret.x);Math.random()<o*5&&a.sp(t+(Math.random()-.5)*.6,e.secret.y+(Math.random()-.5)*.6,.3,0,.8,{s:.035,g:0,c:X.gold,L:.8})}for(let t of e.vents){let e=l(t.x);if(!(Math.abs(e-this.cx)>34)){if(t.on)for(let n=0;n<2;n++)Math.random()<o*34&&a.puff(e+(Math.random()-.5)*1.2,t.y+.2,(Math.random()-.5)*.8,{vy:15,s0:.5,s1:2.2,a:.42,L:t.h/9,j:1.2,up:7,dr:.5,c:[1.1,1.1,1.12]});else t.warn&&Math.random()<o*26&&a.puff(e,t.y+.1,0,{vy:3,s0:.2,s1:.8,a:.35,L:.6,c:[1.1,1.1,1.1]});a.over.put(e,t.y+.15,.4,1.7,0,gx.line,1,t.warn||t.on?1:.15,2.4,2.6,2.8,t.on?.1:t.warn?.8:.14)}}if(e.swings.length)this.sw=this.sw||[],e.swings.forEach((e,t)=>{let n=this.sw[t];n||(n=this.sw[t]={r:new sf(this.fx.rk.geometry,this.rock),c:new sf(new dm(.07,.07,1,8),new sh({color:2762276,roughness:.6,metalness:.7}))},this.S.add(n.r,n.c),n.r.castShadow=n.c.castShadow=!0),n.r.material=this.rock,n.r.visible=n.c.visible=!e.off;let r=l(e.x),i=l(e.px);n.r.position.set(r,e.y,0),n.r.scale.setScalar(e.r*1.25),n.r.rotation.z=e.a,n.c.position.set((r+i)/2,(e.y+e.py)/2,0),n.c.scale.y=e.len,n.c.rotation.z=Math.atan2(-(r-i),-(e.y-e.py))+Math.PI});else if(this.sw)for(let e of this.sw)e.r.visible=e.c.visible=!1;a.stones(e.stones,e.fz>0?0:o,l);for(let t of e.bolts){let n=l(t.x),r=e.H+8;t.hot?a.over.put(n,t.y+r/2,.2,r/2,0,gx.bolt,.12,1,2,2.6,4.4,1):a.over.put(n,t.y+r/2,.2,r/2,0,gx.column,2.3/r,r*.4,...X.coral,.85)}for(let t of e.gusts)a.shots.put(l(t.x)+t.dir*5,t.y,.2,5,t.dir>0?0:Math.PI,gx.gust,1,1,1.6,1.9,2.2,Math.min(1,t.t*4));for(let t of e.flocks){this.fk=this.fk||Array.from({length:9},()=>{let e=this.flyer(`gull`,null);return e.root.scale.setScalar(.55),e}),this.fk.forEach((e,n)=>{e.root.visible=!0,(this.t+n*.13)%.5<o&&e.flap(.8),e.root.position.set(l(t.x+Math.sin(n*2.4)*5.5),4+n*2.3%14+Math.sin(this.t*2+n),-2.5-n%3*1.6),e.update({vx:t.vx,vy:1,dir:t.s},o)});for(let e=0;e<2;e++)Math.random()<.4&&a.sp(l(t.x+(Math.random()-.5)*12),Math.random()*16+2,0,t.vx*.3,7,{s:.025,g:0,L:.5,c:[1.4,1.5,1.6]})}!e.flocks.length&&this.fk&&this.fk.forEach(e=>e.root.visible=!1),this.drake(e,o,l),this.boss(e,o,l,c);for(let e of this.marks){e.t+=o;let t=e.t/e.T;if(!(t>=1)){if(e.k===`ring`)a.over.put(e.X,e.y,.6,e.s*(.4+t*.9),0,gx.wave,1,.55+.3*t,...e.c,1-t);else{let t=l(e.x);a.over.put(t,e.y,.6,1.6,Math.atan2(e.dy*.4,e.d),gx.line,12,1,...X.coral,.9)}}}this.marks=this.marks.filter(e=>e.t<e.T),this.dist=this.dist.filter(e=>(e.t+=o)<2.2);let j=this.env.lava.material.uniforms.uDist.value;for(let e=0;e<6;e++){let t=this.dist[this.dist.length-1-e];t?j[e].set(l(t.x),0,t.r*(1+Math.max(0,t.t)),t.a*Math.exp(-Math.max(0,t.t)*1.8)):j[e].set(0,0,1,0)}if(this.env.cone&&Math.random()<o*2.6){let e=this.env.cone.position,t=this.env.cone.scale.x;if(a.puff(e.x+(Math.random()-.5)*12,e.y+60*t,e.z+6,{vx:1.2,vy:9,up:5.5,dr:.18,s0:9,s1:44,a:.85,L:15,j:3,h:1.6,c:[.34,.31,.31]}),Math.random()<.5)for(let n=0;n<12;n++)a.sp(e.x+(Math.random()-.5)*8,e.y+58*t,e.z+12,(Math.random()-.5)*22,18+Math.random()*26,{s:.75,g:13,L:4,d:.05,c:[8,2,.35],vz:8})}if(Math.random()<o*.7){let t=this.cx+(Math.random()-.5)*70,n=-14-Math.random()*45;for(let r=0;r<34;r++)a.sp(t,e.L,n,(Math.random()-.5)*5,8+Math.random()*9,{s:.09-n*.0014,g:13,L:1.5,d:.1,c:[8,2.2,.35],vz:4});for(let r=0;r<3;r++)a.puff(t,e.L+1,n,{vy:5,s0:1,s1:6,a:.5,h:1.6,L:3,up:2,c:[.3,.28,.28]})}let M=i.amb,ne=Math.random,re=this.cd*.62,ie=e=>ne()<e*o*a.dens,ae=()=>this.cx+(ne()-.5)*2*re;if(ie(M===`ash`||M===`ashstorm`?14:7)&&a.sp(ae(),e.L+.3,ne()*8-6,(ne()-.5)*2,3+ne()*3,{s:.022,g:-.6,L:2.6,d:.3,c:[8,2.4,.4]}),ie(5)&&a.puff(+ae(),e.L+.6,-6-ne()*16,{s0:1.5,s1:5,a:M===`mist`?.13:.2,L:5,up:.7,j:.6,c:M===`ash`?[.4,.38,.37]:[.85,.85,.88]}),M===`ash`||M===`ashstorm`)for(let e=0;e<2;e++)ie(24)&&a.sp(ae(),this.cy+10,ne()*10-7,-1,-1.5,{s:.03,g:.1,L:6,d:.1,c:[.32,.3,.29]});if(M===`rain`||M===`storm`||M===`ashstorm`)for(let e=0;e<3;e++)ne()<a.dens*.9&&a.sp(ae(),this.cy+10,ne()*12-8,(i.wind||1)*-3,-26,{s:.012,g:0,L:.8,d:0,vz:0,c:[.5,.56,.68]});(M===`storm`||M===`ashstorm`)&&ne()<o*.11&&(this.fl=Math.max(this.fl||0,.7)),this.fl=Math.max(0,(this.fl||0)-o*3.2),Y.flashSky.value=this.fl*this.fl*(this.set.flash===!1?.25:1),this.dk_=g(this.dk_||0,+!!e.dark,2,o),this.env.sky.material.uniforms.uDark.value=this.dk_,this.sun.intensity=1-.85*this.dk_,this.S.environmentIntensity=i.env*(1-.6*this.dk_);for(let e of this.pl)e.t+=o,e.l.intensity=e.t<e.T?e.k*(1-e.t/e.T)**2:0;if(a.update(e.fz>0?o*.15:o,(i.wind||1)*-.7),r.who){a.over.k=0,a.shots.k=0;for(let[e,t]of this.act)t.root.visible=e[0]!==`p`&&Math.abs(t.root.position.x-this.cx)>8,t.nib&&(t.nib.root.visible=!1)}a.end(),this.hit=Math.max(0,this.hit-o*2);let oe=i.grade;this.R.info.reset(),this.post.render(this.S,O,{sun:this.v3=(this.v3||new V).set(...i.skySun),sunC:i.sunC,flare:i.moon?.28:i.amb===`rain`?.15:1,rays:i.moon?.36:i.amb===`rain`?.28:.42,focus:r.focus||this.cd+7,fall:r.fall||95,blur:r.blur||.55,close:r.close,e:oe.e*(this.set.bright||1),t:oe.t,c:oe.c,s:oe.s,time:this.t,hit:this.set.flash===!1?this.hit*.3:this.hit,heat:i.crust<.5?1:.35,fade:r.fade||0,low:r.low||0})}async portrait(e,t,n){let r={corin:[n&&n!==`fennel`?n:`fennel_h`,`corin_h`],nib:[`fennel_h`,`corin_h`],maud:[`inkwell_h`,`maud_h`],hail:[`albatross`,`hail_h`],stoat:[null,`stoat_h`],pippa:[null,`pippa_h`],drake:[`fennel_h`,`corin_h`]}[t]||[`fennel_h`,`corin_h`],i=r.join();if(this.poId===i)return;this.poId=i;let[a,o]=await Promise.all(r.map(e=>e?this.toy(e):null));if(this.poId!==i)return;this.poOk=i,this.po&&(this.po.root.removeFromParent(),this.po.dispose(),this.poNib&&this.poNib.root.removeFromParent(),this.poNib=null);let s={fur:.02,furN:this.set.quality===`low`?6:13};if(a)this.po=new nx(a,o,s),this.po.bird.mesh.material.userData.u.uHit.value=0;else{let e=new ex(o,s);this.po={root:e.root,toy:e,dispose:()=>e.dispose(),sit:1},e.b.lance&&e.b.lance.scale.setScalar(.001)}this.S.add(this.po.root),i.startsWith(`fennel`)&&(this.poNib=new ex(this.get_(`bee`),{fur:.008,furN:8}),this.poNib.root.scale.setScalar(1.5),this.S.add(this.poNib.root))}pose(e,t,n){let r=this.po;if(!r)return null;let i=e.Z.nest,a=e.topAt(i,e.H-3)||{y:5},o=this.X(i),s=a.y;this.pt=(this.pt||0)+t;let c=this.pt,l=n.talk?Math.max(0,Math.sin(c*13))*.35:0;if(r.root.visible=!0,r.sit){r.root.position.set(o+.3,s+.06,.2),r.root.rotation.y=-.75+Math.sin(c*.5)*.08,r.root.scale.setScalar(1.7),r.toy.r(`head`,Math.sin(c*.9)*.05,Math.sin(c*.6)*.1,Math.sin(c*1.4)*.03-l*.12),r.toy.r(`chest`,0,0,Math.sin(c*1.7)*.02);for(let e=1;e<6;e++)r.toy.r(`tail`+e,0,Math.sin(c*1.8-e*.8)*.06,Math.sin(c*1.3-e)*.05);r.toy.r(`armL`,0,0,l*1.4)}else{r.root.position.set(o,s,.2),c%6.5<t&&r.flap?.(.9);let e=r.s.flapT<.8;if(r.update({vx:0,vy:0,dir:1,ground:1,look:-.35+Math.sin(c*.45)*.25,yaw:-.18,near:1},t),e&&(r.s.fold=Math.min(r.s.fold,.35)),r.rider.b.head.rotation.z+=-l*.12,this.poNib){let e=this.poNib;r.rider.b.head.getWorldPosition(e.root.position),e.root.position.add(new V(-.42,.62+Math.sin(c*2.6)*.06,.5)),e.root.rotation.y=-.9,e.r(`wR`,Math.sin(c*90)*.7),e.r(`wL`,-Math.sin(c*90)*.7)}}let u=r.sit?{d:6.6,x:-1.3,lx:-1,y:1.9,ly:.95}:{d:7,x:-1.7,lx:-1.25,y:2.5,ly:1.28},d=Math.min(1.25,Math.max(1,1.5/this.cam.aspect));return{x:i,cam:{x:u.x+Math.sin(c*.13)*.45,y:s+u.y+Math.sin(c*.17)*.12,d:u.d*d,lx:u.lx*(this.cam.aspect<1.2?.3:1),ly:s+u.ly}}}drake(e,t,n){let r=e.drake,i=this.dk;if(!i)return;if(r.st===`away`||e.boss?.usesDrake){e.boss?.usesDrake||(i.root.visible=!1);return}let a=r.st===`leap`||r.st===`fall`;if(i.root.visible=a,i.root.scale.setScalar(.62),r.st===`swim`||r.st===`warn`){let t=n(r.x),i=r.st===`warn`?1.1:.42;this.dist=this.dist.filter(e=>!e.dr),this.dist.push({dr:1,x:r.x,r:r.st===`warn`?2.2:1.5,a:i,t:0}),r.st===`warn`&&(Math.random()<.7&&this.fx.sp(t+(Math.random()-.5)*3,e.L,0,0,7,{s:.07,g:12,L:.6}),this.fx.over.put(t,e.L+2.5,.5,1.2,Math.PI/2,gx.line,2.5,1,...X.coral,.8));return}let o=r.t/1.15,s=Math.cos(Math.PI*Math.min(1,o));i.root.position.set(n(r.x),r.y,0),i.root.rotation.set(0,r.dir>0?-.25:-Math.PI+.25,s*.95+.15),i.r(`jaw`,0,0,o<.55?-.55:-.05),i.r(`head`,0,0,.1);for(let e=1;e<8;e++)i.r(`n`+e,0,0,(o-.5)*.5)}boss(e,t,n,r){let i=e.boss;if(!i||!i.weak){if(Object.keys(this.bo).length)for(let e in this.bo)this.free(this.bo[e]),delete this.bo[e];for(let e of[`howdah`,`kettle`,`barge`,`barrel`,`pudding`])this.bt[e]&&(this.bt[e].root.visible=!1);e.boss||this.dk&&![`leap`,`fall`].includes(e.drake.st)&&(this.dk.root.visible=!1);return}let a=this.fx,o=n(i.x),s=Math.max(0,i.flash)*1.6,c=e=>{if(i.ft_=(i.ft_||0)+t,i.ft_>e)return i.ft_=0,!0};if(i.id===`ironbeak`){let e=this.bf(`a`,`pelican`,null,2.75);c(i.st===`dash`?.4:.85)&&e.flap(1),e.root.position.set(o,i.y-2.75,i.z),e.update({vx:i.vx,vy:i.vy*.5,dir:i.dir,slow:1.9,jaw:i.st===`gulp`?1.6:i.st===`gulpwarn`?.8:0,hit:s},t);let n=this.btoy(`howdah`);this.bf(`c`,`gull`,null,.001);let r=this.bt.cap||(this.bt.cap=new ex(this.get_(`tuppence`),{}));this.S.add(r.root),e.bird.b.body.updateWorldMatrix(!0,!1);let l=e.bird.b.body.matrixWorld,u=new V(-.05,.47,0).applyMatrix4(l);n.root.visible=!0,n.root.position.copy(u),n.root.quaternion.setFromRotationMatrix(l),n.root.scale.setScalar(1.15);let d=new V(-.02,.56,0).applyMatrix4(l);if(r.root.position.copy(d),r.root.quaternion.copy(n.root.quaternion),r.root.scale.setScalar(1.75),r.r(`armL`,0,0,1.4+Math.sin(this.t*9)*.6),r.u.uHit.value=s,i.st===`gulp`)for(let e=0;e<2;e++)a.sp(o+i.dir*(6+Math.random()*9),i.y+(Math.random()-.5)*6,0,-i.dir*14,0,{s:.03,g:0,L:.5,c:[1.5,1.7,1.9]});(i.st===`dashwarn`||i.st===`gulpwarn`)&&a.over.put(o+i.dir*9,i.y,.5,1.6,i.dir>0?0:Math.PI,gx.line,6,1,...X.coral,.9)}else if(i.id===`kettle`){i.tw.forEach((r,o)=>{if(r.hp<=0){this.bo[`t`+o]&&(this.free(this.bo[`t`+o]),delete this.bo[`t`+o]);return}let s=this.bf(`t`+o,`puffin`,`mole`,1.9);(this.t+o*.25)%.55<t&&s.flap(1);let c=s.lx??r.x,l=b(r.x,c,e.W)/Math.max(t,.004);s.lx=r.x,s.root.position.set(n(r.x),r.y-.4,i.z),s.update({vx:f(l,-9,9),vy:0,dir:m(b(e.players[0].x,r.x,e.W)),slow:1.5,hit:r.inv>0?.5:0},t);let u=n(i.kx),d=u-n(r.x),p=i.ky+1-r.y-.5,h=Math.hypot(d,p);a.shots.put((u+n(r.x))/2,(i.ky+1+r.y+.5)/2,i.z-.2,.5,Math.atan2(p,d),gx.line,h,0,.5,.45,.4,.9)});let r=this.btoy(`kettle`);r.root.visible=!0,r.root.position.set(n(i.kx),i.ky,i.z),r.root.rotation.set(0,-.4,Math.sin(this.t*3)*.12),r.u.uHot.value=i.st===`whistle`?1:.1,Math.random()<t*(i.st===`whistle`?40:9)&&a.puff(n(i.kx)+1.3,i.ky+.8,i.z,{vx:2,vy:3,s0:.2,s1:1.2,a:.4,L:.8,c:[1.1,1.1,1.1]})}else if(i.id===`scissor`){let e=this.bf(`a`,`frigate`,`weasel`,1.75);e.root.visible=i.st!==`line`,i.st!==`pass`&&c(.6)&&e.flap(1),e.root.position.set(o,i.y-.9,i.z),e.update({vx:i.vx*.6,vy:i.vy,dir:i.dir,slow:1.4,fold:0,hit:s},t),(i.st===`pass`||i.st===`loop`)&&(a.sp(o-i.dir*2,i.y+.8,0,-i.vx*.1,0,{s:.09,g:0,L:.4,c:[2,1.5,4]}),a.sp(o-i.dir*2,i.y+.2,0,-i.vx*.1,0,{s:.09,g:0,L:.4,c:[2,1.5,4]}))}else if(i.id===`barge`){let r=this.btoy(`barge`);r.root.visible=i.ph<3||i.st===`sink`,r.root.position.set(o,i.y,i.z),r.root.rotation.set(0,-.12,i.tilt),r.root.scale.setScalar(1),r.u.uHit.value=0;for(let r of i.g6){let o=`g`+r.i;if(!r.on){this.bo[o]&&(this.free(this.bo[o]),delete this.bo[o]);continue}let s=this.bf(o,`gull`,null,1.25),c=i.gull(r);(this.t+r.i*.17)%.42<t&&s.flap(1),s.root.position.set(n(c.x),c.y-.4,i.z),s.update({vx:i.vx,vy:1,dir:m(b(e.players[0].x,i.x,e.W))},t);let l=i.y+1.6+r.o*i.tilt,u=c.y-.2-l;a.shots.put(n(c.x),l+u/2,i.z,.5,Math.PI/2,gx.line,Math.abs(u),0,.5,.42,.34,.9)}if(i.st===`load`&&a.over.put(o+i.sd*6,i.y+.7,.6,2.5,0,gx.wave,1,.7,...X.coral,.9),i.st===`sink`&&Math.random()<.6&&a.puff(o+(Math.random()-.5)*14,i.y+1,0,{vy:3,s0:.8,s1:3.5,a:.6,h:1.2,L:1.6,j:3,c:[.25,.23,.22]}),i.st===`admiral`){let e=this.btoy(`barrel`),t=this.btoy(`pudding`);e.root.visible=t.root.visible=!0,e.root.position.set(o,i.ay,0),t.root.position.set(o,i.ay+.05,0),t.root.scale.setScalar(1.35),t.root.rotation.y=-.5,t.u.uHit.value=s,t.r(`armL`,0,0,1.5+Math.sin(this.t*10)*.7)}}else{let r=this.dk;if(i.id===`rises`||i.drake){let t=i.hy>e.L-6;r.root.visible=t;let o=i.id===`rises`?1.05:1.45,c=i.dir||1;r.root.scale.setScalar(o),r.root.position.set(n(i.hx),i.hy,0),r.root.rotation.set(0,c>0?-.22:-Math.PI+.22,0),r.u.uHit.value=s;let l=i.open||0;r.r(`jaw`,0,0,-l*.62),r.r(`head`,Math.sin(this.t*1.1)*.05,0,l*.22+(i.ba?Math.tan(i.ba)*.5:0)*(i.st===`breath`));for(let e=1;e<8;e++)r.r(`n`+e,0,Math.sin(this.t*.9+e*.6)*.03,Math.sin(this.t*1.2-e*.5)*.045);if(this.dist.push({x:i.hx-c*3,r:3.4,a:t?.9:1.1,t:2.1}),i.st===`breath`){let e=n(i.hx)+c*3,t=Math.atan(Math.tan(i.ba));a.shots.put(e+Math.cos(t)*c*8.2,i.hy+Math.sin(t)*8.2,.4,8.6,c>0?t:Math.PI-t,gx.fire,1,1,1,1,1,1),this.light(e+c*4,i.hy,2,[1,.45,.12],160,.2)}i.st===`bwarn`&&a.over.put(n(i.hx)+c*10,i.hy+Math.tan(i.ba||0)*8,.5,1.8,c>0?0:Math.PI,gx.line,6,1,...X.coral,.9),(i.st===`hungry`||l>.55)&&a.over.put(n(i.hx)+c*1.6,i.hy-.2,.8,1.9,0,gx.hit,1,1,...e.players.some(e=>e.pie)?X.gold:X.coral,.9)}if(i.id===`hail`){if(i.drake){this.bo.h&&(this.free(this.bo.h),delete this.bo.h);let e=this.bt.mar||(this.bt.mar=new ex(this.get_(`hail`),{}));this.S.add(e.root),e.root.visible=i.ph===1,e.root.position.set(n(i.hx)-i.dir*.8,i.hy+1.55,0),e.root.scale.setScalar(1.7),e.root.rotation.y=i.dir>0?-.3:-Math.PI+.3,e.u.uHit.value=s}else{let e=this.bf(`h`,`albatross`,`hail`,1.4);c(.5)&&e.flap(1),e.root.position.set(n(i.mx),i.my-.3,i.z),e.update({vx:i.vx,vy:i.vy,dir:i.dir,hit:s||([`set`,`vwarn`].includes(i.st)?.2:0)},t),i.st===`set`&&a.over.put(n(i.mx)+i.dir*9,i.my+1.7,.5,1.4,i.dir>0?0:Math.PI,gx.line,7,1,...X.coral,.9),i.st===`vwarn`&&a.over.put(n(i.mx),i.my+1.5,.6,2.4,0,gx.wave,1,.7,...X.coral,.9)}}}}},r5=e=>440*2**((e-69)/12),i5={menu:{bpm:84,root:50,sc:[0,2,3,5,7,8,10],ch:[0,5,3,4],m:[0,2,4,-1,3,2,1,-1,0,4,5,4,2,-1,-1,-1]},perch:{bpm:104,root:50,sc:[0,2,4,5,7,9,10],ch:[0,6,3,0],m:[0,-1,2,4,5,-1,4,2,3,-1,2,1,0,-1,-1,4]},steam:{bpm:98,root:52,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],m:[4,5,4,-1,2,-1,1,0,2,4,-1,5,4,-1,2,-1]},arch:{bpm:92,root:47,sc:[0,2,3,5,7,8,10],ch:[0,5,6,3],m:[0,-1,-1,4,3,-1,2,-1,1,-1,4,-1,2,-1,-1,-1]},sea:{bpm:118,root:45,sc:[0,2,3,5,7,8,11],ch:[0,0,5,4],m:[0,0,2,4,-1,4,3,2,0,0,5,4,-1,2,1,-1]},crown:{bpm:126,root:48,sc:[0,2,3,5,7,8,11],ch:[0,3,5,4],m:[0,4,7,-1,6,4,5,-1,4,3,2,4,1,-1,0,-1]},win:{bpm:100,root:50,sc:[0,2,4,5,7,9,11],ch:[0,3,4,0],m:[0,2,4,7,-1,5,4,-1,5,4,2,4,0,-1,-1,-1]}},a5=class{constructor(e){this.set=e,this.tense=0,this.last={}}start(){if(this.c){this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createDynamicsCompressor(),this.out.threshold.value=-14,this.out.connect(t.destination),this.mu=t.createGain(),this.fx=t.createGain(),this.mu.connect(this.out),this.fx.connect(this.out);let n=t.sampleRate*2,r=this.nb=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=Math.random()*2-1;let a=t.sampleRate*2.2|0,o=t.createBuffer(2,a,t.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<a;e++)t[e]=(Math.random()*2-1)*(1-e/a)**2.6}this.rv=t.createConvolver(),this.rv.buffer=o;let s=t.createGain();s.gain.value=.32,this.rv.connect(s),s.connect(this.out);let c=t.createBufferSource();c.buffer=r,c.loop=!0;let l=t.createBiquadFilter();l.type=`lowpass`,l.frequency.value=150;let u=t.createGain();u.gain.value=.16,c.connect(l).connect(u).connect(this.fx),c.start(),this.vol(),this.nt=t.currentTime+.1,this.st=0,setInterval(()=>this.tick(),60),this.want&&this.theme(this.want)}vol(){this.c&&(this.mu.gain.value=(this.set.music??.7)*.5,this.fx.gain.value=(this.set.fx??.8)*.8)}theme(e){this.want=e,this.th=i5[e]||i5.menu,this.st=0}tick(){let e=this.c;if(e&&this.th&&e.state===`running`)for(this.nt<e.currentTime&&(this.nt=e.currentTime+.05);this.nt<e.currentTime+.2;)this.step(this.nt,this.st++),this.nt+=30/this.th.bpm}note(e){let t=this.th,n=t.sc.length;return t.root+12*Math.floor(e/n)+t.sc[(e%n+n)%n]}step(e,t){let n=this.th,r=t%16,i=Math.floor(t/8),a=n.ch[i%4],o=this.tense;if(r%8==0)for(let[t,r]of[[a,.1],[a+2,.06],[a+4,.06]])this.brass(r5(this.note(t)),e,240/n.bpm*.98,r,500+500*o,.18);(r%8==0||o>.4&&r%4==0||o>.8&&r%2==0)&&this.drum(e,r%8==0?.5:.28),o>.3&&this.brass(r5(this.note(a+[0,4,2,4][r%4])-12),e,.16,.05+.03*o,700,.01);let s=n.m[r];if(s>=0&&(Math.floor(t/16)%4!=3||o>.6)){let i=1;for(;n.m[(r+i)%16]<0&&i<4;)i++;this.brass(r5(this.note(s+(Math.floor(t/32)%2?2:0))+12),e,i*30/n.bpm*.95,.09,1300+900*o,.05)}}brass(e,t,n,r,i,a){let o=this.c,s=o.createGain(),c=o.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(i*.4,t),c.frequency.linearRampToValueAtTime(i,t+a+.05),c.frequency.linearRampToValueAtTime(i*.6,t+n),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(r,t+a),s.gain.setValueAtTime(r*.85,t+Math.max(a,n*.7)),s.gain.linearRampToValueAtTime(0,t+n+.12);for(let r of[-5,5]){let i=o.createOscillator();i.type=`sawtooth`,i.frequency.value=e,i.detune.value=r,i.connect(c),i.start(t),i.stop(t+n+.2)}c.connect(s),s.connect(this.mu),s.connect(this.rv)}drum(e,t){let n=this.c,r=n.createOscillator(),i=n.createGain();r.frequency.setValueAtTime(105,e),r.frequency.exponentialRampToValueAtTime(44,e+.18),i.gain.setValueAtTime(t,e),i.gain.exponentialRampToValueAtTime(.001,e+.4),r.connect(i).connect(this.mu),i.connect(this.rv),r.start(e),r.stop(e+.45)}hiss(e,t,n,r,i=1,a=`bandpass`,o=0){let s=this.c,c=s.currentTime,l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain(),f=s.createStereoPanner(),p=.94+Math.random()*.12;l.buffer=this.nb,u.type=a,u.Q.value=i,u.frequency.setValueAtTime(t*p,c),u.frequency.exponentialRampToValueAtTime(n*p,c+e),d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(r,c+Math.min(.02,e*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+e),f.pan.value=o,l.connect(u).connect(d).connect(f).connect(this.fx),l.start(c,Math.random()),l.stop(c+e+.02)}tone(e,t,n,r,i=`triangle`,a=0,o=0,s=0){let c=this.c,l=c.currentTime+s,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner(),p=.97+Math.random()*.06;u.type=i,u.frequency.setValueAtTime(e*p,l),u.frequency.exponentialRampToValueAtTime(t*p,l+n),d.gain.setValueAtTime(r,l),d.gain.exponentialRampToValueAtTime(8e-4,l+n),f.pan.value=a,u.connect(d).connect(f).connect(this.fx),o&&f.connect(this.rv),u.start(l),u.stop(l+n+.02)}play(e,t=0){if(!this.c||this.c.state!==`running`)return;let n=this.c.currentTime;if(n-(this.last[e.t]||0)<(e.t===`fflap`?.09:.03))return;this.last[e.t]=n;let r=(...e)=>this.hiss(...e,t),i=(e,n,r,i,a,o)=>this.tone(e,n,r,i,a,t,o),a=(e,t)=>{for(let[n,r]of[[1,1],[2.76,.6],[5.4,.35]])i(e*n,e*n*.99,.5/n+.12,t*r,`sine`,1)};switch(e.t){case`flap`:r(.2,420,130,.5*e.k,.8,`lowpass`),i(120,58,.16,.34*e.k,`sine`),e.on&&i(520,780,.09,.05,`triangle`);break;case`fflap`:r(.13,500,200,.07,.8,`lowpass`);break;case`quill`:r(.09,2600,5200,.1,2,`bandpass`);break;case`qhit`:r(.07,1500,600,.14,1,`bandpass`);break;case`clang`:a(620,.16),r(.08,5e3,2500,.2,1,`highpass`);break;case`ting`:a(1300,.05);break;case`beat`:case`wound`:r(.26,1400,180,.6,.7,`lowpass`),i(190,55,.24,.5,`sine`,1),a(880,.07);break;case`shield`:a(330,.2),r(.3,3e3,600,.3,1,`bandpass`);break;case`down`:i(420,90,.5,.3,`sawtooth`,1),r(.4,900,120,.5,.7,`lowpass`);break;case`catch`:i(660,990,.12,.16,`triangle`,1),this.tone(990,1320,.16,.13,`triangle`,t,1,.07);break;case`take`:case`secret`:case`extra`:[523,659,784,1046].forEach((e,n)=>this.tone(e,e,.22,.13,`triangle`,t,1,n*.06));break;case`chain`:i(500+e.m*90,760+e.m*120,.12,.09,`square`,1);break;case`fire`:r(.14,3200,900,.16,3,`bandpass`),i(900,300,.12,.07,`square`);break;case`aim`:case`glint`:case`puff`:i(700,1500,.35,.1,`triangle`,1);break;case`cry`:case`whistle`:i(1500,2300,.3,.09,`sine`,1);break;case`plunge`:case`charge`:case`dash`:r(.6,700,3e3,.3,1.5,`bandpass`);break;case`gust`:case`gulp`:r(1,300,900,.4,.8,`bandpass`);break;case`vent`:r(1.6,2400,900,.22,.6,`highpass`);break;case`hiss`:r(.8,4e3,5e3,.07,1,`highpass`);break;case`splash`:case`drakeleap`:case`hotseat`:r(.8,900,90,.7,.7,`lowpass`),i(90,36,.6,.5,`sine`);break;case`drakewarn`:case`bosscry`:i(140,300,.6,.22,`sawtooth`,1);break;case`break`:case`rumble`:case`erupt`:r(1.8,260,50,.9,.6,`lowpass`),i(60,28,1.4,.6,`sine`,1);break;case`bolt`:r(.9,6e3,90,.9,.5,`lowpass`),i(80,30,.9,.5,`sine`,1);break;case`boltwarn`:case`linewarn`:i(1200,1200,.5,.05,`square`);break;case`horn`:[196,294,392].forEach(e=>this.brass(e,n,1.1,.2,1600,.06));break;case`enter`:this.brass(e.how===`T`?440:330,n,.25,.1,1500,.02);break;case`breath`:r(2,500,260,.8,.5,`lowpass`);break;case`chomp`:case`thud`:case`bump`:case`knock`:i(130,50,.16,.4,`sine`),r(.1,700,200,.3,1,`lowpass`);break;case`land`:r(.09,600,200,.18,1,`lowpass`);break;case`pop`:case`graze`:r(.05,3500,5e3,.05,2,`bandpass`);break;case`fed`:i(180,420,.5,.3,`triangle`,1);break;case`stolen`:i(1200,500,.25,.14,`square`);break;case`guard`:a(520,.2);break;case`wavedone`:[392,494,587].forEach((e,t)=>this.brass(e,n+t*.09,.22,.1,1800,.02));break;case`bossdown`:case`zoneclear`:[294,370,440,587].forEach((e,t)=>this.brass(e,n+t*.14,.6,.15,2e3,.03));break;case`bosswarn`:this.brass(98,n,1.4,.3,700,.1),this.brass(147,n+.1,1.3,.2,700,.1);break;case`ui`:i(420,420,.05,.08,`triangle`);break;case`ok`:i(520,780,.09,.12,`triangle`)}}},o5={corin:`Corin`,nib:`Nib`,maud:`Maud`,hail:`Marshal Hail`,stoat:`Captured stoat`,pippa:`Pippa`,drake:`Old Smoulder`},s5={open:[[`corin`,`I promised Pippa. Home for supper.`],[`nib`,`The storm riders shut the sky road, sir.`],[`corin`,`Then we open it. Hold the pie, Nib.`]],z0:[[`nib`,`Marshal Hail wants one bird from every flyer.`],[`corin`,`He can want.`],[`nib`,`Steam ahead. Smells like eggs.`]],z1:[[`nib`,`I singed my wing on that kettle.`],[`corin`,`Then ride by my ear. I need you there.`],[`maud`,`You fly like a teacup, Ashe. See you above.`]],z2:[[`stoat`,`The drake never shut the road. We did.`],[`stoat`,`We took its peppers. It eats what it can.`],[`corin`,`So it is only hungry.`]],z3:[[`nib`,`The barge sank. All the peppers with it.`],[`corin`,`And I am late for supper.`],[`maud`,`You still have a pie. I will fly with you.`]],fed:[[`drake`,`Mmmmmmf.`],[`corin`,`That was my whole supper.`],[`maud`,`Bring everyone. Someone must have soup.`],[`pippa`,`You are late! And who is THAT?`],[`corin`,`Company. Set a few more places.`],[`nib`,`The sky roads are free, sir.`]],fought:[[`nib`,`It went under. It still sounds hungry.`],[`corin`,`I should have shared the pie.`],[`pippa`,`You are late! Is that pie?`],[`nib`,`The sky roads are free, sir.`]]},c5={"First Wingbeat":[`nib`,`Flap on the beat. Slow and heavy.`],"Higher Wins":[`nib`,`Meet them from above. Higher lance wins.`],"The Skim":[`nib`,`Skimmers hold one height. Climb over.`],"Stone Stairs":[`nib`,`Catch the riders before they land!`],"Gull Road":[`nib`,`Gulls! Ride their wind up.`],"Full Morning":[`nib`,`Plunger above. Move when it folds.`],"Kettle Song":[`nib`,`Steam lifts you. Stand in it.`],"The Slinger":[`nib`,`It shoots! Quills knock it lower.`],"Shield Over Sling":[`nib`,`Break the shield, then the slinger.`],"All Vents Open":[`nib`,`Every vent at once!`],"Under the Arch":[`nib`,`Low roof. Mind your helmet.`],"Hunter Above":[`nib`,`It climbs over you. Wait till it tires.`],Bellows:[`nib`,`That one blows you down. Flank it.`],"The Arch Gives Way":[`nib`,`The roof! Move, sir!`],"Moth Lantern":[`nib`,`Moths. Quills will scatter them.`],Rafts:[`nib`,`The rafts sink. Keep moving.`],"High Tide":[`nib`,`Tide is coming up!`],"Sound the Horn":[`nib`,`Grab the horn. It clears the sky.`],"Tide Surge":[`nib`,`It took the rafts!`],"Thief Weather":[`nib`,`Magpies steal your catch!`],"Lightning Rods":[`nib`,`Leave the lit columns, sir.`],Stormlancers:[`nib`,`They charge straight. Hop over.`],"Moon Goes Out":[`nib`,`I cannot see. Watch the signs.`],"Sergeant Nettle":[`nib`,`A sergeant. He learns as he falls.`],"Old Ironbeak":[`nib`,`Hit the captain, not the pelican.`],"Dame Maud Larke":[`maud`,`Up here, Ashe. Try to keep up.`],"The Kettle Twins":[`nib`,`Hit whichever twin you can top.`],"The Gatekeeper":[`nib`,`Shield up, wait. Shield down, strike.`],Scissorwing:[`nib`,`Leave the red line!`],"The Drake Rises":[`nib`,`Let it bite, then bop its head.`],"The Gale Barge":[`nib`,`Take the gulls. The barge will drop.`],"The Four Lances":[`nib`,`One leaves the ring. Take that one.`],"Marshal Hail":[`hail`,`No bird flies free. Not one.`]},l5=(e,t,n,r)=>({id:e,n:t,d:n,t:r}),u5=(e,t)=>n=>(n[e]||0)+(n.s[e]||0)>=t,d5=(e,t)=>n=>n.s[e]>=t,f5=(e,t)=>n=>t.includes(n.prof.medals[e]),p5=[l5(`c1`,`First duel`,`Win a clash`,u5(`clash`,1)),l5(`c50`,`Fifty duels`,`Win 50 clashes`,u5(`clash`,50)),l5(`c300`,`Lance captain`,`Win 300 clashes`,u5(`clash`,300)),l5(`c1000`,`Sky marshal`,`Win 1,000 clashes`,u5(`clash`,1e3)),l5(`k25`,`Soft hands`,`Catch 25 riders`,u5(`catch`,25)),l5(`k250`,`Safe landing`,`Catch 250 riders`,u5(`catch`,250)),l5(`k800`,`Everybody home`,`Catch 800 riders`,u5(`catch`,800)),l5(`b200`,`On the beat`,`Land 200 beat flaps`,u5(`beats`,200)),l5(`b2000`,`Heavy wings`,`Land 2,000 beat flaps`,u5(`beats`,2e3)),l5(`b10000`,`Metronome`,`Land 10,000 beat flaps`,u5(`beats`,1e4)),l5(`h6`,`Linked`,`Chain of 6`,d5(`chain`,6)),l5(`h12`,`Unbroken`,`Chain of 12`,d5(`chain`,12)),l5(`h25`,`Long thread`,`Chain of 25`,d5(`chain`,25)),l5(`h40`,`Never put down`,`Chain of 40`,d5(`chain`,40)),l5(`s10`,`Stoop`,`Win 10 diving clashes`,u5(`stoop`,10)),l5(`s100`,`Falling star`,`Win 100 diving clashes`,u5(`stoop`,100)),l5(`g50`,`Close shave`,`Graze 50 shots`,u5(`graze`,50)),l5(`g500`,`Threadbare`,`Graze 500 shots`,u5(`graze`,500)),l5(`f1`,`Here, drake`,`Feed the drake a pepper`,u5(`fed`,1)),l5(`f10`,`Good drake`,`Feed it 10 times`,u5(`fed`,10)),...[`Basalt Perch`,`Steam Vents`,`Broken Arch`,`Lava Sea`,`Crown Rock`].flatMap((e,t)=>[l5(`z`+t,e,`Clear `+e,f5(t,[`Gold`,`Silver`,`Bronze`])),l5(`y`+t,e+` in gold`,`Clear it without losing a mount`,f5(t,[`Gold`]))]),l5(`s5`,`The soup`,`Find all five ingredients`,e=>e.prof.found.length>=5),l5(`end`,`Home for supper`,`Finish the quest`,e=>e.prof.unlock.includes(`ending`)),l5(`one`,`One credit`,`Finish from the start with no continues`,e=>e.prof.unlock.includes(`onecredit`)),l5(`p1`,`Hundred thousand`,`Score 100,000 in one run`,e=>e.g.players[0].score>=1e5),l5(`p5`,`Half a million`,`Score 500,000 in one run`,e=>e.g.players[0].score>=5e5),l5(`p10`,`Million`,`Score 1,000,000 in one run`,e=>e.g.players[0].score>=1e6),l5(`l1`,`Night flight`,`Reach the night lap`,e=>e.g.lap>=1),l5(`l2`,`Storm flight`,`Reach the storm lap`,e=>e.g.lap>=2),l5(`hd`,`Hard feathers`,`Clear a place on Hard`,e=>e.g.diff===`hard`&&e.g.phase===`clear`),l5(`br`,`Brutal feathers`,`Clear a place on Brutal`,e=>e.g.diff===`brutal`&&e.g.phase===`clear`)],m5=e=>document.querySelector(e),h5=new URLSearchParams(location.search),g5=window.desk,_5={get:e=>{try{return g5?g5.load(e):JSON.parse(localStorage.getItem(`hk.`+e))||JSON.parse(localStorage.getItem(`hk.`+e+`.bak`))}catch{return null}},set:(e,t)=>{try{if(g5)g5.save(e,t);else{let n=localStorage.getItem(`hk.`+e);n&&localStorage.setItem(`hk.`+e+`.bak`,n),localStorage.setItem(`hk.`+e,JSON.stringify(t))}}catch{}}},e7={left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],duck:[`KeyS`,`ArrowDown`],flap:[`Space`,`KeyW`]},t7=Object.assign({quality:matchMedia(`(pointer:coarse)`).matches?`mid`:`high`,res:`p1440`,music:.7,fx:.8,shake:1,bright:1,marks:!0,hit:!0,flash:!0,dof:!0,subs:!0,diff:`normal`,keys:structuredClone(e7),slot:1,safe:!1,float:!1,mode:`full`},_5.get(`settings`)||{});h5.get(`q`)&&(t7.quality=h5.get(`q`)),h5.has(`keep`)&&(t7.keep=1);var Z,n7=()=>{Z=Object.assign({v:1,unlock:[],goals:[],found:[],scores:{},zone:0,medals:{},best:{},tot:{},mount:`fennel`,lance:`ash`},_5.get(`slot`+t7.slot)||{})};n7();var r7=()=>_5.set(`slot`+t7.slot,Z),i7=()=>{let e={...t7};delete e.keep,_5.set(`settings`,e),c7.vol()},a7=e=>!e||Z.unlock.includes(e)||e.startsWith(`goals`)&&Z.goals.length>=+e.slice(5),o7=e=>{m5(`#load`).innerHTML=`<b>Heron Knights</b><p style="font:500 20px/1.5 Alegreya Sans;max-width:32em">`+e+`</p>`},s7=()=>{try{return new n5(m5(`#c`),t7)}catch(e){throw o7(`This browser has its 3D graphics (WebGL) switched off, so the game cannot be drawn. Turn on hardware acceleration in the browser settings, or try Chrome or Edge on another device.`),e}},c7=new a5(t7),l7=s7(),u7=m5(`#ui`),Q=null,d7=null,f7=`load`,p7=0,m7=0,h7=null,g7=[],_7=0,e9=``,t9=!1,n9=new Set,r9=[{x:0,duck:!1,flap:!1},{x:0,duck:!1,flap:!1}],i9={x:0,duck:!1},a9=matchMedia(`(pointer: coarse)`).matches?`touch`:`keys`,o9={};addEventListener(`keydown`,e=>{c7.start(),l9?(e.preventDefault(),e.code!==`Escape`&&(t7.keys[l9]=[e.code]),l9=null,i7(),d9(`settings`)):([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),a9=`keys`,e.repeat||(n9.add(e.code),f7===`play`?(t7.keys.flap.includes(e.code)&&(r9[0].flap=!0),t9&&[`ArrowUp`,`Numpad0`,`Slash`].includes(e.code)&&(r9[1].flap=!0),(e.code===`Escape`||e.code===`KeyP`)&&h9(),e.code===`Digit2`&&!t9&&Q.mode!==`demo`&&iS()):f7===`scene`?[`Space`,`Enter`,`Escape`].includes(e.code)&&oS.next(e.code===`Escape`):(e.code===`Escape`&&f9(),e.code.startsWith(`Arrow`)&&c9(e.code.slice(5)),[`KeyW`,`KeyA`,`KeyS`,`KeyD`].includes(e.code)&&c9({W:`Up`,A:`Left`,S:`Down`,D:`Right`}[e.code[3]]),(e.code===`Enter`||e.code===`Space`)&&document.activeElement?.click?.())))}),addEventListener(`keyup`,e=>n9.delete(e.code)),addEventListener(`blur`,()=>{n9.clear(),f7===`play`&&!h5.has(`bot`)&&h9()}),addEventListener(`resize`,()=>l7.resize()),addEventListener(`pointerdown`,()=>{c7.start(),f7===`scene`&&oS.next()}),addEventListener(`contextmenu`,e=>e.preventDefault());{let e=m5(`#pad`),t=e.firstChild,n=null,r=0,i=0;e.onpointerdown=a=>{a9=`touch`,n=a.pointerId,r=a.clientX,i=a.clientY,t.style.left=r+`px`,t.style.top=i-e.getBoundingClientRect().top+`px`,e.setPointerCapture(n)},e.onpointermove=e=>{if(e.pointerId!==n)return;let t=e.clientX-r;i9.x=Math.abs(t)<9?0:f(t/44,-1,1),i9.duck=e.clientY-i>46,Math.abs(t)>60&&(r=e.clientX-Math.sign(t)*60)},e.onpointerup=e.onpointercancel=()=>{n=null,i9.x=0,i9.duck=!1},m5(`#flap`).onpointerdown=e=>{e.stopPropagation(),c7.start(),r9[0].flap=!0};let a=m5(`#fold`);a.onpointerdown=()=>i9.f=!0,a.onpointerup=a.onpointercancel=a.onpointerleave=()=>i9.f=!1}var $=(e,t,n={})=>{let r=document.createElement(`button`);return r.innerHTML=e,r.onclick=()=>{c7.play({t:`ok`}),t(r)},r.onfocus=()=>c7.play({t:`ui`}),n.off&&(r.disabled=!0),n.sel&&(r.className=`sel`),r};function s9(e,t,n={}){u7.innerHTML=n.pre||``;let r=document.createElement(`div`);r.className=`ledge panel`,r.innerHTML=(e?`<h2>${e}</h2>`:``)+(n.html||``);let i=document.createElement(`div`);i.className=n.grid?`grid`:`row`;for(let e of t)i.append(e);if(r.append(i),n.foot){let e=document.createElement(`p`);e.className=`foot`,e.innerHTML=n.foot,r.append(e)}if(n.more){let e=document.createElement(`div`);e.className=`row`;for(let t of n.more)e.append(t);r.append(e)}u7.append(r);let a=[...r.querySelectorAll(`button:not([disabled])`)];(a[n.at??0]||a[0])?.focus({preventScroll:!0})}function c9(e){let t=[...u7.querySelectorAll(`button:not([disabled])`)],n=document.activeElement;if(!t.length)return;if(!t.includes(n)){t[0].focus();return}let r=n.getBoundingClientRect(),i=r.x+r.width/2,a=r.y+r.height/2,o=null,s=1e9;for(let r of t){if(r===n)continue;let t=r.getBoundingClientRect(),c=t.x+t.width/2-i,l=t.y+t.height/2-a,u=e===`Left`?-c:e===`Right`?c:e===`Up`?-l:l,d=e===`Left`||e===`Right`?Math.abs(l)*3:Math.abs(c)*.6;u>6&&u+d<s&&(s=u+d,o=r)}o||e!==`Left`&&e!==`Right`||(o=t[(t.indexOf(n)+(e===`Right`?1:-1)+t.length)%t.length]),o?.focus(),o?.scrollIntoView({block:`nearest`})}var l9=null,u9={};function d9(e,t=!0){let n=[...u7.querySelectorAll(`button:not([disabled])`)].indexOf(document.activeElement);h7&&n>=0&&(u9[h7]=n),t&&h7&&h7!==e&&g7.push(h7),h7=e,m9[e]();let r=[...u7.querySelectorAll(`button:not([disabled])`)];u9[e]&&r[u9[e]]&&r[u9[e]].focus({preventScroll:!0}),m5(`#touch`).hidden=!0}function f9(){let e=g7.pop();e?(h7=null,d9(e,!1)):f7===`pause`&&g9()}var p9=e=>(Z.scores[e]||[])[0]?.s||0,m9={title(){f7=`menu`,g7=[];let e=_5.get(`auto`+t7.slot);s9(``,[$(`Fly`,()=>eS(`quest`,0)),...e?[$(`Continue<small>${l[e.zone].name}</small>`,()=>tS(e))]:[],$(`Places`,()=>d9(`places`)),$(`Modes`,()=>d9(`modes`)),$(`Loadout`,()=>d9(`loadout`)),$(`High scores`,()=>d9(`scores`)),$(`Goals`,()=>d9(`goals`)),$(`Settings`,()=>d9(`settings`)),$(`Credits`,()=>d9(`credits`)),...g5?[$(`Quit`,()=>g5.quit())]:[]],{pre:`<h1>Heron<em>Knights</em></h1>`,foot:`${_m[t7.diff].name}. Best ${p9(`quest`).toLocaleString()}. Slot ${t7.slot}. Flap with Space, A or the big button.`})},places(){s9(`Places`,l.map((e,t)=>$(`${e.name}<small>${t<=Z.zone?e.idea:`Reach it first`}${Z.medals[t]?`. `+Z.medals[t]+` medal`:``}</small>`,()=>eS(`quest`,t),{off:t>Z.zone})),{grid:1,more:[$(`Back`,f9)]})},modes(){s9(`Modes`,[$(`Endless<small>Best ${p9(`endless`).toLocaleString()}</small>`,()=>eS(`endless`,0)),$(`Boss Rush<small>${Z.zone>0?`Best `+p9(`rush`).toLocaleString():`Clear Basalt Perch first`}</small>`,()=>eS(`rush`,0),{off:Z.zone<1}),$(`Score Attack<small>Three minutes. Best ${p9(`attack`).toLocaleString()}</small>`,()=>eS(`attack`,Math.min(Z.zone,4))),$(`Two players<small>Player two flies as Dame Maud</small>`,()=>eS(`quest`,0,1)),$(`Back`,f9)],{grid:1,foot:`A second player can also join during play: press 2, or A on a second controller. They use the arrows, with Up to flap.`})},loadout(){let e=e=>({zone1:`Clear Basalt Perch`,zone2:`Clear Steam Vents`,zone3:`Clear Broken Arch`,zone4:`Clear Lava Sea`,zone5:`Clear Crown Rock`,ending:`Finish the quest`,chain12:`Reach a chain of 12`})[e]||``;s9(`Loadout`,[...s.map(t=>$(`${t.name}<small>${a7(t.need)?t.kind+`. `+t.note:e(t.need)}</small>`,()=>{Z.mount=t.id,r7(),aS(1),d9(`loadout`,!1)},{off:!a7(t.need),sel:Z.mount===t.id})),...c.map(t=>$(`${t.name}<small>${a7(t.need)?t.note:e(t.need)}</small>`,()=>{Z.lance=t.id,r7(),d9(`loadout`,!1)},{off:!a7(t.need),sel:Z.lance===t.id}))],{grid:1,more:[$(`Back`,f9)]})},scores(){let e={quest:`Quest`,endless:`Endless`,rush:`Boss Rush`,attack:`Score Attack`};s9(`High scores`,[$(`Back`,f9)],{html:`<div class="grid">`+Object.keys(e).map(t=>`<table><tr><th colspan="3">${e[t]}</th></tr>${[0,1,2,3,4].map(e=>{let n=(Z.scores[t]||[])[e];return`<tr class="${n?``:`dim`}"><td>${e+1}</td><td>${n?n.s.toLocaleString():`Open`}</td><td>${n?n.w:``}</td></tr>`}).join(``)}</table>`).join(``)+`</div>`})},goals(){s9(`Goals ${Z.goals.length} of ${p5.length}`,[$(`Back`,f9)],{html:`<div class="grid">`+p5.map(e=>`<p class="${Z.goals.includes(e.id)?``:`dim`}"><b>${Z.goals.includes(e.id)?`✦ `:``}${e.n}</b><br>${e.d}</p>`).join(``)+`</div>`})},credits(){s9(`Heron Knights`,[$(`Back`,f9)],{html:`<p><b>Produced by Jack Orville Rose Jr</b></p><p>Story, places, plush cast, code, music and sounds were made for this game. Rock and lava surfaces are photographs from Poly Haven and ambientCG, public domain (CC0). The skies are drawn cloud by cloud for this game. Drawn with three.js, MIT License. Letters are Cinzel and Alegreya Sans, SIL Open Font License. The Windows app uses Electron, MIT License.</p><p>Every knight, stoat and drake in it is stuffed. Nobody is hurt; they float down and walk home.</p>`})},settings(){let e=(e,t,n,r=e=>e)=>$(`${e}<small>${r(t7[t])}</small>`,()=>{t7[t]=((e,t)=>e[(e.indexOf(t)+1)%e.length])(n,t7[t]),i7(),(t===`quality`||t===`res`||t===`dof`)&&(l7.set=t7,l7.quality()),t===`mode`&&g5?.mode(t7.mode),t===`slot`&&n7(),d9(`settings`,!1)}),t=e=>Math.round(e*100)+`%`,n=e=>e?`On`:`Off`,r=[!0,!1],i=[0,.2,.4,.6,.8,1];t7.music=i.includes(t7.music)?t7.music:.6,s9(`Settings`,[e(`Difficulty`,`diff`,_h,e=>_m[e].name),e(`Music`,`music`,i,t),e(`Sounds`,`fx`,i,t),e(`Picture`,`quality`,[`low`,`mid`,`high`],e=>({low:`Low`,mid:`Medium`,high:`High`})[e]),e(`Sharpness`,`res`,[`p1080`,`p1440`,`p2160`],e=>({p1080:`1080p`,p1440:`1440p`,p2160:`4K`})[e]),e(`Brightness`,`bright`,[.8,.9,1,1.15,1.3],t),e(`Lens blur`,`dof`,r,n),e(`Shake`,`shake`,[0,.5,1],t),e(`Flashes`,`flash`,r,n),e(`Height signs`,`marks`,r,n),e(`Hit area`,`hit`,r,n),e(`Talk`,`subs`,r,n),e(`Cannot be hurt`,`safe`,r,n),e(`Lava safety`,`float`,r,n),e(`Save slot`,`slot`,[1,2,3],e=>`Slot `+e),...g5?[e(`Window`,`mode`,[`full`,`window`,`borderless`],e=>({full:`Full screen`,window:`Window`,borderless:`Borderless`})[e])]:[],...Object.keys(e7).map(e=>$(`${{left:`Left`,right:`Right`,duck:`Duck or fold`,flap:`Flap`}[e]}<small>${l9===e?`Press a key`:t7.keys[e].map(e=>e.replace(/Key|Arrow/,``)).join(`, `)}</small>`,()=>{setTimeout(()=>{l9=e,d9(`settings`,!1)},0)}))],{grid:1,more:[$(`Back`,f9)],foot:`Difficulty changes from the next run. Height signs point down over a rider you would beat, and up under one who would beat you.`})},pause(){f7=`pause`,s9(`Paused`,[$(`Keep flying`,g9),$(`Start again`,()=>eS(Q.mode,Q.mode===`quest`?Q.z:0,t9)),$(`How to play`,()=>d9(`help`)),$(`Settings`,()=>d9(`settings`)),$(`Save and leave`,()=>{rS(),aS(),d9(`title`)})],{foot:`${l[Q.z].name}. ${Q.w?.n||``}`})},help(){s9(`How to play`,[$(`Back`,f9)],{html:`<table><tr><th></th><th>Keys</th><th>Controller</th><th>Touch</th></tr><tr><td>Move</td><td>A and D, or arrows</td><td>Stick or D-pad</td><td>Left thumb</td></tr><tr><td>Flap</td><td>Space</td><td>A</td><td>Big button</td></tr><tr><td>Duck, or fold and dive</td><td>S</td><td>Down</td><td>Small button</td></tr></table><p>Meet a rider with your lance higher than theirs. Slow, heavy flaps on the beat climb best. Each flap looses quills that knock riders lower. Catch riders before they land. Stay out of the lava.</p>`})}};function h9(){f7===`play`&&Q.mode!==`demo`&&(c7.tense=0,h7=null,g7=[],d9(`pause`))}function g9(){u7.innerHTML=``,e9=``,f7=`play`,h7=null,g7=[],m5(`#touch`).hidden=a9!==`touch`&&!matchMedia(`(pointer:coarse)`).matches,p7=performance.now()}var _9=()=>({mount:Z.mount,lance:Z.lance,coat:`ember`});async function eS(e,t,n){t9=!!n,Q=new A({mode:e,zone:t,diff:t7.diff,seed:h5.has(`seed`)?+h5.get(`seed`):Date.now()&0xffffff,players:t9?[_9(),{}]:[_9()],found:Z.found,assist:{safe:t7.safe,float:t7.float}}),Q.z0=t,await nS(e===`quest`&&t===0&&!h5.has(`bot`)?`open`:null)}async function tS(e){t9=e.players.length>1,Q=A.restore(e,{assist:{safe:t7.safe,float:t7.float}}),Q.z0=9,await nS()}async function nS(e){f7=`wait`,u7.innerHTML=``,await l7.zone(Q),c7.theme(l[Q.z].id),Q.ev.length=0;let t=()=>{g9(),uS(l[Q.z].name,(d[Q.lap%4]||``)+(Q.lap>3?` `+Q.lap:``),2.2),rS()};e?oS(e,t):t()}function rS(){Q&&Q.mode===`quest`&&Q.phase!==`over`&&_5.set(`auto`+t7.slot,Q.snapshot())}function iS(){t9=!0,Q.addPlayer({},1),Q.players[1].inv=3,cS(`maud`,`Move over, Ashe.`)}async function aS(e){Q=new A({mode:`demo`,diff:`easy`,seed:5,zone:e&&Q?Q.z:Math.min(Z.zone,4)*+(Math.random()<.5),players:[_9()],assist:{safe:1}}),Q.mode=`demo`,d7=new ee(.9),t9=!1,await l7.zone(Q),c7.theme(`menu`)}function oS(e,t){f7=`scene`;let n=s5[e],r=-1;oS.who=n[0][0];let i=e=>{f7===`scene`&&(e||++r>=n.length?(f7=`wait`,u7.innerHTML=``,t()):(u7.innerHTML=`<div class="shade"></div><div class="ledge"><p style="font-size:1.5em"><b style="color:var(--coral)">${o5[n[r][0]]}</b> &nbsp;${n[r][1]}</p><p class="foot">${a9===`pad`?`A for next, B to skip`:a9===`touch`?`Tap for next`:`Space for next, Esc to skip`}</p></div>`,oS.who=n[r][0],c7.play({t:`ui`}),clearTimeout(oS.t),oS.t=setTimeout(()=>i(),4600)))};oS.next=i,i()}var sS=0;function cS(e,t,n=3.6){if(!t7.subs)return;let r=m5(`.say`)||u7.appendChild(Object.assign(document.createElement(`div`),{className:`say`}));r.innerHTML=`<b>${o5[e]}</b>${t}`,r.classList.add(`on`),clearTimeout(sS),sS=setTimeout(()=>r.classList.remove(`on`),n*1e3)}var lS=0;function uS(e,t=``,n=1.6,r){let i=m5(`.head`)||u7.appendChild(Object.assign(document.createElement(`div`),{className:`head`}));i.innerHTML=e+(t?`<small>${t}</small>`:``),i.className=`head on`+(r?` warn`:``),clearTimeout(lS),lS=setTimeout(()=>i.classList.remove(`on`),n*1e3)}var dS=(e,t=`#efe6d2`)=>`<svg viewBox="0 0 14 34"><path d="M7 1C12 7 13 16 9 25L7 33 6 25C1 17 1 8 7 1Z" fill="${e?t:`#0007`}" stroke="#0a0806" stroke-width="1"/><path d="M7 5V31" stroke="#0008" fill="none"/></svg>`;function fS(){let e=Q.players.map(e=>[e.score,e.out?0:e.mounts,Q.mult(e),e.tools.guard,e.pepper].join()).join(`|`)+`|`+Math.ceil(Q.clock);if(e!==e9){e9=e;let t=m5(`.hud`);t||(t=document.createElement(`div`),t.className=`ledge hud`,u7.append(t)),t.innerHTML=Q.players.map((e,t)=>{let n=Q.mult(e),r=`<div class="fe">${Array.from({length:Math.min(9,Math.max(0,e.out?0:e.mounts-1))},()=>dS(1)).join(``)}${e.tools.guard?dS(1,`#f6c65a`):``}</div>`,i=`<div class="cut">${e.score.toLocaleString()}</div>`,a=`<div class="cut mult">${n>1?`×`+n:``}</div>`;return t?a+i+r:r+i+(Q.clock?`<div class="cut">${Math.floor(Q.clock/60)}:${String(Math.floor(Q.clock%60)).padStart(2,`0`)}</div>`:``)+a}).join(``)}let t=Q.boss,n=m5(`.bar`);if(t){n||(n=document.createElement(`div`),n.className=`bar`,u7.append(n));let e=Math.max(0,t.hp/t.max);(n.k!==e||n.n!==Q.w.n)&&(n.k=e,n.n=Q.w.n,n.innerHTML=`${Q.w.n}<i><b style="width:${e*100}%"></b></i>`)}else n?.remove()}function pS(){let e={...Z.tot,s:Q.stat,g:Q,prof:Z};for(let t of p5)!Z.goals.includes(t.id)&&t.t(e)&&(Z.goals.push(t.id),cS(`nib`,`Goal met. ${t.n}.`),r7());Q.stat.chain>=12&&!Z.unlock.includes(`chain12`)&&Z.unlock.push(`chain12`)}function mS(){let e=Q.players.reduce((e,t)=>e+t.score,0),t=Z.scores[Q.mode]||(Z.scores[Q.mode]=[]);t.push({s:e,w:`${l[Q.z].name}, ${_m[Q.diff].name}`}),t.sort((e,t)=>t.s-e.s),t.length=Math.min(5,t.length);for(let e in Q.stat)Z.tot[e]=(Z.tot[e]||0)+Q.stat[e];return r7(),e}var hS=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function gS(e){if(e.t===`pts`)e.v>=100&&function(e){if(_7>14)return;let t=l7.cam.position.clone().set(l7.X(e.x),e.y,0).project(l7.cam);if(Math.abs(t.x)>1)return;let n=document.createElement(`div`);n.className=`pts`,n.textContent=(e.label?e.label+` `:``)+e.v,n.style.left=t.x*50+50+`%`,n.style.top=50-t.y*50+`%`,u7.append(n),_7++,setTimeout(()=>{n.remove(),_7--},900)}(e);else if(l7.event(e,Q),c7.play(e,f(b(e.x||0,y(l7.cx,Q.W),Q.W)/16,-.8,.8)),Q.mode!==`demo`){if(e.t===`wave`){uS(e.n);let t=c5[e.n];t&&!Q.lap&&cS(...t),rS()}if(e.t===`bosswarn`){uS(e.n,``,e.big?2.4:1.6,1);let t=c5[e.n];t&&cS(...t),c7.tense=1,rS()}e.t===`rest`&&(uS(e.n,`Catch your breath`,2),c7.tense=0),e.t===`wavedone`&&(e.clean||e.fast)&&uS(``,[e.clean?`No mounts lost`:``,e.fast?`Quick work`:``].filter(Boolean).join(`, `),1.1),e.t===`secret`&&(Z.found.push(e.id),cS(`nib`,`${e.name}! That goes in the soup.`),r7()),e.t===`chain`&&e.m>=4&&uS(`×${e.m}`,``,.6),e.t===`item`&&e.kind===`pie`&&cS(`corin`,`My pie! It wants my pie. Fly it over.`,6),e.t===`fed`&&!e.big&&cS(`nib`,`It ate the pepper! Good drake.`),e.t===`down`&&navigator.vibrate&&a9===`touch`&&navigator.vibrate(60),e.t===`bossdown`&&(c7.tense=0,pS(),e.how&&(Q.how=e.how)),e.t===`zone`&&Q.mode===`endless`&&(_S=1),e.t===`over`&&eC(e),e.t===`zoneclear`&&function(e){let t=e.lost===0?`Gold`:e.lost<3?`Silver`:`Bronze`,n={Gold:3,Silver:2,Bronze:1};(n[Z.medals[e.z]]||0)<n[t]&&(Z.medals[e.z]=t),Z.unlock=[...new Set([...Z.unlock,`zone`+(e.z+1)])],Z.zone=Math.max(Z.zone,Math.min(4,e.z+1)),pS(),r7(),setTimeout(()=>{if(f7!==`play`)return;f7=`result`;let n=async()=>{let t=Q.how||`fed`,n=e.z===4,r=async()=>{Q.nextZone(),await nS()};n&&Q.mode===`quest`?oS(t,()=>{Q.lap||(Z.unlock=[...new Set([...Z.unlock,`ending`,...Q.contUsed||Q.z0?[]:[`onecredit`]])],Z.tot.ends=(Z.tot.ends||0)+1),pS(),r7(),c7.theme(`win`),f7=`result`,h7=null,s9(t===`fed`?`The sky roads are free`:`The sky roads are open`,[$(`Fly on<small>Faster, by night</small>`,r),$(`Finish here`,()=>{mS(),_5.set(`auto`+t7.slot,null),aS(),d9(`title`)})],{html:`<p>Score ${Q.players[0].score.toLocaleString()} in ${hS(Q.stat.time)}.${Q.contUsed?``:` Flown on one credit.`} ${Z.found.length===5?`All five soup ingredients found. It was the best soup in the islands.`:`Soup ingredients found: ${Z.found.length} of 5.`}</p><p><b>Heron Knights. Produced by Jack Orville Rose Jr</b></p>`})}):Q.mode===`rush`&&n?eC({}):Q.mode===`quest`&&!Q.lap?oS(`z`+e.z,r):r()};s9(`${l[e.z].name} is clear`,[$(`On to the next`,n)],{html:`<p>${t} medal. Time ${hS(e.time)}. Mounts lost: ${e.lost}. Riders caught: ${Q.stat.catch}. Longest chain: ${Q.stat.chain}.</p>`}),h5.has(`bot`)&&setTimeout(n,50)},1500)}(e),e.t===`beat`&&pS()}}var _S=0;function eC(e){f7=`result`,c7.tense=0,h7=null;let t=Q.conts>0&&Q.mode!==`attack`&&!e.time&&!Q.won;t||mS();let n=()=>{t&&mS(),aS(),d9(`title`)};t||_5.set(`auto`+t7.slot,null),pS(),s9(e.time?`Time`:Q.mode===`rush`&&Q.phase===`clear`?`Every boss is down`:`Out of mounts`,[...t?[$(`Carry on<small>${Q.conts} left. Score starts over</small>`,()=>{Q.continue(),l7.zone(Q).then(g9)})]:[],$(`Try again`,()=>eS(Q.mode,Q.mode===`quest`?Q.z:0,t9)),$(`Title`,n)],{html:`<p>Score ${Q.players[0].score.toLocaleString()}. ${l[Q.z].name}, ${Q.w?.n||``}. Time ${hS(Q.stat.time)}. Longest chain ${Q.stat.chain}.</p>`}),h5.has(`bot`)&&t&&setTimeout(()=>{Q.continue(),l7.zone(Q).then(g9)},50)}var tC=e=>e===`play`||Q?.mode===`demo`&&[`menu`,`load`].includes(e);function nC(e){m7+=Math.min(.1,e),function(){let e=e=>t7.keys[e].some(e=>n9.has(e)&&!(t9&&e.startsWith(`Arrow`))),t=r9[0];t.x=f(+!!e(`right`)-!!e(`left`)+(t.px||0)+i9.x,-1,1),t.duck=e(`duck`)||!!t.pd||i9.duck||!!i9.f;let n=r9[1];t9&&(n.x=f(+!!n9.has(`ArrowRight`)-!!n9.has(`ArrowLeft`)+(n.px||0),-1,1),n.duck=n9.has(`ArrowDown`)||!!n.pd)}();let t=0;for(;m7>=so;){let e=Q.mode===`demo`||h5.has(`bot`)?[d7.step(Q,so),r9[1]]:r9;Q.step(so,e);for(let e of r9)e.flap=!1;if(m7-=so,t++,Q.mode===`demo`&&[`clear`,`over`].includes(Q.phase)){aS();break}if(f7===`result`)break}let n=Q.ev.splice(0);for(let e of n)gS(e);_S&&(_S=0,f7=`wait`,l7.zone(Q).then(()=>{c7.theme(l[Q.z].id),g9(),uS(l[Q.z].name)}))}var rC=()=>f7===`scene`?{who:oS.who,talk:1}:(f7===`menu`||f7===`load`)&&Q?.mode===`demo`?{who:`corin`,mount:Z.mount}:{};function iC(e){requestAnimationFrame(iC);let t=e-p7,n=Math.min(.1,t/1e3);if(p7=e,function(){let e=[...navigator.getGamepads?.()||[]].filter(Boolean);e.forEach((t,n)=>{let r=o9[t.index]||(o9[t.index]={}),i=e=>!!t.buttons[e]?.pressed,a=e=>{let t=i(e),n=t&&!r[e];return r[e]=t,n},o=Math.abs(t.axes[0])>.25?t.axes[0]:+!!i(15)-!!i(14),s=Math.abs(t.axes[1])>.5?t.axes[1]:+!!i(13)-!!i(12),c=t9&&e.length===1?1:Math.min(n,1),l=a(0),u=a(9),d=a(1);if((l||u||o||s)&&(a9=`pad`),f7===`play`){n===1&&!t9&&l&&iS();let e=r9[c];e.px=o,e.pd=s>.5,l&&(e.flap=!0),u&&h9()}else if(f7===`scene`)l&&oS.next(),(d||u)&&oS.next(!0);else{let e=s<-.5?`Up`:s>.5?`Down`:o<-.5?`Left`:o>.5?`Right`:``;e&&e!==r.d&&c9(e),r.d=e,l&&document.activeElement?.click?.(),d&&f9(),u&&f7===`pause`&&g9()}})}(),Q&&f7!==`wait`&&!h5.has(`hold`)){if(tC(f7)&&nC(n),f7===`play`){fS();let e=Q.foes.length;!Q.boss&&Q.phase===`wave`&&(c7.tense=f(e/5,.2,.9))}Q&&l7.L&&(l7.draw(Q,n,m7/so,rC()),l7.tune(t))}}(async()=>{try{let e=0;await l7.load(()=>{m5(`#load i`).style.width=Math.min(100,++e/46*100)+`%`}),d7=new ee(+h5.get(`bot`)||.95),h5.has(`zone`)?(Z.zone=4,await eS(h5.get(`mode`)||`quest`,+h5.get(`zone`)),h5.get(`lap`)&&(Q.lap=+h5.get(`lap`),await l7.zone(Q))):(await aS(),d9(`title`)),m5(`#load`).style.opacity=0,setTimeout(()=>m5(`#load`).remove(),500),p7=performance.now(),requestAnimationFrame(iC),window.__hk={get g(){return Q},view:l7,step(e,t=1){for(let t=0;t<e/so&&(m7=so+1e-9,nC(0),f7===`play`||f7===`menu`);t++);return t&&(l7.first=1,l7.draw(Q,1/60,1,rC()),l7.draw(Q,1/60,1,rC()),e9=``,f7===`play`&&fS()),{st:f7,z:Q.z,w:Q.w?.n,ph:Q.phase,foes:Q.foes.length,lost:Q.stat.lost,s:Q.players[0].score}},show:d9,set:t7,prof:Z,scene(e,t){oS(e,()=>{});for(let e=0;e<t;e++)oS.next()},get state(){return f7}},window.__ok=1}catch(e){console.error(e),m5(`#load`).innerHTML=`<b>Heron Knights could not start</b><p style="font:500 18px Alegreya Sans">`+e.message+`</p>`}})();