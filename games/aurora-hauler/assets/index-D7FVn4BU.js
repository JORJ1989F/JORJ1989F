(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var u={step:1/120,rover:{cruise:10,fast:14.5,slow:6.5,accel:62,jumpT:.36,jumpH:3.2,fall:1.12,cut:.42,slam:46,coyote:.09,buffer:.12,half:.85,shot:.58,top:1.42,duckTop:.92,foot:.32,grace:.45,invuln:1.8,back:.75},view:{ahead:19,behind:8,top:11.5,offFast:4.2,offSlow:-2.6,offRate:4.6},gun:{rate:8,speed:40,up:36,range:25,air:2,muzzleY:1,muzzleX:1.5,turretX:-.1,turretY:1.75},chain:{hold:2,per:5,max:8},power:{every:48,max:3},score:{checkpoint:1e3,zone:3e3,parSec:100,spark:10,crater:50,mitten:2500,secret:5e3,noHit:2e3,life:6e4,finish:25e3},wind:3.4,geyser:29},as={easy:{name:`Easy`,lives:6,conts:9,hull:3,fire:1.55,shot:.78,warn:1.35,hp:.75,lead:0,rescue:1,power:.7,count:.75,score:.6,line:`Three hits, soft landings, slower fire.`},normal:{name:`Normal`,lives:5,conts:3,hull:2,fire:1,shot:1,warn:1,hp:1,lead:0,rescue:0,power:1,count:1,score:1,line:`Two hits between checkpoints.`},hard:{name:`Hard`,lives:4,conts:2,hull:2,fire:.76,shot:1.15,warn:.85,hp:1.1,lead:1,rescue:0,power:1.15,count:1.25,score:1.6,line:`Faster fire. They aim where you are going.`},brutal:{name:`Brutal`,lives:3,conts:0,hull:1,fire:.85,shot:1.12,warn:.8,hp:1.1,lead:1,rescue:0,power:1.3,count:1.2,score:2.5,brutal:1,line:`One hit. They fire back when they break and keep the umbrellas up longer.`}},uf={twin:{name:`Twin`,line:`One ahead, one up. Never lets you down.`},wide:{name:`Wide`,line:`Fans out ahead and overhead.`},lance:{name:`Lance`,line:`Slow, heavy, goes through everything.`},seek:{name:`Seeker`,line:`Up shots turn toward trouble.`}},ph={six:{name:`Rover Six`,line:`Balanced. The one with the good heater.`,jump:1,fast:1,slow:1,hull:0},nine:{name:`Rover Nine`,line:`Jumps higher and runs faster. One less hit.`,jump:1.16,fast:1.12,slow:1,hull:-1,need:`Finish the haul`},four:{name:`Old Four`,line:`Heavy. One extra hit, lower jump, brakes hard.`,jump:.93,fast:.94,slow:.72,hull:1,need:`Find 13 mittens`}},i=[[`Ember`,`#e8572a`,0],[`Glacier`,`#5fa8c4`,3],[`Lichen`,`#8fa04a`,6],[`Bone`,`#d9d2c0`,9],[`Night`,`#2a3440`,13],[`Beet`,`#8d2f4c`,17],[`Aurora`,`#2fae83`,21],[`Gold`,`#cf9a2f`,26]],a=[`Landing Base`,`Crater Field`,`Ice Bridge`,`Drone Ridge`,`Polar Dome`],o=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,s=e=>e<20?Math.floor(e/5):4,c=[0,5,10,15,20],l=[4,9,14,19,25],e=(e,t,n,r)=>({n:e,road:t,foes:n,say:r}),d=[{name:`Roll Out`,waves:[e(`One hole, one rock`,`26 c3 18 r 16 c3 | 14 r 15 c3.4 13 r | 13 c3 13 c3.4 12 | M3.6 r 16 c3.5 14`,`34:flake*2 80:flake*3 128:flake*3`,`A.0`),e(`Up and ahead`,`12 r 11 c3.5 13 r | 11 c4 15 r 9 | 12 r 10 r 13 c4 | 12 c3 8 c3 13`,`8:flake*3 46:flake*4 92:dart*1 124:flake*3`)]},{name:`Low Gantry`,waves:[e(`Heads down`,`18 g 18 g | 13 r 13 g 13 c3.5 | 12 g 13 r 13 g M1 | 13 c4 14 g`,`22:flake*3 70:dart*2 118:flake*4`,`B.0`),e(`Duck, then jump`,`13 g 11 c4 12 | 12 r 12 g 12 r | g 12 c4 13 g | 12 c3.4 9 r 12 g`,`10:flake*4 56:spitter*1 90:dart*2 126:flake*4`)]},{name:`Cargo Lifts`,rest:1,mini:`nine`,waves:[e(`All aboard`,`16 [ 2 p7u 2.4 ] 15 r | 12 [ 2 p6u 2 p6u 2 ] 13 | 12 r 12 [ 2 p5u M4.5 2 p6u 2 ] | 14 g 13 c4`,`30:flake*3 78:kettle*1 118:flake*4`,`C.0`)]},{name:`Fuel Lines`,waves:[e(`Hot pipes`,`15 f 13 f | 12 f 10 c4 13 r | 12 g 11 f 13 c4 | 12 R M4.6 13 f 10 r`,`14:flake*4 54:kettle*1 86:dart*3`,`D.0`),e(`Shift change`,`13 c4 11 f 12 | 12 R 13 g 12 f | 12 f 9 f 13 X | 12 [ 2 p6u 2 p6u 2 ] 13`,`10:spitter*1 40:flake*5 84:kettle*2 120:dart*3`)]},{name:`Crane Yard`,boss:`gantry`,waves:[e(`Night shift`,`13 c4.5 11 g 11 c4 | 12 r 9 r 11 f | 13 R 11 c4.5 M3.8 12 g | 12 f 10 g 11 c4`,`8:flake*5 44:dart*3 78:kettle*2 112:spitter*2`,`E.0`)]},{name:`Soft Ground`,waves:[e(`Holes on holes`,`18 c4 8 c4 13 | 11 c5 12 c3.5 8 c3.5 | 12 u2 10 c5 12 d2 | 12 c3 7 c3 7 c3 M3.4 12`,`16:flake*4 60:hopper*2 100:dart*3`,`F.0`),e(`Things that hop`,`12 c5 13 R | 12 r 9 c5 13 | 12 c4 8 r 12 | 13 c5.5 14`,`8:hopper*2 40:flake*5 78:hopper*3 116:kettle*2`)]},{name:`Steam`,waves:[e(`Up you go`,`20 y 4 c9 16 | 14 r 12 y M7.4 4 c9 15 | 13 c5 12 y 4 c10 14`,`26:flake*3 70:flake*5 112:kettle*1`,`G.0`),e(`Steam and stone`,`12 R 12 y 4 c9 14 | 13 c5 11 R 12 | 13 y 4 c10 13 r 12`,`10:hopper*2 46:flake*5 88:dart*4 128:hopper*2`)]},{name:`Parasols`,rest:1,mini:`crab`,waves:[e(`Cover for each other`,`14 c5 13 r | 12 r 10 c5 13 | 13 c4 8 c4 M3.6 13 | 12 R 13 c5`,`14:parasol*1 18:flake*4 62:parasol*2 66:kettle*2 110:parasol*1 112:flake*5`,`H.0`)]},{name:`Boulder Roll`,waves:[e(`Snowballs`,`14 r 13 c5 | 13 u2 12 r 11 d2 | 13 c5 13 c4 | 12 c5 M4 13 r`,`10:roller*1 34:roller*2 70:roller*2 90:flake*4 116:roller*2`,`I.0`),e(`Under cover`,`12 c5 12 X 12 | 13 y 4 c10 14 | 12 R 11 c5 12 | 13 c4 8 c4 13`,`8:parasol*2 12:spitter*2 54:roller*2 82:flake*6 118:parasol*1 121:kettle*2`)]},{name:`Deep Hole`,boss:`auger`,waves:[e(`The ground hums`,`13 c5.5 11 c5 | 12 y 4 c11 14 | 13 R 10 c5.5 M4 12 | 12 c4 7 c4 7 c4 12`,`8:hopper*3 40:flake*6 74:roller*2 104:parasol*2 108:dart*4`,`J.0`)]},{name:`First Span`,waves:[e(`Mind the gap`,`18 k4 13 k4 | 12 [ 3 p8 3 p8 3 ] 13 | 12 k5 13 i 12 | 12 [ 3 p7 M3.6 3 p7 3 ] 13`,`22:flake*4 62:dart*3 100:flake*5`,`K.0`),e(`Thin ice`,`12 [ 3 p8c 3 p8c 3 ] 13 | 12 k5 11 i 12 | 13 [ 3 p7c 3 p7c 3 p7c 3 ] 13`,`12:flake*5 52:kettle*1 88:dart*3`)]},{name:`Icicle Row`,waves:[e(`Shoot the ceiling`,`14 i 8 i 13 | 12 k4 10 i 7 i 12 | 11 i 9 k5 M4 12 i | 13 i 6 i 6 i 13`,`18:tether*1 58:flake*5 98:tether*1`,`L.0`),e(`Trip wire`,`13 k5 12 i 11 | 12 [ 3 p8 3 p8 3 ] 12 | 13 i 10 k5 13 | 12 s 13 i 12`,`8:tether*1 38:tether*1 66:flake*6 104:tether*2`)]},{name:`Loose Slabs`,rest:1,mini:`hook`,waves:[e(`They swing`,`14 [ 3 p7u 3 p7u 3 ] 13 | 12 [ 3 p6u 3 p6u M4.6 3 p6u 3 ] 13 | 12 k5 11 i 9 i 12`,`16:flake*5 56:tether*1 92:dart*4`,`M.0`)]},{name:`Breaking Up`,waves:[e(`Keep moving`,`12 [ 3 p6c 3 p6c 3 p6c 3 ] 12 | 12 i 8 k5 12 | 11 [ 3 p5c 3 p5c 3 p5c 3 p5c 3 ] 12 | 13 k5 M4.2 9 k4 12`,`10:flake*5 48:moth*4 84:tether*1 112:flake*6`,`N.0`),e(`Nothing under us`,`12 [ 3 p6u 3 p6c 3 p6u 3 ] 12 | 12 X 11 i 8 i 12 | 12 [ 3.5 p6c 3.5 p6c 3.5 ] 13`,`8:tether*1 40:moth*5 74:dart*4 108:tether*2`)]},{name:`The Long Cut`,boss:`shear`,waves:[e(`Last of the bridge`,`12 k5 9 k5 12 | 12 [ 3.5 p6u 3 p6c 3.5 ] 12 | 12 i 7 s 9 i M3.6 12 | 12 [ 3 p5c 3 p5c 3 p5c 3 ] 13`,`8:tether*2 42:flake*6 76:moth*5 104:kettle*2`,`O.0`)]},{name:`Thin Air`,waves:[e(`They found us`,`16 c5 12 r 11 | 12 u2 11 R 12 | 12 c5 9 r M3.4 12 | 12 d2 12 c5 11 r`,`14:lancer*1 48:flake*6 84:lancer*1 90:dart*4 122:flake*6`,`P.0`),e(`Red lines`,`12 r 11 c5 12 | 12 R 12 c5 11 | 13 g 11 c5 12 | 12 c4 8 c4 12`,`8:lancer*1 34:moth*5 62:lancer*2 100:flake*7 124:spitter*2`)]},{name:`Pylons`,waves:[e(`Light it up`,`20 P 14 r 12 | 12 c5 13 P 13 | 12 r 12 P 12 c5 M4 11`,`10:flake*6 16:spitter*2 50:lancer*1 54:moth*6 92:kettle*3 96:dart*5`,`Q.0`),e(`Save it`,`12 c5 11 r 12 P 11 | 12 R 11 c5 12 | 12 P 12 c5 9 r 12 | 12 u2 12 d2 11 c5`,`8:lancer*2 34:flake*7 66:moth*6 88:spitter*2 104:lancer*2`)]},{name:`Crossfire`,rest:1,mini:`twins`,waves:[e(`Above and ahead`,`13 c5 10 P 12 | 12 r 9 r 11 c5 | 12 R 11 c5 M4 12 | 12 P 11 c5 9 r 11`,`8:parasol*2 10:lancer*1 44:flake*7 48:spitter*2 86:kettle*3 90:lancer*2 122:moth*6`,`R.0`)]},{name:`Radio Silence`,waves:[e(`No voice`,`14 c5 11 r 12 | 12 c4 7 c4 12 P 11 | 12 X 12 c5.5 12 | 12 g 10 c5 11 r 11`,`12:moth*6 42:lancer*2 80:flake*8 112:roller*2`,`S.0`),e(`Only the guns`,`12 R 10 c5.5 11 | 12 P 9 r 9 c5 12 | 12 c5 8 c4 M3.6 12 | 12 r 7 r 11 c5.5 12`,`6:lancer*2 38:parasol*2 41:kettle*3 74:dart*6 104:spitter*3 108:moth*6`)]},{name:`The Nest`,boss:`rookery`,waves:[e(`Under the nest`,`12 c5.5 10 P 11 | 12 r 8 c5 12 | 12 R 9 c5.5 M4 11 | 12 P 9 c5 8 c4 12`,`6:flake*8 34:lancer*2 62:dart*6 90:moth*8 112:lancer*2`,`T.0`)]},{name:`Whiteout`,waves:[e(`Follow the lamps`,`18 w+ 4 c5 13 c5 | 12 r 12 k6 13 | 12 c5 11 s 12 | 12 k6 M4.4 13 r w0`,`16:flake*6 54:hopper*3 90:roller*2 118:kettle*2`,`U.0`)]},{name:`Headwind`,waves:[e(`It pushes back`,`14 w- 5 c4 13 c4.4 12 | 12 i 10 c4.4 12 | 12 y 4 c8 14 | 12 c4 9 r M3.2 12 w0`,`14:dart*4 48:tether*1 78:flake*7 110:lancer*1`,`V.0`)]},{name:`Old Tracks`,rest:1,mini:`four`,waves:[e(`Somebody was here`,`13 w+ 3 c6 13 R | 12 [ 3.5 p6c 3.5 p6u 3.5 ] 13 | 12 g 11 k6 M4.4 12 | 12 s 11 c6 12 w0`,`10:hopper*3 44:parasol*2 47:spitter*2 82:roller*2 112:moth*6`,`W.0`)]},{name:`All Together`,waves:[e(`Everybody`,`12 c5.5 10 f 11 | 12 y 4 c10 13 | 12 X 11 i 9 k5 12 | 12 P 11 g 11 c5`,`6:lancer*1 10:flake*6 44:tether*1 70:parasol*2 73:kettle*3 104:moth*6`,`X.0`),e(`And again`,`12 w- 3 c4.4 10 r 11 | 12 [ 3 p6u 3 p6c 3 ] 12 | 12 i 7 i 9 k4.4 M3.4 12 | 12 P 10 c4.4 9 s 12 w0`,`6:hopper*3 36:lancer*2 68:dart*6 98:flake*8`)]},{name:`Inner Ring`,waves:[e(`The wall opens`,`12 g 9 g 11 c5.5 | 12 f 8 f 10 k5.5 12 | 12 [ 3.5 p5u 3.5 p5u 3.5 p5u 3.5 ] 12 | 12 G 12 P 11 c5.5 M4 12`,`6:parasol*2 9:lancer*2 46:moth*8 80:roller*3 108:flake*8`,`Y.0`),e(`Closer`,`12 c5.5 7 c4 11 | 12 G 11 f 10 c5.5 | 12 y 4 c11 13 | 12 R 9 k5.5 11 g`,`6:spitter*3 36:dart*6 66:tether*2 96:lancer*2 100:kettle*3`)]},{name:`The Dome`,boss:`warden`,waves:[e(`Last mile`,`12 c5.5 9 r 10 k5 12 | 12 P 11 c5.5 11 | 12 [ 3.5 p6c 3.5 p6c M4 3.5 ] 12`,`6:flake*8 36:lancer*2 40:moth*6 78:dart*6`,`Z.0`)]}],f=[{name:`Lights Out`,waves:[e(`Cold start`,`18 c5 9 g 12 | 11 f 8 c5 11 | 11 r 8 r 8 r M3.4 11 | 11 G 12 c5`,`10:dart*4 44:hopper*3 84:flake*8 112:tether*1`),e(`Loaders`,`11 [ 3 p6u 3 p6u 3 ] 12 | 11 R 9 f 10 c5 | 11 g 8 c5 11 | 12 f 7 f 7 f 11`,`6:spitter*3 40:kettle*3 78:parasol*2 80:flake*6`)]},{name:`Bar Room`,waves:[e(`Up, down, up`,`11 g 8 c5 9 g | 11 G 10 G 11 | 11 c5 8 g M1 9 c4 11 | 11 g 7 r 8 g`,`6:flake*7 42:moth*6 82:dart*6`),e(`Loose freight`,`11 R 8 c5 11 | 11 G 9 c5.5 11 | 11 f 8 g 9 f | 12 r 7 c5 8 r 11`,`6:roller*3 38:roller*3 74:lancer*1 104:flake*8`)]},{name:`Night Lifts`,rest:1,mini:`nine`,waves:[e(`Moving floor`,`11 [ 3 p5u 3 p5u 3 p5u 3 ] 12 | 11 [ 3.5 p5c M4 3.5 p6u 3.5 ] 12 | 11 f 8 [ 3 p5u 3 p5u 3 ] 12`,`8:dart*5 46:tether*2 84:kettle*3`)]},{name:`Hot and Cold`,waves:[e(`Vents`,`11 f 7 c5 8 f 11 | 11 y 4 c10 12 f 11 | 11 X 9 f 8 c5 11 | 11 f 6 f 9 g M1 11`,`6:hopper*4 40:flake*8 76:spitter*3 104:dart*6`),e(`Red lines`,`11 c5.5 9 G 11 | 11 r 7 f 9 c5 | 11 R 8 c5.5 11 | 11 g 8 f 8 g`,`6:lancer*2 40:parasol*2 42:kettle*3 80:lancer*2`)]},{name:`Crane Yard, Again`,boss:`gantry`,waves:[e(`Everything moves`,`11 G 9 c5.5 11 | 11 [ 3.5 p5u 3.5 p5c 3.5 ] 11 | 11 f 7 g 8 c5.5 M4 11`,`6:flake*8 36:moth*8 74:dart*6`)]},{name:`Hollow Ground`,waves:[e(`More hole than road`,`11 c5 6.5 c5 11 | 11 c4 6 c4 6 c4 M3.6 11 | 11 c6 10 c6 11 | 11 u2 9 c5.5 9 d2`,`6:hopper*4 40:flake*8 76:tether*1 96:hopper*4`),e(`Hop to it`,`11 R 8 c6 11 | 11 k5 7 c5 11 | 11 c5.5 9 s 11 | 11 r 6 r 8 c5.5`,`6:hopper*4 38:lancer*1 72:roller*3 100:hopper*4`)]},{name:`Double Steam`,waves:[e(`Twice up`,`13 y 4 c10 10 y 4 c10 13 | 11 c5.5 9 y M7.6 4 c11 12 | 11 s 10 y 4 c11 12`,`8:flake*8 50:moth*8 92:flake*8`),e(`Aim from up there`,`11 y 4 c11 12 R 10 | 11 c5.5 8 r 11 | 11 y 4 c10 11 c5 11`,`6:parasol*3 9:kettle*3 52:dart*7 90:parasol*2 92:flake*8`)]},{name:`Closed Umbrellas`,rest:1,mini:`crab`,waves:[e(`Three deep`,`11 c5.5 9 r 10 | 11 c5 6.5 c4 11 | 11 R 8 c5.5 M4 11 | 11 s 8 c5.5 11`,`6:parasol*3 8:spitter*3 48:parasol*2 50:lancer*2 90:parasol*3 92:kettle*4`)]},{name:`Avalanche`,waves:[e(`Downhill`,`11 d2 9 c5 11 | 11 c5.5 9 c5 11 | 11 d2 9 r 8 c5 | 11 u2 u2 9 c5.5 M4 11`,`4:roller*3 26:roller*3 56:roller*3 86:roller*4 108:dart*5`),e(`Under it`,`11 X 8 c5.5 11 | 11 y 4 c11 12 | 11 B 11 c5 11 | 11 c5 7 r 7 c4`,`6:roller*3 36:parasol*2 38:flake*8 74:roller*3 100:lancer*2`)]},{name:`Deeper Hole`,boss:`auger`,waves:[e(`It heard us`,`11 c6 8 c5 11 | 11 y 4 c11 9 c5 11 | 11 c4 5.5 c4 5.5 c4 M3.6 11`,`6:hopper*4 34:tether*2 74:flake*9`)]},{name:`Black Span`,waves:[e(`No rail`,`11 [ 3.5 p6 3.5 p5 3.5 p6 3.5 ] 11 | 11 k6 8 k5 11 | 11 [ 3.5 p5c 3.5 p5c 3.5 p5c M4 3.5 ] 11`,`6:tether*1 38:dart*6 78:moth*8`),e(`Thin as paper`,`11 [ 3.5 p5c 3.5 p5u 3.5 p5c 3.5 ] 11 | 11 i 6 k5.5 9 i 11 | 11 k5.5 7 k5 11`,`6:flake*8 40:tether*2 78:lancer*1`)]},{name:`Teeth`,waves:[e(`Up and under`,`11 i 5 i 5 i 5 i 11 | 11 s 7 i 7 s 11 | 11 k5.5 7 i 6 k5 M4 11 | 11 g 8 i 7 k5 11`,`6:tether*2 44:moth*8 84:tether*2`),e(`Wire and glass`,`11 k6 8 i 6 i 11 | 11 [ 3.5 p6u 3.5 p6c 3.5 ] 11 | 11 s 7 s 8 k5.5 11`,`6:tether*2 36:tether*2 70:dart*7 98:tether*2`)]},{name:`Pendulums`,rest:1,mini:`hook`,waves:[e(`Swing time`,`11 [ 3.5 p5u 3.5 p5u 3.5 p5u 3.5 ] 11 | 11 [ 4 p6u 4 p6u M4.8 4 ] 11 | 11 i 6 k6 9 i 11`,`6:flake*9 44:lancer*2 80:tether*2`)]},{name:`Freefall`,waves:[e(`Do not stop`,`11 [ 3.5 p4.5c 3.5 p4.5c 3.5 p4.5c 3.5 p4.5c 3.5 ] 11 | 11 k6 7 k5.5 11 | 11 [ 3.5 p5c 3.5 p5u 3.5 p5c M4 3.5 ] 11`,`6:moth*8 44:flake*9 84:moth*8`),e(`Glass road`,`11 X 8 k6 11 | 11 [ 4 p5c 4 p5c 4 ] 11 | 11 i 5 i 7 k5.5 11 | 11 [ 3.5 p5u 3.5 p5c 3.5 ] 11`,`6:tether*2 38:dart*7 72:lancer*2 100:kettle*3`)]},{name:`The Longer Cut`,boss:`shear`,waves:[e(`End of the line`,`11 k6 7 k6 11 | 11 [ 4 p5c 3.5 p5u 4 ] 11 | 11 s 7 i 6 k5.5 M4 11`,`6:tether*2 34:moth*8 70:flake*9`)]},{name:`Thinner Air`,waves:[e(`Red room`,`11 c5.5 8 r 10 | 11 g 8 c5.5 11 | 11 R 8 c6 11 | 11 P 9 c5 8 r M3.2 11`,`4:lancer*3 40:lancer*2 44:moth*8 86:lancer*3`),e(`Both hands`,`11 c6 8 g 10 | 11 r 6 c5 11 | 11 P 9 c6 11 | 11 u2 9 c5.5 10 d2`,`4:spitter*3 6:flake*9 44:dart*7 80:parasol*3 82:lancer*2`)]},{name:`Dead Pylons`,waves:[e(`One of three works`,`11 P 10 c6 11 | 11 r 7 c5.5 11 | 11 c5.5 8 P 9 r M3.2 11 | 11 R 8 c6 11`,`4:moth*9 34:lancer*3 68:kettle*4 70:flake*9`),e(`Use it well`,`11 c6 7 c4 11 | 11 P 9 g 9 c5.5 | 11 r 6 r 8 c6 11`,`4:dart*8 36:lancer*3 40:moth*8 82:spitter*3 84:flake*9`)]},{name:`Shooting Gallery`,rest:1,mini:`twins`,waves:[e(`Every side`,`11 c6 8 P 10 | 11 g 7 c5.5 11 | 11 r 6 c5 7 r 10 | 11 P 9 c6 M4.2 11`,`4:lancer*3 8:parasol*3 40:roller*3 44:moth*9 86:dart*8 90:lancer*2`)]},{name:`Static`,waves:[e(`Nobody listening`,`11 c6 7 r 10 | 11 X 9 c5.5 11 | 11 P 8 c5.5 7 r | 11 g 7 g 8 c6 11`,`4:hopper*4 32:lancer*3 66:flake*9 70:tether*2 100:moth*9`),e(`Louder`,`11 R 7 c6 11 | 11 c5 6.5 c5 M3.8 11 | 11 P 8 r 7 c6 11`,`4:lancer*3 36:parasol*3 38:kettle*4 78:dart*8`)]},{name:`The Second Nest`,boss:`rookery`,waves:[e(`Egg season`,`11 c6 8 P 10 | 11 r 6 c6 11 | 11 c5 6.5 c5 M3.8 9 P 11`,`4:moth*9 34:flake*9 38:lancer*3 80:dart*8`)]},{name:`Black Wind`,waves:[e(`Pushed`,`13 w+ 3 c6.5 11 k6 11 | 11 r 9 c6 12 | 11 [ 4 p6c 4 p6u M4.8 4 ] 12 | 11 k6 9 s 12 w0`,`6:roller*3 40:lancer*2 76:hopper*4 80:flake*9`)]},{name:`Dead Ahead`,waves:[e(`Pulled`,`13 w- 3 c4.4 8 c4 11 | 11 i 6 i 7 k4.4 11 | 11 y 4 c8.6 9 r 11 | 11 G 10 c4.4 M3.2 11 w0`,`6:dart*7 40:tether*2 78:lancer*3`)]},{name:`Older Tracks`,rest:1,mini:`four`,waves:[e(`They never left`,`12 w+ 3 c6.5 9 R 11 | 11 [ 4 p5u 4 p5c 4 p5u 4 ] 12 | 11 f 8 k6 M4.6 11 g 11 w0`,`4:hopper*4 38:parasol*3 41:spitter*3 78:moth*9`)]},{name:`All At Once`,waves:[e(`The lot`,`11 c6 7 f 9 g 10 | 11 y 4 c11 9 i 11 | 11 X 8 k6 8 s 11 | 11 P 9 G 9 c5.5`,`4:lancer*2 6:flake*9 40:tether*2 72:parasol*3 74:kettle*4 104:moth*9`),e(`Second helping`,`12 w- 3 c4.4 7 r 10 | 11 [ 3 p5u 3 p5c 3 ] 11 | 11 P 8 c4.4 8 i M3 11 | 11 s 7 k4.4 9 g 11 w0`,`4:roller*3 34:lancer*3 66:dart*8 94:hopper*4`)]},{name:`Innermost Ring`,waves:[e(`Machine room`,`11 G 8 G 9 c6 | 11 f 6 f 7 f 9 k5.5 11 | 11 [ 4 p5u 4 p5u 4 p5u 4 ] 11`,`4:parasol*3 6:lancer*2 44:moth*9 80:roller*4`),e(`One door left`,`11 P 8 c6 7 c4 M3.6 10 | 11 g 6 g 8 k6 11 | 11 y 4 c11 9 R 11`,`4:spitter*3 34:dart*8 38:tether*2 78:lancer*3 80:flake*9`)]},{name:`The Dome at Night`,boss:`warden`,waves:[e(`Again, then`,`11 c6 7 r 8 k6 11 | 11 P 8 c6 8 g 10 | 11 [ 4 p5c 4 p5u M4.6 4 p5c 4 ] 12`,`4:flake*9 34:lancer*3 38:moth*9 78:dart*8`)]}],p={gantry:[`16 c3.6 | 15 r | 17`,`15 r | 18 | 17 r`,`13 c4.4 | 14 r | 15 c4`],auger:[`17 c4 | 16 r | 18`,`15 c5 | 15 | 16 c4`,`15 r | 14 c4.5 | 16`],shear:[`17 r | 20 | 18 i`,`15 [ 3 p8c 3 p8c 3 ] | 16 k4 | 18`,`17 r | 20 | 18 s`],rookery:[`16 P | 15 c4.4 | 16 r`,`15 P 8 | 14 c5 | 15 r`,`15 c4.4 | 15 P | 15 r`],warden:[`16 c4.6 | 17 r | 18`,`15 k5 | 16 | 16 P`,`15 c4.6 | 15 s | 16 P`],nine:[`14 c4 | 15 r | 14 c4.4`],crab:[`16 c4.4 | 15 | 16 r`],hook:[`16 r | 17 | 16 i`],twins:[`16 P | 15 c4.4 | 15 r`],four:[`14 c5 | 15 r | 14 k5`]},m=(e,t,n)=>e<t?t:e>n?n:e,h=(e,t,n)=>e+(t-e)*n,g=Math.PI*2,_=(e,t,n)=>{let r=m((n-e)/(t-e),0,1);return r*r*(3-2*r)},v=class{constructor(e=1){this.s=e>>>0||1}f(){let e=(this.s+=0x6d2b79f5)|0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}r(e,t){return e+(t-e)*this.f()}i(e,t){return Math.floor(this.r(e,t+1))}pick(e){return e[Math.floor(this.f()*e.length)]}mix(e){e=e.slice();for(let t=e.length-1;t>0;t--){let n=Math.floor(this.f()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}},y=(e,t,n,r,i,a,o)=>{let s=e-m(e,r,a),c=t-m(t,i,o);return s*s+c*c<n*n},b=1,x=class{constructor(){this.elev=[{x:-400,y:0}],this.gaps=[],this.slabs=[],this.props=[],this.winds=[],this.end=-60,this.y=0,this.t=0,this.v=0}base(e){let t=this.elev,n=t.length-1;for(;n>0&&t[n].x>e;)n--;let r=t[n],i=t[n+1];return i?r.y+(i.y-r.y)*_(r.x,i.x,e):r.y}gapAt(e){for(let t of this.gaps)if(e>t.x0&&e<t.x1)return t;return null}slabY(e,t=this.t){return e.y0+(e.mv?Math.sin(t*g/e.per+e.ph)*e.amp:0)-e.fall}under(e,t=0){let n=this.gapAt(e);if(!n||e<n.x0+t||e>n.x1-t)return{y:this.base(e),slab:null,gap:null};for(let n of this.slabs)if(e>n.x0-t&&e<n.x1+t&&n.fall<3)return{y:this.slabY(n),slab:n,gap:null};return{y:-99,slab:null,gap:n}}add(e,t,n={}){let r={id:b++,kind:e,x:t,y:this.base(t),t:0,dead:0,...n};return this.props.push(r),r}parts(e,t,n){let r=e.split(`|`).map(e=>e.trim().split(/\s+/));return n?r:[r.shift(),...t.mix(r)]}lay(e,t,n=!0,r={}){let i=this.end,a=null,o=null;r.whole&&(e=t.pick(e.split(`|`)),n=!0);let s=this.parts(e,t,n),c=n?0:.16;for(let e of s)for(let s of e){s.includes(`/`)&&(s=t.pick(s.split(`/`)));let e=s[0],l=parseFloat(s.slice(1))||0;if(/\d/.test(e)){let e=parseFloat(s);i+=a?e:e*(1+t.r(-c,c))+(n?0:.6)}else switch(e){case`c`:case`k`:{let n={id:b++,x0:i,x1:i+l,kind:e===`c`?`crater`:`crack`,seed:t.i(1,9999),y:this.y};this.gaps.push(n),o=n,t.f()<.6&&this.arc(n,r),i+=l;break}case`[`:a={id:b++,x0:i,x1:i,kind:`void`,seed:t.i(1,9999),y:this.y},this.gaps.push(a);break;case`]`:a.x1=i,o=a,a=null;break;case`p`:{let e=s.includes(`u`),n=s.includes(`c`),r={id:b++,x0:i,x1:i+l,y0:this.y+(e?.15:0),mv:e,amp:e?.95:0,per:e?3.1:1,ph:t.f()*g,crumble:n,on:0,fall:0,fv:0,seed:t.i(1,9999)};if(this.slabs.push(r),t.f()<.7)for(let e=0;e<3;e++)this.add(`spark`,i+l*(.25+e*.25),{y:this.y+1.2,slab:r});i+=l;break}case`u`:case`d`:this.elev.push({x:i,y:this.y}),this.y+=e===`u`?l:-l,i+=l*4.5,this.elev.push({x:i,y:this.y});break;case`r`:this.add(`rock`,i,{r:.55,h:.95,hp:1,seed:t.i(1,999)});break;case`R`:this.add(`boulder`,i,{r:.8,h:1.45,hp:3,seed:t.i(1,999)});break;case`B`:this.add(`big`,i,{r:1.15,h:2.2,hp:7,seed:t.i(1,999)});break;case`X`:this.add(`secret`,i,{r:.8,h:1.45,hp:3,seed:t.i(1,999)});break;case`g`:this.add(`bar`,i,{y0:1.18});break;case`G`:this.add(`bar`,i,{y0:1.18,mv:1,per:2.6,ph:t.f()*g});break;case`s`:this.add(`spike`,i,{r:.6,h:1,hp:2,grow:1});break;case`y`:this.add(`geyser`,i,{cd:0});{let e=u.geyser;for(let t=1;t<=7;t++){let n=t*.135;this.add(`spark`,i+n*10,{y:this.y+e*n-49.4*n*n*.5+.8})}}break;case`f`:this.add(`vent`,i,{per:1.9,ph:t.f()*1.9,h:1.25,r:.42});break;case`m`:this.add(`mine`,i,{r:.5,h:.8,hp:1});break;case`i`:this.add(`icicle`,i,{y:this.y+9.2,r:.55,hp:2,vy:0,st:0});break;case`P`:this.add(`pylon`,i,{hp:6,h:4.6,z:0});break;case`w`:this.winds.push({x:i,w:s[1]===`+`?1:s[1]===`-`?-1:0});break;case`M`:r.noMitten||this.add(`mitten`,i-(o&&i-o.x1<.1&&o.kind!==`void`?(o.x1-o.x0)/2:0),{y:this.y+l,seg:r.seg})}}return this.elev.push({x:i,y:this.y}),this.end=i,i}arc(e){let t=(e.x0+e.x1)/2;for(let n=0;n<5;n++){let r=(n/4-.5)*2;this.add(`spark`,t+r*(e.x1-e.x0)*.55,{y:e.y+1+2.5*(1-r*r)})}}flat(e){return this.end+=e,this.elev.push({x:this.end,y:this.y}),this.end}wind(e){let t=0;for(let n of this.winds)n.x<=e&&(t=n.w);return t}step(e){this.t+=e;for(let t of this.slabs)t.on>0&&(t.on+=e,t.on>.55&&(t.fv+=30*e,t.fall+=t.fv*e))}prune(e){let t=e-60;for(this.gaps.length&&this.gaps[0].x1<t&&this.gaps.shift(),this.slabs.length&&this.slabs[0].x1<t&&this.slabs.shift(),this.props.length>40&&(this.props=this.props.filter(e=>e.x>t&&!(e.dead>1)));this.elev.length>3&&this.elev[1].x<t;)this.elev.shift()}},S={flake:{hp:1,r:.62,pts:100,fly:1,name:`Flake`},dart:{hp:1,r:.5,pts:150,fly:1,name:`Dart`},kettle:{hp:4,r:.95,pts:300,fly:1,name:`Kettle`},parasol:{hp:5,r:.8,pts:350,fly:1,name:`Parasol`},spitter:{hp:3,r:.8,pts:250,name:`Spitter`},roller:{hp:3,r:.85,pts:200,name:`Roller`},hopper:{hp:2,r:.7,pts:200,name:`Hopper`},tether:{hp:4,r:.45,pts:300,fly:1,name:`Trip Wire`},lancer:{hp:5,r:1,pts:400,fly:1,name:`Lancer`},moth:{hp:1,r:.42,pts:80,fly:1,name:`Moth`},pod:{hp:2,r:.8,pts:200,fly:1,name:`Supply pod`},cargo:{hp:999,r:1,pts:0,fly:1,name:`Cargo`}},C={flake:.3,dart:.55,kettle:1.4,parasol:1.1,spitter:.9,roller:1.25,hopper:.75,tether:1.9,lancer:1.3,moth:.24};function w(e,t,n=1,r={}){let i=r.v??e.rng.i(0,3);!S[t].big&&[`flake`,`dart`,`moth`].includes(t)&&(n=Math.max(1,Math.round(n*e.D.count)));let a={n,left:n};for(let o=0;o<n;o++){let s=S[t],c={id:e.uid++,kind:t,i:o,n,v:i,g:a,k:-o*(C[t]||.3)-(r.wait||0),hp:Math.ceil(s.hp*(s.hp>2?e.D.hp:1)),r:s.r,rx:40,ry:8,x:e.cam+60,y:90,cd:e.rng.r(.7,1.9)*e.D.fire,st:0,a:0,live:0,flash:0,...r};c.max=c.hp,e.foes.push(c)}return a}var T=(e,t,n,r=1,i=0)=>e.aim(t.x,t.y,n,r,i),E=[e=>[6+13.5*Math.cos(e*.56),7.3+1.7*Math.sin(e*1.45)],e=>[4.5-14.5*Math.cos(e*.52),7.6+1.3*Math.sin(e*2.1)],e=>[19-3.5*e+2.3*Math.cos(e*2.7),7.4+1.9*Math.sin(e*2.7)],e=>[5.5+14*Math.cos(e*.6),7.2+1.8*Math.sin(e*1.2)]],D={flake(e,t,n){let[r,i]=E[t.v](t.k);t.rx=r,t.ry=i,t.k>(t.v===2?9:11)&&(t.gone=1),t.a+=n*4,t.cd-=n,t.cd<0&&Math.abs(t.rx)<15&&(t.cd=e.rng.r(2.1,3.4)*e.D.fire,T(e,t,7.2))},dart(e,t,n){let r=t.i%2==1;if(t.k<.55)t.rx=h(22,15,t.k/.55),t.ry=8.6,t.a=-.4,t.st||(t.st=1,e.ev(`dartin`,t));else{let e=(t.k-.55)/.85,i=r?3:.95;if(e<1){let n=1-e,r=t.rx,a=t.ry;t.rx=n*n*n*15+3*n*n*e*13.5+3*n*e*e*11+e*e*e*8,t.ry=n*n*n*8.6+3*n*n*e*4+3*n*e*e*i+e*e*e*i,t.a=Math.atan2(t.ry-a,-(t.rx-r))}else t.rx-=12.5*n,t.ry=i,t.a=0,t.rx<-13&&(t.gone=1)}},kettle(e,t,n){t.rx=6.5+8*Math.cos(t.k*.55-.3+t.i)+Math.max(0,1.5-t.k)*9,t.ry=8+.35*Math.sin(t.k*1.7),t.k>15&&(t.ry+=(t.k-15)*5,t.k>17&&(t.gone=1)),t.cd-=n,t.cd<.4&&t.rx>9.5&&t.st===0&&(t.st=1,e.ev(`lid`,t)),t.cd<0&&t.rx>9.5&&t.k<15&&(t.cd=2.1*e.D.fire,t.st=0,e.shots.push({id:e.uid++,k:`seed`,x:t.x,y:t.y-.8,vx:0,vy:0,g:16,r:.3,world:1,t:0}))},parasol(e,t,n){t.rx=3.5+5.5*Math.cos(t.k*.5+t.i*1.3)+Math.max(0,1.4-t.k)*12,t.ry=5.9+.3*Math.sin(t.k*1.3+t.i),t.k>14&&(t.ry+=(t.k-14)*5,t.k>16&&(t.gone=1));let r=(t.k+t.i*1.6)%3.4,i=t.open;t.open=r<(e.D.brutal?2.5:2.1),i&&!t.open&&(e.ev(`fold`,t),Math.abs(t.rx)<14&&T(e,t,7,e.D.brutal?5:3,.35))},spitter(e,t,n){t.st||(t.st=1,t.wx=e.solid(e.cam+24+t.i*3.5)),t.wx-=1.1*n*!e.road.under(t.wx-1.6).gap,t.cd-=n;let r=t.wx-e.cam;t.cd<.45&&!t.pre&&(t.pre=1,e.ev(`spitwarn`,t)),t.cd<0&&r>6&&r<21&&(t.cd=1.7*e.D.fire,t.pre=0,e.lob(t.x-.5,t.y+.9)),r<-12&&(t.gone=1)},roller(e,t,n){t.st||(t.st=1,t.wx=e.cam+(t.back?-13:25));let r=t.back?e.vs+8:-4.2;t.wx+=r*n,t.a-=r*n/t.r;let i=e.road.gapAt(t.wx);i&&t.back&&(t.gone=1,e.ev(`kill`,{x:t.x,y:t.y,kind:`roller`,r:.6,f:t,pts:0})),t.hop=i?Math.sin(m((t.wx-i.x0)/(i.x1-i.x0),0,1)*Math.PI)*1.3:0;let a=t.wx-e.cam;(a<-14||a>30)&&(t.gone=1)},hopper(e,t,n){t.st||(t.st=1,t.wx=e.cam+25),t.wx-=2.6*n;let r=(t.k+t.i*.31)%1.25/1.25;t.hop=Math.max(0,Math.sin((r-.14)/.86*Math.PI))*2.9,r<.14&&t.lu>.5&&e.ev(`hop`,t),t.lu=r,t.wx-e.cam<-14&&(t.gone=1)},tether(e,t,n){let r=(t.i+t.v)%2==0;t.low=r,t.rx=20-5.6*t.k,t.y0=r?.35:1.32,t.y1=r?1.35:6.2,t.ry=(t.y0+t.y1)/2,t.rx<-13&&(t.gone=1)},lancer(e,t,n){let r=13.5+t.i%2*2.4,i=3.3*e.D.fire+.6;if(t.rx=r+Math.max(0,1-t.k)*14,t.ry=1.75+.2*Math.sin(t.k*2)+(t.k>3*i?(t.k-3*i)*6:0),t.k>3*i+1.8&&(t.gone=1),t.k>.9&&t.k<3*i){let n=Math.floor((t.k-.9+t.i*.9)/i);if(n!==t.m){t.m=n;let r=e.rng.f()<.55;t.low=r,e.beam({y:r?.62:1.34,warn:.95,dur:.32,src:t})}}},moth(e,t,n){t.st||(t.st=1,t.rx=18+t.i%3,t.ry=6+t.i%4*1.2,t.a=Math.PI);let r=e.near(t.x),i=r.x-t.x,a=r.y+.9-t.y,o=Math.atan2(a,i)-t.a;o=Math.atan2(Math.sin(o),Math.cos(o)),t.a+=t.k<6?m(o,-2.1*n,2.1*n):0;let s=6.6*Math.min(1.15,e.D.shot);t.rx+=Math.cos(t.a)*s*n,t.ry=Math.max(.5,t.ry+Math.sin(t.a)*s*n),t.k>6.4&&(t.ry+=6*n),t.k>8.5&&(t.gone=1)},pod(e,t,n){t.rx=21-3.1*t.k,t.ry=7.4+.5*Math.sin(t.k*1.4),t.rx<-14&&(t.gone=1)},cargo(e,t,n){t.rx=21-6.5*t.k,t.ry=2.45,t.rx<-14&&(t.gone=1)}};function O(e,t){let n=e.foes;for(let r=n.length-1;r>=0;r--){let i=n[r];if(i.k+=t,!(i.k<0)){if(i.live||(i.live=1,i.i===0&&e.ev(`enter`,i)),i.flash>0&&(i.flash-=t),e.stun>0&&i.kind!==`cargo`&&i.kind!==`pod`){if(i.k-=t,i.wx===void 0){i.x=e.cam+i.rx,i.y=e.gy+i.ry;continue}}else D[i.kind](e,i,t);i.wx===void 0?(i.x=e.cam+i.rx,i.y=e.gy+i.ry):(i.x=i.wx,i.y=e.road.base(i.wx)+(i.kind===`spitter`?.6:i.r)+(i.hop||0)),i.gone&&(n.splice(r,1),i.g.left--)}}}function k(e,t,n,r,i,a){if(t.kind===`tether`){let o=e.gy+t.y0,s=e.gy+t.y1;return t.x+.16>n&&t.x-.16<i&&s>r&&o<a}if(t.kind===`cargo`)return t.x+1.5>n&&t.x-1.5<i&&t.y-1.2<a;let o=t.r*.78,s=t.x-m(t.x,n,i),c=t.y-m(t.y,r,a);return s*s+c*c<o*o}var A={gantry:{name:`The Gantry`,who:`burl`,hp:[75,95,300]},auger:{name:`The Auger`,who:`madge`,hp:[85,95,260]},shear:{name:`The Shear`,who:`lune`,hp:[95,150,220]},rookery:{name:`The Rookery`,who:`quill`,hp:[85,110,300]},warden:{name:`The Cold Warden`,who:`osk`,hp:[90,260,380]},nine:{name:`Rover Nine`,who:`cass`,mini:1,hp:[150]},crab:{name:`Steam Crab`,who:`madge`,mini:1,hp:[85]},hook:{name:`Loose Hook`,who:`lune`,mini:1,hp:[60]},twins:{name:`Paired Lancers`,who:`quill`,mini:1,hp:[190]},four:{name:`Rover Four`,who:`osk`,mini:1,hp:[190]}},j=(e,t,n={})=>({id:e,x:0,y:0,rx:0,ry:0,r:t,weak:1,on:1,flash:0,...n});function ee(e,t,n=0){let r=A[t],i=e.D.hp*(e.players.length>1?1.5:1)*(1+.16*Math.max(0,e.powerAvg()-1)),a={id:e.uid++,type:t,mini:!!r.mini,name:r.name,who:r.who,phase:n,phases:r.hp.length,max:r.hp.map(e=>e*i),k:0,t:0,w:0,tx:12,ty:8,rx:30,ry:t===`gantry`?8.6:8,sp:7,parts:[],pose:{},dead:0,trans:0,shield:0,flash:0};return a.hp=a.max[n],te[t].init(e,a),a.gen=te[t].run(e,a),a}var M=(e,t,n,r)=>{e.tx=t,e.ty=n,r&&(e.sp=r)},N=(e,t)=>{t.x=e.cam+t.rx,t.y=e.gy+t.ry;for(let n of t.parts)n.x=e.cam+n.rx,n.y=e.gy+n.ry},P=(e,t)=>t*e.D.fire,F=(e,...t)=>e.rng.pick(t),te={gantry:{init(e,t){t.parts=t.phase<2?[j(`cab`,1.25)]:[j(`cab`,1.3),j(`leg`,.9,{weak:0})]},*run(e,t){let n=e.D.warn;for(;;)t.phase===0?(M(t,F(e,11,12.5,14),8.6,9),yield .7,e.drop(t.tx,`crate`),yield .75*n,M(t,F(e,0,2,4),8.6,6),yield .9,e.aim(t.x,t.y-1,7,3,.46),yield P(e,1),e.aim(t.x,t.y-1,7.2,1),yield P(e,.9)):t.phase===1?(e.ev(`bosswarn`,t),yield .5*n,w(e,`cargo`,1),yield .9,M(t,F(e,-1,2,5),8.6,7),yield .8,e.aim(t.x,t.y-1,7.2,3,.46),yield P(e,1.2),M(t,F(e,11,13),8.6,9),yield .6,e.drop(t.tx,`crate`),yield .7,e.rng.f()<.5&&w(e,`flake`,4),M(t,F(e,0,3),8.6,7),yield P(e,1.4)):(M(t,11.5,2.2,6),yield .8,e.fan(t.x-1,t.y,7,4,Math.PI,.9),yield P(e,1.1),e.quake(15),yield .9*n,M(t,11.5,3.9,6),yield .4,e.aim(t.x-1,t.y,8,1),yield P(e,.8),e.aim(t.x-1,t.y,8,1),yield P(e,.8),M(t,12,1.5,6),e.drop(9,`crate`),yield P(e,1.5))},move(e,t,n){let r=t.parts[0];r.rx=t.rx,r.ry=t.ry-(t.phase<2?.4:0),t.parts[1]&&(t.parts[1].rx=t.rx+3,t.parts[1].ry=1),t.pose.walk=(t.pose.walk||0)+n}},auger:{init(e,t){t.n=11,t.parts=[];for(let e=0;e<11;e++)t.parts.push(j(e?`s`+e:`head`,e?.85:1.15,{weak:+(e===0||e%3==0),hurt:1}));t.mode=`hide`,t.u=0},*run(e,t){let n=e.D.warn;for(;;)if(t.phase===0||t.phase===1&&e.rng.f()<.5){t.mode=`warn`,e.ev(`rumble`,{x:e.cam+15,y:e.gy}),yield .8*n,t.mode=`arc`,t.u=0,t.top=t.phase?7.2:8.4,e.ev(`burst`,{x:e.cam+15,y:e.gy});for(let n=0;n<4;n++)yield .75,e.shotsFrom(t.parts[Math.min(3+n,9)],6.5,t.phase?2:1);yield 1.1,t.mode=`hide`,t.phase&&w(e,`roller`,2),yield P(e,.9)}else if(t.phase===1){t.mode=`warn`,e.ev(`rumble`,{x:e.cam+12,y:e.gy}),yield .8*n,t.mode=`peek`,t.u=0,e.ev(`burst`,{x:e.cam+12,y:e.gy}),yield .7;for(let n=0;n<3;n++)e.fan(t.parts[0].x-1,t.parts[0].y,7.2,4,Math.PI,.85),yield P(e,.95);t.mode=`down`,yield .7,t.mode=`hide`,yield .3}else t.mode=`peek`,t.up||(t.up=1,t.u=0),e.pull=1,e.ev(`suck`,t),w(e,`roller`,e.D.brutal?3:2,{back:1,r:.6}),yield 2.6,e.pull=0,yield .3,e.fan(t.parts[0].x-1,t.parts[0].y,7.4,5,Math.PI,1),yield P(e,.9),e.fan(t.parts[0].x-1,t.parts[0].y,7.4,4,Math.PI,.8),yield P(e,.9),e.quake(16),yield P(e,1.2)},move(e,t,n){t.u+=n;let r=t.parts,i=r.length;for(let e=0;e<i;e++){let a=r[e];if(t.mode===`arc`){let n=(t.u-e*.13)/2.9;a.rx=15-n*21,a.ry=-3.5+Math.sin(m(n,0,1)*Math.PI)*(t.top+3.5)+(n<0||n>1?-4:0),a.on=+(n>.04&&n<.96)}else if(t.mode===`peek`){let n=m(t.u/.5,0,1),r=e*.95;a.rx=11.8+r*.55+Math.sin(t.k*1.6-e*.5)*.3*(1-e/i)-(e===0?.5:0),a.ry=(2+Math.sin(t.k*1.9)*.9+Math.sin(Math.min(1,r/5)*Math.PI)*1.8-Math.max(0,r-4)*1.6)*n-4*(1-n),a.on=+(a.ry>-.5)}else a.ry+=(-7-a.ry)*Math.min(1,n*5),a.on=0}t.rx=r[0].rx,t.ry=r[0].ry}},shear:{init(e,t){t.parts=[j(`core`,1.25),j(`blade`,1.35,{weak:0,hurt:1,on:0}),j(`blade2`,1.35,{weak:0,hurt:1,on:0})],t.bl=[null,null]},*run(e,t){let n=e.D.warn,r=(r,i,a=19,o=-11)=>{t.bl[r]={x:a,y:i,v:o,t:-.75*n},e.warnLine(i,.75*n),e.ev(`sawwarn`,{x:e.cam+14,y:e.gy+i})};for(;;)if(t.phase===0)M(t,F(e,1,4,6),7.6,5),r(0,F(e,.55,2.45)),yield 1.9,e.aim(t.x,t.y,7,3,.48),yield P(e,1.2);else if(t.phase===1){M(t,1.5,7.8,5),t.bl[0]={x:-12,y:.9,v:0,chase:1,t:0},e.ev(`sawwarn`,{x:e.cam-8,y:e.gy+1}),yield 1.2;for(let n=0;n<4;n++)e.aim(t.x,t.y,7.4,2,.5),yield P(e,1),n===1&&w(e,`tether`,1);t.bl[0].back=1,yield 1.2,t.bl[0]=null}else{M(t,11.5,F(e,1.4,2.8),5);let n=e.rng.f()<.5;r(0,n?.55:2.45),yield 1.15,r(1,n?2.45:.55),yield 1.9,e.fan(t.x-1,t.y,7.6,5,Math.PI,1),yield P(e,1.1),e.aim(t.x-1,t.y,8,1),yield P(e,.9)}},move(e,t,n){t.parts[0].rx=t.rx,t.parts[0].ry=t.ry;for(let e=0;e<2;e++){let r=t.parts[e+1],i=t.bl&&t.bl[e];!i||t.dead?(r.on=0,r.rx=h(r.rx,t.rx,.1),r.ry=h(r.ry,t.ry+1.5,.1)):(i.t+=n,i.chase?(i.x+=((i.back?-14:-4.9+Math.sin(t.k*1.7)*.8)-i.x)*n*1.6,r.on=+(i.x>-11)):i.t>0?(i.x+=i.v*n,r.on=+(i.x>-13&&i.x<19),i.x<-14&&(t.bl[e]=null)):r.on=0,r.rx=i.x,r.ry=i.y)}}},rookery:{init(e,t){t.parts=[j(`bay`,1.5),j(`bay2`,1.1)],t.shield=+(t.phase<2),t.sh=0},*run(e,t){for(e.D.warn;;)t.phase===0?(M(t,F(e,3,6,8),8.2,3),w(e,`moth`,3),yield P(e,1.8),e.fan(t.x,t.y-1,6.2,5,-Math.PI/2-.35,1.8),yield P(e,1.6),w(e,`dart`,2),yield P(e,1.9),e.aim(t.x,t.y-1,7,3,.46),yield P(e,1.2)):t.phase===1?(M(t,F(e,2,5,7),8,3),e.beam({y:F(e,.62,1.34),warn:.9,dur:.32}),yield 1.6,e.fan(t.x,t.y-1,6.4,6,-Math.PI/2-.4,2.2),yield P(e,1.5),w(e,`flake`,5),yield P(e,1.4),e.beam({y:F(e,.62,1.34),warn:.9,dur:.32}),yield P(e,1.8)):(M(t,11.5,2.3,4),t.shield=0,e.fan(t.x-1.5,t.y,7,6,Math.PI,1.3),yield P(e,1.1),e.beam({y:F(e,.62,1.34),warn:.85,dur:.35}),yield 1.5,e.fan(t.x-1.5,t.y,7,5,Math.PI,1.1),yield P(e,.9),w(e,`moth`,5),yield P(e,1.6))},move(e,t,n){if(t.phase<2){e.stun>0&&(t.sh=6.5),t.sh-=n,t.sh<-13&&(t.sh=3.2);let r=t.sh>0?0:1;r!==t.shield&&(t.shield=r,e.ev(r?`shieldup`:`shielddown`,t))}t.parts[0].rx=t.rx,t.parts[0].ry=t.ry,t.parts[1].rx=t.rx-3,t.parts[1].ry=t.ry-.2;for(let e of t.parts)e.weak=+!t.shield}},warden:{init(e,t){t.parts=[j(`lamp`,1.4),j(`heart`,1.2,{on:+(t.phase===2)})],t.fist=null},*run(e,t){let n=e.D.warn,r=0;for(;;)if(r++,t.phase===0){M(t,F(e,3,6,8),8.4,3.5),e.setWind(r%2?.7:0),e.quake(15),yield .9,e.ev(`stomp`,{x:e.cam+15,y:e.gy}),yield .5;for(let t=0;t<3;t++)e.drop(F(e,5,8,11)+t,`ice`),yield .45;yield .8*n,e.aim(t.x,t.y-1,7,5,.44),yield P(e,1.4)}else if(t.phase===1)M(t,11.8,3.2,4),e.setWind(0),e.beam({y:F(e,.62,1.34),warn:.9,dur:.4,src:t.parts[0]}),yield 1.6,e.beam({y:F(e,.62,1.34),warn:.8,dur:.4,src:t.parts[0]}),yield 1.6,e.fan(t.x-1.5,t.y,7.2,6,Math.PI,1.3),yield P(e,1.1),w(e,F(e,`moth`,`dart`,`flake`),4),yield P(e,1.3),e.quake(16),yield P(e,1.1);else{M(t,11.8,6.8,4),e.setWind(r%3==0?-.75:r%3==1?.75:0),e.fan(t.x-1.5,e.gy+2.4,7.4,6,Math.PI,1.3),yield P(e,1),e.beam({y:F(e,.62,1.34),warn:.85,dur:.4,src:t.parts[1]}),yield 1.4;for(let t=0;t<3;t++)e.drop(F(e,4,7,10)+t,`ice`),yield .4;yield .6,e.quake(16),e.fan(t.x-1.5,e.gy+2,7.4,5,Math.PI,1.1),yield P(e,1.2),w(e,F(e,`moth`,`dart`),e.D.brutal?6:4),yield P(e,1.3)}},move(e,t,n){t.parts[0].rx=t.rx,t.parts[0].ry=t.ry;let r=t.parts[1];r.rx=12.2,r.ry=1.9+.8*Math.sin(t.k*1.3)}},nine:{init(e,t){t.parts=[j(`hull`,1.15)],t.vy=0,t.gy=0,t.ry=.95},*run(e,t){for(;;){M(t,F(e,9.5,11,13),1,3),yield P(e,.9),e.aim(t.x-1.2,t.y+.5,7.6,2,.3),yield P(e,.9),t.type===`four`&&(e.beam({y:F(e,.62,1.34),warn:.95,dur:.32,src:t.parts[0]}),yield 1.7),e.ev(`barrel`,t),w(e,`roller`,1,{at:t.rx});let n=e.foes[e.foes.length-1];n.st=1,n.wx=t.x-1.6,yield P(e,1.3),e.fan(t.x-1.2,t.y+.5,7.2,4,Math.PI,.8),yield P(e,1),t.type===`four`&&e.rng.f()<.5&&w(e,`hopper`,2)}},move(e,t,n){let r=e.cam+t.rx,i=e.road.gapAt(r+1.2)||e.road.props.find(e=>!e.dead&&[`rock`,`boulder`,`spike`,`crate`].includes(e.kind)&&e.x>r&&e.x<r+2.2),a=t.h||0;i&&a<=0&&t.dead===0&&(t.vy=15.5),t.vy-=42*n,t.h=Math.max(0,a+t.vy*n),t.h===0&&t.vy<0&&(t.vy=0),t.ry=.95+t.h+e.road.base(r)-e.gy,t.parts[0].rx=t.rx,t.parts[0].ry=t.ry}},crab:{init(e,t){t.parts=[j(`eye`,1),j(`claw`,1.2,{weak:0})],t.open=0,t.ry=1.5},*run(e,t){let n=e.D.warn;for(;;)t.open=0,M(t,F(e,10,12),1.5,3),yield P(e,.9),e.lob(t.x-1,t.y+1.5),yield .35,e.lob(t.x-1,t.y+1.5,2.5),yield P(e,.9),t.open=1,e.ev(`open`,t),yield .5,e.fan(t.x-1,t.y+.4,7,4,Math.PI,.8),yield P(e,1.2),e.fan(t.x-1,t.y+.4,7,3,Math.PI,.6),yield P(e,1.3),t.open=0,e.ev(`bosswarn`,t),yield .6*n,e.quake(15),yield P(e,1)},move(e,t,n){let r=t.parts[0],i=t.parts[1];r.rx=t.rx,r.ry=1.7,i.rx=t.rx-1.5,i.ry=t.open?3.9:1.3,r.weak=1,t.ry=1.5}},hook:{init(e,t){t.parts=[j(`pod`,1.05,{hurt:1})],t.a=1.1,t.k0=t.k,t.tx=4.5,t.ty=14},*run(e,t){for(;;)yield P(e,1.9),e.aim(t.parts[0].x,t.parts[0].y,6.8,2,.5),yield P(e,1.6),e.rng.f()<.5?w(e,`flake`,3):e.drop(12,`ice`)},move(e,t,n){let r=t.parts[0],i=t.k*1.15,a=t.dead?.3:.98,o=Math.cos(i)*a,s=11.9+(t.dead?t.dead*6:0);t.ang=o,r.rx=3.2+Math.sin(o)*s,r.ry=14.2-Math.cos(o)*s,t.rx=r.rx,t.ry=r.ry}},twins:{init(e,t){t.parts=[j(`low`,1.05),j(`high`,1.05)]},*run(e,t){for(;;)e.beam({y:F(e,.62,1.34),warn:.9,dur:.32,src:t.parts[0]}),yield 1.5,e.column(e.near(e.cam).x-e.cam,.9,.35,t.parts[1]),yield P(e,1.5),e.aim(t.parts[1].x,t.parts[1].y,7,3,.46),yield P(e,1),e.rng.f()<.4&&w(e,`moth`,3)},move(e,t,n){let r=t.parts[0],i=t.parts[1],a=Math.max(0,1.4-t.k)*10;r.rx=13+a,r.ry=1.8+Math.sin(t.k*1.7)*.5,i.rx=3+4.5*Math.sin(t.k*.7)+a,i.ry=7.6+Math.sin(t.k*1.2)*.4,t.rx=r.rx,t.ry=r.ry}}};te.four=te.nine;var I=u.rover,ne=u.gun,re=2*I.jumpH/(I.jumpT*I.jumpT),ie=[`wide`,`lance`,`seek`],ae=class{constructor(e={}){this.o={mode:`haul`,diff:`normal`,seed:1,players:1,start:0,rover:`six`,tool:`twin`,assist:{},...e},this.D={...as[this.o.diff]},this.rng=new v(this.o.seed),this.uid=1,this.events=[],this.time=0,this.black=this.o.mode===`black`,this.segs=this.black?f:d,this.endless=this.o.mode===`endless`,this.rush=this.o.mode===`rush`,this.lives=this.D.lives,this.conts=this.D.conts,this.score=0,this.nextLife=u.score.life,this.chain=0,this.chainT=0,this.best=0,this.kills=0,this.deaths=0,this.used=0,this.mittens=new Set(this.o.mittens||[]),this.found=[],this.secrets=[],this.segStat={t:0,hit:0,best:0},this.zoneT=0,this.powerT=u.power.every*.42,this.tries=0,this.over=0,this.done=0,this.state=`play`,this.stateT=0,this.seg=this.o.start,this.level=0,this.tally={shots:0,hits:0,gold:0,craters:0},this.players=[];for(let e=0;e<this.o.players;e++)this.players.push(this.mkPlayer(e));this.begin(this.o.start,!0,!0)}mkPlayer(e){let t=ph[e?`nine`:this.o.rover]||ph.six,n=Math.max(1,this.D.hull+(e?0:t.hull)+(this.o.assist.hull||0));return{i:e,V:t,x:0,y:0,vx:I.cruise,vy:0,off:0,ground:1,slab:null,coyote:0,buf:0,cut:0,duck:0,hull:n,hullMax:n,shield:0,inv:0,dead:0,tool:e?`twin`:this.o.tool,lvl:this.o.tool===`twin`||e?0:1,cd:0,air:0,fall:0,airKills:0,jumped:0,tilt:0,wasJump:0,flash:0,overGap:null,steam:0}}ev(e,t){this.events.push({e,x:t?.x,y:t?.y,d:t}),this.events.length>400&&this.events.shift()}powerAvg(){return this.players.reduce((e,t)=>e+t.lvl,0)/this.players.length}near(e){let t=null;for(let n of this.players)!n.dead&&(!t||Math.abs(n.x-e)<Math.abs(t.x-e))&&(t=n);return t||this.players[0]}begin(e,t,n,r=`start`,i=0){this.road=new x,this.foes=[],this.shots=[],this.fire=[],this.beams=[],this.marks=[],this.picks=[],this.trig=[],this.boss=null,this.stun=0,this.pull=0,this.windO=null,this.cam=0,this.vs=I.cruise,this.gy=0,this.queue=[],this.hold=0,this.items=null,this.seg=e,this.zone=this.endless?this.zone??0:s(e),this.at=r,this.bphase=i,this.road.flat(60+(n?24:12)),this.first=t,this.endless||this.rush?this.queue.push({q:`next`}):this.plan(e,r),this.segStat={t:0,hit:0,best:0};for(let e of this.players)Object.assign(e,{x:this.cam-e.i*3.4,y:0,vx:I.cruise,vy:0,off:0,ground:1,slab:null,dead:0,fall:0,inv:n?0:1.2,cd:0,buf:0,hull:e.hullMax,overGap:null,steam:0});this.ev(`begin`,{seg:e,first:t,at:r})}plan(e,t=`start`){let n=this.segs[e];t===`start`&&(n.waves.forEach((t,n)=>this.queue.push({q:`wave`,w:t,seg:e,i:n})),n.rest&&this.queue.push({q:`rest`,seg:e})),n.mini&&t!==`boss`&&this.queue.push({q:`boss`,type:n.mini,seg:e,mini:1}),n.boss&&this.queue.push({q:`boss`,type:n.boss,seg:e}),this.queue.push({q:`cp`,seg:e})}feed(){for(;this.queue.length&&this.road.end-this.cam<95&&!this.hold;){let e=this.queue.shift(),t=this.road.end;if(e.q===`wave`)this.lay(e.w,e.seg),this.trig.push({x:t+4,f:()=>{this.wave=e.w.n,this.ev(`wave`,{n:e.w.n,i:e.i,seg:e.seg}),e.w.say&&this.first&&this.ev(`say`,{key:(this.black?`x`:``)+e.w.say})}});else if(e.q===`rest`){this.road.flat(30);for(let e=0;e<9;e++)this.road.add(`spark`,t+4+e*2.6,{y:this.road.y+1+Math.sin(e*.9)*.8+.4});this.road.flat(16),this.trig.push({x:t,f:()=>{this.ev(`rest`,{}),this.ev(`say`,{key:`rest.`+this.zone}),this.pod(`shield`)}})}else if(e.q===`boss`)this.hold=1,this.road.flat(34),this.trig.push({x:t-2,f:()=>{this.ev(`warning`,{type:e.type,name:A[e.type].name,mini:e.mini}),this.ev(`say`,{key:`warn.`+e.type})}}),this.trig.push({x:t+22,f:()=>{this.boss=ee(this,e.type,e.mini?0:Math.min(this.bphase,A[e.type].hp.length-1)),this.at=e.mini?`mini`:`boss`,this.first=this.first&&!this.tries,this.bossSeen={type:e.type,mini:e.mini},this.ev(`boss`,this.boss),this.ev(`say`,{key:`boss.`+e.type})}});else if(e.q===`cp`){this.road.flat(14);let t=this.road.end-4;this.road.add(`arch`,t,{seg:e.seg}),this.trig.push({x:t,f:()=>this.checkpoint(e.seg)}),this.hold=2}else e.q===`next`?this.nextEndless(t):e.q===`flat`&&this.road.flat(e.n)}if(this.hold===1)for(;this.road.end-this.cam<95;){let e=this.boss,t=e?p[e.type][e.phase]||p[e.type][0]:`20`;if(e&&e.dead){this.road.flat(20);break}this.road.lay(t,this.rng,!1,{whole:1,noMitten:1})}if(this.hold===2)for(;this.road.end-this.cam<95;)this.road.flat(20)}lay(e,t){let n=this.road.end;this.road.lay(e.road,this.rng,this.first,{seg:t,noMitten:this.mittens.has(this.mkey(t))||this.endless});let r=this.road.end-n,i=0,a=e.foes.split(` `).map(e=>{let t=e.match(/^(\d+):(\w+)\*(\d+)$/);return i=Math.max(i,+t[1]),t}),o=Math.min(1.25,Math.max(.6,(r-20)/Math.max(i,1)));for(let e of a){let t=+e[3];this.endless&&this.level>3&&(t+=Math.floor(this.level/5)),this.trig.push({x:n-14+e[1]*o,f:()=>w(this,e[2],t,this.first?{v:e[1]%4}:{})})}}mkey(e){return(this.black?`x`:``)+e}nextEndless(e){if(this.rush){let t=[`nine`,`gantry`,`crab`,`auger`,`hook`,`shear`,`twins`,`rookery`,`four`,`warden`];if(this.level>=t.length){this.trig.push({x:e,f:()=>{this.state=`finish`,this.stateT=0}}),this.hold=2;return}let n=Math.floor(this.level/2);this.trig.push({x:e-30,f:()=>{n!==this.zone&&(this.zone=n,this.ev(`zone`,{z:n}));for(let e of this.players)e.hull=e.hullMax;this.level%2!=1&&this.level||this.pod()}}),this.road.flat(26),this.queue.push({q:`boss`,type:t[this.level],mini:this.level%2==0,seg:0},{q:`next`}),this.level++;return}let t=this.level++,n=[],r=Math.floor(t/5)%5,i=t>24?f:d;for(let e=c[r];e<=l[r];e++)n.push(...i[e].waves.map(t=>[t,e]));let[a,o]=this.rng.pick(n.filter(e=>e[0]!==this.lastW));this.lastW=a,this.trig.push({x:e-20,f:()=>{this.D.fire=as[this.o.diff].fire*Math.max(.6,1-t*.012),this.D.shot=as[this.o.diff].shot*Math.min(1.35,1+t*.008),t%5==0&&(this.zone=r,this.ev(`zone`,{z:r})),this.ev(`stage`,{n:t+1});for(let e of this.players)e.hull=Math.min(e.hullMax,e.hull+1)}}),this.first=!1,this.lay(a,o),t%5==4&&this.queue.push({q:`boss`,type:t%10==9?[`gantry`,`auger`,`shear`,`rookery`,`warden`][r]:[`nine`,`crab`,`hook`,`twins`,`four`][r],mini:t%10!=9,seg:0}),this.queue.push({q:`next`})}checkpoint(e){let t=this.segStat,n=l.includes(e)&&s(e)!==s(e+1)||e===25,r=u.score.checkpoint;t.hit||(r+=u.score.noHit),this.add(r);for(let e of this.players)e.hull=e.hullMax,e.dead&&this.revive(e);if(this.ev(`checkpoint`,{seg:e,noHit:!t.hit,t:t.t,best:t.best,bonus:r,end:n}),this.segStat={t:0,hit:0,best:0},this.at=`start`,this.bphase=0,this.tries=0,this.first=!0,e===25)this.state=`choice`,this.stateT=0,this.ev(`choice`,{});else{if(n){let e=this.black?215:205,t=Math.max(0,Math.round(e-this.zoneT)),n=u.score.zone+t*u.score.parSec;this.add(n),this.ev(`zoneclear`,{z:this.zone,t:this.zoneT,par:e,bonus:n}),this.state=`zone`,this.stateT=0}this.seg=e+1,this.hold=0,n||(this.zone=s(e+1),this.plan(e+1),this.ev(`segment`,{seg:e+1}))}}enterZone(){this.zone=s(this.seg),this.zoneT=0;let e=this.players.map(e=>[e.tool,e.lvl,e.shield]);this.state=`play`,this.first=!0,this.begin(this.seg,!0,!0),this.players.forEach((t,n)=>{[t.tool,t.lvl,t.shield]=e[n]}),this.ev(`zone`,{z:this.zone})}pod(e){w(this,`pod`,1,{gift:e||this.gift()})}gift(){let e=this.players[0];return this.rng.f()<.22&&!e.shield?`shield`:e.tool!==`twin`&&e.lvl<3&&this.rng.f()<.55?e.tool:this.rng.pick(ie)}solid(e){for(let t=0;t<12;t++){let t=!0;for(let n=-2.5;n<=2.5;n+=1.25)(this.road.under(e+n).gap||this.road.under(e+n).slab)&&(t=!1);if(t)return e;e+=1.5}return e}aim(e,t,n,r=1,i=0){let a=this.near(e),o=n*this.D.shot,s=a.x,c=a.y+1.05;if(this.D.lead){let n=Math.hypot(s-e,c-t)/o;s+=m(a.vx-this.vs,-5,5)*n*.8}let l=Math.atan2(c-t,s-e);for(let n=0;n<r;n++)this.pearl(e,t,l+(n-(r-1)/2)*i,o);this.ev(`efire`,{x:e,y:t})}fan(e,t,n,r,i,a){let o=n*this.D.shot,s=this.rng.r(-.08,.08);for(let n=0;n<r;n++)this.pearl(e,t,i+(r>1?(n/(r-1)-.5)*a:0)+s,o);this.ev(`efire`,{x:e,y:t})}shotsFrom(e,t,n){e.on&&this.aim(e.x,e.y,t,n,.6)}pearl(e,t,n,r){this.shots.length<300&&this.shots.push({id:this.uid++,k:`pearl`,x:e,y:t,vx:Math.cos(n)*r,vy:Math.sin(n)*r,g:0,r:.15,t:0})}lob(e,t,n=0){let r=this.near(e),i=1.15/Math.sqrt(this.D.shot),a=r.x+n-e;this.shots.push({id:this.uid++,k:`lob`,x:e,y:t,vx:a/i,vy:(this.gy+.4-t)/i+7.5*i,g:15,r:.24,t:0}),this.ev(`lob`,{x:e,y:t})}beam(e){this.beams.push({id:this.uid++,t:0,warn:.9*this.D.warn,dur:.32,hit:0,...e,...e.warn?{warn:e.warn*this.D.warn}:{}}),this.ev(`beamwarn`,{x:this.cam+8,y:this.gy+(e.y||4),low:e.y<1})}column(e,t,n,r){this.beams.push({id:this.uid++,t:0,warn:t*this.D.warn,dur:n,col:1,x:this.cam+e,src:r,hit:0}),this.ev(`beamwarn`,{x:this.cam+e,y:4})}warnLine(e,t){this.marks.push({id:this.uid++,k:`line`,y:e,t:0,dur:t})}clearAhead(e,t=5.5){for(let n of this.road.gaps)if(n.x1>e-t&&n.x0<e+t)return!1;for(let n of this.road.props)if(!n.dead&&n.kind!==`spark`&&Math.abs(n.x-e)<t)return!1;return!0}drop(e,t){let n=this.cam+e+this.vs*.9;for(let e=0;e<8&&!this.clearAhead(n);e++)n+=1.2;this.marks.push({id:this.uid++,k:`drop`,kind:t,x:n,t:0,dur:.95*this.D.warn,ok:this.clearAhead(n)}),this.ev(`dropwarn`,{x:n,y:this.gy})}quake(e){let t=this.cam+e+this.vs*.5;for(let e=0;e<10&&!this.clearAhead(t,7);e++)t+=1.5;this.clearAhead(t,7)&&(this.marks.push({id:this.uid++,k:`quake`,x:t,w:4,t:0,dur:.75*this.D.warn}),this.ev(`quakewarn`,{x:t,y:this.gy}))}setWind(e){this.windO!==e&&(this.windO=e,e&&this.ev(`gust`,{w:e}))}wind(){return this.windO===null?this.road.wind(this.near(this.cam).x):this.windO}add(e){this.score+=Math.round(e*this.D.score),this.score>=this.nextLife&&(this.lifeStep=(this.lifeStep||u.score.life)*1.7,this.nextLife+=this.lifeStep,this.lives++,this.ev(`life`,{}))}mult(){return Math.min(u.chain.max,1+Math.floor(this.chain/u.chain.per))}link(e=1){let t=this.mult();this.chain+=e,this.chainT=u.chain.hold,this.best=Math.max(this.best,this.chain),this.segStat.best=Math.max(this.segStat.best,this.chain),this.mult()>t&&this.ev(`chain`,{m:this.mult()})}step(e,t){if(!this.over){if(this.state===`choice`){this.stateT+=e;let n=t[0]||{};for(let n of this.players)this.drive(n,t[n.i]||{},e,!0);this.scroll(e),this.stateT>1.2&&n.jump&&!this.pickd&&(this.pickd=`give`),this.stateT>1.2&&n.fire&&!this.pickd&&(this.pickd=`drive`),this.stateT>9&&!this.pickd&&(this.pickd=`drive`),this.pickd&&(this.done=1,this.over=1,this.add(u.score.finish+this.lives*5e3),this.ev(`finish`,{choice:this.pickd}))}else if(this.state===`finish`)this.done=1,this.over=1,this.add(u.score.finish),this.ev(`finish`,{});else if(this.state===`zone`){this.stateT+=e;for(let t of this.players)t.dead||(this.drive(t,{},e,!0),t.inv=1);this.scroll(e),this.road.step(e)}else if(this.time+=e,this.zoneT+=e,this.segStat.t+=e,this.stateT+=e,this.stun>0&&(this.stun-=e),this.state===`dead`)this.vs*=Math.exp(-3*e),this.cam+=this.vs*e,this.stepShots(e),O(this,e),this.stateT>.85&&this.retry();else{this.feed();for(let e=0;e<this.trig.length;e++)if(this.trig[e].x<=this.cam+8-8&&(this.trig.splice(e--,1)[0].f(),this.state!==`play`))return;this.road.step(e),(this.frame=(this.frame|0)+1)%60==0&&this.road.prune(this.cam);for(let n of this.players)n.dead?(n.dead+=e,n.dead>2.6&&this.lives>0&&(this.lives--,this.revive(n))):this.drive(n,t[n.i]||{},e);if(this.scroll(e),O(this,e),this.boss&&(function(e,t,n){t.k+=n,t.flash>0&&(t.flash-=n);for(let e of t.parts)e.flash>0&&(e.flash-=n);if(t.dead){t.dead+=n,te[t.type].move(e,t,n),N(e,t);return}if(t.trans>0)t.trans-=n,t.trans<=0&&(te[t.type].init(e,t),t.gen=te[t.type].run(e,t),t.w=.5);else if(e.stun<=0||t.type===`rookery`){t.w-=n;let r=0;for(;t.w<=0&&r++<8;){let n=t.gen.next();n.done?(t.gen=te[t.type].run(e,t),t.w+=.1):t.w+=n.value}}let r=1-Math.exp(-t.sp*n*.42);t.rx+=(t.tx-t.rx)*r,t.ry+=(t.ty-t.ry)*r,te[t.type].move(e,t,n),N(e,t)}(this,this.boss,e),this.boss.dead>3.2)){let e=this.boss;this.boss=null,this.hold=0,this.at=e.mini?`start`:`done`,e.mini&&(this.at=`aftermini`),this.ev(`bossgone`,e)}this.props(e),this.stepFire(e),this.stepShots(e),this.hits(e),this.chainT>0&&(this.chainT-=e)<=0&&(this.chain>=5&&this.ev(`chainend`,{n:this.chain}),this.chain=0),this.powerT-=e*this.D.power,this.powerT<=0&&(this.powerT=u.power.every,this.pod())}}}scroll(e){let t=this.players.filter(e=>!e.dead);if(!t.length)return;let n=t.length>1?t.reduce((e,t)=>e+t.x,0)/t.length+.5:null,r=this.cam;if(n===null)this.cam=t[0].x-t[0].off;else{this.cam+=I.cruise*e,this.cam+=(n-.5-this.cam)*Math.min(1,e*2.4);for(let e of t){let t=e.x-this.cam;t>9&&(e.x=this.cam+9),t<-5&&(e.x=this.cam-5)}}this.vs=m((this.cam-r)/e,0,24),this.gy+=(this.road.base(this.cam+2)-this.gy)*Math.min(1,e*5)}drive(e,t,n,r){let i=e.V,a=r?0:t.mv||0,o=m((a>0?h(I.cruise,I.fast*i.fast,Math.min(1,a)):h(I.cruise,I.slow*i.slow,Math.min(1,-a)))-e.vx,-I.accel*n,I.accel*n);e.vx+=o,e.tilt+=(o/n/I.accel*.06-e.tilt)*Math.min(1,n*8);let s=a>0?u.view.offFast*a:a<0?-u.view.offSlow*a:0;e.off+=m(s-e.off,-u.view.offRate*n,u.view.offRate*n);let c=e.vx+(e.steam?4:0),l=this.wind();!e.ground&&!e.steam&&(c+=l*u.wind),this.pull&&(c+=e.ground?.8:1.6),e.x+=Math.max(2,c)*n,e.inv>0&&(e.inv-=n),e.flash>0&&(e.flash-=n);let d=t.jump&&!e.wasJump;e.wasJump=t.jump,d?e.buf=I.buffer:e.buf-=n,e.duck=!r&&t.duck&&e.ground?1:0;let f=this.road.under(e.x,e.fall?0:I.grace);if(e.ground?f.y>-50&&f.y-e.y<.7?(e.y=f.y,e.coyote=I.coyote,f.slab&&f.slab.crumble&&!f.slab.on&&(f.slab.on=.001,this.ev(`crumble`,{x:e.x,y:e.y})),e.slab=f.slab):(e.ground=0,e.vy=0,e.air=0):e.coyote-=n,e.buf>0&&(e.ground||e.coyote>0)&&!e.steam&&!e.fall&&(e.vy=re*I.jumpT*Math.sqrt(i.jump),e.ground=0,e.coyote=0,e.buf=0,e.cut=0,e.air=0,e.jumped=1,e.jx=e.x,this.ev(`jump`,e)),!e.ground){e.air+=n,e.jumped&&!e.steam&&!t.jump&&e.vy>0&&!e.cut&&(e.vy*=I.cut,e.cut=1);let i=re*(e.vy<0?I.fall:1);!r&&t.duck&&e.vy<6&&!e.fall&&(i+=I.slam*1.6),e.vy=Math.max(-26,e.vy-i*n),e.y+=e.vy*n;let a=this.road.gapAt(e.x);a&&!e.fall&&(e.overGap=a),e.fall?e.y<this.road.base(e.x)-2.4&&(this.D.rescue&&e.hull>1&&!this.o.assist.never?(this.damage(e,1),e.vy=21,e.fall=0,e.steam=1,e.jumped=0,this.ev(`rescue`,e)):this.o.assist.never?(e.vy=21,e.fall=0,e.steam=1,e.jumped=0,this.ev(`rescue`,e)):this.crash(e,`fall`)):e.vy<=0&&f.y>-50&&e.y<=f.y?e.y>f.y-1?(e.y=f.y,e.ground=1,e.jumped=0,e.steam=0,this.ev(`land`,{x:e.x,y:e.y,v:e.vy,air:e.air}),e.vy=0,e.overGap&&e.x>e.overGap.x0&&(e.overGap.scored||(e.overGap.scored=1,this.tally.craters++,this.add(u.score.crater*this.mult()),this.link(),this.ev(`clear`,{x:e.x,y:e.y})),e.overGap=null)):e.fall=1:f.gap&&e.y<f.gap.y-.35&&(e.fall=1)}e.cd-=n,!r&&(t.fire||this.o.assist.auto)&&e.cd<=0&&!e.fall&&this.shoot(e)}shoot(e){let t=e.lvl,n=+!e.ground,r=e.tool,i=e.x+ne.muzzleX,a=e.y+(e.duck?.65:ne.muzzleY),o=e.x+ne.turretX,s=e.y+(e.duck?1.2:ne.turretY);e.cd=1/(r===`lance`?4.6:ne.rate),this.tally.shots+=2;let c=(t,i,a,o,s={})=>{this.fire.length<160&&this.fire.push({id:this.uid++,x:t,y:i,vx:Math.cos(a)*o,vy:Math.sin(a)*o,d:1,r:.2,gold:n,k:r,life:ne.range/o+(a>.6?.1:0),p:e.i,...s})},l=n?m(e.vy*.004,-.09,.07):0,u=Math.PI/2;if(r===`twin`)c(i,a,l,ne.speed),c(o,s,u,ne.up);else if(r===`wide`){for(let e=-Math.ceil(t/2);e<=Math.ceil(t/2);e++)t===1&&e<0||c(i,a,l+Math.max(-.02,e*.13),ne.speed,{d:.8});for(let e=0;e<=t;e++)c(o+(e-t/2)*.35,s,u-(e-t/2)*.17,ne.up,{d:.75})}else if(r===`lance`){let e=1.9+t*.55;c(i,a,l,ne.speed*1.25,{d:e,r:.24+t*.05,pierce:1}),c(o,s,u,ne.up*1.25,{d:e,r:.24+t*.05,pierce:1})}else{c(i,a,l,ne.speed);for(let e=0;e<t+1;e++)c(o+(e-t/2)*.4,s,u+(e-t/2)*-.35,ne.up*.72,{d:.62,seek:1,life:1.15})}this.ev(`shot`,{x:i,y:a,ux:o,uy:s,gold:n,k:r,p:e.i,duck:e.duck})}stepFire(e){let t=this.fire;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life-=e,r.seek){let t=null,n=90;for(let e of this.foes)if(e.k>0&&e.kind!==`cargo`&&e.y>this.gy+.4){let i=(e.x-r.x)**2+(e.y-r.y)**2;i<n&&(n=i,t=e)}if(this.boss&&!this.boss.dead){for(let e of this.boss.parts)if(e.on&&e.weak){let i=(e.x-r.x)**2+(e.y-r.y)**2;i<Math.max(n,160)&&(n=i,t=e)}}if(t){let n=Math.atan2(r.vy,r.vx),i=Math.atan2(t.y-r.y,t.x-r.x)-n;i=Math.atan2(Math.sin(i),Math.cos(i));let a=n+m(i,-7*e,7*e),o=Math.hypot(r.vx,r.vy);r.vx=Math.cos(a)*o,r.vy=Math.sin(a)*o}}r.x+=(r.vx+this.vs)*e,r.y+=r.vy*e,r.life<=0||r.y>this.gy+14?t.splice(n,1):Math.abs(r.vy)<14&&r.y<this.road.base(r.x)+.05&&!this.road.gapAt(r.x)&&(this.ev(`snow`,r),t.splice(n,1))}}stepShots(e){let t=this.shots;for(let n=t.length-1;n>=0;n--){let r=t[n];r.t+=e,r.vy-=r.g*e;let i=this.stun>0?.25:1;r.x+=(r.vx*i+(r.world?0:this.vs))*e,r.y+=r.vy*i*e;let a=this.road.base(r.x),o=r.x-this.cam;if(o<-14||o>26||r.y>this.gy+16||r.t>9)t.splice(n,1);else if(r.y<a+.1){if(this.road.gapAt(r.x)){r.y<a-4&&t.splice(n,1);continue}this.ev(r.k===`pearl`?`plop`:`splat`,r),r.k===`seed`&&o>7.5&&this.clearAhead(r.x,4.5)&&this.road.add(`spike`,r.x,{r:.6,h:1,hp:2,grow:0}),t.splice(n,1)}}let n=this.beams;for(let t=n.length-1;t>=0;t--){let r=n[t];r.t+=e,r.src&&r.src.kind&&!this.foes.includes(r.src)?n.splice(t,1):(r.t>=r.warn&&!r.on&&(r.on=1,this.ev(`beam`,{x:this.cam+8,y:this.gy+(r.y||4)})),r.t>r.warn+r.dur&&n.splice(t,1))}let r=this.marks;for(let t=r.length-1;t>=0;t--){let n=r[t];if(n.t+=e,!(n.t<n.dur)){if(r.splice(t,1),n.k===`drop`)n.ok&&this.road.add(`crate`,n.x,{r:.8,h:1.45,hp:3,skin:n.kind,y:this.road.base(n.x)}),this.ev(`thud`,{x:n.x,y:this.road.base(n.x),kind:n.kind});else if(n.k===`quake`&&this.clearAhead(n.x,6)){let e={id:this.uid+++1e6,x0:n.x-n.w/2,x1:n.x+n.w/2,kind:`crack`,seed:this.rng.i(1,999),y:this.road.base(n.x)};this.road.gaps.push(e),this.road.gaps.sort((e,t)=>e.x0-t.x0),this.ev(`quake`,e)}}}}props(e){let t=this.road.t;for(let n of this.road.props){if(n.dead){n.dead+=e;continue}n.t+=e,n.flash>0&&(n.flash-=e),n.slab&&(n.y=this.road.slabY(n.slab)+1.2);let r=n.x-this.cam;if(!(r>24||r<-14)){if(n.kind===`spike`&&n.grow<1)n.grow=Math.min(1,n.grow+e*2);else if(n.kind===`bar`)n.h0=n.mv?1.18+Math.max(0,Math.sin(t*Math.PI*2/n.per+n.ph))*1.9:1.18;else if(n.kind===`vent`){let e=(t+n.ph)%n.per,i=e<n.per*.55;i&&!n.on&&r<18&&this.ev(`vent`,n),n.on=i,n.c=e}else if(n.kind===`icicle`){if(n.st===0&&r<10.5&&r>0)n.st=1,n.ft=0,this.ev(`creak`,n);else if(n.st===1)n.ft+=e,n.ft>.42*this.D.warn&&(n.st=2);else if(n.st===2){n.vy-=34*e,n.y+=n.vy*e;let t=this.road.base(n.x);n.y<t+.5&&(this.road.gapAt(n.x)?n.dead=.01:(n.y=t,n.st=3,n.h=.9,this.ev(`shatter`,n)))}}else n.kind===`geyser`&&n.cd>0&&(n.cd-=e)}}}power(e,t){t===`shield`?e.shield=1:e.tool===t?e.lvl=Math.min(u.power.max,e.lvl+1):(e.tool=t,e.lvl=Math.max(1,e.lvl)),this.add(500),this.link(),this.ev(`power`,{x:e.x,y:e.y,k:t,p:e.i,lvl:e.lvl})}hits(e){let t=this.fire;for(let e=t.length-1;e>=0;e--){let n=t[e],r=n.d*(n.gold?ne.air:1),i=!1,a=n.seen||(n.pierce?n.seen=new Set:null);for(let e of this.foes){if(e.k<=0||e.kind===`cargo`||a?.has(e.id))continue;let t=!1;if(e.kind===`tether`)for(let r of[e.y0,e.y1])Math.hypot(n.x-e.x,n.y-this.gy-r)<.62+n.r&&(t=!0);else if(e.kind===`parasol`&&e.open&&n.vy>Math.abs(n.vx)&&Math.abs(n.x-e.x)<1.75&&n.y>e.y-.9&&n.y<e.y+.6&&!n.gold){this.ev(`ping`,n),i=!0;break}else{let r=e.r+n.r+.08;t=(n.x-e.x)**2+(n.y-e.y)**2<r*r}if(t&&(this.tally.hits++,n.gold&&this.tally.gold++,e.hp-=r,e.flash=.08,this.chainT=Math.max(this.chainT,this.chain?u.chain.hold:0),a?a.add(e.id):i=!0,e.hp<=0?this.kill(e,n):this.ev(`hit`,n),i))break}if(!i&&this.boss&&!this.boss.dead&&!(this.boss.trans>0)){let e=this.boss;for(let t of e.parts)if(t.on&&!a?.has(e.id+t.id)&&(n.x-t.x)**2+(n.y-t.y)**2<(t.r+n.r)**2){t.weak?(e.hp-=r,e.flash=.06,t.flash=.08,this.tally.hits++,this.chainT=u.chain.hold,this.add(5),this.ev(`bosshit`,n),e.nl=(e.nl||0)+r,e.nl>9&&(e.nl=0,this.link()),a?a.add(e.id+t.id):i=!0,e.hp<=0&&(this.bossDown(e),i=!0)):(this.ev(`ping`,n),i=!0);break}}if(!i){for(let e of this.road.props)if(!(e.dead||e.hp===void 0||e.x<n.x-3||e.x>n.x+3||a?.has(e.id))&&(e.kind===`pylon`?Math.abs(n.x-e.x)<.75&&n.y<e.y+e.h+.5:e.kind===`icicle`?e.st<3?Math.abs(n.x-e.x)<.6&&n.y>e.y-1.2&&n.y<e.y+1.2:Math.abs(n.x-e.x)<.6&&n.y<e.y+.95:Math.abs(n.x-e.x)<(e.r||.6)+n.r&&n.y<e.y+(e.h||1)+.15)&&(e.hp-=r,e.flash=.08,a?a.add(e.id):i=!0,this.chainT=Math.max(this.chainT,this.chain?u.chain.hold:0),e.hp<=0?this.smash(e,n):this.ev(`chip`,{x:n.x,y:n.y,d:e}),i))break}i&&t.splice(e,1)}for(let e of this.players){if(e.dead)continue;let t=e.x-I.half,n=e.x+I.half,r=e.y+I.foot,i=e.y+(e.duck?I.duckTop:I.top);for(let a of this.road.props){if(a.dead||Math.abs(a.x-e.x)>3)continue;let o=e.y+.8;if(a.kind===`spark`){Math.hypot(a.x-e.x,a.y-o)<1.15&&(a.dead=.01,this.add(u.score.spark*this.mult()),this.chain&&(this.chainT=Math.max(this.chainT,1.2)),this.ev(`spark`,a));continue}if(a.kind===`mitten`){if(Math.hypot(a.x-e.x,a.y-o)<1.3){a.dead=.01;let e=this.mkey(a.seg);this.mittens.add(e),this.found.push(e),this.add(u.score.mitten),this.link(2),this.ev(`mitten`,{x:a.x,y:a.y,k:e})}continue}if(a.kind===`geyser`){a.cd<=0&&Math.abs(a.x-e.x)<.9&&e.y<a.y+3.6&&e.vy<17.9&&(e.vy=u.geyser,e.ground=0,e.jumped=0,e.steam=1,e.air=0,e.buf=0,a.cd=.8,this.ev(`geyser`,a));continue}if(e.inv>0)continue;let s=!1;a.kind===`bar`?s=Math.abs(a.x-e.x)<I.half+.12&&i>a.y+(a.h0??1.18)&&r<a.y+(a.h0??1.18)+1.7:a.kind===`vent`?s=a.on&&y(a.x,m(o,a.y,a.y+1.15),.28,t,r,n,i):a.kind===`icicle`?s=a.st<3?a.st===2&&y(a.x,a.y-.4,.35,t,r,n,i):y(a.x,a.y+.35,.36,t,r,n,i):a.kind===`pylon`||a.kind===`arch`?s=!1:a.r&&(s=y(a.x,a.y+a.h*.42,a.h*.42,t,r,n,i)&&!(a.grow<.6)),s&&(a.hp!==void 0&&this.smash(a,null),this.damage(e,1,a.kind))}for(let t of this.picks)!t.dead&&Math.hypot(t.x-e.x,t.y-e.y-.8)<1.5&&(t.dead=1,this.power(e,t.k));if(!(e.inv>0||e.dead)){for(let a of this.foes)if(a.k>0&&a.kind!==`pod`&&!(this.stun>0)&&k(this,a,t,r,n,i)){this.damage(e,1,a.kind),a.kind!==`cargo`&&this.kill(a,null);break}if(!(e.inv>0||e.dead)){for(let t=this.shots.length-1;t>=0;t--){let n=this.shots[t];if(y(n.x,n.y,n.r,e.x-I.shot,r,e.x+I.shot,i-.1)){this.shots.splice(t,1),this.damage(e,1,`shot`);break}}if(!(e.inv>0||e.dead)){for(let t of this.beams)if(t.on&&(t.col?Math.abs(e.x-t.x)<I.half+.25:r<this.gy+t.y+.12&&i>this.gy+t.y-.12)){this.damage(e,1,`beam`);break}if(!(e.inv>0||e.dead)&&this.boss&&!this.boss.dead){for(let a of this.boss.parts)if(a.on&&a.hurt&&y(a.x,a.y,a.r*.8,t,r,n,i)){this.damage(e,1,`boss`);break}}}}}}for(let t of this.picks){t.t+=e,t.x+=(this.vs-2.6)*e;let n=this.road.base(t.x)+1;t.y+=(n-t.y)*Math.min(1,e*2.6),t.x<this.cam-13&&(t.dead=1)}this.picks.some(e=>e.dead)&&(this.picks=this.picks.filter(e=>!e.dead)),this.foes.some(e=>e.dead)&&(this.foes=this.foes.filter(e=>!e.dead))}smash(e,t){if(e.dead)return;e.dead=.01;let n={rock:40,boulder:120,big:300,spike:60,mine:80,icicle:90,crate:120,secret:500,pylon:1e3}[e.kind]||50;if(t&&(this.add(n*this.mult()*(t.gold?2:1)),this.link()),this.ev(`smash`,e),e.kind===`secret`&&t&&(this.secrets.push(this.zone),this.add(u.score.secret),this.picks.push({id:this.uid++,k:`shield`,x:e.x,y:e.y+2,t:0}),this.ev(`secret`,e)),e.kind===`pylon`&&t){let n=0;for(let e of this.shots)n++,this.ev(`gem`,e);this.shots.length=0,this.beams.length=0,this.stun=3,this.add(n*100*this.mult()),this.link(Math.min(10,n));for(let e of this.foes)e.k>0&&e.kind!==`pod`&&(e.hp-=2,e.flash=.2,e.hp<=0&&this.kill(e,t));this.ev(`flare`,{x:e.x,y:e.y+4,n})}}kill(e,t){if(e.dead)return;e.dead=1,e.k=-999,e.hp=0;let n=S[e.kind];t&&(this.kills++,this.add(n.pts*this.mult()*(t.gold?2:1)),this.link()),this.ev(`kill`,{x:e.x,y:e.y,kind:e.kind,gold:t?.gold,r:e.r,f:e,pts:n.pts*this.mult()*(t?.gold?2:1)}),e.kind===`pod`?t&&this.picks.push({id:this.uid++,k:e.gift,x:e.x,y:e.y,t:0}):(--e.g.left<=0&&e.g.n>2&&t&&(this.add(500*this.mult()),this.ev(`squad`,{x:e.x,y:e.y,n:e.g.n})),this.D.brutal&&t&&e.id%3==0&&e.y>this.gy+1.5&&e.rx>1&&this.stun<=0&&this.aim(e.x,e.y,6.4,1))}bossDown(e){if(e.phase+1<e.phases)e.phase++,e.hp=e.max[e.phase],e.trans=1.6,this.bphase=e.phase,this.at=`boss`,this.shots.length=0,this.beams.length=0,this.marks.length=0,this.pull=0,e.bl=[null,null],this.ev(`phase`,e),this.ev(`say`,{key:`phase.`+e.type}),this.pod();else{e.dead=.001,this.bphase=0,this.shots.length=0,this.beams.length=0,this.marks.length=0,this.foes=this.foes.filter(e=>e.kind===`pod`),this.pull=0,this.setWind(0),this.windO=null,this.add(e.mini?5e3:15e3),this.link(5);for(let e of this.players)e.inv=Math.max(e.inv,3);this.ev(`bossdead`,e),this.ev(`say`,{key:`down.`+e.type})}}damage(e,t,n){if(!(e.inv>0||e.dead||this.o.assist.never)){if(this.segStat.hit++,this.hitsTaken=(this.hitsTaken||0)+1,e.shield)e.shield=0,e.inv=1.2,this.ev(`shieldbreak`,e);else{if(e.hull-=t,e.hull<=0)return this.crash(e,n);e.inv=I.invuln,e.flash=.2,this.ev(`hurt`,{x:e.x,y:e.y,why:n,p:e.i})}}}crash(e,t){e.dead||(e.dead=.001,e.lvl=Math.max(0,e.lvl-1),e.lvl||(e.tool=`twin`),e.shield=0,this.deaths++,this.why=t,this.chain=0,this.ev(`crash`,{x:e.x,y:e.y,why:t,p:e.i}),this.players.every(e=>e.dead)&&(this.state=`dead`,this.stateT=0))}revive(e){let t=this.players.find(t=>t!==e&&!t.dead);e.dead=0,e.x=t?t.x-1:this.cam,e.y=this.gy+6,e.vy=0,e.ground=0,e.jumped=0,e.steam=1,e.fall=0,e.inv=2.4,e.hull=e.hullMax,e.off=0,this.ev(`revive`,e)}retry(){this.lives<=0?(this.state=`broke`,this.over=1,this.ev(`broke`,{conts:this.conts})):(this.lives--,this.again())}again(){if(this.tries++,this.state=`play`,this.stateT=0,this.first=!1,this.endless||this.rush){this.level=Math.max(0,this.level-+(this.level>0)),this.begin(this.seg,!1,!1,`start`,this.bphase||0);return}let e=this.at===`boss`?`boss`:this.at===`mini`||this.at===`aftermini`?`mini`:`start`;this.begin(this.seg,!1,!1,e===`start`?`start`:e,this.bphase)}cont(){return this.conts<=0?!1:(this.conts--,this.used++,this.over=0,this.lives=this.D.lives-1,this.score=0,this.nextLife=u.score.life,this.lifeStep=0,this.again(),!0)}},oe=u.rover,se=2*oe.jumpH/(oe.jumpT*oe.jumpT),ce=1/30,le=[];for(let e of[0,1,-1])le.push({mv:e,j:-1,d:0},{mv:e,j:0,d:0},{mv:e,j:0,d:0,tap:.1},{mv:e,j:.12,d:0},{mv:e,j:.25,d:0},{mv:e,j:.42,d:0},{mv:e,j:-1,d:1},{mv:e,j:.6,d:1});var ue=class{constructor(e={}){this.o={skill:1,fire:1,...e},this.t=0,this.plan=le[0],this.pt=0,this.out={mv:0,jump:!1,duck:!1,fire:!0}}input(e,t,n){if(this.t-=n,this.pt+=n,this.t<=0){this.t=.05;let n=null,r=1e9;for(let i of le){let a=this.cost(e,t,i);a<r-1e-6&&(r=a,n=i)}this.plan=n,this.pt=0,this.c=r}let r=this.plan,i=this.out;i.mv=r.mv;let a=r.j>=0&&this.pt>=r.j;return t.ground?(i.jump=a&&!t.wasJump,a&&(this.holdT=r.tap||9)):i.jump=t.jumped&&t.vy>0&&r.keep!==0&&t.air<(this.holdT||9),i.duck=!!r.d&&t.ground,i.fire=!!this.o.fire,i}cost(e,t,n){let r=t.x,i=t.y,a=t.vy,o=t.vx,s=t.ground,c=0,l=Math.abs(n.mv)*.4+(n.j>=0?.6:0)+(n.d?.3:0),d=!1,f=t.steam,p=t.off,h=e.cam,g=e.wind()*u.wind,_=e.road,v=_.t;e.stun;let b=t.V,x=n.tap||9,S=0,C=t.inv;for(let w=0;w<40;w++){c+=ce,C-=ce;let T=n.mv>0?oe.fast*b.fast:n.mv<0?oe.slow*b.slow:oe.cruise;o+=m(T-o,-oe.accel*ce,oe.accel*ce);let E=o+(s?0:f?4:g);r+=E*ce;let D=n.mv>0?u.view.offFast:n.mv<0?u.view.offSlow:0;p+=m(D-p,-u.view.offRate*ce,u.view.offRate*ce),h=r-p,_.t=v+c;let O=_.under(r,oe.grace+.06),k=n.d&&s;if(s&&(O.y>-50&&O.y-i<.7?i=O.y:a=s=0),s&&!d&&n.j>=0&&c>=n.j&&(a=se*oe.jumpT*Math.sqrt(b.jump),s=0,d=!0,S=0),!s){if(S+=ce,d&&!f&&S>x&&a>6&&(a*=oe.cut),a-=se*(a<0?oe.fall:1)*ce,i+=a*ce,a<=0&&O.y>-50&&i<=O.y){if(i>O.y-1.1)i=O.y,s=1,f=0,O.slab&&O.slab.crumble&&(l+=0);else return _.t=v,l+1e3-w*5}else if(O.gap&&i<O.gap.y-.3)return _.t=v,l+1e3-w*5}for(let e of _.props)e.kind===`geyser`&&!e.dead&&Math.abs(e.x-r)<.92&&i<e.y+3.6&&a<17.9&&e.cd<=0&&!f&&(a=u.geyser,s=0,f=1,d=!0,S=0);if(C>0)continue;let A=r-oe.half-.12,j=r+oe.half+.12,ee=i+oe.foot-.1,M=i+(k?oe.duckTop:oe.top)+.12,N=0,P=300*(1-w/60);for(let e of _.props)if(!(e.dead||e.x<r-3||e.x>r+3)){if(e.kind===`bar`){let t=e.y+(e.mv?1.18+Math.max(0,Math.sin(_.t*Math.PI*2/e.per+e.ph))*1.9:1.18);Math.abs(e.x-r)<oe.half+.2&&M>t&&ee<t+1.7&&(N=1)}else e.kind===`vent`?(_.t+e.ph)%e.per<e.per*.6&&Math.abs(e.x-r)<oe.half+.35&&ee<e.y+1.45&&(N=1):e.kind===`icicle`?((e.st===3?Math.abs(e.x-r)<oe.half+.45&&ee<e.y+.8:e.st>0&&Math.abs(e.x-r)<oe.half+.45&&e.y+e.vy*c-17*c*c<M+1&&e.y+e.vy*c-17*c*c>ee-.5)||e.st===2&&Math.abs(e.x-r)<oe.half+.45&&ee<_.base(e.x)+.9&&c>.6)&&(N=1):e.r&&e.kind!==`icicle`&&y(e.x,e.y+e.h*.42,e.h*.42+.05,A,ee,j,M)&&(N=e.hp>0&&c*8>e.hp*1.3&&this.o.fire&&e.x>t.x+2.5?.3:1)}for(let t of e.shots)y(t.x+(t.vx+(t.world?0:e.vs))*c+(h-e.cam-e.vs*c)*+!t.world,t.y+t.vy*c-t.g*c*c/2,t.r+.12,r-oe.shot,ee,r+oe.shot,M)&&(N=1);for(let t of e.foes){if(t.k+c<=0||t.kind===`pod`||e.stun>c)continue;let n=t.pvx||0,i=t.pvy||0,a=t.wx===void 0?t.x+n*c+(h-e.cam-e.vs*c):t.x+n*c,o=t.y+i*c;if(t.kind===`tether`)Math.abs(a-r)<oe.half+.35&&e.gy+t.y1>ee&&e.gy+t.y0<M&&(N=1);else if(t.kind===`cargo`)Math.abs(a-r)<2.6&&o-1.2<M&&(N=1);else if(t.kind===`hopper`||t.kind===`roller`){let e=t.y;if(t.kind===`hopper`){let n=(t.k+c+t.i*.31)%1.25/1.25;e=_.base(a)+t.r+Math.max(0,Math.sin((n-.14)/.86*Math.PI))*2.9}y(a,e,t.r*.85,A,ee,j,M)&&(N=1)}else y(a,o,t.r*.85,A,ee,j,M)&&(N=1)}for(let t of e.beams)c+t.t>t.warn-.04&&c+t.t<t.warn+t.dur+.04&&(t.col?Math.abs(r-t.x)<oe.half+.5:ee<e.gy+t.y+.18&&M>e.gy+t.y-.18)&&(N=1);for(let t of e.marks)(t.k===`quake`&&c+t.t>t.dur&&Math.abs(r-t.x)<t.w/2&&i<e.gy+.4||t.k===`drop`&&c+t.t>t.dur-.1&&Math.abs(r-t.x)<1.8&&i<e.gy+1.4)&&(N=1);if(e.boss&&!e.boss.dead)for(let t of e.boss.parts)t.on&&t.hurt&&y(t.x+(t.pvx||0)*c+(h-e.cam-e.vs*c),t.y+(t.pvy||0)*c,t.r*.85,A,ee,j,M)&&(N=1);if(N&&(l+=P*N*ce*12,N===1))return _.t=v,l+P;for(let t of e.picks)Math.hypot(t.x+(e.vs-2.6)*c-r,0)<1.3&&Math.abs(i+.8-t.y)<1.4&&(l-=3*ce*10)}_.t=v,s||(l+=.5);let w=e.boss;if(w&&!w.dead){let e=w.parts.find(e=>e.on&&e.weak);e&&e.ry>4?l+=Math.min(6,Math.abs(e.rx-p))*.25:e&&e.ry>1.8&&n.j>=0&&(l-=.7)}else{let t=9;for(let n of e.foes)n.k>0&&n.kind!==`cargo`&&n.ry>3&&(t=Math.min(t,Math.abs(n.rx-p)));t<9&&(l+=t*.12)}return l}static track(e,t){for(let n of e.foes)n.wx,n.px!==void 0&&(n.pvx=(n.x-n.px)/t,n.pvy=(n.y-n.py)/t),n.px=n.x,n.py=n.y;if(e.boss)for(let n of e.boss.parts)n.px!==void 0&&(n.pvx=(n.x-n.px)/t,n.pvy=(n.y-n.py)/t),n.px=n.x,n.py=n.y}},de=`attached`,fe=1e3,pe=1001,me=1002,he=1003,ge=1004,_e=1005,et=1006,tt=1007,nt=1008,rt=1009,L=1010,it=1011,at=1012,ot=1013,st=1014,ct=1015,lt=1016,ut=1017,dt=1018,ft=1020,R=35902,pt=35899,z=1021,mt=1022,ht=1023,gt=1026,_t=1027,en=1028,tn=1029,nn=1030,rn=1031,an=1033,on=33776,sn=33777,cn=33778,ln=33779,un=35840,dn=35841,fn=35842,pn=35843,mn=36196,hn=37492,gn=37496,_n=37488,er=37489,tr=37490,nr=37491,rr=37808,ir=37809,ar=37810,or=37811,sr=37812,cr=37813,lr=37814,ur=37815,dr=37816,fr=37817,pr=37818,mr=37819,hr=37820,gr=37821,_r=36492,ei=36494,ti=36495,ni=36283,ri=36284,ii=36285,ai=36286,oi=2300,si=2301,ci=2302,li=2303,ui=2400,di=2401,fi=2402,pi=3200,mi=`srgb`,hi=`srgb-linear`,gi=`linear`,_i=`srgb`,ea=7680,ta=35044,na=35048,ra=2e3;function ia(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var aa={};function oa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ca(...e){let t=e.join(` `);t in aa||(aa[t]=!0,B(...e))}var la={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ua=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},da=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fa=Math.PI/180,pa=180/Math.PI;function ma(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(da[e&255]+da[e>>8&255]+da[e>>16&255]+da[e>>24&255]+`-`+da[t&255]+da[t>>8&255]+`-`+da[t>>16&15|64]+da[t>>24&255]+`-`+da[n&63|128]+da[n>>8&255]+`-`+da[n>>16&255]+da[n>>24&255]+da[r&255]+da[r>>8&255]+da[r>>16&255]+da[r>>24&255]).toLowerCase()}function ha(e,t,n){return Math.max(t,Math.min(n,e))}function ga(e,t,n){return(1-n)*e+n*t}function _a(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function eo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ha(this.x,e.x,t.x),this.y=ha(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ha(this.x,e,t),this.y=ha(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ha(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ha(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},to=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ha(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ro.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ro.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ha(this.x,e.x,t.x),this.y=ha(this.y,e.y,t.y),this.z=ha(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ha(this.x,e,t),this.y=ha(this.y,e,t),this.z=ha(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ha(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ha(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},no=new U,ro=new to,W=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(io.makeScale(e,t)),this}rotate(e){return this.premultiply(io.makeRotation(-e)),this}translate(e,t){return this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},io=new W,ao=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oo=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),so=function(){let e={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=co(e.r),e.g=co(e.g),e.b=co(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lo(e.r),e.g=lo(e.g),e.b=lo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ca(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ca(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hi]:{primaries:t,whitePoint:r,transfer:gi,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:r,transfer:_i,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),e}();function co(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var uo,fo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{uo===void 0&&(uo=ia(`canvas`)),uo.width=e.width,uo.height=e.height;let t=uo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=uo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ia(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=co(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(co(t[e]/255)*255):t[e]=co(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},po=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ho(r[t].image)):e.push(ho(r[t]))}else e=ho(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ho(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var go=0,_o=new U,es=class e extends ua{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pe,i=pe,a=et,o=nt,s=ht,c=rt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=ma(),this.name=``,this.source=new mo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fe:e.x-=Math.floor(e.x);break;case pe:e.x=e.x<0?0:1;break;case me:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fe:e.y-=Math.floor(e.y);break;case pe:e.y=e.y<0?0:1;break;case me:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};es.DEFAULT_IMAGE=null,es.DEFAULT_MAPPING=300,es.DEFAULT_ANISOTROPY=1;var ts=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ha(this.x,e.x,t.x),this.y=ha(this.y,e.y,t.y),this.z=ha(this.z,e.z,t.z),this.w=ha(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ha(this.x,e,t),this.y=ha(this.y,e,t),this.z=ha(this.z,e,t),this.w=ha(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ha(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ns=class extends ua{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ts(0,0,e,t),this.scissorTest=!1,this.viewport=new ts(0,0,e,t),this.textures=[];let r=new es({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=class extends ns{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=he,this.minFilter=he,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=he,this.minFilter=he,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/os.setFromMatrixColumn(e,0).length(),i=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cs,e,ls)}lookAt(e,t,n){let r=this.elements;return fs.subVectors(e,t),fs.lengthSq()===0&&(fs.z=1),fs.normalize(),us.crossVectors(n,fs),us.lengthSq()===0&&(Math.abs(n.z)===1?fs.x+=1e-4:fs.z+=1e-4,fs.normalize(),us.crossVectors(n,fs)),us.normalize(),ds.crossVectors(fs,us),r[0]=us.x,r[4]=ds.x,r[8]=fs.x,r[1]=us.y,r[5]=ds.y,r[9]=fs.y,r[2]=us.z,r[6]=ds.z,r[10]=fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=os.set(r[0],r[1],r[2]).length(),o=os.set(r[4],r[5],r[6]).length(),s=os.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ss.copy(this);let c=1/a,l=1/o,u=1/s;return ss.elements[0]*=c,ss.elements[1]*=c,ss.elements[2]*=c,ss.elements[4]*=l,ss.elements[5]*=l,ss.elements[6]*=l,ss.elements[8]*=u,ss.elements[9]*=u,ss.elements[10]*=u,t.setFromRotationMatrix(ss),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ra,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ra,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new U,ss=new G,cs=new U(0,0,0),ls=new U(1,1,1),us=new U,ds=new U,fs=new U,ps=new G,ms=new to,hs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ha(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ha(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ha(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ha(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ha(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ha(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ps.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ps,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ms.setFromEuler(this),this.setFromQuaternion(ms,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER=`XYZ`;var gs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_s=0,ec=new U,tc=new to,nc=new G,rc=new U,ic=new U,ac=new U,oc=new to,sc=new U(1,0,0),cc=new U(0,1,0),lc=new U(0,0,1),uc={type:`added`},dc={type:`removed`},fc={type:`childadded`,child:null},pc={type:`childremoved`,child:null},mc=class e extends ua{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=ma(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new hs,r=new to,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.multiply(tc),this}rotateOnWorldAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.premultiply(tc),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(cc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(cc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nc.lookAt(ic,rc,this.up):nc.lookAt(rc,ic,this.up),this.quaternion.setFromRotationMatrix(nc),r&&(nc.extractRotation(r.matrixWorld),tc.setFromRotationMatrix(nc),this.quaternion.premultiply(tc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dc),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nc.multiply(e.parent.matrixWorld)),e.applyMatrix4(nc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,ac),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,oc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};mc.DEFAULT_UP=new U(0,1,0),mc.DEFAULT_MATRIX_AUTO_UPDATE=!0,mc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hc=class extends mc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gc={type:`move`},_c=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},el={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tl={h:0,s:0,l:0},nl={h:0,s:0,l:0};function rl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,so.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=so.workingColorSpace){return this.r=e,this.g=t,this.b=n,so.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=so.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ha(t,0,1),n=ha(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rl(i,r,e+1/3),this.g=rl(i,r,e),this.b=rl(i,r,e-1/3)}return so.colorSpaceToWorking(this,r),this}setStyle(e,t=mi){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let n=el[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return so.workingToColorSpace(il.copy(this),e),Math.round(ha(il.r*255,0,255))*65536+Math.round(ha(il.g*255,0,255))*256+Math.round(ha(il.b*255,0,255))}getHexString(e=mi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=so.workingColorSpace){so.workingToColorSpace(il.copy(this),t);let n=il.r,r=il.g,i=il.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=so.workingColorSpace){return so.workingToColorSpace(il.copy(this),t),e.r=il.r,e.g=il.g,e.b=il.b,e}getStyle(e=mi){so.workingToColorSpace(il.copy(this),e);let t=il.r,n=il.g,r=il.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tl),this.setHSL(tl.h+e,tl.s+t,tl.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tl),e.getHSL(nl);let n=ga(tl.h,nl.h,t),r=ga(tl.s,nl.s,t),i=ga(tl.l,nl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},il=new K;K.NAMES=el;var al=class extends mc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ol=new U,sl=new U,cl=new U,ll=new U,ul=new U,dl=new U,fl=new U,pl=new U,ml=new U,hl=new U,gl=new ts,_l=new ts,eu=new ts,tu=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ol.subVectors(e,t),r.cross(ol);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ol.subVectors(r,t),sl.subVectors(n,t),cl.subVectors(e,t);let a=ol.dot(ol),o=ol.dot(sl),s=ol.dot(cl),c=sl.dot(sl),l=sl.dot(cl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ll)!==null&&ll.x>=0&&ll.y>=0&&ll.x+ll.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ll)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ll.x),s.addScaledVector(a,ll.y),s.addScaledVector(o,ll.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gl.setScalar(0),_l.setScalar(0),eu.setScalar(0),gl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gl,i.x),a.addScaledVector(_l,i.y),a.addScaledVector(eu,i.z),a}static isFrontFacing(e,t,n,r){return ol.subVectors(n,t),sl.subVectors(e,t),ol.cross(sl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ol.subVectors(this.c,this.b),sl.subVectors(this.a,this.b),ol.cross(sl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ul.subVectors(r,n),dl.subVectors(i,n),pl.subVectors(e,n);let s=ul.dot(pl),c=dl.dot(pl);if(s<=0&&c<=0)return t.copy(n);ml.subVectors(e,r);let l=ul.dot(ml),u=dl.dot(ml);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ul,a);hl.subVectors(e,i);let f=ul.dot(hl),p=dl.dot(hl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ul,a).addScaledVector(dl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nu=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(iu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(iu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=iu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,iu):iu.fromBufferAttribute(r,t),iu.applyMatrix4(e.matrixWorld),this.expandByPoint(iu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),au.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),au.copy(e.boundingBox)),au.applyMatrix4(e.matrixWorld),this.union(au)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,iu),iu.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fu),pu.subVectors(this.max,fu),ou.subVectors(e.a,fu),su.subVectors(e.b,fu),cu.subVectors(e.c,fu),lu.subVectors(su,ou),uu.subVectors(cu,su),du.subVectors(ou,cu);let t=[0,-lu.z,lu.y,0,-uu.z,uu.y,0,-du.z,du.y,lu.z,0,-lu.x,uu.z,0,-uu.x,du.z,0,-du.x,-lu.y,lu.x,0,-uu.y,uu.x,0,-du.y,du.x,0];return!gu(t,ou,su,cu,pu)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,ou,su,cu,pu))?!1:(mu.crossVectors(lu,uu),t=[mu.x,mu.y,mu.z],gu(t,ou,su,cu,pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,iu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(iu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ru[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ru[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ru[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ru[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ru[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ru[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ru[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ru[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ru)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ru=[new U,new U,new U,new U,new U,new U,new U,new U],iu=new U,au=new nu,ou=new U,su=new U,cu=new U,lu=new U,uu=new U,du=new U,fu=new U,pu=new U,mu=new U,hu=new U;function gu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hu.fromArray(e,a);let o=i.x*Math.abs(hu.x)+i.y*Math.abs(hu.y)+i.z*Math.abs(hu.z),s=t.dot(hu),c=n.dot(hu),l=r.dot(hu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _u=new U,ed=new H,td=0,nd=class extends ua{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=ct,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ed.fromBufferAttribute(this,t),ed.applyMatrix3(e),this.setXY(t,ed.x,ed.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_u.fromBufferAttribute(this,t),_u.applyMatrix3(e),this.setXYZ(t,_u.x,_u.y,_u.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_u.fromBufferAttribute(this,t),_u.applyMatrix4(e),this.setXYZ(t,_u.x,_u.y,_u.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_u.fromBufferAttribute(this,t),_u.applyNormalMatrix(e),this.setXYZ(t,_u.x,_u.y,_u.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_u.fromBufferAttribute(this,t),_u.transformDirection(e),this.setXYZ(t,_u.x,_u.y,_u.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_a(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=eo(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_a(t,this.array)),t}setX(e,t){return this.normalized&&(t=eo(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_a(t,this.array)),t}setY(e,t){return this.normalized&&(t=eo(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_a(t,this.array)),t}setZ(e,t){return this.normalized&&(t=eo(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_a(t,this.array)),t}setW(e,t){return this.normalized&&(t=eo(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=eo(t,this.array),n=eo(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=eo(t,this.array),n=eo(n,this.array),r=eo(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=eo(t,this.array),n=eo(n,this.array),r=eo(r,this.array),i=eo(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},rd=class extends nd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},id=class extends nd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ad=class extends nd{constructor(e,t,n){super(new Float32Array(e),t,n)}},od=new nu,sd=new U,cd=new U,ld=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?od.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sd.subVectors(e,this.center);let t=sd.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sd,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sd.copy(e.center).add(cd)),this.expandByPoint(sd.copy(e.center).sub(cd)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ud=0,dd=new G,fd=new mc,pd=new U,md=new nu,hd=new nu,gd=new U,_d=class e extends ua{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ma(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?id:rd)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dd.makeRotationFromQuaternion(e),this.applyMatrix4(dd),this}rotateX(e){return dd.makeRotationX(e),this.applyMatrix4(dd),this}rotateY(e){return dd.makeRotationY(e),this.applyMatrix4(dd),this}rotateZ(e){return dd.makeRotationZ(e),this.applyMatrix4(dd),this}translate(e,t,n){return dd.makeTranslation(e,t,n),this.applyMatrix4(dd),this}scale(e,t,n){return dd.makeScale(e,t,n),this.applyMatrix4(dd),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pd).negate(),this.translate(pd.x,pd.y,pd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ad(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];md.setFromBufferAttribute(n),this.morphTargetsRelative?(gd.addVectors(this.boundingBox.min,md.min),this.boundingBox.expandByPoint(gd),gd.addVectors(this.boundingBox.max,md.max),this.boundingBox.expandByPoint(gd)):(this.boundingBox.expandByPoint(md.min),this.boundingBox.expandByPoint(md.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ld);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(md.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hd.setFromBufferAttribute(n),this.morphTargetsRelative?(gd.addVectors(md.min,hd.min),md.expandByPoint(gd),gd.addVectors(md.max,hd.max),md.expandByPoint(gd)):(md.expandByPoint(hd.min),md.expandByPoint(hd.max))}md.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gd.fromBufferAttribute(a,t),o&&(pd.fromBufferAttribute(e,t),gd.add(pd)),r=Math.max(r,n.distanceToSquared(gd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new nd(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new nd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gd.fromBufferAttribute(e,t),gd.normalize(),e.setXYZ(t,gd.x,gd.y,gd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new nd(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ef=0,tf=class extends ua{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ma(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nf=new U,rf=new U,af=new U,of=new U,sf=new U,cf=new U,lf=new U,n=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nf.copy(this.origin).addScaledVector(this.direction,t),nf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rf.copy(e).add(t).multiplyScalar(.5),af.copy(t).sub(e).normalize(),of.copy(this.origin).sub(rf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(af),o=of.dot(this.direction),s=-of.dot(af),c=of.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rf).addScaledVector(af,d),f}intersectSphere(e,t){nf.subVectors(e.center,this.origin);let n=nf.dot(this.direction),r=nf.dot(nf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nf)!==null}intersectTriangle(e,t,n,r,i){sf.subVectors(t,e),cf.subVectors(n,e),lf.crossVectors(sf,cf);let a=this.direction.dot(lf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;of.subVectors(this.origin,e);let s=o*this.direction.dot(cf.crossVectors(of,cf));if(s<0)return null;let c=o*this.direction.dot(sf.cross(of));if(c<0||s+c>a)return null;let l=-o*of.dot(lf);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},df=class extends tf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new G,pf=new n,mf=new ld,hf=new U,gf=new U,_f=new U,ep=new U,tp=new U,np=new U,rp=new U,ip=new U,ap=class extends mc{constructor(e=new _d,t=new df){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){np.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(tp.fromBufferAttribute(s,e),a?np.addScaledVector(tp,r):np.addScaledVector(tp.sub(t),r))}t.add(np)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mf.copy(n.boundingSphere),mf.applyMatrix4(i),pf.copy(e.ray).recast(e.near),mf.containsPoint(pf.origin)===!1&&(pf.intersectSphere(mf,hf)===null||pf.origin.distanceToSquared(hf)>(e.far-e.near)**2)||(ff.copy(i).invert(),pf.copy(e.ray).applyMatrix4(ff),(n.boundingBox===null||pf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=op(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=op(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=op(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=op(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function op(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gf),e.getVertexPosition(c,_f),e.getVertexPosition(l,ep);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ip.copy(s),ip.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ip);return c<n.near||c>n.far?null:{distance:c,point:ip.clone(),object:e}}(e,t,n,r,gf,_f,ep,rp);if(u){let e=new U;tu.getBarycoord(rp,gf,_f,ep,e),i&&(u.uv=tu.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=tu.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=tu.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};tu.getNormal(gf,_f,ep,t.normal),u.face=t,u.barycoord=e}return u}var sp=new ts,cp=new ts,lp=new ts,up=new ts,dp=new G,fp=new U,pp=new ld,mp=new G,hp=new n,gp=class extends ap{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=de,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nu),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fp),this.boundingBox.expandByPoint(fp)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ld),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fp),this.boundingSphere.expandByPoint(fp)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pp.copy(this.boundingSphere),pp.applyMatrix4(r),e.ray.intersectsSphere(pp)!==!1&&(mp.copy(r).invert(),hp.copy(e.ray).applyMatrix4(mp),this.boundingBox===null||hp.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hp))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ts,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cp.fromBufferAttribute(r.attributes.skinIndex,e),lp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(sp.copy(t),t.set(0,0,0,0)):(sp.set(...t,1),t.set(0,0,0)),sp.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=lp.getComponent(e);if(r!==0){let i=cp.getComponent(e);dp.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(up.copy(sp).applyMatrix4(dp),r)}}return t.isVector4&&(t.w=sp.w),t.applyMatrix4(this.bindMatrixInverse)}},_p=class extends mc{constructor(){super(),this.isBone=!0,this.type=`Bone`}},em=class extends es{constructor(e=null,t=1,n=1,r,i,a,o,s,c=he,l=he,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tm=new G,nm=new G,rm=class e{constructor(e=[],t=[]){this.uuid=ma(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:nm;tm.multiplyMatrices(i,t[r]),tm.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new em(t,e,e,ht,ct);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new _p),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},im=class extends nd{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},am=new G,om=new G,sm=[],cm=new nu,lm=new G,um=new ap,dm=new ld,fm=class extends ap{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new im(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nu),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,am),cm.copy(e.boundingBox).applyMatrix4(am),this.boundingBox.union(cm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ld),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,am),dm.copy(e.boundingSphere).applyMatrix4(am),this.boundingSphere.union(dm)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(um.geometry=this.geometry,um.material=this.material,um.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dm.copy(this.boundingSphere),dm.applyMatrix4(n),e.ray.intersectsSphere(dm)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,am),om.multiplyMatrices(n,am),um.matrixWorld=om,um.raycast(e,sm);for(let e=0,n=sm.length;e<n;e++){let n=sm[e];n.instanceId=i,n.object=this,t.push(n)}sm.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new im(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new em(new Float32Array(r*this.count),r,this.count,en,ct));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pm=new U,mm=new U,hm=new W,gm=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pm.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pm),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),r=this.coplanarPoint(pm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_m=new ld,eh=new H(.5,.5),th=new U,nh=class{constructor(e=new gm,t=new gm,n=new gm,r=new gm,i=new gm,a=new gm){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ra,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_m.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_m.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_m)}intersectsSprite(e){return _m.center.set(0,0,0),_m.radius=.7071067811865476+eh.distanceTo(e.center),_m.applyMatrix4(e.matrixWorld),this.intersectsSphere(_m)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(th.x=r.normal.x>0?e.max.x:e.min.x,th.y=r.normal.y>0?e.max.y:e.min.y,th.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(th)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=class extends es{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ih=class extends es{constructor(e,t,n=st,r,i,a,o=he,s=he,c,l=gt,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ah=class extends ih{constructor(e,t=st,n=301,r,i,a=he,o=he,s,c=gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oh=class extends es{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sh=class e extends _d{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ad(c,3)),this.setAttribute(`normal`,new ad(l,3)),this.setAttribute(`uv`,new ad(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ch=class e extends _d{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ad(a,3)),this.setAttribute(`normal`,new ad(o,3)),this.setAttribute(`uv`,new ad(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lh=class e extends _d{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ad(u,3)),this.setAttribute(`normal`,new ad(d,3)),this.setAttribute(`uv`,new ad(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uh=class e extends _d{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ad(p,3)),this.setAttribute(`normal`,new ad(m,3)),this.setAttribute(`uv`,new ad(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dh=class e extends _d{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ad(p,3)),this.setAttribute(`normal`,new ad(m,3)),this.setAttribute(`uv`,new ad(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mh(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=fh(e[n]);for(let e in r)t[e]=r[e]}return t}function mh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:so.workingColorSpace}var gh={clone:fh,merge:r},_h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tg=class extends tf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_h,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ng=class extends tg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rg=class extends tf{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ig=class extends rg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ha(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ag=class extends tf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},og=class extends tf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var cg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},lg=class extends cg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ui,endingEnd:ui}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case di:i=e,o=2*t-n;break;case fi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case di:a=e,s=2*n-t;break;case fi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ug=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fg=class extends cg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},pg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=sg(t,this.TimeBufferType),this.values=sg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sg(e.times,Array),values:sg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case oi:t=this.InterpolantFactoryMethodDiscrete;break;case si:t=this.InterpolantFactoryMethodLinear;break;case ci:t=this.InterpolantFactoryMethodSmooth;break;case li:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oi;case this.InterpolantFactoryMethodLinear:return si;case this.InterpolantFactoryMethodSmooth:return ci;case this.InterpolantFactoryMethodBezier:return li}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ci,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};pg.prototype.ValueTypeName=``,pg.prototype.TimeBufferType=Float32Array,pg.prototype.ValueBufferType=Float32Array,pg.prototype.DefaultInterpolation=si;var mg=class extends pg{constructor(e,t,n){super(e,t,n)}};mg.prototype.ValueTypeName=`bool`,mg.prototype.ValueBufferType=Array,mg.prototype.DefaultInterpolation=oi,mg.prototype.InterpolantFactoryMethodLinear=void 0,mg.prototype.InterpolantFactoryMethodSmooth=void 0;var hg=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};hg.prototype.ValueTypeName=`color`;var gg=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};gg.prototype.ValueTypeName=`number`;var _g=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)to.slerpFlat(i,0,a,c-o,a,c,s);return i}},e_=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _g(this.times,this.values,this.getValueSize(),e)}};e_.prototype.ValueTypeName=`quaternion`,e_.prototype.InterpolantFactoryMethodSmooth=void 0;var t_=class extends pg{constructor(e,t,n){super(e,t,n)}};t_.prototype.ValueTypeName=`string`,t_.prototype.ValueBufferType=Array,t_.prototype.DefaultInterpolation=oi,t_.prototype.InterpolantFactoryMethodLinear=void 0,t_.prototype.InterpolantFactoryMethodSmooth=void 0;var n_=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};n_.prototype.ValueTypeName=`vector`;var r_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(i_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!i_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function i_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var a_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},o_=class{constructor(e){this.manager=e===void 0?a_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};o_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var s_=new WeakMap,c_=class extends o_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=r_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=s_.get(a);e===void 0&&(e=[],s_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ia(`img`);function s(){l(),t&&t(this);let n=s_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}s_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),r_.remove(`image:${e}`);let n=s_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}s_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r_.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},l_=class extends o_{constructor(e){super(e)}load(e,t,n,r){let i=new es,a=new c_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},u_=class extends mc{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},d_=class extends u_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},f_=new G,p_=new U,m_=new U,h_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=rt,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nh,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ts(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;p_.setFromMatrixPosition(e.matrixWorld),t.position.copy(p_),m_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(m_),t.updateMatrixWorld(),f_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f_,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(f_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},g_=new U,__=new to,e1=new U,t1=class extends mc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(g_,__,e1),e1.x===1&&e1.y===1&&e1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(g_,__,e1.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(g_,__,e1),e1.x===1&&e1.y===1&&e1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(g_,__,e1.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},n1=new U,r1=new H,i1=new H,a1=class extends t1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){n1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(n1.x,n1.y).multiplyScalar(-e/n1.z),n1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(n1.x,n1.y).multiplyScalar(-e/n1.z)}getViewSize(e,t){return this.getViewBounds(e,r1,i1),t.subVectors(i1,r1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},o1=class extends h_{constructor(){super(new a1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},s1=class extends u_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(mc.DEFAULT_UP),this.updateMatrix(),this.target=new mc,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new o1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},c1=class extends h_{constructor(){super(new a1(90,1,.5,500)),this.isPointLightShadow=!0}},l1=class extends u_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new c1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},u1=class extends t1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},d1=class extends h_{constructor(){super(new u1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},f1=class extends u_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mc.DEFAULT_UP),this.updateMatrix(),this.target=new mc,this.shadow=new d1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},p1=class extends _d{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},m1=-90,h1=1,g1=class extends mc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new a1(m1,h1,e,t);r.layers=this.layers,this.add(r);let i=new a1(m1,h1,e,t);i.layers=this.layers,this.add(i);let a=new a1(m1,h1,e,t);a.layers=this.layers,this.add(a);let o=new a1(m1,h1,e,t);o.layers=this.layers,this.add(o);let s=new a1(m1,h1,e,t);s.layers=this.layers,this.add(s);let c=new a1(m1,h1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_1=class extends a1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},e0=RegExp(`[\\[\\]\\.:\\/]`,`g`),t0=`[^\\[\\]\\.:\\/]`,n0=`((?:WC+[\\/:])*)`.replace(`WC`,t0),r0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,t0),i0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,t0),a0=RegExp(`^`+n0+`([^\\[\\]:\\/]+)?`+r0+i0+`$`),o0=[`material`,`materials`,`bones`,`map`],s0=class{constructor(e,t,n){let r=n||c0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},c0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(e0,``)}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);o0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function l0(e,t,n,r){let i=function(e){switch(e){case rt:case L:return{byteLength:1,components:1};case at:case it:case lt:return{byteLength:2,components:1};case ut:case dt:return{byteLength:2,components:4};case st:case ot:case ct:return{byteLength:4,components:1};case R:case pt:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case z:return e*t;case en:case tn:return e*t/i.components*i.byteLength;case nn:case rn:return e*t*2/i.components*i.byteLength;case mt:return e*t*3/i.components*i.byteLength;case ht:case an:return e*t*4/i.components*i.byteLength;case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dn:case pn:return Math.max(e,16)*Math.max(t,8)/4;case un:case fn:return Math.max(e,8)*Math.max(t,8)/2;case mn:case hn:case _n:case er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gn:case tr:case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ir:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ar:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case or:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ur:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _r:case ei:case ti:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ni:case ri:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ii:case ai:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}c0.Composite=s0,c0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},c0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},c0.prototype.GetterByBindingType=[c0.prototype._getValue_direct,c0.prototype._getValue_array,c0.prototype._getValue_arrayElement,c0.prototype._getValue_toArray],c0.prototype.SetterByBindingTypeAndVersioning=[[c0.prototype._setValue_direct,c0.prototype._setValue_direct_setNeedsUpdate,c0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c0.prototype._setValue_array,c0.prototype._setValue_array_setNeedsUpdate,c0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c0.prototype._setValue_arrayElement,c0.prototype._setValue_arrayElement_setNeedsUpdate,c0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c0.prototype._setValue_fromArray,c0.prototype._setValue_fromArray_setNeedsUpdate,c0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function u0(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function d0(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},f0={basic:{uniforms:r([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:r([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:r([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:r([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:r([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:r([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:r([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:r([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:r([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:r([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:r([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:r([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:r([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};f0.physical={uniforms:r([f0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var p0={r:0,b:0,g:0},m0=new G,h0=new W;h0.set(-1,0,0,0,1,0,0,0,1);function g0(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(p0,hh(e)),n.buffers.color.setClear(p0.r,p0.g,p0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ap(new sh(1,1,1),new tg({name:`BackgroundCubeMaterial`,uniforms:fh(f0.backgroundCube.uniforms),vertexShader:f0.backgroundCube.vertexShader,fragmentShader:f0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h0),l.material.toneMapped=so.getTransfer(i.colorSpace)!==_i,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ap(new uh(2,2),new tg({name:`BackgroundMaterial`,uniforms:fh(f0.background.uniforms),vertexShader:f0.background.vertexShader,fragmentShader:f0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=so.getTransfer(i.colorSpace)!==_i,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function _0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ev(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gm,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rv=4,iv=[.125,.215,.35,.446,.526,.582],av=20,ov=256,sv=new u1,cv=new K,lv=null,uv=0,dv=0,fv=!1,pv=new U,mv=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pv}=i;lv=this._renderer.getRenderTarget(),uv=this._renderer.getActiveCubeFace(),dv=this._renderer.getActiveMipmapLevel(),fv=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ey(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_v(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lv,uv,dv),this._renderer.xr.enabled=fv,e.scissorTest=!1,gv(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lv=this._renderer.getRenderTarget(),uv=this._renderer.getActiveCubeFace(),dv=this._renderer.getActiveMipmapLevel(),fv=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:et,minFilter:et,generateMipmaps:!1,type:lt,format:ht,colorSpace:hi,depthBuffer:!1},r=hv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hv(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-rv+1+iv.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-rv?s=iv[o-e+rv-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new _d;h.setAttribute(`position`,new nd(f,3)),h.setAttribute(`uv`,new nd(p,2)),h.setAttribute(`faceIndex`,new nd(m,1)),r.push(new ap(h,null)),i>rv&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(av),i=new U(0,1,0);return new tg({name:`SphericalGaussianBlur`,defines:{n:av,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ty(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new tg({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:ov,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ty(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new ap(new _d,e);this._renderer.compile(t,sv)}_sceneToCubeUV(e,t,n,r,i){let a=new a1(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(cv),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ap(new sh,new df({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(cv),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;gv(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ey()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_v());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gv(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,sv)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-rv?n-d+rv:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,gv(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,sv),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,gv(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,sv)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&V(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):av;m>av&&B(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${av}`);let h=[],g=0;for(let e=0;e<av;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gv(t,3*v*(r>_-rv?r-_+rv:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,sv)}};function hv(e,t,n){let r=new rs(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gv(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _v(){return new tg({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ty(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ey(){return new tg({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ty(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ty(){return`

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
	`}var ny=class extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sh(5,5,5),i=new tg({name:`CubemapFromEquirect`,uniforms:fh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ap(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=et),new g1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function ry(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ny(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function iy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ca(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ay(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?id:rd)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function oy(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function cy(e,t,n){let r=new WeakMap,i=new ts;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new is(h,p,m,u);g.type=ct,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ly(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var uy={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dy(e,t,n,r,i){let a=new rs(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new ih(t,n):void 0}),o=new rs(t,n,{type:lt,depthBuffer:!1,stencilBuffer:!1}),s=new _d;s.setAttribute(`position`,new ad([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new ad([0,2,0,0,2,0],2));let c=new ng({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ap(s,c),u=new u1(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},so.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=uy[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var fy=new es,py=new ih(1,1),my=new is,hy=new t,gy=new rh,_y=[],e2=[],t2=new Float32Array(16),n2=new Float32Array(9),r2=new Float32Array(4);function i2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_y[i];if(a===void 0&&(a=new Float32Array(i),_y[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function a2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function o2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function s2(e,t){let n=e2[t];n===void 0&&(n=new Int32Array(t),e2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function c2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a2(n,t))return;e.uniform2fv(this.addr,t),o2(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(a2(n,t))return;e.uniform3fv(this.addr,t),o2(n,t)}}function d2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a2(n,t))return;e.uniform4fv(this.addr,t),o2(n,t)}}function f2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),o2(n,t)}else{if(a2(n,r))return;r2.set(r),e.uniformMatrix2fv(this.addr,!1,r2),o2(n,r)}}function p2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),o2(n,t)}else{if(a2(n,r))return;n2.set(r),e.uniformMatrix3fv(this.addr,!1,n2),o2(n,r)}}function m2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),o2(n,t)}else{if(a2(n,r))return;t2.set(r),e.uniformMatrix4fv(this.addr,!1,t2),o2(n,r)}}function h2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a2(n,t))return;e.uniform2iv(this.addr,t),o2(n,t)}}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a2(n,t))return;e.uniform3iv(this.addr,t),o2(n,t)}}function e4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a2(n,t))return;e.uniform4iv(this.addr,t),o2(n,t)}}function t4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a2(n,t))return;e.uniform2uiv(this.addr,t),o2(n,t)}}function r4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a2(n,t))return;e.uniform3uiv(this.addr,t),o2(n,t)}}function i4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a2(n,t))return;e.uniform4uiv(this.addr,t),o2(n,t)}}function a4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(py.compareFunction=n.isReversedDepthBuffer()?518:515,a=py):a=fy,n.setTexture2D(t||a,i)}function o4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hy,i)}function s4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||gy,i)}function c4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||my,i)}function l4(e,t){e.uniform1fv(this.addr,t)}function u4(e,t){let n=i2(t,this.size,2);e.uniform2fv(this.addr,n)}function d4(e,t){let n=i2(t,this.size,3);e.uniform3fv(this.addr,n)}function f4(e,t){let n=i2(t,this.size,4);e.uniform4fv(this.addr,n)}function p4(e,t){let n=i2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m4(e,t){let n=i2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h4(e,t){let n=i2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g4(e,t){e.uniform1iv(this.addr,t)}function _4(e,t){e.uniform2iv(this.addr,t)}function e3(e,t){e.uniform3iv(this.addr,t)}function t3(e,t){e.uniform4iv(this.addr,t)}function n3(e,t){e.uniform1uiv(this.addr,t)}function r3(e,t){e.uniform2uiv(this.addr,t)}function i3(e,t){e.uniform3uiv(this.addr,t)}function a3(e,t){e.uniform4uiv(this.addr,t)}function o3(e,t,n){let r=this.cache,i=t.length,a=s2(n,i),o;a2(r,a)||(e.uniform1iv(this.addr,a),o2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?py:fy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s3(e,t,n){let r=this.cache,i=t.length,a=s2(n,i);a2(r,a)||(e.uniform1iv(this.addr,a),o2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hy,a[e])}function c3(e,t,n){let r=this.cache,i=t.length,a=s2(n,i);a2(r,a)||(e.uniform1iv(this.addr,a),o2(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||gy,a[e])}function l3(e,t,n){let r=this.cache,i=t.length,a=s2(n,i);a2(r,a)||(e.uniform1iv(this.addr,a),o2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||my,a[e])}var u3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return c2;case 35664:return l2;case 35665:return u2;case 35666:return d2;case 35674:return f2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return h2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return e4;case 5125:return t4;case 36294:return n4;case 36295:return r4;case 36296:return i4;case 35678:case 36198:case 36298:case 36306:case 35682:return a4;case 35679:case 36299:case 36307:return o4;case 35680:case 36300:case 36308:case 36293:return s4;case 36289:case 36303:case 36311:case 36292:return c4}}(t.type)}},d3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l4;case 35664:return u4;case 35665:return d4;case 35666:return f4;case 35674:return p4;case 35675:return m4;case 35676:return h4;case 5124:case 35670:return g4;case 35667:case 35671:return _4;case 35668:case 35672:return e3;case 35669:case 35673:return t3;case 5125:return n3;case 36294:return r3;case 36295:return i3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return o3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return l3}}(t.type)}},f3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p3=/(\w+)(\])?(\[|\.)?/g;function m3(e,t){e.seq.push(t),e.map[t.id]=t}function h3(e,t,n){let r=e.name,i=r.length;for(p3.lastIndex=0;;){let a=p3.exec(r),o=p3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m3(n,l===void 0?new u3(s,e,t):new d3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f3(s),m3(n,e)),n=e}}}var g3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e6=37297,t6=0,n6=new W;function r6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a6=new U;function o6(e){return e!==``}function s6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l6=/^[ \t]*#include +<([\w\d./]+)>/gm;function u6(e){return e.replace(l6,f6)}var d6=new Map;function f6(e,t){let n=q[t];if(n===void 0){let e=d6.get(t);if(e!==void 0)n=q[e],B(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return u6(n)}var p6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m6(e){return e.replace(p6,h6)}function h6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},eb={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},tb={302:`ENVMAP_MODE_REFRACTION`},nb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:eb[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tb[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:nb[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o6).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(o6).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(o6).join(`
`)).length>0&&(_+=`
`)):(g=[g6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o6).join(`
`),_=[g6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i6[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){so._getMatrix(n6,so.workingColorSpace,e);let t=`mat3( ${n6.elements.map(e=>e.toFixed(4))} )`;switch(so.getTransfer(e)){case gi:return[t,`LinearTransferOETF`];case _i:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(so.getLuminanceCoefficients(a6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a6.x.toFixed(4)}, ${a6.y.toFixed(4)}, ${a6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o6).join(`
`)),o=u6(o),o=s6(o,n),o=c6(o,n),s=u6(s),s=s6(s,n),s=c6(s,n),o=m6(o),s=m6(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=_3(i,i.VERTEX_SHADER,y),S=_3(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=r6(i,x,`vertex`),n=r6(i,S,`fragment`);V(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new g3(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,e6)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t6++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ib=0,ab=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ob(e),t.set(e,n)),n}},ob=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function sb(e,t,n,r,i,a){let o=new gs,s=new ab,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=f0[w];O=e.vertexShader,k=e.fragmentShader}else O=i.vertexShader,k=i.fragmentShader,s.update(i),A=s.getVertexShaderID(i),j=s.getFragmentShaderID(i);let ee=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,te=!!i.matcap,I=!!S,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.dispersion>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ue&&!!i.anisotropyMap,_e=de&&!!i.clearcoatMap,et=de&&!!i.clearcoatNormalMap,tt=de&&!!i.clearcoatRoughnessMap,nt=pe&&!!i.iridescenceMap,rt=pe&&!!i.iridescenceThicknessMap,L=me&&!!i.sheenColorMap,it=me&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=he&&!!i.transmissionMap,lt=he&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,R=!!i.alphaHash,pt=!!i.extensions,z=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(z=e.toneMapping);let mt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:so.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:te,envMap:I,envMapMode:I&&S.mapping,envMapCubeUVHeight:C,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,dispersion:fe,iridescence:pe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:me,sheenColorMap:L,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:he,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:R,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:L&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(i.sheenRoughnessMap.channel),specularMapUv:at&&m(i.specularMap.channel),specularColorMapUv:ot&&m(i.specularColorMap.channel),specularIntensityMapUv:st&&m(i.specularIntensityMap.channel),transmissionMapUv:ct&&m(i.transmissionMap.channel),thicknessMapUv:lt&&m(i.thicknessMap.channel),alphaMapUv:dt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ae||ue),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(F||dt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&so.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&so.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=f0[t];n=gh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ub(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function db(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lb),r.length>1&&r.sort(t||ub),i.length>1&&i.sort(t||ub)}}}function fb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new db,e.set(t,[i])):n>=r.length?(i=new db,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var mb=0;function hb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gb(e){let t=new pb,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(hb);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=mb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function _b(e){let t=new gb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function e8(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _b(e),t.set(n,[a])):r>=i.length?(a=new _b(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n8=`uniform sampler2D shadow_pass;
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
}`,r8=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],i8=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],a8=new G,o8=new U,s8=new U;function c8(e,t,n){let r=new nh,i=new H,a=new H,o=new ts,s=new ag,c=new og,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new tg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:t8,fragmentShader:n8}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _d;m.setAttribute(`position`,new nd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ap(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rs(i.x,i.y,{format:nn,type:lt,minFilter:et,magFilter:et,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ih(i.x,i.y,ct),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=he,d.map.depthTexture.magFilter=he}else l.isPointLight?(d.map=new ny(i.x),d.map.depthTexture=new ah(i.x,st)):(d.map=new rs(i.x,i.y),d.map.depthTexture=new ih(i.x,i.y,st)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=et,d.map.depthTexture.magFilter=et):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=he,d.map.depthTexture.magFilter=he);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o8.setFromMatrixPosition(l.matrixWorld),e.position.copy(o8),s8.copy(e.position),s8.add(r8[t]),e.up.copy(i8[t]),e.lookAt(s8),e.updateMatrixWorld(),n.makeTranslation(-o8.x,-o8.y,-o8.z),a8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(a8,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new rs(i.x,i.y,{format:nn,type:lt})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l8(e,t){let n=new function(){let t=!1,n=new ts,r=null,i=new ts(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=la[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ts().fromArray(P),I=new ts().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):ia(`canvas`)}function g(e,t,n){let r=1,i=se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gi:so.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{N(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[fe]:e.REPEAT,[pe]:e.CLAMP_TO_EDGE,[me]:e.MIRRORED_REPEAT},k={[he]:e.NEAREST,[ge]:e.NEAREST_MIPMAP_NEAREST,[_e]:e.NEAREST_MIPMAP_LINEAR,[et]:e.LINEAR,[tt]:e.LINEAR_MIPMAP_NEAREST,[nt]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function M(e,t,n){return Math.floor(Math.floor(e/n)/t)}function N(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=oe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===_t,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=M(n.start,r.width,4),c=M(t.start,r.width,4);n.start<=i+1&&a===c&&M(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=l0(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=l0(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=se(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ie(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function te(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),j(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=ie(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function I(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)te(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?te(i.__webglFramebuffer[0],t,0):te(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ne=[],re=[];function ie(e){return Math.min(i.maxSamples,e.samples)}function ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(so.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?N(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?N(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=so.getPrimaries(so.workingColorSpace),r=o.colorSpace===``?null:so.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=oe(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&I(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&I(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ne.length=0,re.length=0,ne.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ne.push(l),re.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,re)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=P,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function d8(e,t){return{convert:function(n,r=``){let i,a=so.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p8=`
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

}`,m8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tg({vertexShader:f8,fragmentShader:p8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ap(new uh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h8=class extends ua{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=new a1;w.viewport=new ts;let T=new a1;T.viewport=new ts;let E=[w,T],D=new _1,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _c,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_t:gt,a=_.stencil?ft:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rs(d.textureWidth,d.textureHeight,{format:ht,type:rt,depthTexture:new ih(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rs(f.framebufferWidth,f.framebufferHeight,{format:ht,type:rt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let M=new U,N=new U;function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;P(D,i);for(let e=0;e<a.length;e++)P(a[e],i);a.length===2?function(e,t,n){M.setFromMatrixPosition(t.matrixWorld),N.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(N),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let F=null,te=new u0;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new a1,o.layers.enable(n),o.viewport=new ts,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new oh,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},g8=new G,_8=new W;_8.set(-1,0,0,0,1,0,0,0,1);function ex(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tx(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return V(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rx=null,ix=class{constructor(e={}){let{canvas:t=function(){let e=ia(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([an,rn,tn]),g=new Set([rt,st,at,ft,ut,dt]),_=new Uint32Array(4),v=new Int32Array(4),y=new U,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null;this._outputColorSpace=mi;let O=0,k=0,A=null,j=-1,ee=null,M=new ts,N=new ts,P=null,F=new K(0),te=0,I=t.width,ne=t.height,re=1,ie=null,ae=null,oe=new ts(0,0,I,ne),se=new ts(0,0,I,ne),ce=!1,le=new nh,ue=!1,de=!1,fe=new G,me=new U,he=new ts,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function tt(){return A===null?re:1}let L=n;function it(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,rr,!1),t.addEventListener(`webglcontextrestored`,ir,!1),t.addEventListener(`webglcontextcreationerror`,ar,!1),L===null){let t=`webgl2`;if((L=it(t,e))===null)throw it(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw V(`WebGLRenderer: `+e.message),e}let ot,ct,R,pt,z,mt,ht,gt,_t,en,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er;function tr(){ot=new iy(L),ot.init(),gn=new d8(L,ot),ct=new tv(L,ot,e,gn),R=new l8(L,ot),ct.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),pt=new sy(L),z=new cb,mt=new u8(L,ot,R,z,ct,gn,pt),ht=new ry(T),gt=new d0(L),_n=new _0(L,gt),_t=new ay(L,gt,pt,_n),en=new ly(L,_t,gt,_n,pt),pn=new cy(L,ct,mt),un=new nv(z),on=new sb(T,ht,ot,ct,_n,un),sn=new ex(T,z),cn=new fb,ln=new e8(ot),fn=new g0(T,ht,R,en,p,s),dn=new c8(T,en,ct),er=new tx(L,pt,ct,R),mn=new ev(L,ot,pt),hn=new oy(L,ot,pt),pt.programs=on.programs,T.capabilities=ct,T.extensions=ot,T.properties=z,T.renderLists=cn,T.shadowMap=dn,T.state=R,T.info=pt}tr(),m!==1009&&(w=new dy(m,t.width,t.height,r,i));let nr=new h8(T,L);function rr(e){e.preventDefault(),oa(`WebGLRenderer: Context Lost.`),E=!0}function ir(){oa(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;tr(),pt.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function ar(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function or(e){let t=e.target;t.removeEventListener(`dispose`,or),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){on.releaseProgram(e)}),e.isShaderMaterial&&on.releaseShaderCache(e))})(e),z.remove(e)}(t)}function sr(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_r(e,t,n),e.side=0,e.needsUpdate=!0,_r(e,t,n),e.side=2):_r(e,t,n)}this.xr=nr,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&(re=e,this.setSize(I,ne,!1))},this.getSize=function(e){return e.set(I,ne)},this.setSize=function(e,n,r=!0){nr.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,ne=n,t.width=Math.floor(e*re),t.height=Math.floor(n*re),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*re,ne*re).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,ne=n,re=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(M)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),R.viewport(M.copy(oe).multiplyScalar(re).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),R.scissor(N.copy(se).multiplyScalar(re).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){R.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(fn.getClearColor())},this.setClearColor=function(){fn.setClearColor(...arguments)},this.getClearAlpha=function(){return fn.getClearAlpha()},this.setClearAlpha=function(){fn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(A!==null){let t=A.texture.format;e=h.has(t)}if(e){let e=A.texture.type,t=g.has(e),n=fn.getClearColor(),r=fn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rr,!1),t.removeEventListener(`webglcontextrestored`,ir,!1),t.removeEventListener(`webglcontextcreationerror`,ar,!1),fn.dispose(),cn.dispose(),ln.dispose(),z.dispose(),ht.dispose(),en.dispose(),_n.dispose(),er.dispose(),on.dispose(),nr.dispose(),nr.removeEventListener(`sessionstart`,lr),nr.removeEventListener(`sessionend`,ur),dr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ge),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:so.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==ee)){let t=e===ee&&r.id===j;un.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==un.numPlanes||v.numIntersection!==un.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=_r(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),M=v.uniforms;if(R.useProgram(C.program)&&(O=E=w=!0),r.id!==j&&(j=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,me.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=E=!0)}if(v.needsLights&&(b.state.directionalShadowMap.length>0&&k.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&k.setValue(L,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&k.setValue(L,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){k.setOptional(L,i,`bindMatrix`),k.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(k.setOptional(L,i,`batchingTexture`),k.setValue(L,`batchingTexture`,i._matricesTexture,mt),k.setOptional(L,i,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),k.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&pn.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(rx===null&&(rx=new em(nx,16,16,nn,lt),rx.name=`DFG_LUT`,rx.minFilter=et,rx.magFilter=et,rx.wrapS=pe,rx.wrapT=pe,rx.generateMipmaps=!1,rx.needsUpdate=!0),rx)),E){if(k.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,O),a&&r.fog===!0&&sn.refreshFogUniforms(M,a),sn.refreshMaterialUniforms(M,r,re,ne,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;M.probesSH.value=e.texture,M.probesMin.value.copy(e.boundingBox.min),M.probesMax.value.copy(e.boundingBox.max),M.probesResolution.value.copy(e.resolution)}g3.upload(L,ei(v),M,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g3.upload(L,ei(v),M,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,i.center),k.setValue(L,`modelViewMatrix`,i.modelViewMatrix),k.setValue(L,`normalMatrix`,i.normalMatrix),k.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];er.update(n,C),er.bind(n,C)}}return C}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_n.setup(i,r,s,n,c);let h,g=mn;if(c!==null&&(h=gt.get(c),(g=hn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*tt()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),x=ln.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];sr(a,n,e),r.add(a)}else sr(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){z.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cr=null;function lr(){dr.stop()}function ur(){dr.start()}let dr=new u0;function fr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||le.intersectsSprite(e)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=en.update(e),i=e.material;i.visible&&b.push(e,t,i,n,he.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||le.intersectsObject(e))){let t=en.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),he.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,he.z,o)}}else i.visible&&b.push(e,t,i,n,he.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fr(i[e],t,n,r)}function pr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&un.setGlobalState(T.clippingPlanes,n),r&&R.viewport(M.copy(r)),i.length>0&&hr(i,t,n),a.length>0&&hr(a,t,n),o.length>0&&hr(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function mr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rs(1,1,{generateMipmaps:!0,type:e?lt:rt,minFilter:nt,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:so.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||M;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(F),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&fn.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&un.setGlobalState(T.clippingPlanes,r),hr(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(F,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gr(o,t,n,s,l,c)}}function gr(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _r(e,t,n){t.isScene!==!0&&(t=ge);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=on.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=on.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,or),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ti(e,s),d}else s.uniforms=on.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=on.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),ti(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function ei(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ti(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}dr.setAnimationLoop(function(e){cr&&cr(e)}),typeof self<`u`&&dr.setContext(self),this.setAnimationLoop=function(e){cr=e,nr.setAnimationLoop(e),e===null?dr.stop():dr.start()},nr.addEventListener(`sessionstart`,lr),nr.addEventListener(`sessionend`,ur),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=nr.enabled===!0&&nr.isPresenting===!0,r=w!==null&&(A===null||n)&&w.begin(T,A);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nr.enabled===!0&&nr.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nr.cameraAutoUpdate===!0&&nr.updateCamera(t),t=nr.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,A),x=ln.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),le.setFromProjectionMatrix(fe,ra,t.reversedDepth),de=this.localClippingEnabled,ue=un.init(this.clippingPlanes,de),b=cn.get(e,S.length),b.init(),S.push(b),nr.enabled===!0&&nr.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fr(e,t,-1/0,T.sortObjects)}fr(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(ie,ae),(_e=nr.enabled===!1||nr.isPresenting===!1||nr.hasDepthSensing()===!1)&&fn.addToRenderList(b,e),this.info.render.frame++,ue===!0&&un.beginShadows();let i=x.state.shadowsArray;if(dn.render(i,e,t),ue===!0&&un.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mr(n,r,e,i[t]);_e&&fn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pr(b,e,n,n.viewport)}}else r.length>0&&mr(n,r,e,t),_e&&fn.render(e),pr(b,e,t)}A!==null&&k===0&&(mt.updateMultisampleRenderTarget(A),mt.updateRenderTargetMipmap(A)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_n.resetDefaultState(),j=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),ue===!0&&un.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ni=L.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){A=e,O=t,k=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),M.copy(e.viewport),N.copy(e.scissor),P=e.scissorTest,R.viewport(M),R.scissor(N),R.setScissorTest(P),j=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,M.copy(e.viewport),N.copy(e.scissor),P=e.scissorTest}else M.copy(oe).multiplyScalar(re).floor(),N.copy(se).multiplyScalar(re).floor(),P=ce;if(n!==0&&(r=ni),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(M),R.scissor(N),R.setScissorTest(P),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}j=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s),!ct.textureFormatReadable(c)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ct.textureTypeReadable(l)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,gn.convert(c),gn.convert(l),a)}finally{let e=A===null?null:z.get(A).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s),!ct.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ct.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,d),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,gn.convert(l),gn.convert(u),0);let f=A===null?null:z.get(A).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,f);let p=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,p,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,d),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.deleteBuffer(d),L.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()};let ri=L.createFramebuffer(),ii=L.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gn.convert(t.format),_=gn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ri),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ii);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){O=0,k=0,A=null,R.reset(),_n.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=so._getDrawingBufferColorSpace(e),t.unpackColorSpace=so._getUnpackColorSpace()}},ax={};async function ox(e){let[t,n]=await Promise.all([fetch(e+`.json`).then(e=>e.json()),fetch(e+`.bin`).then(e=>e.arrayBuffer())]);for(let e in t){let r=t[e],i=new _d,a=r.v,o=r.o;i.setAttribute(`position`,new nd(new Float32Array(n,o,a*3),3)),o+=a*12,i.setAttribute(`normal`,new nd(new Int8Array(n,o,a*4),4,!0)),o+=a*4,i.setAttribute(`tint`,new nd(new Uint8Array(n,o,a*4),4,!0)),o+=a*4,i.setAttribute(`kind`,new nd(new Uint8Array(n,o,a*4),4,!0)),o+=a*4,i.setIndex(new nd(r.w===4?new Uint32Array(n,o,r.t):new Uint16Array(n,o,r.t),1)),i.boundingBox=new nu(new U(...r.box.slice(0,3)),new U(...r.box.slice(3))),i.boundingSphere=i.boundingBox.getBoundingSphere(new ld),ax[e]=i}return t}var sx={tc:{value:null},tn:{value:null},time:{value:0},snowC:{value:new K(.86,.9,1)},heat:{value:0},lampOn:{value:1},fogA:{value:new K},fogB:{value:new K},fogH:{value:new ts(.01,0,.08,0)},sunD:{value:new U(0,1,0)},sunC:{value:new K}},cx=[1.6,1.4,1.1,1.9,1.3,3.2,3,3.4,3.2,.9,5,4.6],lx=[0,.9,.85,.55,.25,0,0,0,0,0,0,.35];async function ux(e,t,n){let r=t?512:1024,i=t?`_s`:``,a=async a=>{let o=new Uint8Array(r*r*4*12),s=new OffscreenCanvas(r,r).getContext(`2d`,{willReadFrequently:!0}),c=async t=>{let n=await createImageBitmap(await(await fetch(`${e}${t}${i}.webp`)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`});return s.drawImage(n,0,0,r,r),n.close(),s.getImageData(0,0,r,r).data};for(let e=0;e<12;e++){let t=String(e).padStart(2,`0`),i=await c(t+a),s=e*r*r*4;if(o.set(i,s),a===`c`){let e=await c(t+`r`);for(let t=0;t<r*r;t++)o[s+t*4+3]=e[t*4]}n?.()}let l=new is(o,r,r,12);return l.format=ht,l.wrapS=l.wrapT=fe,l.minFilter=nt,l.magFilter=et,l.generateMipmaps=!0,l.anisotropy=t?4:8,l.needsUpdate=!0,l};sx.tc.value=await a(`c`),sx.tn.value=await a(`n`)}var dx=`uniform vec3 fogA; uniform vec3 fogB; uniform vec4 fogH; uniform vec3 sunD; uniform vec3 sunC;
vec3 airMix(vec3 c, vec3 wp){ vec3 v = wp - cameraPosition; float L = length(v); vec3 d = v/L; float h0 = cameraPosition.y - fogH.y, dy = d.y; float k = fogH.z; float od = fogH.x * exp(-k*h0) * (abs(dy) > 1e-3 ? (1. - exp(-k*dy*L))/(k*dy) : L); od = min(od, 14.) + fogH.w*L; float a = 1. - exp(-od); float m = pow(max(0., dot(d, sunD)), 6.); vec3 f = mix(fogA, fogB, smoothstep(-.12,.35,d.y)) + sunC*m*.35; return mix(c, f, a); }`;function fx(e={}){let t=new rg({metalness:0,roughness:1,side:e.side??0});return t.userData.u={paint:{value:new K(e.paint||`#e8572a`)},snow:{value:e.snow??.6},flash:{value:0},glowK:{value:e.glow??1},frost:{value:0},dis:{value:0}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,sx,t.userData.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 tint; attribute vec4 kind; varying vec4 vTint; varying vec3 vKind; flat varying float vLay; varying vec3 vLP; varying vec3 vWP; varying vec3 vWN; flat varying float vAx; uniform vec3 paint;
      #ifdef USE_INSTANCING
        attribute vec4 inst; varying float vInst;
      #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vec3 tc0 = tint.r > .98 && tint.g < .02 && tint.b > .98 ? paint : pow(tint.rgb, vec3(2.2)); vTint = vec4(tc0, tint.a); vLay = floor(kind.x*25.5+.5); vKind = vec3(kind.y, kind.z*5., 0.); vAx = floor(kind.w*2.55+.5); vLP = position;
      { vec4 wp = vec4(transformed,1.); vec3 wn = normal;
      #ifdef USE_INSTANCING
        wp = instanceMatrix*wp; wn = mat3(instanceMatrix)*wn; vLP += inst.xyz; vInst = inst.w;
      #endif
        wp = modelMatrix*wp; vWP = wp.xyz; vWN = normalize(mat3(modelMatrix)*wn); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vTint; varying vec3 vKind; flat varying float vLay; varying vec3 vLP; varying vec3 vWP; varying vec3 vWN; flat varying float vAx; uniform highp sampler2DArray tc; uniform highp sampler2DArray tn; uniform float snow, flash, glowK, frost, time, dis; uniform vec3 snowC; ${dx}
      const float SZ[12] = float[12](${cx.map(e=>e.toFixed(2))}); const float MT[12] = float[12](${lx.map(e=>e.toFixed(2))}); vec4 gC; vec3 gN; float gSn; float gWear; vec2 gUV;`).replace(`#include <map_fragment>`,`
      int L = int(vLay + .5); float sz = SZ[L]; vec3 q = vLP/sz; gUV = vAx < .5 ? q.zy : vAx < 1.5 ? q.xz : q.xy; vec4 c = texture(tc, vec3(gUV, vLay)); gN = texture(tn, vec3(gUV, vLay)).xyz; vec3 base = pow(c.rgb, vec3(2.2)); float rough = c.a; float met = MT[L];
      vec3 col = base*vTint.rgb; float chip = texture(tn, vec3(gUV*1.3 + .37, 0.)).z; gWear = 0.;
      if (L == 0 || L == 11 || L == 3 || L == 2 || L == 9) { gWear = smoothstep(.42, .62, vKind.x*.55 + (chip-.42)*1.1*step(.05, vKind.x)) + smoothstep(.70,.80,chip)*.55*float(L != 9); gWear = clamp(gWear*(L == 9 ? .25 : 1.), 0., 1.); vec3 bare = vec3(.42,.44,.46)*(.7+.5*c.r); col = mix(col, bare, gWear*.85); rough = mix(rough, .38, gWear); met = mix(met, .85, gWear); }
      if (L == 7) { float fr = pow(max(0.,1.-abs(dot(normalize(vWN), normalize(cameraPosition - vWP)))), 2.); col = mix(col, vec3(.70,.86,.95), fr*.5); }
      float ao = vTint.a; col *= mix(.30, 1., ao); 
      float grime = (1.-ao)*.5; col = mix(col, vec3(.035,.035,.04), grime*float(L < 6 || L > 8)*.6);
      float nz = texture(tn, vec3(vWP.xz*.16 + vWP.y*.05, 8.)).z; gSn = snow*smoothstep(.50, .80, vWN.y + (nz-.5)*.9 + (gN.y-.5)*.25)*smoothstep(.12,.5,ao+.2); gSn = max(gSn, frost*smoothstep(.35,.75,nz+vKind.x*.3)); 
      vec3 sc = pow(texture(tc, vec3(vWP.xz*.33, 8.)).rgb, vec3(2.2))*snowC*1.18; col = mix(col, sc*mix(.55,1.,ao), gSn); rough = mix(rough, .72, gSn); met *= 1.-gSn;
      diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rough, .04, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = met;`).replace(`#include <normal_fragment_maps>`,`{ vec2 nn = (gN.xy*2.-1.)*mix(1., .35, gSn)*(L == 0 ? .5 : 1.); vec3 wn = normalize(vWN); vec3 T = vAx < .5 ? vec3(0.,0.,1.) : vec3(1.,0.,0.); vec3 vt = normalize(mat3(viewMatrix)*normalize(T - wn*dot(T,wn))); vec3 dp1 = dFdx(vViewPosition), dp2 = dFdy(vViewPosition); vec2 d1 = dFdx(gUV), d2 = dFdy(gUV); vec3 a = cross(dp2, normal), b = cross(normal, dp1); vec3 tt = a*d1.x + b*d2.x, bb = a*d1.y + b*d2.y; float iv = inversesqrt(max(max(dot(tt,tt), dot(bb,bb)), 1e-12)); vec3 pn = normal + (tt*nn.x + bb*nn.y)*iv*-1.*.9; normal = normalize(pn); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      float hot = vKind.y*glowK; totalEmissiveRadiance += vTint.rgb*hot*hot*.95 + vTint.rgb*hot*.6; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.), min(1.,hot)*.7); totalEmissiveRadiance += flash*vec3(1.,.93,.85)*(.35+.65*vWN.y*.5+.3); if (L == 7) totalEmissiveRadiance += sunC*col*pow(max(0., dot(normalize(vWP-cameraPosition), sunD)*.5+.5), 3.)*.35;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= mix(.35,1.,vTint.a); reflectedLight.indirectSpecular *= mix(.2,1.,vTint.a);`).replace(`#include <opaque_fragment>`,`outgoingLight = airMix(outgoingLight, vWP);
      #include <opaque_fragment>`).replace(`#include <fog_fragment>`,``)},t.customProgramCacheKey=()=>`uber`,t}function px(e=`#9fd0e8`,t=.22){return new ig({color:e,metalness:0,roughness:.06,transparent:!0,opacity:t,envMapIntensity:1.6,depthWrite:!1,side:0})}var mx=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},hx=(e,t,n=0)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n?e=>(e%n+n)%n:e=>e;return(mx(l(r),i)*(1-s)+mx(l(r+1),i)*s)*(1-c)+(mx(l(r),i+1)*(1-s)+mx(l(r+1),i+1)*s)*c},gx=(e,t,n=4,r=0)=>{let i=0,a=.5,o=1;for(let s=0;s<n;s++)i+=(hx(e*o+s*17.3*!r,t*o+s*9.1,r*o)-.5)*a,a*=.5,o*=2;return i},_x=(e,t,n,r)=>{let i=0,a=.55,o=1;for(let s=0;s<n;s++){let n=1-Math.abs(hx(e*o,t*o+s*5.7,r*o)*2-1);i+=n*n*a,a*=.48,o*=2}return i},e5=(e,t,n,r)=>{let i=0,a=Math.floor(e/n),o=Math.floor(t/n);for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++){let l=mx(a+s+r,o+c),u=(a+s+.2+.6*mx(a+s,o+c+r))*n,d=(o+c+.2+.6*mx(a+s+9,o+c+r))*n,f=n*(.16+.24*l),p=Math.hypot(e-u,t-d)/f;p<1.7&&(i+=f*(p<1?-.3*(1-p*p)+.13*p*p*p*p:.13*Math.exp(-(p-1)*5)))}return i};function t5(e,t,n){let r=Math.abs(n),i=gx(t*.11,n*.11,3),a=gx(t*.5+7,n*.5,2);switch(e){case 0:{let e=Math.exp(-(((n+4.9)/.65)**2))*.42+Math.exp(-(((n-7.4)/.9)**2))*.3,t=_(-9,-30,n);return e*(.7+a)+a*.1*_(2.4,5,r)+i*(.3+2.6*t)*_(5,14,r)}case 1:return _(3.4,9,r)*(i*3.6+e5(t,n,17,3)+a*.35)+_(-24,-66,n)*(3+7*gx(t*.035,n*.05,3))+a*.12*_(2.2,4,r);case 2:{let e=r-(3.55+.35*a+.25*i);return e<0?a*.1*_(2,3.4,r):-_(0,2.6,e)*(13+4*i)-Math.min(26,e*(2.2+.4*a))}case 3:{let e=_(-5,-11,n),o=_(5.5,13,n);return a*.22*_(2.4,4,r)+e*(i*3.4-.8)+_(-16,-60,n)*(-6+12*gx(t*.04+3,n*.05,3))-o*(2.5+2*i+1.2*a)}default:return Math.exp(-(((n+4.7)/.7)**2))*.35*(.6+a)+a*.14*_(2.4,5,r)+i*1.1*_(6,13,r)*(n>0?.5:1)+.5*_(-13,-15,n)}}var n5=[26,19,15,12.4,10.2,8.4,7,5.9,5,4.3,3.8,3.4,3,2.6,2.1,1.6,1.1,.6,.1,-.4,-.9,-1.4,-1.9,-2.4,-2.9,-3.3,-3.7,-4.2,-4.8,-5.6,-6.6,-7.8,-9.2,-11,-13.2,-16,-19.5,-24,-29.5,-36,-44,-54,-66,-80],r5=16,i5=72,a5=(e,t)=>{let n=(e.x1-e.x0)/2;if(e.kind===`crater`){let r=1-(t/(Math.max(2.5,n*1.05)*(.9+.2*mx(e.seed,1))))**2;return r>0?n*Math.sqrt(r):0}let r=e.id>1e6?6:26,i=1-(Math.abs(t)/r)**3;return i>0?n*i**.6*(1+.22*gx(t*.35,e.seed,2)*_(1,4,Math.abs(t))):0},o5=(e,t)=>e.kind===`crater`?0:(gx(t*.16+e.seed,e.seed*1.7,3)*7+gx(t*.7,e.seed,2)*.9)*_(1.3,9,Math.abs(t)),s5=e=>e.kind===`crater`?1.5+(e.x1-e.x0)*.32:15;function c5(){let e=new rg({roughness:1,metalness:0});return e.userData.u={rockL:{value:10},wet:{value:0},far:{value:0}},e.onBeforeCompile=t=>{Object.assign(t.uniforms,sx,e.userData.u),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 spl; varying vec4 vS; varying vec3 vWP; varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vS = spl; vWP = (modelMatrix*vec4(position,1.)).xyz; vWN = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vS; varying vec3 vWP; varying vec3 vWN; uniform highp sampler2DArray tc; uniform highp sampler2DArray tn; uniform float rockL, far, time; uniform vec3 snowC; ${dx} vec3 bw; vec3 gDN; float gRough; float gIce;
      vec4 tri(highp sampler2DArray t, float L, float k){ vec3 p = vWP*k; vec4 a = texture(t, vec3(p.xz, L)); if (bw.y > .93) return a; return texture(t, vec3(p.zy, L))*bw.x + a*bw.y + texture(t, vec3(p.xy, L))*bw.z; }
      vec3 triN(float L, float k){ vec3 p = vWP*k; vec2 b = texture(tn, vec3(p.xz, L)).xy*2.-1.; vec3 o = vec3(b.x, 0., -b.y)*bw.y; if (bw.y > .93) return o; vec2 a = texture(tn, vec3(p.zy, L)).xy*2.-1., c = texture(tn, vec3(p.xy, L)).xy*2.-1.; return o + vec3(0., a.y, a.x)*bw.x + vec3(c.x, c.y, 0.)*bw.z; }`).replace(`#include <map_fragment>`,`
      vec3 wn0 = normalize(vWN), gnm = cross(dFdx(vWP), dFdy(vWP)); gnm = dot(gnm,gnm) > 1e-14 ? normalize(gnm) : wn0; bw = pow(abs(mix(wn0*sign(dot(wn0,gnm)+1e-4), gnm, .7)), vec3(4.)) + 1e-5; bw /= bw.x+bw.y+bw.z; float K = mix(1., .22, far);
      vec4 cs = tri(tc, 8., .29*K), ci = tri(tc, 7., .21*K), cr = tri(tc, rockL, .17*K); float hs = texture(tn, vec3(vWP.xz*.29*K, 8.)).z, hi = tri(tn, 7., .21*K).z, hr = tri(tn, rockL, .17*K).z;
      float ms = texture(tn, vec3(vWP.xz*.037 + .3, 8.)).z; float ice = clamp(vS.x + (ms-.5)*1.4*step(.02,vS.x), 0., 1.), rock = clamp(vS.y + (ms-.5)*.9*step(.02,vS.y), 0., 1.);
      float wi = smoothstep(.34,.60, ice + (hi-hs)*.5), wr = smoothstep(.36,.58, rock + (hr-.5)*.55); 
      vec3 S = pow(cs.rgb, vec3(2.2))*snowC*1.12, I = pow(ci.rgb, vec3(2.2))*vec3(.92,1.,1.04), R = pow(cr.rgb, vec3(2.2))*.95; float br = texture(tc, vec3(vWP.xz*.011, 0.)).r; S *= .82 + .24*br;
      float trk = vS.z; S = mix(S, S*vec3(.46,.55,.66), trk*.85); vec3 col = mix(S, I, wi); col = mix(col, R, wr); gIce = wi*(1.-wr); gRough = mix(mix(cs.a, ci.a, wi), cr.a, wr); gRough = mix(gRough, .42, trk*.6*(1.-wr));
      vec3 dn = triN(8., .29*K)*(1.-wi)*mix(.85,.4,trk) + triN(8., .061*K)*.45*(1.-wi) + triN(7., .21*K)*wi*.7; dn = mix(dn, triN(rockL, .17*K)*1.5, wr); gDN = dn;
      float ao = vS.w; col *= mix(vec3(.10,.17,.26), vec3(1.), ao); diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gRough, .06, 1.);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + (viewMatrix*vec4(gDN, 0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`
      { vec3 V = normalize(cameraPosition - vWP); vec2 gp = vWP.xz*22.; vec2 gi = floor(gp); float r = fract(sin(dot(gi, vec2(12.98,78.23)))*43758.5); float a = r*6.283 + dot(V, vec3(31.,17.,23.)); float sp = step(.985, r)*pow(max(0., sin(a)), 24.)*(1.-length(fract(gp)-.5)*1.6)*(1.-far)*(1.-gIce)*vS.w; totalEmissiveRadiance += max(0.,sp)*sunC*1.1;
        float tr = pow(max(0., dot(-V, sunD)), 2.)*gIce; totalEmissiveRadiance += sunC*diffuseColor.rgb*(tr*.8 + gIce*(1.-vS.w)*.10); }`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vS.w; reflectedLight.indirectSpecular *= vS.w*vS.w;`).replace(`#include <opaque_fragment>`,`outgoingLight = airMix(outgoingLight, vWP);
#include <opaque_fragment>`).replace(`#include <fog_fragment>`,``)},e.customProgramCacheKey=()=>`ground`,e}var l5=class{constructor(e){this.scene=e,this.mat=c5(),this.farMat=c5(),this.farMat.userData.u.far.value=1,this.pool=[],this.live=new Map,this.zone=0,this.look=null,this.far=[];let t=n5.length,n=[];for(let e=0;e<t-1;e++)for(let t=0;t<i5;t++){let r=e*73+t;n.push(r,r+1,r+73,r+1,r+73+1,r+73)}this.index=new nd(new Uint16Array(n),1),this.P=new Float64Array(t*73*3)}setZone(e,t){this.zone=e,this.look=t;for(let e of this.live.values())e.visible=!1,this.pool.push(e);this.live.clear(),this.mat.userData.u.rockL.value=this.farMat.userData.u.rockL.value=t.rockL,this.buildFar()}mk(){let e=n5.length*73,t=new _d;t.setAttribute(`position`,new nd(new Float32Array(e*3),3).setUsage(na)),t.setAttribute(`normal`,new nd(new Float32Array(e*3),3).setUsage(na)),t.setAttribute(`spl`,new nd(new Uint8Array(e*4),4,!0).setUsage(na)),t.setIndex(this.index),t.boundingSphere=new ld;let n=new ap(t,this.mat);return n.receiveShadow=!0,n.castShadow=!0,this.scene.add(n),n}height(e,t,n){let r=e.base(t)+t5(this.zone,t,n);for(let i of e.gaps){let e=(i.x0+i.x1)/2+o5(i,n),a=a5(i,n);Math.abs(t-e)<a&&(r-=s5(i))}return r}build(e,t,n){let r=t*r5,i=n5.length,a=this.P,o=this.zone,s=this.look,c=e.geometry,l=c.attributes.position.array,u=c.attributes.normal.array,d=c.attributes.spl.array,f=n.gaps.filter(e=>e.x1>r-6&&e.x0<r+r5+6),p=new Float64Array(73);for(let e=0;e<73;e++)p[e]=r+e/i5*r5;let g=new Set,v=(e,t)=>{if(e<=r+.02||e>=r+r5-.02)return;let n=1,i=9;for(let t=1;t<72;t++)if(!g.has(t)){let r=Math.abs(p[t]-e);r<i&&(i=r,n=t)}g.add(n),p[n]=e};for(let e of f)for(let[t,n]of[[e.x0,1],[e.x1,-1]])v(t-n*.14),v(t),v(t+n*.07),v(t+n*.35);p.sort();for(let e=0;e<i;e++){let t=n5[e],r=Math.abs(t);for(let i=0;i<73;i++){let c=p[i],u=c,g=0,v=1,y=0,b=0;for(let e of f){let n=(e.x1-e.x0)/2,i=(e.x0+e.x1)/2,a=e.kind===`crater`?2.2:4.5;if(c<e.x0-a||c>e.x1+a)continue;let o=a5(e,t),s=i+o5(e,t),l=s-o,d=s+o;if(c<e.x0){let t=(c-e.x0+a)/a;if(u=h(e.x0-a,l,t),e.kind===`crater`&&o>0){let e=Math.exp(-(1-t)*4)*o/n;g+=.1*e+(r>1.7?.34*e*_(1.7,2.6,r):0),b=Math.max(b,e*.35)}else o>0&&(y=Math.max(y,t*.8))}else if(c>e.x1){let t=(e.x1+a-c)/a;if(u=h(e.x1+a,d,t),e.kind===`crater`&&o>0){let e=Math.exp(-(1-t)*4)*o/n;g+=.1*e+(r>1.7?.34*e*_(1.7,2.6,r):0),b=Math.max(b,e*.35)}else o>0&&(y=Math.max(y,t*.8))}else{let r=(c-e.x0)/(e.x1-e.x0);u=h(l,d,r);let i=Math.min(r,1-r)*(e.x1-e.x0),a=s5(e),s=n?o/n:0;if(s>.01){if(e.kind===`crater`){let e=m(1-(2*r-1)**2,0,1)**.55;g-=a*e*s**.8,v=1-.95*e**.7*s,b=.8}else{let e=_(0,.42,i+.05);g-=(e*a*(.75+.5*hx(u*.7,t*.7))+i*.5)*Math.min(1,s*2),v=1-.93*_(0,.9,i),y=1}}}}let x=t5(o,u,t),S=n.base(u)+x+g,C=(e*73+i)*3;a[C]=u,a[C+1]=S,a[C+2]=t,l[C]=u,l[C+1]=S,l[C+2]=t;let w=(e*73+i)*4,T=1-_(1.3,2.3,r),E=Math.max(0,1-Math.abs(r-.74)/.3),D=Math.max(y,s.ice*(.5+1.1*hx(u*.09+3,t*.09))),O=Math.max(b,s.rock*(.3+1.4*hx(u*.06+40,t*.07+8))*_(1.4,5,r));o===2&&(D=Math.max(D,_(3.2,3.9,r))),o===3&&r>5&&(O=Math.max(O,.5+.5*hx(u*.13,t*.13))),o===0&&r<7&&(D*=.4),d[w]=m(D,0,1)*255,d[w+1]=m(O,0,1)*255,d[w+2]=m(T*.42+E*.85+(hx(u*1.3,t*3)-.5)*.3*T,0,1)*255*(g<-.2?0:1),d[w+3]=m(v,.04,1)*255}}for(let e=0;e<i;e++)for(let t=0;t<73;t++){let n=(e*73+Math.max(0,t-1))*3,r=(e*73+Math.min(72,t+1))*3,s=(Math.max(0,e-1)*73+t)*3,c=(Math.min(i-1,e+1)*73+t)*3,l=a[r]-a[n],f=a[r+1]-a[n+1],p=a[r+2]-a[n+2],m=a[s]-a[c],h=a[s+1]-a[c+1],g=a[s+2]-a[c+2],_=h*p-g*f,v=g*l-m*p,y=m*f-h*l,b=Math.hypot(_,v,y);b>1e-7||(_=0,v=1,y=0,b=1);let x=(e*73+t)*3;u[x]=_/b,u[x+1]=v/b,u[x+2]=y/b;let S=1-u[x+1],C=(e*73+t)*4;S>.18&&o!==2&&(d[C+1]=Math.max(d[C+1],Math.min(255,S*520)*(d[C]>200?0:1)))}for(let e of[`position`,`normal`,`spl`])c.attributes[e].needsUpdate=!0;c.boundingSphere.center.set(r+r5/2,n.base(r+8),-32),c.boundingSphere.radius=62,e.userData.k=t,e.visible=!0}update(e,t,n){let r=Math.floor((t-56)/r5),i=Math.floor((t+66)/r5);for(let[e,t]of this.live)(e<r||e>i||n)&&(t.visible=!1,this.pool.push(t),this.live.delete(e));let a=0;for(let t=r;t<=i;t++)if(!this.live.has(t)&&(t+1)*r5+5<e.end){let r=this.pool.pop()||this.mk();if(this.build(r,t,e),this.live.set(t,r),++a>=2&&!n&&this.live.size>6)break}let o=Math.floor(t/512)*512;this.far.forEach((e,t)=>{e.position.x=o+(t-1)*512,e.position.y=this.fy||0})}patch(e,t,n){for(let[r,i]of this.live)(r+1)*r5>t-6&&r*r5<n+6&&this.build(i,r,e)}buildFar(){for(let e of this.far)this.scene.remove(e);this.farG&&this.farG.dispose();let e=[-74,-84,-96,-110,-126,-144,-165,-190,-218,-250,-286,-326,-372,-424,-482,-546,-620,-700,-790],t=e.length*221,n=new Float32Array(t*3),r=new Uint8Array(t*4),i=this.zone,a=[],o=(e,t)=>{let n=e/512*4,r=t/128,a=-t,o=gx(n*2,r*2+40,3,8)*.35,s=_x(n+0,r*1.1+o,5,4),c=gx(n*4,r*4,4,16);switch(i){case 0:return-2+c*10*_(74,150,a)+s**1.5*_(130,420,a)*125-6;case 1:return 3+c*26*_(70,130,a)+s**1.5*_(180,520,a)*95-4;case 2:return-40+c*22+s**1.8*_(110,330,a)*190;case 3:return-34+c*26+s**1.5*_(80,420,a)*170;default:return 1+c*12+s**1.5*_(170,520,a)*90}};for(let t=0;t<e.length;t++)for(let r=0;r<=220;r++){let i=r/220*512,s=t*221+r;n[s*3]=i,n[s*3+1]=o(i%512,e[t]),n[s*3+2]=e[t],t<e.length-1&&r<220&&a.push(s,s+1,s+220+1,s+1,s+220+2,s+220+1)}let s=new _d;s.setAttribute(`position`,new nd(n,3)),s.setIndex(a),s.computeVertexNormals();let c=s.attributes.normal;for(let t=0;t<e.length;t++){let e=t*221,n=e+220,r=[0,1,2].map(t=>(c.array[e*3+t]+c.array[n*3+t])/2);for(let t of[e,n])for(let e=0;e<3;e++)c.array[t*3+e]=r[e]}for(let e=0;e<t;e++){let t=1-c.array[e*3+1],n=i===2;r[e*4]=n?150:12,r[e*4+1]=m((t-(n?.42:.16))*3.2,0,1)*255,r[e*4+2]=0,r[e*4+3]=235}s.setAttribute(`spl`,new nd(r,4,!0)),this.farG=s,this.far=[0,1,2].map(()=>{let e=new ap(s,this.farMat);return e.frustumCulled=!1,this.scene.add(e),e})}},u5=class{constructor(){let e=()=>({value:new K});this.u={zen:e(),hor:e(),glow:e(),glowI:{value:1},aA:e(),aB:e(),aI:{value:1},sun:{value:new U},pl:{value:new ts},pA:e(),pB:e(),time:{value:0},detail:{value:1},flash:{value:0},low:e()},this.mat=new tg({side:1,depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*400.,1.); gl_Position = p.xyww; }`,fragmentShader:`precision highp float; varying vec3 vD; uniform vec3 zen, hor, glow, aA, aB, sun, pA, pB, low; uniform float glowI, aI, time, detail, flash; uniform vec4 pl;
      float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n2(p); p=p*2.03+7.1; a*=.5; } return s; }
      vec3 stars(vec3 d, float k, float t){ vec3 q = d*k; vec3 i = floor(q), f = fract(q)-.5; float r = fract(sin(dot(i, vec3(12.98,78.23,37.7)))*43758.5); vec3 o = (fract(vec3(r*91.7, r*37.3, r*71.1))-.5)*.6; float b = smoothstep(.10,.0,length(f-o))*step(t,r); return b*mix(vec3(.7,.82,1.), vec3(1.,.85,.7), fract(r*57.))*(.4+.9*fract(r*133.)); }
      void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(hor, zen, pow(clamp(y*1.7+.02,0.,1.), .55)); c = mix(c, low, smoothstep(.02,-.18,y)); float sd = max(0., dot(d, sun)); c += glow*glowI*(pow(sd, 6.)*.35 + pow(sd, 40.)*.8); 
        float cl = 0.; if (detail > .5) { c += stars(d, 90., .965)*smoothstep(.0,.25,y)*1.4 + stars(d, 170., .955)*smoothstep(.0,.2,y)*.7; float mw = fb(d.xy*3.+d.z*2.); c += zen*mw*.6*smoothstep(.1,.5,y); }
        // planet, lit by the sun, with rings
        { vec3 P = normalize(vec3(pl.x, pl.y, -1.)); float R = pl.z; vec3 ux = normalize(cross(vec3(0,1,0),P)), uy = cross(P,ux); vec2 q = vec2(dot(d,ux), dot(d,uy))/R; if (dot(d,P) > 0.) { float r = length(q); float ca = .92, sa = .39; vec2 rq = vec2(q.x*ca+q.y*sa, (-q.x*sa+q.y*ca)*5.2); float rr = length(rq); float ring = smoothstep(1.35,1.42,rr)*smoothstep(2.35,2.2,rr)*(.35+.65*n2(vec2(rr*22.,1.)))*(1.-.75*smoothstep(1.86,1.88,rr)*smoothstep(1.96,1.94,rr)); vec3 N = vec3(q, sqrt(max(0.,1.-r*r))); vec3 sl = normalize(vec3(dot(sun,ux), dot(sun,uy), .35)); float li = max(0., dot(N, sl)); float band = fb(vec2(q.x*1.2+q.y*.6, (q.y*ca-q.x*sa)*7.)); vec3 pc = mix(pA, pB, band)*(.04 + 1.25*li); float edge = smoothstep(1.,.985,r); float front = step(rq.y, 0.); vec3 rc = mix(pA,vec3(1.),.35)*ring*.8; float hz = smoothstep(-.02,.16,y); c = mix(c, mix(c, rc, ring*.75), hz*(1.-front*0.)*(1.-edge)); c = mix(c, pc + glow*.05, edge*hz*.94); c = mix(c, rc*(.35+.65*li), ring*edge*front*hz*.85); c += pA*.06*exp(-max(0.,r-1.)*4.)*hz; } }
        // aurora: folded curtains seen from below
        if (y > .01) { vec3 A = vec3(0.); int n = detail > .5 ? 18 : 8; float st = detail > .5 ? .055 : .12; for (int i=0;i<18;i++){ if (i>=n) break; float h = .55 + float(i)*st + h1(gl_FragCoord.xy*.01+float(i))*.02*detail; vec2 p = d.xz/(y+.14)*h; float w = fb(p*.55 + vec2(time*.012, time*.006)); vec2 q = p*vec2(1.,.42) + vec2(w*2.4, time*.02); float f = abs(sin(q.x*1.35 + w*5. + q.y*1.1)); float cur = pow(1.-f, 9.)*smoothstep(.30,.62, fb(q*.8+3.)); float ray = .55 + .75*n2(vec2(q.x*16., q.y*5.+time*.25)); float t = float(i)/float(n); A += cur*ray*mix(aA, aB, t*1.15)*(1.-t)*(1.-t)*exp(-t*1.2); } c += A*aI*(18./float(n))*.62*smoothstep(.02,.20,y); }
        c += flash*mix(aA,vec3(1.),.5)*(.2+.8*smoothstep(.3,.0,y)); gl_FragColor = vec4(c, 1.); }`}),this.mesh=new ap(new dh(1,48,32),this.mat),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}set(e){let t=this.u;t.zen.value.set(e.zen),t.hor.value.set(e.hor),t.glow.value.set(e.glow),t.glowI.value=e.glowI,t.aA.value.set(e.aurA),t.aB.value.set(e.aurB),t.aI.value=e.aurI,t.sun.value.set(...e.sun).normalize(),t.pl.value.set(e.planet[0],e.planet[1],e.planet[2],0),t.pA.value.set(e.planet[3]),t.pB.value.set(e.planet[4]),t.low.value.set(e.fogA)}},d5=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},f5=new u1(-1,1,1,-1,0,1),p5=new class extends _d{constructor(){super(),this.setAttribute(`position`,new ad([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ad([0,2,0,0,2,0],2))}},m5=class{constructor(e){this._mesh=new ap(p5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},h5={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},g5={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},_5=class e extends d5{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rs(i,a,{type:lt}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new rs(i,a,{type:lt});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new rs(i,a,{type:lt});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=g5;this.highPassUniforms=gh.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tg({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gh.clone(h5.uniforms),this.blendMaterial=new tg({uniforms:this.copyUniforms,vertexShader:h5.vertexShader,fragmentShader:h5.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new df,this._fsQuad=new m5(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);return new tg({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new tg({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_5.BlurDirectionX=new H(1,0),_5.BlurDirectionY=new H(0,1);var e7={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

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

		}`},t7={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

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

		}`},n7={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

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

		}`},r7=class extends d5{constructor(){super(),this._edgesRT=new rs(1,1,{depthBuffer:!1,type:lt}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new rs(1,1,{depthBuffer:!1,type:lt}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new es,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=et,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new es,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=he,this._searchTexture.minFilter=he,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=gh.clone(e7.uniforms),this._materialEdges=new tg({defines:Object.assign({},e7.defines),uniforms:this._uniformsEdges,vertexShader:e7.vertexShader,fragmentShader:e7.fragmentShader}),this._uniformsWeights=gh.clone(t7.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new tg({defines:Object.assign({},t7.defines),uniforms:this._uniformsWeights,vertexShader:t7.vertexShader,fragmentShader:t7.fragmentShader}),this._uniformsBlend=gh.clone(n7.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new tg({uniforms:this._uniformsBlend,vertexShader:n7.vertexShader,fragmentShader:n7.fragmentShader}),this._fsQuad=new m5(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear()),this._fsQuad.render(e)}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},i7=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }`,a7=(e,t)=>new tg({depthTest:!1,depthWrite:!1,vertexShader:i7,uniforms:e,fragmentShader:t}),Y=e=>({value:e}),o7=class{constructor(e){this.r=e;let t={type:lt,depthBuffer:!1};this.vol=new rs(4,4,t),this.aoT=new rs(4,4,{type:rt,depthBuffer:!1}),this.comp=new rs(4,4,{type:lt,depthBuffer:!1}),this.ldr=new rs(4,4,{type:rt,depthBuffer:!1}),this.bloom=new _5(new H(64,64),.34,.62,1),this.smaa=new r7,this.smaa.renderToScreen=!0,this.msaa=0,this.edges=1,this.volOn=1,this.aoOn=1,this.glow=1;let n=new Uint8Array(16384);for(let e=0;e<n.length;e++)n[e]=Math.random()*255;this.nz=new em(n,64,64),this.nz.wrapS=this.nz.wrapT=fe,this.nz.magFilter=this.nz.minFilter=et,this.nz.needsUpdate=!0,this.volM=a7({tD:Y(null),tS:Y(null),tN:Y(this.nz),iPV:Y(new G),cam:Y(new U),sm:Y(new G),sun:Y(new U),sunC:Y(new K),amb:Y(new K),dens:Y(.02),wind:Y(0),time:Y(0),fr:Y(0),gy:Y(0),shOn:Y(1),storm:Y(0),lp:Y(Array.from({length:5},()=>new ts)),lc:Y(Array.from({length:5},()=>new K))},`precision highp float; precision highp sampler2DShadow; varying vec2 vUv; uniform sampler2D tD, tN; uniform sampler2DShadow tS; uniform mat4 iPV, sm; uniform vec3 cam, sun, sunC, amb; uniform float dens, wind, time, fr, gy, shOn, storm; uniform vec4 lp[5]; uniform vec3 lc[5];
      float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); vec2 o = vec2(37.,17.); return mix(texture2D(tN, (p.xy + o*z)/64.).r, texture2D(tN, (p.xy + o*(z+1.))/64.).r, f); }
      void main(){ float d = texture2D(tD, vUv).r; vec4 w = iPV*vec4(vUv*2.-1., d*2.-1., 1.); vec3 P = w.xyz/w.w, rd = P - cam; float L = length(rd); rd /= L; L = min(L, 95.); const int N = 20; float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))) + fr*.618); float mu = dot(rd, sun), ph = .30 + 1.5*pow(max(0., .5+.5*mu), 5.); vec3 C = vec3(0.); float T = 1., t0 = 6., pt = t0;
        for (int i=0;i<N;i++){ float u = (float(i)+j)/float(N); float t = t0 + (L-t0)*u*u; if (L < t0) break; float st = t - pt; pt = t; vec3 p = cam + rd*t; float h = p.y - gy; vec3 q = vec3(p.x - time*wind, p.y*1.6, p.z); float n = n3(q*.16)*.65 + n3(q*.45 + 9.)*.35; float D = dens*(.25 + 1.9*smoothstep(.38,.85,n))*(exp(-max(0.,h)*.20) + storm*.55);
          float sh = 1.; if (shOn > .5) { vec4 sc = sm*vec4(p,1.); sc.xyz /= sc.w; if (sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.) sh = texture(tS, vec3(sc.xy, sc.z - .003)); }
          vec3 S = sunC*sh*ph + amb*.55; for (int k=0;k<5;k++){ if (lp[k].w <= 0.) continue; vec3 e = p - lp[k].xyz; float r2 = dot(e,e); S += lc[k]*max(0., 1.-r2/(lp[k].w*lp[k].w))/(1.+r2*.35)*2.2; } float a = 1. - exp(-D*max(0.,st)); C += T*a*S; T *= 1. - a; }
        gl_FragColor = vec4(C, T); }`),this.aoM=a7({tD:Y(null),tN:Y(this.nz),iP:Y(new G),P:Y(new G),res:Y(new H)},`precision highp float; varying vec2 vUv; uniform sampler2D tD, tN; uniform mat4 iP, P; uniform vec2 res; vec3 vp(vec2 u){ float d = texture2D(tD,u).r; vec4 v = iP*vec4(u*2.-1., d*2.-1., 1.); return v.xyz/v.w; }
      void main(){ vec3 p = vp(vUv); if (p.z < -120.) { gl_FragColor = vec4(1.); return; } vec2 px = 1./res; vec3 r1 = vp(vUv+vec2(px.x,0.))-p, r0 = p-vp(vUv-vec2(px.x,0.)), u1 = vp(vUv+vec2(0.,px.y))-p, u0 = p-vp(vUv-vec2(0.,px.y)); vec3 dx = abs(r1.z)<abs(r0.z)?r1:r0, dy = abs(u1.z)<abs(u0.z)?u1:u0; vec3 n = normalize(cross(dx,dy)); float R = .85, sr = R*P[1][1]*.5/max(1.,-p.z); float a0 = texture2D(tN, gl_FragCoord.xy/64.).r*6.283, o = 0.; const int N = 11; for (int i=0;i<N;i++){ float f = (float(i)+.5)/float(N); float an = a0 + float(i)*2.3999; vec2 uv = vUv + vec2(cos(an), sin(an)*res.x/res.y)*vec2(res.y/res.x,1.)*sr*sqrt(f); vec3 v = vp(uv)-p; float l = dot(v,v); o += max(0., dot(v,n)-.02*-p.z*.05)/(l+.02)*smoothstep(R*R*2.2, 0., l); } float a = clamp(1. - o*2./float(N)*.75, 0., 1.); gl_FragColor = vec4(a,a,a,1.); }`),this.mixM=a7({tA:Y(null),tV:Y(null),tO:Y(null),px:Y(new H),po:Y(new H),aoK:Y(1)},`varying vec2 vUv; uniform sampler2D tA, tV, tO; uniform vec2 px, po; uniform float aoK; void main(){ vec4 v = vec4(0.); float o = 0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ v += texture2D(tV, vUv + vec2(x,y)*px*1.5); o += texture2D(tO, vUv + vec2(x,y)*po*1.3).r; } v /= 9.; o = mix(1., o/9., aoK); vec3 c = texture2D(tA, vUv).rgb; if (!(c.r+c.g+c.b < 1e5)) c = vec3(0.); c = min(c, vec3(24.)); if (!(v.r+v.g+v.b+v.a < 999.)) v = vec4(0.,0.,0.,1.); float l = dot(c, vec3(.3,.6,.1)); o = mix(o, 1., smoothstep(.8, 2.5, l)); gl_FragColor = vec4(c*o*v.a + v.rgb, 1.); }`),this.finM=a7({tA:Y(null),toneMappingExposure:Y(1),time:Y(0),vig:Y(.42),sat:Y(1.18),con:Y(1.24),tint:Y(new K(1,1,1)),ca:Y(0),fade:Y(1),bright:Y(1),wave:Y(new ts),asp:Y(1.7),frost:Y(0),tN:Y(this.nz),tF:Y(null),pulse:Y(new ts(0,0,0,0))},`varying vec2 vUv; uniform sampler2D tA, tN, tF; uniform float time, vig, sat, con, ca, fade, bright, asp, frost; uniform vec3 tint; uniform vec4 wave, pulse;
      #define saturate(a) clamp(a,0.,1.)
      #include <tonemapping_pars_fragment>
      void main(){ vec2 u = vUv, c = u - .5; if (wave.w > 0.) { vec2 e = (u - wave.xy)*vec2(asp,1.); float r = length(e), k = exp(-pow((r - wave.z)*14., 2.))*wave.w; u -= e/max(r,1e-3)*k*.020/vec2(asp,1.); }
        float ed = smoothstep(.52,.95,length(c*vec2(1.05,1.25))*1.25); if (frost > 0.) u += vec2(0.); vec2 o = c*dot(c,c)*ca; vec3 col = vec3(texture2D(tA,u-o).r, texture2D(tA,u).g, texture2D(tA,u+o).b)*tint; float v = 1. - vig*smoothstep(.30,1.,length(c*vec2(1.,.85))*1.25); col *= v*bright; col = mix(col, vec3(.55,.68,.76)*bright, clamp(smoothstep(1.-ed*1.15, 1.25-ed*.8, texture2D(tF, vUv*vec2(asp*1.4,1.4)).a), 0., 1.)*frost*.16); col += pulse.rgb*pulse.a*smoothstep(.15,.9,length(c)*1.3);
        col = AgXToneMapping(col); float l = dot(col, vec3(.2126,.7152,.0722)); col = mix(vec3(l), col, sat); col = mix(vec3(.17), col, con); col = max(col, 0.); col = mix(12.92*col, 1.055*pow(col, vec3(1./2.4)) - .055, step(.0031308, col)); float g = fract(sin(dot(gl_FragCoord.xy + fract(time)*61., vec2(12.9898,78.233)))*43758.5453) - .5; col += g*.016; gl_FragColor = vec4(col*fade, 1.); }`),this.q=new m5(this.volM),this.white=new em(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.none=new em(new Uint8Array([0,0,0,255]),1,1),this.none.needsUpdate=!0}size(e,t){if(this.w===e&&this.h===t&&this.ms===this.msaa)return;this.w=e,this.h=t,this.ms=this.msaa,this.scene&&(this.scene.depthTexture.dispose(),this.scene.dispose());let n=new ih(e,t,st);this.scene=new rs(e,t,{type:lt,samples:this.msaa,depthTexture:n}),this.vol.setSize(Math.ceil(e*.34),Math.ceil(t*.34)),this.aoT.setSize(Math.ceil(e*.5),Math.ceil(t*.5)),this.comp.setSize(e,t),this.ldr.setSize(e,t),this.bloom.setSize(e,t),this.smaa.setSize(e,t),this.mixM.uniforms.px.value.set(1/(e*.34),1/(t*.34)),this.mixM.uniforms.po.value.set(1/(e*.5),1/(t*.5)),this.aoM.uniforms.res.value.set(e*.5,t*.5),this.finM.uniforms.asp.value=e/t}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.q.render(this.r)}render(e,t,n,r,i,a){let o=this.r;o.setRenderTarget(this.scene),o.clear(),o.render(e,t);let s=this.scene.depthTexture;if(this.volOn){let e=this.volM.uniforms;e.tD.value=s,e.iPV.value.copy(t.matrixWorld).multiply(t.projectionMatrixInverse),e.cam.value.copy(t.position),e.time.value=i,e.fr.value=a%32;let n=r.shadow.map;n&&n.depthTexture&&n.depthTexture.compareFunction?(e.tS.value=n.depthTexture,e.sm.value.copy(r.shadow.matrix),e.shOn.value=1):e.shOn.value=0,this.pass(this.volM,this.vol)}if(this.aoOn){let e=this.aoM.uniforms;e.tD.value=s,e.iP.value.copy(t.projectionMatrixInverse),e.P.value.copy(t.projectionMatrix),this.pass(this.aoM,this.aoT)}let c=this.mixM.uniforms;c.tA.value=this.scene.texture,c.tV.value=this.volOn?this.vol.texture:this.none,c.tO.value=this.aoOn?this.aoT.texture:this.white,this.pass(this.mixM,this.comp),n&&(o.setRenderTarget(this.comp),o.autoClear=!1,o.render(n,t)),this.glow&&this.bloom.render(o,null,this.comp,0,!1),this.finM.uniforms.tA.value=this.comp.texture,this.finM.uniforms.time.value=i,this.edges?(this.pass(this.finM,this.ldr),this.smaa.render(o,null,this.ldr)):this.pass(this.finM,null),o.setRenderTarget(null)}},s7=(e,t)=>e+Math.random()*(t-e),c7=()=>{let e=new p1;return e.setAttribute(`position`,new nd(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e},l7=class{constructor(e,t){this.n=e;let n=c7();this.a=new Float32Array(e*4),this.b=new Float32Array(e*4),this.c=new Float32Array(e*4);for(let e of`abc`)n.setAttribute(`i`+e,new im(this[e],4).setUsage(na));this.g=n,this.mesh=new ap(n,t),this.mesh.frustumCulled=!1,this.k=0}begin(){this.k=0}put(e,t,n,r,i,a,o,s,c=0,l=0,u=1,d=0){let f=this.k*4;if(this.k>=this.n)return;this.k++;let{a:p,b:m,c:h}=this;p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=s,h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=d}end(){this.g.instanceCount=this.k;for(let e of`abc`){let t=this.g.attributes[`i`+e];t.clearUpdateRanges(),t.addUpdateRange(0,this.k*4),t.needsUpdate=!0}this.mesh.visible=this.k>0}},u7=`attribute vec4 ia, ib, ic; varying vec2 vU; varying vec4 vB; varying vec4 vC; varying vec3 vW; void main(){ vU = position.xy; vB = ib; vC = ic; vec2 p = position.xy*vec2(ic.z,1.); float c = cos(ic.x), s = sin(ic.x); p = vec2(p.x*c - p.y*s, p.x*s + p.y*c)*ia.w; vec4 v = viewMatrix*vec4(ia.xyz,1.); v.xy += p; vW = ia.xyz; gl_Position = projectionMatrix*v; }`,d7=class{constructor(e,t,n){this.P=[],this.C=[];let r=new l_().load(`./tex/smoke.png`);r.colorSpace=``;let i=new tg({transparent:!0,depthWrite:!1,uniforms:{tS:{value:r},amb:{value:new K},sunV:{value:new U},fogA:sx.fogA,fogB:sx.fogB,fogH:sx.fogH,sunD:sx.sunD,sunC:sx.sunC},vertexShader:u7,fragmentShader:`precision highp float; varying vec2 vU; varying vec4 vB, vC; varying vec3 vW; uniform sampler2D tS; uniform vec3 amb, sunV; ${dx} void main(){ float k = floor(vC.y); vec2 u = vU*.5+.5; u = (u*.98+.01 + vec2(mod(k,2.), floor(k*.5)))*.5; vec4 t = texture2D(tS,u); float c = cos(vC.x), s = sin(vC.x); vec2 L = vec2(sunV.x*c + sunV.y*s, -sunV.x*s + sunV.y*c); float li = L.x > 0. ? t.b*L.x : t.r*-L.x; li += max(0., L.y)*t.g + .28; vec3 col = vB.rgb*(sunC*li*.75 + amb*(.55+.45*t.g)); vec3 fire = mix(vec3(1.,.22,.04), vec3(1.,.75,.35), t.g)*vC.w; col += fire*t.g*3.; float a = t.a*vB.a; if (a < .004) discard; gl_FragColor = vec4(airMix(col, vW), a); }`});this.smokeM=i,this.smoke=new l7(700,i),this.smoke.mesh.renderOrder=5,e.add(this.smoke.mesh);let a=new tg({transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:u7,fragmentShader:`precision highp float; varying vec2 vU; varying vec4 vB, vC; varying vec3 vW; void main(){ float k = vC.y; vec2 q = vec2(max(0., abs(vU.x)*vC.z - (vC.z-1.)), vU.y); float r = length(q); vec3 c = vB.rgb; float a = vB.a; vec4 o = vec4(0.);
      if (k < .5) { float g = exp(-r*r*5.)*(1.-smoothstep(.8,1.,r)); o = vec4(c*g*a*1.3 + vec3(1.)*exp(-r*r*40.)*a, 0.); }
      else if (k < 1.5) { float body = smoothstep(.62,.54,r), core = smoothstep(.36,.20,r), rim = smoothstep(.74,.66,r); float halo = exp(-r*r*3.2)*(1.-smoothstep(.75,1.,r)); vec3 col = mix(c, vec3(1.35,1.3,1.2), core); o = vec4(mix(vec3(.05,.0,.02), col*1.25, body)*rim + c*halo*.55*(1.-rim), rim); }
      else if (k < 2.5) { float w = vC.w; float g = smoothstep(1.,.97,r)*smoothstep(1.-w,1.-w*.35,r); o = vec4(c*g*a, 0.); }
      else if (k < 3.5) { float core = smoothstep(.42,.15,abs(vU.y))*smoothstep(1.,.80,abs(vU.x)), g = exp(-vU.y*vU.y*7.)*smoothstep(1.,.55,abs(vU.x)); o = vec4((c*g*.9 + mix(c,vec3(1.),.45)*core*1.1)*a, core*.4*a); }
      else if (k < 4.5) { float x = vU.x, y = vU.y, s = max(0.,1.-abs(x*y)*18.)*max(0.,1.-r)*1.2 + exp(-r*r*14.); o = vec4(c*s*a*1.2, 0.); }
      else { float b = smoothstep(1.,.92,abs(vU.y))*smoothstep(1.,.98,abs(vU.x)); float da = step(.35, fract(vU.x*vC.z*1.5 - vC.w)); o = vec4(c*b*da*a, b*da*a*.35); }
      gl_FragColor = o; }`});this.glow=new l7(1400,a),this.glow.mesh.renderOrder=20,t.add(this.glow.mesh),this.bits=[`chunk0`,`chunk1`,`chunk2`,`scrap`].map(t=>{let r=ax[t].clone();r.setAttribute(`inst`,new im(new Float32Array(360),4));let i=new fm(r,n({snow:0}),90);return i.count=0,i.frustumCulled=!1,i.castShadow=!0,i.receiveShadow=!0,e.add(i),i}),this.m4=new G,this.qt=new to,this.eu=new hs,this.v1=new U,this.v2=new U;let o=c7(),s=new Float32Array(10400);for(let e=0;e<s.length;e++)s[e]=Math.random();o.setAttribute(`ia`,new im(s,4)),this.wm=new tg({transparent:!0,depthWrite:!1,uniforms:{off:{value:new U},box:{value:new U(46,22,42)},cam:{value:new U},vel:{value:new H},amt:{value:1},col:{value:new K}},vertexShader:`attribute vec4 ia; uniform vec3 off, box, cam; uniform vec2 vel; uniform float amt; varying vec2 vU; varying float vA; void main(){ vec3 p = mod(ia.xyz*box + off*(.75+.5*ia.w) - cam, box) - box*.5 + cam + vec3(0.,0.,-16.); p.y += sin(off.x*.4+ia.w*20.)*.3; vec4 v = viewMatrix*vec4(p,1.); float s = mix(.012,.035,ia.w*ia.w); vec2 d = normalize(vel+vec2(1e-3,0.)); float L = 1. + length(vel)*.16; vec2 q = d*position.x*s*L + vec2(-d.y,d.x)*position.y*s; v.xy += q; vU = position.xy; vA = step(ia.w, amt)*smoothstep(1.5,5.,-v.z)*mix(.9,.55,ia.w); gl_Position = projectionMatrix*v; if (vA <= 0.) gl_Position = vec4(2.); }`,fragmentShader:`varying vec2 vU; varying float vA; uniform vec3 col; void main(){ float r = length(vU); float a = smoothstep(1.,.2,r)*vA; gl_FragColor = vec4(col, a*.8); }`}),o.instanceCount=2600,this.wind=new ap(o,this.wm),this.wind.frustumCulled=!1,this.wind.renderOrder=6,e.add(this.wind),this.scale=1}puff(e,t,n,r={}){this.P.length<640*this.scale&&this.P.push({x:e,y:t,z:n,vx:r.vx||0,vy:r.vy||0,vz:r.vz||0,s:r.s||.5,g:r.g??1.2,t:0,l:r.l||.9,c:r.c||[.9,.94,1],a:r.a??.6,r:s7(0,6.28),w:s7(-.6,.6),k:Math.floor(s7(0,4)),heat:r.heat||0,dr:r.dr??1.6,up:r.up||0})}spark(e,t,n,r={}){this.P.length<900&&this.P.push({sp:1,x:e,y:t,z:n,vx:r.vx||0,vy:r.vy||0,vz:r.vz||0,s:r.s||.05,t:0,l:r.l||.45,c:r.c||[1,.6,.25],a:1,gr:r.gr??18,dr:r.dr??1.2})}ring(e,t,n,r,i,a=.45,o=.25){this.P.push({ring:1,x:e,y:t,z:n,s:r,c:i,t:0,l:a,w:o})}flash(e,t,n,r,i,a=.12,o=0){this.P.push({fl:1,x:e,y:t,z:n,s:r,c:i,t:0,l:a,star:o})}bit(e,t,n,r,i){this.C.length<260&&this.C.push({kind:e,x:t,y:n,z:r,t:0,l:i.l||1.6,s:i.s||.2,vx:i.vx,vy:i.vy,vz:i.vz||0,r:[s7(0,6),s7(0,6),s7(0,6)],w:[s7(-9,9),s7(-9,9),s7(-9,9)]})}burst(e,t,n,r,i,a,o=0,s=0){r=Math.round(r*this.scale);for(let c=0;c<r;c++){let r=s7(0,6.28),c=s7(.3,1)*i;this.bit(e,t+Math.cos(r)*a,n+Math.sin(r)*a,o+s7(-.4,.4),{vx:s+Math.cos(r)*c,vy:Math.abs(Math.sin(r))*c+s7(1,4),vz:s7(-.5,.9)*c*.7,s:s7(.4,1.2)*a,l:s7(1,2)})}}boom(e,t,n=1,r=0,i=0){let a=this.scale;this.flash(e,t,i,3.6*n,[1.6,1.1,.7],.13),this.ring(e,t,i,3*n,[1,.62,.35],.32,.22);for(let o=0;o<7*a;o++){let a=s7(0,6.28),o=s7(.5,3.4)*n;this.puff(e,t,i,{vx:r+Math.cos(a)*o,vy:Math.sin(a)*o+.7,vz:s7(-1,1),s:s7(.3,.6)*n,g:1.7*n,l:s7(.5,1),c:[.3,.3,.34],a:.75,heat:s7(.6,1.4)})}for(let o=0;o<12*a;o++){let a=s7(0,6.28),o=s7(4,15)*Math.sqrt(n);this.spark(e,t,i,{vx:r+Math.cos(a)*o,vy:Math.sin(a)*o+2,vz:s7(-3,3),l:s7(.25,.6),s:s7(.03,.06)*n})}}update(e,t){for(let t=this.P.length-1;t>=0;t--){let n=this.P[t];if(n.t+=e,n.t>n.l){this.P[t]=this.P[this.P.length-1],this.P.pop();continue}if(n.ring||n.fl)continue;let r=Math.exp(-(n.dr||0)*e);n.vx*=r,n.vy=n.vy*r-(n.gr||0)*e+(n.up||0)*e,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e}for(let n=this.C.length-1;n>=0;n--){let r=this.C[n];if(r.t+=e,r.t>r.l){this.C[n]=this.C[this.C.length-1],this.C.pop();continue}r.vy-=22*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let i=t(r.x,r.z)+r.s*.25;if(r.y<i&&r.y>i-1.2){r.y=i,r.vy<-2?(r.vy*=-.32,r.vx*=.6):r.vy=0,r.vx*=.9,r.vz*=.8;for(let e=0;e<3;e++)r.w[e]*=.7}for(let t=0;t<3;t++)r.r[t]+=r.w[t]*e}}draw(e){let t=this.smoke,n=this.glow;t.begin(),n.begin();for(let e of this.P){let r=e.t/e.l;if(e.sp){let t=Math.atan2(e.vy,e.vx),i=Math.hypot(e.vx,e.vy);n.put(e.x,e.y,e.z,e.s*(1-r*.5),e.c[0]*2,e.c[1]*2,e.c[2]*2,1-r*r,t,3,1+i*.35)}else if(e.ring)n.put(e.x,e.y,e.z,e.s*(.15+.85*Math.sqrt(r)),...e.c,(1-r)*1.2,0,2,1,e.w);else if(e.fl)n.put(e.x,e.y,e.z,e.s*(.7+.3*r),...e.c,1-r,0,e.star?4:0);else{let n=e.a*Math.min(1,e.t*14)*(1-r)*(1-r*.3);t.put(e.x,e.y,e.z,e.s+e.g*Math.sqrt(r),e.c[0],e.c[1],e.c[2],n,e.r+e.w*e.t,e.k,1,e.heat*Math.max(0,1-r*3.2))}}t.end(),e?.(n),n.end();let r=[0,0,0,0];for(let e of this.C){let t=this.bits[e.kind],n=r[e.kind];if(n>=90)continue;r[e.kind]++,this.eu.set(...e.r),this.qt.setFromEuler(this.eu);let i=e.s*Math.min(1,(e.l-e.t)*4);this.v2.set(i,i,i),this.m4.compose(this.v1.set(e.x,e.y,e.z),this.qt,this.v2),t.setMatrixAt(n,this.m4)}this.bits.forEach((e,t)=>{e.count=r[t],e.visible=r[t]>0,r[t]&&(e.instanceMatrix.needsUpdate=!0)})}},X=(e,t,n,r,i,a,o,s={})=>({m:e,z0:t,z1:n,every:r,s0:i,s1:a,p:o,...s}),f7=[{sun:[-.55,.3,.62],sunC:`#a9c4ff`,sunI:2.3,env:.62,fogA:`#1d3350`,fogB:`#0d1a33`,fog:[.0085,-1,.13,4e-4],zen:`#050b1c`,hor:`#29507a`,glow:`#ff9a55`,glowI:.5,aurA:`#3dffa8`,aurB:`#2f7dff`,aurI:.75,planet:[.42,.33,.15,`#c9b79a`,`#6f86a8`],snowC:`#dfe9ff`,exp:1.12,tint:[1,1,1.05],vol:.55,snow:.35,wind:1.5,ice:.1,rock:.02,amb:`#5b7fae`,far:0,rockL:10,decor:[X(`hangar`,-26,-23,31,1,1,.86,{lamp:[`#ffa850`,15,0,6,3]}),X(`tower`,-20,-17,67,1,1.05,.9),X(`crane`,-44,-38,83,1.1,1.3,.9),X(`shuttle`,-15.5,-14,71,.9,.95,.8,{ry:[-.25,.15]}),X(`flood`,-8.2,-7.6,23,.92,1,1,{lamp:[`#ffc98a`,20,0,7,1.6],solid:1}),X(`tanks`,-14,-12.5,47,.9,1,.75),X(`stack`,-13.5,-11.5,37,.9,1,.8,{ry:[-.12,.2]}),X(`hut`,-12,-10.5,53,1,1,.75,{lamp:[`#ffcf8a`,3,0,2.6,3.6]}),X(`dish`,-31,-28,59,1.3,1.7,.8),X(`pipes`,-6.9,-6.3,34,1,1,.8,{solid:1}),X(`fence`,-5.6,-5.4,27,1,1,.5,{solid:1}),X(`loader`,-9.5,-8.5,61,1,1,.7,{solid:1,ry:[-.5,.5]}),X(`barrels`,-6.4,-5.6,29,.9,1,.6,{solid:1}),X(`beacon`,-4.3,-4.2,9,.8,.8,1,{solid:1}),X(`barrels`,8.6,9.6,43,.8,.9,.55,{solid:1}),X(`beacon`,6.3,6.4,9,.8,.8,1,{solid:1}),X(`stack`,-34,-30,29,1,1.1,.7,{ry:[-.4,.4]}),X(`tanks`,-40,-36,41,1.2,1.4,.7),X(`hangar`,-62,-56,44,1.2,1.4,.8),X(`tower`,-58,-50,97,1.3,1.5,.8)]},{sun:[-.62,.2,.5],sunC:`#ffb070`,sunI:4.2,env:.55,fogA:`#7a5a58`,fogB:`#3c3358`,fog:[.0075,-1,.11,6e-4],zen:`#120d26`,hor:`#d9865a`,glow:`#ffb070`,glowI:1.3,aurA:`#38e0c8`,aurB:`#a860ff`,aurI:.55,planet:[-.3,.42,.1,`#d8a07a`,`#7a5a88`],snowC:`#ffeede`,exp:1,tint:[1.04,1,.97],vol:.8,snow:.12,wind:2.2,ice:.12,rock:.42,amb:`#8a78a8`,far:1,rockL:10,decor:[X(`rig`,-23,-18,57,1,1.15,.85,{lamp:[`#ffd090`,16,0,6,2]}),X(`crag0`,-13,-9,19,.7,1.1,.75,{ry:[-3,3],solid:1}),X(`crag1`,-19,-13,23,.9,1.5,.8,{ry:[-3,3]}),X(`crag2`,-34,-24,21,1.4,2.4,.85,{ry:[-3,3]}),X(`meteor`,-16,-11,53,.8,1.2,.7),X(`wreck`,-9.5,-7.5,47,.9,1,.7,{solid:1,ry:[-.5,.4]}),X(`mast`,-7.5,-6,31,.9,1.05,.75,{solid:1}),X(`oldpipe`,-12,-9.5,41,.9,1,.65,{solid:1}),X(`steamer`,-11,-6.5,27,.7,1.1,.75,{solid:1,steam:1}),X(`steamer`,-38,-24,25,1.3,2.2,.8,{steam:2}),X(`spire`,-42,-30,35,1.2,2,.85,{ry:[-3,3]}),X(`spire`,-64,-50,27,1.8,3.2,.85,{ry:[-3,3]}),X(`crag1`,9,11,31,.3,.42,.5,{ry:[-3,3],solid:1}),X(`crag0`,-6.6,-5.4,26,.28,.42,.7,{ry:[-3,3],solid:1}),X(`rig`,-54,-46,91,1.4,1.7,.7)]},{sun:[.45,.42,-.35],sunC:`#dff4ff`,sunI:3.7,env:.85,fogA:`#7fb9d2`,fogB:`#5b9cc4`,fog:[.004,-14,.055,.0011],zen:`#123a66`,hor:`#a9dcee`,glow:`#eafcff`,glowI:1,aurA:`#8affe0`,aurB:`#6ab8ff`,aurI:.3,planet:[.22,.52,.12,`#dfe9f2`,`#86aecb`],snowC:`#ffffff`,exp:.8,tint:[.97,1,1.03],vol:.6,snow:.45,wind:3,ice:.62,rock:0,amb:`#8fc4de`,far:2,rockL:10,decor:[X(`ctower`,-.01,.01,48,1,1,1,{abs:1,oy:0,off:0}),X(`cable`,-4.25,-4.24,48,1,1,1,{abs:1,oy:0,off:24}),X(`railing`,-3.55,-3.5,12,1,1,.92,{solid:1,abs:1,oy:0}),X(`fringe`,3.55,3.6,8,1,1,1,{solid:1,abs:1,oy:-.35}),X(`pillar0`,-22,-12,26,.8,1.2,.85,{ry:[-3,3],abs:1,oy:-4}),X(`pillar1`,-38,-24,23,1,1.6,.85,{ry:[-3,3],abs:1,oy:-4}),X(`pillar2`,-60,-42,27,1.2,2,.9,{ry:[-3,3],abs:1,oy:-4}),X(`iarch`,-26,-16,61,1.1,1.4,.8,{ry:[-.4,.4],abs:1,oy:-3}),X(`iarch`,-62,-44,47,1.8,2.6,.85,{ry:[-.6,.6],abs:1,oy:-8}),X(`pillar1`,15,17,37,.42,.55,.6,{ry:[-3,3],abs:1,oy:-11}),X(`serac`,-2.95,-2.9,33,.16,.24,.6,{solid:1,abs:1,oy:0})]},{sun:[-.4,.34,.72],sunC:`#ffe0d0`,sunI:3,env:.55,fogA:`#33202f`,fogB:`#1a1230`,fog:[.0058,-4,.09,4e-4],zen:`#080414`,hor:`#54283f`,glow:`#ff7a5a`,glowI:.75,aurA:`#ff4a7a`,aurB:`#8a4aff`,aurI:1.25,planet:[-.38,.3,.2,`#b87a78`,`#4a3058`],snowC:`#dfe0ec`,exp:1.1,tint:[1,1,1],vol:.6,snow:.2,wind:4,ice:.08,rock:.6,amb:`#7d7a98`,far:3,rockL:6,storm:1,decor:[X(`basalt0`,-17,-12,27,.9,1.3,.85,{ry:[-3,3]}),X(`basalt1`,-11,-8,23,.6,.85,.7,{ry:[-3,3],solid:1}),X(`basalt2`,-34,-23,21,1.2,1.9,.9,{ry:[-3,3]}),X(`relay`,-20,-15,43,1,1.15,.85,{lamp:[`#ff7a6a`,6,0,10,2]}),X(`rack`,-13,-10.5,47,.95,1.05,.8,{lamp:[`#ff8a70`,7,0,6,3]}),X(`hulk`,-12,-9,53,.9,1.1,.7,{solid:1,ry:[-.5,.5]}),X(`bunker`,-10,-8.5,61,1,1,.7,{solid:1}),X(`coil`,-8,-6.6,25,.9,1.05,.8,{solid:1,lamp:[`#c08aff`,6,0,4.9,1],arc:1}),X(`spool`,-6.6,-5.6,37,.8,.95,.6,{solid:1}),X(`relay`,-48,-36,39,1.4,2,.85),X(`basalt0`,-62,-46,25,2,3.4,.9,{ry:[-3,3]}),X(`basalt1`,9.5,11,33,.2,.28,.5,{ry:[-3,3],solid:1}),X(`basalt1`,-6.4,-5.3,19,.16,.26,.7,{ry:[-3,3],solid:1}),X(`rack`,-40,-32,57,1.3,1.6,.8)]},{sun:[-.3,.42,.66],sunC:`#fff0dc`,sunI:3.2,env:.62,fogA:`#5b7378`,fogB:`#3a5560`,fog:[.005,-1,.1,9e-4],zen:`#0e211f`,hor:`#7fa3a0`,glow:`#ffe9a8`,glowI:.45,aurA:`#9dff7a`,aurB:`#ffd85a`,aurI:.9,planet:[.36,.4,.09,`#d8d4b0`,`#7a9080`],snowC:`#eaf1f4`,exp:.92,con:1.42,sat:1.22,tint:[.97,1,1.03],vol:.45,snow:1,wind:9,ice:.18,rock:.05,amb:`#8ea9ae`,far:4,rockL:10,decor:[X(`wall`,-17,-16.6,14,1,1,.9,{grid:1}),X(`drib`,-30,-29.8,24,1.15,1.15,1,{grid:1}),X(`hexes`,-40,-39.6,21.7,1.25,1.25,.95,{grid:1}),X(`drib`,-58,-57.6,30,1.7,1.7,1,{grid:1}),X(`stackv`,-24,-20,33,1,1.25,.85,{steam:1}),X(`heater`,-9.5,-8,29,.85,1,.85,{solid:1,lamp:[`#ff9a50`,3.5,0,2.6,2.4]}),X(`snowgun`,-8,-6.8,41,.9,1,.7,{solid:1}),X(`train`,-11.5,-10,71,1,1,.75,{solid:1}),X(`statue`,-11,-9.6,59,.95,1.05,.8,{solid:1,lamp:[`#ffe28a`,3,0,3,3]}),X(`lampd`,-5.6,-5.4,16,1,1,1,{solid:1,lamp:[`#fff0d8`,6,0,4.7,1.8]}),X(`snowgun`,9.5,10.5,53,.5,.6,.5,{solid:1}),X(`stackv`,-50,-44,37,1.8,2.6,.85,{steam:2})]}],p7=null,m7={};async function h7(e){if(m7[e])return m7[e];p7||=await(await fetch(`./plush/index.json`)).json();let t=p7[e],n=await(await fetch(`./plush/${e}.bin`)).arrayBuffer(),r=new _d,i=(e,i,a,o,s)=>r.setAttribute(e,new nd(new i(n,t.ofs[a],t.v*o),o,s));return i(`position`,Float32Array,0,3),i(`normal`,Int8Array,1,4,!0),i(`paint`,Uint8Array,2,4,!0),i(`kindA`,Uint8Array,3,4,!0),i(`skinIndex`,Uint8Array,4,4),i(`skinWeight`,Uint8Array,5,4,!0),r.setIndex(new nd(t.w===4?new Uint32Array(n,t.ofs[6],t.t*3):new Uint16Array(n,t.ofs[6],t.t*3),1)),m7[e]={g:r,bones:t.bones,box:t.box}}var g7=(e,t)=>new Promise((n,r)=>new l_().load(`./tex/`+e+`.webp`,e=>{e.wrapS=e.wrapT=fe,e.anisotropy=4,t&&(e.colorSpace=mi),n(e)},void 0,r)),_7={fc:{value:null},fn:{value:null},cn:{value:null},hair:{value:null},time:{value:0},wet:{value:0}},e9=_7;async function t9(){[_7.fc.value,_7.fn.value,_7.cn.value]=await Promise.all([g7(`felt_a`,1),g7(`felt_n`),g7(`cloth_n`)]);let e=new Uint8Array(262144),t=9,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<64;t++)for(let r=0;r<64;r++){let i=.25+n()*.5,a=.25+n()*.5,o=.35+n()*.65,s=.7+n()*.3;for(let n=0;n<4;n++)for(let c=0;c<4;c++){let l=Math.hypot((c+.5)/4-i,(n+.5)/4-a)*2.1,u=((t*4+n)*256+r*4+c)*4;e[u]=Math.max(0,1-l)*o*255,e[u+1]=s*255,e[u+2]=o*255,e[u+3]=255}}let r=new em(e,256,256);r.wrapS=r.wrapT=fe,r.magFilter=et,r.minFilter=nt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,_7.hair.value=r}function n9(e,t){let n=new ig({roughness:.92,sheen:e?0:.55,sheenRoughness:.55,sheenColor:new K(.5,.47,.44),alphaTest:e?.5:0});return n.userData.u={tint:{value:new K(1,1,1)},flash:{value:0},fabric:{value:t.fabric??5.5},len:{value:t.len??.022},dens:{value:t.dens??9},glow:{value:0},lag:{value:new U}},n.defines=e?{SHELL:1}:{},n.onBeforeCompile=e=>{Object.assign(e.uniforms,_7,n.userData.u,{fogA:sx.fogA,fogB:sx.fogB,fogH:sx.fogH,sunD:sx.sunD,sunC:sx.sunC}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 paint; attribute vec4 kindA; varying vec3 vBind; varying vec3 vBN; varying vec4 vPaint; varying vec2 vKind; varying float vLayer; uniform float len; uniform vec3 lag;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vBind = position; vBN = normal; vPaint = paint; vKind = kindA.xy; vLayer = 0.0;
      #ifdef SHELL
        vLayer = (float(gl_InstanceID) + 1.0) / LAYERS; transformed += normal * len * vLayer * paint.a * 1.6;
      #endif`).replace(`#include <project_vertex>`,`
      #ifdef SHELL
        transformed += (vec3(0., -.35, 0.) * len + lag * .02) * vLayer * vLayer * paint.a;
      #endif
      #include <project_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vBind; varying vec3 vBN; varying vec4 vPaint; varying vec2 vKind; varying float vLayer; ${dx} uniform sampler2D fc; uniform sampler2D fn; uniform sampler2D cn; uniform sampler2D hair; uniform vec3 tint; uniform float flash, fabric, dens, wet, glow; float gK; vec3 gB;
      vec4 tri(sampler2D t, vec3 p, vec3 b){ return texture2D(t, p.zy)*b.x + texture2D(t, p.xz)*b.y + texture2D(t, p.xy)*b.z; }`).replace(`#include <map_fragment>`,`
      gK = floor(vKind.x * 255. / 36. + .5); gB = pow(abs(normalize(vBN)), vec3(5.)); gB /= gB.x + gB.y + gB.z; vec3 col = pow(vPaint.rgb, vec3(2.2));
      #ifdef SHELL
        if (vPaint.a < .12) discard; vec4 h = tri(hair, vBind * dens * .8, gB); if (h.r < vLayer * .8 - .02) discard; col *= mix(.62, 1.22, vLayer) * (.8 + .35 * h.g);
      #else
        if (gK < .5) { vec4 f = tri(fc, vBind * fabric * .5, gB); float l = dot(f.rgb, vec3(.33)); col *= .55 + l * .9; }
        else if (gK < 1.5) { vec4 f = tri(cn, vBind * 9., gB); col *= .82 + .3 * f.r; }
        else if (gK > 5.5) { vec4 f = tri(fc, vBind * 11., gB); col *= .75 + .35 * dot(f.rgb, vec3(.33)); }
        if (vKind.y > .5) { float d = abs(vBind.z); float a = (vBind.x * .8 + vBind.y) * 26.; float th = smoothstep(.0075, .0045, abs(d - .009)) * smoothstep(.62, .5, abs(fract(a) - .5) * 2.); col *= mix(1., .45, smoothstep(.007, .001, d)); col = mix(col, vec3(.72, .62, .46), th * .55); }
      #endif
      col = mix(col, col * vec3(.55, .56, .6), wet * .6); diffuseColor.rgb = mix(col * tint, vec3(1.), flash * .7);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gK < .5 ? mix(.95,.6,wet) : gK < 1.5 ? mix(.85,.5,wet) : gK < 2.5 ? .5 : gK < 3.5 ? .08 : gK < 4.5 ? .3 : gK < 5.5 ? .05 : .7;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gK > 3.5 && gK < 4.5 ? .95 : 0.;`).replace(`#include <normal_fragment_maps>`,`
      #ifndef SHELL
        { vec3 w = gB; float sc = gK < .5 ? fabric * .5 : gK < 1.5 ? 9. : 11.; float amt = gK < .5 ? .85 : gK < 1.5 ? .55 : gK < 2.5 ? .2 : gK > 5.5 ? .35 : 0.; if (amt > 0.) { vec2 nx, ny, nz; vec4 q;
          if (gK < .5 || gK > 5.5) { q = texture2D(fn, vBind.zy*sc); nx = q.rg*2.-1.; q = texture2D(fn, vBind.xz*sc); ny = q.rg*2.-1.; q = texture2D(fn, vBind.xy*sc); nz = q.rg*2.-1.; }
          else { q = texture2D(cn, vBind.zy*sc); nx = q.rg*2.-1.; q = texture2D(cn, vBind.xz*sc); ny = q.rg*2.-1.; q = texture2D(cn, vBind.xy*sc); nz = q.rg*2.-1.; }
          vec3 dn = vec3(0., nx.y, nx.x)*w.x + vec3(ny.x, 0., ny.y)*w.y + vec3(nz.x, nz.y, 0.)*w.z; normal = normalize(normal + (viewMatrix * vec4(dn, 0.)).xyz * amt); } }
      #endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * glow;`).replace(`#include <fog_fragment>`,``)},n.customProgramCacheKey=()=>`plush`+(e?`S`+t.layers:``),e&&(n.defines.LAYERS=t.layers.toFixed(1)),n}async function r9(e,t={}){let n=await h7(e),r=n.bones.map(([e,,t,n,r])=>{let i=new _p;return i.name=e,i.userData.h=new U(t,n,r),i});n.bones.forEach(([,e],t)=>{let n=r[t];e>=0?(r[e].add(n),n.position.copy(n.userData.h).sub(r[e].userData.h)):n.position.copy(n.userData.h),n.userData.p=n.position.clone()});let i=r.filter((e,t)=>n.bones[t][1]<0),a=new hc,o=new hc;a.add(o),i.forEach(e=>o.add(e)),o.updateMatrixWorld(!0);let s=new rm(r),c=n9(!1,t),l=new gp(n.g,c);l.bind(s,new G),l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,o.add(l);let u=[c],d=null,f=t.layers??8;if(f){let e=new p1;e.index=n.g.index;for(let t in n.g.attributes)e.setAttribute(t,n.g.attributes[t]);e.instanceCount=f;let r=n9(!0,{...t,layers:f});(d=new gp(e,r)).bind(s,new G),d.frustumCulled=!1,d.receiveShadow=!0,o.add(d),u.push(r)}let p=Object.fromEntries(r.map(e=>[e.name,e]));return{name:e,group:a,pose:o,mesh:l,fur:d,bones:p,box:n.box,bone:e=>p[e],set(e,t){for(let n of u){let r=n.userData.u[e];r.value?.isColor||r.value?.isVector3?r.value.copy(t):r.value=t}},layers(e){d&&(d.visible=e>0,d.geometry.instanceCount=Math.min(f,e))}}}var i9=e=>new K(e),Z=(e,t)=>e+Math.random()*(t-e),a9=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},o9=[1.5,1,.35],s9=[.55,.95,1.5],c9=[1.5,.32,.26],l9={twin:s9,wide:[1.5,.85,.35],lance:[.95,.62,1.7],seek:[.5,1.1,1.6]},Q=(e,t,n,r=0,i=0,a=0)=>{let o=new ap(ax[t],n);return o.position.set(r,i,a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o},u9=class{constructor(e){let t=this.r=new ix({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});t.toneMapping=0,t.outputColorSpace=hi,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.info.autoReset=!1,this.scene=new al,this.over=new al,this.cam=new a1(35,1.78,.5,1400),this.q={scale:1,shadow:2048,fur:6,lights:5},this.t=0,this.frame=0,this.shake=0,this.kick=0,this.zoom=1,this.opts={shake:1,hints:1,flash:1},this.stop=0}async init(e,t){await Promise.all([ux(`./tex/`,e,t),ox(`./mdl/core`).then(t),ox(`./mdl/boss`).then(t),ox(`./mdl/z0`).then(t),t9()]),this.packs=new Set([0]);let n=this.scene;this.sky=new u5,n.add(this.sky.mesh),this.pm=new mv(this.r),this.post=new o7(this.r),this.sun=new f1(0xffffff,2),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.045,Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:22,bottom:-14,near:1,far:120}),n.add(this.sun,this.sun.target),this.fill=new d_(0xffffff,2241348,.5),n.add(this.fill),this.pl=Array.from({length:6},()=>{let e=new l1(0xffffff,0,16,1.6);return n.add(e),e}),this.head=new s1(`#ffe6c0`,0,26,.42,.75,1.3),n.add(this.head,this.head.target);{let e=await new l_().loadAsync(`./ui/frost.webp`);e.wrapS=e.wrapT=fe,e.colorSpace=``,e.premultiplyAlpha=!1,e.anisotropy=4,this.post.finM.uniforms.tF.value=e}this.fx=new d7(n,this.over,fx),this.ter=new l5(n),this.mats={road:fx({snow:.55}),decor:fx({snow:.95}),slab:fx({snow:.4}),glass:px(`#cfe8f4`,.09)},this.props=new Map,this.slabs=new Map,this.foes=new Map,this.free={},this.picks=new Map,this.shd=[],this.crew={},this.rovers=[],this.decor=[],this.flk=1,this.toys={},this.warnG=new hc,n.add(this.warnG),t?.()}async toy(e,t=6){return this.toys[e]||=await r9(e,{layers:t,len:.03})}async setZone(e){let t=[`z0`,`z1`,`z2`,`z3`,`z4`][e];this.packs.has(e)||(await ox(`./mdl/`+t),this.packs.add(e)),this.zone=e;let n=this.look=f7[e];this.sky.set(n),this.sunBase=new U(...n.sun).normalize(),sx.sunD.value.copy(this.sunBase),sx.sunC.value.set(n.sunC).multiplyScalar(n.sunI*.16),sx.snowC.value.set(n.snowC),sx.fogA.value.set(n.fogA),sx.fogB.value.set(n.fogB),sx.fogH.value.set(...n.fog),this.sun.color.set(n.sunC),this.sun.intensity=n.sunI,this.fill.color.set(n.amb),this.fill.groundColor.set(n.fogA),this.fill.intensity=.35;let r=this.post,i=r.finM.uniforms,a=r.volM.uniforms;i.toneMappingExposure.value=n.exp,i.con.value=n.con||1.24,i.sat.value=n.sat||1.18,i.tint.value.setRGB(...n.tint),i.frost.value=[0,0,.8,0,1][e],a.sunC.value.set(n.sunC).multiplyScalar(n.sunI*.2),a.amb.value.set(n.amb).multiplyScalar(.42),a.sun.value.copy(this.sunBase),a.dens.value=.0135*n.vol,a.storm.value=e===4?1:e===2?.15:.1,this.fx.smokeM.uniforms.amb.value.set(n.amb).multiplyScalar(.75),this.fx.wm.uniforms.col.value.set(n.snowC).multiplyScalar([.8,.9,1,.8,.95][e]),this.fx.wm.uniforms.amt.value=n.snow;let o=new al,s=this.sky.mesh,c=this.sky.u.detail.value;this.sky.u.detail.value=0,o.add(s);let l=new ap(new ch(60,32),new df({color:i9(n.snowC).multiply(i9(n.amb)).multiplyScalar(.42)}));l.rotation.x=-Math.PI/2,l.position.y=-3,o.add(l);let u=this.env;this.env=this.pm.fromScene(o,.02,.1,500),this.scene.environment=this.env.texture,this.scene.environmentIntensity=n.env,u?.dispose(),this.scene.add(s),this.sky.u.detail.value=c,this.ter.setZone(e,n);for(let e of this.decor)this.scene.remove(e.mesh),e.mesh.dispose();this.decor=n.decor.map((e,t)=>{let n=ax[e.m],r=Math.ceil((130+(Math.abs(e.z0)+24)*1.5)/e.every)+3,i=n.clone();i.setAttribute(`inst`,new im(new Float32Array(r*4),4));let a=new fm(i,this.mats.decor,r);return a.castShadow=e.z0>-30,a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,this.scene.add(a),{o:e,i:t,mesh:a,n:r,at:[]}}),this.decK=null,this.clear(),this.lamps=[],this.steam=[]}clear(){for(let e of[this.props,this.slabs,this.foes,this.picks]){for(let t of e.values())this.kill(t);e.clear()}this.bossV&&=(this.scene.remove(this.bossV.g),null),this.ter.update({end:-999,gaps:[],base:()=>0},0,!0),this.fx.P.length=0,this.fx.C.length=0,this.decK=null}kill(e){e.g.visible=!1,(this.free[e.key]||=[]).push(e)}get(e,t){let n=this.free[e],r=n&&n.length?n.pop():t();return r.key=e,r.g.visible=!0,r.g.parent||this.scene.add(r.g),r}one(e,t,n,r={}){return this.get(e,()=>{let e=new hc,i=n||fx(r);return{g:e,b:Q(e,t,i),m:i}})}putDecor(e,t){let n=Math.floor(t/8)+`:`+e.gaps.length;if(n===this.decK)return;this.decK=n,this.lamps=[],this.steam=[];let r=new G,i=new to,a=new U,o=new U,s=new U(0,1,0);for(let n of this.decor){let c=n.o,l=34+Math.abs(c.z0)*.62+(c.m===`cable`||c.m===`crane`||c.m===`drib`?24:8),u=Math.floor((t-l+5)/c.every),d=Math.ceil((t+l+5)/c.every),f=n.mesh.geometry.attributes.inst,p=0;for(let t=u;t<=d&&p<n.n;t++){let l=n.i*101+7,u=e=>a9(t*13+e,l+this.zone*977);if(u(1)>c.p)continue;let d=c.off!==void 0,m=t*c.every+(d?c.off:c.grid?0:(u(2)-.5)*c.every*.55),g=h(c.z0,c.z1,u(3)),_=h(c.s0,c.s1,u(4));if(c.solid&&Math.abs(g)<14){let t=1.4+ax[c.m].boundingBox.max.x*_*.6,n=!1;for(let r of e.gaps)if(m>r.x0-t&&m<r.x1+t&&(r.kind!==`crater`||Math.abs(g)<4.5+(r.x1-r.x0)*.6)){n=!0;break}if(n)continue}if(d&&c.m===`ctower`){let t=!1;for(let n of e.props)n.kind===`arch`&&Math.abs(n.x-m)<3&&(t=!0);if(t)continue}let v=c.abs?e.base(m)+c.oy:this.ter.height(e,m,g)-.1*_,y=c.ry?h(c.ry[0],c.ry[1],u(5)):0;i.setFromAxisAngle(s,y),r.compose(a.set(m,v,g),i,o.set(_,_,_)),n.mesh.setMatrixAt(p,r),f.setXYZW(p,u(6)*9,u(7)*9,u(8)*9,u(9)),p++,c.lamp&&this.lamps.push({x:m+(c.lamp[2]||0),y:v+c.lamp[3]*_,z:g+(c.lamp[4]||0)*_,c:i9(c.lamp[0]),i:c.lamp[1],bad:u(10)<.22,s:u(11)*9,arc:c.arc}),c.steam&&this.steam.push({x:m,y:v+(c.m===`stackv`?9.4:2.4)*_,z:g,s:_,ph:u(12)*5,big:c.steam})}n.mesh.count=p,n.mesh.instanceMatrix.needsUpdate=!0,f.needsUpdate=!0}}async mkRover(e,t,n=[`nell`,`dov`,`oona`],r=5){let i=new hc,a=new hc,o=fx({snow:.18,paint:t}),s=this.mats.glass,c={six:[`wheel`,.42,.74,1.15],nine:[`wheel9`,.4,.72,1.12],four:[`wheel4`,.47,.78,1.18]}[e];i.add(a),Q(a,e,o);let l=Q(a,`turret`,o,e===`six`?-.12:e===`nine`?-.2:-.14,e===`six`?1.26:e===`nine`?1.18:1.37,0),u=Q(a,{six:`canopy`,nine:`canopy9`,four:`canopy4`}[e],s);u.castShadow=!1,u.renderOrder=4;let d=null;if(e===`six`){d=Q(a,`core`,o,-1.12,1.33,0),d.castShadow=!1;let e=Q(a,`coreglass`,s,-1.12,1.33,0);e.castShadow=!1,e.renderOrder=4}let f=[];for(let e of[c[3],0,-c[3]])for(let t of[c[2],-c[2]]){let n=Q(i,c[0],o,e,c[1],t),r=Q(i,`susp`,o,e,c[1],t*.74);f.push({a:n,s:r,x:e,z:t,y:c[1],v:0})}let p={six:[[.6,.5,0,.7],[-.4,.84,0,.7],[-1.66,.6,0,.74]],nine:[[.44,.42,0,.66],[-.55,.72,0,.66]],four:[[.62,.56,0,.68],[-.46,.92,0,.68]]}[e],m=[];for(let e=0;e<Math.min(p.length,n.length);e++){let t=await r9(n[e]+`_s`,{layers:Math.min(r,3),len:.026}),i=p[e];t.group.position.set(i[0],i[1],i[2]),t.group.scale.setScalar(i[3]),a.add(t.group),t.mesh.castShadow=!0,m.push(t)}let h=new ap(new dh(1,32,20),new tg({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:sx.time},vertexShader:`varying vec3 n, v; void main(){ n = normalize(normalMatrix*normal); vec4 p = modelViewMatrix*vec4(position,1.); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }`,fragmentShader:`varying vec3 n, v; uniform float t; void main(){ float f = pow(max(0.,1.-abs(dot(n,v))), 2.6); gl_FragColor = vec4(vec3(.35,1.,.75)*f*(1.1+.25*sin(t*5.)), 1.); }`}));h.scale.set(2.15,1.45,1.35),h.position.set(0,.95,0),h.visible=!1,h.renderOrder=7,i.add(h);let g={g:i,body:a,m:o,wh:f,tur:l,core:d,C:m,sh:h,R0:c[1],kind:e,sq:0,pit:0,roll:0,by:0,bv:0,rec:0,thr:0,air:0};return this.scene.add(i),g}poseRover(e,t,n,r,i){let a=+!t.dead;if(e.g.visible=!!a&&!(t.inv>0&&t.hull<t.hullMax+9&&i.state===`play`&&Math.floor(this.t*14)%2==0&&t.inv<1.9&&this.opts.flash),!a)return;let o=t.rx??t.x,s=t.ry??t.y;e.g.position.set(o,0,t.i?-0:0);let c=0,l=0,u=t.ground;for(let i of e.wh){let a;if(u){let e=n.under(o+i.x,0);a=e.y<-50?s-.22:m(e.y,s-.3,s+.3)}else a=s-.2;let d=a+e.R0;i.y+=(d-i.y)*Math.min(1,r*(u?30:16)),i.a.position.y=i.y,i.s.position.y=i.y,i.a.rotation.z-=t.vx*r/e.R0,i.x>.5&&(c+=i.y/2),i.x<-.5&&(l+=i.y/2)}e.sq+=(+!!t.duck-e.sq)*Math.min(1,r*18);let d=(c+l)/2-e.R0,f=u?d:s;e.bv+=((f-e.by)*520-e.bv*26)*r,Math.abs(f-e.by)>1.2&&(e.by=f,e.bv=0),e.by+=e.bv*r,e.by=m(e.by,f-.24,f+.18);let p=u?Math.atan2(c-l,2.3)+t.tilt*1.4:m(t.vy*.016,-.3,.24);e.pit+=(p-e.pit)*Math.min(1,r*12),e.rec*=Math.exp(-14*r),e.body.position.set(-e.rec*.05,e.by-e.sq*.34+Math.sin(this.t*41)*.006,0),e.body.rotation.z=e.pit+e.rec*.012,e.body.rotation.x=Math.sin(this.t*2.3)*.012,e.tur.rotation.z=-e.sq*1.25,e.tur.position.y=(e.kind===`six`?1.26:e.kind===`nine`?1.18:1.37)-e.rec*.06;for(let t of e.wh)t.a.position.z=t.z*(1+e.sq*.1);e.m.userData.u.flash.value=t.flash>0?1.4:0,e.sh.visible=!!t.shield,e.sh.position.y=e.by+.95,e.core&&(e.m.userData.u.glowK.value=.9+.12*Math.sin(this.t*6)+(e.boost||0),e.boost=(e.boost||0)*Math.exp(-3*r));let h=this.t;e.C.forEach((n,r)=>{let i=n.bone(`head`),a=m(-e.bv*.02,-.12,.12);if(!i)return;i.rotation.set(Math.sin(h*1.7+r*2)*.05,(r===1?Math.sin(h*.9)*.5:Math.sin(h*.7+r)*.22)+(this.talk+`_s`===n.name?Math.sin(h*9)*.05:0),a+(this.talk+`_s`===n.name?Math.abs(Math.sin(h*13))*.09:0)+(r===1?.12:0));for(let i of[`L`,`R`]){let a=n.bone(`ear`+i);a&&(a.rotation.z=m(t.vx*.028+e.bv*.05,-.5,.9)+Math.sin(h*11+r)*.03);let o=n.bone(`arm`+i);if(o){let t=i===`L`?1:-1;r===0?o.rotation.set(t*-.55,0,.95+Math.sin(h*4)*.05):r===1?o.rotation.set(t*-.4,0,1+e.rec*.3):o.rotation.set(t*(u?.1:.9),0,u?.7:1.6)}}let o=n.bone(`cloth1`);if(o){o.rotation.z=Math.sin(h*9)*.16+m(-t.vy*.02,-.4,.5);let e=n.bone(`cloth2`);e.rotation.z=Math.sin(h*9-.9)*.28,e.rotation.y=Math.sin(h*7)*.2}})}propView(e,t){let n=this.mats.road;switch(e.kind){case`rock`:return this.one(`rock`+e.seed%4,`rock`+e.seed%4,null,{snow:.6});case`boulder`:case`big`:return this.one(`boulder`+e.seed%3,`boulder`+e.seed%3,null,{snow:.7});case`secret`:return this.one(`secret`,`secret`,null,{snow:.3});case`spike`:return this.one(`spikes`,`spikes`,null,{snow:0});case`icicle`:return this.one(`icicle`,`icicle`,null,{snow:0});case`crate`:return e.skin===`ice`?this.one(`iceblock`,`iceblock`,null,{snow:.3}):this.one(`crate`,`crate`,null,{snow:.3});case`geyser`:return this.one(`geyser`,`geyser`,n);case`vent`:return this.one(`vent`,`vent`,n);case`mitten`:return this.one(`mitten`,`mitten`,null,{snow:0,glow:1});case`arch`:return this.one(`arch`,`arch`,n);case`bar`:return this.get(`bar`,()=>{let e=new hc;return Q(e,`barframe`,n),{g:e,b:Q(e,`bar`,n)}});case`pylon`:return this.get(`pylon`,()=>{let e=new hc,t=fx({snow:.3});return Q(e,`pylon`,t),{g:e,b:Q(e,`crystal`,t,0,4.35,0),m:t}})}return null}drawProps(e,t){let n=e.road,r=e.cam,i=this.props;for(let e of n.props){if(e.kind===`spark`)continue;let t=e.x-r;if(t<-24||t>46)continue;let n=i.get(e.id);if(e.dead)n&&(this.kill(n),i.delete(e.id));else{if(!n){if(!(n=this.propView(e)))continue;i.set(e.id,n),n.g.scale.setScalar(1),n.g.rotation.set(0,[`rock`,`boulder`,`big`,`secret`].includes(e.kind)?e.seed%7*.9:0,0),e.kind===`secret`&&(n.g.rotation.y=0),e.kind===`big`&&n.g.scale.setScalar(1.4)}switch(n.q=e,n.f=this.frame,n.g.position.set(e.x,e.y,0),n.m&&(n.m.userData.u.flash.value=e.flash>0?1.2:0),e.kind){case`spike`:n.g.scale.setScalar(.05+.95*_(0,1,e.grow));break;case`bar`:n.b.position.y=e.h0??1.18,Math.random()<.02&&this.fx.puff(e.x,e.y+3.6,1,{s:.1,g:.5,l:1,a:.2,vx:-1});break;case`icicle`:if(e.st===3){this.kill(n),n.f=-1,i.delete(e.id);break}n.g.position.x+=e.st===1?Math.sin(this.t*70)*.05:0,n.g.position.y=e.y,e.st===1&&Math.random()<.3&&this.fx.bit(1,e.x+Z(-.2,.2),e.y-.6,0,{vx:0,vy:-1,s:.08,l:.8});break;case`mitten`:n.g.rotation.y=this.t*1.6,n.g.position.y+=Math.sin(this.t*2.4)*.12;break;case`pylon`:n.b.rotation.y=this.t*1.4,n.b.position.y=4.35+Math.sin(this.t*2)*.07;break;case`geyser`:Math.random()<.55&&this.fx.puff(e.x+Z(-.3,.3),e.y+.1,Z(-.3,.3),{vy:Z(2.5,5),vx:-.6,s:.22,g:1.1,l:.9,a:.34,dr:1});break;case`vent`:if(e.on)for(let t=0;t<2;t++)this.fx.puff(e.x+Z(-.1,.1),e.y+.3,Z(-.1,.1),{vy:Z(4,6.5),s:.16,g:.45,l:.26,a:.9,heat:1.6,c:[.4,.25,.2],dr:.5});else e.c>e.per*.86&&Math.random()<.5?this.fx.spark(e.x,e.y+.3,0,{vx:Z(-1,1),vy:Z(2,5),l:.25}):Math.random()<.12&&this.fx.puff(e.x,e.y+.25,0,{vy:.8,s:.1,g:.4,l:.7,a:.25,c:[.4,.4,.45]})}}}for(let[e,t]of i)t.f!==this.frame&&t.f!==-1&&(this.kill(t),i.delete(e));for(let e of n.slabs){let t=(e.x0+e.x1)/2-r;if(t<-28||t>50)continue;let i=this.slabs.get(e.id),a=e.x1-e.x0,o=m(Math.round(a),5,8),s=(this.zone===0||this.zone===4)&&!e.crumble;if(!i){let t=(s?`lift`:`slab`)+o;i=this.one(t,t,this.mats.slab),this.slabs.set(e.id,i),i.g.scale.set(a/o,1,1)}i.f=this.frame;let c=n.slabY(e);i.g.position.set((e.x0+e.x1)/2+(e.on>0&&e.fall<.05?Math.sin(this.t*80)*.04:0),c,0),i.g.rotation.z=e.crumble?Math.sin(e.seed)*.012-e.fall*.05*(e.seed%2?1:-1):0,e.on>0&&Math.random()<.5&&this.fx.puff(Z(e.x0,e.x1),c-.6,Z(-1,2),{vy:-1,s:.15,g:.7,l:.6,a:.4})}for(let[e,t]of this.slabs)t.f!==this.frame&&(this.kill(t),this.slabs.delete(e));if(this.opts.hints){if(!this.mk){let e=ax.marker.clone();e.setAttribute(`inst`,new im(new Float32Array(160),4)),this.mk=new fm(e,fx({snow:.2}),40),this.mk.frustumCulled=!1,this.mk.castShadow=!0,this.scene.add(this.mk)}let e=0,t=new G;for(let i of n.gaps)for(let a of[i.x0-.42,i.x1+.42])e<40&&a>r-24&&a<r+44&&(t.makeTranslation(a,this.ter.height(n,a,-2.05)-.03,-2.05),this.mk.setMatrixAt(e++,t));this.mk.count=e,this.mk.visible=e>0,this.mk.instanceMatrix.needsUpdate=!0,this.mk.material.userData.u.glowK.value=.75+.45*Math.sin(this.t*7)}else this.mk&&(this.mk.visible=!1)}foeView(e){return this.get(`f_`+e.kind,()=>{let t=new hc,n=fx({snow:.12}),r={g:t,m:n};switch(e.kind){case`parasol`:r.b=Q(t,`parasol`,n),r.r=[];for(let e=0;e<8;e++){let i=new hc;i.rotation.y=e*Math.PI/4,i.position.y=.95;let a=Q(i,`rib`,n);r.r.push(a),t.add(i)}r.o=1;break;case`hopper`:r.b=Q(t,`hopper`,n),r.s=Q(t,`spring`,n,0,-.18,0);break;case`moth`:r.b=Q(t,`moth`,n),r.w=[1,-1].map(e=>{let r=new hc;r.position.set(0,.08,e*.06);let i=Q(r,`wing`,n);return i.rotation.y=0,r.scale.z=e,t.add(r),r});break;case`tether`:r.b=Q(t,`tpod`,n),r.c=Q(t,`tpod`,n);break;case`cargo`:r.b=Q(t,`crate`,n,0,-1.1,0),r.b.scale.set(1.9,1.5,1.6),r.c=Q(t,`g_mag`,n,0,1.55,0);break;default:r.b=Q(t,e.kind,n)}return r})}drawFoes(e,t){let n=this.t;for(let r of e.foes){if(r.k<=0)continue;let i=this.foes.get(r.id);i||(i=this.foeView(r),this.foes.set(r.id,i),i.tr=0),i.f=this.frame;let a=i.g;switch(a.position.set(r.x,r.y,0),a.rotation.set(0,0,0),i.m.userData.u.flash.value=r.flash>0?1.6:0,i.m.userData.u.frost.value=e.stun>0?.9:0,r.kind){case`flake`:i.b.rotation.z=n*2.6+r.i,a.rotation.y=Math.sin(n*1.4+r.i)*.5;break;case`dart`:a.rotation.z=-r.a,i.b.rotation.x=n*9,Math.random()<.7&&this.fx.spark(r.x+.6,r.y,0,{vx:e.vs+3,vy:Z(-.5,.5),l:.18,gr:0,c:[1,.5,.3],s:.05});break;case`kettle`:a.rotation.z=Math.sin(n*1.6)*.07+(r.st?.28:0),Math.random()<.35&&this.fx.puff(r.x-1.1,r.y+.45,0,{vx:e.vs-1,vy:1,s:.08,g:.5,l:.7,a:.35});break;case`parasol`:i.o+=(+!!r.open-i.o)*Math.min(1,t*11),i.r.forEach(e=>{e.rotation.z=h(-1.02,.12,i.o),e.scale.z=h(.35,1,i.o)}),a.rotation.y=n*.6,a.rotation.x=Math.sin(n*1.3+r.i)*.05;break;case`spitter`:a.position.y=r.y-.6,i.b.position.x=r.pre?.1+Math.sin(n*60)*.02:0;break;case`roller`:i.b.rotation.z=-r.a,a.scale.setScalar(r.r/.85),!r.hop&&Math.random()<.5&&this.fx.puff(r.x+.4,r.y-r.r,Z(-.5,.5),{vy:1,vx:e.vs*.2,s:.15,g:.8,l:.5,a:.5});break;case`hopper`:{let e=r.hop||0,t=e<.05?.55:Math.min(1.25,.8+e*.4);i.s.scale.y=t,i.b.position.y=-.7+.52*t+.18,i.s.position.y=i.b.position.y-.2;break}case`moth`:{a.rotation.z=r.a-Math.PI,i.b.rotation.x=0;let e=Math.sin(n*34+r.i)*.9;i.w[0].rotation.x=1.15+e,i.w[1].rotation.x=-(1.15+e),a.rotation.x=Math.cos(r.a)>0?Math.PI:0;break}case`tether`:a.position.y=e.gy,i.b.position.y=r.y0,i.c.position.y=r.y1,i.b.rotation.y=n*2,i.c.rotation.y=-n*2;break;case`lancer`:a.rotation.z=Math.sin(n*2.2+r.i)*.05,Math.random()<.5&&this.fx.spark(r.x+1.1,r.y-.12,.4,{vx:e.vs+5,l:.16,gr:0,c:[.4,.8,1.2],s:.05});break;case`pod`:a.rotation.z=Math.sin(n*1.5)*.08,a.rotation.y=n*.4;break;case`cargo`:a.rotation.z=Math.sin(n*2)*.03}}for(let[e,t]of this.foes)t.f!==this.frame&&(this.kill(t),this.foes.delete(e));for(let t of e.picks){let e=this.picks.get(t.id);e||(e=this.one(`box_`+t.k,`box_`+t.k,null,{snow:0}),this.picks.set(t.id,e)),e.f=this.frame,e.g.position.set(t.x,t.y+Math.sin(n*3)*.08,0),e.g.rotation.set(.2,n*1.4,0)}for(let[e,t]of this.picks)t.f!==this.frame&&(this.kill(t),this.picks.delete(e))}bossView(e){let t=new hc,n=fx({snow:.3}),r={g:t,m:n,id:e.id,type:e.type},i=(e,t=0,n=0,r=0)=>{let i=new hc;return i.position.set(t,n,r),e.add(i),i};switch(e.type){case`gantry`:r.beam=Q(t,`g_beam`,n),r.legs=[[-13,4.6],[13,4.6],[-13,-5.2],[13,-5.2]].map(([e,r])=>{let a=i(t,e,0,r);return Q(a,`g_leg`,n),{h:a,x:e,z:r}}),r.cab=i(t),Q(r.cab,`g_cab`,n),r.mag=Q(t,`g_mag`,n),r.ln=[0,1].map(()=>Q(t,`link`,n));break;case`auger`:r.seg=e.parts.map((e,r)=>Q(t,r===0?`a_head`:e.weak?`a_weak`:`a_seg`,n));break;case`shear`:r.body=Q(t,`s_body`,n),r.bl=[Q(t,`s_blade`,n),Q(t,`s_blade`,n)],r.arms=[0,1,2,3].map(()=>Q(t,`s_arm`,n)),r.cab=new ap(new lh(.09,.09,1,8),new rg({color:`#31404a`,roughness:.5,metalness:.7})),r.cab.rotation.z=Math.PI/2,r.cab.scale.y=160,t.add(r.cab);break;case`rookery`:r.body=Q(t,`r_hull`,n),r.sh=new ap(new dh(1,40,24),new tg({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:sx.time,k:{value:1}},vertexShader:`varying vec3 n, v, p; void main(){ p = position; n = normalize(normalMatrix*normal); vec4 q = modelViewMatrix*vec4(position,1.); v = normalize(-q.xyz); gl_Position = projectionMatrix*q; }`,fragmentShader:`varying vec3 n, v, p; uniform float t, k; void main(){ float f = pow(max(0.,1.-abs(dot(n,v))), 2.); vec2 h = vec2(p.x*9., p.y*9.+floor(p.x*9.)*.5); float c = smoothstep(.40,.5,max(abs(fract(h.x)-.5),abs(fract(h.y)-.5))); gl_FragColor = vec4(vec3(1.,.35,.55)*(f*.75 + c*.16*(.6+.4*sin(p.x*6.-t*4.)))*k, 1.); }`})),r.sh.scale.set(8.4,4,5.6),r.sh.renderOrder=7,t.add(r.sh);break;case`warden`:r.torso=i(t),Q(r.torso,`w_torso`,n),r.heart=Q(r.torso,`w_heart`,n,-2.1,0,0),r.door=Q(r.torso,`w_door`,n,-2.9,0,0),r.head=Q(t,`w_head`,n),r.arms=[1,-1].map(e=>{let r=i(t);return Q(r,`w_arm`,n),{h:r,s:e}}),r.legs=[1,-1].map(e=>{let r=i(t);return Q(r,`w_leg`,n),{h:r,s:e}});break;case`crab`:r.body=Q(t,`c_body`,n),r.claw=[1,-1].map(e=>{let r=i(t,-1.1,.1,e*1.1);return Q(r,`c_claw`,n),r}),r.legs=[0,1,2,3,4,5].map(e=>{let r=i(t,-.7+e%3*.8,-.4,e<3?1.1:-1.1);return Q(r,`c_leg`,n),r});break;case`hook`:r.pod=Q(t,`h_pod`,n),r.ln=[];for(let e=0;e<26;e++)r.ln.push(Q(t,`link`,n));break;case`twins`:r.a=Q(t,`lancer`,n),r.b=Q(t,`lancer`,n),r.a.scale.setScalar(1.25),r.b.scale.setScalar(1.25),r.b.rotation.z=Math.PI/2;break;case`nine`:case`four`:r.rv=this.rival?.[e.type],r.rv&&(r.rv.g.visible=!0)}return this.scene.add(t),r}drawBoss(e,t){let n=e.boss;if((!n||n.dead>2.4)&&(this.bossV&&=(this.bossV.rv&&(this.bossV.rv.g.visible=!1),this.scene.remove(this.bossV.g),null),!n||n.dead>2.4))return;let r=this.bossV;r&&r.id===n.id||(r&&this.scene.remove(r.g),r=this.bossV=this.bossView(n));let i=r.g,a=this.t,o=e.gy,s=e.cam,c=r.m.userData.u;c.flash.value=n.flash>0?.16:0;let l=n.dead,u=l?l*l*1.2:0;if(r.rv||i.position.set(s,o,0),l||n.trans>0){if(Math.random()<(l?.45:.25)){let t=e.rng?n.parts[Math.floor(Math.random()*n.parts.length)]:n;this.fx.boom(t.x+Z(-2,2),t.y+Z(-1.2,1.2),Z(.7,1.5),e.vs,Z(-1,2)),this.shake=Math.max(this.shake,.3)}}else if(n.hp<n.max[n.phase]*.4&&Math.random()<.3){let t=n.parts[0];this.fx.puff(t.x+Z(-1,1),t.y+.6,Z(-1,1),{vx:e.vs-2,vy:2,s:.3,g:1.6,l:1.2,c:[.16,.16,.18],a:.55})}switch(n.type){case`gantry`:{let e=n.phase===2||l,i=(e?h(9.9,6.4,_(0,1.2,r.lo=(r.lo||0)+t)):9.9)-u*.6+Math.sin(a*1.4)*.08,o=n.pose.walk||0;r.beam.position.set(3,i,-.4),r.beam.rotation.z=e?Math.sin(a*.8)*.03-.05:0;for(let[t,n]of r.legs.entries()){let r=o*1.5+t%2*Math.PI+(t>1?1.5:0),i=Math.max(0,Math.sin(r)),a=n.z>0&&e?5.6:n.z;n.h.position.set(3+n.x,11.2+i*.7+(e?-3+(n.x>0?.2:0):0)-u*.5,a),n.h.rotation.z=Math.cos(r)*.1}let s=n.parts[0];r.cab.position.set(s.rx,s.ry+(n.phase<2?.45:.6)-u,0),r.cab.rotation.z=m((n.tx-n.rx)*-.03,-.2,.2)+(l?l*.4:0);let c=n.phase<2?5.4+Math.sin(a*2)*.15:9;r.mag.visible=n.phase<2,r.mag.position.set(s.rx+.9,c,0),r.ln.forEach((e,t)=>{e.visible=n.phase<2,e.position.set(s.rx+.6+t*.6,(c+.9+s.ry-.9)/2,0),e.scale.set(.5,(s.ry-c-1)*2.6,1)});break}case`auger`:n.parts.forEach((t,i)=>{let s=r.seg[i],c=n.parts[i-1]||t,d=n.parts[i+1]||t;s.visible=t.ry>-4.5,s.position.set(t.rx,t.ry-u,0);let f=i===0?Math.atan2(t.ry-d.ry,t.rx-d.rx)+Math.PI:Math.atan2(c.ry-d.ry,c.rx-d.rx)+Math.PI;s.rotation.z=f,s.children,s.rotation.order=`ZXY`,s.rotation.x=a*(i===0?9:2.5)*(l?.2:1);let p=1-i*.022;s.scale.setScalar(p*1.12),s.visible&&t.ry<.9&&t.ry>-1.2&&Math.random()<.4&&(this.fx.puff(t.x+Z(-1,1),o+.2,Z(-1,1),{vy:Z(1,4),s:.4,g:1.8,l:.8,a:.6}),Math.random()<.4&&this.fx.bit(+(Math.random()<.5),t.x,o+.3,Z(-1,1),{vx:e.vs*.5+Z(-4,4),vy:Z(4,9),vz:Z(-2,3),s:Z(.1,.35),l:1.4}))});break;case`shear`:r.body.position.set(n.rx,n.ry+1.5-u,-.3),r.body.rotation.z=Math.sin(a*1.2)*.04+(l?l*.3:0),r.cab.position.set(n.rx,n.ry+5.3,-.3),r.cab.visible=n.phase<2;for(let t=0;t<2;t++){let i=n.parts[t+1],s=r.bl[t],c=n.bl[t],l=c&&c.t<=0&&!c.chase;s.visible=t===0||n.phase===2;let d=l?14+Math.sin(a*40)*.06:i.rx,f=(l?c.y:i.ry)+.75;s.position.set(d,f-u,.1),s.rotation.z=a*(i.on?22:9);for(let e=0;e<2;e++){let i=r.arms[t*2+e];i.visible=s.visible;let a=n.rx,o=n.ry+1.2,c=(a+d)/2,l=Math.max(o,f)+1.6,p=e?c:a,m=e?l:o,h=e?d:c,g=e?f:l,_=Math.hypot(h-p,g-m);i.position.set((p+h)/2,(m+g)/2-u,-.6),i.scale.set(_,1.1,1),i.rotation.z=Math.atan2(g-m,h-p)}if(i.on&&i.ry<1.4){for(let t=0;t<2;t++)this.fx.spark(i.x-.3,o+.1,.1,{vx:e.vs+Z(4,14),vy:Z(2,8),vz:Z(-1,2),l:.4,c:[1,.75,.4]});this.fx.puff(i.x,o+.1,0,{vx:e.vs*.6+4,vy:2,s:.2,g:1,l:.5,a:.5})}}break;case`rookery`:r.body.position.set(n.rx,n.ry+1.7+Math.sin(a*1.1)*.12-u,-.4),r.body.rotation.z=(n.phase===2?.09:0)+Math.sin(a*.8)*.03+(l?l*.2:0),r.sh.position.copy(r.body.position),r.sh.position.y+=.4,r.sk=(r.sk??1)+(+!!n.shield-(r.sk??1))*Math.min(1,t*6),r.sh.material.uniforms.k.value=r.sk,r.sh.visible=r.sk>.02,n.phase===2&&Math.random()<.5&&this.fx.puff(n.x+Z(-3,4),o+.2,Z(-2,2),{vx:e.vs*.5,vy:2,s:.5,g:2,l:.8,a:.5});break;case`warden`:{let i=n.parts[0],c=n.parts[1],d=n.phase,f=d===0?15:14.4,p=5.2+Math.sin(a*.9)*.14;r.ox=r.ox===void 0?24:r.ox+(f-r.ox)*t*1.5,r.torso.position.set(r.ox,(d===2?c.ry:p)-u*.7,-1.6),d===2&&(r.torso.position.x=14.2,r.torso.position.z=-.2),r.torso.rotation.z=Math.sin(a*.9)*.02+(l?l*.12:0),r.door.visible=d<2,r.head.position.set(i.rx,i.ry+.1-u,d===2?-1.4:-.2),r.head.rotation.z=Math.sin(a*1.3)*.05,r.head.rotation.y=a*.5;for(let e of r.arms){e.h.position.set(r.torso.position.x+1,r.torso.position.y+4.2-u,r.torso.position.z+e.s*4.6);let t=Math.max(0,Math.sin(a*1.1+(e.s>0?0:2.4)));e.h.rotation.z=-.35-t*.7,e.h.rotation.x=e.s*.12}for(let e of r.legs)e.h.position.set(r.torso.position.x+1,r.torso.position.y-3-u,r.torso.position.z+e.s*2.2),e.h.rotation.z=Math.sin(a*1.4+(e.s>0?0:Math.PI))*.22,e.h.scale.y=m((r.torso.position.y-2.6)/6.6,.1,1.1);if(Math.random()<.5)for(let t of[1,-1])this.fx.puff(s+r.torso.position.x+3.4,o+r.torso.position.y+8.4,r.torso.position.z+t*1.8,{vx:e.vs-3,vy:3,s:.5,g:2.4,l:1.4,a:.5,c:[.5,.5,.52]});break}case`nine`:case`four`:{let i=r.rv;if(!i)break;let a={x:n.x,y:o+n.ry-.95,vx:e.vs,vy:n.vy,ground:+(n.h<=.02),duck:0,tilt:0,inv:0,hull:1,hullMax:1,flash:n.flash,i:0,dead:0,shield:0};this.poseRover(i,a,e.road,t,e),i.g.visible=!0,l&&(i.body.rotation.z+=Math.sin(l*9)*.1);break}case`crab`:r.body.position.set(n.rx,1.75+Math.abs(Math.sin(a*9))*.08-u*.4,0),r.claw.forEach((e,i)=>{e.position.set(n.rx-1.1,1.8,i?-1.1:1.1),r.ck=(r.ck||0)+(+!!n.open-(r.ck||0))*t*5,e.rotation.z=h(.35,-.95,r.ck)}),r.legs.forEach((e,t)=>{e.position.set(n.rx-.7+t%3*.8,1.15,t<3?1.1:-1.1),e.rotation.z=Math.sin(a*12+t*2.1)*.35,e.rotation.y=t<3?-.9:.9});break;case`hook`:{let e=n.parts[0];r.pod.position.set(e.rx,e.ry,0),r.pod.rotation.z=n.ang||0;let t=r.ln.length;r.ln.forEach((r,i)=>{let a=(i+.5)/t;r.position.set(h(3.2,e.rx,a*.9),h(14.2,e.ry,a*.9),0),r.rotation.set(0,i%2?Math.PI/2:0,n.ang||0),r.scale.setScalar(1.15)});break}case`twins`:{let[e,t]=n.parts;r.a.position.set(e.rx,e.ry-u,0),r.b.position.set(t.rx,t.ry-u,0),r.b.rotation.z=Math.PI/2}}}shotsDraw(e,t){for(let n of e.fire){let e=Math.atan2(n.vy,n.vx),r=n.gold?o9:l9[n.k]||s9,i=n.k===`lance`,a=i?.21+n.r*.35:.15*(n.gold?1.35:1);t.put(n.x,n.y,0,a,r[0]*1.5,r[1]*1.5,r[2]*1.5,1,e,3,i?9:n.k===`seek`?3:4.6),n.gold&&t.put(n.x,n.y,0,.55,r[0]*.5,r[1]*.5,r[2]*.5,.7,0,0)}for(let n of e.shots){let r=n.k!==`pearl`,i=1+.12*Math.sin(this.t*22+n.id);n.k===`seed`?t.put(n.x,n.y,0,.62*i,.5,1.2,1.7,1,0,1):t.put(n.x,n.y,0,(r?.52:.4)*i,...c9,1,0,1),n.k===`lob`&&Math.random()<.6&&this.fx.spark(n.x,n.y,0,{vx:e.vs*.6,l:.25,gr:4,c:[1,.4,.3],s:.04})}let n=e.gy;e.cam+6;for(let r of e.beams){let i=m(r.t/r.warn,0,1),a=r.on,o=r.src?.x??e.cam+30;if(r.col){let e=r.x;if(!a)t.put(e,n+6,0,.05+i*.05,1.8,.3,.25,.5+.5*Math.sin(this.t*30),Math.PI/2,5,90,this.t*6),t.put(e,n+.15,0,.9*i+.3,1.6,.3,.2,.8,0,2,1,.3);else{let i=1-(r.t-r.warn)/r.dur*.6;t.put(e,n+7,0,.55*i,1.9,.5,.35,1,Math.PI/2,3,20)}}else{let s=r.src?o-1.6:e.cam+28,c=e.cam-14,l=(c+s)/2,u=(s-c)/2;if(!a)t.put(l,n+r.y,0,.045+i*.05,1.8,.32,.25,.55+.45*Math.sin(this.t*30),0,5,u/(.045+i*.05),this.t*6),t.put(s,n+r.y,0,.3+i*.6,1.7,.4,.3,i,this.t*5,4);else{let e=1-(r.t-r.warn)/r.dur*.55,i=.42*e;t.put(l,n+r.y,0,i,1.9,.55,.38,1,0,3,u/i),t.put(s,n+r.y,0,1.5*e,1.9,.7,.5,1,this.t*9,4)}}}for(let r of e.marks){let i=r.t/r.dur,a=.6+.4*Math.sin(this.t*(18+i*20));if(r.k===`drop`){let n=e.road.base(r.x);t.put(r.x,n+.1,0,1.5-i*.5,1.7,.4,.28,a,0,2,1,.18),t.put(r.x,n+5,0,.05,1.7,.4,.28,a*.8,Math.PI/2,5,90,-this.t*5),t.put(r.x,n+11-i*i*10,0,.9,1.2,.9,.7,.6,this.t*3,4)}else if(r.k===`quake`){let n=e.road.base(r.x);t.put(r.x,n+.08,0,.12+i*.1,1.8,.45,.3,a,0,3,2/(.12+i*.1))}else r.k===`line`&&t.put(e.cam+5,n+r.y,0,.05,1.8,.35,.28,a,0,5,400,-this.t*8)}for(let n of e.road.props)if(n.kind===`spark`&&!n.dead){let r=n.x-e.cam;if(r>-12&&r<28){let e=1+.25*Math.sin(this.t*6+n.id);t.put(n.x,n.y,0,.3*e,.5,1.5,1.1,1,this.t*.8,4),t.put(n.x,n.y,0,.16,.8,1.7,1.4,1,0,0)}}for(let r of e.foes)if(r.k>0&&r.kind===`tether`){let e=n+r.y0,i=n+r.y1,a=(i-e)/2,o=.1+.04*Math.sin(this.t*50);t.put(r.x,(e+i)/2,0,o,1.7,.45,.3,1,Math.PI/2,3,a/o);for(let n=0;n<2;n++)t.put(r.x+Z(-.12,.12),Z(e,i),0,.3,1.6,.6,.4,.8,0,4)}for(let n of e.road.props)n.kind===`pylon`&&!n.dead&&t.put(n.x,n.y+4.35,0,1.3+.2*Math.sin(this.t*4),.35,1.3,.8,.8,0,0);for(let n of e.picks)t.put(n.x,n.y,0,1.2,.9,.7,.4,.5,0,0)}react(e,t){let n=this.fx,r=e.x,i=e.y,a=e.d,o=t.vs*.6;switch(e.e){case`shot`:{let e=this.rovers[a.p];e&&(e.rec=1);let t=a.gold?o9:l9[a.k]||s9;n.flash(a.x+.25,a.y,.05,a.gold?.85:.55,t,.05,1),n.flash(a.ux,a.uy+.55,.05,a.gold?.8:.5,t,.05,1);break}case`hit`:case`chip`:case`bosshit`:n.flash(r,i,.1,.5,a.gold?o9:[1.2,1.1,1],.07,1);for(let e=0;e<3;e++)n.spark(r,i,.1,{vx:o+Z(-7,3),vy:Z(-4,6),l:.25});e.e===`chip`&&n.burst(a.d?.kind===`crate`?3:+!![`icicle`,`spike`].includes(a.d?.kind),r,i,2,3,.1);break;case`ping`:n.flash(r,i,.1,.5,[.7,.9,1.3],.08,1);for(let e=0;e<4;e++)n.spark(r,i,0,{vx:o+Z(-6,6),vy:Z(-8,-1),l:.2,c:[.6,.8,1]});break;case`kill`:{let t=m(e.d.r*1.15,.5,1.5);n.boom(r,i,t,o),n.burst(3,r,i,5+t*4,7,.24*t,0,o),a.kind===`roller`&&n.burst(2,r,i,10,6,.3),a.gold&&n.ring(r,i,0,2.6*t,o9,.4,.15),this.shake=Math.max(this.shake,.1+t*.1),this.stop=Math.max(this.stop,t>.9?.045:.018);break}case`smash`:{let e={rock:0,boulder:0,big:0,secret:1,spike:1,icicle:1,crate:a.skin===`ice`?1:3,pylon:1}[a.kind]??0,t=a.h||1;n.burst(e,r,i+t*.5,10+t*5,6,.3,0,o*.6),n.burst(2,r,i+.3,5,5,.18,0,o*.4);for(let a=0;a<5;a++)n.puff(r+Z(-.4,.4),i+t*.4,Z(-.3,.3),{vx:o*.7+Z(-2,2),vy:Z(.5,2.5),s:.3,g:1.3,l:.6,a:.55,c:e===0?[.6,.6,.64]:[.9,.95,1]});this.shake=Math.max(this.shake,.12);break}case`land`:{let e=m(-a.v/18,.2,1.4);for(let t=0;t<8*e;t++)n.puff(r+Z(-1.4,1.4),i+.08,Z(-.8,.9),{vx:o+Z(-3,3),vy:Z(.4,2),vz:Z(-1,1.5),s:.22,g:.9,l:.5,a:.5});n.burst(2,r,i+.1,5*e,4,.1,0,o),this.shake=Math.max(this.shake,.08*e);break}case`jump`:for(let e=0;e<6;e++)n.puff(r+Z(-1.3,.6),i+.08,Z(-.7,.8),{vx:o*.7,vy:Z(.4,1.5),s:.18,g:.8,l:.4,a:.45});break;case`geyser`:for(let e=0;e<22;e++)n.puff(r+Z(-.4,.4),i+Z(0,3),Z(-.4,.4),{vy:Z(8,19),vx:o*.2,s:.35,g:1.8,l:Z(.6,1.2),a:.5,dr:1.6});n.burst(1,r,i+.4,12,9,.14),this.shake=Math.max(this.shake,.25);break;case`crash`:n.boom(r,i+.8,2.3,t.vs*.4),n.burst(3,r,i+.8,26,11,.32,0,t.vs*.4),n.burst(0,r,i+.6,8,8,.2),this.shake=.8,this.stop=.12,this.pulse([1,.3,.2],.35);break;case`hurt`:case`shieldbreak`:case`rescue`:n.boom(r,i+.9,1.2,t.vs*.8),this.shake=.55,this.stop=.09,this.pulse(e.e===`shieldbreak`?[.3,1,.7]:[1,.25,.18],.3);break;case`thud`:case`stomp`:n.burst(a.kind===`ice`?1:2,r,i+.2,12,6,.2);for(let e=0;e<12;e++)n.puff(r+Z(-1.4,1.4),i+.1,Z(-1,1.2),{vx:Z(-4,4),vy:Z(.5,3),s:.4,g:1.5,l:.8,a:.6});this.shake=Math.max(this.shake,.35);break;case`shatter`:n.burst(1,r,i+.4,14,7,.2),this.shake=Math.max(this.shake,.15);break;case`quake`:this.ter.patch(t.road,a.x0,a.x1),this.decK=null,n.burst(1,a.x0+2,a.y,22,9,.35);for(let e=0;e<14;e++)n.puff(Z(a.x0,a.x1),a.y,Z(-2,2),{vy:Z(2,7),s:.5,g:2,l:1,a:.6});this.shake=.5;break;case`rumble`:this.shake=Math.max(this.shake,.3);for(let e=0;e<10;e++)n.puff(r+Z(-1.6,1.6),i,Z(-1,1),{vy:Z(1,4),s:.3,g:1.6,l:.9,a:.5});break;case`burst`:n.burst(0,r,i,20,12,.35),n.burst(1,r,i,14,11,.3),this.shake=.6;break;case`plop`:case`snow`:n.puff(r,i,0,{vx:o,vy:1,s:.1,g:.5,l:.3,a:.4});break;case`splat`:n.burst(1,r,i+.1,6,5,.12),n.flash(r,i,0,.9,c9,.1);break;case`spark`:n.flash(r,i,0,.7,[.4,1.4,1],.12,1);break;case`gem`:n.flash(r,i,0,.9,[.5,1.6,1.1],.35,1),n.ring(r,i,0,.8,[.4,1.3,.9],.3);break;case`flare`:n.ring(r,i,0,26,[.4,1.4,.9],.7,.12),n.ring(r,i,0,17,[.8,1.5,1.2],.5,.2),n.flash(r,i,0,9,[.5,1.5,1],.3),this.pulse([.2,.9,.55],.5),this.shake=.4,this.skyK=1,this.wave={t:0,x:r,y:i};break;case`power`:n.ring(r,i+1,0,3,o9,.45,.2);for(let e=0;e<14;e++)n.spark(r,i+1,0,{vx:o+Z(-6,6),vy:Z(-2,9),gr:8,l:.6,c:[1,.8,.4]});this.rovers[a.p]&&(this.rovers[a.p].boost=1.6);break;case`mitten`:case`secret`:n.ring(r,i,0,3.4,[1.4,.5,.5],.6,.15);for(let e=0;e<20;e++)n.spark(r,i,0,{vx:o+Z(-7,7),vy:Z(-1,10),gr:10,l:.8,c:e%2?[1,.4,.4]:[1,.95,.8]});break;case`clear`:n.ring(r,i+.2,0,1.6,[.5,1.3,1],.25,.2);break;case`bossdead`:case`phase`:this.stop=e.e===`phase`?.12:.22,this.shake=1,this.slow=e.e===`phase`?.3:.9,n.boom(r,i,3.4,t.vs,0),n.ring(r,i,0,16,[1.4,.8,.5],.7,.15),n.burst(3,r,i,30,14,.5,0,t.vs),this.wave={t:0,x:r,y:i},this.pulse([1,.7,.45],.4);break;case`checkpoint`:for(let e of[-2.4,2.4])for(let i=0;i<12;i++)n.spark(r||t.cam,t.gy+3,e,{vx:o+Z(-5,5),vy:Z(2,11),gr:9,l:1,c:[1,.6,.3]});break;case`beam`:this.shake=Math.max(this.shake,.18)}}pulse(e,t){this.opts.flash||(t*=.35);let n=this.post.finM.uniforms.pulse.value;n.set(e[0],e[1],e[2],Math.max(n.w,t))}resize(e,t,n){this.W=e,this.H=t,this.dpr=n;let r=n*this.q.scale;this.r.setPixelRatio(1),this.r.setSize(Math.round(e*r),Math.round(t*r),!1),this.post.size(Math.round(e*r),Math.round(t*r)),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}quality(e){Object.assign(this.q,e);let t=this.post;e.shadow&&(this.sun.shadow.mapSize.set(e.shadow,e.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),`vol`in e&&(t.volOn=e.vol),`ao`in e&&(t.aoOn=e.ao),`edges`in e&&(t.edges=e.edges),`glow`in e&&(t.glow=e.glow),`fx`in e&&(this.fx.scale=e.fx),this.W&&this.resize(this.W,this.H,this.dpr);for(let e of[...this.rovers,...Object.values(this.rival||{})])e.C.forEach(e=>e.layers(this.q.fur));this.fx.wind.geometry.instanceCount=Math.round(2600*(e.fx??this.fx.scale))}update(e,t,n){this.t+=t,this.frame++;let r=this.t,i=this.look,a=e.cam,o=e.road;sx.time.value=r,this.sky.u.time.value=r,e9.time.value=r,this.putDecor(o,a),this.ter.update(o,a),this.drawProps(e,t),this.drawFoes(e,t),this.drawBoss(e,t),e.players.forEach((r,i)=>{let a=this.rovers[i];a&&(n||this.poseRover(a,r,o,t,e),!r.dead&&a.g.visible&&r.ground&&e.vs>2&&(Math.random()<.55*this.fx.scale&&this.fx.puff(r.x-1.4,r.y+.1,Z(-.8,.9),{vx:r.vx*.35,vy:Z(.5,2),s:.14,g:.9,l:.6,a:.38}),Math.random()<.25&&this.fx.bit(2,r.x-1.3,r.y+.15,Z(-.8,.8),{vx:r.vx*.4,vy:Z(1.5,4),vz:Z(-1,1),s:Z(.04,.1),l:.7})))});for(let e of this.steam){let t=(r*.25+e.ph)%1;Math.random()<(e.big===2?.12:.16)*(t<.6?1:.2)&&Math.abs(e.x-a-5)<60&&this.fx.puff(e.x,e.y,e.z,{vy:Z(2.5,5)*e.s,vx:-i.wind*.4,s:.5*e.s,g:3*e.s,l:Z(1.6,2.8),a:.34,dr:.7})}this.fx.update(t,(e,t)=>o.gapAt(e)&&Math.abs(t)<3?-99:o.base(e)+t5(this.zone,e,t));let s=this.sunBase,c=Math.round((a+6)*4)/4;this.sun.target.position.set(c,e.gy,-4),this.sun.position.set(c+s.x*55,e.gy+s.y*55,-4+s.z*55),this.sun.target.updateMatrixWorld();let l=this.lamps.filter(e=>Math.abs(e.x-a-5)<30).sort((e,t)=>Math.abs(e.x-a-5)+Math.abs(e.z)*.6-Math.abs(t.x-a-5)-Math.abs(t.z)*.6),u=this.post.volM.uniforms;for(let e=0;e<6;e++){let t=this.pl[e],n=l[e],i=e<this.q.lights-1&&n&&e<4;if(e<4){if(i){let i=n.arc?Math.sin(r*3+n.s)>.6?1.6*Math.random():.25:n.bad&&Math.sin(r*7+n.s)+Math.sin(r*23)>.9?.15:1,o=_(30,22,Math.abs(n.x-a-5));t.position.set(n.x,n.y,n.z),t.color.copy(n.c),t.intensity=n.i*7*i*o,t.distance=20,u.lp.value[e].set(n.x,n.y,n.z,9),u.lc.value[e].copy(n.c).multiplyScalar(.5*i*o)}else t.intensity=0,u.lp.value[e].w=0}}let d=e.players.find(e=>!e.dead)||e.players[0],f=this.rovers[d.i],p=this.pl[4];p.color.set(`#ff8a3c`),p.intensity=f&&f.g.visible&&f.core?9+(f.boost||0)*20:0,p.distance=7,p.position.set(d.x-1.1,d.y+1.6,1.3),u.lp.value[4].set(d.x-1.1,d.y+1.4,0,3.5),u.lc.value[4].set(`#ff7a30`).multiplyScalar(p.intensity*.05);let h=this.pl[5];this.fli=(this.fli||0)*Math.exp(-9*t);for(let e of this.fx.P)e.fl&&e.s>2&&e.t<.05&&(this.fli=Math.min(160,26*e.s),h.position.set(e.x,e.y,1.6),h.color.setRGB(...e.c.map(e=>Math.min(1,e))));h.intensity=this.fli,h.distance=24,this.head.position.set(d.x+1.5,d.y+1.1,.3),this.head.target.position.set(d.x+12,d.y-.6,0),this.head.target.updateMatrixWorld(),this.head.intensity=f?.g.visible?[70,25,0,60,45][this.zone]:0,i.storm&&Math.random()<t*.35&&(this.skyK=.8),this.skyK=(this.skyK||0)*Math.exp(-5*t),this.sky.u.flash.value=this.skyK*(this.opts.flash?.5:.12),this.sun.intensity=i.sunI*(1+this.skyK*.8);let g=e.wind?e.wind():0,v=this.fx.wm.uniforms;this.wx=(this.wx??-i.wind)+(-i.wind*(1-Math.abs(g))+g*16-(this.wx??-i.wind))*Math.min(1,t*2),v.off.value.x+=this.wx*t,v.off.value.y-=(1.1+i.wind*.12)*t,v.vel.value.set(this.wx-e.vs,-1.2),u.wind.value=this.wx*.4,u.gy.value=e.gy,this.shake=Math.max(0,this.shake-t*1.9);let y=this.shake*this.shake*this.opts.shake*.42,b=this.cam.aspect;if(n)n(this.cam,e,t);else{{let n=e.boss,r=!n||n.dead>2?1:n.type===`hook`?1.28:n.mini?1.04:[`gantry`,`shear`,`rookery`].includes(n.type)&&n.phase<2?1.26:n.type===`warden`?1.24:1.14;this.zoom+=(r-this.zoom)*Math.min(1,t*1.4)}let n=24/(2*Math.tan(17.5*Math.PI/180)*b),i=Math.max(21.6,n)*this.zoom,o=a+5,s=e.gy+3.75+Math.max(0,i-21.6)*.19,c=m((d.y-e.gy-5)*.22,0,1.2);this.cy=this.cy===void 0?s:this.cy+(s+c-this.cy)*Math.min(1,t*5),this.cam.fov=35,this.cam.position.set(o-.6+Math.sin(r*57)*y,this.cy+2.5+Math.sin(r*71+1)*y,i),this.cam.lookAt(o+Math.sin(r*57)*y*.5,this.cy+.02,0)}v.cam.value.copy(this.cam.position),this.fx.smokeM.uniforms.sunV.value.copy(this.sunBase).transformDirection(this.cam.matrixWorldInverse);let x=this.post.finM.uniforms;if(x.pulse.value.w*=Math.exp(-6*t),this.wave){let e=this.wave;e.t+=t;let n=new U(e.x,e.y,0).project(this.cam);x.wave.value.set(n.x*.5+.5,n.y*.5+.5,e.t*1.5,Math.max(0,1-e.t*1.6)),e.t>.65&&(this.wave=null,x.wave.value.w=0)}this.fx.draw(t=>this.shotsDraw(e,t)),x.ca.value=.005+this.shake*.03}draw(){this.r.info.reset(),this.cam.updateMatrixWorld(),this.post.render(this.scene,this.cam,this.over,this.sun,this.t,this.frame)}},d9={nell:{name:`Nell`,role:`Driver, Rover Six`,want:`Get Gran warm.`},dov:{name:`Dov`,role:`Gunner`,want:`See his name on something.`},oona:{name:`Oona`,role:`Engineer`,want:`Keep the core lit.`},moss:{name:`Moss`,role:`Dispatch`,want:`Bring every rover home.`},cass:{name:`Cass`,role:`Rover Nine`,want:`Get there first.`},gran:{name:`Gran`,role:`Farhold`,want:`Finish the blanket.`},burl:{name:`Burl`,role:`Yard boss`,want:`Nobody leaves his yard.`},madge:{name:`Madge`,role:`Driller`,want:`Dig until it stops being fun.`},lune:{name:`Lune`,role:`Bridge keeper`,want:`Keep weight off the ice.`},quill:{name:`Marshal Quill`,role:`Drone command`,want:`Follow orders to the letter.`},osk:{name:`Warden Osk`,role:`Polar Dome`,want:`Never lose another rover.`}},$=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n],e[n+1]]);return t},f9={"A.0":$(`moss`,`Rover Six, road is yours.`,`nell`,`Rolling.`),"B.0":$(`dov`,`Low bars. Everybody duck!`),"C.0":$(`moss`,`Those lifts still work. Mostly.`),"D.0":$(`oona`,`Hot pipes. Mind my paint.`),"E.0":$(`moss`,`Yard ahead. Burl is on shift.`),"F.0":$(`moss`,`Craters now. Lots of them.`),"G.0":$(`oona`,`Steam vents. Drive onto one!`,`nell`,`Onto one?`),"H.0":$(`dov`,`Umbrellas? Gold shots go through.`),"I.0":$(`moss`,`Snowballs. Big ones. Jump.`),"J.0":$(`oona`,`The ground is humming.`),"K.0":$(`moss`,`Bridge ahead. Go gently. Actually, go fast.`),"L.0":$(`dov`,`Icicles! Shoot them first!`),"M.0":$(`nell`,`The road is swinging.`),"N.0":$(`oona`,`Cracks are following us, Nell.`),"O.0":$(`moss`,`Last span. Do not stop.`),"P.0":$(`moss`,`Red line means duck or jump.`),"Q.0":$(`oona`,`Shoot the green crystals!`),"R.0":$(`dov`,`Above us. And in front. Great.`),"S.0":$(`nell`,`Moss? Moss, come in.`,`dov`,`Nothing. Just static.`),"T.0":$(`dov`,`That is a lot of eggs.`),"U.0":$(`nell`,`Follow the lamps.`),"V.0":$(`oona`,`Wind is shoving us back. Push!`),"W.0":$(`dov`,`Tracks. Somebody was here before us.`),"X.0":$(`nell`,`Everything at once, then.`),"Y.0":$(`oona`,`Inner ring. The core is singing.`),"Z.0":$(`nell`,`Hold on, Gran.`),"xA.0":$(`moss`,`Night run, Six. No lights, no mercy.`),"xF.0":$(`dov`,`I miss the lamps already.`),"xK.0":$(`oona`,`Thinner ice. Same us.`),"xP.0":$(`moss`,`They remember you up there.`),"xU.0":$(`nell`,`One more time. For the blankets.`),"rest.0":$(`oona`,`Core is steady. So am I.`),"rest.1":$(`oona`,`I gave the core our cabin heat.`,`dov`,`That explains my feet.`),"rest.2":$(`oona`,`Our heat makes the cracks, Nell.`,`nell`,`Then we never stop.`),"rest.3":$(`dov`,`It is quiet. I hate it.`,`nell`,`So talk to me.`),"rest.4":$(`nell`,`Hear that? Somebody is knitting.`),"warn.nine":$(`cass`,`Move over, bunny. My delivery.`),"boss.nine":$(`cass`,`Eat snow!`),"down.nine":$(`cass`,`Fine! You take the bumpy road.`),"warn.gantry":$(`moss`,`Nell, the crane is walking.`),"boss.gantry":$(`burl`,`Nobody leaves my yard!`),"phase.gantry":$(`burl`,`I just painted that!`),"down.gantry":$(`burl`,`My yard! My beautiful yard!`),"warn.crab":$(`dov`,`Is that a crab?`),"boss.crab":$(`madge`,`Say hello to my crab!`),"down.crab":$(`madge`,`Aw. He was nearly friendly.`),"warn.auger":$(`oona`,`Something is under us.`),"boss.auger":$(`madge`,`Mind your feet! Drilling!`),"phase.auger":$(`madge`,`Ha! She likes you!`),"down.auger":$(`madge`,`Worth it. Best hole ever.`),"warn.hook":$(`nell`,`Do not jump. Trust me.`),"boss.hook":$(`lune`,`Turn around. Please.`),"down.hook":$(`lune`,`You are very stubborn toys.`),"warn.shear":$(`moss`,`I hear a saw.`),"boss.shear":$(`lune`,`I will cut the road first.`),"phase.shear":$(`lune`,`You will sink us all!`),"down.shear":$(`lune`,`Then go. Go quickly.`),"warn.twins":$(`dov`,`Two of them. Very rude.`),"boss.twins":$(`quill`,`Regulation crossfire. Begin.`),"down.twins":$(`quill`,`That is not in the manual.`),"warn.rookery":$(`oona`,`It has a shield. Find a crystal!`),"boss.rookery":$(`quill`,`You are out of bounds, rover.`),"phase.rookery":$(`quill`,`This is highly irregular!`),"down.rookery":$(`quill`,`I shall write a stern report.`),"warn.four":$(`nell`,`Rover Four? They vanished years ago.`),"boss.four":$(`osk`,`Old wheels still turn, little ones.`),"down.four":$(`dov`,`Nobody inside. Just a kettle, warm.`),"warn.warden":$(`nell`,`That is not a lighthouse.`),"boss.warden":$(`osk`,`No more rovers. No more losses.`),"phase.warden":$(`osk`,`Heat breaks ice! Ice breaks hearts!`),"down.warden":$(`osk`,`You are still standing. How?`),choice:$(`oona`,`Old vent, right here. Drop it?`,`nell`,`Or we drive it home.`)},p9={z0:{at:`base`,shots:[[`wide`,$(`moss`,`Farhold lost its heat last night.`)],[`nell`,$(`nell`,`My gran lives in Farhold.`)],[`oona`,$(`oona`,`One reactor core. One rover. Lots of ice.`)],[`trio`,$(`dov`,`Do I get my name on the side?`,`nell`,`Get in, Dov.`)]]},z1:{at:`road`,shots:[[`wide`,$(`moss`,`You broke a crane, Six.`)],[`nell`,$(`nell`,`It started it.`)],[`cass`,$(`cass`,`I know a shorter road. You will not.`)]]},z2:{at:`road`,shots:[[`oona`,$(`oona`,`I turned off our heater to feed the core.`)],[`trio`,$(`dov`,`I cannot feel my beak.`,`nell`,`Share my scarf.`)],[`wide`,$(`moss`,`Bridge next. It is older than I am.`)]]},z3:{at:`road`,shots:[[`oona`,$(`oona`,`The core is melting the road behind us.`)],[`nell`,$(`nell`,`Then the road only works once.`)],[`wide`,$(`moss`,`Storm on the ridge. I may lose you.`,`nell`,`You never lose anybody.`)]]},z4:{at:`road`,shots:[[`wide`,$(`cass`,`Six, go! I will keep them busy.`)],[`nell`,$(`nell`,`Cass! Cass, answer me.`)],[`trio`,$(`dov`,`She called us Six. Not bunny.`,`oona`,`Then we get there. For both of them.`)]]},give:{at:`end`,shots:[[`osk`,$(`osk`,`I lost Rover Four out there. I locked the door.`)],[`oona`,$(`oona`,`Core is in the vent. Feel that?`)],[`wide`,$(`moss`,`Six! Farhold is lighting up! All of it!`)],[`cass`,$(`cass`,`Took you long enough, bunny.`)],[`gran`,$(`gran`,`You are late, and your ears are cold.`,`nell`,`Hi, Gran.`)]]},drive:{at:`end`,shots:[[`osk`,$(`osk`,`The last mile will not hold you.`)],[`nell`,$(`nell`,`It only has to hold once.`)],[`wide`,$(`moss`,`Six! I can see your light from here!`)],[`cass`,$(`cass`,`I drove behind you the whole way.`)],[`gran`,$(`gran`,`I knitted three scarves. Sit down.`,`nell`,`Make it four, Gran.`)]]}},m9=e=>Object.values(e.stars).reduce((e,t)=>e+(t&1)+(t>>1&1)+(t>>2&1),0),h9=m9,g9=[[`yard`,`Out of the yard`,`Break the Gantry`,e=>e.bosses.includes(`gantry`)],[`hole`,`Best hole ever`,`Break the Auger`,e=>e.bosses.includes(`auger`)],[`cut`,`Clean cut`,`Break the Shear`,e=>e.bosses.includes(`shear`)],[`nest`,`Empty nest`,`Break the Rookery`,e=>e.bosses.includes(`rookery`)],[`home`,`Warm ears`,`Finish the haul`,e=>e.done>0],[`black`,`Black ice`,`Finish the harder run`,e=>e.doneX>0],[`one`,`One credit`,`Finish without a continue`,e=>!!e.oneCredit],[`hard`,`Cold blood`,`Finish on hard`,e=>!!e.hardDone],[`brutal`,`Not a toy`,`Finish on brutal`,e=>!!e.brutalDone],[`ch25`,`Rhythm`,`Chain 25`,e=>e.tally.chain>=25],[`ch60`,`Percussion`,`Chain 60`,e=>e.tally.chain>=60],[`ch120`,`Orchestra`,`Chain 120`,e=>e.tally.chain>=120],[`gold`,`Air mail`,`200 mid-air hits`,e=>e.tally.gold>=200],[`gold2`,`Air force`,`2,000 mid-air hits`,e=>e.tally.gold>=2e3],[`crat`,`Hopper`,`Clear 250 holes`,e=>e.tally.craters>=250],[`crat2`,`Pothole inspector`,`Clear 2,500 holes`,e=>e.tally.craters>=2500],[`kills`,`Snow removal`,`1,000 machines`,e=>e.tally.kills>=1e3],[`kills2`,`Spring cleaning`,`10,000 machines`,e=>e.tally.kills>=1e4],[`mit5`,`Cold hands`,`Find 5 mittens`,e=>e.mittens.length>=5],[`mit26`,`Pairs well`,`Find 26 mittens`,e=>e.mittens.length>=26],[`mit52`,`Lost and found`,`Find all 52 mittens`,e=>e.mittens.length>=52],[`sec`,`Odd one out`,`Break a glowing boulder`,e=>e.secrets.length>0],[`sec5`,`Geologist`,`Break one in every place`,e=>new Set(e.secrets).size>=5],[`st26`,`Thawed`,`26 stars`,e=>m9(e)>=26],[`st78`,`Meltwater`,`78 stars`,e=>m9(e)>=78],[`st156`,`Summer`,`All 156 stars`,e=>m9(e)>=156],[`end20`,`Long road`,`Stage 20 in Endless`,e=>(e.best.endless||0)>=20],[`end50`,`No such thing as home`,`Stage 50 in Endless`,e=>(e.best.endless||0)>=50],[`rush`,`Machine breaker`,`Finish Boss Rush`,e=>!!e.rushDone],[`fast`,`Express`,`Finish in under 20 minutes`,e=>(e.best.time||1e9)<1200]],_9={black:e=>e.done>0,rush:e=>e.bosses.length>=1,endless:e=>e.far>=5,nine:e=>e.done>0,four:e=>e.mittens.length>=13,wide:e=>e.far>=5,lance:e=>e.far>=10,seek:e=>e.far>=15},eS={p1:{left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],duck:[`KeyS`,`ArrowDown`],jump:[`Space`,`KeyW`],fire:[`KeyJ`,`KeyX`],pause:[`Escape`,`KeyP`]},p2:{left:[`ArrowLeft`],right:[`ArrowRight`],duck:[`ArrowDown`],jump:[`ArrowUp`],fire:[`Slash`,`ControlRight`,`Numpad0`]}},tS={jump:0,fire:2},nS={left:`Slower`,right:`Faster`,duck:`Duck, drop fast`,jump:`Jump`,fire:`Fire`,pause:`Pause`},rS=e=>({Space:`Space`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,Escape:`Esc`,ControlRight:`Right Ctrl`,Slash:`/`,ShiftLeft:`Left Shift`,ShiftRight:`Right Shift`,Enter:`Enter`})[e]||e.replace(/^Key|^Digit/,``).replace(`Numpad`,`Num `),iS=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`LS`,`RS`,`↑`,`↓`,`←`,`→`],aS=e=>iS[e]||`Button `+e,oS=class{constructor(e){this.down=new Set,this.device=matchMedia(`(pointer:coarse)`).matches?`touch`:`keys`,this.keys=structuredClone(eS),this.pad={...tS},this.touch={mv:0,duck:!1,jump:!1,fire:!1},this.nav=[],this.onDevice=null,this.onPause=null,this.capture=null,this.two=!1,this.pads=[],this.rep={},this.any=!1,addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault();let t=this.capture;this.capture=null,t(e.code,null);return}[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`,`Slash`].includes(e.code)&&e.preventDefault(),this.set(`keys`),this.any=!0,e.repeat||this.down.add(e.code);let t={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`}[e.code];t&&(!e.repeat||[`up`,`down`,`left`,`right`].includes(t))&&this.nav.push(t),!e.repeat&&this.keys.p1.pause.includes(e.code)&&this.onPause?.()}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>{this.down.clear(),this.touch={mv:0,duck:!1,jump:!1,fire:!1},this.onBlur?.()}),addEventListener(`pointerdown`,e=>{this.any=!0,e.pointerType===`touch`?this.set(`touch`):this.device===`touch`&&this.set(`keys`)},!0)}set(e){this.device!==e&&(this.device=e,document.body.dataset.device=e,this.onDevice?.(e))}buildTouch(e){let t=e.querySelector(`.t-stick`),n=t.firstElementChild;this.touch;let r=e.querySelector(`.t-left`),i=null,a=0,o=0,s=e=>{let t=e.clientX-a,r=e.clientY-o,i=Math.max(-1,Math.min(1,t/52)),s=Math.max(-1,Math.min(1,r/52));this.touch.mv=Math.abs(i)<.22?0:i,this.touch.duck=s>.55&&s>Math.abs(i)*.8,n.style.transform=`translate(${i*30}px,${s*30}px)`};r.addEventListener(`pointerdown`,e=>{i=e.pointerId;try{r.setPointerCapture(i)}catch{}a=e.clientX,o=e.clientY,t.style.left=a+`px`,t.style.top=o+`px`,t.classList.add(`on`),s(e),e.preventDefault()}),r.addEventListener(`pointermove`,e=>{e.pointerId===i&&s(e)});let c=e=>{e.pointerId===i&&(i=null,this.touch.mv=0,this.touch.duck=!1,n.style.transform=``,t.classList.remove(`on`))};r.addEventListener(`pointerup`,c),r.addEventListener(`pointercancel`,c);for(let t of[`jump`,`fire`]){let n=e.querySelector(`.t-`+t),r=e=>{this.touch[t]=!0,n.classList.add(`on`);try{n.setPointerCapture(e.pointerId)}catch{}e.preventDefault()},i=()=>{this.touch[t]=!1,n.classList.remove(`on`)};n.addEventListener(`pointerdown`,r),n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i)}e.querySelector(`.t-pause`).addEventListener(`click`,()=>this.onPause?.()),e.addEventListener(`contextmenu`,e=>e.preventDefault())}poll(){this.pads=[...navigator.getGamepads?.()||[]].filter(e=>e&&e.connected);let e=performance.now();this.pads.forEach((t,n)=>{let r=e=>t.buttons[e]?.pressed,i=t.axes[0]||0,a=t.axes[1]||0,o={up:r(12)||a<-.55,down:r(13)||a>.55,left:r(14)||i<-.55,right:r(15)||i>.55,ok:r(0),back:r(1),pause:r(9)};if((t.buttons.some(e=>e.pressed)||Math.abs(i)>.5||Math.abs(a)>.5)&&(this.set(`pad`),this.any=!0),this.capture){let e=t.buttons.findIndex(e=>e.pressed);if(e>=0&&!this.rep.cap){this.rep.cap=1;let t=this.capture;this.capture=null,t(null,e)}e<0&&(this.rep.cap=0)}else if(this.rep.cap)t.buttons.some(e=>e.pressed)||(this.rep.cap=0);else for(let t in o){let r=n+t;if(o[t]){let n=this.rep[r];n?e>n&&![`ok`,`back`,`pause`].includes(t)&&(this.rep[r]=e+110,this.nav.push(t)):(this.rep[r]=e+380,t===`pause`?this.onPause?.():this.nav.push(t))}else this.rep[r]=0}})}padState(e){if(!e)return null;let t=t=>!!e.buttons[t]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,i=Math.abs(n)>.2?n:0;return t(14)&&(i=-1),t(15)&&(i=1),{mv:i,duck:t(13)||r>.6,jump:t(this.pad.jump),fire:t(this.pad.fire)||t(7)}}read(e){let t=(e,t)=>e[t].some(e=>this.down.has(e)),n=this.touch,r=this.two,i=r?Object.fromEntries(Object.entries(this.keys.p1).map(([e,t])=>[e,t.filter(e=>!Object.values(this.keys.p2).some(t=>t.includes(e)))])):this.keys.p1,a=(e,n,r)=>{let i={mv:+!!t(e,`right`)-!!t(e,`left`),duck:t(e,`duck`),jump:t(e,`jump`),fire:t(e,`fire`)};for(let e of[n,r])e&&(i.mv||=e.mv,i.duck||=e.duck,i.jump||=e.jump,i.fire||=e.fire);return i};if(r){let t=this.pads.length>1?this.pads[0]:null,r=this.pads.length>1?this.pads[1]:this.pads[0];e[0]=a(i,this.padState(t),n),e[1]=a(this.keys.p2,this.padState(r),null)}else e[0]=a(i,this.padState(this.pads[0]),n),e.length=1;return e}rumble(e,t,n){let r=this.pads[0];this.device===`pad`&&r?.vibrationActuator?r.vibrationActuator.playEffect?.(`dual-rumble`,{duration:n,strongMagnitude:e,weakMagnitude:t}).catch?.(()=>{}):this.device===`touch`&&navigator.vibrate&&navigator.vibrate(Math.min(60,n/3))}prompt(e){return this.device===`pad`?aS(this.pad[e]??0):this.device===`touch`?{jump:`JUMP`,fire:`FIRE`}[e]:rS(this.keys.p1[e][0])}},sS=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),cS=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+`:`+String(e%60).padStart(2,`0`)),lS=e=>Math.round(e).toLocaleString(`en-US`),uS=`<svg viewBox="0 0 34 20"><path fill="#f0643c" d="M2 11V4h6V2h4v3l4-1 3-3h3l2 4 6 1 3 5z"/><path fill="#cfe8f2" d="M17 5c1-4 7-4 8 0z"/><g fill="#11181e" stroke="#cfe8f2" stroke-width="1.500"><circle cx="8" cy="14" r="4"/><circle cx="17" cy="14" r="4"/><circle cx="26" cy="14" r="4"/></g></svg>`,dS=[`<svg viewBox="0 0 10 10"><path fill="currentColor" d="M5 0l5 8H0z"/></svg>`,`<svg viewBox="0 0 10 10"><path fill="currentColor" d="M10 5L2 0v10z"/></svg>`,`<svg viewBox="0 0 10 10"><path fill="currentColor" d="M0 5l8-5v10z"/></svg>`],fS=class{constructor(e){this.a=e,this.el=document.getElementById(`ui`),this.stack=[],this.mem={},this.q=[],document.body.dataset.device=e.input.device,e.input.onDevice=()=>{this.prompts()},this.fadeEl=document.createElement(`div`),this.fadeEl.className=`fade`,document.body.append(this.fadeEl),this.el.addEventListener(`click`,t=>{let n=t.target.closest(`[data-do]`);n&&!n.disabled&&(e.wake(),this.focus(n,!0),this.act(n.dataset.do,n.dataset.v,n))}),this.el.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`)return;let t=e.target.closest(`.stop[data-do],.row[data-do]`);t&&t!==this.foc&&!t.disabled&&this.focus(t,!0)})}async fade(e,t=350){this.fadeEl.classList.toggle(`on`,e),await new Promise(e=>setTimeout(e,t))}show(e,t,n={}){this.name&&this.foc&&(this.mem[this.name]=this.foc.dataset.do+`|`+(this.foc.dataset.v??``)),this.name=e,this.back=n.back,this.el.innerHTML=t,this.el.className=n.cls||``,this.hudOn=!1;let r=this.list(),i=n.focus||this.mem[e],a=i&&r.find(e=>e.dataset.do+`|`+(e.dataset.v??``)===i)||r.find(e=>e.hasAttribute(`data-first`))||r[0];this.foc=null,a&&this.focus(a,!0)}list(){return[...this.el.querySelectorAll(`[data-do]`)].filter(e=>!e.disabled&&e.offsetParent!==null)}focus(e,t){this.foc?.classList.remove(`foc`),this.foc=e,e.classList.add(`foc`),t||(this.a.sound.ui(`move`),e.scrollIntoView({block:`nearest`,inline:`nearest`}))}nav(e){if(this.onNav?.(e))return;if(e===`back`){this.back&&(this.a.sound.ui(`back`),this.back());return}if(e===`ok`){this.foc&&this.act(this.foc.dataset.do,this.foc.dataset.v,this.foc);return}let t=this.foc;if(!t)return;if((e===`left`||e===`right`)&&t.dataset.step){this.act(t.dataset.do,t.dataset.v,t,e===`left`?-1:1);return}let n=t.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height/2,a=null,o=1e9;for(let s of this.list()){if(s===t)continue;let c=s.getBoundingClientRect(),l=c.left+c.width/2-r,u=c.top+c.height/2-i,d=e===`up`||e===`down`?Math.max(0,Math.max(c.left-n.right,n.left-c.right)):Math.max(0,Math.max(c.top-n.bottom,n.top-c.bottom)),f=e===`up`?-u:e===`down`?u:e===`left`?-l:l,p=Math.abs(e===`up`||e===`down`?l:u);if(f<6||(e===`left`||e===`right`)&&d>0)continue;let m=f+d*3+p*.25;m<o&&(o=m,a=s)}a&&this.focus(a)}act(e,t,n,r=0){let i=this.on?.[e]||this.a.act[e];i&&(!r&&!n.dataset.quiet&&this.a.sound.ui(n.dataset.snd||`ok`),i.call(this.a,t,n,r))}btn(e,t,n={}){return`<button class="stop btn ${n.c||``}" data-do="${e}" ${n.v===void 0?``:`data-v="${n.v}"`} ${n.first?`data-first`:``} ${n.off?`disabled`:``} ${n.on===void 0?``:`aria-pressed="${!!n.on}"`}>${t}</button>`}title(){let e=this.a.slot.run;this.on=null,this.show(`title`,`<div class="title"><div><h1 class="logo"><span>Aurora</span><span>Hauler</span></h1><p class="tag">Jump the holes. Shoot what is ahead and above. Get Gran warm.</p></div><div><div class="route plate">${this.btn(`go`,e?`Continue at `+o[e.seg]:`Start`,{c:`big`,first:1})}${this.btn(`loadout`,`Loadout`)}${this.btn(`log`,`Route log`)}${this.btn(`scores`,`High scores`)}${this.btn(`settings`,`Settings`)}${this.btn(`credits`,`Credits`)}${window.desk?this.btn(`quit`,`Quit`):``}</div><div class="foot"><span>Produced by Jack Orville Rose Jr</span><span class="p1"></span></div></div></div>`),this.prompts()}prompts(){let e=this.el.querySelector(`.p1`),t=this.a.input.device;e&&(e.textContent=t===`touch`?`Tap Start`:t===`pad`?`Press A to start`:`Press Enter to start`);for(let e of this.el.querySelectorAll(`[data-key]`))e.textContent=this.a.input.prompt(e.dataset.key)}loadout(){let e=this.a,t=e.slot,n=e.pick,r={haul:[`The Haul`,`26 checkpoints, from the yard to the dome.`],black:[`Black Ice`,_9.black(t)?`The harder run. New waves in the dark.`:`Finish the haul to open this.`],endless:[`Endless`,_9.endless(t)?`The road never stops. How far can you go?`:`Reach checkpoint F to open this.`],rush:[`Boss Rush`,_9.rush(t)?`All ten machines, one after another.`:`Break one great machine to open this.`]},a={haul:!0,black:_9.black(t),endless:_9.endless(t),rush:_9.rush(t)},s=(e,t,n,r,i)=>`<button class="stop row" data-do="${e}" data-step="1" data-quiet="1" ${i?`data-off="1"`:``}><span><b>${t}</b><small>${n}</small></span><span class="v"><i>‹</i>${r}<i>›</i></span></button>`,c=n.mode===`black`?t.farX:t.far,l=ph[n.rover],u=n.rover===`six`||_9[n.rover](t),d=n.tool===`twin`||_9[n.tool](t),f=t.mittens.length>=i[n.paint][2],p=n.mode===`haul`||n.mode===`black`;this.on=null,this.show(`loadout`,`<div class="wrap left clear"><div class="box plate" style="width:min(100%,37em)"><header><h2>Loadout</h2><span>${t.mittens.length} mittens</span></header><div class="in rows">
      ${s(`pmode`,r[n.mode][0],r[n.mode][1],a[n.mode]?``:`Locked`)}${s(`pdiff`,as[n.diff].name,as[n.diff].line,``)}${s(`pplay`,n.players===2?`Two players`:`One player`,n.players===2?`Second player: arrows and /, or a controller.`:`A friend can join on the same screen.`,``)}
      ${s(`prover`,l.name,u?l.line:l.need+` to open this.`,u?``:`Locked`)}${s(`ptool`,uf[n.tool].name,d?uf[n.tool].line:{wide:`Reach checkpoint F.`,lance:`Reach checkpoint K.`,seek:`Reach checkpoint P.`}[n.tool],d?``:`Locked`)}${s(`ppaint`,i[n.paint][0],f?`Paint`:`Find ${i[n.paint][2]} mittens.`,`<span class="sw" style="background:${i[n.paint][1]}"></span>`)}
      ${p?`<div><small style="opacity:.85">Start from</small><div class="az" style="margin-top:.3em">${[...o].map((e,t)=>`<button class="stop" data-do="pseg" data-v="${t}" ${t>c?`disabled`:``} aria-pressed="${t===n.seg}">${e}</button>`).join(``)}</div></div>`:``}</div><footer>${this.btn(`launch`,`Go`,{first:1,c:`big`,off:!(a[n.mode]&&u&&d&&f)})}${this.btn(`home`,`Back`)}</footer></div></div>`,{back:()=>e.act.home.call(e),focus:this.keep}),this.keep=null}log(e=`route`){let t=this.a,n=t.slot,r=(e,t,r)=>`<div class="az">${[...o].map((i,a)=>{let o=n.stars[(t?`x`:``)+a]||0;return`<span class="stop" style="background:${a<r||o?`#7a4636`:``}" title="${sS(e[a].name)}"><span>${i}<em>${[1,2,4].map(e=>`<u class="${o&e?`on`:``}"></u>`).join(``)}</em></span></span>`}).join(``)}</div>`,i={route:`<p>Three stars at each checkpoint: reach it, reach it without a hit, and reach it with a chain of 20.</p><h3 style="margin:.8em 0 .4em">The Haul</h3>${r(d,0,n.far)}<h3 style="margin:1em 0 .4em">Black Ice</h3>${n.done?r(f,1,n.farX):`<p>Finish the haul to open the harder run.</p>`}<div class="cards" style="margin-top:1.1em"><div class="stat"><b class="num">${h9(n)} / 156</b>Stars</div><div class="stat"><b class="num">${n.mittens.length} / 52</b>Lost mittens</div><div class="stat"><b class="num">${new Set(n.secrets).size} / 5</b>Glowing boulders</div></div>`,goals:`<div class="two">${[g9.slice(0,15),g9.slice(15)].map(e=>`<div>${e.map(([e,t,r])=>`<div class="goal ${n.goals[e]?`on`:``}"><i></i><span><b>${t}</b><small>${r}</small></span></div>`).join(``)}</div>`).join(``)}</div>`,crew:`<div class="two">${Object.entries(d9).map(([e,t])=>`<div style="display:flex;gap:.8em;align-items:center"><img src="./ui/${e}.webp" alt="" style="width:5em;height:5em;border-radius:.4em"><span><b class="ch" style="font-size:1.15em">${t.name}</b><br>${t.role}<br><span style="opacity:.85">${t.want}</span></span></div>`).join(``)}</div>`};this.on={tab:e=>this.log(e)},this.show(`log`,`<div class="wrap"><div class="box plate"><header><h2>Route log</h2><div class="tabs">${[[`route`,`Route`],[`goals`,`Goals`],[`crew`,`Everyone`]].map(([t,n])=>this.btn(`tab`,n,{v:t,on:e===t})).join(``)}</div></header><div class="in">${i[e]}</div><footer>${this.btn(`home`,`Back`)}</footer></div></div>`,{back:()=>t.act.home.call(t),focus:`tab|`+e})}scores(e=`haul`){let t=this.a,n=(t.scores[e]||[]).slice(0,10),r={haul:`The Haul`,black:`Black Ice`,endless:`Endless`,rush:`Boss Rush`};this.on={tab:e=>this.scores(e)},this.show(`scores`,`<div class="wrap"><div class="box plate"><header><h2>High scores</h2><div class="tabs">${Object.entries(r).map(([t,n])=>this.btn(`tab`,n,{v:t,on:e===t})).join(``)}</div></header><div class="in">${n.length?`<table class="num"><tr><th></th><th>Name</th><th class="r">Score</th><th>Reached</th><th>Level</th></tr>${n.map((e,t)=>`<tr><td>${t+1}</td><td><b>${sS(e.n)}</b>${e.c?` <span title="Finished without a continue" style="color:#ffd27a">●</span>`:``}</td><td class="r"><b>${lS(e.s)}</b></td><td>${sS(e.at)}</td><td>${sS(as[e.d]?.name||e.d)}</td></tr>`).join(``)}</table>`:`<p>No scores here yet. Go and leave one.</p>`}</div><footer>${this.btn(`home`,`Back`)}</footer></div></div>`,{back:()=>t.act.home.call(t),focus:`tab|`+e})}settings(e=`pic`,t){t&&(this.from=t);let n=this.a,r=n.set,i=()=>{n.saveSet(),this.from()},a=!!window.desk,s=(e,t,n,r)=>`<button class="stop row" data-do="sv" data-v="${e}" data-step="1" data-quiet="1"><span><b>${t}</b>${n?`<small>${n}</small>`:``}</span><span class="v"><i>‹</i>${r}<i>›</i></span></button>`,c=(e,t,n)=>`<button class="stop row" data-do="sv" data-v="${e}" data-step="1" data-quiet="1"><span><b>${t}</b>${n?`<small>${n}</small>`:``}</span><span class="v">${r[e]?`On`:`Off`}</span></button>`,l=(e,t)=>s(e,t,``,`<span class="bar"><b style="width:${Math.round(r[e]*100)}%"></b></span><span style="min-width:2em;text-align:right">${Math.round(r[e]*100)}</span>`),u={pic:s(`quality`,`Picture`,`Automatic keeps it smooth on this machine.`,{auto:`Automatic`,ultra:`4K`,high:`1440p`,mid:`1080p`,low:`Laptop`}[r.quality])+(a?s(`mode`,`Window`,``,{full:`Full screen`,borderless:`Borderless`,window:`Window`}[r.mode])+c(`uncap`,`Uncapped frame rate`,`Takes effect after a restart.`):c(`fsc`,`Full screen`))+l(`shake`,`Camera shake`)+c(`flash`,`Bright flashes`,`Off softens every flash.`)+c(`fps`,`Show frame rate`),snd:l(`music`,`Music`)+l(`fx`,`Effects`)+l(`voice`,`Voices`)+l(`menu`,`Menus`)+c(`subs`,`Subtitles`)+c(`big`,`Large subtitles`),play:s(`speed`,`Game speed`,`Slower gives more time. Scores still count.`,Math.round(r.speed*100)+`%`)+s(`hull`,`Extra hits`,`Added to every rover.`,`+`+r.hull)+c(`auto`,`Fire by itself`,`Plays with one hand: just jump.`)+c(`never`,`Never crash`,`For looking around. Scores are not kept.`)+c(`hints`,`Edge lamps and hints`)+c(`haptic`,`Vibration`),ctl:`<div class="two"><div class="rows">${[`left`,`right`,`duck`,`jump`,`fire`,`pause`].map(e=>`<button class="stop row" data-do="key" data-v="p1.${e}"><span><b>${nS[e]}</b></span><span class="v">${n.input.keys.p1[e].slice(0,2).map(e=>`<kbd>${rS(e)}</kbd>`).join(``)}</span></button>`).join(``)}</div><div class="rows">${[`jump`,`fire`].map(e=>`<button class="stop row" data-do="pad" data-v="${e}"><span><b>${nS[e]}</b><small>Controller</small></span><span class="v"><kbd>${aS(n.input.pad[e])}</kbd></span></button>`).join(``)}${[`left`,`right`,`duck`,`jump`,`fire`].map(e=>`<button class="stop row" data-do="key" data-v="p2.${e}"><span><b>${nS[e]}</b><small>Player two</small></span><span class="v">${n.input.keys.p2[e].slice(0,1).map(e=>`<kbd>${rS(e)}</kbd>`).join(``)}</span></button>`).join(``)}</div></div>${c(`side`,`Left-handed touch`,`Swaps the thumbs.`)}${this.btn(`keys0`,`Put controls back`)}`,sav:[0,1,2].map(e=>{let t=n.slots[e],i=e===r.slot;return`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.42em"><button class="stop row" data-do="slot" data-v="${e}" aria-pressed="${i}"><span><b>Slot ${e+1}${i?`, in use`:``}</b><small>${t?`Reached ${o[Math.min(25,t.far)]}, ${h9(t)} stars, ${t.mittens.length} mittens`:`Empty`}</small></span><span class="v">${t?.done?`Finished`:``}</span></button>${this.btn(`wipe`,`Erase`,{v:e,off:!t})}</div>`}).join(``)+`<p style="opacity:.85;padding:.3em">The game saves by itself at every checkpoint.</p>`};this.on={tab:e=>this.settings(e),sv:(t,r,i)=>{n.change(t,i||1),n.sound.ui(`move`),this.keep=`sv|`+t,this.settings(e)},key:t=>this.grab(t,e),pad:t=>this.grab(t,e,!0),keys0:()=>{n.input.keys=structuredClone(eS),n.input.pad={...tS},n.saveSet(),this.settings(e)},slot:t=>{n.useSlot(+t),this.settings(e)},wipe:t=>this.ask(`Erase slot ${+t+1}?`,`Everything in it is lost.`,`Erase`,()=>{n.wipe(+t),this.settings(e)},()=>this.settings(e)),back:i},this.show(`settings`,`<div class="wrap"><div class="box plate"><header><h2>Settings</h2><div class="tabs">${[[`pic`,`Picture`],[`snd`,`Sound`],[`play`,`Play`],[`ctl`,`Controls`],...n.sim&&!n.demo?[]:[[`sav`,`Saves`]]].map(([t,n])=>this.btn(`tab`,n,{v:t,on:e===t})).join(``)}</div></header><div class="in rows">${u[e]}</div><footer>${this.btn(`back`,`Done`)}</footer></div></div>`,{back:i,focus:this.keep||`tab|`+e}),this.keep=null}grab(e,t,n){let r=this.a,i=this.foc.querySelector(`.v`);i.innerHTML=`<kbd>…</kbd>`;let a=()=>{this.keep=(n?`pad|`:`key|`)+e,this.settings(t)};r.input.capture=(t,i)=>{if(n){if(i!==null&&![9,12,13,14,15].includes(i)){for(let t in r.input.pad)r.input.pad[t]===i&&(r.input.pad[t]=r.input.pad[e]);r.input.pad[e]=i}}else if(t&&t!==`Escape`){let[n,i]=e.split(`.`),a=r.input.keys[n];for(let e in a)a[e]=a[e].filter(e=>e!==t);a[i]=[t,...a[i]].slice(0,2);for(let e in a)a[e].length||(a[e]=[eS[n][e][0]])}r.saveSet(),setTimeout(a,60)}}ask(e,t,n,r,i){this.on={yes:r,no:i},this.show(`ask`,`<div class="wrap"><div class="box sm plate"><header><h2>${e}</h2></header><div class="in"><p>${t}</p></div><footer>${this.btn(`no`,`Keep it`,{first:1})}${this.btn(`yes`,n)}</footer></div></div>`,{back:i,focus:`no|`})}credits(e){this.on={back:e},this.show(`credits`,`<div class="wrap"><div class="box plate"><header><h2>Credits</h2></header><div class="in rows" style="gap:.9em"><p style="font-size:1.5em" class="ch">Produced by Jack Orville Rose Jr</p><p>Story, levels, code, machines, plush cast, music and sound effects were made for this game.</p><p>Photographed snow and rock: Poly Haven, public domain. Steel, concrete and cloth come from Ironbeam Rescue and Icebreaker Drift, by the same producer.</p><p>Voices: spoken with the Kokoro voice model by hexgrad, Apache License 2.0.</p><p>3D engine: Three.js, MIT License. Lettering: Chakra Petch by Cadson Demak and Exo 2 by Natanael Gama, SIL Open Font License.</p><p>Every license is in LICENSES.txt.</p></div><footer>${this.btn(`back`,`Back`)}</footer></div></div>`,{back:e})}hud(){this.on=null,this.foc=null,this.name=`play`,this.back=null;let e=this.a.sim,t=e.zone,n=!e.endless&&!e.rush;this.z=t;let r=n?[...o].slice(c[t],l[t]+1):[];this.el.className=`playing`+(this.a.set.side?` lefty`:``)+(this.a.set.big?` bigsub`:``),this.el.innerHTML=`<div class="hud"><div class="strip plate"><div><div class="score num">0</div><div class="sub hull"></div></div><div class="trk"><i class="go"></i>${n?r.map((e,n)=>`<span class="lt ${e===`Z`?`zed`:``}" data-i="${c[t]+n}">${e}</span>`).join(``):`<span></span>`}<i class="me">${uS}</i></div><div class="right"><div class="lamps">${dS.map(e=>`<i class="lamp">${e}</i>`).join(``)}</div><div class="sub lives"></div></div></div><div class="boss"><b></b><div class="hp"></div></div><div class="mul num"><span></span><s></s></div><div class="radio plate"><img alt=""><span><b></b><p></p></span></div><div class="fps" style="position:absolute;left:1em;bottom:1em;font:600 14px Exo"></div></div><div class="touch"><div class="t-left"></div><div class="t-stick"><i></i></div><button class="t-jump">JUMP</button><button class="t-fire">FIRE</button><button class="t-pause" aria-label="Pause"><svg width="18" height="18" viewBox="0 0 18 18"><path fill="#cfe8f2" d="M3 1h4v16H3zM11 1h4v16h-4z"/></svg></button></div>`;let i=e=>this.el.querySelector(e);this.h={score:i(`.score`),hull:i(`.hull`),lives:i(`.lives`),go:i(`.go`),me:i(`.me`),lt:[...this.el.querySelectorAll(`.lt`)],lamps:[...this.el.querySelectorAll(`.lamp`)],boss:i(`.boss`),bn:i(`.boss b`),hp:i(`.hp`),mul:i(`.mul`),mt:i(`.mul span`),mb:i(`.mul s`),radio:i(`.radio`),fps:i(`.fps`),hudEl:i(`.hud`),trk:i(`.trk`)},this.c={},this.a.input.buildTouch(i(`.touch`)),this.hudOn=!0}set(e,t,n){this.c[e]!==t&&(this.c[e]=t,n(t))}tick(e,t){if(!this.hudOn)return;let n=this.h;this.z!==e.zone&&this.hud(),this.set(`s`,e.score,e=>{n.score.textContent=lS(e)});let r=e.players;if(this.set(`h`,r.map(e=>e.hull+`:`+e.hullMax+`:`+e.shield+`:`+e.tool+e.lvl).join(),()=>{n.hull.innerHTML=r.map(e=>`<span style="display:flex;gap:.25em;margin-right:.5em">`+Array.from({length:e.hullMax},(t,n)=>`<i class="pip ${n<e.hull?``:`off`}"></i>`).join(``)+(e.shield?`<i class="pip sh"></i>`:``)+(e.lvl?`<small style="font-size:.9em;margin-left:.2em">${uf[e.tool].name} ${e.lvl}</small>`:``)+`</span>`).join(``)}),this.set(`l`,e.lives,e=>{n.lives.innerHTML=`<span style="width:1.9em">${uS}</span>${e}`}),!e.endless&&!e.rush){let r=e.zone,i=l[r]-c[r]+1,a=e.seg-c[r],o=e.state===`zone`||e.state===`choice`?i-1:a,s=Math.min(.96,e.segStat.t/(e.boss&&!e.boss.mini?70:36)),u=(o+(e.state===`play`?s:0)-1+0)/(i-1)*100,d=Math.max(-2,e.state===`zone`||e.state===`choice`?100:Math.min(98,u));this.sx=(this.sx??d)+(d-(this.sx??d))*Math.min(1,t*5),this.set(`x`,this.sx.toFixed(1),e=>{n.go.style.width=Math.max(0,e)+`%`,n.me.style.left=e+`%`});let f=e.state===`zone`||e.state===`choice`?99:e.seg;this.set(`hot`,f,()=>n.lt.forEach(e=>{let t=+e.dataset.i;e.classList.toggle(`hot`,t<f),e.classList.toggle(`next`,t===f)}))}else this.set(`lv`,e.level,t=>{n.trk.lastElementChild.style.left=Math.min(98,e.rush?t*10:t%25*4)+`%`,n.go.style.width=Math.min(98,e.rush?t*10:t%25*4)+`%`,n.trk.children[1].innerHTML=`<span class="lt hot" style="width:auto;padding:0 .5em">${e.rush?`Machine `+Math.min(10,t):`Stage `+t}</span>`});let i=0,a=0,o=0;for(let t of e.foes)t.k>0&&t.kind!==`pod`&&(t.back?o=1:t.wx!==void 0||t.ry<3.4?t.x>e.cam+6&&(a=1):t.k<3&&(i=1));for(let t of e.marks)t.k===`drop`?i=1:a=1;e.beams.length&&(a=1),e.boss?.type===`shear`&&e.boss.bl?.[0]?.chase&&(o=1),this.set(`lp`,i+``+a+o,()=>n.lamps.forEach((e,t)=>e.classList.toggle(`on`,!![i,a,o][t])));let s=e.mult();this.set(`m`,e.chain>2?`×${s} · ${e.chain}`:``,e=>{n.mul.classList.toggle(`on`,!!e),e&&(n.mt.textContent=e)}),e.chain>1&&(n.mb.style.transform=`scaleX(${Math.max(0,e.chainT/2)})`);let u=e.boss;this.set(`b`,u&&!u.dead?u.id+`:`+u.phase:``,e=>{n.boss.classList.toggle(`on`,!!e),e&&(n.bn.textContent=u.name,n.hp.innerHTML=Array.from({length:u.phases},()=>`<i><b></b></i>`).join(``))}),u&&!u.dead&&this.set(`bh`,Math.round(u.hp),()=>{[...n.hp.children].forEach((e,t)=>{let n=u.phases-1-t;e.firstChild.style.transform=`scaleX(${n>u.phase?1:n<u.phase?0:Math.max(0,u.hp/u.max[u.phase])})`})}),this.rt>0&&(this.rt-=t)<=0&&this.next()}radio(e,t){this.q=t.map(([t,n],r)=>({w:t,t:n,k:e+`.`+r})),this.rt>.4&&this.pri||this.next()}next(){let e=this.h?.radio,t=this.q.shift();if(!e)return;if(!t){e.classList.remove(`on`),this.rt=0,this.a.view.talk=null;return}let n=this.a.sound.say(t.k)||0;this.rt=Math.max(n+.25,1.5),this.a.view.talk=t.w,this.a.set.subs&&(e.classList.add(`on`),e.querySelector(`img`).src=`./ui/${t.w}.webp`,e.querySelector(`b`).textContent=d9[t.w].name,e.querySelector(`p`).textContent=t.t)}note(e,t=``){if(!this.hudOn)return;this.h.hudEl.querySelector(`.note`)?.remove();let n=document.createElement(`div`);n.className=`note plate`,n.innerHTML=`<b>${e}</b>${t?` `+t:``}`,this.h.hudEl.append(n),n.addEventListener(`animationend`,()=>n.remove())}big(e,t=``,n=``){if(!this.hudOn)return;this.h.hudEl.querySelectorAll(`.shout`).forEach(e=>e.remove());let r=document.createElement(`div`);r.className=`shout in `+n,r.innerHTML=`<b>${e}</b><span>${t}</span>`,this.h.hudEl.append(r),r.addEventListener(`animationend`,()=>r.remove())}alarm(){let e=document.createElement(`div`);e.className=`alarm on`,this.h?.hudEl.append(e),e.addEventListener(`animationend`,()=>e.remove())}pts(e,t,n){if(!this.hudOn||this.h.hudEl.childElementCount>26)return;let r=document.createElement(`div`);r.className=`pts num`,r.style.left=e+`px`,r.style.top=t+`px`,r.textContent=n,this.h.hudEl.append(r),r.addEventListener(`animationend`,()=>r.remove())}keys(e){if(this.el.querySelector(`.keys`)?.remove(),!e||!this.hudOn)return;let t=document.createElement(`div`);t.className=`keys plate`,t.innerHTML=e.map(([e,t])=>`<span><kbd data-key="${e}">${sS(this.a.input.prompt(e))}</kbd>${t}</span>`).join(``),this.h.hudEl.append(t)}pause(){let e=this.a;this.on=null,this.show(`pause`,`<div class="wrap"><div class="box sm plate"><header><h2>Paused</h2><span>${e.sim.endless?`Stage `+e.sim.level:e.sim.rush?`Boss Rush`:`Checkpoint `+o[e.sim.seg]+`, `+a[e.sim.zone]}</span></header><div class="in col">${this.btn(`resume`,`Keep driving`,{first:1})}${this.btn(`retry`,`Restart from checkpoint`)}${this.btn(`settings`,`Settings`)}${this.btn(`leave`,`Save and leave`)}</div></div></div>`,{back:()=>e.act.resume.call(e),focus:`resume|`})}card(e){return`<div class="cards">${e.map(([e,t])=>`<div class="stat"><b class="num">${t}</b>${e}</div>`).join(``)}</div>`}zone(e){this.on=null,this.show(`zone`,`<div class="wrap clear"><div class="box sm plate" style="width:min(100%,40em)"><header><h2>${a[e.z]} cleared</h2></header><div class="in">${this.card([[`Time`,cS(e.t)],[`Target`,cS(e.par)],[`Bonus`,lS(e.bonus)]])}</div><footer>${this.btn(`onward`,`Onward`,{first:1})}</footer></div></div>`,{focus:`onward|`})}broke(e){this.a,this.on=null,this.show(`broke`,`<div class="wrap"><div class="box sm plate"><header><h2>Out of rovers</h2></header><div class="in"><p>${e.conts>0?`${e.conts} ${e.conts===1?`continue`:`continues`} left. The score starts again from zero.`:`No continues left. Your checkpoint is saved.`}</p></div><footer>${e.conts>0?this.btn(`cont`,`Continue`,{first:1}):``}${this.btn(`finish`,`End the run`,{first:e.conts<=0})}</footer></div></div>`,{focus:e.conts>0?`cont|`:`finish|`})}results(e){let t=this.a,n=e.S,r=(t.set.name||`NEL`).split(``),i=0,a=n.tally.shots?Math.round(n.tally.hits/n.tally.shots*100):0,s=()=>{this.on={nup:e=>{c(+e,1)},done:()=>{t.set.name=r.join(``),t.saveSet(),e.done(r.join(``))}},this.show(`results`,`<div class="wrap"><div class="box plate" style="width:min(100%,46em)"><header><h2>${e.title}</h2><span>${as[n.o.diff].name}</span></header><div class="in rows" style="gap:1em"><div class="stat"><b class="num" style="font-size:2.8em">${lS(n.score)}</b>${e.note||`Score`}</div>${this.card([[`Best chain`,n.best],[`Machines`,lS(n.kills)],[`Holes cleared`,lS(n.tally.craters)],[`Time`,cS(n.time)],[`Crashes`,n.deaths],[`On target`,a+`%`]])}${e.rank?`<div><p style="margin-bottom:.5em">New high score. Pick three letters with up and down.</p><div class="name">${r.map((e,t)=>`<button class="stop" data-do="nup" data-v="${t}" data-quiet="1">${e}</button>`).join(``)}</div></div>`:``}</div><footer>${this.btn(`done`,`Done`,{first:1})}</footer></div></div>`,{focus:e.rank?`nup|`+i:`done|`})},c=(e,n)=>{i=e,r[e]=o[(o.indexOf(r[e])+n+26)%26],t.sound.ui(`move`),s()};this.onNav=e=>{if(this.name!==`results`)return this.onNav=null,!1;let t=this.foc?.dataset;if(t?.do===`nup`&&(e===`up`||e===`down`))return c(+t.v,e===`up`?1:-1),!0;if(t?.do===`nup`&&e===`ok`){let e=this.list();return this.focus(e[Math.min(e.length-1,e.indexOf(this.foc)+1)]),!0}return!1},s()}scene(){this.on=null,this.name=`scene`,this.foc=null,this.hudOn=!1,this.el.className=this.a.set.big?`bigsub`:``,this.el.innerHTML=`<div class="scene"><div class="say plate"><b></b><p></p></div><div class="skip"><span></span><u><i></i></u></div></div>`;let e=this.a.input.device;this.el.querySelector(`.skip span`).textContent=e===`touch`?`Tap for next, hold to skip`:e===`pad`?`A for next, hold to skip`:`Space for next, hold to skip`}sceneLine(e,t){let n=this.el.querySelector(`.say`);n&&(n.style.visibility=t?``:`hidden`,t&&(n.querySelector(`b`).textContent=d9[e].name,n.querySelector(`p`).textContent=t))}toast(e,t){let n=document.createElement(`div`);n.className=`plate`,n.style.cssText=`position:fixed;right:max(2vw,env(safe-area-inset-right));top:calc(max(2vh,env(safe-area-inset-top)) + 5.4em);padding:.7em 1.1em;z-index:9;pointer-events:none;transition:opacity .4s;max-width:20em`,n.innerHTML=`<b class="ch">${sS(e)}</b><br><span>${sS(t)}</span>`,document.body.append(n),setTimeout(()=>{n.style.opacity=0},2900),setTimeout(()=>n.remove(),3400)}},pS=class{constructor(){this.vol={music:.7,fx:.8,voice:.9,menu:.6},this.buf={},this.now=null,this.level=1,this.last={},this.q=[]}start(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:`interactive`}),n=(e,n=1)=>{let r=t.createGain();return r.gain.value=n,r.connect(e),r},r=t.createDynamicsCompressor();r.threshold.value=-9,r.ratio.value=9,r.attack.value=.003,r.release.value=.16,this.out=n(t.destination,.95),r.connect(this.out),this.bus={duck:n(r),fx:n(r),voice:n(r),menu:n(r)},this.bus.music=n(this.bus.duck),this.apply(),this.echo=t.createConvolver();let i=n(this.bus.fx,.5);this.echo.connect(i),this.eg=i,this.send=n(this.echo,.35),this.ready=Promise.all([this.load(`sfx`),fetch(`./audio/sfx.json`).then(e=>e.json()).then(e=>{this.ix=e}),fetch(`./audio/voice.json`).then(e=>e.json()).then(e=>{this.vx=e}),fetch(`./audio/music.json`).then(e=>e.json()).then(e=>{this.mx=e})]).then(()=>{if(this.load(`voice`),this.want){let e=this.want;this.want=null,this.music(...e)}this.loops()}).catch(()=>{})}async load(e){if(this.buf[e])return this.buf[e];let t=await(await fetch(`./audio/${e}.mp3`)).arrayBuffer();return this.buf[e]=await this.c.decodeAudioData(t)}apply(){if(this.c)for(let e of[`music`,`fx`,`voice`,`menu`])this.bus[e].gain.setTargetAtTime(this.vol[e]*this.vol[e]*(e===`voice`?1.7:1.15),this.c.currentTime,.03)}place(e){if(!this.c)return;let t=[.9,1.4,2.8,1.1,2.2][e]||1.2,n=this.c,r=Math.floor(t*n.sampleRate),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++)n+=(Math.random()*2-1-n)*.35,t[e]=n*Math.exp(-6*e/r)*.5}this.echo.buffer=i,this.eg.gain.value=[.35,.5,.9,.35,.75][e]||.4}play(e,t={}){if(!this.c||!this.ix||!this.buf.sfx)return;let n=e;if(!this.ix[n]&&(n=e+Math.floor(Math.random()*4),!this.ix[n]))return;let r=this.c.currentTime;if(r-(this.last[e]||-1)<(t.gap??.03))return;this.last[e]=r;let[i,a]=this.ix[n],o=this.c.createBufferSource(),s=this.c.createGain(),c=this.c.createStereoPanner();o.buffer=this.buf.sfx,o.playbackRate.value=(t.rate||1)*(1+(Math.random()-.5)*(t.vary??.12)),s.gain.value=t.g??1,c.pan.value=Math.max(-.85,Math.min(.85,t.pan||0)),o.connect(s).connect(c).connect(this.bus[t.bus||`fx`]),t.bus||c.connect(this.send),o.start(r,i,a)}ui(e){this.play(e,{bus:`menu`,vary:0})}loops(){if(!this.ix||this.eng)return;let e=e=>{let t=this.c.createBufferSource(),n=this.c.createGain();return t.buffer=this.buf.sfx,t.loop=!0,t.loopStart=this.ix[e][0]+.01,t.loopEnd=this.ix[e][0]+this.ix[e][1]-.01,n.gain.value=0,t.connect(n).connect(this.bus.fx),t.start(0,t.loopStart),{s:t,g:n}};this.eng=e(`engine`),this.wnd=e(`wind`)}engine(e,t,n,r){if(!this.eng)return;let i=this.c.currentTime;this.eng.g.gain.setTargetAtTime(n?.16:0,i,.08),this.eng.s.playbackRate.setTargetAtTime(.55+e*.055+(t?.28:0),i,.06),this.wnd.g.gain.setTargetAtTime(r,i,.5),this.wnd.s.playbackRate.setTargetAtTime(.8+r,i,.5)}async music(e,t=1){if(!this.c||!this.mx){this.want=[e,t];return}if(this.now?.n===e){this.layer(t);return}let n=this.now,r=this.tok={},i=this.mx[e]?[e]:[e+`_1`,e+`_2`,e+`_3`],a=await Promise.all(i.map(e=>this.load(e))).catch(()=>null);if(!a||r!==this.tok)return;let o=this.c,s=o.currentTime+.05;this.level=t;let c=a.map((e,t)=>{let n=o.createBufferSource(),r=o.createGain(),a=this.mx[i[t]];return n.buffer=e,n.loop=!0,n.loopStart=.5,n.loopEnd=.5+a,r.gain.value=0,n.connect(r).connect(this.bus.music),n.start(s,.5),{s:n,g:r}});if(this.now={n:e,L:c,t0:s,d:this.mx[i[0]]},this.fade(this.now,t,.5),n)for(let e of n.L)e.g.gain.cancelScheduledValues(s),e.g.gain.setTargetAtTime(0,s,.35),e.s.stop(s+2)}fade(e,t,n){let r=this.c.currentTime;e.L.forEach((i,a)=>i.g.gain.setTargetAtTime(e.L.length===1?1:+(a<t),r,n))}layer(e){if(!this.now||this.level===e)return;this.level=e;let t=this.now.d/16,n=t-(this.c.currentTime-this.now.t0)%t,r=this.now;clearTimeout(this.lt),this.lt=setTimeout(()=>{this.now===r&&this.fade(r,this.level,.18)},Math.min(n*1e3,2400))}stopMusic(e=.5){if(this.tok={},this.want=null,!this.now)return;let t=this.c.currentTime;for(let n of this.now.L)n.g.gain.setTargetAtTime(0,t,e),n.s.stop(t+e*6);this.now=null}say(e){if(!this.c||!this.vx||!this.buf.voice||!this.vx[e])return 0;this.hush();let[t,n]=this.vx[e],r=this.c.createBufferSource();r.buffer=this.buf.voice,r.connect(this.bus.voice);let i=this.c.currentTime;r.start(i,t,n),this.vs=r;let a=this.bus.duck.gain;return a.cancelScheduledValues(i),a.setTargetAtTime(.6,i,.06),a.setTargetAtTime(1,i+n,.25),n}len(e){return this.vx?.[e]?.[1]||0}hush(){if(this.vs){try{this.vs.stop()}catch{}this.vs=null}}mute(e){this.out&&this.out.gain.setTargetAtTime(e?0:.95,this.c.currentTime,.05)}},mS=window.desk,hS=`aurora-hauler.`,gS={},_S=e=>{if(mS)return mS.load(e);for(let t of[``,`.bak`])try{let n=JSON.parse(localStorage.getItem(hS+e+t));if(n)return n}catch{}return gS[e]||null},eC=(e,t)=>{if(gS[e]=t,mS)return mS.save(e,t);try{let n=localStorage.getItem(hS+e);return n&&localStorage.setItem(hS+e+`.bak`,n),localStorage.setItem(hS+e,JSON.stringify(t)),!0}catch{return!1}},tC={v:1,music:.7,fx:.8,voice:.9,menu:.6,quality:`auto`,shake:1,flash:1,hints:1,subs:1,big:0,speed:1,hull:0,never:0,auto:0,mode:`full`,uncap:0,haptic:1,side:0,slot:0,diff:`normal`,keys:null,pad:null},nC=()=>({v:1,far:0,farX:0,stars:{},mittens:[],secrets:[],goals:{},done:0,doneX:0,bosses:[],best:{},time:0,hauls:0,rover:`six`,tool:`twin`,paint:0,run:null,tally:{kills:0,gold:0,craters:0,crashes:0,chain:0}}),rC=(e,t)=>({...t,...e||{}}),iC=e=>document.querySelector(e),aC=(e,t,n)=>e<t?t:e>n?n:e,oC=`#39434c`,sC={ultra:{px:2160,shadow:4096,fur:6,vol:1,ao:1,edges:1,glow:1,fx:1,lights:5},high:{px:1440,shadow:2048,fur:5,vol:1,ao:1,edges:1,glow:1,fx:1,lights:5},mid:{px:1080,shadow:2048,fur:4,vol:1,ao:1,edges:1,glow:1,fx:.85,lights:4},low:{px:720,shadow:1024,fur:0,vol:0,ao:0,edges:1,glow:1,fx:.5,lights:2}},cC=class{constructor(){this.set=rC(_S(`settings`),tC),this.slots=[0,1,2].map(e=>{let t=_S(`slot`+e);return t?rC(t,nC()):null}),this.scores=_S(`scores`)||{},this.useSlot(this.set.slot||0,1),this.input=new oS,this.set.keys&&(this.input.keys=this.set.keys),this.set.pad&&(this.input.pad=this.set.pad),this.sound=new pS,Object.assign(this.sound.vol,{music:this.set.music,fx:this.set.fx,voice:this.set.voice,menu:this.set.menu}),this.view=new u9(iC(`#c`)),this.ui=new fS(this),this.inp=[],this.acc=0,this.mode=`load`,this.avg=16,this.dyn=1,this.calm=0;for(let e of window.desk?.mods?.()||[])try{this.mod(e)}catch{}this.pick={mode:`haul`,diff:this.set.diff,players:1,rover:this.slot.rover,tool:this.slot.tool,paint:this.slot.paint,seg:Math.min(25,this.slot.far)},this.input.onPause=()=>{this.mode===`play`&&this.pause()},this.input.onBlur=()=>{this.mode===`play`&&!this.test&&this.pause()},document.addEventListener(`visibilitychange`,()=>{this.sound.mute(document.hidden),document.hidden&&this.mode===`play`&&this.pause(),this.last=0}),addEventListener(`resize`,()=>this.size())}mod(e){let t=(e,n)=>{for(let r in n)n[r]&&typeof n[r]==`object`&&e[r]&&typeof e[r]==`object`?t(e[r],n[r]):typeof n[r]==typeof e[r]&&(e[r]=n[r])};e.CFG&&t(u,e.CFG),e.DIFF&&t(as,e.DIFF),e.RADIO&&t(f9,e.RADIO),e.HAUL&&t(d,e.HAUL),e.BLACK&&t(f,e.BLACK)}async boot(){let e=iC(`.load .go`),t=iC(`.load .me`),n=0,r=()=>{n++;let r=Math.min(100,n/28*100);e.style.width=r+`%`,t.style.left=r+`%`},i=this.small=this.set.quality===`low`||this.set.quality===`auto`&&(matchMedia(`(pointer:coarse)`).matches||(navigator.deviceMemory||8)<4);await this.view.init(i,r),this.rq(),await this.garage(),this.view.rival={nine:await this.view.mkRover(`nine`,oC,[`cass`,`cass`].slice(0,1),2),four:await this.view.mkRover(`four`,`#a08c62`,[],0)};for(let e in this.view.rival)this.view.rival[e].g.visible=!1;r(),await this.demoOn(),this.warm(),this.size(),this.view.update(this.sim,1/60),this.view.draw(),iC(`.load`).style.opacity=0,setTimeout(()=>iC(`.load`).remove(),500),this.mode=`menu`,this.ui.title(),this.last=0,requestAnimationFrame(e=>this.frame(e)),document.title=`Aurora Hauler`,(async()=>{this.toyBank||={};for(let e of[`nell`,`dov`,`oona`])this.toyBank[e]||=await r9(e,{layers:10,len:.028})})().catch(()=>{})}warm(){let e=this.view,t=[];for(let n of[`gantry`,`auger`,`shear`,`rookery`,`warden`,`crab`,`hook`,`twins`]){let r=ee(this.sim,n,0),i=e.bossView(r).g;i.position.set(this.sim.cam+5,0,-30),t.push(i)}for(let n of[`flake`,`dart`,`kettle`,`parasol`,`spitter`,`roller`,`hopper`,`tether`,`lancer`,`moth`,`pod`,`cargo`]){let r=e.foeView({kind:n});r.g.position.set(this.sim.cam+5,0,-30),t.push(r.g),e.kill(r),r.g.visible=!0}e.size0=1,e.post.size(64,36),e.cam.updateMatrixWorld(),e.r.compile(e.scene,e.cam),e.fx.boom(this.sim.cam+5,2,1),e.update(this.sim,1/60),e.draw();for(let n of t)n.visible=!1,Object.values(e.free).flat().some(e=>e.g===n)||e.scene.remove(n);e.fx.P.length=0,e.shake=0}wake(){this.sound.start(),!this.heard&&this.sound.c&&(this.heard=1,this.mode===`menu`&&this.sound.music(`menu`))}async garage(){let e=this.pick,t=[e.rover,e.paint,e.players].join();if(this.gk===t)return;this.gk=t;let n=this.view;this.roverBank||={};for(let e of n.rovers)e.g.visible=!1;let r=async(e,t,r,i)=>this.roverBank[i]||=await n.mkRover(e,t,r,3),a=await r(e.rover,i[e.paint][1],{six:[`nell`,`dov`,`oona`],nine:[`nell`,`dov`],four:[`nell`,`dov`]}[e.rover],e.rover);a.m.userData.u.paint.value.set(i[e.paint][1]),n.rovers=[a],e.players===2&&n.rovers.push(await r(`nine`,`#4a7a8c`,[`oona`],`p2`)),n.rovers.forEach(e=>{e.g.visible=!0,e.C.forEach(e=>e.layers(n.q.fur))})}async demoOn(){let e=Math.floor(Math.random()*3)*5;this.demo=!0,this.sim=new ae({diff:`easy`,seed:Date.now()%1e6,start:this.test?0:e,assist:{hull:9}}),this.sim.lives=999,this.bot=new ue,this.view.zone===this.sim.zone?this.view.clear():await this.view.setZone(this.sim.zone),this.view.talk=null,this.dt0=0;for(let e=0;e<360;e++)this.sim.step(u.step,[this.bot.input(this.sim,this.sim.players[0],u.step)]);this.sim.events.length=0}menuCam(e,t,n){let r=t.players[0],i=this.view.t,a=this.ui.name===`loadout`,o=this.mk=(this.mk??0)+(+!!a-(this.mk??0))*Math.min(1,n*3),s=e.aspect<1?1.6:1;e.fov=35,e.position.set(r.x+5.4-o*1.2+Math.sin(i*.13)*1.1,t.gy+2+Math.sin(i*.17)*.3-o*.1,(9.6-o*1.6)*s),e.lookAt(r.x+.1-o*2.6,t.gy+1.55+(r.y-t.gy)*.3,0)}act={go(){let e=this.slot.run;e?(this.pick={...this.pick,mode:e.mode,diff:e.diff,seg:e.seg,rover:e.rover,tool:e.tool0,players:e.players||1},this.launch(e)):(this.pick.seg=0,this.pick.mode=`haul`,this.launch())},async home(){this.ui.onNav=null,this.mode===`menu`?this.ui.title():(this.mode=`menu`,await this.ui.fade(!0,250),await this.garage(),await this.demoOn(),this.sound.music(`menu`),this.sound.hush(),this.ui.title(),this.ui.fade(!1))},loadout(){this.pick.seg=Math.min(this.pick.seg,this.slot.far),this.ui.loadout()},log(){this.ui.log()},scores(){this.ui.scores()},credits(){this.ui.credits(()=>this.ui.title())},settings(){this.mode===`pause`?this.ui.settings(`pic`,()=>this.ui.pause()):this.ui.settings(`pic`,()=>this.ui.title())},quit(){window.desk?.quit()},pmode(e,t,n){this.cyc(`mode`,[`haul`,`black`,`endless`,`rush`],n),this.pick.seg=Math.min(this.pick.seg,this.pick.mode===`black`?this.slot.farX:this.slot.far),this.re(`pmode`)},pdiff(e,t,n){this.cyc(`diff`,Object.keys(as),n),this.set.diff=this.pick.diff,this.re(`pdiff`)},async pplay(e,t,n){this.pick.players=3-this.pick.players,this.re(`pplay`),await this.garage()},async prover(e,t,n){this.cyc(`rover`,Object.keys(ph),n),this.re(`prover`),await this.garage()},ptool(e,t,n){this.cyc(`tool`,Object.keys(uf),n),this.re(`ptool`)},async ppaint(e,t,n){this.cyc(`paint`,i.map((e,t)=>t),n),this.re(`ppaint`),await this.garage()},pseg(e){this.pick.seg=+e,this.re(`pseg|`+e,1)},launch(){let e=this.slot,t=this.pick;Object.assign(e,{rover:t.rover,tool:t.tool,paint:t.paint}),this.saveSlot(),this.saveSet(),this.launch()},resume(){this.mode=`play`,this.ui.hud(),this.sound.mute(!1),this.last=0},retry(){this.mode=`play`;let e=this.sim;e.tries++,e.state=`play`,e.first=!1,e.endless||e.rush?(e.level=Math.max(0,e.level-1),e.begin(e.seg,!1,!1,`start`,e.bphase||0)):e.begin(e.seg,!1,!1,`start`),this.view.clear(),this.ui.hud()},leave(){this.bank(),this.act.home.call(this)},onward(){this.onward?.()},cont(){this.sim.cont(),this.view.clear(),this.mode=`play`,this.ui.hud(),this.sound.music(this.tune(),2)},finish(){this.end(!1)}};cyc(e,t,n){this.sound.ui(`move`),this.pick[e]=t[(t.indexOf(this.pick[e])+(n||1)+t.length)%t.length]}re(e,t){this.ui.keep=t?e:e+`|`,this.ui.loadout()}change(e,t){let n=this.set,r=(e,n,r,i)=>aC(Math.round((e+t*i)*100)/100,n,r),i=r=>r[(r.indexOf(n[e])+t+r.length)%r.length];[`music`,`fx`,`voice`,`menu`,`shake`].includes(e)?n[e]=r(n[e],0,1,.1):e===`speed`?n[e]=r(n[e],.6,1,.1):e===`hull`?n[e]=(n[e]+t+4)%4:e===`quality`?(n[e]=i([`auto`,`ultra`,`high`,`mid`,`low`]),this.dyn=1,this.rq(),this.size()):e===`mode`?(n[e]=i([`full`,`borderless`,`window`]),window.desk?.mode(n[e])):e===`fsc`?(n.fsc=+!document.fullscreenElement,n.fsc?document.documentElement.requestFullscreen?.().catch(()=>{n.fsc=0}):document.exitFullscreen?.()):n[e]=+!n[e],Object.assign(this.sound.vol,{music:n.music,fx:n.fx,voice:n.voice,menu:n.menu}),this.sound.apply(),this.opts(),this.sim&&!this.demo&&(this.sim.o.assist.auto=n.auto,this.sim.o.assist.never=n.never,n.never&&(this.sim.cheat=1)),this.saveSet()}opts(){Object.assign(this.view.opts,{shake:this.set.shake,hints:this.set.hints,flash:this.set.flash})}saveSet(){this.set.keys=this.input.keys,this.set.pad=this.input.pad,eC(`settings`,this.set)}useSlot(e,t){this.set.slot=e,this.slot=this.slots[e]||nC(),t||(this.saveSet(),this.pick={...this.pick,rover:this.slot.rover,tool:this.slot.tool,paint:this.slot.paint,seg:this.slot.far},this.garage())}wipe(e){this.slots[e]=null,eC(`slot`+e,null),e===this.set.slot&&this.useSlot(e)}saveSlot(){this.slots[this.set.slot]=this.slot,eC(`slot`+this.set.slot,this.slot),eC(`autosave`,{slot:this.set.slot,at:Date.now(),data:this.slot})}rq(){let e=navigator.hardwareConcurrency||4,t=innerHeight*devicePixelRatio;this.lv=this.set.quality===`auto`?this.small?`low`:t>1500&&e>=8?`ultra`:t>1150?`high`:`mid`:this.set.quality,this.view.quality({...sC[this.lv],scale:this.dyn}),this.opts()}size(){let e=innerWidth,t=innerHeight,n=sC[this.lv||`mid`],r=Math.min(devicePixelRatio||1,3),i=n.px/Math.min(e,t),a=this.set.quality===`auto`?Math.min(r,i):i;this.view.q.scale=this.dyn,this.view.resize(e,t,Math.min(a,3840/Math.max(e,t)*1.35))}tune1(e){this.test||e>200||(this.avg+=(e-this.avg)*.05,this.avg>19.5&&this.view.frame>90?(this.calm=0,this.dyn>.62?(this.dyn=Math.max(.6,this.dyn-.08),this.avg=16,this.size()):this.set.quality===`auto`&&this.lv!==`low`&&(this.lv={ultra:`high`,high:`mid`,mid:`low`}[this.lv],this.dyn=.9,this.avg=16,this.view.quality({...sC[this.lv],scale:this.dyn}),this.size())):this.avg<14&&this.dyn<1&&++this.calm>900&&(this.calm=0,this.dyn=Math.min(1,this.dyn+.06),this.size()))}async launch(e){if(this.busy)return;this.busy=1,this.wake(),this.sound.ui(`start`);let t=this.pick,n=t.mode===`haul`||t.mode===`black`?t.seg:0;await this.ui.fade(!0,300),await this.garage(),this.demo=!1;let r=this.sim=new ae({mode:t.mode,diff:t.diff,players:t.players,start:n,rover:t.rover,tool:t.tool,seed:(Date.now()^1523)>>>0,mittens:this.slot.mittens,assist:{hull:this.set.hull,auto:this.set.auto,never:this.set.never}});if(r.from=n,this.set.never&&(r.cheat=1),e){for(r.score=e.score,r.lives=e.lives,r.conts=e.conts,r.used=e.used,r.time=e.time||0,r.deaths=e.deaths||0,r.best=e.best||0,r.kills=e.kills||0,r.from=e.from,r.cheat=e.cheat;r.nextLife<=r.score;)r.lifeStep=(r.lifeStep||u.score.life)*1.7,r.nextLife+=r.lifeStep;r.players.forEach((t,n)=>{let r=e.p?.[n];r&&([t.tool,t.lvl,t.shield]=r)})}this.input.two=t.players===2,await this.place(r.zone),t.mode===`haul`&&n%5==0&&n<=20&&!e&&await this.scene(`z`+s(n)),this.play(),this.busy=0}async place(e){let t=this.view;t.zone===e?t.clear():await t.setZone(e),this.sound.place(e)}tune(){let e=this.sim;return e.boss&&!e.boss.mini&&!e.boss.dead?e.boss.type===`warden`?`warden`:`boss`:`z`+e.zone}play(){this.mode=`play`,this.ui.hud(),this.ui.fade(!1),this.sound.music(`z`+this.sim.zone,1),this.acc=0,this.last=0,this.view.cy=void 0;let e=this.sim,t=e.endless?`Endless`:e.rush?`Boss Rush`:a[e.zone];this.ui.big(t,e.endless||e.rush?``:(e.black?`Black Ice, `:``)+o[e.seg]+`, `+e.segs[e.seg].name),this.set.hints&&e.seg===0&&!this.slot.hauls&&(this.hint=14,this.ui.keys([[`jump`,`Jump`],[`fire`,`Fire`]]))}pause(){this.mode===`play`&&(this.mode=`pause`,this.sound.ui(`back`),this.sound.hush(),this.sound.engine(0,0,0,0),this.ui.pause())}bank(){let e=this.sim,t=this.slot;if(!e||this.demo||e.cheat)return;let n=t.tally;for(let n of e.found)t.mittens.includes(n)||t.mittens.push(n);for(let n of e.secrets)t.secrets.includes(n)||t.secrets.push(n);n.kills+=e.kills-(e.bk||0),e.bk=e.kills,n.gold+=e.tally.gold-(e.bg||0),e.bg=e.tally.gold,n.craters+=e.tally.craters-(e.bc||0),e.bc=e.tally.craters,n.chain=Math.max(n.chain,e.best),this.goals(),this.saveSlot()}goals(){let e=this.slot;for(let[t,n,r,i]of g9)!e.goals[t]&&i(e)&&(e.goals[t]=1,this.sound.play(`unlock`,{bus:`menu`,vary:0}),this.ui.toast(n,r))}keepRun(e){let t=this.sim,n=this.slot;t.endless||t.rush||(n.run={mode:t.o.mode,diff:t.o.diff,players:t.players.length,seg:e,score:t.score,lives:t.lives,conts:t.conts,used:t.used,time:t.time,deaths:t.deaths,best:t.best,kills:t.kills,from:t.from,cheat:t.cheat,rover:t.o.rover,tool0:t.o.tool,p:t.players.map(e=>[e.tool,e.lvl,e.shield])})}hear(e){let t=this.sim,n=this.sound,r=e.d,i=this.ui,s=e.x===void 0?0:(e.x-t.cam-5)/14,c=(e,t)=>n.play(e,{pan:s,...t});switch(this.view.react(e,t),e.e){case`shot`:c(r.gold?`gold`:`shot`,{g:r.k===`lance`?.8:.5,rate:{twin:1,wide:1.12,lance:.72,seek:1.25}[r.k]});break;case`hit`:case`chip`:c(`hit`,{g:.6});break;case`bosshit`:c(`hit`,{g:.5,rate:.8,gap:.05});break;case`ping`:c(`ping`,{g:.6,gap:.06});break;case`kill`:c(`boom`,{g:r.r>.7?.95:.6,rate:r.r>.7?.9:1.25}),r.pts&&this.pt(e.x,e.y,r.pts),this.input.rumble(.2,.3,60);break;case`smash`:c([`spike`,`icicle`,`secret`,`pylon`].includes(r.kind)||r.skin===`ice`?`ice`:r.kind===`crate`?`boom`:`rock`,{g:.9});break;case`jump`:c(`jump`,{g:.6});break;case`land`:c(`land`,{g:aC(-r.v/20,.3,1)}),r.v<-14&&this.input.rumble(.25,.1,60);break;case`spark`:c(`spark`,{g:.45,rate:1+Math.min(1,t.chain/60),vary:0});break;case`clear`:c(`spark`,{g:.4,rate:.75});break;case`power`:c(`power`),i.note(r.k===`shield`?`Shield`:uf[r.k].name+(r.lvl>1?` `+r.lvl:``),``);break;case`mitten`:c(`mitten`),i.note(`Lost mitten`,`${this.slot.mittens.length+t.found.length} of 52`);break;case`secret`:c(`secret`),i.note(`Glowing boulder`,a[t.zone]);break;case`life`:c(`life`),i.note(`Extra rover`);break;case`squad`:c(`squad`,{g:.8});break;case`chain`:c(`chain`,{g:.8,rate:.9+r.m*.07,vary:0});break;case`hurt`:c(`hurt`),this.input.rumble(.9,.6,220);break;case`crash`:c(`crash`),this.input.rumble(1,1,420);break;case`shieldbreak`:c(`shieldbreak`),this.input.rumble(.6,.6,160);break;case`rescue`:c(`hurt`,{rate:1.3});break;case`revive`:c(`shieldup`);break;case`geyser`:c(`geyser`);break;case`vent`:c(`vent`,{g:.45});break;case`splat`:case`shatter`:c(`ice`,{g:.6});break;case`efire`:c(`efire`,{g:.7});break;case`lob`:case`barrel`:c(`lob`);break;case`spitwarn`:case`open`:case`lid`:case`crumble`:c(e.e===`crumble`?`creak`:`lid`,{g:.8});break;case`dartin`:case`hop`:case`fold`:case`beamwarn`:case`beam`:case`dropwarn`:case`rumble`:case`burst`:case`creak`:case`sawwarn`:case`gust`:case`shieldup`:c(e.e);break;case`shielddown`:c(`shieldbreak`,{g:.7});break;case`enter`:r.kind!==`pod`&&c(`enter`,{g:.7,rate:{flake:1,dart:1.2,kettle:.6,parasol:.8,spitter:.5,roller:.45,hopper:.9,tether:.7,lancer:.55,moth:1.4}[r.kind]||1,vary:0});break;case`thud`:case`stomp`:c(`thud`);break;case`quakewarn`:c(`creak`,{rate:.6});break;case`quake`:c(`quake`),this.input.rumble(.6,.2,200);break;case`bosswarn`:case`suck`:c(`gust`,{g:.8});break;case`flare`:c(`flare`),i.note(`Aurora flare`,r.n?`${r.n} shots turned to points`:``);break;case`warning`:this.sound.ui(`warning`),setTimeout(()=>this.mode===`play`&&this.sound.ui(`warning`),1150),i.alarm(),i.big(r.name,r.mini?`In the way`:`Great machine ahead`,`warn`),n.layer(3);break;case`boss`:r.mini?n.layer(3):n.music(r.type===`warden`?`warden`:`boss`);break;case`phase`:c(`phase`);break;case`bossdead`:c(`bossdead`),this.input.rumble(1,1,700);{let e=this.slot;r.mini||e.bosses.includes(r.type)||t.cheat||e.bosses.push(r.type)}break;case`bossgone`:n.music(`z`+t.zone,r.mini?2:1);break;case`rest`:n.layer(1);break;case`wave`:t.boss||n.layer(r.i%2?3:2);break;case`say`:{let e=f9[r.key];e&&i.radio(r.key,e);break}case`stage`:r.n>1&&i.big(`Stage `+r.n),this.slot.best.endless=Math.max(this.slot.best.endless||0,t.cheat?0:r.n);break;case`zone`:(t.endless||t.rush)&&this.swap(r.z);break;case`begin`:this.view.clear();break;case`checkpoint`:{c(`checkpoint`,{pan:0}),n.ui(`thaw`);let e=this.slot,a=(t.black?`x`:``)+r.seg;t.cheat||(e.stars[a]=(e.stars[a]||0)|1|(r.noHit?2:0)|(r.best>=20?4:0),t.black?e.farX=Math.max(e.farX,Math.min(25,r.seg+1)):e.far=Math.max(e.far,Math.min(25,r.seg+1))),r.seg<25&&(this.keepRun(r.seg+1),this.bank(),r.end||i.big(o[r.seg+1]+`, `+t.segs[r.seg+1].name,r.noHit?`No hits. `+o[r.seg]+` thawed clean.`:``)),n.layer(2);break}case`zoneclear`:this.zoneEnd(r);break;case`choice`:n.music(`z4`,1),i.radio(`choice`,f9.choice),i.keys([[`jump`,`Drop the core in the vent`],[`fire`,`Drive it home`]]);break;case`finish`:this.finale(r.choice);break;case`broke`:this.mode=`broke`,n.stopMusic(.6),n.engine(0,0,0,0),i.broke(t)}}async swap(e){this.view.zone!==e&&(this.ui.fadeEl.classList.add(`on`),await new Promise(e=>setTimeout(e,180)),await this.view.setZone(e),this.sound.place(e),this.sound.music(`z`+e,2),this.ui.fade(!1))}pt(e,t,n){let r=this.view.cam.position.clone().set(e,t,0).project(this.view.cam);this.ui.pts((r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight,Math.round(n*this.sim.D.score).toLocaleString(`en-US`))}zoneEnd(e){let t=this.sim;this.sound.music(`victory`),setTimeout(()=>{if(this.sim!==t||t.state!==`zone`)return;this.mode=`zone`,this.ui.zone(e);let n=0;this.onward=async()=>{n||(n=1,this.onward=null,await this.ui.fade(!0,300),t.enterZone(),t.events.length=0,await this.place(t.zone),t.o.mode===`haul`?await this.scene(`z`+t.zone):await this.ui.fade(!1,10),this.play())},this.test&&this.onward()},this.test?300:1300)}async finale(e){let t=this.sim,n=this.slot;if(this.mode=`scene`,this.sound.engine(0,0,0,0),!t.cheat){let e=t.from===0;t.o.mode===`haul`&&(n.done++,e&&(n.best.time=Math.min(n.best.time||1e9,t.time))),t.o.mode===`black`&&n.doneX++,t.rush&&(n.rushDone=1),e&&!t.used&&!t.endless&&(n.oneCredit=1),(t.o.diff===`hard`||t.o.diff===`brutal`)&&(n.hardDone=1),t.o.diff===`brutal`&&(n.brutalDone=1),n.hauls++}n.run=null,this.bank(),await this.ui.fade(!0,400),this.sound.music(`victory`),e&&(this.freeze(),await this.scene(e),await this.ui.fade(!0,300)),this.end(!0,e),this.ui.fade(!1)}end(e){let t=this.sim,n=t.o.mode,r=t.endless?`Stage `+t.level:t.rush?e?`All ten`:`Machine `+t.level:e?`Home`:o[t.seg];this.mode=`results`,e||(this.slot.hauls++,this.bank(),!t.endless&&!t.rush&&(this.keepRun(t.seg),Object.assign(this.slot.run,{score:0,lives:t.D.lives,conts:t.D.conts,used:1}),this.saveSlot()));let i=this.scores[n]||=[],a=!t.cheat&&t.score>0&&(i.length<10||t.score>i[i.length-1].s);this.sound.music(e?`victory`:`menu`),this.ui.results({S:t,title:e?t.rush?`All ten broken`:`Farhold is warm`:`End of the road`,note:e&&!t.used&&t.from===0&&!t.endless?`Score, on one credit`:`Score`,rank:a,done:n=>{a&&(i.push({n,s:t.score,at:r,d:t.o.diff,c:e&&!t.used&&t.from===0?1:0}),i.sort((e,t)=>t.s-e.s),i.length=Math.min(10,i.length),eC(`scores`,this.scores)),this.ui.onNav=null,e?this.ui.credits(()=>this.act.home.call(this)):this.act.home.call(this)}})}freeze(){let e=this.sim;for(let t of[`foes`,`shots`,`beams`,`marks`,`fire`,`picks`])e[t].length=0;e.boss=null,e.vs=0;for(let t of e.players)t.vx=0,t.vy=0,t.ground=1,t.dead=0,t.inv=0,t.y=e.road.base(t.x),t.duck=0,t.x=e.cam}async scene(e){let t=p9[e],n=this.view,r=this.sim;if(!t)return;this.mode=`scene`,(e===`give`||e===`drive`)&&(r.begin(25,!0,!0),r.events.length=0,n.clear()),this.freeze(),r.road.end=Math.max(r.road.end,r.cam+120);let i=r.players[0].x,a=new Set(t.shots.flatMap(e=>[e[0],...e[1].map(e=>e[0])]).filter(e=>![`wide`,`trio`,`moss`].includes(e)));if(t.shots.some(e=>e[0]===`trio`))for(let e of[`nell`,`dov`,`oona`])a.add(e);e===`z4`&&a.delete(`cass`);let o={};this.toyBank||={};let s={nell:[3.6,.9,-.95],dov:[4.7,.3,-1.25],oona:[2.4,.2,-1],cass:[6.2,.5,-2],gran:[5.2,.4,-1.9],osk:[7.4,-.4,-2.2]};for(let e of a){let t=this.toyBank[e]||=await r9(e,{layers:10,len:.028}),a=s[e];t.group.parent||n.scene.add(t.group),t.group.position.set(i+a[0],r.road.base(i+a[0])+.02,a[1]),t.group.rotation.y=a[2],t.group.scale.setScalar(e===`osk`?1.1:1),t.group.visible=!0,t.layers(n.q.fur?10:0),o[e]=t}let c=n.rovers[0];c.C.forEach(e=>{e.group.visible=!o[e.name.slice(0,-2)]}),n.rival.nine&&o.cass&&(n.rival.nine.g.visible=!0,n.poseRover(n.rival.nine,{x:i+10.5,y:r.road.base(i+10),vx:0,vy:0,ground:1,tilt:0,hull:1,hullMax:1,i:0,inv:0},r.road,.02,r),n.rival.nine.C.forEach(e=>{e.group.visible=!1}));let l={wide:()=>[[-7.5,1.5,9.5],[4.5,2.2,0],.35],trio:()=>[[3.5,1.35,6],[3.5,1.05,.4],.12]},u=e=>{let t=s[e],n={osk:1.72,dov:1.18,nell:1.32,gran:1.32,oona:1.25,cass:1.3}[e];return()=>[[t[0]+(e===`oona`?.1:1.3),n+.06,t[1]+2.8],[t[0]+.05,n-.03,t[1]],.06]};this.ui.scene(),this.sound.music(e===`give`||e===`drive`?`victory`:`menu`),await new Promise(a=>{let s=0,d=-1,f=0,p=0,m=0,h=!1,g=-1,_=!0,v=0,y=t.shots.map(e=>e[1]),b=()=>{if(++d>=y[s].length&&(d=0,s++,v=0),s>=t.shots.length){x();return}let[n,r]=y[s][d];g++,f=0;let i=this.sound.say(`s.${e}.${g}`)||0;p=Math.max(i+.55,1.5),this.talkW=n,this.ui.sceneLine(n,this.set.subs||!this.sound.c?r:``)},x=()=>{if(!h){h=!0,this.sceneTick=null,this.sound.hush();for(let e in o)o[e].group.visible=!1;c.C.forEach(e=>{e.group.visible=!0}),n.rival.nine&&(n.rival.nine.g.visible=!1,n.rival.nine.C.forEach(e=>{e.group.visible=!0})),this.shot=null,this.ui.fade(!0,250).then(a)}};this.shot=(e,n,a)=>{let c=t.shots[Math.min(s,t.shots.length-1)][0],[d,f,p]=(l[c]||(o[c]?u(c):l.wide))(),m=e.aspect<1.2?1.45:1,h=r.road.base(i+3);e.fov=35,e.position.set(i+f[0]+(d[0]-f[0])*m+v*p,h+d[1],f[2]+(d[2]-f[2])*m),e.lookAt(i+f[0]+v*p*.6,h+f[1],f[2])},this.sceneTick=e=>{f+=e,v+=e;let t=this.input,r=t.down.has(`Space`)||t.down.has(`Enter`)||t.pads.some(e=>e.buttons[0].pressed)||this.tapD;if(r){if((m+=e)>.75){x();return}}else _&&m>0&&m<.35&&b(),m=0;if(_=r,h)return;let i=document.querySelector(`.skip u i`);if(i&&(i.style.width=Math.min(100,m/.75*100)+`%`),t.down.has(`Escape`)){x();return}(f>p||this.test===`fast`)&&b();let a=n.t;for(let e in o){let t=o[e],n=t.bone(`head`),r=this.talkW===e;n.rotation.set(Math.sin(a*1.1+e.length)*.05,Math.sin(a*.6+e.length*2)*.12,r?Math.abs(Math.sin(a*12))*.1:Math.sin(a*1.7)*.02),t.bone(`chest`).rotation.z=Math.sin(a*2+e.length)*.018;for(let e of[`L`,`R`]){let n=t.bone(`arm`+e),i=e===`L`?1:-1;n?.rotation.set(i*(r?.12+Math.sin(a*6+i)*.1:.05),0,r?.35+Math.sin(a*5+i)*.22:.06);let o=t.bone(`ear`+e);o&&(o.rotation.z=Math.sin(a*2.2+i)*.05+(r?.08:0))}}},b(),this.ui.fade(!1),this.tapD=!1,document.querySelector(`.scene`).addEventListener(`pointerdown`,()=>{this.tapD=!0}),addEventListener(`pointerup`,()=>{this.tapD=!1},{once:!1})})}frame(e){this.test||requestAnimationFrame(e=>this.frame(e));let t=this.last?e-this.last:16;this.last=e,this.last&&t<250&&this.tune1(t),this.step(Math.min(.1,t/1e3)),this.view.draw(),this.set.fps&&this.ui.h?.fps&&(this.fc=(this.fc||0)+1,this.fc%20==0&&(this.ui.h.fps.textContent=Math.round(1e3/Math.max(1,this.avg))+` fps, `+this.view.post.w+`×`+this.view.post.h))}step(e){let t=this.view,n=this.sim,r=this.input;if(r.poll(),r.any&&(r.any=!1,this.wake()),this.mode!==`play`&&this.mode!==`scene`)for(let e of r.nav)this.ui.nav(e);r.nav.length=0;let i=e*(this.mode===`play`?this.set.speed:1);if(this.mode===`play`||this.mode===`zone`){t.stop>0&&(t.stop-=e,i=0),t.slow>0&&(t.slow-=e,i*=.35),this.acc+=i,r.read(this.inp),this.auto&&(this.inp[0]=this.auto.input(n,n.players[0],u.step));let a=0;for(;this.acc>=u.step&&a++<14;){if(this.auto&&(this.inp[0]=this.auto.input(n,n.players[0],u.step),n.players[1]&&(this.inp[1]=(this.auto2||=new ue).input(n,n.players[1],u.step)),n.frame%4==0&&ue.track(n,u.step*4)),n.step(u.step,this.inp),this.acc-=u.step,n.events.length){let e=n.events.splice(0);for(let t of e)this.hear(t)}if(this.mode!==`play`&&this.mode!==`zone`)break}a>=14&&(this.acc=0);for(let e of n.players)e.rx=e.x+e.vx*this.acc*+!e.dead,e.ry=e.y;let o=n.players[0];if(this.sound.engine(o.vx,!o.ground,!o.dead&&this.mode===`play`,[.05,.05,.12,.1,.18][n.zone]||.05),this.hint>0&&(this.hint-=e)<=0&&this.ui.keys(null),this.ui.tick(n,i),t.update(n,i||1e-4),n.wave&&this.hinted!==n.wave&&this.set.hints&&n.o.mode===`haul`){this.hinted=n.wave;let e={"Heads down":[[`duck`,`Duck under low bars`]],"Red lines":[[`duck`,`Duck the high beam`],[`jump`,`Jump the low one`]]}[n.wave];e&&(this.ui.keys(e),this.hint=7)}}else if(this.demo){this.acc+=e;let r=0;for(;this.acc>=u.step&&r++<12;)n.step(u.step,[this.bot.input(n,n.players[0],u.step)]),n.frame%4==0&&ue.track(n,u.step*4),this.acc-=u.step,n.state===`zone`&&(n.enterZone(),n.zone=s(n.seg),t.zone!==n.zone&&!this.dz&&(this.dz=1,this.ui.fade(!0,1),t.setZone(n.zone).then(()=>{this.dz=0,this.ui.fade(!1)})));r>=12&&(this.acc=0);for(let e of n.events)e.e!==`zone`&&t.react(e,n);n.events.length=0;for(let e of n.players)e.rx=void 0,e.ry=void 0;this.dz||(t.update(n,e,(e,t,n)=>this.menuCam(e,t,n)),t.rovers.forEach((r,i)=>{if(n.players[i])t.poseRover(r,n.players[i],n.road,e,n);else{let i=n.players[0];t.poseRover(r,{...i,x:i.x-4.2,y:n.road.base(i.x-4.2),ground:1,i:0},n.road,e,n),r.g.position.z=-1.8}}))}else this.mode===`scene`?(this.sceneTick?.(e),this.shot&&(t.rovers.forEach((r,i)=>t.poseRover(r,{...n.players[Math.min(i,n.players.length-1)],vx:0,rx:void 0},n.road,e,n)),t.update(n,e,this.shot))):(t.t+=e,this.mode===`pause`||this.mode===`broke`||this.mode)}};(async()=>{try{let e=new cC,t=new URLSearchParams(location.search);window.__ah=e,t.has(`robot`)&&(e.test=t.get(`robot`)||`slow`,e.auto=new ue),await e.boot()}catch(e){console.error(e);let t=null;try{t=document.createElement(`canvas`).getContext(`webgl2`)}catch{}let n=iC(`.load .msg`);n&&(n.textContent=t?`Some of the game did not load. Close it and open it again.`:window.desk?`This game needs 3D graphics that this PC has turned off. Update the graphics driver, then open the game again.`:`This game needs WebGL 2, and it is turned off here. Turn on hardware acceleration in the browser settings, update your graphics driver, or try another browser.`)}})();