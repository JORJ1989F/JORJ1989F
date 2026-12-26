(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var s={speed:14,rise:.25,turn:.15,steady:.62,amberSpeed:2.7,chewR:.56,chewRate:9,sapNeed:6.5,seedSpeed:21,seedDrill:.7,seedR:.34,shotSpeed:30,shotEvery:.125,shotChip:.3,chipR:.34,hitR:.26,chain:2,heal:.34,beatWarn:.8,beatSpeed:9,beatReach:.62,upEvery:48,moon:6,inv:2},w=[`grove`,`resin`,`hollow`,`root`,`sky`],ne={grove:{name:`Outer Grove`,sub:`Chew, charge, line it up`,lo:1.5,hi:13.3,bend:0,heal:.75,hazard:`apple`,bpm:96},resin:{name:`Resin Wall`,sub:`The heart has a shutter now`,lo:1.5,hi:13.2,bend:.0022,heal:.95,hazard:`drip`,bpm:108},hollow:{name:`Hollow Tree`,sub:`The amber turns, and your tunnel turns with it`,lo:1.7,hi:12.7,bend:.0052,heal:1,hazard:`bucket`,bpm:92},root:{name:`Root Core`,sub:`Rings inside rings`,lo:1.4,hi:13,bend:.005,heal:1.15,hazard:`steam`,bpm:116},sky:{name:`Blossom Sky`,sub:`All of it, at once`,lo:1,hi:13.5,bend:0,heal:1.2,hazard:`gust`,bpm:128}},oe={easy:{name:`Gentle`,note:`More lives, slower shots, sleepy amber`,lives:7,shot:.72,heal:.62,warn:1.3,rate:.72,lead:0,need:.85,score:.6},normal:{name:`Fair`,note:`The way it was meant`,lives:5,shot:1,heal:1,warn:1,rate:1,lead:0,need:1,score:1},hard:{name:`Hard`,note:`They aim where you are going`,lives:4,shot:1.15,heal:1.2,warn:.9,rate:1.25,lead:.7,need:1,score:1.5},brutal:{name:`Brutal`,note:`Pests shoot back as they pop, and the heart dodges`,lives:3,shot:1.28,heal:1.3,warn:.85,rate:1.4,lead:1,need:1,revenge:1,dodge:1,score:2.2}},i={dust:{name:`Dust`,note:`Straight and quick`,col:`#FFE9A8`,unlock:null},wide:{name:`Fan`,note:`Three darts, short reach`,col:`#8FE3FF`,unlock:`grove`},strong:{name:`Needle`,note:`Slow, heavy, goes through`,col:`#FF9A5C`,unlock:`resin`},homing:{name:`Burrs`,note:`They find the pests for you`,col:`#A8F08A`,unlock:`hollow`}},a={none:{name:`Nothing`,note:`Just wings`,unlock:0},tooth:{name:`Sweet tooth`,note:`A full seed takes a quarter less amber`,unlock:3},thorn:{name:`Thorn`,note:`Seeds drill twice as deep`,unlock:7},bell:{name:`Little bell`,note:`You hear the heart beat sooner`,unlock:12},patch:{name:`Patch`,note:`One free bump in every place`,unlock:18},moth:{name:`Moonlight`,note:`Moonflowers last twice as long`,unlock:25}},o={snip:{hp:1,r:.55,s:100},puffer:{hp:4,r:.75,s:250},patcher:{hp:2,r:.5,s:200},warden:{hp:4,r:.7,s:300},lobber:{hp:4,r:.7,s:250},borer:{hp:5,r:.6,s:400},glim:{hp:2,r:.55,s:200},spinner:{hp:7,r:.8,s:450},bobbin:{hp:4,r:.55,s:250},jar:{hp:6,r:.8,s:400}},e=e=>({rot:0,beat:6,x:0,y:7.2,...e}),c={grove:[e({s:`lump`,a:[3.6],beat:0,x:5,p:[],say:`first`}),e({s:`bean`,a:[4.6,2.5],beat:0,x:-4,p:[[`snip`,3.2,2,3]]}),e({s:`tall`,a:[2.4,4.9],x:4,p:[[`snip`,3,3,2]],say:`beat`}),e({s:`twin`,a:[2.9,3.4],h:[[`at`,[0,3],1],[`at`,[0,-3],1]],x:0,beat:7,p:[[`snip`,3.4,2,3],[`puffer`,7,1,5]]}),e({s:`lump`,a:[4.4],h:[[`bob`,[0,1.7,1.1],2]],x:-3,p:[[`lobber`,6,1,3],[`snip`,3,3,4]],say:`apples`}),e({s:`arch`,a:[4.6,1.9],h:[[`at`,[0,1.2],2]],x:2,beat:5.5,p:[[`puffer`,6,2,2],[`snip`,3,2,5]]}),e({s:`cross`,a:[4.9,1.6],h:[[`at`,[0,0],2]],x:-2,beat:5.5,p:[[`lobber`,5,2,2],[`snip`,2.5,3,3]]}),e({s:`stack`,a:[3.7,1.35],h:[[`slide`,[2.2,0,.7],2]],x:0,beat:5,p:[[`puffer`,6,1,2],[`lobber`,6,1,4],[`snip`,3,3,1]]})],resin:[e({s:`slab`,a:[2.3,5.2],shut:[2.4,1.5],x:5,p:[[`warden`,5,1,3]],say:`shutter`}),e({s:`step`,a:[4.6,2.2],shut:[2.2,1.4],h:[[`at`,[1.6,-1.6],2]],x:-4,p:[[`patcher`,4,1,2],[`snip`,3,2,4]],say:`patcher`}),e({s:`fork`,a:[4.9,1.5],shut:[2.2,1.4],h:[[`at`,[-1.8,0],2]],x:1,p:[[`warden`,5,2,2],[`lobber`,5,1,4]]}),e({s:`twinslab`,a:[1.5,5.3,3],h:[[`at`,[-3,1.8],1],[`at`,[3,-1.8],1]],shut:[2.4,1.2],x:0,p:[[`patcher`,4,2,2],[`puffer`,6,1,5]]}),e({s:`dam`,a:[5.9,2.5],shut:[2,1.4],h:[[`slide`,[3.6,0,.5],2]],x:0,y:6.4,p:[[`warden`,5,2,2],[`patcher`,5,1,4],[`snip`,3,2,3]]}),e({s:`icicle`,a:[4.8,5.4],shut:[2,1.3],h:[[`at`,[0,2.2],2]],x:3,beat:5,p:[[`lobber`,5,2,2],[`warden`,5,1,3]]}),e({s:`honey`,a:[5.2,1.5],shut:[1.9,1.3],h:[[`at`,[0,0],3]],x:-3,beat:5,p:[[`patcher`,3.5,2,1],[`puffer`,5,1,3],[`snip`,3,2,4]]}),e({s:`gate`,a:[5.2,1.7],shut:[1.8,1.2],h:[[`bob`,[0,3.2,.8],3]],x:0,beat:5,p:[[`warden`,4,2,1],[`lobber`,5,1,2],[`patcher`,5,1,3]]})],hollow:[e({s:`lump`,a:[3.9],rot:.42,x:0,p:[[`glim`,4,2,3]],say:`turns`}),e({s:`bean`,a:[5,2.2],rot:-.5,h:[[`at`,[0,0],2]],x:3,p:[[`glim`,4,1,2],[`snip`,3,2,3]]}),e({s:`ring`,a:[4.6,1.8],rot:.55,h:[[`at`,[0,0],2]],x:-2,p:[[`borer`,6,1,3]],say:`borer`}),e({s:`star`,a:[5,1.5,3],rot:.5,h:[[`at`,[0,0],2]],x:2,beat:5.5,p:[[`borer`,7,1,2],[`glim`,4,2,4]]}),e({s:`gap`,a:[4.7,2],rot:-.8,shut:[2.4,1],h:[[`at`,[0,0],2]],x:0,beat:5.5,p:[[`patcher`,4,2,2],[`glim`,4,1,3],[`snip`,3,2,5]]}),e({s:`eggs`,a:[2.5,2.7],rot:.45,h:[[`at`,[-2.7,0],1],[`at`,[2.7,0],1],[`at`,[0,0],1]],x:0,beat:5,p:[[`borer`,6,1,2],[`puffer`,6,1,4]]}),e({s:`spiral`,a:[5,1],rot:.6,h:[[`at`,[0,0],3]],x:-2,beat:5,p:[[`glim`,3.5,2,1],[`warden`,5,1,3],[`borer`,8,1,5]]}),e({s:`ring`,a:[5.1,2.1],rot:-.7,shut:[2.2,1],h:[[`orbit`,[1,1.4],3]],x:1,beat:5,p:[[`borer`,6,2,1],[`patcher`,5,1,3],[`glim`,4,1,2]]})],root:[e({s:`double`,a:[5.2,1.1,2.8,1],rot:.5,h:[[`at`,[0,0],2]],x:0,p:[[`bobbin`,7,1,3]],say:`rings`}),e({s:`comb`,a:[5.2,1],rot:0,h:[[`slide`,[3.4,0,.7],2]],x:2,p:[[`spinner`,7,1,2],[`patcher`,5,1,4]]}),e({s:`star`,a:[5.3,1.2,5],rot:.7,h:[[`at`,[0,0],2]],x:-2,beat:5.5,p:[[`spinner`,7,1,2],[`glim`,4,2,3]],say:`moon`,moon:1}),e({s:`eggs`,a:[2.3,3.6],rot:-.55,h:[[`at`,[-3.6,0],1],[`at`,[3.6,0],1]],shut:[2.1,1],x:0,beat:5,p:[[`bobbin`,7,1,2],[`borer`,6,1,4]],moon:1}),e({s:`gap`,a:[5.2,2.6],rot:1,h:[[`at`,[0,0],3]],x:1,beat:5,p:[[`jar`,8,1,2],[`spinner`,8,1,4]],moon:1,say:`jar`}),e({s:`double`,a:[5.4,1.3,2.9,1.1],rot:-.7,shut:[2,1],h:[[`at`,[0,0],3]],x:-1,beat:5,p:[[`spinner`,6,2,1],[`patcher`,4,1,3]],moon:1}),e({s:`cross`,a:[5.6,1.5],rot:.8,h:[[`orbit`,[2.6,1.2],3]],x:2,beat:4.6,p:[[`jar`,7,1,1],[`bobbin`,7,1,3],[`glim`,4,1,2]],moon:1}),e({s:`spiral`,a:[5.5,1.05],rot:-.75,shut:[2,.9],h:[[`at`,[0,0],3]],x:0,beat:4.6,p:[[`spinner`,6,1,1],[`borer`,6,1,2],[`warden`,5,1,3]],moon:1})],sky:[e({s:`lump`,a:[4],rot:.5,drift:[7,2,.35],h:[[`at`,[0,0],2]],p:[[`snip`,2.4,4,1],[`glim`,4,1,3]],say:`drift`}),e({s:`arch`,a:[5,2],rot:-.55,drift:[8,1,.3],h:[[`at`,[0,1.2],2]],shut:[2.2,1],p:[[`warden`,5,2,2],[`puffer`,6,1,3]]}),e({s:`eggs`,a:[2.4,4.4],rot:.4,drift:[4,1.5,.4],h:[[`at`,[-4.4,0],1],[`at`,[0,0],1],[`at`,[4.4,0],1]],beat:5,p:[[`bobbin`,7,1,2],[`snip`,3,3,3]],moon:1}),e({s:`gap`,a:[5,2.3],rot:1.2,drift:[7,1.4,.3],h:[[`at`,[0,0],3]],beat:5,p:[[`spinner`,7,1,2],[`patcher`,4,2,1]],moon:1}),e({s:`icicle`,a:[5,5],rot:.3,drift:[8,1,.4],shut:[1.9,1],h:[[`bob`,[0,1.8,1.2],3]],beat:4.8,p:[[`lobber`,4.5,2,1],[`borer`,6,1,3]],moon:1}),e({s:`double`,a:[5.4,1.2,2.9,1.1],rot:.9,drift:[6,1,.35],h:[[`at`,[0,0],3]],beat:4.6,p:[[`jar`,7,1,2],[`spinner`,7,1,1],[`snip`,3,3,2]],moon:1}),e({s:`star`,a:[5.5,1.4,4],rot:-.9,drift:[7,1.2,.4],shut:[1.9,.9],h:[[`at`,[0,0],3]],beat:4.4,p:[[`warden`,4,2,1],[`bobbin`,7,1,2],[`glim`,4,1,3]],moon:1}),e({s:`spiral`,a:[5.6,1.15],rot:.95,drift:[6,1,.4],h:[[`orbit`,[.8,1.4],4]],beat:4.4,p:[[`spinner`,6,1,1],[`borer`,6,1,2],[`jar`,8,1,4],[`patcher`,5,1,3]],moon:1})]},l={grove:`grader`,resin:`quill`,hollow:`weevil`,root:`quill2`,sky:`frostfan`},u={grove:`press`,resin:`damkeeper`,hollow:`grandfather`,root:`boilerman`,sky:`greatheart`},d={grader:`The Grader`,press:`Old Press`,quill:`Quill`,damkeeper:`The Dam Keeper`,weevil:`The Weevil`,grandfather:`The Grandfather`,quill2:`Quill, again`,boilerman:`The Boilerman`,frostfan:`The Frost Fan`,greatheart:`The Great Heart`},f=[`grader`,`press`,`quill`,`damkeeper`,`weevil`,`grandfather`,`quill2`,`boilerman`,`frostfan`,`greatheart`],p=(e,t,n,r)=>[e,t,n,r],m=[p(`first`,`First bite`,`Break your first wall`,e=>e.walls>=1),p(`w25`,`Healthy appetite`,`Break 25 walls`,e=>e.walls>=25),p(`w100`,`Second breakfast`,`Break 100 walls`,e=>e.walls>=100),p(`w400`,`Third breakfast`,`Break 400 walls`,e=>e.walls>=400),p(`p100`,`Pest control`,`Pop 100 pests`,e=>e.kills>=100),p(`p1000`,`Pest manager`,`Pop 1,000 pests`,e=>e.kills>=1e3),p(`p5000`,`Pest department`,`Pop 5,000 pests`,e=>e.kills>=5e3),p(`clean10`,`Tidy`,`Land 10 clean seeds`,e=>e.clean>=10),p(`clean100`,`Very tidy`,`Land 100 clean seeds`,e=>e.clean>=100),p(`long10`,`From over there`,`Land 10 seeds from 11 metres or more`,e=>e.long>=10),p(`long75`,`From way over there`,`Land 75 long seeds`,e=>e.long>=75),p(`row5`,`In a row`,`Land 5 seeds running without a miss`,e=>e.bestRow>=5),p(`row15`,`In a long row`,`Land 15 seeds running`,e=>e.bestRow>=15),p(`row40`,`Never wastes a seed`,`Land 40 seeds running`,e=>e.bestRow>=40),p(`m4`,`Humming`,`Reach a times 4 chain`,e=>e.bestMult>=4),p(`m8`,`Whole choir`,`Reach a times 8 chain`,e=>e.bestMult>=8),p(`skew`,`Shish kebab`,`One seed through 3 pests`,e=>e.bestSkewer>=3),p(`eat100`,`Bottomless`,`Eat 100 square metres of amber`,e=>e.eaten>=100),p(`eat2k`,`Still hungry`,`Eat 2,000 square metres of amber`,e=>e.eaten>=2e3),p(`graze`,`Close shave`,`Brush past 200 shots`,e=>e.graze>=200),p(`catch`,`Boomerang`,`Catch a seed that bounced off a shutter`,e=>e.catches>=1),p(`borrow`,`Borrowed tunnel`,`Win through a tunnel something else dug`,e=>e.borrowed>=1),p(`moon`,`Lunch by moonlight`,`Break 10 walls in moon form`,e=>e.moonWalls>=10),...w.map(e=>p(`b_`+e,{grove:`Pressed on`,resin:`Dam good`,hollow:`About time`,root:`Let off steam`,sky:`Breakfast`}[e],`Beat ${d[u[e]]}`,t=>t.boss[u[e]]>0)),p(`quill`,`After you`,`Beat Quill both times`,e=>e.boss.quill>0&&e.boss.quill2>0),p(`secrets`,`Nosy`,`Find the hidden apple in all five places`,e=>Object.keys(e.secret).length>=5),p(`hard`,`Hard shell`,`Finish on Hard`,e=>e.finish.hard||e.finish.brutal),p(`brutal`,`Unreasonable`,`Finish on Brutal`,e=>e.finish.brutal),p(`one`,`One sitting`,`Finish with one credit`,e=>e.oneCredit>0),p(`perfect`,`Not a scratch`,`Clear a whole place without being hit`,e=>e.perfectZones>=1),p(`perfect5`,`Untouchable`,`Clear five places without being hit`,e=>e.perfectZones>=5),p(`rush`,`In a rush`,`Finish the boss rush`,e=>e.rush>0),p(`rush8`,`In a real rush`,`Finish the boss rush under 9 minutes`,e=>e.rush>0&&e.rush<540),p(`attack`,`Three busy minutes`,`Score 150,000 in Score attack`,e=>e.attack>=15e4),p(`loop`,`Round again`,`Reach the second lap of Endless`,e=>e.loop>=1),p(`coop`,`Family outing`,`Beat a boss with two players`,e=>e.coopBoss>=1)],{sin:h,cos:g,PI:_,min:v,max:y,abs:b,hypot:x,floor:S,atan2:C,sqrt:t}=Math,T=_*2,E=(e,t,n)=>e<t?t:e>n?n:e,D=.2;80*D/2,80*D/2;var O=(e,t,n,r,i=.5)=>{let a=b(e)-n+i,o=b(t)-r+i;return x(y(a,0),y(o,0))+v(y(a,o),0)-i},k=(e,t,n)=>x(e,t)-n,A=(e,t,n=.5)=>{let r=E(.5+.5*(t-e)/n,0,1);return t*(1-r)+e*r-n*r*(1-r)},j={lump:(e,t,[n])=>k(e,t*1.04,n+.35*h(C(t,e)*3+1)),bean:(e,t,[n,r])=>A(k(e+n*.45,t-.5,r),k(e-n*.45,t+.5,r),1.4),tall:(e,t,[n,r])=>O(e+.5*h(t*.7),t,n,r,2),twin:(e,t,[n,r])=>v(k(e,t-r,n),k(e,t+r,n)),arch:(e,t,[n,r])=>y(b(x(e,t+1)-n*.72)-r,-t-2.6),cross:(e,t,[n,r])=>A(O(e,t,n,r,.8),O(e,t,r,n,.8),1),stack:(e,t,[n,r])=>v(O(e+.6,t-3.5,n,r,1),O(e-.4,t,n+.5,r,1),O(e+.3,t+3.5,n,r,1)),slab:(e,t,[n,r])=>O(e+.3*h(t*1.3),t,n,r,.8),step:(e,t,[n,r])=>A(O(e-1.6,t+1.8,n*.62,r,.7),O(e+1.7,t-1.8,n*.62,r,.7),.8),fork:(e,t,[n,r])=>v(O(e+2.6,t,2,4.9,1),O(e-.6,t-3.4,n*.8,r,.7),O(e-.6,t+3.4,n*.8,r,.7)),twinslab:(e,t,[n,r,i])=>v(O(e-i,t,n,r,.8),O(e+i,t,n,r,.8)),dam:(e,t,[n,r])=>O(e,t-.1*e*e*.4+.6,n,r,1),icicle:(e,t,[n,r])=>y(b(e)-n*E((t+r)/(r*1.6),0,1)-.2,b(t)-r),honey:(e,t,[n,r])=>{let i=O(e,t,n,n*.92,1.2),a=9;for(let n=0;n<6;n++){let i=n/6*T+.5;a=v(a,k(e-3.2*g(i),t-3*h(i),r*.62))}return y(i,-a)},gate:(e,t,[n,r])=>v(O(e+n*.66,t,r,5,.7),O(e-n*.66,t,r,5,.7),O(e,t-3.2,n*.8,r*.95,.7)),ring:(e,t,[n,r])=>b(x(e,t)-n+r)-r,star:(e,t,[n,r,i])=>{let a=C(t,e),o=x(e,t),s=T/i,c=b((a%s+s*1.5)%s-s/2);return A(k(e,t,r*1.7),y(o*h(c)-r*(1.15-o/n*.45),o-n),.8)},gap:(e,t,[n,r])=>y(b(x(e,t)-n+r)-r,e>0?1-b(t):-9),eggs:(e,t,[n,r])=>v(k(e-r,t,n),k(e+r,t,n),k(e,t,r>3?n*+(r>4):n*.9)),spiral:(e,t,[n,r])=>{let i=x(e,t),a=n*.5,o=((i/a-C(t,e)/T)%1+1)%1;return o=b(o-.5)*a,y(o-r*.72,i-n)},double:(e,t,[n,r,i,a])=>{let o=C(t,e),s=x(e,t);return v(y(b(s-n+r)-r,.8-b((o+_)%T-_)*s),y(b(s-i+a)-a,.7-(_-b(o))*s))},comb:(e,t,[n,r])=>{let i=O(e,t,n,.9,.6);for(let n=-2;n<=2;n++)i=v(i,O(e-n*2.3,t-(n%2?2.4:-2.4),r*.62,2.6,.5));return i},cage:(e,t,[n,r,i])=>v(b(x(e,t)-n+r)-r,k(e,t,i)),small:(e,t,[n])=>k(e,t,n),none:()=>9},ee={at:e=>()=>[e[0],e[1]],bob:e=>t=>[e[0],e[1]*h(t*e[2])],slide:e=>t=>[e[0]*h(t*e[2]),e[1]],orbit:e=>t=>[e[0]*g(t*e[1]),e[0]*h(t*e[1])]},M=class{constructor(){this.d=new Float32Array(6400),this.h=new Float32Array(6400),this.on=!1,this.x=0,this.y=7,this.a=0,this.va=0,this.hearts=[],this.row=0,this.rev=0,this.reach=5}build(e,t){Object.assign(this,{on:!0,x:e.x||0,y:e.y??7.2,x0:e.x||0,y0:e.y??7.2,a:e.rot?t()*T:0,va:e.rot||0,t:0,o:e,grow:1,flush:0,beat:e.beat||0,bt:(e.beat||0)*.6,ring:-1,warn:0,dead:0,heat:0,rate:1,cool:0});let n=e.h||[[`at`,[0,0],1]];this.hearts=n.map(([e,t,n],r)=>({f:ee[e](t),hp:n,max:n,r:.72,on:!0,u:0,v:0,open:1,st:r*.9,flash:0,x:0,y:0})),this.shut=e.shut||null;let r=j[e.s],i=t()*9,a=t()*9,o=[];for(let e of this.hearts)for(let t=0;t<14;t+=.35)o.push(e.f(t));let s=0,c=0;for(let t=0;t<80;t++)for(let n=0;n<80;n++){let l=(n+.5)*D-8,u=(t+.5)*D-8,d=.16*h(l*2.1+i+h(u*1.3))+.13*h(u*2.7+a+h(l*1.7)),f=r(l,u,e.a)+d;for(let e of o)f=y(f,1-x(l-e[0],u-e[1]));let p=y(b(l)-8+.5,b(u)-8+.5);f=y(f,p);let m=E(.5-f/.4,0,1);this.h[t*80+n]=m,this.d[t*80+n]=0,m>.5&&(s=y(s,x(l,u)),c+=D*D)}return this.reach=s,this.area=c,this.rev++,this.place(0),this}local(e,t){let n=g(this.a),r=h(this.a),i=e-this.x,a=t-this.y;return[i*n+a*r,-i*r+a*n]}world(e,t){let n=g(this.a),r=h(this.a);return[this.x+e*n-t*r,this.y+e*r+t*n]}place(e){for(let e of this.hearts)[e.u,e.v]=e.f(this.t+e.st*0),[e.x,e.y]=this.world(e.u,e.v)}at(e,t){if(!this.on)return 0;let n=g(this.a),r=h(this.a),i=e-this.x,a=t-this.y,o=(i*n+a*r+8)/D-.5,s=(-i*r+a*n+8)/D-.5;if(o<0||s<0||o>=79||s>=79)return 0;let c=o|0,l=s|0,u=o-c,d=s-l,f=this.d,p=l*80+c;return(f[p]*(1-u)+f[p+1]*u)*(1-d)+(f[p+80]*(1-u)+f[p+80+1]*u)*d}eat(e,t,n,r){let[i,a]=this.local(e,t),o=(i+8)/D-.5,s=(a+8)/D-.5,c=n/D,l=0,u=y(0,S(o-c)),d=v(79,S(o+c)+1),f=y(0,S(s-c)),p=v(79,S(s+c)+1);for(let e=f;e<=p;e++)for(let t=u;t<=d;t++){let n=x(t-o,e-s)/c;if(n>1)continue;let i=e*80+t,a=this.d[i];if(a<=0)continue;let u=v(a,r*(1.25-n));this.d[i]=a-u,l+=u}return l>0&&this.rev++,l*D*D}fill(e,t,n,r){let[i,a]=this.local(e,t),o=(i+8)/D-.5,s=(a+8)/D-.5,c=n/D,l=0;for(let e=y(0,S(s-c));e<=v(79,s+c+1);e++)for(let t=y(0,S(o-c));t<=v(79,o+c+1);t++){if(x(t-o,e-s)>c)continue;let n=e*80+t,i=v(y(0,this.h[n]-this.d[n]),r);this.d[n]+=i,l+=i}return l>0&&this.rev++,l*D*D}step(e,t,n){this.t+=e,this.a+=this.va*e,this.grow>0&&(this.grow-=e);let r=this.row*20;this.row=this.row+1&3;let i=(this.grow>0?2.4:this.flush>0?2.6:t*this.rate)*e*4,a=this.grow>0;this.flush>0&&(this.flush-=e);let o=this.d,s=this.h,c=0,l=0;for(let n=r;n<r+20;n++)for(let r=0;r<80;r++){let u=n*80+r,d=s[u];if(l+=o[u],d<=.02||o[u]>=d)continue;let f=(r?o[u-1]:0)+(r<79?o[u+1]:0)+(n?o[u-80]:0)+(n<79?o[u+80]:0),p=d>.9&&r%6==2&&n%6==3;p&&f<1.15?(o[u]=v(d,o[u]+e*4*.5*t*2),c=1):(a||f>(o[u]>.02||p?.5:this.left<.45?.9:1))&&(o[u]=v(d,o[u]+i*(a?1:.35+f*.3)),c=1)}c&&this.rev++,this.acc=(this.acc||0)+l,this.row===0&&(this.left=this.acc*D*D/this.area,this.acc=0,this.rate=this.left<.35?4:this.left<.6?2.2:1),this.place(e)}mass(){let e=0;for(let t of this.d)e+=t;return e*D*D}},{sin:N,cos:P,PI:te,min:n,max:re,abs:ie,hypot:ae,atan2:r,sign:F,floor:I}=Math,se=te*2,ce=(e,t,n)=>e<t?t:e>n?n:e,le=(e,t,n=1)=>[`at`,[e,t],n],ue=class{constructor(e,t){this.mini=t,this.phase=-1,this.t=0,this.pt=0,this.trans=0,this.q=[],this.x=0,this.y=7.2,this.look=0,this.charge=0,this.hurtT=0,this.phases=this.plan(e),this.next(e)}later(e,t){this.q.push({t:e,f:t})}tell(e,t,n,r,i,a=`heavy`){e.e(`tell`,{x:t,y:n,d:r*e.D.warn,k:a,b:1}),this.charge=1,this.later(r*e.D.warn,()=>i.call(this))}next(e){this.phase++,this.pt=0,this.q.length=0;let t=this.phases[this.phase];for(let t of e.shots)t.on&&(t.on=!1,e.e(`puff`,{x:t.x,y:t.y}));e.beams.length=0,e.slabs.length=0;for(let t of e.walls)t.on=!1;t.walls.forEach((t,n)=>{let r=e.walls[n];r.build({beat:6.5,x:0,y:7.2,...t},()=>e.rnd()),r.free=!0}),this.pats=t.pats.map(([e,t,n,r])=>({k:e,ev:t,t:n,o:r||{},n:0})),this.phase&&(this.trans=1.5,e.e(`phase`,{n:this.phase,x:this.x,y:this.y,id:this.id}),e.e(`tear`,{x:this.x,y:this.y,n:this.phase}),this.turnPhase?.(e)),this.place(e,0)}onHit(e,t,n){if(this.hurtT=1,n.fake)e.e(`fooled`,{x:n.x,y:n.y}),e.shatter(t);else if(e.walls.some(e=>e.on&&e.hearts.some(e=>e.on&&!e.fake)))t.hearts.some(e=>e.on)?(t.flush=.9,t.bt=0,t.ring=-1,t.va&&(t.va*=-1.1),e.e(`flush`,{x:t.x,y:t.y})):e.shatter(t);else{for(let t of e.walls)t.on&&e.shatter(t);this.phase+1<this.phases.length?(e.slow=.5,this.next(e)):e.bossDown()}}step(e,t){if(this.t+=t,this.hurtT=re(0,this.hurtT-t*2),this.charge=re(0,this.charge-t*1.4),this.place(e,t),this.trans>0){this.trans-=t;return}this.pt+=t;for(let e of this.q)e.t-=t;let n=this.q.filter(e=>e.t<=0);this.q=this.q.filter(e=>e.t>0);for(let e of n)e.f();let r=e.D.rate*(1+e.loop*.12);for(let n of this.pats)n.t-=t*r,n.t<=0&&(n.t=n.ev,n.n++,this.fire(e,n.k,n.o,n.n))}place(e,t){}core(e){for(let t of e.walls)if(t.on){for(let e of t.hearts)if(e.on&&!e.fake)return e}return this}fire(e,t,n,r){let i=this.core(e),a=e.nearest(i.x,i.y);switch(t){case`fan`:this.tell(e,i.x,i.y,.7,()=>{let t=this.core(e);e.fan(t.x,t.y,n.n||5,n.sp||.2,n.v||7.5,n.k??1)});break;case`ring`:this.tell(e,i.x,i.y,.7,()=>{let t=this.core(e);e.ringOf(t.x,t.y,n.n||14,n.v||4.6,0,e.rnd()*se,n.gap?I(e.rnd()*(n.n||14)):-1)});break;case`spiral`:this.tell(e,i.x,i.y,.7,()=>{let t=r%2?1:-1,i=e.rnd()*se;for(let r=0;r<(n.n||18);r++)this.later(r*.11,()=>{let a=this.core(e);for(let o=0;o<(n.arms||2);o++)e.shot(a.x,a.y,i+t*r*.3+o/(n.arms||2)*se,n.v||5,0);e.e(`eshot`,{x:a.x,y:a.y,k:0})})});break;case`lob`:this.tell(e,i.x,i.y,.7,()=>{for(let t=0;t<(n.n||3);t++)this.later(t*.22,()=>{let r=this.core(e);e.lob(r.x+(n.dx||0),r.y+(n.dy||0),ce(a.x+(t-((n.n||3)-1)/2)*3,-18,18))})});break;case`rain`:for(let t=0;t<(n.n||5);t++){let r=ce(a.x+(t-((n.n||5)-1)/2)*3.4+e.rn(-.8,.8),-18.5,18.5);e.fall(r,n.k??3,.85+t*.12)}break;case`slam`:{let t=ce(a.x,-15.5,15.5);e.slab({x0:t-(n.w||2.5),x1:t+(n.w||2.5),y0:0,y1:14.4,warn:n.warn||1.25,on:.34,k:`slam`,eats:26}),e.e(`tell`,{x:t,y:12,d:1,k:`slam`});break}case`jets`:{let t=e.rn(-3,3);for(let n=-2;n<=2;n++){let i=n*7.4+t+(r%2?3.7:0);ie(i)<19&&e.slab({x0:i-.75,x1:i+.75,y0:0,y1:14.4,warn:1.05,on:1,k:`steam`,eats:8,up:n%2?1:-1})}break}case`rows`:{let t=ce(a.y,2.5,12);e.slab({x0:-20,x1:20,y0:t-.7,y1:t+.7,warn:1.05,on:.7,k:`steam`,flat:1,up:r%2?1:-1});break}case`beam`:{let t={get x(){return t.b.core(e).x},get y(){return t.b.core(e).y},b:this},i=n.n||2,a=e.rnd()*se,o=r%2?1:-1;for(let r=0;r<i;r++)e.beam({src:t,a:a+r/i*se,va:(n.va||.5)*o*(n.split&&r%2?-.6:1),on:n.on||3.2,warn:1,len:n.len||26,from:.8,eats:7,w:.28,k:n.k||`beam`});break}case`pest`:{let t=0;for(let n of e.foes)n.on&&t++;if(t<(n.max||3))for(let t=0;t<(n.n||1);t++)e.spawn(n.k,(n.k,{}));break}case`gust`:e.gust(r%2?1:-1,n.v||8);break;case`tide`:e.tideT=r%2?n.h||4:0,e.e(r%2?`tideup`:`tidedown`,{x:0,y:1});break;case`roll`:{let t=r%2?1:-1;this.tell(e,-t*18,3,.7,()=>{for(let r=0;r<(n.n||3);r++)this.later(r*.55,()=>{e.shot(-t*19,3+r*.8,0,0,2,{vx:t*(6+r*.8)*e.D.shot,vy:7,g:11,bn:5,r:.42}),e.e(`lob`,{x:-t*18,y:3})})});break}case`moon`:{let t=e.picks.find(e=>!e.on);if(t){let n=ce(a.x+e.rn(-6,6),-15,15);Object.assign(t,{on:!0,k:`moon`,x:n,y:11,y0:e.rn(4,10),t:0,vy:0,w:0}),e.e(`supply`,{x:n,y:t.y0,k:`moon`})}break}default:this[t]?.(e,n,r)}}},de=(e,t)=>class extends ue{get id(){return e}plan(e){return t.plan(e)}place(e,n){t.place?.call(this,e,n)}turnPhase(e){t.turnPhase?.call(this,e)}dash(e,n,r){t.dash?.call(this,e,n,r)}dart(e,n){return t.dart?.call(this,e,n)}},fe=(e,t,n,r)=>{let i=e.walls[t];i.on&&(i.x=n,i.y=r)},pe={grader:de(`grader`,{plan:()=>[{walls:[{s:`arch`,a:[4.4,1.8],h:[le(0,1.3,1)],beat:7}],pats:[[`roll`,4.2,2,{n:2}]]},{walls:[{s:`lump`,a:[3.7],h:[[`bob`,[0,1,1],2]]}],pats:[[`roll`,4.6,1.5,{n:3}],[`lob`,5.5,3,{n:2}]]}],place(e,t){this.x=8*N(this.t*.32),this.y=7.6,fe(e,0,this.x,this.y)}}),press:de(`press`,{plan:()=>[{walls:[{s:`lump`,a:[4.2],h:[le(0,0,1)],beat:7}],pats:[[`slam`,4.6,2.4],[`lob`,6,4,{n:2}]]},{walls:[{s:`stack`,a:[3.8,1.4],h:[[`slide`,[2,0,.8],2]]}],pats:[[`slam`,4.4,2],[`fan`,5,3.4,{n:5}],[`pest`,5,2,{k:`snip`,max:2}]]},{walls:[{s:`cross`,a:[5.2,1.7],rot:.35,h:[le(0,0,2)],beat:5.5}],pats:[[`slam`,3.6,1.6],[`ring`,5.4,3,{n:14}],[`rain`,6.5,4.5,{n:4,k:2}]]}],place(e,t){this.y=7.4+.5*N(this.t*.7),this.x=(this.phase>1?4:2)*N(this.t*.25),fe(e,0,this.x,this.y)}}),quill:de(`quill`,{plan:()=>[{walls:[{s:`small`,a:[2],beat:0,x:8}],pats:[[`fan`,2.8,1.6,{n:3,sp:.16,v:8}]]},{walls:[{s:`small`,a:[2.2],beat:0,x:8}],pats:[[`fan`,2.6,1.4,{n:3,sp:.16,v:8.5}],[`dash`,5,3]]},{walls:[{s:`small`,a:[2.35],beat:0,rot:1,x:8}],pats:[[`ring`,4,2,{n:12,v:5}],[`dash`,4,2.6],[`fan`,3,1.2,{n:5,sp:.15,v:8}]]}],place(e,t){this.k=(this.k||0)+t*(this.dsh>0?3.2:1),this.dsh>0&&(this.dsh-=t);let n=this.k*.44,r=11.5*P(n),i=7.3+3.9*N(n*2);this.vx=t?(r-this.x)/t:0,this.x=r,this.y=i,fe(e,0,r,i)},dash(e){this.tell(e,this.x,this.y,.7,()=>{this.dsh=.75,e.e(`dash`,{x:this.x,y:this.y})},`dash`)}}),damkeeper:de(`damkeeper`,{plan:()=>[{walls:[{s:`slab`,a:[2.4,4.2],h:[[`bob`,[0,1.8,.9],2]],shut:[2.4,1.2],y:8.6}],pats:[[`tide`,5.2,2,{h:3.4}],[`fan`,4.4,3,{n:4}]]},{walls:[{s:`twinslab`,a:[1.6,4,3.1],h:[le(-3.1,1,1),le(3.1,-1,1)],shut:[2.2,1.2],y:8.8}],pats:[[`tide`,5,1.5,{h:4.2}],[`rain`,3.6,2,{n:4}],[`pest`,5,2,{k:`patcher`,max:2}]]},{walls:[{s:`dam`,a:[5.8,2.6],h:[[`slide`,[3.4,0,.6],3]],shut:[2,1.1],y:9.4,beat:5.4}],pats:[[`tide`,4.6,1.4,{h:5}],[`fan`,4,2.4,{n:7,sp:.22}],[`rain`,4.4,3,{n:5}]]}],place(e,t){this.x=5*N(this.t*.22),this.y=8.8,e.walls[0].on&&fe(e,0,this.x,e.walls[0].o.y)}}),weevil:de(`weevil`,{plan:()=>[{walls:[{s:`small`,a:[2.2],beat:0,x:-15}],pats:[[`fan`,3.6,2,{n:3}]]},{walls:[{s:`small`,a:[2.5],beat:0,x:-15,h:[le(0,0,2)]}],pats:[[`ring`,4.6,2,{n:12}],[`dash`,5.2,3],[`pest`,6,3,{k:`glim`,max:1}]]}],place(e,t){this.tr||(this.tr=Array.from({length:260},(e,t)=>[-10-t*.1,7]),this.k=0),this.k+=t*(this.dsh>0?2.2:1),this.dsh>0&&(this.dsh-=t);let n=this.k*.38,r=14.5*N(n),i=7.2+3.6*N(n*3+.5),a=this.tr,[o,s]=a[0],c=ae(r-o,i-s);for(;c>=.1;)o+=(r-o)/c*.1,s+=(i-s)/c*.1,a.unshift([o,s]),a.pop(),c=ae(r-o,i-s);this.x=r,this.y=i,this.segs=Array.from({length:7},(e,t)=>a[6+t*15]);let l=a[129];if(fe(e,0,l[0],l[1]),t)for(let t of e.players)for(let n=0;n<7;n++)ae(t.x-this.segs[n][0],t.y-this.segs[n][1])<.95&&e.hurt(t,`bump`)},dash(e){this.tell(e,this.x,this.y,.7,()=>{this.dsh=1.1,e.e(`dash`,{x:this.x,y:this.y})},`dash`)},dart(e,t){if(this.segs?.some(e=>ae(e[0]-t.x,e[1]-t.y)<.85))return e.e(`clank`,{x:t.x,y:t.y}),!0}}),grandfather:de(`grandfather`,{plan:()=>[{walls:[{s:`ring`,a:[4.5,1.8],rot:.4,h:[le(0,0,2)],beat:7}],pats:[[`beam`,7,2.5,{n:1,va:.55,on:3.6}],[`pest`,5,2,{k:`snip`,max:2}]]},{walls:[{s:`gap`,a:[4.8,2.1],rot:-.7,h:[le(0,0,2)],beat:6}],pats:[[`beam`,7,1.6,{n:2,va:.5,on:3.8,split:1}],[`ring`,5.2,4,{n:12,v:4.2}]]},{walls:[{s:`ring`,a:[5,2.2],rot:.95,h:[[`orbit`,[.75,1],2]],shut:[2.8,.8],beat:5.4}],pats:[[`beam`,6.4,1.4,{n:2,va:.42,on:3.6}],[`spiral`,6.4,4.6,{n:14}],[`pest`,5,2.5,{k:`glim`,max:2}]]}],place(e,t){this.x=this.phase?3*N(this.t*.2):0,this.y=7.2,fe(e,0,this.x,this.y)}}),quill2:de(`quill2`,{plan:()=>{let e={s:`small`,a:[2.1],beat:0,x:-8};return[{walls:[{s:`small`,a:[2.1],beat:0,x:8},e],pats:[[`fan`,2.6,1.4,{n:3,sp:.16,v:8.5}]]},{walls:[{s:`small`,a:[2.3],beat:0,rot:1,x:8},e],pats:[[`fan`,2.6,1.4,{n:5,sp:.15,v:8}],[`dash`,4.6,3]]},{walls:[{s:`small`,a:[2.4],beat:0,rot:1.2,x:8},e,{...e,a:[1.9]}],pats:[[`spiral`,5,2,{n:14}],[`dash`,4,2.6],[`fan`,3.2,1.2,{n:3,v:9}]]}]},place(e,t){this.k=(this.k||0)+t*(this.dsh>0?3.2:1),this.dsh>0&&(this.dsh-=t);let n=this.k*.46,r=(e,t)=>[11.5*P(e+t),7.3+3.9*N((e+t)*2)];[this.x,this.y]=r(n,0),fe(e,0,this.x,this.y);for(let t of[1,2])if(e.walls[t].on){for(let n of e.walls[t].hearts)n.fake=!0;fe(e,t,...r(n,t===1?te:te/2))}},dash(e){this.tell(e,this.x,this.y,.7,()=>{this.dsh=.75,e.e(`dash`,{x:this.x,y:this.y})},`dash`)}}),boilerman:de(`boilerman`,{plan:()=>{let e=(e,t,n,r,i)=>({s:`small`,a:[r],x:e,y:t,h:[le(0,0,n)],shut:i,rot:.4});return[{walls:[e(-9.5,8,1,2.3,null),e(0,9.4,1,2.3,null),e(9.5,8,1,2.3,null)],pats:[[`jets`,5.4,2.4],[`fan`,4.4,3.6,{n:4}],[`moon`,24,8]]},{walls:[e(-6.5,8,2,2.7,[2.2,1]),e(6.5,8,2,2.7,[2.2,1])],pats:[[`rows`,4.6,2],[`ring`,5.4,3.4,{n:14}],[`moon`,24,5],[`pest`,7,2,{k:`spinner`,max:1}]]},{walls:[{s:`double`,a:[5.2,1.2,2.9,1.1],rot:.7,h:[le(0,0,3)],beat:5}],pats:[[`jets`,5.2,1.6],[`spiral`,6,3,{n:16,arms:3}],[`fan`,4.6,4,{n:5}],[`moon`,20,6]]}]},place(e,t){if(this.x=this.phase===2?4*N(this.t*.25):0,this.y=7.4,this.phase===2)fe(e,0,this.x,this.y);else for(let t of e.walls)t.on&&(t.y=t.y0+.7*N(this.t*.8+t.x0))}}),frostfan:de(`frostfan`,{plan:()=>[{walls:[{s:`ring`,a:[4.4,1.7],rot:1.1,h:[le(0,0,2)],shut:[1.7,.9]}],pats:[[`gust`,7,2.4],[`rain`,3.4,2,{n:5}]]},{walls:[{s:`star`,a:[5.2,1.5,4],rot:-1.2,h:[le(0,0,2)],shut:[1.6,.8],beat:5.4}],pats:[[`gust`,6.4,2,{v:10}],[`fan`,4.2,1.6,{n:6}],[`ring`,5.4,3.6,{n:14}],[`pest`,5,2.6,{k:`snip`,max:3}]]}],place(e,t){this.x=7*N(this.t*.27),this.y=7.4,fe(e,0,this.x,this.y)}}),greatheart:de(`greatheart`,{plan:()=>[{walls:[{s:`double`,a:[5.6,1.3,3,1.1],rot:.6,h:[le(0,0,3)],beat:6}],pats:[[`fan`,4.4,2,{n:6}],[`ring`,5.4,3.6,{n:16}],[`pest`,5,2,{k:`snip`,max:3}],[`moon`,26,9]]},{walls:[{s:`lump`,a:[3.2],rot:.8,h:[le(0,0,2)],shut:[2.2,1]},{s:`lump`,a:[3.2],rot:-.8,h:[le(0,0,2)],shut:[2.2,1]}],pats:[[`beam`,7,2,{n:2,va:.45,on:3.2}],[`spiral`,6,4,{n:14}],[`jets`,6.6,5.4],[`moon`,24,6]]},{walls:[{s:`star`,a:[5.6,1.6,5],rot:.9,h:[le(0,0,3)],shut:[2,.9],beat:4.8}],pats:[[`slam`,5.6,2],[`ring`,4.8,3,{n:18,gap:1}],[`gust`,8,5],[`fan`,4.4,1.6,{n:7}],[`moon`,22,6]]},{walls:[{s:`cage`,a:[7.4,.85,2.7],rot:.5,h:[le(0,0,3)],beat:5.6}],pats:[[`ring`,4.2,2,{n:14,v:3.4,gap:1}],[`fan`,5,3.6,{n:3,v:6}],[`beam`,8,5,{n:1,va:.5,on:2.6,len:7}]]}],turnPhase(e){this.t=0},place(e,t){let n=this.phase;if(n===0||n===2)this.x=5*N(this.t*.24),this.y=7.2+(n?.8*N(this.t*.5):0),fe(e,0,this.x,this.y);else if(n===1)this.x=0,this.y=7.2,fe(e,0,8.5*P(this.t*.3),7.2+2.4*N(this.t*.6)),fe(e,1,-8.5*P(this.t*.3),7.2-2.4*N(this.t*.6));else{this.x=((e,t,n)=>e+(t-e)*n)(this.x,0,t*3),this.y=7.2,fe(e,0,0,7.2);for(let n of e.players){let e=ae(n.x,n.y-7.2)||1;if(this.trans>0||e>6.9){let r=this.trans>0?1-Math.exp(-t*5):1,i=e>6.6?5:e<3?4:e;n.x+=(n.x/e*i-n.x)*r,n.y+=(7.2+(n.y-7.2)/e*i-n.y)*r,this.trans>0&&(n.inv=re(n.inv,.8))}}}}})},me=1/120,{sin:L,cos:he,PI:ge,min:_e,max:ve,abs:ye,hypot:be,atan2:R,sign:xe,floor:Se,sqrt:Ce}=Math,z=ge*2,B=(e,t,n)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n,H=s,we=(e,t)=>Array.from({length:e},t),Te=(e,t,n)=>{let r=(t-e)%z;return r>ge&&(r-=z),r<-ge&&(r+=z),e+B(r,-n,n)},Ee=class{constructor(e){this.o=e,this.D=oe[e.diff],this.seed=(e.seed||1)*7919+13,this.W=40,this.H=14.4,this.hw=20,this.vw=e.vw||25.6,this.ev=[],this.time=0,this.score=0,this.chain=0,this.chainT=0,this.mult=1,this.lives=this.D.lives,this.continues=e.continues||0,this.used=0,this.over=!1,this.won=!1,this.freeze=0,this.slow=0,this.loop=e.loop||0,this.rushI=0,this.rushT=0,this.zoneHits=0,this.upT=H.upEvery*.55,this.wave=-1,this.phase=`intro`,this.pt=0,this.row=0,this.wind=0,this.windT=0,this.tide=-1,this.tideT=-1,this.dim=0,this.camx=0,this.attackT=180,this.secretHits=0,this.stat={walls:0,kills:0,clean:0,long:0,bestRow:0,bestMult:1,bestSkewer:0,eaten:0,graze:0,catches:0,borrowed:0,moonWalls:0,hits:0,misses:0,perfectZones:0,coopBoss:0,secret:{},boss:{},seeds:0,shots:0},this.walls=[new M,new M,new M],this.darts=we(96,()=>({on:!1})),this.shots=we(420,()=>({on:!1})),this.foes=we(20,()=>({on:!1})),this.seeds=we(4,()=>({on:!1})),this.picks=we(5,()=>({on:!1})),this.beams=[],this.slabs=[],this.drops=[],this.buckets=[],this.players=Array.from({length:e.players},(t,n)=>({i:n,x:-9-n*1.5,y:7.5-n*1.8,vx:0,vy:0,face:1,turn:1,sap:0,inv:1.5,cool:0,wp:e.weapon||`dust`,lvl:1,moon:0,eat:0,shield:+(e.charm===`patch`),in:{},lp:!1,still:0})),e.mode===`rush`?(this.zoneI=0,this.enter(0,!0),this.phase=`rushgap`,this.pt=2):this.enter(e.zone||0,!0)}rnd(){return this.seed=this.seed*1664525+0x3c6ef35f>>>0,this.seed/4294967296}rn(e,t){return e+(t-e)*this.rnd()}e(e,t={}){this.ev.push([e,t])}get zone(){return w[this.zoneI]}get Z(){return ne[this.zone]}get boss(){return this.B}lo(e){let t=this.Z;return ve(t.lo+t.bend*e*e,this.tide>0?this.tide+.5:0)}hi(e){let t=this.Z;return t.hi-t.bend*e*e}enter(e,t){this.zoneI=e,this.phase=`intro`,this.pt=t?2.4:2,this.wave=-1,this.zoneHits=0,this.hzT=6,this.B=null,this.clear(),this.buckets=this.zone===`hollow`?[{x:-8.5,L:6.2,w:.95,p:0,amp:.75},{x:8.5,L:7.4,w:.82,p:2,amp:.7}].map(e=>({...e,bx:e.x,by:8,r:.85})):[];for(let e of this.players)this.o.charm===`patch`&&(e.shield=1);this.secret={x:[-17.6,17.4,-17.2,17.2,0][e],y:[11.6,11.8,4.2,10.6,1.6][e],hp:12,on:!this.stat.secret[w[e]],flash:0},this.e(`zone`,{zone:this.zone,loop:this.loop}),this.o.fromRest&&t&&(this.wave=4)}clear(){for(let e of[this.shots,this.darts])for(let t of e)t.on=!1;for(let e of this.foes)e.on=!1;this.beams.length=this.slabs.length=0,this.tideT=-1,this.tide=-1,this.wind=0,this.windT=0,this.windK=0}nearest(e,t){let n=this.players[0],r=1e9;for(let i of this.players){let a=be(i.x-e,i.y-t);a<r&&(r=a,n=i)}return n}add(e){let t=e*this.mult*this.D.score;return this.score+=Math.round(t/10)*10,t}link(e=1){this.chain+=e,this.chainT=H.chain;let t=_e(8,1+Se(this.chain/4));t>this.mult&&(this.mult=t,this.e(`mult`,{k:t}),this.stat.bestMult=ve(this.stat.bestMult,t))}startWave(){this.wave++;let e=c[this.zone][this.wave],t=this.walls[0];for(let e of this.walls)e.on=!1;t.build(e,()=>this.rnd()),t.beat=e.beat*(this.o.loop?.85:1);for(let e of this.players)e.sap=_e(e.sap,.5);this.phase=`wave`,this.pt=0,this.pests=e.p.map(([e,t,n,r])=>({k:e,ev:t,m:n+ +!!this.loop,t:r})),this.moonT=e.moon?7:1e9,this.other=0,this.mine=0,this.e(`wave`,{i:this.wave,x:t.x,y:t.y}),e.say&&this.e(`say`,{k:e.say})}wallsStep(e){let t=H.heal*this.Z.heal*this.D.heal;for(let n of this.walls){if(!n.on)continue;let r=n.o;r.drift&&!n.free&&(n.x=n.x0+r.drift[0]*L(n.t*r.drift[2]),n.y=n.y0+r.drift[1]*L(n.t*r.drift[2]*1.7)),n.step(e,t),n.px!==void 0&&n.t>.1?(n.cvx=V(n.cvx||0,B((n.x-n.px)/e,-12,12),.2),n.cvy=V(n.cvy||0,B((n.y-n.py)/e,-12,12),.2)):n.cvx=n.cvy=0,n.px=n.x,n.py=n.y;for(let t of n.hearts)if(t.on){if(t.flash=ve(0,t.flash-e*4),n.shut&&!n.blade){let[r,i]=n.shut,a=(n.t+t.st)%(r+i),o=a<r;o!==t.op&&(t.op=o,this.e(o?`open`:`shut`,{x:t.x,y:t.y})),t.open+=B(+!!o-t.open,-e*7,e*7),t.soon=o?r-a:0}else n.blade||(t.open=1,t.op=!0);if(this.D.dodge&&n.shut===null&&this.phase===`wave`){let r=this.nearest(t.x,t.y);r.sap>=1&&ye(r.y-t.y)<.5&&(t.dg=(t.dg||0)+e,t.dg>1.6&&(t.dg=0,n.va=-n.va||.5,this.e(`dodge`,{x:t.x,y:t.y})))}}if(n.beat&&n.grow<=0){let t=H.beatWarn*this.D.warn+(this.o.charm===`bell`?.4:0);if(n.bt+=e,n.bt>n.beat-t&&!n.warn&&(n.warn=1,this.e(`beatwarn`,{x:n.x,y:n.y,d:t})),n.heat=n.warn?B((n.bt-n.beat+t)/t,0,1):ve(0,n.heat-e*1.4),n.bt>=n.beat&&(n.bt=0,n.warn=0,n.ring=0,this.e(`beat`,{x:n.x,y:n.y})),n.ring>=0){let t=n.ring;n.ring+=e*H.beatSpeed;for(let e of this.players)if(e.inv<=0){for(let r of n.hearts)if(r.on){let i=be(e.x-r.x,e.y-r.y);if(i>t-.3&&i<n.ring+.3){let t=0;for(let r=0;r<8;r++)n.at(e.x+he(r*ge/4)*H.beatReach,e.y+L(r*ge/4)*H.beatReach)>.5&&t++;t>=2&&this.hurt(e,`beat`)}}}n.ring>11&&(n.ring=-1)}}}}heartHit(e,t,n){let r=!n.touch,i=ye(n.x-n.x0)>11;t.flash=1,t.hp--,this.link(4),this.row++,this.stat.bestRow=ve(this.stat.bestRow,this.row),r&&this.stat.clean++,i&&this.stat.long++,this.add(1500+(r?700:0)+(i?500:0)+_e(2e3,this.row*100)),this.freeze=.09,this.e(`heartHit`,{x:t.x,y:t.y,clean:r,far:i,last:t.hp<=0,row:this.row}),e.eat(t.x,t.y,1.9,1),t.hp<=0&&(t.on=!1,this.e(`heartOut`,{x:t.x,y:t.y})),this.B?this.B.onHit(this,e,t):e.hearts.every(e=>!e.on)?this.walls.every(t=>t===e||!t.on)?this.waveDone(e):this.shatter(e):(e.flush=.9,e.ring=-1,e.bt=0,e.va&&(e.va*=-1.12),this.e(`flush`,{x:e.x,y:e.y}))}shatter(e){this.e(`shatter`,{w:e,x:e.x,y:e.y}),e.on=!1}waveDone(e){this.stat.walls++,this.players.some(e=>e.moon>0)&&this.stat.moonWalls++,this.other>this.mine*1.2&&this.other>.8&&this.stat.borrowed++,this.shatter(e);for(let e of this.foes)e.on&&this.kill(e,`wall`);for(let e of this.shots)e.on&&(e.on=!1,this.e(`puff`,{x:e.x,y:e.y}));this.beams.length=0,this.slow=.35,this.phase=`gap`,this.pt=1.9,this.e(`waveClear`,{i:this.wave,score:this.score})}move(e,t){let n=e.in,r=n.x||0,i=n.y||0,a=!!n.fire;if(n.tx!=null){let t=n.tx-e.x,a=n.ty-e.y,o=be(t,a);if(o>.03){let e=_e(1,o/.55);r=t/o*e,i=a/o*e}else r=i=0}let o=be(r,i);o>1&&(r/=o,i/=o);let s=0,c=0,l=0;for(let t of this.walls)if(t.on){let n=ve(t.at(e.x+r*.3,e.y+i*.3),t.at(e.x,e.y),.8*t.at(e.x-.6,e.y),.8*t.at(e.x+.6,e.y),.8*t.at(e.x,e.y+.6),.8*t.at(e.x,e.y-.6));n>s&&(s=n,n>.25&&(c=t.cvx||0,l=t.cvy||0))}let u=_e(H.speed*(a&&n.tx==null?H.steady:1),s>.25?H.amberSpeed*(e.moon>0?1.8:1):99),d=r*u,f=i*u,p=H.speed/H.rise*t,m=(e,n)=>ye(n)<ye(e)||e*n<0?n+(e-n)*Math.exp(-t/.022):(ye(e)<ye(n)*.42&&(e=n*.42),e+B(n-e,-p,p));e.vx=m(e.vx,d),e.vy=m(e.vy,f);let h=e.moon>0?.3:1;e.x+=(e.vx+this.wind*h+(e.pullx||0)+c)*t,e.y+=(e.vy+(e.pully||0)+l)*t,e.pullx=e.pully=0;let g=this.players.length>1?[ve(-this.hw+.7,this.camx-this.vw/2+.6),_e(this.hw-.7,this.camx+this.vw/2-.6)]:[-this.hw+.7,this.hw-.7];e.x=B(e.x,g[0],g[1]),e.y=B(e.y,this.lo(e.x),this.hi(e.x)),(!a||n.tx!=null)&&ye(r)>.25&&!(a&&e.lock)&&(e.face=r>0?1:-1),e.lock=a,e.turn+=B(e.face-e.turn,-t*2/H.turn,t*2/H.turn),e.inv>0&&(e.inv-=t),e.moon>0&&(e.moon-=t,e.moon<=0&&this.e(`moonEnd`,{x:e.x,y:e.y}));let _=0,v=0,y=H.chewR*(e.moon>0?1.6:1);for(let n of this.walls)if(n.on&&n.grow<=.2){let a=o>.05?r/ve(o,.01):e.face,s=o>.05?i/ve(o,.01):0,c=n.eat(e.x+a*.3,e.y+s*.3,y,H.chewRate*t*(e.moon>0?2:1));_+=c,v+=c/B(n.area/26,.4,1)}if(e.eat=V(e.eat,+(_>0),1-Math.exp(-t*14)),_>0){this.mine+=_,this.stat.eaten+=_;let t=H.sapNeed*this.D.need*(this.o.charm===`tooth`?.75:1);e.sap<1&&(e.sap+=v/t,e.sap>=1&&(e.sap=1,this.e(`ready`,{x:e.x,y:e.y,i:e.i}))),this.chT=(this.chT||0)+_,this.chT>.35&&(this.chT=0,this.add(10),this.chain&&(this.chainT=ve(this.chainT,1)),this.e(`crumb`,{x:e.x+e.face*.5,y:e.y,i:e.i}))}e.cool-=t,a&&e.cool<=0&&!this.over&&this.shoot(e);let b=!!n.launch;b&&!e.lp&&(e.want=.14),e.lp=b,e.want>0&&(e.want-=t,e.sap>=1?(e.want=0,this.launch(e)):e.want<=0&&this.e(`empty`,{x:e.x,y:e.y}))}shoot(e){let t=e.face,n=e.x+t*.75,r=e.y-.02,i=e.wp,a=e.lvl,o=e.moon>0;e.cool+=H.shotEvery*(i===`strong`?2.2:i===`homing`?1.25:1),e.cool<0&&(e.cool=0),this.stat.shots++;let s=(a,o)=>{let s=this.darts.find(e=>!e.on);s&&Object.assign(s,{on:!0,x:n,y:r+(o.dy||0),vx:t*he(a)*H.shotSpeed*(o.v||1),vy:L(a)*H.shotSpeed*(o.v||1),d:o.d||1,life:o.life||.62,k:o.k||i,home:o.home||0,pierce:o.p||0,seen:null,i:e.i})};if(i===`dust`)s(0,{dy:0,d:1}),a>1&&s(0,{dy:.22,d:.5}),a>2&&s(0,{dy:-.22,d:.5});else if(i===`wide`){let e=a+2;for(let t=0;t<e;t++)s((t-(e-1)/2)*.16,{d:.62,life:.42})}else if(i===`strong`)s(0,{d:2.4+a*.6,p:1+a,v:1.25,life:.7});else for(let e=0;e<1+ +(a>1);e++)s((e?-.3:.3)*(this.stat.shots%2?1:-1),{d:.8+a*.15,home:1,v:.8,life:.95});o&&(s(.12,{d:1,k:`dust`}),s(-.12,{d:1,k:`dust`})),this.e(`fire`,{k:i,x:n,y:r,i:e.i})}launch(e){let t=this.seeds.find(e=>!e.on);t&&(e.sap=0,Object.assign(t,{on:!0,x:e.x+e.face*.7,y:e.y,x0:e.x,vx:e.face*H.seedSpeed,vy:0,left:H.seedDrill*(this.o.charm===`thorn`?2:1)*(e.moon>0?3:1),touch:!1,n:0,i:e.i,t:0,back:0}),e.vx-=e.face*5,this.stat.seeds++,this.e(`launch`,{x:t.x,y:t.y,f:e.face,i:e.i}))}trace(e){let t=H.seedDrill*(this.o.charm===`thorn`?2:1)*(e.moon>0?3:1),n=e.x+e.face*.7,r=0;for(;ye(n)<this.hw+1;){for(let i of this.walls)if(i.on){for(let t of i.hearts)if(t.on&&be(t.x-n,t.y-e.y)<t.r+H.seedR)return{x:n,y:e.y,hit:t,w:i,am:r};if(i.at(n,e.y)>.5&&(t-=.12,r+=.12,t<0))return{x:n,y:e.y,hit:null,w:i,am:r}}n+=e.face*.12}return{x:n,y:e.y,hit:null,w:null,am:r}}seedStep(e,t){if(e.t+=t,e.x+=e.vx*t,e.y+=e.vy*t,e.back){for(let t of this.players)if(be(t.x-e.x,t.y-e.y)<1.15){e.on=!1,t.sap=1,this.stat.catches++,this.add(500),this.link(1),this.e(`catch`,{x:e.x,y:e.y});return}}for(let n of this.walls)if(n.on){for(let t of n.hearts)if(t.on&&!e.back&&be(t.x-e.x,t.y-e.y)<t.r+H.seedR){if(t.open<.45||n.grow>0){e.vx*=-.62,e.back=1,t.flash=.5,this.row=0,this.e(`bounce`,{x:e.x,y:e.y}),this.say1(`bounce`);return}e.on=!1,this.heartHit(n,t,e);return}let r=n.at(e.x+xe(e.vx)*.2,e.y);if(r>.5&&(e.left-=ye(e.vx)*t,r>.7&&(e.touch=!0),e.back||n.eat(e.x,e.y,.46,.6),e.left<0)){e.on=!1,this.row=0,this.stat.misses++,n.fill(e.x,e.y,1.7,1),this.e(`swallow`,{x:e.x,y:e.y}),this.say1(`swallow`);return}}for(let t of this.foes)t.on&&be(t.x-e.x,t.y-e.y)<t.r+.45&&(e.n++,this.kill(t,`seed`),this.stat.bestSkewer=ve(this.stat.bestSkewer,e.n));(ye(e.x)>this.hw+1.5||e.t>6)&&(e.on=!1,e.back||(this.row=0,this.stat.misses++,this.e(`miss`,{x:e.x,y:e.y})))}say1(e){this.said||={},this.said[e]||(this.said[e]=1,this.e(`say`,{k:e}))}dartStep(e,t){if(e.life-=t,e.life<=0){e.on=!1;return}if(e.home){let n=null,r=9;for(let t of this.foes)if(t.on&&!t.hid){let i=be(t.x-e.x,t.y-e.y);i<r&&(r=i,n=t)}if(n){let r=be(e.vx,e.vy),i=Te(R(e.vy,e.vx),R(n.y-e.y,n.x-e.x),t*9);e.vx=he(i)*r,e.vy=L(i)*r}}e.x+=e.vx*t,e.y+=e.vy*t;let n=e.x,r=e.y;for(let t of this.foes)if(t.on&&!t.hid&&t!==e.seen&&be(t.x-n,t.y-r)<t.r+.16){if(t.k===`warden`&&xe(t.fc)!==xe(e.vx)&&ye(t.fc)>.3){e.on=!1,this.e(`clank`,{x:n,y:r});return}if(this.hit(t,e.d),e.pierce-->0)e.seen=t;else{e.on=!1;return}}let i=this.secret;if(i.on&&be(i.x-n,i.y-r)<.75)e.on=!1,i.hp-=e.d,i.flash=1,this.e(`ping`,{x:n,y:r}),i.hp<=0&&(i.on=!1,this.stat.secret[this.zone]=1,this.add(5e3),this.drop(i.x,i.y,`life`),this.e(`secret`,{x:i.x,y:i.y}));else if(this.B?.dart&&this.B.dart(this,e))e.on=!1;else{for(let t of this.walls)if(t.on&&t.grow<=.3){for(let i of t.hearts)if(i.on&&be(i.x-n,i.y-r)<i.r+.1){if(e.on=!1,i.flash=ve(i.flash,.25),this.e(`ping`,{x:n,y:r}),t.left<.4)for(let e of this.players)e.sap<1&&(e.sap=_e(.99,e.sap+.012));this.say1(`ping`);return}if(t.at(n,r)>.5){let i=t.eat(n+e.vx*.006,r,H.chipR*(e.k===`strong`?1.35:1),H.shotChip*e.d*(e.k===`strong`?1.4:1));this.mine+=i,e.on=!1,this.chain&&(this.chainT=ve(this.chainT,.8)),this.e(`chip`,{x:n,y:r});return}}(ye(n)>this.hw+1||r<0||r>this.H)&&(e.on=!1)}}hurt(e,t){if(!(e.inv>0||this.over||this.o.god||e.moon>0&&t!==`crush`)){if(e.shield>0)e.shield=0,e.inv=H.inv,this.e(`patch`,{x:e.x,y:e.y});else{e.inv=H.inv,this.stat.hits++,this.zoneHits++,this.lives--,e.lvl>1&&e.lvl--,this.chain=0,this.mult>1&&this.e(`chainBreak`),this.mult=1,this.freeze=.12,this.slow=.3,this.e(`hurt`,{x:e.x,y:e.y,why:t,i:e.i});for(let t of this.shots)t.on&&be(t.x-e.x,t.y-e.y)<4.5&&(t.on=!1,this.e(`puff`,{x:t.x,y:t.y}));this.lives<=0?this.o.mode===`attack`?(this.lives=1,this.attackT=_e(this.attackT,ve(1,this.attackT-15)),this.lives=this.D.lives,this.e(`say`,{k:`hurt`})):(this.over=!0,this.phase=`over`,this.pt=0,this.e(`over`)):this.e(`say`,{k:this.lives===1?`last`:`hurt`})}}}carryOn(){this.over=!1,this.used++,this.continues--,this.lives=this.D.lives,this.score=0,this.mult=1,this.chain=0;for(let e of this.players)e.inv=3;for(let e of this.shots)e.on=!1;this.beams.length=0,this.phase=this.B?`boss`:this.walls.some(e=>e.on)?`wave`:`gap`,this.phase===`gap`&&(this.pt=1)}shot(e,t,n,r,i=0,a={}){let o=this.shots.find(e=>!e.on);return o?(r*=this.D.shot*(1+this.loop*.08),Object.assign(o,{on:!0,x:e,y:t,vx:he(n)*r,vy:L(n)*r,k:i,r:[.2,.13,.3,.18,.46][i],t:0,g:i===2?9:i===3?5:0,sp:0,curl:0,gz:0,bn:0,life:12,...a}),o):null}aim(e,t,n=0,r=this.nearest(e,t)){let i=this.D.lead*(n?_e(1.2,be(r.x-e,r.y-t)/(n*this.D.shot)):0);return R(B(r.y+r.vy*i*.7,1,13.4)-t,r.x+r.vx*i*.7-e)}fan(e,t,n,r,i,a=1,o=this.aim(e,t,i)){for(let s=0;s<n;s++)this.shot(e,t,o+(s-(n-1)/2)*r,i,a);this.e(`eshot`,{x:e,y:t,k:a})}ringOf(e,t,n,r,i=0,a=this.rnd()*z,o=-1){for(let s=0;s<n;s++)(o<0||s!==o&&s!==(o+1)%n)&&this.shot(e,t,a+s/n*z,r,i);this.e(`eshot`,{x:e,y:t,k:i})}lob(e,t,n,r=2){let i=1.15+ye(n-e)*.03,a=9*this.D.shot,o=this.nearest(e,t),s=this.shot(e,t,0,0,r);s&&(s.g=a,s.vx=(n-e)/i,s.vy=(o.y-t+.5*a*i*i)/i,this.e(`lob`,{x:e,y:t}))}shotStep(e,t){if(e.t+=t,e.g&&(e.vy-=e.g*t),e.curl){let n=R(e.vy,e.vx)+e.curl*t,r=be(e.vx,e.vy);e.vx=he(n)*r,e.vy=L(n)*r}if(e.x+=(e.vx+this.wind*.35)*t,e.y+=e.vy*t,e.x<-this.hw-1.5||e.x>this.hw+1.5||e.y<-1||e.y>this.H+4||e.t>e.life)e.on=!1;else if(e.bn>0&&e.y<this.lo(e.x)-.3&&e.vy<0&&(e.vy=ye(e.vy)*.86,e.bn--,this.e(`thud`,{x:e.x,y:e.y})),e.k===3&&e.y<this.lo(e.x)-.5)e.on=!1,this.e(`splat`,{x:e.x,y:e.y});else for(let t of this.players){let n=be(t.x-e.x,t.y-e.y);if(n<e.r+(t.moon>0?1:H.hitR)){e.on=!1,t.moon>0?(this.add(50),this.link(.2),this.e(`pollen`,{x:e.x,y:e.y})):this.hurt(t,`shot`);return}n<e.r+.72&&!e.gz&&t.inv<=0&&(e.gz=1,this.stat.graze++,this.add(20),this.chain&&(this.chainT=ve(this.chainT,1)),this.e(`graze`,{x:(t.x+e.x)/2,y:(t.y+e.y)/2}))}}spawn(e,t={}){let n=this.foes.find(e=>!e.on);if(!n)return null;let r=o[e],i=this.rnd()<.5?-1:1;Object.assign(n,{on:!0,k:e,r:r.r,hp:r.hp*(1+this.loop*.25),t:0,st:0,stT:0,sd:i,x:i*(this.hw+1.2),y:this.rn(3,11.5),vx:0,vy:0,flash:0,fc:-i,a:0,ph:this.rnd()*z,hid:!1,n:0,ax:0,ay:0,mate:null,...t});let a=this.walls.find(e=>e.on);if(e===`puffer`||e===`lobber`||e===`spinner`||e===`jar`){let t=B(this.players[0].x+(this.rnd()<.5?-1:1)*this.rn(5,9),-17,17);a&&ye(t-a.x)<3&&(t=B(a.x+xe(t-a.x||1)*(a.reach+1.5),-17,17)),n.ax=t,n.ay=e===`lobber`?this.rn(9,11.5):e===`jar`?this.rn(4,10):this.rn(3.4,11)}if(e===`borer`&&a&&(n.hid=!0,n.w=a,n.stT=1.2),e===`patcher`&&a&&(n.w=a,n.pa=this.rnd()*z,n.dir=i),e===`bobbin`&&!t.mate){n.y=11.8,n.x=i*(this.hw+1);let e=this.spawn(`bobbin`,{mate:n,x:n.x,y:2.6,sd:i});n.mate=e,n.lead=1,e&&(e.sd=i)}return this.e(`entry`,{x:B(n.x,-19,19),y:n.y,k:e}),n}hit(e,t){e.hp-=t,e.flash=1,this.chainT=ve(this.chainT,1.2),e.hp<=0?this.kill(e):this.e(`hit`,{x:e.x,y:e.y})}kill(e,t){if(!e.on)return;e.on=!1;let n=o[e.k];this.stat.kills++,this.link(1);let r=this.add(n.s*(t===`seed`?2:1));if(this.e(`kill`,{x:e.x,y:e.y,k:e.k,r:e.r,s:r,why:t}),e.k===`glim`){for(let t of this.shots)t.on&&be(t.x-e.x,t.y-e.y)<4&&(t.on=!1,this.add(20),this.e(`pollen`,{x:t.x,y:t.y}));this.e(`light`,{x:e.x,y:e.y});for(let t of this.foes)t.on&&be(t.x-e.x,t.y-e.y)<2.6&&this.hit(t,3)}e.mate&&(e.mate.mate=null),this.D.revenge&&!t&&this.fan(e.x,e.y,1,0,7,0),this.upT<=0&&this.phase!==`gap`&&(this.upT=H.upEvery,this.drop(e.x,e.y,`up`))}drop(e,t,n){let r=this.picks.find(e=>!e.on);r&&(Object.keys(i),Object.assign(r,{on:!0,k:n,x:B(e,-18,18),y:t,t:0,w:Se(this.rnd()*4),vy:1.5}),this.e(`supply`,{x:e,y:t,k:n}))}pickStep(e,t){if(e.t+=t,e.vy=ve(-.75,e.vy-t*2.4),e.y+=e.vy*t,e.k===`moon`&&(e.y=e.y0+.5*L(e.t*1.6)),e.y=ve(e.y,this.lo(e.x)+.4),e.k===`up`&&e.t%1.7<t&&(e.w=(e.w+1)%4),e.t>14)e.on=!1,this.e(`fade`,{x:e.x,y:e.y});else for(let n of this.players){let r=be(n.x-e.x,n.y-e.y);if(r<2.4&&(e.x+=(n.x-e.x)*t*5,e.y+=(n.y-e.y)*t*5),r<1){if(e.on=!1,e.k===`life`)this.lives=_e(9,this.lives+1),this.e(`life`,{x:e.x,y:e.y});else if(e.k===`moon`)n.moon=H.moon*(this.o.charm===`moth`?2:1),n.sap=1,this.e(`moon`,{x:e.x,y:e.y,i:n.i});else{let t=Object.keys(i)[e.w];n.wp===t||n.lvl===1&&0?n.lvl=_e(3,n.lvl+1):n.wp=t,this.add(500),this.e(`upgrade`,{x:e.x,y:e.y,k:t,lvl:n.lvl,i:n.i})}return}}}foeStep(e,t){e.t+=t,e.stT-=t,e.flash=ve(0,e.flash-t*6);let n=this.nearest(e.x,e.y),r=this.D,i=e.w&&e.w.on?e.w:this.walls.find(e=>e.on),a=(n,r,i)=>{let a=1-Math.exp(-t*i);e.x+=(n-e.x)*a,e.y+=(r-e.y)*a},o=(t,n)=>t.inv<=0&&be(t.x-e.x,t.y-e.y)<n;switch(e.k){case`snip`:e.st===0?(e.vx=-e.sd*6.2,e.x+=e.vx*t,e.y+=4.2*he(e.t*2.1+e.ph)*t*1.6,e.fc=xe(e.vx),e.t>1.1&&be(n.x-e.x,n.y-e.y)<8&&e.n<1&&e.stT<=0&&(e.st=1,e.stT=.5,e.n++,this.e(`snipwarn`,{x:e.x,y:e.y}))):e.st===1?(e.fc=xe(n.x-e.x),e.stT<=0&&(e.st=2,e.stT=.75,e.a=this.aim(e.x,e.y,12))):(e.a=Te(e.a,R(n.y-e.y,n.x-e.x),t*1.1),e.x+=he(e.a)*12*r.shot*t,e.y+=L(e.a)*12*r.shot*t,e.stT<=0&&(e.st=0,e.stT=1.5,e.sd=-xe(he(e.a)),e.ph=-e.t*2.1)),ye(e.x)>this.hw+1.8&&e.t>1&&(e.on=!1),e.y=B(e.y,1.2,13.4);break;case`puffer`:a(e.ax+.5*L(e.t*.8+e.ph),e.ay+.6*L(e.t*1.1),1.8),e.fc=xe(n.x-e.x),e.a=B((e.t*r.rate%3.4-2.6)/.8,0,1),e.a>=.98&&!e.st&&(e.st=1,this.ringOf(e.x,e.y,r.revenge?11:8,4.2),this.e(`puffed`,{x:e.x,y:e.y})),e.a<.5&&(e.st=0);break;case`patcher`:{if(!i){e.y+=t*4,e.y>16&&(e.on=!1);break}e.pa+=e.dir*t*.75;let n=e.pa+i.a,r=7.6;for(;r>.8&&i.at(i.x+he(n)*r,i.y+L(n)*r)<.4;)r-=.2;e.rr=V(e.rr??8,r+.32,1-Math.exp(-t*6));let o=i.x+he(n)*e.rr,s=i.y+L(n)*e.rr;e.t<1.3?a(o,s,3):(e.x=o,e.y=s,i.fill(e.x-he(n)*.6,e.y-L(n)*.6,1.25,t*5)>.001&&(e.st=.3)),e.st=ve(0,e.st-t),e.a=n,this.rnd()<t*.12&&(e.dir*=-1);break}case`warden`:{if(!i){a(e.x,16,1),e.y>15&&(e.on=!1);break}let o=i.hearts.find(e=>e.on)||i,s=R(n.y-o.y,n.x-o.x);e.ph=Te(e.ph,s,t*.9),a(o.x+he(e.ph)*(i.reach*.75+2.2),B(o.y+L(e.ph)*4.2,this.lo(e.x)+.3,this.hi(e.x)-.3),1.7),e.fc+=B(xe(n.x-e.x)-e.fc,-t*2.2,t*2.2);let c=e.t*r.rate%3;e.a=B((c-2.3)/.7,0,1),c<e.st&&this.fan(e.x+xe(e.fc)*.5,e.y,1+ +!!r.lead,.14,9,1),e.st=c;break}case`lobber`:{a(e.ax+.3*L(e.t*.6),e.ay+.3*L(e.t*1.3),1.8),e.fc=xe(n.x-e.x);let t=e.t*r.rate%2.5;e.a=B((t-1.9)/.6,0,1),t<e.st&&e.t>1&&this.lob(e.x,e.y+.5,n.x+n.vx*r.lead*.5),e.st=t;break}case`borer`:if(e.st===0){if(!i){e.on=!1;break}e.hid=!0,i.hearts[0];let t=e.ph+e.t*.9,n=i.reach;for(;n>1&&i.at(i.x+he(t)*n,i.y+L(t)*n)<.5;)n-=.2;e.x=i.x+he(t)*ve(.5,n-.7),e.y=i.y+L(t)*ve(.5,n-.7),e.stT<=0&&(e.st=1,e.stT=.85*r.warn,e.a=this.aim(e.x,e.y,14),this.e(`borewarn`,{x:e.x,y:e.y}))}else if(e.st===1)e.stT<=0&&(e.st=2,e.stT=2,e.hid=!1,this.e(`bore`,{x:e.x,y:e.y}));else if(e.st===2){let n=e.x+he(e.a)*14*t,r=e.y+L(e.a)*14*t;e.x=n,e.y=r;for(let n of this.walls)n.on&&(this.other+=n.eat(e.x,e.y,.62,t*30));(e.stT<=0||ye(e.x)>18.6||e.y<this.lo(e.x)-.3||e.y>this.hi(e.x)+.3)&&(e.st=3,e.stT=1.1)}else{if(!i){e.on=!1;break}if(e.stT<=0){let n=R(i.y-e.y,i.x-e.x);e.a=Te(e.a,n,t*5),e.x+=he(e.a)*9*t,e.y+=L(e.a)*9*t,this.other+=i.eat(e.x,e.y,.55,t*26),be(e.x-i.x,e.y-i.y)<2.2&&(e.st=0,e.stT=1.6,e.ph=this.rnd()*z)}}break;case`glim`:{let i=R(n.y-e.y,n.x-e.x),a=be(n.x-e.x,n.y-e.y);e.vx=V(e.vx,he(i)*(a>5?3:-1)+1.3*L(e.t*1.7+e.ph),t*2),e.vy=V(e.vy,L(i)*(a>5?3:-1)+1.3*he(e.t*1.3+e.ph),t*2),e.x+=e.vx*t,e.y=B(e.y+e.vy*t,2,12.6),e.fc=xe(n.x-e.x);let o=e.t*r.rate%2.6;e.a=B((o-1.9)/.7,0,1),o<e.st&&this.fan(e.x,e.y,1,0,6.2,0),e.st=o;break}case`spinner`:{a(e.ax+.4*L(e.t*.7),e.ay+.5*L(e.t),1.6);let n=e.t*r.rate%4.4;if(e.a=B((n-1.1)/.7,0,1),n>1.8&&(e.n-=t,e.n<=0)){e.n=.13,e.ph+=.37*e.sd;for(let t=0;t<2;t++)this.shot(e.x,e.y,e.ph+t*ge,5.2,0);this.e(`eshot`,{x:e.x,y:e.y,k:0})}break}case`bobbin`:if(e.x+=-e.sd*3.1*t,e.y+=L(e.t*1.4+(e.lead?0:2))*1.6*t,ye(e.x)>18.4&&e.t>1.5&&(e.sd=xe(e.x)),e.lead&&e.mate?.on){let n=e.mate,r=e.t%3.6;if(e.a=r<1.4?0:r<2.2?.5:1,e.a===.5&&e.st!==.5&&this.e(`wirewarn`,{x:e.x,y:e.y}),e.a===1&&e.st!==1&&this.e(`wire`,{x:e.x,y:e.y}),e.st=e.a,e.a===1){for(let t of this.players)et(t.x,t.y,e.x,e.y,n.x,n.y)<.3&&this.hurt(t,`wire`);for(let r of this.walls)if(r.on)for(let i=1;i<12;i++)this.other+=r.eat(V(e.x,n.x,i/12),V(e.y,n.y,i/12),.3,t*3)}}else!e.mate&&e.t*r.rate%2<t*r.rate&&this.fan(e.x,e.y,1,0,6,0);break;case`jar`:{a(e.ax,e.ay+.3*L(e.t),1.5),e.fc=xe(n.x-e.x);let r=e.t%5;if(e.a=r<2?0:r<3?.5:1,e.a!==e.st&&(e.a===.5&&this.e(`jarwarn`,{x:e.x,y:e.y}),e.a===1&&this.e(`jar`,{x:e.x,y:e.y}),e.st=e.a),e.a===1){for(let t of this.players){let n=be(e.x-t.x,e.y-t.y);if(n<9&&t.moon<=0){let r=7.5*(1-n/11);t.pullx+=(e.x-t.x)/n*r,t.pully+=(e.y-t.y)/n*r}}for(let n of this.shots)if(n.on){let r=be(e.x-n.x,e.y-n.y);r<7&&(n.vx+=(e.x-n.x)/r*16*t,n.vy+=(e.y-n.y)/r*16*t,r<.8&&(n.on=!1))}}}}if(!e.hid&&e.on)for(let t of this.players)o(t,e.r*.72+H.hitR)&&(t.moon>0?this.kill(e,`moon`):this.hurt(t,`bump`))}beam(e){let t={x:0,y:7,a:0,va:0,len:30,w:.3,warn:.8,on:2,t:0,live:!1,eats:0,k:`beam`,...e};return t.warn*=this.D.warn,this.beams.push(t),this.e(`beamwarn`,{x:t.x,y:t.y}),t}slab(e){let t={x0:-1,x1:1,y0:0,y1:14.4,warn:.9,on:.5,t:0,k:`steam`,eats:0,...e};return t.warn*=this.D.warn,this.slabs.push(t),this.e(`slabwarn`,{x:(t.x0+t.x1)/2,y:(t.y0+t.y1)/2,k:t.k}),t}hazards(e){for(let t of this.beams){t.t+=e,t.a+=t.va*e,t.src&&(t.x=t.src.x,t.y=t.src.y);let n=t.t>t.warn&&t.t<t.warn+t.on;if(n&&!t.live&&this.e(`beam`,{x:t.x,y:t.y}),t.live=n,n){let n=he(t.a),r=L(t.a),i=t.x+n*(t.from||0),a=t.y+r*(t.from||0);for(let e of this.players)et(e.x,e.y,i,a,t.x+n*t.len,t.y+r*t.len)<t.w*.8+H.hitR*.8&&this.hurt(e,`beam`);if(t.eats){for(let i of this.walls)if(i.on)for(let a=1;a<9;a+=.45)this.other+=i.eat(t.x+n*a,t.y+r*a,.42,e*t.eats)}}}this.beams=this.beams.filter(e=>e.t<e.warn+e.on+.25&&(!e.src||e.src.on!==!1));for(let t of this.slabs){t.t+=e;let n=t.t>t.warn&&t.t<t.warn+t.on;if(n&&!t.live&&this.e(`slab`,{x:(t.x0+t.x1)/2,y:(t.y0+t.y1)/2,k:t.k}),t.live=n,n){for(let e of this.players)e.x>t.x0-.1&&e.x<t.x1+.1&&e.y>t.y0-.1&&e.y<t.y1+.1&&this.hurt(e,t.k);if(t.eats){for(let n of this.walls)if(n.on)for(let r=0;r<9;r++)this.other+=n.eat(V(t.x0,t.x1,.5),V(t.y0,t.y1,(r+this.rnd())/9),(t.x1-t.x0)*.45,e*t.eats)}}}this.slabs=this.slabs.filter(e=>e.t<e.warn+e.on+.3);for(let t of this.buckets){t.th=t.amp*L(this.time*t.w+t.p),t.px=t.bx,t.bx=t.x+L(t.th)*t.L,t.by=14.2-he(t.th)*t.L;for(let e of this.players)be(e.x-t.bx,e.y-t.by)<t.r*.8+H.hitR&&this.hurt(e,`bucket`);for(let n of this.walls)n.on&&n.grow<=0&&(this.other+=n.eat(t.bx,t.by,t.r*.8,e*14));for(let e of this.foes)e.on&&!e.hid&&be(e.x-t.bx,e.y-t.by)<t.r+e.r*.5&&this.kill(e,`bucket`);ye(t.th)<.06&&!t.sw&&(t.sw=1,this.e(`swing`,{x:t.bx,y:t.by})),ye(t.th)>.3&&(t.sw=0)}if(this.windT+=e,this.windK){let t=this.windT,n=t>1.1&&t<3.4;this.wind=V(this.wind,n?this.windK:0,e*4),t>4.2&&(this.windK=0)}else this.wind=V(this.wind,0,e*4);if(this.tideT>=0){this.tide=V(this.tide<0?.6:this.tide,this.tideT,1-Math.exp(-e*.9));for(let t of this.players)t.y<this.tide+.55+.01&&this.tideT>.7&&t.y<=this.lo(t.x)+.02&&(t.y+=e*3)}for(let t of this.drops)t.t+=e,t.t>t.warn&&!t.done&&(t.done=1,this.shot(t.x,t.y,-ge/2,t.k===3?3:1,t.k,{g:t.k===3?12:11,bn:+(t.k===2)}),this.e(`dropped`,{x:t.x,y:t.y,k:t.k}));if(this.drops=this.drops.filter(e=>!e.done),this.phase!==`wave`||this.wave<(this.zone===`grove`?4:1)||(this.hzT-=e*this.D.rate,this.hzT>0))return;let t=this.players[0];switch(this.Z.hazard){case`apple`:this.hzT=4.2,this.fall(B(t.x+this.rn(-2,2),-18,18),2);break;case`drip`:this.hzT=3;for(let e=0;e<2;e++)this.fall(B(t.x+this.rn(-5,5)*(e?1:.3),-18,18),3);break;case`bucket`:this.hzT=99;break;case`steam`:{this.hzT=5.5;let e=B(t.x+this.rn(-1.5,1.5),-17,17);this.slab({x0:e-.7,x1:e+.7,y0:0,y1:14.4,warn:1,on:1.1,k:`steam`,eats:9,up:this.rnd()<.5?1:-1});break}case`gust`:this.hzT=9,this.gust(this.rnd()<.5?-1:1)}}fall(e,t,n=.85){let r=t===3?this.hi(e)+.9:13.6;this.drops.push({x:e,y:r,t:0,warn:n*this.D.warn,k:t}),this.e(`dropwarn`,{x:e,y:r,k:t})}gust(e,t=7.5){this.windT=0,this.windK=e*t,this.e(`gustwarn`,{d:e})}startBoss(e,t){this.clear();for(let e of this.walls)e.on=!1;this.phase=`warn`,this.pt=0,this.bossId=e,this.mini=t,this.e(`warn`,{id:e,mini:t}),t||this.drop(this.players[0].x+2,12,`up`)}bossDown(){let e=this.B;this.stat.boss[e.id]=(this.stat.boss[e.id]||0)+1,this.players.length>1&&this.stat.coopBoss++,this.add(e.mini?8e3:2e4);for(let e of this.walls)e.on&&this.shatter(e);for(let e of this.foes)e.on&&this.kill(e,`boss`);for(let e of this.shots)e.on&&(e.on=!1,this.e(`pollen`,{x:e.x,y:e.y}));this.beams.length=this.slabs.length=this.drops.length=0,this.tideT=this.tide>0?0:-1,this.windK=0,this.slow=.8,this.freeze=.2,this.e(`bossDie`,{x:e.x,y:e.y,id:e.id}),this.e(`bossDown`,{id:e.id,mini:e.mini}),e.dead=.001,this.phase=`bossgap`,this.pt=e.mini?3.4:5,!e.mini&&!this.zoneHits&&(this.stat.perfectZones++,this.add(15e3),this.e(`perfect`)),this.o.mode!==`rush`&&this.e(`say`,{k:`${this.zone}_${e.mini?`miniend`:`end`}`})}flow(e){this.pt+=this.phase===`warn`||this.phase===`boss`||this.phase===`wave`?e:-e;let t=this.o;switch(this.phase){case`intro`:this.pt<=0&&this.startWave();break;case`wave`:{let t=this.walls.find(e=>e.on);if(t&&t.grow<=0){for(let t of this.pests)if(t.t-=e*this.D.rate,t.t<=0){t.t=t.ev;let e=0;for(let n of this.foes)n.on&&n.k===t.k&&e++;t.k===`bobbin`&&(e>>=1),e<t.m&&this.spawn(t.k)}}if(this.moonT-=e,this.moonT<=0){this.moonT=24;let e=this.picks.find(e=>!e.on);if(e){let t=B(this.players[0].x+this.rn(-6,6),-16,16);Object.assign(e,{on:!0,k:`moon`,x:t,y:11,y0:this.rn(4,10),t:0,vy:0,w:0}),this.e(`supply`,{x:t,y:e.y0,k:`moon`})}}break}case`gap`:this.pt<=0&&(t.mode===`attack`?(this.wave=this.wave>=7?-1:this.wave,this.startWave()):this.wave===4?(this.phase=`rest`,this.pt=5.2,this.drop(this.players[0].x+3,12,`up`),this.lives<3&&this.drop(this.players[0].x-3,12,`life`),this.e(`rest`),this.e(`say`,{k:this.zone+`_rest`})):this.wave>=7?this.startBoss(u[this.zone],!1):this.startWave());break;case`rest`:this.pt<=0&&this.startBoss(l[this.zone],!0);break;case`warn`:this.pt>2.6&&(this.phase=`boss`,this.pt=0,this.B=new pe[this.bossId](this,this.mini),this.e(`boss`,{id:this.bossId}),this.o.mode!==`rush`&&this.e(`say`,{k:`${this.zone}_${this.mini?`mini`:`boss`}`}));break;case`boss`:this.B.step(this,e);break;case`bossgap`:if(this.B.dead+=e,this.pt<=0){let e=this.B.mini;if(this.B=null,t.mode===`rush`){if(this.rushI++,this.rushI>=f.length)this.phase=`won`,this.won=this.over=!0,this.e(`win`,{rush:1});else{let e=this.rushI>>1;e!==this.zoneI&&this.enter(e),this.phase=`rushgap`,this.pt=1.4}}else e?this.startWave():this.zoneI<4&&!t.practice?this.enter(this.zoneI+1):t.mode===`endless`?(this.loop++,this.enter(0)):(this.phase=`won`,this.won=this.over=!0,this.e(`win`,{}))}break;case`rushgap`:this.pt<=0&&this.startBoss(f[this.rushI],this.rushI%2==0)}}step(e){if(this.freeze>0){this.freeze-=e;return}if(this.slow>0&&(this.slow-=e,e*=.4),this.time+=e,this.over)return;if(this.o.mode===`rush`&&(this.rushT+=e),this.o.mode===`attack`&&(this.attackT-=e,this.attackT<=0)){this.over=!0,this.e(`attackEnd`);return}this.upT-=e,this.chainT-=e,this.chainT<=0&&this.chain>0&&(this.chain=0,this.mult>1&&this.e(`chainBreak`),this.mult=1);for(let t of this.players)this.move(t,e);let t=this.players[0],n=this.players.length>1,r=ve(0,this.hw-this.vw/2),i=B(n?(t.x+this.players[1].x)/2:t.x+t.face*this.vw*.15,-r,r);this.camx=V(this.camx,i,1-Math.exp(-e*3.2));for(let t of this.seeds)t.on&&this.seedStep(t,e);for(let t of this.darts)t.on&&this.dartStep(t,e);for(let t of this.shots)t.on&&this.shotStep(t,e);for(let t of this.foes)t.on&&this.foeStep(t,e);for(let t of this.picks)t.on&&this.pickStep(t,e);this.secret.flash=ve(0,this.secret.flash-e*5),this.wallsStep(e),this.hazards(e),this.flow(e)}};function et(e,t,n,r,i,a){let o=i-n,s=a-r,c=B(((e-n)*o+(t-r)*s)/(o*o+s*s||1),0,1);return be(e-n-o*c,t-r-s*c)}var{sin:tt,cos:nt,PI:rt,min:it,max:at,abs:ot,hypot:st,sign:ct}=Math,lt=(e,t,n)=>e<t?t:e>n?n:e,ut=[[0,0]];for(let e=0;e<12;e++)ut.push([nt(e*rt/6),tt(e*rt/6)]);for(let e=0;e<8;e++)ut.push([.4*nt(e*rt/4),.4*tt(e*rt/4)]);function dt(e,t,n,r){if(r.t=(r.t||0)-1,r.t>0)return r.out;r.t=n.lag||5;let i=r.t/120,a=t.x,o=t.y,s=!1,c=!1,l=0,u=e.walls.filter(e=>e.on),d=u.flatMap(e=>e.hearts.filter(e=>e.on&&!e.fake).map(t=>[e,t])),f=e.picks.find(e=>e.on),p=!1;if(d.length){d.sort((e,n)=>st(e[1].x-t.x,e[1].y-t.y)-st(n[1].x-t.x,n[1].y-t.y));let[n,u]=d[0];r.h&&d.some(e=>e[1]===r.h)&&([n,u]=d.find(e=>e[1]===r.h)),r.h=u;let f=n.cvx||0,m=n.cvy||0;u={...u,x:u.x+f*.12,y:u.y+m*.12},(!r.side||(r.sideT=(r.sideT||0)-i)<=0)&&(r.side=ct(t.x-u.x)||-1,u.x+r.side*7>18.5&&(r.side=-1),u.x+r.side*7<-18.5&&(r.side=1),r.sideT=5);let h=r.side,g=n.o.s===`cage`,_=g?5.2:it(9,n.reach+2);p=n.warn&&n.bt>n.beat-1||n.ring>=0&&n.ring<8;let v=lt(n.o.h?.some(e=>e[0]===`orbit`&&e[1][0]<1.6)?n.y:u.y,e.lo(t.x),e.hi(t.x));if(t.sap<1){if((r.for!==n||(r.zt=(r.zt||0)+i)>4)&&(r.for=n,r.ln=r.for===n&&r.ln||0,r.zt=0,r.inn=!0),r.pick!==r.ln||(r.pt=(r.pt||0)-i)<=0){let i=-1;r.pt=2.5,r.pick=r.ln;for(let a=-4;a<=4;a++){let o=lt(v+a*.95,e.lo(u.x),e.hi(u.x)),s=0;for(let e=.9;e<n.reach+.5;e+=.4)s+=+(n.at(u.x+h*e,o)>.5);(s=it(s,9)-ot(a)*.5-ot(o-t.y)*.4)>i&&(i=s,r.dy=a*.95)}i<1.5&&(r.side=-h,r.sideT=5)}let c=lt(v+(r.dy||0),e.lo(t.x),e.hi(t.x)),l=(t.x-u.x)*h,d=g?5.6:it(_-.6,7.5),f=ot(t.y-c)<.4,m=l<0?_:r.inn?ot(c-v)<.6?1.75:.9:d;l<0&&ot(t.x-u.x)<n.reach+1?(a=u.x+h*_,o=t.y>7.2?12.4:2.6):(o=c,a=f||r.inn===!1?u.x+h*(m+(r.inn?-.9:.9)):t.x,!f&&l>n.reach+.8&&(a=u.x+h*(n.reach+.6)),f&&(r.inn?l<m+.15:l>m-.15)&&(r.inn=!r.inn,r.ln=(r.ln||0)+1,r.zt=0)),p&&(a=u.x+h*(g?4.4:_)),s=t.face===-h&&l>2.2}else{r.ln=0,r.inn=!0;let i=e.trace(t);if(i.hit&&!i.hit.fake&&t.face===-h){let e=u.open>.6&&(!n.shut||u.soon>ot(t.x-u.x)/21+.1);(i.hit!==r.h||e)&&(c=!0)}o=v,a=u.x+h*(i.hit||g?it(_,at(3.5,ot(t.x-u.x))):it(_,7)),g&&(a=u.x+h*4.6);let d=ot(t.y-v)<.35;if(!i.hit&&d&&!p){let e=8;for(;e>1&&n.at(u.x+h*e,v)<.5;)e-=.25;a=u.x+h*(e+.7),ot(t.x-a)<1.2&&(a=u.x+h*(e-1.5))}!d&&ct(t.x-u.x)!==h&&ot(t.x-u.x)<n.reach+1&&(o=t.y>7.2?12.4:2.6),(d||i.hit)&&(l=-h),s=!i.hit&&d&&t.face===-h}r.last=n}else a=0,o=7.5;for(let n of e.foes)n.on&&!n.hid&&ot(n.y-t.y)<.9&&ct(n.x-t.x)===t.face&&ot(n.x-t.x)<13&&(s=!0);let m=e.foes.find(e=>e.on&&!e.hid&&st(e.x-t.x,e.y-t.y)<8);m&&!p&&t.sap<1&&(r.hunt=(r.hunt||0)+i)%6<2.4&&(o=m.y,ct(m.x-t.x)!==t.face&&(l=ct(m.x-t.x))),f&&f.t<12&&!p&&st(f.x-t.x,f.y-t.y)<14&&(f.k!==`moon`||f.t>.4)&&(a=f.x,o=f.y);let h=null,g=1e9,_=[];for(let n of e.shots)n.on&&st(n.x-t.x,n.y-t.y)<9&&_.push([n.x,n.y,n.vx,n.vy,n.r+.5,n.g]);for(let n of e.foes)n.on&&!n.hid&&st(n.x-t.x,n.y-t.y)<8&&_.push([n.x,n.y,n.k===`borer`?nt(n.a)*14:n.vx||0,n.k===`borer`?tt(n.a)*14:0,n.r+.55,0]);for(let t of e.foes)if(t.on&&t.hid&&t.st===1)for(let e=0;e<12;e++)_.push([t.x+nt(t.a)*e*1.3,t.y+tt(t.a)*e*1.3,0,0,1.1,0]);for(let t of e.buckets)_.push([t.bx,t.by,(t.bx-(t.ox??t.bx))/i,0,1.6,0]),t.ox=t.bx;if(e.B?.segs)for(let t of e.B.segs)_.push([t[0],t[1],0,0,1.7,0]);e.B&&/quill/.test(e.B.id);for(let[n,r]of ut){let i=0,s=t.sap<1&&!p;for(let a=1;a<=5;a++){let o=a*.1,s=lt(t.x+n*13*o*.8,-19,19),c=lt(t.y+r*13*o*.8,e.lo(t.x),e.hi(t.x));if(t.moon<=.3&&t.inv<=.2){for(let[e,t,n,r,l,u]of _){let d=st(e+n*o-s,t+r*o-.5*u*o*o-c);d<l?i+=60/a:d<l+.3&&(i+=2/a)}for(let t of e.beams){let e=t.a+t.va*o;et(s,c,t.x+nt(e)*(t.from||0),t.y+tt(e)*(t.from||0),t.x+nt(e)*t.len,t.y+tt(e)*t.len)<.95&&(i+=t.t>t.warn-.5?30/a:4/a)}for(let t of e.slabs)s>t.x0-.6&&s<t.x1+.6&&c>t.y0-.6&&c<t.y1+.6&&(i+=(t.t+o>t.warn-.35?30:9)+14*it(s-t.x0+.6,t.x1+.6-s,c-t.y0+.6,t.y1+.6-c));for(let t of e.foes)t.on&&t.lead&&t.mate?.on&&t.a>0&&et(s,c,t.x,t.y,t.mate.x,t.mate.y)<1.1&&(i+=30/a);if(p)for(let e of u)for(let t=0;t<6;t++)e.at(s+nt(t)*.8,c+tt(t)*.8)>.4&&(i+=5/a)}}let c=t.x+n*13*.16,l=t.y+r*13*.16;(i+=st(a-c,o-l)*(s?1.1:1))<g&&(g=i,h=[n,r])}let[v,y]=h;if(g<40){let e=a-t.x,n=o-t.y;st(e,n)<1.4&&st(v,y)<.5&&(v=lt(e*1.6,-.5,.5),y=lt(n*1.6,-.5,.5)),l&&t.face!==l&&(v=l*.5,s=!1)}return c&&(v=y=0),n.noShoot&&(s=!1),!c&&g>30&&(s&&=!0),r.out={x:v,y,fire:s&&(t.face===(r.side?-r.side:t.face)||!!m),launch:c&&!t.lp}}var ft=1e3,pt=1001,mt=1002,ht=1003,gt=1004,_t=1005,vt=1006,yt=1007,bt=1008,xt=1009,St=1010,Ct=1011,wt=1012,Tt=1013,Et=1014,en=1015,tn=1016,nn=1017,rn=1018,an=1020,on=35902,sn=35899,cn=1021,ln=1022,un=1023,dn=1026,fn=1027,pn=1028,mn=1029,hn=1030,gn=1031,_n=1033,vn=33776,yn=33777,bn=33778,xn=33779,Sn=35840,Cn=35841,wn=35842,Tn=35843,En=36196,er=37492,tr=37496,nr=37488,rr=37489,ir=37490,ar=37491,or=37808,sr=37809,cr=37810,lr=37811,ur=37812,dr=37813,fr=37814,pr=37815,mr=37816,hr=37817,gr=37818,_r=37819,vr=37820,yr=37821,br=36492,xr=36494,Sr=36495,Cr=36283,wr=36284,Tr=36285,Er=36286,ei=2300,ti=2301,ni=2302,ri=2303,ii=2400,ai=2401,oi=2402,si=3200,ci=`srgb`,li=`srgb-linear`,ui=`linear`,di=`srgb`,fi=7680,pi=35044,mi=35048,hi=2e3;function gi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var _i={};function vi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=yi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=yi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bi(...e){let t=e.join(` `);t in _i||(_i[t]=!0,U(...e))}var xi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ci=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wi=Math.PI/180,Ti=180/Math.PI;function Ei(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ci[e&255]+Ci[e>>8&255]+Ci[e>>16&255]+Ci[e>>24&255]+`-`+Ci[t&255]+Ci[t>>8&255]+`-`+Ci[t>>16&15|64]+Ci[t>>24&255]+`-`+Ci[n&63|128]+Ci[n>>8&255]+`-`+Ci[n>>16&255]+Ci[n>>24&255]+Ci[r&255]+Ci[r>>8&255]+Ci[r>>16&255]+Ci[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function ea(e,t,n){return(1-n)*e+n*t}function ta(e){return 2**Math.floor(Math.log2(e))}function na(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ra=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(aa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(aa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new q,aa=new ra,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(oa.makeScale(e,t)),this}rotate(e){return bi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return bi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oa=new J,sa=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ca=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),la=function(){let e={enabled:!0,workingColorSpace:li,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ua(e.r),e.g=ua(e.g),e.b=ua(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=da(e.r),e.g=da(e.g),e.b=da(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ui:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[li]:{primaries:t,whitePoint:r,transfer:ui,toXYZ:sa,fromXYZ:ca,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:r,transfer:di,toXYZ:sa,fromXYZ:ca,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),e}();function ua(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function da(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fa,pa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=gi(`canvas`)),fa.width=e.width,fa.height=e.height;let t=fa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ua(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ua(t[e]/255)*255):t[e]=ua(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ma=0,ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ga(r[t].image)):e.push(ga(r[t]))}else e=ga(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ga(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var _a=0,va=new q,ya=class e extends Si{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pt,i=pt,a=vt,o=bt,s=un,c=xt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=Ei(),this.name=``,this.source=new ha(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ft:e.x-=Math.floor(e.x);break;case pt:e.x=e.x<0?0:1;break;case mt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ft:e.y-=Math.floor(e.y);break;case pt:e.y=e.y<0?0:1;break;case mt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ya.DEFAULT_IMAGE=null,ya.DEFAULT_MAPPING=300,ya.DEFAULT_ANISOTROPY=1;var ba=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ba(0,0,e,t),this.scissorTest=!1,this.viewport=new ba(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ya({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sa=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends ya{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wa=class extends ya{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ta=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ea.setFromMatrixColumn(e,0).length(),i=1/Ea.setFromMatrixColumn(e,1).length(),a=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(to,e,no)}lookAt(e,t,n){let r=this.elements;return ao.subVectors(e,t),ao.lengthSq()===0&&(ao.z=1),ao.normalize(),ro.crossVectors(n,ao),ro.lengthSq()===0&&(Math.abs(n.z)===1?ao.x+=1e-4:ao.z+=1e-4,ao.normalize(),ro.crossVectors(n,ao)),ro.normalize(),io.crossVectors(ao,ro),r[0]=ro.x,r[4]=io.x,r[8]=ao.x,r[1]=ro.y,r[5]=io.y,r[9]=ao.y,r[2]=ro.z,r[6]=io.z,r[10]=ao.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ea.set(r[0],r[1],r[2]).length(),o=Ea.set(r[4],r[5],r[6]).length(),s=Ea.set(r[8],r[9],r[10]).length();i<0&&(a=-a),eo.copy(this);let c=1/a,l=1/o,u=1/s;return eo.elements[0]*=c,eo.elements[1]*=c,eo.elements[2]*=c,eo.elements[4]*=l,eo.elements[5]*=l,eo.elements[6]*=l,eo.elements[8]*=u,eo.elements[9]*=u,eo.elements[10]*=u,t.setFromRotationMatrix(eo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=hi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=hi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ea=new q,eo=new Ta,to=new q(0,0,0),no=new q(1,1,1),ro=new q,io=new q,ao=new q,oo=new Ta,so=new ra,co=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return so.setFromEuler(this),this.setFromQuaternion(so,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};co.DEFAULT_ORDER=`XYZ`;var lo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},uo=0,fo=new q,po=new ra,mo=new Ta,ho=new q,go=new q,_o=new q,vo=new ra,yo=new q(1,0,0),bo=new q(0,1,0),xo=new q(0,0,1),So={type:`added`},Co={type:`removed`},wo={type:`childadded`,child:null},To={type:`childremoved`,child:null},Eo=!0,es=!0,ts=class e extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=Ei(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new co,r=new ra,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ta},normalMatrix:{value:new J}}),this.matrix=new Ta,this.matrixWorld=new Ta,this.matrixAutoUpdate=Eo,this.matrixWorldAutoUpdate=es,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(yo,e)}rotateY(e){return this.rotateOnAxis(bo,e)}rotateZ(e){return this.rotateOnAxis(xo,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yo,e)}translateY(e){return this.translateOnAxis(bo,e)}translateZ(e){return this.translateOnAxis(xo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ho.copy(e):ho.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mo.lookAt(go,ho,this.up):mo.lookAt(ho,go,this.up),this.quaternion.setFromRotationMatrix(mo),r&&(mo.extractRotation(r.matrixWorld),po.setFromRotationMatrix(mo),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),wo.child=e,this.dispatchEvent(wo),wo.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Co),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mo.multiply(e.parent.matrixWorld)),e.applyMatrix4(mo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,_o),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,vo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Eo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Eo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),es}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),es=e}};ts.DEFAULT_UP=new q(0,1,0);var ns=class extends ts{constructor(){super(),this.isGroup=!0,this.type=`Group`}},rs={type:`move`},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ns;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},as={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},os={h:0,s:0,l:0},ss={h:0,s:0,l:0};function cs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ls=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,la.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=la.workingColorSpace){return this.r=e,this.g=t,this.b=n,la.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=la.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cs(i,r,e+1/3),this.g=cs(i,r,e),this.b=cs(i,r,e-1/3)}return la.colorSpaceToWorking(this,r),this}setStyle(e,t=ci){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){let n=as[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return la.workingToColorSpace(us.copy(this),e),Math.round(G(us.r*255,0,255))*65536+Math.round(G(us.g*255,0,255))*256+Math.round(G(us.b*255,0,255))}getHexString(e=ci){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=la.workingColorSpace){la.workingToColorSpace(us.copy(this),t);let n=us.r,r=us.g,i=us.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=la.workingColorSpace){return la.workingToColorSpace(us.copy(this),t),e.r=us.r,e.g=us.g,e.b=us.b,e}getStyle(e=ci){la.workingToColorSpace(us.copy(this),e);let t=us.r,n=us.g,r=us.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(ss),os.s===0&&(os.h=ss.h),ss.s===0&&(ss.h=os.h);let n=ea(os.h,ss.h,t),r=ea(os.s,ss.s,t),i=ea(os.l,ss.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},us=new ls;ls.NAMES=as;var ds=class extends ts{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new co,this.environmentIntensity=1,this.environmentRotation=new co,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fs=new q,ps=new q,ms=new q,hs=new q,gs=new q,_s=new q,vs=new q,ys=new q,bs=new q,xs=new q,Ss=new ba,Cs=new ba,ws=new ba,Ts=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fs.subVectors(e,t),r.cross(fs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fs.subVectors(r,t),ps.subVectors(n,t),ms.subVectors(e,t);let a=fs.dot(fs),o=fs.dot(ps),s=fs.dot(ms),c=ps.dot(ps),l=ps.dot(ms),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hs)!==null&&hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hs.x),s.addScaledVector(a,hs.y),s.addScaledVector(o,hs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ss.setScalar(0),Cs.setScalar(0),ws.setScalar(0),Ss.fromBufferAttribute(e,t),Cs.fromBufferAttribute(e,n),ws.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ss,i.x),a.addScaledVector(Cs,i.y),a.addScaledVector(ws,i.z),a}static isFrontFacing(e,t,n,r){return fs.subVectors(n,t),ps.subVectors(e,t),fs.cross(ps).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),fs.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gs.subVectors(r,n),_s.subVectors(i,n),ys.subVectors(e,n);let s=gs.dot(ys),c=_s.dot(ys);if(s<=0&&c<=0)return t.copy(n);bs.subVectors(e,r);let l=gs.dot(bs),u=_s.dot(bs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gs,a);xs.subVectors(e,i);let f=gs.dot(xs),p=_s.dot(xs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_s,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Es=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tc):tc.fromBufferAttribute(r,t),tc.applyMatrix4(e.matrixWorld),this.expandByPoint(tc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tc),tc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lc),uc.subVectors(this.max,lc),rc.subVectors(e.a,lc),ic.subVectors(e.b,lc),ac.subVectors(e.c,lc),!mc(pc,rc,ic,ac,uc)))return!1;oc.subVectors(ic,rc),sc.subVectors(ac,ic),cc.subVectors(rc,ac);let t=[0,-oc.z,oc.y,0,-sc.z,sc.y,0,-cc.z,cc.y,oc.z,0,-oc.x,sc.z,0,-sc.x,cc.z,0,-cc.x,-oc.y,oc.x,0,-sc.y,sc.x,0,-cc.y,cc.x,0];return mc(t,rc,ic,ac,uc)?(dc.crossVectors(oc,sc),t=[dc.x,dc.y,dc.z],mc(t,rc,ic,ac,uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ec[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ec[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ec[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ec[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ec[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ec[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ec[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ec[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ec)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ec=[new q,new q,new q,new q,new q,new q,new q,new q],tc=new q,nc=new Es,rc=new q,ic=new q,ac=new q,oc=new q,sc=new q,cc=new q,lc=new q,uc=new q,dc=new q,fc=new q,pc=[1,0,0,0,1,0,0,0,1];function mc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fc.fromArray(e,a);let o=i.x*Math.abs(fc.x)+i.y*Math.abs(fc.y)+i.z*Math.abs(fc.z),s=t.dot(fc),c=n.dot(fc),l=r.dot(fc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hc=new q,gc=new K,_c=0,vc=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_c++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pi,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e===void 0?void 0:na(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix4(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyNormalMatrix(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.transformDirection(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=na(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=na(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},yc=class extends vc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bc=class extends vc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xc=class extends vc{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sc=new Es,Cc=new q,wc=new q,Tc=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cc.subVectors(e,this.center);let t=Cc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cc.copy(e.center).add(wc)),this.expandByPoint(Cc.copy(e.center).sub(wc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ec=0,el=new Ta,tl=new ts,nl=new q,rl=new Es,il=new Es,al=new q,ol=new q,sl=new q,cl=class e extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=Ei(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?bc:yc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return el.makeRotationFromQuaternion(e),this.applyMatrix4(el),this}rotateX(e){return el.makeRotationX(e),this.applyMatrix4(el),this}rotateY(e){return el.makeRotationY(e),this.applyMatrix4(el),this}rotateZ(e){return el.makeRotationZ(e),this.applyMatrix4(el),this}translate(e,t,n){return el.makeTranslation(e,t,n),this.applyMatrix4(el),this}scale(e,t,n){return el.makeScale(e,t,n),this.applyMatrix4(el),this}lookAt(e){return tl.lookAt(e),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nl).negate(),this.translate(nl.x,nl.y,nl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rl.setFromBufferAttribute(n),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,rl.min),sl.addVectors(this.boundingBox.max,rl.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(rl.min),this.boundingBox.expandByPoint(rl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(rl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];il.setFromBufferAttribute(n),this.morphTargetsRelative?(ol.addVectors(rl.min,il.min),sl.addVectors(rl.max,il.max),rl.expandByPoint(ol),rl.expandByPoint(sl)):(rl.expandByPoint(il.min),rl.expandByPoint(il.max))}rl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)al.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(al));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)al.fromBufferAttribute(a,t),o&&(nl.fromBufferAttribute(e,t),al.add(nl)),r=Math.max(r,n.distanceToSquared(al))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)al.fromBufferAttribute(e,t),al.normalize(),e.setXYZ(t,al.x,al.y,al.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vc(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ll=new q,ul=new q,dl=new J,fl=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ll.subVectors(n,t).cross(ul.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ll),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dl.getNormalMatrix(e),r=this.coplanarPoint(ll).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pl=0,ml=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=Ei(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ls(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ls().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hl=new q,gl=new q,_l=new q,vl=new q,yl=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hl.copy(this.origin).addScaledVector(this.direction,t),hl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gl.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(gl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_l),o=vl.dot(this.direction),s=-vl.dot(_l),c=vl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gl).addScaledVector(_l,d),f}intersectSphere(e,t){if(e.radius<0)return null;hl.subVectors(e.center,this.origin);let n=hl.dot(this.direction),r=hl.dot(hl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*A,ae=k-P*A,oe=j-N*M,F=ee-P*M,I=oe*ae-F*ie,se=ne*F-re*oe,ce=ie*re-ae*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bl=class extends ml{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ls(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new co,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xl=new Ta,Sl=new yl,Cl=new Tc,wl=new q,Tl=new q,El=new q,eu=new q,tu=new q,nu=new q,ru=new q,iu=new K,au=new K,ou=new K,su=new ba,cu=new ba,lu=new q,uu=new q,du=class extends ts{constructor(e=new cl,t=new bl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(su.fromBufferAttribute(a[e],t),o?cu.addScaledVector(su,r):cu.addScaledVector(su.sub(n),r))}n.add(cu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Sl.copy(e.ray).recast(e.near),Cl.containsPoint(Sl.origin)===!1&&(Sl.intersectSphere(Cl,wl)===null||Sl.origin.distanceToSquared(wl)>(e.far-e.near)**2)||(xl.copy(i).invert(),Sl.copy(e.ray).applyMatrix4(xl),(n.boundingBox===null||Sl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Sl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Tl),e.getVertexAttribute(`position`,c,El),e.getVertexAttribute(`position`,l,eu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uu.copy(s),uu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uu);return c<n.near||c>n.far?null:{distance:c,point:uu.clone(),object:e}}(e,t,n,r,Tl,El,eu,lu);if(u){let t=new q;Ts.getBarycoord(lu,Tl,El,eu,t),i&&(e.getVertexAttribute(`uv`,s,iu),e.getVertexAttribute(`uv`,c,au),e.getVertexAttribute(`uv`,l,ou),u.uv=new K().addScaledVector(iu,t.x).addScaledVector(au,t.y).addScaledVector(ou,t.z)),a&&(e.getVertexAttribute(`uv1`,s,iu),e.getVertexAttribute(`uv1`,c,au),e.getVertexAttribute(`uv1`,l,ou),u.uv1=new K().addScaledVector(iu,t.x).addScaledVector(au,t.y).addScaledVector(ou,t.z)),o&&(e.getVertexAttribute(`normal`,s,tu),e.getVertexAttribute(`normal`,c,nu),e.getVertexAttribute(`normal`,l,ru),u.normal=new q().addScaledVector(tu,t.x).addScaledVector(nu,t.y).addScaledVector(ru,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};Ts.getNormal(Tl,El,eu,n.normal),u.face=n,u.barycoord=t}return u}var pu=class extends ya{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ht,l=ht,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=class extends vc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hu=new Ta,gu=new Ta,_u=[],vu=new Es,yu=new Ta,bu=new du,xu=new Tc,Su=class extends du{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hu),vu.copy(e.boundingBox).applyMatrix4(hu),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hu),xu.copy(e.boundingSphere).applyMatrix4(hu),this.boundingSphere.union(xu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bu.geometry=this.geometry,bu.material=this.material,bu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(n),e.ray.intersectsSphere(xu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hu),gu.multiplyMatrices(n,hu),bu.matrixWorld=gu,bu.raycast(e,_u);for(let e=0,n=_u.length;e<n;e++){let n=_u[e];n.instanceId=i,n.object=this,t.push(n)}_u.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pu(new Float32Array(r*this.count),r,this.count,pn,en));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cu=new Tc,wu=new K(.5,.5),Tu=new q,Eu=class{constructor(e=new fl,t=new fl,n=new fl,r=new fl,i=new fl,a=new fl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cu)}intersectsSprite(e){return Cu.center.set(0,0,0),Cu.radius=.7071067811865476+wu.distanceTo(e.center),Cu.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tu.x=r.normal.x>0?e.max.x:e.min.x,Tu.y=r.normal.y>0?e.max.y:e.min.y,Tu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new Ta,td=class e{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Eu),n[e].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Eu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nd=class extends ya{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rd=class extends ya{constructor(e,t,n=Et,r,i,a,o=ht,s=ht,c,l=dn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},id=class extends rd{constructor(e,t=Et,n=301,r,i,a=ht,o=ht,s,c=dn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ad=class extends ya{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},od=class e extends cl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xc(c,3)),this.setAttribute(`normal`,new xc(l,3)),this.setAttribute(`uv`,new xc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sd=class e extends cl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xc(u,3)),this.setAttribute(`normal`,new xc(d,3)),this.setAttribute(`uv`,new xc(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cd=class e extends sd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ld=class e extends cl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new xc(i,3)),this.setAttribute(`normal`,new xc(i.slice(),3)),this.setAttribute(`uv`,new xc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ud=class e extends ld{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new K:new q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new Ta;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(G(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(G(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fd=class extends dd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pd=class extends fd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function md(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hd=new q,gd=new q,_d=new md,vd=new md,yd=new md,bd=class extends dd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(gd.subVectors(n[0],n[1]).add(n[0]),s=gd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(hd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=hd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_d.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),vd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),yd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(_d.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),vd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),yd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(_d.calc(o),vd.calc(o),yd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Cd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var wd=class extends dd{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cd(e,n.x,r.x,i.x,a.x),Cd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Td=class extends dd{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cd(e,n.x,r.x,i.x,a.x),Cd(e,n.y,r.y,i.y,a.y),Cd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ed=class extends dd{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends dd{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends dd{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sd(e,n.x,r.x,i.x),Sd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends dd{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sd(e,n.x,r.x,i.x),Sd(e,n.y,r.y,i.y),Sd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rf=class extends dd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xd(a,o.x,s.x,c.x,l.x),xd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},af=Object.freeze({__proto__:null,ArcCurve:pd,CatmullRomCurve3:bd,CubicBezierCurve:wd,CubicBezierCurve3:Td,EllipseCurve:fd,LineCurve:Ed,LineCurve3:ef,QuadraticBezierCurve:tf,QuadraticBezierCurve3:nf,SplineCurve:rf}),of=class extends dd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new af[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new af[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sf=class extends of{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ed(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tf(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wd(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cf=class extends sf{constructor(e){super(e),this.uuid=Ei(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sf().fromJSON(n))}return this}};function lf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=uf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=uf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xf(o))}i.sort(_f);for(let e=0;e<i.length;e++)n=vf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ff(a,o,n,s,c,l,0),o}function uf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ap(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ap(i/r|0,e[i],e[i+1],a);return a&&Ef(a,a.next)&&(op(a),a=a.next),a}function df(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ef(n,n.next)||Tf(n.prev,n,n.next)===0)){if(op(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ff(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=bf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mf(e,r,i,a):pf(e))t.push(c.i,e.i,l.i),op(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hf(df(e),t),ff(e,t,n,r,i,a,2)):o===2&&gf(e,t,n,r,i,a):ff(df(e),t,n,r,i,a,1);break}}}function pf(e){let t=e.prev,n=e.next;if(Tf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Cf(r,o,i,s,a,c,p.x,p.y)&&Tf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mf(e,t,n,r){let i=e.prev,a=e.next;if(Tf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=bf(f,p,t,n,r),_=bf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cf(o,l,s,u,c,d,v.x,v.y)&&Tf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cf(o,l,s,u,c,d,y.x,y.y)&&Tf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cf(o,l,s,u,c,d,v.x,v.y)&&Tf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cf(o,l,s,u,c,d,y.x,y.y)&&Tf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ef(r,i)&&ep(r,n,n.next,i)&&rp(r,i)&&rp(i,r)&&(t.push(r.i,n.i,i.i),op(n),op(n.next),n=e=i),n=n.next}while(n!==e);return df(n)}function gf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wf(o,e)){let s=ip(o,e);o=df(o,o.next),s=df(s,s.next),ff(o,t,n,r,i,a,0),ff(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _f(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ef(e,n))return n;do{if(Ef(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Sf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ip(n,e);return df(r,r.next),df(n,n.next)}function yf(e,t){return Tf(e.prev,e,t.prev)<0&&Tf(t.next,e,e.next)<0}function bf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Sf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Sf(e,t,n,r,i,a,o,s)}function wf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ep(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rp(e,t)&&rp(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Tf(e.prev,e,t.prev)||Tf(e,t.prev,t))||Ef(e,t)&&Tf(e.prev,e,e.next)>0&&Tf(t.prev,t,t.next)>0)}function Tf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ef(e,t){return e.x===t.x&&e.y===t.y}function ep(e,t,n,r){let i=np(Tf(e,t,n)),a=np(Tf(e,t,r)),o=np(Tf(n,r,e)),s=np(Tf(n,r,t));return!!(i!==a&&o!==s||i===0&&tp(e,n,t)||a===0&&tp(e,r,t)||o===0&&tp(n,e,r)||s===0&&tp(n,t,r))}function tp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function np(e){return e>0?1:e<0?-1:0}function rp(e,t){return Tf(e.prev,e,e.next)<0?Tf(e,t,e.next)>=0&&Tf(e,e.prev,t)>=0:Tf(e,t,e.prev)<0||Tf(e,e.next,t)<0}function ip(e,t){let n=sp(e.i,e.x,e.y),r=sp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ap(e,t,n,r){let i=sp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function op(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var cp=class{static triangulate(e,t,n=2){return lf(e,t,n)}},lp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];up(e),dp(n,e);let a=e.length;t.forEach(up);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,dp(n,t[e]);let o=cp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function up(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fp=class e extends cl{constructor(e=new cf([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new xc(r,3)),this.setAttribute(`uv`,new xc(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;lp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];lp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=lp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=lp.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new af[i.type]().fromJSON(i)),new e(r,t.options)}},pp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}},mp=class e extends cl{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new xc(a,3)),this.setAttribute(`uv`,new xc(o,2)),this.setAttribute(`normal`,new xc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},hp=class e extends ld{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gp=class e extends cl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xc(p,3)),this.setAttribute(`normal`,new xc(m,3)),this.setAttribute(`uv`,new xc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=class e extends cl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xc(p,3)),this.setAttribute(`normal`,new xc(m,3)),this.setAttribute(`uv`,new xc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vp=class e extends cl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xc(c,3)),this.setAttribute(`normal`,new xc(l,3)),this.setAttribute(`uv`,new xc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xp(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bp(e){let t={};for(let n=0;n<e.length;n++){let r=yp(e[n]);for(let e in r)t[e]=r[e]}return t}function xp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:la.workingColorSpace}var Cp={clone:yp,merge:bp},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ep=class extends ml{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ls().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ba().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ta().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},em=class extends Ep{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tm=class extends ml{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ls(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ls(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new co,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nm=class extends ml{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=si,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rm=class extends ml{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function im(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function am(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var om=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sm=class extends om{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ii,endingEnd:ii}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ai:i=e,o=2*t-n;break;case oi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ai:a=e,s=2*n-t;break;case oi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},um=class extends om{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pm(n,t,g,y,r);i[p]=dm(x,o,_,b,m)}return i}};function dm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=im(t,this.TimeBufferType),this.values=im(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:im(e.times,Array),values:im(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),am(e.settings)&&(n.settings={inTangents:im(e.settings.inTangents,Array),outTangents:im(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new um(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ei:t=this.InterpolantFactoryMethodDiscrete;break;case ti:t=this.InterpolantFactoryMethodLinear;break;case ni:t=this.InterpolantFactoryMethodSmooth;break;case ri:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ei;case this.InterpolantFactoryMethodLinear:return ti;case this.InterpolantFactoryMethodSmooth:return ni;case this.InterpolantFactoryMethodBezier:return ri}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;am(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;am(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ni,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,am(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mm.prototype.ValueTypeName=``,mm.prototype.TimeBufferType=Float32Array,mm.prototype.ValueBufferType=Float32Array,mm.prototype.DefaultInterpolation=ti;var _m=class extends mm{constructor(e,t,n){super(e,t,n)}};_m.prototype.ValueTypeName=`bool`,_m.prototype.ValueBufferType=Array,_m.prototype.DefaultInterpolation=ei,_m.prototype.InterpolantFactoryMethodLinear=void 0,_m.prototype.InterpolantFactoryMethodSmooth=void 0;var vm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};vm.prototype.ValueTypeName=`color`;var ym=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};ym.prototype.ValueTypeName=`number`;var bm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ra.slerpFlat(i,0,a,c-o,a,c,s);return i}},xm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bm(this.times,this.values,this.getValueSize(),e)}};xm.prototype.ValueTypeName=`quaternion`,xm.prototype.InterpolantFactoryMethodSmooth=void 0;var Sm=class extends mm{constructor(e,t,n){super(e,t,n)}};Sm.prototype.ValueTypeName=`string`,Sm.prototype.ValueBufferType=Array,Sm.prototype.DefaultInterpolation=ei,Sm.prototype.InterpolantFactoryMethodLinear=void 0,Sm.prototype.InterpolantFactoryMethodSmooth=void 0;var Cm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};Cm.prototype.ValueTypeName=`vector`;var wm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Em=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},eh=class{constructor(e){this.manager=e===void 0?Em:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var th=new WeakMap,nh=class extends eh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=th.get(a);e===void 0&&(e=[],th.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gi(`img`);function s(){l(),t&&t(this);let n=th.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}th.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wm.remove(`image:${e}`);let n=th.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}th.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rh=class extends eh{constructor(e){super(e)}load(e,t,n,r){let i=new ya,a=new nh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ih=class extends ts{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ls(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ah=new Ta,oh=new q,sh=new q,ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=xt,this.map=null,this.mapPass=null,this.matrix=new Ta,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eu,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ba(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(oh),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=new q,uh=new ra,dh=new q,fh=class extends ts{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ta,this.projectionMatrix=new Ta,this.projectionMatrixInverse=new Ta,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ph=new q,mh=new K,hh=new K,gh=class extends fh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ti*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ti*2*Math.atan(Math.tan(wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ph.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ph.x,ph.y).multiplyScalar(-e/ph.z),ph.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ph.x,ph.y).multiplyScalar(-e/ph.z)}getViewSize(e,t){return this.getViewBounds(e,mh,hh),t.subVectors(hh,mh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends ch{constructor(){super(new gh(90,1,.5,500)),this.isPointLightShadow=!0}},vh=class extends ih{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yh=class extends fh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends ch{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xh=class extends ih{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ts.DEFAULT_UP),this.updateMatrix(),this.target=new ts,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sh=class extends cl{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ch=-90,wh=1,Th=class extends ts{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gh(Ch,wh,e,t);r.layers=this.layers,this.add(r);let i=new gh(Ch,wh,e,t);i.layers=this.layers,this.add(i);let a=new gh(Ch,wh,e,t);a.layers=this.layers,this.add(a);let o=new gh(Ch,wh,e,t);o.layers=this.layers,this.add(o);let s=new gh(Ch,wh,e,t);s.layers=this.layers,this.add(s);let c=new gh(Ch,wh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eh=class extends gh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eg=RegExp(`[\\[\\]\\.:\\/]`,`g`),tg=`[^\\[\\]\\.:\\/]`,ng=`((?:WC+[\\/:])*)`.replace(`WC`,tg),rg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tg),ig=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tg),ag=RegExp(`^`+ng+`([^\\[\\]:\\/]+)?`+rg+ig+`$`),og=[`material`,`materials`,`bones`,`map`],sg=[`__proto__`,`constructor`,`prototype`],cg=class{constructor(e,t,n){let r=n||lg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eg,``)}static parseTrackName(e){let t=ag.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);og.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sg.includes(r)||sg.includes(n.objectIndex)||sg.includes(i)||sg.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ug(e,t,n,r){let i=function(e){switch(e){case xt:case St:return{byteLength:1,components:1};case wt:case Ct:case tn:return{byteLength:2,components:1};case nn:case rn:return{byteLength:2,components:4};case Et:case Tt:case en:return{byteLength:4,components:1};case on:case sn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case cn:return e*t;case pn:case mn:return e*t/i.components*i.byteLength;case hn:case gn:return e*t*2/i.components*i.byteLength;case ln:return e*t*3/i.components*i.byteLength;case un:case _n:return e*t*4/i.components*i.byteLength;case vn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cn:case Tn:return Math.max(e,16)*Math.max(t,8)/4;case Sn:case wn:return Math.max(e,8)*Math.max(t,8)/2;case En:case er:case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tr:case ir:case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ur:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case br:case xr:case Sr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}lg.Composite=cg,lg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lg.prototype.GetterByBindingType=[lg.prototype._getValue_direct,lg.prototype._getValue_array,lg.prototype._getValue_arrayElement,lg.prototype._getValue_toArray],lg.prototype.SetterByBindingTypeAndVersioning=[[lg.prototype._setValue_direct,lg.prototype._setValue_direct_setNeedsUpdate,lg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_array,lg.prototype._setValue_array_setNeedsUpdate,lg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_arrayElement,lg.prototype._setValue_arrayElement_setNeedsUpdate,lg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_fromArray,lg.prototype._setValue_fromArray_setNeedsUpdate,lg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},pg=class extends Sa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new od(5,5,5),i=new Ep({name:`CubemapFromEquirect`,uniforms:yp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new du(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vt),new Th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Th(1,10,null),this._boxMesh=new du(new od(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_g(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hg(e,t,n){return new pg(e,{minFilter:bt,generateMipmaps:t,type:tn,colorSpace:li,depthBuffer:n})}function gg(e,t,n){return new Ep({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _g(e){return gg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function vg(e){return gg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yg=256,bg=256,xg=512,Sg=class{constructor(e){this._cubeMapGenerator=new mg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ta(6/i),16),yg),o=Math.min(2*a,bg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hg(a,!1,!1),n.texture.minFilter=vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ta(n),bg),xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new ls(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ls(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ls(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new ls(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},Cg={basic:{uniforms:bp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:bp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new ls(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:bp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new ls(0)},specular:{value:new ls(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:bp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new ls(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:bp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new ls(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:bp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:bp([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:bp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:bp([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:bp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:bp([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:bp([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:bp([X.lights,X.fog,{color:{value:new ls(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Cg.physical={uniforms:bp([Cg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new ls(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new ls(0)},specularColor:{value:new ls(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var wg={r:0,b:0,g:0},Tg=new Ta,Eg=new J;Eg.set(-1,0,0,0,1,0,0,0,1);function e_(e,t,n,r,i,a){let o=new ls(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wg,Sp(e)),n.buffers.color.setClear(wg.r,wg.g,wg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new du(new od(1,1,1),new Ep({name:`BackgroundCubeMaterial`,uniforms:yp(Cg.backgroundCube.uniforms),vertexShader:Cg.backgroundCube.vertexShader,fragmentShader:Cg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eg),l.material.toneMapped=la.getTransfer(i.colorSpace)!==di,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new du(new gp(2,2),new Ep({name:`BackgroundMaterial`,uniforms:yp(Cg.background.uniforms),vertexShader:Cg.background.vertexShader,fragmentShader:Cg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=la.getTransfer(i.colorSpace)!==di,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function t_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function n_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function r_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function i_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fl,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var a_=256,o_=3,s_=20,c_=256,l_=16,u_=3,d_=new q,f_=new ls,p_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=d_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(f_));let h=new Th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a_,ta(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?a_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hg(e,!1,!1),n=Math.log2(e)-o_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c_}u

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
	`),this._integrationMaterial=gg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/l_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-u_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(c_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function m_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new p_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new p_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new pg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function h_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function g_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bc:yc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function __(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function v_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function y_(e,t,n){let r=new WeakMap,i=new ba;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ca(h,p,m,u);g.type=en,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new K(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function b_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var x_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function S_(e,t,n,r,i,a){let o=new Sa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cl;u.setAttribute(`position`,new xc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xc([0,2,0,0,2,0],2));let d=new em({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new du(u,d),p=new yh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sa(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new Sa(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rd(t,n),a===!0&&(l.format=fn,l.type=an)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},la.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=x_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var C_=new ya,w_=new rd(1,1),T_=new id(1),E_=new Ca,e1=new wa,t1=new nd,n1=[],r1=[],i1=new Float32Array(16),a1=new Float32Array(9),o1=new Float32Array(4);function s1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n1[i];if(a===void 0&&(a=new Float32Array(i),n1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u1(e,t){let n=r1[t];n===void 0&&(n=new Int32Array(t),r1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2fv(this.addr,t),l1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c1(n,t))return;e.uniform3fv(this.addr,t),l1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4fv(this.addr,t),l1(n,t)}}function h1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;o1.set(r),e.uniformMatrix2fv(this.addr,!1,o1),l1(n,r)}}function g1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;a1.set(r),e.uniformMatrix3fv(this.addr,!1,a1),l1(n,r)}}function _1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;i1.set(r),e.uniformMatrix4fv(this.addr,!1,i1),l1(n,r)}}function v1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2iv(this.addr,t),l1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c1(n,t))return;e.uniform3iv(this.addr,t),l1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4iv(this.addr,t),l1(n,t)}}function S1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2uiv(this.addr,t),l1(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c1(n,t))return;e.uniform3uiv(this.addr,t),l1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4uiv(this.addr,t),l1(n,t)}}function E1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E1(w_):C_,n.setTexture2D(t||a,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e1,i)}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E1(T_):t1,n.setTextureCube(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||E_,i)}function i0(e,t){e.uniform1fv(this.addr,t)}function a0(e,t){let n=s1(t,this.size,2);e.uniform2fv(this.addr,n)}function o0(e,t){let n=s1(t,this.size,3);e.uniform3fv(this.addr,n)}function s0(e,t){let n=s1(t,this.size,4);e.uniform4fv(this.addr,n)}function c0(e,t){let n=s1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l0(e,t){let n=s1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u0(e,t){let n=s1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d0(e,t){e.uniform1iv(this.addr,t)}function f0(e,t){e.uniform2iv(this.addr,t)}function p0(e,t){e.uniform3iv(this.addr,t)}function m0(e,t){e.uniform4iv(this.addr,t)}function h0(e,t){e.uniform1uiv(this.addr,t)}function g0(e,t){e.uniform2uiv(this.addr,t)}function _0(e,t){e.uniform3uiv(this.addr,t)}function v0(e,t){e.uniform4uiv(this.addr,t)}function y0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i),o;c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E1(w_):C_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i);c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e1,a[e])}function x0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i),o;c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E1(T_):t1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i);c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||E_,a[e])}var C0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return r0}}(t.type)}},w0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i0;case 35664:return a0;case 35665:return o0;case 35666:return s0;case 35674:return c0;case 35675:return l0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return h0;case 36294:return g0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return S0}}(t.type)}},T0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E0=/(\w+)(\])?(\[|\.)?/g;function ev(e,t){e.seq.push(t),e.map[t.id]=t}function tv(e,t,n){let r=e.name,i=r.length;for(E0.lastIndex=0;;){let a=E0.exec(r),o=E0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ev(n,l===void 0?new C0(s,e,t):new w0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T0(s),ev(n,e)),n=e}}}var nv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var iv=37297,av=0,ov=new J;function sv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var cv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},lv=new q;function uv(e){return e!==``}function dv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mv(e){return e.replace(pv,hv)}function hv(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mv(n)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _v(e){return e.replace(gv,vv)}function vv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function yv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var bv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},xv={302:`ENVMAP_MODE_REFRACTION`},Sv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return bv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:xv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Sv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(uv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uv).join(`
`)).length>0&&(g+=`
`)):(h=[yv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(uv).join(`
`),g=[yv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cv[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){la._getMatrix(ov,la.workingColorSpace,e);let t=`mat3( ${ov.elements.map(e=>e.toFixed(4))} )`;switch(la.getTransfer(e)){case ui:return[t,`LinearTransferOETF`];case di:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(la.getLuminanceCoefficients(lv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${lv.x.toFixed(4)}, ${lv.y.toFixed(4)}, ${lv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(uv).join(`
`)),o=mv(o),o=dv(o,n),o=fv(o,n),s=mv(s),s=dv(s,n),s=fv(s,n),o=_v(o),s=_v(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rv(i,i.VERTEX_SHADER,v),x=rv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sv(i,b,`vertex`),n=sv(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,iv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wv=0,Tv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ev(e),t.set(e,n)),n}},Ev=class{constructor(e){this.id=wv++,this.code=e,this.usedTimes=0}};function ey(e,t,n,r,i,a){let o=new lo,s=new Tv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,L=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,R=fe&&!!i.diffuseRoughnessMap,xe=L&&!!i.iridescenceMap,Se=L&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,B=!!i.specularMap,V=!!i.specularColorMap,H=!!i.specularIntensityMap,we=ge&&!!i.transmissionMap,Te=ge&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:la.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?at.length-1:null,envMapSize:re?at[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:R,dispersion:pe,retroreflection:me,iridescence:L,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:B,specularColorMap:V,specularIntensityMap:H,transmission:ge,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:B&&p(i.specularMap.channel),specularColorMapUv:V&&p(i.specularColorMap.channel),specularIntensityMapUv:H&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||et),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&la.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&la.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cg[t];n=Cp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Cv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ty(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ny(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ry(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ny),r.length>1&&r.sort(t||ry),i.length>1&&i.sort(t||ry)}}}function ay(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iy,e.set(t,[i])):n>=r.length?(i=new iy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function oy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new ls};break;case`SpotLight`:n={position:new q,direction:new q,color:new ls,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new ls,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new ls,groundColor:new ls};break;case`RectAreaLight`:n={color:new ls,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var sy=0;function cy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ly(e){let t=new oy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new Ta,o=new Ta;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uy(e){let t=new ly(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uy(e),t.set(n,[a])):r>=i.length?(a=new uy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`,my=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],hy=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],gy=new Ta,_y=new q,vy=new q;function yy(e,t,n){let r=new Eu,i=new K,a=new K,o=new ba,s=new nm,c=new rm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ep({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:fy,fragmentShader:py}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cl;m.setAttribute(`position`,new vc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new du(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sa(i.x,i.y,{format:hn,type:tn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rd(i.x,i.y,en),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=dn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht}else l.isPointLight?(d.map=new pg(i.x),d.map.depthTexture=new id(i.x,Et)):(d.map=new Sa(i.x,i.y),d.map.depthTexture=new rd(i.x,i.y,Et)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=dn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_y.setFromMatrixPosition(l.matrixWorld),e.position.copy(_y),vy.copy(e.position),vy.add(my[t]),e.up.copy(hy[t]),e.lookAt(vy),e.updateMatrixWorld(),n.makeTranslation(-_y.x,-_y.y,-_y.z),gy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(gy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sa(i.x,i.y,{format:hn,type:tn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function by(e,t){let n=new function(){let t=!1,n=new ba,r=null,i=new ba(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ls(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new ba().fromArray(P),re=new ba().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ls(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):gi(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ui:la.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=la.getPrimaries(la.workingColorSpace),r=o.colorSpace===``?null:la.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===fn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[ft]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[mt]:e.MIRRORED_REPEAT},te={[ht]:e.NEAREST,[gt]:e.NEAREST_MIPMAP_NEAREST,[_t]:e.NEAREST_MIPMAP_LINEAR,[vt]:e.LINEAR,[yt]:e.LINEAR_MIPMAP_NEAREST,[bt]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ht,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gt:ht),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=la.getPrimaries(la.workingColorSpace),r=o.colorSpace===``?null:la.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===fn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ug(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ug(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(la.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Sy(e,t){return{convert:function(n,r=``){let i,a=la.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,Ty=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ep({vertexShader:Cy,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new du(new gp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ey=class extends Si{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ty,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new gh;T.viewport=new ba;let E=new gh;E.viewport=new ba;let D=[T,E],O=new Eh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new is,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new is,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new is,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?fn:dn,a=_.stencil?an:Et);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sa(d.textureWidth,d.textureHeight,{format:un,type:xt,depthTexture:new rd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sa(f.framebufferWidth,f.framebufferHeight,{format:un,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ti*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new dg;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new gh,o.layers.enable(n),o.viewport=new ba,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ad,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},e2=new Ta,t2=new J;t2.set(-1,0,0,0,1,0,0,0,1);function n2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(e2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(t2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function r2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var i2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),a2=null,o2=class{constructor(e={}){let{canvas:t=function(){let e=gi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([_n,gn,mn]),g=new Set([xt,Et,wt,an,nn,rn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ci;let j=0,ee=0,M=null,N=-1,P=null,te=new ba,ne=new ba,re=null,ie=new ls(0),ae=0,oe=t.width,F=t.height,I=1,se=null,ce=null,le=new ba(0,0,oe,F),ue=new ba(0,0,oe,F),de=!1,fe=new Eu,pe=new td,me=!1,L=!1,he=new Ta,ge=new q,_e=new ba,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?I:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,B,V,H,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),W(`WebGLRenderer: `+e.message),e}function ht(){Se=new h_(R),Se.init(),dt=new Sy(R,Se),Ce=new r_(R,Se,e,dt),z=new by(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),B=new v_(R),V=new ty,H=new xy(R,Se,z,V,Ce,dt,B),we=new m_(T),Te=new fg(R),ft=new t_(R,Te),Ee=new g_(R,Te,B,ft),et=new b_(R,Ee,Te,ft,B),ct=new y_(R,Ce,H),at=new i_(V),tt=new ey(T,we,Se,Ce,ft,at),nt=new n2(T,V),rt=new ay,it=new dy(Se),st=new e_(T,we,z,et,p,s),ot=new yy(T,et,Ce),mt=new r2(R,B,Ce,z),lt=new n_(R,Se,B),ut=new __(R,Se,B),B.programs=tt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=V,T.renderLists=rt,T.shadowMap=ot,T.state=z,T.info=B}m!==1009&&(w=new S_(m,t.width,t.height,o,r,i));let gt=new Ey(T,R);function _t(e){e.preventDefault(),vi(`WebGLRenderer: Context Lost.`),E=!0}function yt(){vi(`WebGLRenderer: Context Restored.`),E=!1;let e=B.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;ht(),B.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function St(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tt.releaseShaderCache(e)})(e),V.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=gt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){gt.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,F*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.viewport(te.copy(le).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.scissor(ne.copy(ue).multiplyScalar(be()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){z.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),w!==null&&w.dispose(),st.dispose(),rt.dispose(),it.dispose(),H.dispose(),V.dispose(),we.dispose(),et.dispose(),Ee.dispose(),ft.dispose(),mt.dispose(),tt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,on),gt.removeEventListener(`sessionend`,sn),cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:la.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(me===!0&&(L===!0||e!==P)){let t=e===P&&r.id===N;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,H),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,H),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(a2===null&&(a2=new pu(i2,16,16,hn,tn),a2.name=`DFG_LUT`,a2.minFilter=vt,a2.magFilter=vt,a2.wrapS=pt,a2.wrapT=pt,a2.generateMipmaps=!1,a2.needsUpdate=!0),a2)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,I,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}nv.upload(R,bn(v),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nv.upload(R,bn(v),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),L=this.localClippingEnabled,(me=at.init(this.clippingPlanes,L))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function on(){cn.stop()}function sn(){cn.start()}let cn=new dg;function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=et.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&at.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&fn(i,t,n),a.length>0&&fn(a,t,n),o.length>0&&fn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function dn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sa(1,1,{generateMipmaps:!0,type:e?tn:xt,minFilter:bt,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:la.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&at.setGlobalState(T.clippingPlanes,r),fn(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function fn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pn(o,t,n,s,l,c)}}function pn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=ve);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}cn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){en=e,gt.setAnimationLoop(e),e===null?cn.stop():cn.start()},gt.addEventListener(`sessionstart`,on),gt.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=it.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(he,hi,t.reversedDepth),L=this.localClippingEnabled,me=at.init(this.clippingPlanes,L),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,T.sortObjects)}ln(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(ye=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),me===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dn(n,r,e,i[t]);ye&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(b,e,n,n.viewport)}}else r.length>0&&dn(n,r,e,t),ye&&st.render(e),un(b,e,t)}M!==null&&ee===0&&(H.updateMultisampleRenderTarget(M),H.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),me===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(re),N=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(I).round(),ne.copy(ue).multiplyScalar(I).round(),re=de;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(re),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,dt.convert(u),dt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,z.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=la._getDrawingBufferColorSpace(e),t.unpackColorSpace=la._getUnpackColorSpace()}},s2=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm3(vec2 p){ float s=0.,a=.5; for(int i=0;i<3;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.875; }
float fbm5(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.97; }`,c2=`
vec3 agxCurve(vec3 x){ vec3 x2=x*x, x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
 v=M*max(v,0.); v=clamp((log2(max(v,1e-6))+12.47393)/(4.026069+12.47393),0.,1.); v=agxCurve(v); float l=dot(v,vec3(.2126,.7152,.0722)); v=l+1.34*(pow(v,vec3(1.24))*1.04-l); return clamp(I*v,0.,1.); }`,l2={ultra:{name:`4K`,msaa:4,max:2160,plate:`4k`,shells:12,snow:1800,bloom:6,fur:!0},high:{name:`1440p`,msaa:4,max:1440,plate:`4k`,shells:9,snow:1500,bloom:6,fur:!0},medium:{name:`1080p`,msaa:2,max:1080,plate:`2k`,shells:6,snow:900,bloom:5,fur:!0},low:{name:`Laptop`,msaa:0,max:720,plate:`2k`,shells:0,snow:350,bloom:4,fur:!1}},u2=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,d2=class{constructor(e){let t=this.r=new o2({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});t.toneMapping=0,t.outputColorSpace=li,t.autoClear=!1,t.info.autoReset=!1,t.setPixelRatio(1),this.scene=new ds,this.cam=new gh(40,1,1,400),this.cam.matrixAutoUpdate=!0,this.scale=1,this.avg=14,this.calm=0,this.auto=!0,this.q=l2.high,this.bright=1,this.fs=new du(new gp(2,2)),this.fs.frustumCulled=!1,this.fsScene=new ds,this.fsScene.add(this.fs),this.fsCam=new yh(-1,1,1,-1,0,1);let n=(e,t)=>new Ep({uniforms:e,vertexShader:u2,fragmentShader:t,depthTest:!1,depthWrite:!1});this.down=n({t:{value:null},px:{value:new K},first:{value:0}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ return min(texture2D(t,vUv+o*px).rgb,vec3(24.)); } void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)); vec3 c=s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)); vec3 m=a*.125+b*.03125+c*.0625+s(vec2(0))*.125; if(first>.5){ float l=max(m.r,max(m.g,m.b)); m*=smoothstep(.95,2.6,l); } gl_FragColor=vec4(m,1.); }`),this.cp=n({t:{value:null}},`varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=vec4(min(texture2D(t,vUv).rgb,vec3(20.)),1.); }`),this.up=new Ep({uniforms:{t:{value:null},px:{value:new K},k:{value:1}},vertexShader:u2,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ float w=(x==0?2.:1.)*(y==0?2.:1.)/16.; c+=w*texture2D(t,vUv+vec2(x,y)*px*1.2).rgb; } gl_FragColor=vec4(c*k,1.); }`}),this.fin=n({t:{value:null},b:{value:null},uT:{value:0},uHurt:{value:0},uBright:{value:1},uFade:{value:0},uAsp:{value:1.7},uGrain:{value:1},px:{value:new K},uFx:{value:0},uSat:{value:1},uWhite:{value:0}},`varying vec2 vUv; uniform sampler2D t,b; uniform float uT,uHurt,uBright,uFade,uAsp,uGrain,uFx,uSat,uWhite; uniform vec2 px; ${c2} ${s2}
      vec3 smp(vec2 u){ return texture2D(t,u).rgb; } float lu(vec3 c){ c=c/(1.+c); return dot(c,vec3(.3,.6,.1)); }
      void main(){ vec2 d=(vUv-.5)*vec2(uAsp,1.); float r=dot(d,d)/(uAsp*uAsp*.25+.25); vec2 ca=(vUv-.5)*(.0008+.006*uHurt)*r; vec3 c;
        if(uFx>.5){ vec3 m=smp(vUv); float lm=lu(m),l1=lu(smp(vUv+vec2(-1,-1)*px)),l2=lu(smp(vUv+vec2(1,-1)*px)),l3=lu(smp(vUv+vec2(-1,1)*px)),l4=lu(smp(vUv+vec2(1,1)*px)); float mn=min(lm,min(min(l1,l2),min(l3,l4))),mx=max(lm,max(max(l1,l2),max(l3,l4))); vec2 D=vec2(-((l1+l2)-(l3+l4)),(l1+l3)-(l2+l4)); float rd=max((l1+l2+l3+l4)*.03125,.0078); D=clamp(D/(min(abs(D.x),abs(D.y))+rd),-8.,8.)*px; vec3 A=.5*(smp(vUv+D*(-1./6.))+smp(vUv+D*(1./6.))); vec3 B=A*.5+.25*(smp(vUv-D*.5)+smp(vUv+D*.5)); float lb=lu(B); c=(lb<mn||lb>mx)?A:B; }
        else c=vec3(smp(vUv+ca).r,smp(vUv).g,smp(vUv-ca).b);
        c+=texture2D(b,vUv).rgb*.055; c*=1.-.42*r*r*1.15; c=mix(c,c*vec3(1.35,.45,.32)+vec3(.10,.012,.0)*r,uHurt*smoothstep(.1,.9,r)); c+=uWhite*vec3(1.,.93,.78)*3.; c=agx(c*uBright*1.02); float g=h21(gl_FragCoord.xy+fract(uT)*vec2(311.,173.))-.5; c+=g*.014*uGrain*(1.-dot(c,vec3(.33))); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,uSat); c*=1.-uFade; gl_FragColor=vec4(c,1.); }`)}setQuality(e){this.qk=e,this.q=l2[e],this.scale=1,this.resize(this.w,this.h,!0)}resize(e,t,n){if(!e||!t)return;let r=Math.min(window.devicePixelRatio||1,3),i=[e,t,r,this.scale,this.qk].join();if(i===this.key&&!n)return;this.key=i,this.w=e,this.h=t;let a=Math.min(Math.min(e,t)*r,this.q.max)*this.scale/Math.min(e,t),o=Math.max(2,Math.round(e*a)),s=Math.max(2,Math.round(t*a));this.W=o,this.H=s,this.r.setSize(o,s,!1),this.rt?.dispose(),this.rt=new Sa(o,s,{type:tn,samples:this.q.msaa,depthBuffer:!0}),this.mips?.forEach(e=>e.dispose()),this.mips=[];let c=o,l=s;for(let e=0;e<this.q.bloom;e++){c=Math.max(2,c>>1),l=Math.max(2,l>>1);let e=new Sa(c,l,{type:tn,depthBuffer:!1});this.mips.push(e)}this.bg?.dispose(),this.bg=new Sa(Math.max(2,o>>1),Math.max(2,s>>1),{type:tn,depthBuffer:!1,generateMipmaps:!0,minFilter:bt}),this.fin.uniforms.uAsp.value=e/t,this.fin.uniforms.px.value.set(1/o,1/s),this.fin.uniforms.uFx.value=+!this.q.msaa,this.project()}project(e=this.vh||14.4,t=this.camx||0){this.vh=e,this.camx=t;let n=this.w/this.h,r=e*.38,i=this.cam;i.position.set(t,r,20),i.rotation.set(0,0,0);let a=e*n;i.projectionMatrix.makePerspective(-a/2/20,a/2/20,(e-r)*1/20,-r/20,1,400),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld()}tune(e){if(!this.auto)return;this.avg+=(Math.min(e,60)-this.avg)*.04;let t=this.scale;this.avg>18.4?(this.slow=(this.slow||0)+1,this.slow>40&&(t-=.08,this.slow=0)):(this.slow=0,this.avg<17.2&&++this.calm>900&&(t+=.05)),(t=Math.min(1,Math.max(.55,t)))!==this.scale&&(this.scale=t,this.calm=0,this.avg=16,this.resize(this.w,this.h))}pass(e,t,n){this.fs.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}render(e){let t=this.r;t.info.reset(),t.setRenderTarget(this.rt),t.clear(!0,!0,!1);let n=t.shadowMap;n.autoUpdate=!1,this.cam.layers.set(0),t.render(this.scene,this.cam),this.cp.uniforms.t.value=this.rt.texture,this.pass(this.cp,this.bg),this.onBg?.(this.bg.texture),t.setRenderTarget(this.rt),t.clearDepth(),n.needsUpdate=!0,this.cam.layers.set(1),t.render(this.scene,this.cam);let r=this.rt,i=this.down.uniforms;this.mips.forEach((e,t)=>{i.t.value=r.texture,i.px.value.set(1/r.width,1/r.height),i.first.value=+(t===0),this.pass(this.down,e),r=e});let a=this.up.uniforms;for(let e=this.mips.length-1;e>0;e--){let t=this.mips[e];a.t.value=t.texture,a.px.value.set(1/t.width,1/t.height),a.k.value=1.05,this.pass(this.up,this.mips[e-1])}let o=this.fin.uniforms;o.t.value=this.rt.texture,o.b.value=this.mips[0].texture,o.uT.value=e,o.uBright.value=this.bright,this.pass(this.fin,null)}},f2=class{constructor(e,t,n,r){let i=new Sh,a=r||new gp(2,2);i.setAttribute(`position`,a.attributes.position),i.setIndex(a.index),this.a=t.map(t=>{let n=new mu(new Float32Array(e*4),4);return n.setUsage(mi),i.setAttribute(t,n),n}),this.mesh=new du(i,n),this.mesh.frustumCulled=!1,this.max=e,this.n=0}begin(){this.n=0}put(...e){if(this.n>=this.max)return;let t=this.n++*4;for(let n=0;n<this.a.length;n++){let r=this.a[n].array;r[t]=e[n*4]||0,r[t+1]=e[n*4+1]||0,r[t+2]=e[n*4+2]||0,r[t+3]=e[n*4+3]||0}}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},p2={transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205},m2=class{constructor(){this.u={uT:{value:0},uSafe:{value:0}},this.p=new f2(720,[`iA`,`iB`],new Ep({...p2,uniforms:this.u,vertexShader:`attribute vec4 iA,iB; varying vec2 q; varying vec4 vB; varying float vS; void main(){ q=position.xy*2.2; vB=iB; float c=cos(iA.z),s=sin(iA.z); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); vS=iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(iA.xy+r,.35,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB; varying float vS; uniform float uT,uSafe; ${s2}
      // vB: kind, stretch, hue, power
      void main(){ int k=int(vB.x+.5); vec2 p=q*vec2(1.,vB.y); float d=9.; vec3 rim=vec3(1.,.16,.045), core=vec3(1.,.93,.78); 
        if(k<6){ // enemy glass: white core, ember body, dark outline so it reads on anything
          if(k==0) d=length(p)-1.; else if(k==1){ vec2 a=abs(p); d=(a.x*2.6+a.y*.62-1.)*.36; rim=vec3(1.,.07,.16); } else if(k==2){ float an=atan(p.x,p.y); d=length(p*vec2(1.,1.04))-.95+.16*exp(-an*an*7.)-.05*cos(an*2.); d=min(d,max(abs(p.x-.10*p.y)-.10,abs(p.y-1.0)-.34)); rim=vec3(1.,.10,.03); } else if(k==3){ float t=clamp((p.y+1.5)/2.8,0.,1.); d=length(vec2(p.x,p.y-clamp(p.y,-.5,.9)*.6))-.95*sqrt(t*(1.05-t)*2.6)*.9; rim=vec3(1.,.10,.42); } else if(k==4){ vec2 a=abs(p); d=max(a.x*1.35+max(p.y,0.)*.45,abs(p.y)*.62)-.72+.18*step(0.,-p.y)*0.; d=max(d,(a.x*1.9-p.y*.45)-1.25); rim=vec3(.12,.55,1.); core=vec3(.93,.99,1.); } else { float s=abs(fract(atan(p.x,p.y)/6.2831853*4.+.5)-.5); d=length(p)*(1.+.9*s)-1.15; rim=vec3(1.,.52,.10); }
          if(uSafe>.5&&k!=4) rim=vec3(1.,.40,.0); float e=fwidth(d); float body=smoothstep(e,-e,d), dark=smoothstep(.56,.06,d), in1=smoothstep(-.12,-.46,d);  float glow=exp(-max(d,0.)*2.6)*.26*(.85+.15*sin(uT*14.)); vec3 c=rim*(1.9*body)+core*in1*3.4+rim*glow*(1.-body); float a=max(dark*.92,body); a=max(a,glow*.18); gl_FragColor=vec4(c,a)*vB.w; }
        else if(k==7){ float r=length(p),an=abs(fract(atan(p.x,p.y)/6.2831853*4.+.5+uT*.12)-.5); d=min(abs(r-.86)-.07,max(abs(r-1.10)-.22,an*r*1.2-.07)); float e=fwidth(d); float b=smoothstep(e,-e,d),dk=smoothstep(.16,.02,d); vec3 c=mix(vec3(.55,1.,.45),vec3(1.,.95,.7),.5+.5*sin(uT*9.))*2.6; gl_FragColor=vec4(c*b,max(b,dk*.7))*vB.w; }
        else if(k==8){ vec2 a=abs(p); d=max(abs(a.x-a.y)*.72-.13,max(a.x,a.y)-.62); float e=fwidth(d); float b=smoothstep(e,-e,d),dk=smoothstep(.22,.03,d); gl_FragColor=vec4(vec3(1.7,.30,.10)*b,max(b,dk*.8))*vB.w; }
        else { // our light
          float y=clamp(p.y,-vB.y*.62,vB.y*.62); d=length(vec2(p.x,p.y-y)); float t=.5+.5*p.y/vB.y; vec3 c=vB.z<.5?vec3(1.,.70,.16):vB.z<1.5?vec3(1.,.22,.16):vB.z<2.5?vec3(.35,1.,.45):vB.z<3.5?vec3(.25,.50,1.):vB.z<4.5?vec3(.35,.80,1.):vB.z<5.5?vec3(1.,.42,.16):vec3(.45,1.,.62); float cr=exp(-d*d*30.), g=exp(-d*d*4.2)*(.45+.55*t); g=max(0.,g-.02); gl_FragColor=vec4((c*g*2.3+mix(c,vec3(1.),.55)*cr*2.6*(.4+.6*t))*vB.w,cr*.55*vB.w); }
      }`})),this.mesh=this.p.mesh,this.mesh.renderOrder=20,this.mesh.layers.set(1)}},h2=class{constructor(e){this.many=e,this.d=Array.from({length:e.max},()=>({l:0})),this.i=0,this.M=new Ta,this.Q=new ra,this.E=new co,this.P=new q,this.S=new q}add(e,t,n,r,i,a,o,s=1.8){let c=this.d[this.i];this.i=(this.i+1)%this.d.length,Object.assign(c,{x:e,y:t,z:n,vx:r,vy:i,vz:a,s:o,l:s,L:s,a:Math.random()*6,b:Math.random()*6,w:(Math.random()-.5)*18})}step(e,t=-3){this.many.begin();for(let n of this.d)if(n.l>0){n.l-=e,n.vy-=13*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.a+=n.w*e,n.y<t+.06&&n.vy<0&&(n.vy*=-.35,n.vx*=.6,n.vz*=.6,n.w*=.5,n.y=t+.06);let r=n.s*Math.min(1,n.l*3);this.M.compose(this.P.set(n.x,n.y,n.z),this.Q.setFromEuler(this.E.set(n.a,n.b,n.a*.6)),this.S.set(r,r,r)),this.many.put(this.M,0,0)}this.many.end()}},g2=class{constructor(e=1300){this.max=e,this.d=Array.from({length:e},()=>({l:0})),this.i=0;let t=(t,n)=>new f2(e,[`iA`,`iB`,`iC`],new Ep({...p2,uniforms:{uT:{value:0}},vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; void main(){ q=position.xy; vB=iB; vC=iC; float c=cos(iB.x),s=sin(iB.x); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); gl_Position=projectionMatrix*viewMatrix*vec4(iA.xyz+vec3(r,0.),1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; ${s2} void main(){ ${t} }`,...n}));this.g=t(`float d=dot(q,q); float a=exp(-d*4.5)-.011; if(a<=0.) discard; gl_FragColor=vec4(vC.rgb*a*vC.a,0.);`),this.s=t(`float r=length(q); float n=fbm5(q*1.7+vB.z*17.)*.9+fbm3(q*4.+vB.z*9.)*.35; float a=smoothstep(1.,.15,r+(n-.55)*.9)*vC.a; if(a<.003) discard; float lit=.62+.55*(n-.4)+q.y*.18; gl_FragColor=vec4(vC.rgb*lit*a,a);`),this.r=t(`float r=length(q); float w=vB.z; float a=smoothstep(w,.0,abs(r-.86+w*.5))*vC.a; if(a<.003) discard; gl_FragColor=vec4(vC.rgb*a,0.);`),this.g.mesh.renderOrder=12,this.s.mesh.renderOrder=10,this.r.mesh.renderOrder=13,this.meshes=[this.g.mesh,this.s.mesh,this.r.mesh],this.meshes.forEach(e=>e.layers.set(1))}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f={}){let p=this.d[this.i];this.i=(this.i+1)%this.max,p.k=e,p.x=t,p.y=n,p.z=r,p.vx=i,p.vy=a,p.s=o,p.l=p.L=s,p.r=c,p.g=l,p.b=u,p.a=d,p.gr=f.grav||0,p.dr=f.drag??1,p.gw=f.grow||0,p.st=f.stretch||0,p.rot=f.rot??Math.random()*6,p.sd=Math.random(),p.w=f.width||.2}step(e){this.g.begin(),this.s.begin(),this.r.begin();for(let t of this.d)if(t.l>0){t.l-=e,t.vy-=t.gr*e;let n=Math.exp(-t.dr*e);t.vx*=n,t.vy*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.s+=t.gw*e;let r=t.l/t.L;if(r<=0)continue;if(t.k===0){let e=Math.hypot(t.vx,t.vy);this.g.put(t.x,t.y,t.z,t.s,t.st?Math.atan2(t.vx,t.vy):0,1+t.st*e,0,0,t.r,t.g,t.b,t.a*r)}else t.k===1?this.s.put(t.x,t.y,t.z,t.s,t.rot,1,t.sd,0,t.r,t.g,t.b,t.a*r*Math.min(1,(1-r)*6)):this.r.put(t.x,t.y,t.z,t.s,0,1,t.w*r,0,t.r,t.g,t.b,t.a*r*r)}this.g.end(),this.s.end(),this.r.end()}},_2=class{constructor(e){let t=new Sh,n=new gp(1,1);t.setAttribute(`position`,n.attributes.position),t.setIndex(n.index);let r=new Float32Array(e*4);for(let t=0;t<e*4;t++)r[t]=Math.random();t.setAttribute(`iA`,new mu(r,4)),this.max=e,t.instanceCount=e,this.u={uT:{value:0},uWind:{value:.3},uW:{value:new ba(30,16,0,0)},uCol:{value:new q(1,1,1)},uRain:{value:0},uAmt:{value:1}},this.mesh=new du(t,new Ep({...p2,uniforms:this.u,vertexShader:`attribute vec4 iA; uniform float uT,uWind,uRain,uAmt; uniform vec4 uW; varying vec2 q; varying float vA; void main(){ q=position.xy*2.; float dep=iA.z*iA.z; float z=mix(6.,-34.,iA.z); float per=(20.-z)/20.; vec2 W=uW.xy*per*1.1; float sp=mix(1.3,2.6,iA.w)*(1.+uRain*7.); vec2 p=vec2(iA.x*W.x+uT*uWind*(3.+3.*iA.w)*(1.+uRain)+sin(uT*(.6+iA.w)+iA.y*40.)*.5*(1.-uRain),iA.y*W.y-uT*sp); p=mod(p,W)-W*vec2(.5,0.); float cy=5.47; p.y=cy+(p.y-cy*per); float s=mix(.028,.055,iA.w)*(1.+dep*.8); vec2 r=position.xy*s*2.; if(uRain>.5){ r=vec2(position.x*.012,position.y*.75); float a=-uWind*.45; r=vec2(cos(a)*r.x+sin(a)*r.y,-sin(a)*r.x+cos(a)*r.y); } vA=step(iA.x*.37+iA.w*.63,uAmt)*mix(.75,.35,iA.z)*(iA.z<.12?.35:1.); if(iA.z<.12) r*=2.4; gl_Position=projectionMatrix*viewMatrix*vec4(p+r,z,1.); }`,fragmentShader:`varying vec2 q; varying float vA; uniform vec3 uCol; void main(){ float a=smoothstep(1.,.2,length(q))*vA; if(a<.01) discard; gl_FragColor=vec4(uCol*a,a*.75); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.layers.set(1)}};function v2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new cl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=y2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=y2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function y2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?en:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var b2=[{k:`sable_fur`,v:6399,f:12954,o:0},{k:`sable_rest`,v:4441,f:8862,o:180108},{k:`bib_fur`,v:6379,f:12924,o:304336},{k:`bib_rest`,v:3982,f:7940,o:483944},{k:`quill_fur`,v:4440,f:9006,o:595296},{k:`quill_rest`,v:2816,f:5606,o:720372},{k:`mudge_fur`,v:5366,f:10898,o:799064},{k:`mudge_rest`,v:4381,f:8732,o:950308}],{sin:x2,cos:S2,PI:Z,abs:C2,min:w2,max:T2}=Math,E2=Z*2,e4=new rh,t4={n:0,d:0};function n4(e,t={}){return t4.n++,new Promise((n,r)=>e4.load(`./`+e,e=>{t4.d++,e.colorSpace=t.srgb?ci:``,t.repeat&&(e.wrapS=e.wrapT=ft),e.anisotropy=t.an||4,n(e)},void 0,()=>{t4.d++,r(Error(`missing `+e))}))}async function r4(e,t){let n=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=n,r.src=`./`+t}),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0});i.drawImage(n,0,0);let a=i.getImageData(0,0,r.width,r.height).data,o=new Float32Array(a.length),s=Array.from({length:256},(e,t)=>{let n=(t/255)**2.2;return w2(30,n/(1-n*.985))});for(let e=0;e<r.height;e++)for(let t=0;t<r.width;t++){let n=(e*r.width+t)*4,i=((r.height-1-e)*r.width+t)*4;for(let e=0;e<3;e++)o[i+e]=s[a[n+e]];o[i+3]=1}let c=new pu(o,r.width,r.height,un,en);c.mapping=303,c.minFilter=c.magFilter=vt,c.needsUpdate=!0;let l=new p_(e),u=l.fromEquirectangular(c);return l.dispose(),c.dispose(),u.texture}var i4=new ls,a4={brass:[`#d9a441`,.3,1],copper:[`#d8784a`,.28,1],steel:[`#9aa4ad`,.34,.95],iron:[`#3c4046`,.55,.8],dark:[`#1b1d21`,.6,.6],white:[`#e9e4d6`,.55,0],cream:[`#f3e3bd`,.75,0],red:[`#c23a26`,.42,.12],blue:[`#2f6f9e`,.42,.12],teal:[`#2b8f86`,.42,.12],honey:[`#E5AC3F`,.4,.1],tar:[`#2a211b`,.6,.1],ice:[`#cfe9f5`,.2,.1],leather:[`#6b4526`,.7,0],bark:[`#5b4030`,.95,0],yellow:[`#e9b422`,.42,.1],green:[`#4d7a4a`,.45,.1],orange:[`#dd6b2a`,.42,.1],purple:[`#6b4a8f`,.45,.1],rust:[`#8a4a2a`,.85,.25],wood:[`#7a4e2c`,.75,0],rope:[`#b79a6a`,.95,0],glass:[`#bfe6f2`,.05,.2],cloth:[`#d8452e`,.85,0],lamp:[`#fff2b8`,.3,0,7],ember:[`#ff6a2a`,.3,0,5],spark:[`#9fe2ff`,.3,0,5],stone:[`#a89f92`,.9,0],salt:[`#efece6`,.8,0]},o4=class{constructor(){this.g=[]}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1){let l=e.index?e.toNonIndexed():e.clone(),u=this.edges(l,e,c),d=new Ta().compose(new q(n,r,i),new ra().setFromEuler(new co(a,o,s)),typeof c==`number`?new q(c,c,c):new q(...c));l.applyMatrix4(d),typeof c!=`number`&&l.computeVertexNormals?.call&&e.userData.flat&&l.computeVertexNormals();let f=l.attributes.position.count,p=l.attributes.position,m=l.attributes.normal,h=Array.isArray(t)?t:a4[t]||[t,.6,0];i4.set(h[0]);let g=new Float32Array(f*3),_=new Float32Array(f*3),v=new Float32Array(f*2);for(let e=0;e<f;e++){g.set([i4.r,i4.g,i4.b],e*3),_.set([h[1],h[2],h[3]||0],e*3);let t=C2(m.getX(e)),n=C2(m.getY(e)),r=C2(m.getZ(e));t>n&&t>r?v.set([p.getZ(e)*.55,p.getY(e)*.55],e*2):n>r?v.set([p.getX(e)*.55,p.getZ(e)*.55],e*2):v.set([p.getX(e)*.55,p.getY(e)*.55],e*2)}let y=new cl;return y.setAttribute(`position`,p),y.setAttribute(`normal`,m),y.setAttribute(`color`,new vc(g,3)),y.setAttribute(`aM`,new vc(_,3)),y.setAttribute(`uv`,new vc(v,2)),y.setAttribute(`aB`,new vc(u[0],4)),y.setAttribute(`aG`,new vc(u[1],2)),this.g.push(y),this}edges(e,t,n){let r=typeof n==`number`?[n,n,n]:n,i=e.attributes.position,a=e.attributes.normal,o=i.count,s=new Float32Array(o*4),c=new Float32Array(o*2);e.computeBoundingBox();let l=e.boundingBox,u=[`x`,`y`,`z`].map((e,t)=>(l.max[e]-l.min[e])*r[t]),d=u.indexOf(T2(...u)),f=t.type===`BoxGeometry`,p=this.g.length*.37%1,m=(e,t)=>(t===0?i.getX(e):t===1?i.getY(e):i.getZ(e))*r[t];for(let e=0;e<o;e++){let t=[C2(a.getX(e)),C2(a.getY(e)),C2(a.getZ(e))],n=t.indexOf(T2(...t)),r=[0,1,2].filter(e=>e!==n);f&&s.set([m(e,r[0]),m(e,r[1]),u[r[0]]/2,u[r[1]]/2],e*4);let i=n===d?r[0]:d,o=r.find(e=>e!==i)??r[1];c.set([m(e,o)*.45+p,m(e,i)*.16+p*3],e*2)}return[s,c]}box(e,t,n,r,i,a,o,s,c,l){return this.add(new od(t,n,r),e,i,a,o,s,c,l)}cyl(e,t,n,r,i,a,o,s,c,l,u=14,d){return this.add(new sd(n,t,r,u,1,!!d),e,i,a,o,s,c,l)}ball(e,t,n,r,i,a){return this.add(new _p(t,18,12),e,n,r,i,0,0,0,a)}tor(e,t,n,r,i,a,o,s,c,l=E2){return this.add(new vp(t,n,8,26,l),e,r,i,a,o,s,c)}lathe(e,t,n,r,i,a,o,s,c=22){return this.add(new mp(t.map(e=>new K(e[0],e[1])),c),e,n,r,i,a,o,s)}bar(e,t,n,r,i=6){let a=new q(...n),o=new q(...r),s=a.distanceTo(o),c=a.clone().add(o).multiplyScalar(.5),l=new ra().setFromUnitVectors(new q(0,1,0),o.sub(a).normalize()),u=new co().setFromQuaternion(l);return this.add(new sd(t,t,s,i),e,c.x,c.y,c.z,u.x,u.y,u.z)}lattice(e,t,n,r,i,a=0,o=.035){for(let s=0;s<i;s++){let c=s/i,l=(s+1)/i,u=t+(n-t)*c,d=t+(n-t)*l,f=a+r*c,p=a+r*l;for(let[t,n,r,i]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])this.bar(e,o,[t*u,f,n*u],[t*d,p,n*d],5),this.bar(e,o*.6,[t*u,f,n*u],[r*d,p,i*d],4),this.bar(e,o*.6,[t*d,p,n*d],[r*d,p,i*d],4)}return this}geo(){let e=v2(this.g);return this.g=[],e}};function s4(e,t){let n=new tm({vertexColors:!0,map:e.c,normalMap:e.n,roughnessMap:e.r,roughness:1,metalness:1,normalScale:new K(.55,.55)});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aM; attribute vec4 aB; attribute vec2 aG; varying vec4 vB; varying vec2 vG; varying vec3 vM; varying float vH;
#ifdef USE_INSTANCING
attribute vec4 aF;
#else
uniform vec4 aF;
#endif
varying vec4 vF;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM; vB=aB; vG=aG; vF=aF; vH=position.y;`),t.uniforms.aF={value:new ba},t.uniforms.tW={value:e.w},t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`vec3 nk=normal; 
#include <normal_fragment_maps>
 vec2 dg=vec2(dFdx(gW.r),dFdy(gW.r)); vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition); vec3 r1=cross(dpy,nk),r2=cross(nk,dpx); float dt=dot(dpx,r1); vec3 sg=sign(dt)*(dg.x*r1+dg.y*r2); vec3 nw=normalize(abs(dt)*nk-.035*sg); normal=normalize(mix(normal,nw,gNm));`),n.userData.s=t,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vM; varying float vH; varying vec4 vF; varying vec4 vB; varying vec2 vG; uniform sampler2D tW; float gNm,gEd,gCh; vec3 gW;`).replace(`#include <map_fragment>`,`vec3 tx=texture2D(map,vMapUv).rgb; float gl=dot(tx,vec3(.35,.5,.15)); float wear=texture2D(roughnessMap,vMapUv*.31).g; diffuseColor.rgb*=.0; diffuseColor.a=1.;`).replace(`#include <color_fragment>`,`vec3 base=vColor.rgb; gNm=(1.-smoothstep(.2,.35,vM.y))*step(vM.z,.01)*step(vM.x,.8)*(vB.z<.001&&vB.w>.5?0.:1.); gW=texture2D(tW,vG).rgb; vec3 g2=texture2D(tW,vG*vec2(3.1,2.3)+.4).rgb; float ed=vB.z>.001?min(vB.z-abs(vB.x),vB.w-abs(vB.y)):9.; float sz=min(vB.z,vB.w); ed/=clamp(sz*1.4,.12,1.); gEd=smoothstep(.13,.0,ed+(gW.b-.5)*.10); float gr=smoothstep(.62,.05,ed)*.5; float paint=gNm*step(vM.x,.65); gCh=paint*smoothstep(.60,.70,gW.b*.62+g2.b*.30+gEd*.30);vec3 wd=mix(vec3(.115,.058,.026),vec3(.42,.255,.13),gW.g*.65+gW.r*.35)*(.52+.5*g2.r); float bare=gNm*step(.65,vM.x)*step(vM.x,.8); base=mix(base,mix(base*(.45+1.1*gW.r)*(.75+.5*gW.g),wd,.55),bare); vec3 pc=base*vec3(.74,.70,.66)*(.70+.55*gW.r)*(.82+.36*g2.b); base=mix(base,pc,paint); base=mix(base,wd,gCh); base=mix(base,base*vec3(.40,.32,.25),smoothstep(.42,.80,wear)*.55*(1.-vM.z*.2)); base*=1.-gr*.45*step(vM.z,.01); base=mix(base,gNm>.5?wd*1.15:vColor.rgb*1.25+.06,gEd*.55*step(vM.z,.01)); base*=mix(.72+.9*gl,1.,gNm); diffuseColor.rgb=base;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(vM.x*(.6+.9*texture2D(roughnessMap,vRoughnessMapUv).g)+gNm*(.12+.25*(gW.r-.4))+gCh*.35,.04,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vM.z*(1.+vF.y)+vec3(1.,.95,.85)*vF.x*1.6;`)},n.customProgramCacheKey=()=>`ao`+!!t,n}var c4=class{constructor(e,t,n,r,i){e=e.clone(),this.f=new mu(new Float32Array(n*4),4),this.f.setUsage(mi),e.setAttribute(`aF`,this.f),this.m=new Su(e,t,n),this.m.instanceMatrix.setUsage(mi),this.m.frustumCulled=!1,this.m.layers.set(1),this.m.castShadow=!!i,this.m.receiveShadow=!!i,this.n=0,this.max=n,r.add(this.m)}begin(){this.n=0}put(e,t=0,n=0){this.n>=this.max||(this.m.setMatrixAt(this.n,e),this.f.setXY(this.n,t,n),this.n++)}end(){this.m.count=this.n,this.m.visible=this.n>0,this.m.instanceMatrix.needsUpdate=!0,this.f.needsUpdate=!0}};async function l4(e){let t=await(await fetch(`./models/toys.bin`)).arrayBuffer(),n={};for(let e of b2){let r=new cl;r.setAttribute(`position`,new vc(new Float32Array(t,e.o,e.v*3),3));let i=new Uint8Array(t,e.o+e.v*12,e.v*4),a=new Float32Array(e.v*3),o=new Float32Array(e.v*3),s=r.attributes.position;for(let t=0;t<e.v;t++){for(let e=0;e<3;e++)a[t*3+e]=(i[t*4+e]/255)**2.2;o[t*3]=i[t*4+3]/255}r.setAttribute(`color`,new vc(a,3)),r.setAttribute(`aM`,new vc(o,3)),r.setIndex(new vc(new Uint16Array(t,e.o+e.v*16,e.f*3),1)),r.computeVertexNormals();let c=new Float32Array(e.v*2);for(let t=0;t<e.v;t++)c.set([s.getX(t)*2.2,s.getY(t)*2.2+s.getZ(t)],t*2);r.setAttribute(`uv`,new vc(c,2)),n[e.k]=r}return n}var u4=(e,t,n)=>{let r=new Sh;r.index=e.index;for(let t of[`position`,`normal`,`color`])r.setAttribute(t,e.attributes[t]);r.instanceCount=n;let i=new du(r,t);return i.frustumCulled=!1,i},d4=(e,t,n,r,i=.11)=>e.ball(`dark`,i*1.25,t-.03,n,r).ball(`ember`,i,t+.02,n,r).tor(`brass`,i*1.3,i*.24,t,n,r,0,Z/2);function f4(){let e={},t;(t=new o4).ball(`red`,.24,-.12,0,0,[1.3,.9,.9]).tor(`brass`,.23,.035,-.02,0,0,0,Z/2).cyl(`brass`,.07,.07,.5,.05,0,0,Z/2),d4(t,.12,.04,.17,.075),d4(t,.12,.04,-.17,.075),t.box(`steel`,.34,.02,.62,-.18,.22,0,0,0,.25).bar(`iron`,.025,[-.18,0,0],[-.18,.24,0]),e.snip={a:t.geo()},(t=new o4).add(new sd(.015,.11,.74,4),`steel`,.46,.05,0,0,Z/4,-Z/2,[1,1,.4]).tor(`red`,.13,.04,-.44,.1,0,0,0,0).bar(`red`,.04,[-.33,.07,0],[.1,.03,0]),e.snip.b=t.geo(),(t=new o4).cyl(`honey`,.42,.42,.08,0,.34,0).cyl(`honey`,.42,.42,.08,0,-.34,0).cyl(`brass`,.13,.05,.34,.52,0,0,0,0,-Z/2),d4(t,.3,.5,.14,.09),d4(t,.3,.5,-.14,.09),t.box(`wood`,.62,.05,.16,-.4,.38,0).box(`wood`,.62,.05,.16,-.4,-.38,0);for(let e=0;e<6;e++)t.ball(`brass`,.035,S2(e)*.36,.39,x2(e)*.36);e.puffer={a:t.geo()},(t=new o4).lathe(`leather`,[[.2,-.32],[.44,-.25],[.32,-.16],[.47,-.08],[.33,0],[.47,.08],[.32,.16],[.44,.25],[.2,.32]]),e.puffer.b=t.geo(),(t=new o4).ball(`teal`,.27,0,.08,0,[1.2,.8,1]).tor(`brass`,.27,.03,0,.06,0,Z/2);for(let e of[-1,1])for(let n of[-1,0,1])t.bar(`iron`,.025,[n*.16,.02,e*.2],[n*.3,.14,e*.42]).bar(`iron`,.022,[n*.3,.14,e*.42],[n*.34,-.26,e*.46]);d4(t,.24,.16,.1,.06),d4(t,.24,.16,-.1,.06),t.cyl(`honey`,.15,.12,.22,-.12,.34,0),e.patcher={a:t.geo()},(t=new o4).bar(`wood`,.03,[0,.3,0],[.38,.18,0]).add(new sd(.02,.2,.34,3),`steel`,.52,.02,0,0,0,-2.2,[1,1,.25]),e.patcher.b=t.geo(),(t=new o4).ball(`purple`,.34,-.16,0,0,[.8,1.15,.95]).tor(`brass`,.3,.035,-.16,.05,0,Z/2).cyl(`iron`,.05,.05,.5,.1,0,0,0,0,Z/2),d4(t,.06,.32,.12,.085),d4(t,.06,.32,-.12,.085),t.box(`steel`,.05,.5,.22,-.42,.1,0,0,0,.4),e.warden={a:t.geo()},(t=new o4).lathe(`brass`,[[0,.16],[.1,.15],[.4,.1],[.72,.02],[.8,-.02],[.8,-.07],[.7,-.04]],.34,0,0,0,0,-Z/2,30).ball(`red`,.09,.54,0,0).tor(`steel`,.62,.03,.4,0,0,0,Z/2),e.warden.b=t.geo(),(t=new o4).lathe(`wood`,[[0,-.36],[.34,-.36],[.48,.14],[.52,.14],[.52,.2],[.44,.2],[.3,-.3]],0,0,0).tor(`rope`,.43,.04,0,-.05,0,Z/2).tor(`rope`,.37,.04,0,-.24,0,Z/2);for(let e=0;e<7;e++)t.ball(e%2?`red`:`honey`,.16,S2(e*1.2)*.24,.2+e%3*.05,x2(e*1.2)*.24);d4(t,.44,-.06,.16,.08),d4(t,.44,-.06,-.16,.08);for(let e of[-1,1])t.bar(`iron`,.02,[0,.16,e*.5],[0,.95,0]);t.box(`steel`,1.2,.02,.16,0,.98,0).box(`steel`,.16,.02,1.2,0,.99,0),e.lobber={a:t.geo()},(t=new o4).bar(`wood`,.045,[0,0,0],[0,.72,0]).lathe(`brass`,[[0,0],[.14,.03],[.19,.14],[.16,.14],[.1,.05],[0,.03]],0,.72,0),e.lobber.b=t.geo(),(t=new o4).cyl(`green`,.3,.34,.55,-.32,0,0,0,0,Z/2).tor(`brass`,.33,.04,-.1,0,0,0,Z/2).tor(`brass`,.33,.04,-.52,0,0,0,Z/2),d4(t,-.12,.26,.2,.09),d4(t,-.12,.26,-.2,.09);for(let e of[-1,1])t.box(`steel`,.34,.03,.22,-.6,0,e*.4,0,e*.4,0);e.borer={a:t.geo()},(t=new o4).add(new cd(.26,.95,16),`steel`,.42,0,0,0,0,-Z/2);for(let e=0;e<26;e++){let n=e/26,r=.3*(1-n)+.02,i=e*.8;t.ball(`dark`,.045*(1.2-n),-.02+n*.86,S2(i)*r,x2(i)*r)}e.borer.b=t.geo(),(t=new o4).lathe(`iron`,[[0,.46],[.08,.44],[.1,.36],[.3,.24],[.32,.19],[.05,.19]]).lathe(`iron`,[[0,-.34],[.22,-.34],[.28,-.28],[.28,-.22],[0,-.22]]);for(let e=0;e<4;e++){let n=e*Z/2+Z/4;t.bar(`iron`,.022,[S2(n)*.25,-.24,x2(n)*.25],[S2(n)*.25,.22,x2(n)*.25])}t.tor(`brass`,.1,.02,0,.56,0).box(`ice`,.3,.015,.5,-.22,.3,.42,.3,0,.2).box(`ice`,.3,.015,.5,-.22,.3,-.42,-.3,0,.2),e.glim={a:t.geo()},(t=new o4).ball(`lamp`,.15,0,0,0,[1,1.35,1]),e.glim.b=t.geo(),(t=new o4).ball(`teal`,.34,0,0,0).tor(`brass`,.37,.045,0,0,0,Z/2),d4(t,.24,.12,.22,.1),d4(t,.24,.12,-.22,.1),t.cyl(`iron`,.06,.06,1,0,0,0).ball(`red`,.1,0,.52,0).ball(`red`,.1,0,-.52,0),e.spinner={a:t.geo()},t=new o4;for(let e=0;e<2;e++){let n=e*Z;t.bar(`brass`,.04,[S2(n)*.36,x2(n)*.36,0],[S2(n)*.86,x2(n)*.86,0]).cyl(`brass`,.12,.07,.2,S2(n)*.92,x2(n)*.92,0,0,0,n-Z/2).tor(`steel`,.62,.03,0,0,0,0,0,n+.25,1.9)}e.spinner.b=t.geo(),(t=new o4).cyl(`wood`,.4,.4,.09,0,.28,0).cyl(`wood`,.4,.4,.09,0,-.28,0).tor(`brass`,.4,.025,0,.28,0,Z/2).tor(`brass`,.4,.025,0,-.28,0,Z/2),d4(t,.24,.42,.12,.08),d4(t,.24,.42,-.12,.08),e.bobbin={a:t.geo()},t=new o4;for(let e=0;e<8;e++)t.tor(`copper`,.27,.032,0,-.21+e*.06,0,Z/2);e.bobbin.b=t.geo(),(t=new o4).cyl(`red`,.42,.42,.2,-.52,0,0,0,0,Z/2,0,24).tor(`brass`,.43,.03,-.42,0,0,0,Z/2);for(let e=0;e<16;e++)t.box(`red`,.2,.05,.05,-.52,S2(e/16*E2)*.43,x2(e/16*E2)*.43);return d4(t,-.38,.5,.14,.09),d4(t,-.38,.5,-.14,.09),t.ball(`honey`,.26,-.24,-.08,0,[.7,1,1]).tor(`ember`,.3,.02,.52,0,0,0,Z/2),e.jar={a:t.geo()},(t=new o4).lathe(`glass`,[[.3,.56],[.34,.52],[.33,.44],[.46,.3],[.48,-.3],[.4,-.42]],0,0,0,0,0,-Z/2,26),e.jar.b=t.geo(),e}var{atan2:p4}=Math,m4=class{constructor(e,t){this.d=new Uint8Array(25600),this.b=new Float32Array(6400),this.b2=new Float32Array(6400),this.t=new pu(this.d,80,80,un),this.t.minFilter=this.t.magFilter=vt,this.t.needsUpdate=!0,this.rev=-1,this.fr=new Float32Array(6400),this.pd=new Float32Array(6400),this.u={tD:{value:this.t},tB:{value:null},tS:{value:e.amber},tC:{value:e.caught},tE:{value:null},uA:{value:0},uP:{value:new K},uRes:{value:new K(1,1)},uT:{value:0},uSun:{value:new q(.4,.7,.5)},uSC:{value:new q(1,1,1)},uAmb:{value:1},uH:{value:[0,1,2].map(()=>new ba(0,0,0,0))},uHeat:{value:0},uRing:{value:-1},uGrow:{value:1},uFlip:{value:0},uTint:{value:new q(1,1,1)},uL:{value:new ba(0,0,0,0)}};let n=new gp(24,24);this.m=new du(n,new Ep({uniforms:this.u,transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 p; uniform vec2 uP; void main(){ p=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(position.xy+uP,0.,1.); }`,fragmentShader:`
      varying vec2 p; uniform sampler2D tD,tB,tS,tC,tE; uniform float uA,uT,uAmb,uHeat,uRing,uGrow; uniform vec2 uRes,uP; uniform vec3 uSun,uSC,uTint; uniform vec4 uH[3],uL; ${s2}
      vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.-min(c,vec3(.975))); }
      vec4 bic(vec2 l){ vec2 q=l/${D.toFixed(2)}+vec2(${40 .toFixed(1)},${40 .toFixed(1)}); vec2 i=floor(q-.5)+.5,f=q-i; vec2 w0=f*(-.5+f*(1.-.5*f)); vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,c=(1.+3.*f+3.*f*f-3.*f*f*f)/6.,d=f*f*f/6.; vec2 g0=a+b,g1=c+d; vec2 h0=(i-1.+b/g0)/vec2(80.,80.),h1=(i+1.+d/g1)/vec2(80.,80.); return g0.y*(g0.x*texture2D(tD,h0)+g1.x*texture2D(tD,vec2(h1.x,h0.y)))+g1.y*(g0.x*texture2D(tD,vec2(h0.x,h1.y))+g1.x*texture2D(tD,h1)); }
      vec4 raw(vec2 l){ return texture2D(tD,l/${(80*D).toFixed(1)}+.5); }
      float hgt(vec4 s){ float e=smoothstep(.42,.98,s.r); return sqrt(e)*.34+s.b*.95; }
      void main(){ float cs=cos(uA),sn=sin(uA); vec2 l=vec2(p.x*cs+p.y*sn,-p.x*sn+p.y*cs); if(max(abs(l.x),abs(l.y))>7.95) discard;
        vec3 s1=texture2D(tS,l*.17).rgb,s2=texture2D(tS,l*.43+.37).rgb; vec2 wob=(vec2(vn(l*2.3),vn(l*2.3+9.))-.5)*.16+(vec2(vn(l*9.),vn(l*9.+5.))-.5)*.05; vec4 S=bic(l+wob); float d=S.r; float fw=fwidth(d)+.004; float a=smoothstep(.5-fw,.5+fw,d); float halo=smoothstep(.10,.5,d)*(1.-a);
        if(d<.05) discard; float e=.10; float hx=hgt(bic(l+wob+vec2(e,0.)))-hgt(bic(l+wob-vec2(e,0.))),hy=hgt(bic(l+wob+vec2(0.,e)))-hgt(bic(l+wob-vec2(0.,e))); vec2 g=vec2(hx,hy)/(2.*e); float T=S.b; vec2 rip=(s1.rg-.5)*.62+(s2.rg-.5)*.18; vec3 Nl=normalize(vec3(-g*1.15+rip*(.35+.5*T),1.)); vec3 N=vec3(Nl.x*cs-Nl.y*sn,Nl.x*sn+Nl.y*cs,Nl.z);
        float thick=smoothstep(.5,1.,d)*.22+T*T*1.45; vec2 uv=gl_FragCoord.xy/uRes; vec3 bg=textureLod(tB,clamp(uv-N.xy*(.05+.11*T),.002,.998),.0+T*1.1).rgb;
        float flow=fbm5(l*vec2(.55,.9)+vec2(fbm3(l*.7)*2.4,0.)); vec3 sig=vec3(.24,1.02,4.8)*(1.+1.3*(flow-.5)); vec3 trans=exp(-sig*(thick*1.55+.16)); float bl=dot(bg,vec3(.3,.59,.11)); vec3 bw=mix(vec3(bl)*vec3(1.05,.92,.70),bg,.45); vec3 c=.80*bw*min(1.,1.15/max(bl,.01))*trans*clamp(pow(bl*1.55,1.7)+.10,.0,1.5);
        // light that has come through the lump from the sun's side
        vec2 sd=normalize(uSun.xy+vec2(.0001)); sd=vec2(sd.x*cs+sd.y*sn,-sd.x*sn+sd.y*cs); float od=0.; for(int i=1;i<=5;i++) od+=raw(l+sd*float(i)*.55).b*.55; float thru=exp(-od*.62); float fl=fbm5(l*vec2(.42,.62)+vec2(fbm3(l*.55+3.)*3.2,fbm3(l*.5)*1.6)); vec3 body=mix(vec3(.22,.034,.002),vec3(1.02,.40,.030),smoothstep(.34,.66,fl)); trans*=mix(vec3(.55,.40,.30),vec3(1.),smoothstep(.30,.62,fl)); c*=mix(vec3(.62,.42,.30),vec3(1.05),smoothstep(.30,.62,fl)); float mk=1.-exp(-thick*1.5); c+=body*uSC*(thru*thru*.26+.012)*mk*(.6+.6*max(0.,dot(N,uSun))); c+=body*uAmb*.20*mk*(.6+.5*N.y);
        // hearts burn inside it
        vec3 glow=vec3(0.); for(int i=0;i<3;i++){ vec2 q=l-uH[i].xy; float r=length(q); float k=uH[i].z; glow+=k*(vec3(1.5,.48,.03)*exp(-r*1.05)*.95+vec3(1.,.16,.004)*exp(-r*.40)*.10); if(uRing>=0.&&uH[i].w>.5){ float w=abs(r-uRing); float n=.7+.6*vn(l*3.+uT); glow+=vec3(3.4,.95,.16)*exp(-w*w*7.)*n+vec3(1.2,.16,.02)*exp(-max(0.,uRing-r)*1.4)*step(r,uRing)*.8; } } glow*=.75+.6*flow; c+=glow*(1.-exp(-thick*2.2));
        c=mix(c,c*vec3(1.35,.62,.42)+vec3(.95,.13,.015)*(.55+.45*sin(uT*16.))*(.4+flow),uHeat*.62);
        // caught things, bubbles, cracks
        vec4 ct=texture2D(tC,l/16.+.5+N.xy*.006); ct.rgb=pow(ct.rgb,vec3(2.2)); float dep=smoothstep(.18,.6,T); c=mix(c,ct.rgb*vec3(1.,.42,.07)*(.45*uAmb+.8*thru*uSC+glow*.7),ct.a*.70*dep); float bub=s1.b*.95+s2.b*.6; c*=1.-.35*smoothstep(.1,.5,bub); c+=vec3(1.,.66,.26)*bub*bub*(.75*uAmb+.8*thru*uSC+glow*.6)*smoothstep(.55,.9,d);
        // skin
        vec3 V=vec3(0.,0.,1.); float fr=.045+.955*pow(1.-max(0.,N.z),4.); vec3 R=reflect(-V,N); vec3 env=dec(textureLod(tE,vec2(atan(R.x,-R.z)/6.2831853+.5,asin(clamp(R.y,-1.,1.))/3.14159265+.5),1.5+2.*T).rgb); c+=env*fr*uAmb*.85; vec3 H=normalize(uSun+V); float nh=max(0.,dot(N,H)); c+=uSC*(pow(nh,420.)*3.4+pow(nh,40.)*.05); vec3 H2=normalize(vec3(-.5,.75,.9)+V); c+=vec3(1.,.95,.85)*pow(max(0.,dot(N,H2)),90.)*.55*uAmb;
        float rim=smoothstep(.98,.55,d); c+=vec3(1.,.56,.13)*rim*(.10*uAmb+.42*thru*uSC+glow*.5); c+=vec3(1.7,.85,.25)*S.a*rim*1.3; c*=mix(1.,.45,smoothstep(.62,.5,d)*.55); vec2 lq=uP+p-uL.xy; c+=vec3(1.,.62,.22)*uL.z*exp(-dot(lq,lq)*.5)*.8;
        { float pk=max(c.r,max(c.g,c.b)); c*=pk>1.?(1.+log(pk)*.55)/pk:1.; } float lu=dot(c,vec3(.3,.6,.1)); c=max(vec3(0.),mix(vec3(lu),c,1.22)); c*=uTint; gl_FragColor=vec4(c*a,max(a,halo*.42)); }`})),this.m.frustumCulled=!1,this.m.renderOrder=2,this.m.layers.set(1),this.m.visible=!1,t.add(this.m)}sync(e,t){if(e.rev===this.rev&&this.w===e&&this.hot<=0)return;let n=e.d,r=this.d,i=this.b,a=this.b2,o=this.fr,s=this.pd,c=this.w!==e||this.bld!==e.o;this.w=e,this.bld=e.o,this.rev=e.rev;let l=1/9;for(let e=0;e<80;e++){let t=0,r=e*80;for(let e=0;e<=4;e++)t+=n[r+e];for(let e=0;e<80;e++)a[r+e]=t*l,t+=(e+4+1<80?n[r+e+4+1]:0)-(e-4>=0?n[r+e-4]:0)}for(let e=0;e<80;e++){let t=0;for(let n=0;n<=4;n++)t+=a[n*80+e];for(let n=0;n<80;n++)i[n*80+e]=t*l,t+=(n+4+1<80?a[(n+4+1)*80+e]:0)-(n-4>=0?a[(n-4)*80+e]:0)}let u=0,d=Math.exp(-t*2.6);for(let t=0;t<6400;t++){c&&(o[t]=0,s[t]=n[t]);let a=s[t]-n[t];s[t]=n[t],o[t]=Math.min(1,o[t]*d+(a>.02?.9:0)),u+=o[t];let l=t*4;r[l]=n[t]*255,r[l+1]=e.h[t]*255,r[l+2]=i[t]*255,r[l+3]=o[t]*255}for(let e=0;e<6400;e++)if(o[e]>.3)for(let t of[e-1,e+1,e-80,e+80])t>=0&&t<6400&&r[t*4+3]<o[e]*200&&(r[t*4+3]=o[e]*200);this.hot=+(u>.5),this.t.needsUpdate=!0}draw(e,t,n){let r=e&&e.on;if(this.m.visible=!!r,!r)return;this.sync(e,t);let i=this.u;i.uA.value=e.a,i.uP.value.set(e.x,e.y),i.uHeat.value=e.heat,i.uRing.value=e.ring;for(let t=0;t<3;t++){let r=e.hearts[t];r&&r.on?i.uH.value[t].set(r.u,r.v,(r.fake?.12:.55+.45*r.open+r.flash*1.6)*(n.beat||1),1):i.uH.value[t].set(0,0,0,0)}}},{sin:Q,cos:h4,PI:g4,min:_4,max:v4,abs:y4,floor:b4,hypot:x4,random:S4,atan2:C4,sign:w4,exp:T4}=Math,E4=g4*2,e3=(e,t,n)=>e<t?t:e>n?n:e,t3=(e,t,n)=>e+(t-e)*n,$=(e,t)=>e+(t-e)*S4(),n3=new q,r3=new ra,i3=new Ta,a3=new q,o3=new co,s3=(e,t,n,r=0,i=0,a=0,o=1,s=o,c=o)=>i3.compose(n3.set(e,t,n),r3.setFromEuler(o3.set(r,i,a)),a3.set(o,s,c)),c3={dust:[1,.82,.36],wide:[.42,.82,1],strong:[1,.45,.2],homing:[.55,1,.45]},l3={grove:{p:`grove`,sun:[-.42,.46,.55],sc:[3,1.9,1],env:.85,ex:.8,dim:.82,mist:[1,.6,.3],ms:.3,air:[.5,.35,[1.3,.85,.45]],ray:.55,key:1.1,near:`grove`},resin:{p:`resin`,sun:[.52,.7,.45],sc:[2.7,2.6,2.4],env:.75,ex:.62,dim:.8,mist:[.66,.8,.98],ms:.32,air:[.25,1.1,[1,1,1]],ray:.15,key:.9},hollow:{p:`hollow`,sun:[-.3,.74,.42],sc:[1.9,1.35,.75],env:1.2,ex:1.05,dim:.72,mist:[.55,.32,.14],ms:.22,air:[.8,.12,[1.2,.8,.4]],ray:.5,key:1.4},root:{p:`root`,sun:[.18,.86,.45],sc:[1,1.45,1.6],env:1.5,ex:1,dim:.85,mist:[.1,.2,.24],ms:.3,air:[.7,.2,[.55,.8,.9]],ray:.28,key:1.5},sky:{p:`blossom`,sun:[.25,.5,-.05],sc:[3,2,1.45],env:.75,ex:.52,dim:.84,mist:[1,.7,.62],ms:.12,air:[1,1.9,[1.5,1.1,1.15]],ray:.35,key:1.1,near:`blossom`},end:{p:`spring`,sun:[.4,.55,.35],sc:[2.9,2.2,1.7],env:.8,ex:.72,dim:1,mist:[1,.78,.7],ms:.16,air:[1,.7,[1.6,1.15,1.2]],ray:.5,key:1.2,near:`blossom`}},u3=class{constructor(e){this.stage=new d2(e),this.t=0,this.plates={},this.shake=0,this.hurt=0,this.white=0,this.opt={shake:1,flash:1,safe:0,core:1,dim:1,aim:1},this.zone=null,this.camx=0,this.props=[],this.boomT=0,this.demoT=0}async load(e,t){this.q=e;let n=this.stage,r=n.scene;n.setQuality(e);let i=setInterval(()=>t&&t(_4(1,t4.d/v4(t4.n,12))),80),a=this.T={},[o,s,c,l,u,d,f,p,m,h]=await Promise.all([n4(`tex/wood.webp`,{repeat:!0,an:8}),n4(`tex/t_steel_c.webp`,{srgb:!0,repeat:!0,an:8}),n4(`tex/t_hullplate_n.webp`,{repeat:!0}),n4(`tex/t_steel_r.webp`,{repeat:!0}),n4(`tex/amber.webp`,{repeat:!0,an:8}),n4(`tex/caught.webp`),n4(`tex/wing_sable.webp`,{srgb:!0}),n4(`tex/wing_bib.webp`,{srgb:!0}),n4(`tex/wing_quill.webp`,{srgb:!0}),l4()]);clearInterval(i),a.amber=u,a.caught=d,a.wing={sable:f,bib:p,quill:m},this.toy=h,this.mat=s4({c:s,n:c,r:l,w:o},!0),this.mat2=s4({c:s,n:c,r:l,w:o},!0),this.mat2.side=2,this.glassM=s4({c:s,n:c,r:l,w:o},!0),this.glassM.transparent=!0,this.glassM.opacity=.35,this.glassM.depthWrite=!1,this.glassM.side=2;let g=e!==`low`;n.r.shadowMap.enabled=g,n.r.shadowMap.type=1;let _=e=>(e.layers.enable(1),r.add(e),e);this.sun=_(new xh(0xffffff,1)),r.add(this.sun.target),this.sun.castShadow=g,this.sun.shadow.mapSize.set(2048,2048);let v=this.sun.shadow.camera;v.left=-15,v.right=15,v.top=12,v.bottom=-12,v.near=1,v.far=80,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,this.key=_(new xh(0xffffff,1)),this.key.position.set(-5,7,16),this.boomL=_(new vh(0xffa050,0,16,1.4)),this.heartL=_(new vh(0xffa040,0,13,1.3)),this.sapL=_(new vh(0xffb040,0,5,1.5)),this.buildBack(),this.cols=this.buildCols(),this.shots=new m2,r.add(this.shots.mesh),this.sparks=new g2(g?1500:700),this.sparks.meshes.forEach(e=>r.add(e)),this.snow=new _2(1800),r.add(this.snow.mesh),this.ambers=[0,1,2].map(()=>new m4(a,r));let y=f4();this.foes={};for(let e in y)this.foes[e]={a:new c4(y[e].a,this.mat,e===`snip`?20:14,r,g),b:new c4(y[e].b||y[e].a,e===`jar`?this.glassM:this.mat,40,r,g&&e!==`jar`)};let b=function(){let e={},t;(t=new o4).lathe(`red`,[[0,-.2],[.1,-.24],[.2,-.18],[.28,0],[.26,.16],[.14,.24],[.04,.2],[0,.16]],0,0,0,0,0,0,18).bar(`bark`,.02,[0,.17,0],[.05,.36,0]).add(new _p(.1,8,6),`green`,.14,.32,0,0,0,.5,[1.4,.25,.7]),e.apple=t.geo(),(t=new o4).add(new ud(.2,0),`brass`,0,0,0),e.chunk=t.geo(),(t=new o4).add(new vp(.14,.045,5,9),`steel`).box(`steel`,.5,.05,.05,.2,0,0),e.cog=t.geo(),(t=new o4).cyl(`steel`,.035,.035,.06,0,0,0,Z/2);{let e=new cf;e.moveTo(0,0),e.quadraticCurveTo(.55,.16,.72,.62),e.quadraticCurveTo(.3,.72,-.1,.4),e.quadraticCurveTo(-.05,.15,0,0),t.add(new fp(e,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}),`steel`,0,0,0)}e.blade=t.geo(),(t=new o4).tor(`brass`,.8,.085,0,0,0).tor(`copper`,.7,.04,0,0,.05).ball(`iron`,.62,0,0,-.35,[1,1,.5]);for(let e=0;e<12;e++){let n=e/12*E2;t.cyl(`brass`,.05,.05,.16,S2(n)*.8,x2(n)*.8,.06,Z/2,0,0,6)}for(let e=0;e<4;e++){let n=e*Z/2+.4;t.bar(`copper`,.07,[S2(n)*.7,x2(n)*.7,-.2],[S2(n)*1.05,x2(n)*1.05,-.45])}e.heart=t.geo(),(t=new o4).ball(`ember`,.4,0,0,-.02,[1,1,.7]);for(let e=0;e<4;e++)t.tor(`brass`,.47,.032,0,0,0,0,e*Z/4+.2,0);t.tor(`iron`,.3,.03,0,0,.33).ball(`brass`,.085,0,0,.45);for(let e=0;e<9;e++){let n=e/9*E2;t.box(`copper`,.1,.09,.1,S2(n)*.54,x2(n)*.54,.06,0,0,n)}t.tor(`copper`,.5,.05,0,0,.06),e.core=t.geo(),(t=new o4).lathe(`wood`,[[0,-.62],[.56,-.62],[.72,.34],[.78,.34],[.78,.44],[.68,.44],[.52,-.54]],0,0,0,0,0,0,24).tor(`iron`,.6,.05,0,-.36,0,Z/2).tor(`iron`,.7,.05,0,.12,0,Z/2).tor(`iron`,.74,.03,0,.42,0,0,0,0,Z);for(let e=0;e<12;e++)t.ball(e%3?`red`:`honey`,.2,S2(e*2.4)*.4,.4+e%4*.04,x2(e*2.4)*.4);e.bucket=t.geo(),(t=new o4).tor(`brass`,.44,.05,0,0,0).ball(`glass`,.34,0,0,0,[1,1,.7]);for(let e=0;e<6;e++){let n=e/6*E2;t.ball(`honey`,.07,S2(n)*.44,x2(n)*.44,0)}e.vial=t.geo(),t=new o4;for(let e=0;e<5;e++){let n=e/5*E2+.3;t.add(new _p(.24,12,8),`#fbe3ea`,S2(n)*.24,x2(n)*.24,0,0,0,n,[1.2,.8,.22])}t.ball(`honey`,.11,0,0,.06),e.flower=t.geo(),t=new o4;for(let e=0;e<7;e++){let n=e/7*E2;t.add(new _p(.28,12,8),[`#dfeaff`,.5,0,1.4],S2(n)*.3,x2(n)*.3,0,0,0,n,[1.3,.55,.22])}t.ball(`lamp`,.13,0,0,.08),e.moon=t.geo(),(t=new o4).add(new hp(.2,0),[`#e2700a`,.1,0,.42],0,0,0,0,0,0,[1,1.7,.7]),e.shard=t.geo(),(t=new o4).add(new _p(.3,16,12),[`#ffb23a`,.15,0,3.4],0,0,0,0,0,0,[1.35,.85,.85]).tor(`honey`,.27,.03,-.05,0,0,0,Z/2),e.seed=t.geo(),(t=new o4).box(`wood`,5,.5,1.2,0,.25,0).box(`iron`,5.1,.16,1.3,0,.02,0);for(let e=0;e<9;e++)t.ball(`steel`,.09,-2.2+e*.55,.25,.62);t.cyl(`steel`,.18,.18,14,0,7.4,0);for(let e=0;e<40;e++)t.tor(`steel`,.2,.035,0,.8+e*.34,0,Z/2+.2);return e.plate=t.geo(),e}();this.small={};let x={shard:g?420:200,chunk:90,cog:40,blade:24};for(let e in b)this.small[e]=new c4(b[e],e===`chunk`||e===`blade`?this.mat2:this.mat,x[e]||12,r,g&&!x[e]);this.debris=new h2(this.small.chunk),this.cogs=new h2(this.small.cog),this.shards=new h2(this.small.shard),this.bk={};for(let e of[`heart`,`core`,`blade`])this.bk[e]=new c4(b[e],e===`blade`?this.mat2:this.mat,e===`blade`?40:8,r,!1),this.bk[e].m.layers.set(0);this.shells=n.q.shells||3,this.moths=[this.moth(`sable`),this.moth(`bib`)],this.bat=this.moth(`quill`),this.mudge=this.plush(`mudge`),this.bossG=new ns,this.propG=new ns,r.add(this.bossG,this.propG),this.buildTide(),this.demo=new M,n.onBg=e=>{for(let t of this.ambers)t.u.tB.value=e,t.u.uRes.value.set(n.W,n.H)},t&&t(1)}lay(e,t=1){return e.traverse(e=>e.layers.set(t)),e}mesh(e,t=this.mat){let n=new du(e,t);return n.castShadow=n.receiveShadow=this.q!==`low`,n}plush(e){let t=new ns,n=function(e){let t=new tm({vertexColors:!0,roughness:.95,metalness:0});return t.userData.u={uN:{value:e},uLag:{value:new q},uFlash:{value:0},uMoon:{value:0}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.userData.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uN; uniform vec3 uLag; varying float vS; varying vec3 vO;`).replace(`#include <begin_vertex>`,`float sh=float(gl_InstanceID)/max(1.,uN-1.); vS=sh; vO=position; vec3 fd=normalize(normal+vec3(-.45,-.30,0.)*sh+uLag*sh*sh); vec3 transformed=position+fd*sh*.062;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vS; varying vec3 vO; uniform float uN,uFlash,uMoon; float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 q=vO*62.; vec3 ci=floor(q); vec3 cf=fract(q)-.5; float hh=h31(ci+7.); if(vS>.01){ float t=vS/(.35+.65*hh); if(t>1.||length(cf)>(.62-.40*t)) discard; } float cl=h31(floor(vO*9.)); diffuseColor.rgb*=(uN<2.?1.12:.52+.76*vS)*(.86+.24*hh)*(.92+.14*cl);`).replace(`#include <emissivemap_fragment>`,`float rimf=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5); totalEmissiveRadiance+=diffuseColor.rgb*(rimf*2.4*(.5+vS)+.10)+vec3(1.,.72,.42)*rimf*.10+vec3(1.,.95,.85)*uFlash*1.4+vec3(.30,.55,1.)*uMoon*(.25+rimf);`)},t.customProgramCacheKey=()=>`fur`,t}(this.shells);return t.add(u4(this.toy[e+`_fur`],n,this.shells),this.mesh(this.toy[e+`_rest`],this.mat2)),t.userData.fm=n,t}moth(e){let t=new ns,n=new ns,r=this.plush(e);t.add(n),n.add(r);let i=e===`quill`,a=[1,-1].map(t=>{let r=function(e,t,n,r){let i=new gp(1,1,8,5),a=new du(i,new tm({map:e,alphaTest:.5,side:2,roughness:.9,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.1}));a.frustumCulled=!1;let o=i.attributes.position,s=i.attributes.uv,c=new Float32Array(o.count),l=new Float32Array(o.count);for(let e=0;e<o.count;e++)c[e]=s.getX(e),l[e]=s.getY(e);return a.flap=(e,a,s=0)=>{for(let i=0;i<o.count;i++){let u=c[i],d=l[i],f=e-a*u*u*1.1,p=.13+u*r*(1-s*.5);o.setXYZ(i,(d-.56)*n-u*.28-s*u*.7,.1+x2(f)*p+x2(d*Z)*.05,t*S2(f)*p)}o.needsUpdate=!0,i.computeVertexNormals()},a.flap(.6,0),a}(this.T.wing[e],t,i?1.15:e===`bib`?1.45:1.35,i?1.5:1.35);return n.add(r),r});i&&(r.position.y=-.1);let o=null;return i||((o=this.mesh(new _p(.21,20,14),new tm({color:0xff9a20,emissive:0xff8a18,emissiveIntensity:1,roughness:.12}))).position.set(-.18,-.26,0),o.castShadow=!1,n.add(o)),this.lay(t),t.visible=!1,this.stage.scene.add(t),{g:t,t:n,w:a,sac:o,fm:r.userData.fm,k:e}}buildBack(){let e=new gp(2,2),t=(t,n)=>{let r={t:{value:null},uR:{value:new ba},uW:{value:36},uT:{value:0},uEx:{value:1},uDim:{value:1},uMist:{value:new q},uMs:{value:0},uRay:{value:0},uSun:{value:new K},uFl:{value:0},uSat:{value:1},uTint:{value:new q(1,1,1)}},i=new du(e,new Ep({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v; uniform vec4 uR; void main(){ v=mix(uR.xy,uR.zw,uv); gl_Position=vec4(position.xy,.9,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D t; uniform float uW,uT,uEx,uDim,uMs,uRay,uFl,uSat; uniform vec3 uMist,uTint; uniform vec2 uSun; ${s2} vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.-min(c,vec3(.985))); } ${t}`,...n}));return i.frustumCulled=!1,this.stage.scene.add(i),i};this.far=t(`void main(){ vec2 p=vec2(v.x/uW+.5,v.y/14.4); vec2 q=p; q.x+=(vn(v*.9+uT*.35)-.5)*.0011*smoothstep(.15,.6,p.y); q.x=q.x<0.?-q.x:q.x>1.?2.-q.x:q.x; vec3 c=dec(texture2D(t,clamp(q,.001,.999)).rgb); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,uSat)*uTint; float n=fbm3(vec2(v.x*.16+uT*.05,v.y*.3-uT*.012)); float lowm=smoothstep(.75,.0,p.y); c=mix(c,uMist*(.5+.6*n),uMs*lowm*(.35+.8*n)); vec2 d=v-uSun; float an=atan(d.x,d.y); float ry=fbm3(vec2(an*7.,uT*.05))*fbm3(vec2(an*19.+3.,uT*.09)); c+=uMist*uRay*ry*1.1*exp(-length(d)*.075); c+=vec3(1.,.7,.4)*uFl; gl_FragColor=vec4(c*uEx*uDim,1.); }`),this.far.renderOrder=-10,this.midM=t(`void main(){ vec2 p=vec2(v.x/uW+.5,v.y/14.4); p.x+=(vn(v*.7+uT*.6)-.5)*.0016*smoothstep(.2,.8,p.y)*uRay; if(p.x<0.||p.x>1.) discard; vec4 c=texture2D(t,p); if(c.a<.004) discard; vec3 k=dec(c.rgb); k*=uTint; k=mix(k,uMist*.5,uMs*.35*smoothstep(.5,.0,p.y)); gl_FragColor=vec4(k*uEx*uDim*c.a,c.a); }`,{transparent:!0,blending:5,blendSrc:201,blendDst:205}),this.midM.renderOrder=-9,this.nearM=t(`void main(){ vec2 p=vec2(v.x/uW+.5,(v.y-1.0)/14.4); p.x+=sin(uT*.8+v.x)*.0010; vec4 c=vec4(0.); for(int i=0;i<9;i++){ vec2 o=vec2(float(i%3)-1.,float(i/3)-1.)*vec2(.0016,.0042); c+=textureLod(t,clamp(p+o,.001,.999),1.5)/9.; } if(c.a<.01) discard; vec3 k=dec(c.rgb); gl_FragColor=vec4(k*uEx*.55*c.a,c.a*.94); }`,{transparent:!0,blending:5,blendSrc:201,blendDst:205}),this.nearM.renderOrder=30,this.nearM.layers.set(1)}buildTide(){let e=this.tu={uT:{value:0},uY:{value:-1},uCx:{value:0}},t=this.tide=new du(new gp(60,9),new Ep({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 p; uniform float uY; void main(){ p=vec2(position.x,position.y-3.); gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y+uY-3.,.2,1.); }`,fragmentShader:`varying vec2 p; uniform float uT; ${s2} void main(){ float s=.16*sin(p.x*1.3+uT*1.7)+.10*sin(p.x*2.9-uT*2.3)+.08*vn(vec2(p.x*3.,uT)); float d=s-p.y; if(d<0.) discard; float n=fbm5(vec2(p.x*.6+uT*.12,p.y*.9-uT*.2)); float w1=vn(vec2(p.x*.9+uT*.5,p.y*2.6-uT*.3)),w2=vn(vec2(p.x*2.3-uT*.4,p.y*5.+uT*.2)); vec3 c=mix(vec3(.42,.085,.006),vec3(1.05,.36,.03),smoothstep(.25,.85,n)*.6+.4*exp(-d*.55)); c+=vec3(2.6,1.35,.42)*exp(-d*9.)+vec3(1.5,.75,.2)*exp(-abs(d-.42)*16.)*.35; c+=vec3(1.4,.9,.45)*smoothstep(.70,.86,w1*.6+w2*.5)*.35*exp(-d*.5); c*=exp(-d*.13)*.85+.20; float b=smoothstep(.93,.99,vn(vec2(p.x*4.,p.y*4.-uT*1.6))); c+=vec3(1.5,.8,.3)*b; gl_FragColor=vec4(c,.90); }`}));t.renderOrder=14,t.frustumCulled=!1,t.layers.set(1),t.visible=!1,this.stage.scene.add(t)}buildCols(){let e=new Sh,t=new gp(1,1);e.setAttribute(`position`,t.attributes.position),e.setIndex(t.index),this.ca=[`iA`,`iB`,`iC`].map(t=>{let n=new mu(new Float32Array(800),4);return n.setUsage(mi),e.setAttribute(t,n),n}),this.cu={uT:{value:0}},this.cn=0;let n=new du(e,new Ep({transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,uniforms:this.cu,vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; varying float vL; void main(){ q=position.xy*2.; vB=iB; vC=iC; vec2 a=iA.xy,b=iA.zw,d=b-a; float L=length(d); vL=L; vec2 t=d/max(L,.001),n=vec2(t.y,-t.x); vec2 p=mix(a,b,position.y+.5)+n*position.x*iB.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,iB.w,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; varying float vL; uniform float uT; ${s2} void main(){ int k=int(vB.y+.5); float x=q.x,y=(q.y*.5+.5)*vL,u=q.y*.5+.5; float a=0.,al=0.; vec3 c=vC.rgb;
        if(k==0){ float core=exp(-x*x*9.); a=(smoothstep(1.,.75,abs(x))*.5+core)*(.8+.3*vn(vec2(y*2.-uT*9.,x*2.))); al=.35*smoothstep(1.,.8,abs(x)); c=mix(c,vec3(1.,.97,.9),core*.85); a*=2.2; }
        else if(k==1){ float e=smoothstep(1.,.90,abs(x))*smoothstep(.78,.92,abs(x)); float st=step(.5,fract(y*1.1-uT*1.8)); a=e*1.4+.10+.12*st; al=a*.3; }
        else if(k==2){ float p=0.,te=smoothstep(0.,.12,u)*smoothstep(1.,.88,u); for(int i=0;i<3;i++){ float f=float(i); float o=(fbm3(vec2(y*(1.1+f*.7)+floor(uT*26.)*7.3+f*9.+vC.a*31.,f+vC.a*7.))-.5)*1.5*te/(1.+f*.35); p+=exp(-abs(x-o)*(24.-f*3.))*(1.7-f*.45); } a=p*2.7+exp(-x*x*5.)*.35; al=min(.5,p*.4); }
        else if(k==4){ a=exp(-x*x*8.)*1.6+exp(-x*x*1.5)*.35; a*=.75+.4*vn(vec2(y*5.-uT*22.,1.)); al=a*.2; }
        else if(k==5){ float da=step(.42,fract(y*2.2-uT*2.4)); a=smoothstep(1.,.35,abs(x))*da; al=a*.55; }
        else { a=smoothstep(1.,.2,abs(x)); al=a*.9; } gl_FragColor=vec4(c*a*vB.z,al*vB.z); }`}));return n.frustumCulled=!1,n.renderOrder=15,n.layers.set(1),this.stage.scene.add(n),n}col(e,t,n,r,i,a,o,s,c,l,u=0,d=.3){if(this.cn>=200)return;let f=this.cn++*4,[p,m,h]=this.ca.map(e=>e.array);p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=d,h[f]=s,h[f+1]=c,h[f+2]=l,h[f+3]=u}async plate(e){return this.plates[e]||=(async()=>{let t=l3[e].p,n=l3[e].near,[r,i,a,o,s]=await Promise.all([n4(`plates/${t}_far.webp`,{an:2}),n4(`plates/${t}_mid.webp`,{an:2}),n?n4(`plates/${n}_near.webp`):null,r4(this.stage.r,`env/${t}.webp`),n4(`env/${t}.webp`)]);return s.wrapS=ft,{f:r,m:i,n:a,e:o,et:s}})()}async setZone(e,t={}){let n=e===`title`?`grove`:e,r=await this.plate(n),i=this.look=l3[n];this.zone=e,this.loop=t.loop||0;let a=this.loop%2==1,o=a?[.26,.36,.66]:[1,1,1],s=a?.5:1;for(let[e,t]of[[this.far,r.f],[this.midM,r.m],[this.nearM,r.n]]){let n=e.material.uniforms;n.t.value=t,n.uEx.value=i.ex,n.uMist.value.set(...i.mist.map((e,t)=>e*o[t])),n.uMs.value=i.ms,n.uRay.value=i.ray,n.uSat.value=a?.6:1.05,n.uTint.value.set(...o),n.uSun.value.set(i.sun[0]*16,13),e.visible=!!t}this.midM.material.uniforms.uW.value=40,this.nearM.material.uniforms.uW.value=46;let c=i.sc.map((e,t)=>e*o[t]);this.stage.scene.environment=r.e,this.stage.scene.environmentIntensity=i.env*s,this.sun.color.setRGB(...c),this.sun.intensity=1.1,this.key.color.setRGB(...i.sc.map((e,t)=>(e*.5+.5)*o[t])),this.key.intensity=i.key*(a?.8:1);for(let e of this.ambers){let t=e.u;t.tE.value=r.et,t.uSun.value.set(...i.sun).setZ(v4(.3,i.sun[2])).normalize(),t.uSC.value.set(...c),t.uAmb.value=e3(i.env*s,.5,1.3),e.rev=-1,e.w=null}let l=i.air;this.snow.u.uAmt.value=l[0],this.snow.u.uWind.value=this.windB=l[1],this.snow.u.uCol.value.set(...l[2].map((e,t)=>e*o[t])),this.bossG.clear(),this.bossId=null,this.buildProps(n),this.next={grove:`resin`,resin:`hollow`,hollow:`root`,root:`sky`,sky:`end`,end:null}[n];for(let e in this.plates)e!==n&&e!==this.next&&e!==`grove`&&(this.plates[e].then(e=>{e.f.dispose(),e.m.dispose(),e.n?.dispose(),e.e.dispose(),e.et.dispose()}),delete this.plates[e]);if(e===`title`){this.demo.build({s:`lump`,a:[4.5],x:6.6,y:7,rot:.05,h:[[`at`,[0,0],1]]},()=>.4);for(let e=0;e<160;e++)this.demo.step(1/60,1)}this.camx=0}prewarm(){this.next&&this.plate(this.next).then(e=>{this.stage.r.initTexture(e.f),this.stage.r.initTexture(e.m)})}buildProps(e){this.propG.clear(),this.props=[];let t={grove:`bucket`,resin:`bucket`,hollow:`glim`,root:`glim`,sky:`bucket`,end:null}[e];if(!t)return;let n=t===`glim`?f4().glim:null,r=t===`glim`?[n.a,n.b]:[this.small.bucket.m.geometry];[-17.2,-12.4,12.8,17.6].forEach((e,t)=>{let n=new ns;for(let e of r){let t=e.clone();t.attributes.aF||t.setAttribute(`aF`,new vc(new Float32Array(t.attributes.position.count*4),4)),n.add(this.mesh(t,this.mat2))}let i=1.5+t*37%10*.12,a=this.mesh(new sd(.03,.03,6,5),new tm({color:7033396,roughness:1}));a.position.y=3.4,n.add(a),n.scale.setScalar(.8),this.lay(n,0);let o={g:n,x:e,y:13.6-i,z:-1.6,i:t,v:0,w:0,gone:0,a:0};this.props.push(o),this.propG.add(n)})}layout(e,t,n){let r=e/t;return this.a=r,this.vw=_4(40,14.4*r),this.F={vw:this.vw,H:r>40/14.4?40/r:14.4},this.stage.resize(e,t,n),this.stage.project(this.F.H,this.camx),this.F}spark(e,t,n,r,i,a,o,s=.07,c=.5,l=7){for(let u=0;u<n;u++){let n=S4()*E4,u=r*$(.2,1);this.sparks.add(0,e,t,.5,h4(n)*u,Q(n)*u,s*$(.6,1.4),c*$(.5,1.2),i,a,o,1,{grav:l,drag:1.6,stretch:.12})}}glow(e,t,n,r,i,a,o,s=1){this.sparks.add(0,e,t,.4,0,0,n,r,i,a,o,s,{drag:0})}ring(e,t,n,r,i,a,o,s,c=.18){this.sparks.add(2,e,t,.4,0,0,n,i,a,o,s,1,{grow:r,drag:0,width:c})}smoke(e,t,n,r,i,a,o,s=.5,c=1.2,l=1.6,u=.6){for(let d=0;d<n;d++)this.sparks.add(1,e+$(-.3,.3),t+$(-.2,.2),.3,$(-c,c),u+$(-.4,c),r*$(.7,1.3),l*$(.7,1.3),i,a,o,s,{drag:1.2,grow:r*.8})}lamp(e,t,n,r,i,a=.3,o=9){this.boomL.position.set(e,t,2),this.boomL.color.setRGB(n,r,i),this.boomI=o,this.boomT=this.boomD=a}quake(e){this.shake=v4(this.shake,e*this.opt.shake)}toss(e,t,n,r,i,a=.5,o=.3,s){for(let c=0;c<r;c++){let r=S4()*E4,c=i*$(.3,1);e.add(t+$(-o,o),n+$(-o,o),$(-.3,.5),h4(r)*c,Q(r)*c+i*.3,$(-3,5),a*$(.4,1.2),s)}}event(e,t,n){let r=[1.6,.75,.16];switch(e){case`fire`:{let e=c3[t.k];this.glow(t.x,t.y,.34,.07,e[0]*1.6,e[1]*1.6,e[2]*1.6);break}case`chip`:this.toss(this.shards,t.x,t.y,1,3,.32,.1,.7),this.spark(t.x,t.y,2,4,...r,.05,.3);break;case`crumb`:this.toss(this.shards,t.x,t.y,2,3.4,.4,.3,.8),this.spark(t.x,t.y,3,3.4,1.8,1,.3,.05,.4);break;case`ready`:this.ring(t.x,t.y,.3,5,.45,2.4,1.5,.5,.2),this.glow(t.x,t.y,1.6,.35,1.6,.9,.25);break;case`empty`:this.smoke(t.x,t.y-.3,1,.18,.6,.5,.4,.4,.5,.5);break;case`launch`:this.ring(t.x,t.y,.3,9,.35,2.6,1.5,.5,.25),this.spark(t.x,t.y,26,9,2.8,1.5,.4,.08,.5),this.smoke(t.x-t.f*.6,t.y,4,.3,1,.82,.55,.4,1.4,.7),this.lamp(t.x,t.y,1,.65,.25,.3),this.quake(.25);break;case`ping`:this.spark(t.x,t.y,4,5,2.4,2.2,1.8,.04,.2),this.ring(t.x,t.y,.1,2,.16,1.2,1.1,.9);break;case`clank`:this.spark(t.x,t.y,6,6,2.6,2.2,1.4,.05,.25),this.ring(t.x,t.y,.12,3,.18,1.8,1.5,.9);break;case`hit`:this.spark(t.x,t.y,4,5,2.4,1.9,1.1,.05,.26);break;case`kill`:{let e=t.r;this.glow(t.x,t.y,e*3,.16,2.2,1.3,.5),this.ring(t.x,t.y,e*.5,7,.32,2.2,1.2,.4,.22),this.spark(t.x,t.y,16,9,2.6,1.4,.4,.07,.55),this.toss(this.debris,t.x,t.y,5,6,.8),this.toss(this.cogs,t.x,t.y,3,7,.9),this.smoke(t.x,t.y,3,.36,.32,.28,.26,.5,1,1),this.lamp(t.x,t.y,1,.6,.25,.22,6);break}case`eshot`:this.glow(t.x,t.y,.7,.12,2,.5,.15);break;case`lob`:this.smoke(t.x,t.y,1,.2,.7,.5,.35,.4);break;case`entry`:this.ring(t.x,t.y,.3,4,.4,.9,.5,.25,.14);break;case`snipwarn`:case`borewarn`:case`wirewarn`:case`jarwarn`:this.ring(t.x,t.y,1.6,-3,.4,2.6,.7,.2,.2),this.glow(t.x,t.y,1,.3,2,.4,.1);break;case`bore`:this.toss(this.shards,t.x,t.y,14,8,.7,.4),this.quake(.2);break;case`puffed`:this.smoke(t.x,t.y,5,.4,.9,.8,.5,.4,2,.8);break;case`tell`:t.k!==`slam`&&(this.ring(t.x,t.y,3.2,-3.4,.8,2.6,.6,.16,.16),this.tellT=t.d,this.tellX=t.x,this.tellY=t.y);break;case`dash`:this.ring(t.x,t.y,.5,9,.35,1.8,1.2,1);break;case`slab`:if(t.k===`slam`){this.quake(.9);for(let e=-4;e<=4;e++)this.smoke(t.x+e*.7,1.4,2,.5,.62,.5,.38,.5,2,1.1);this.toss(this.debris,t.x,1.5,10,9,.9,2.4)}else this.quake(.2);break;case`dropwarn`:t.k===2&&this.sparks.add(1,t.x,t.y,.3,0,-.6,.3,.7,.35,.22,.08,.6);break;case`splat`:this.spark(t.x,t.y+.2,7,5,2,.8,.15,.07,.4);break;case`thud`:this.smoke(t.x,t.y,2,.25,.5,.4,.28,.4);break;case`gustwarn`:this.gust={d:t.d,t:0};break;case`beat`:this.quake(.12);break;case`flush`:this.white=v4(this.white,.1*this.opt.flash),this.quake(.4);break;case`dodge`:this.ring(t.x,t.y,1,6,.4,1.4,1.6,2.2);break;case`shatter`:{let e=t.w,n=h4(e.a),r=Q(e.a),i=[];for(let t=1;t<80;t+=2)for(let n=1;n<80;n+=2)e.d[t*80+n]>.45&&i.push([(n+.5)*D-80*D/2,(t+.5)*D-80*D/2]);let a=_4(i.length,this.q===`low`?110:250);for(let t=0;t<a;t++){let[a,o]=i[b4(S4()*i.length)],s=e.x+a*n-o*r,c=e.y+a*r+o*n,l=x4(a,o)+.5;this.shards.add(s,c,$(-.4,1.2),(s-e.x)/l*$(3,10),(c-e.y)/l*$(3,9)+$(0,4),$(-2,7),$(.7,2.1),$(1.2,2.6)),t%5==0&&this.spark(s,c,2,5,2.4,1.2,.3,.08,.8,3)}this.glow(t.x,t.y,6,.35,1.3,.6,.12),this.ring(t.x,t.y,1,20,.6,2.6,1.5,.5,.12),this.lamp(t.x,t.y,1,.7,.3,.7,22),this.quake(.75),this.white=v4(this.white,.13*this.opt.flash);break}case`heartHit`:this.ring(t.x,t.y,.5,14,.45,3,2.2,1.1,.2),this.glow(t.x,t.y,4,.25,3,2,.8),this.spark(t.x,t.y,46,14,3,1.8,.6,.09,.8),this.lamp(t.x,t.y,1,.8,.4,.4,18),this.quake(.6),this.toss(this.cogs,t.x,t.y,6,9,1);break;case`heartOut`:this.toss(this.debris,t.x,t.y,10,9,1.1),this.smoke(t.x,t.y,6,.6,.3,.27,.25,.5,1.6,1.4);break;case`open`:this.ring(t.x,t.y,.5,3,.3,2,1.2,.4);break;case`shut`:this.ring(t.x,t.y,1.3,-2.4,.25,1.2,1.3,1.5);break;case`bounce`:this.spark(t.x,t.y,24,10,2.8,2.2,1.2,.07,.4),this.ring(t.x,t.y,.3,7,.3,2,1.8,1.4),this.quake(.3);break;case`catch`:this.ring(t.x,t.y,1.6,-4,.35,2.4,1.6,.5),this.glow(t.x,t.y,1.8,.3,1.8,1,.3);break;case`swallow`:this.ring(t.x,t.y,1.8,-4,.4,1.8,.5,.12),this.smoke(t.x,t.y,3,.35,.9,.5,.15,.4,.8,.7);break;case`fooled`:this.smoke(t.x,t.y,9,.6,.6,.4,.7,.5,2,1.3);break;case`hurt`:this.hurt=1,this.quake(.8),this.ring(t.x,t.y,.4,9,.4,2.6,.5,.2),this.toss(this.debris,t.x,t.y,4,5,.4),this.white=v4(this.white,.15*this.opt.flash);break;case`patch`:this.ring(t.x,t.y,.5,5,.4,1.4,1.8,2.2);break;case`puff`:this.smoke(t.x,t.y,1,.22,.8,.55,.4,.4,.5,.5);break;case`pollen`:this.spark(t.x,t.y,3,3,1.4,1.6,2.2,.06,.5,-2);break;case`graze`:this.spark(t.x,t.y,2,4,2,2,2.4,.04,.2);break;case`light`:this.glow(t.x,t.y,5,.3,2.2,1.7,.8),this.ring(t.x,t.y,.5,12,.35,2,1.6,.7);break;case`upgrade`:case`life`:case`moon`:{let n=e===`moon`?[1.2,1.8,3]:e===`life`?[2.6,1.3,1.7]:c3[t.k].map(e=>e*2.4);this.ring(t.x,t.y,.4,8,.5,...n),this.spark(t.x,t.y,20,6,...n,.07,.7,0),this.glow(t.x,t.y,2.4,.35,...n.map(e=>e*.7));break}case`secret`:this.spark(t.x,t.y,40,8,3,2.2,.8,.08,1,2),this.ring(t.x,t.y,.5,10,.6,2.8,2,.8);break;case`moonEnd`:this.ring(t.x,t.y,.4,5,.5,.8,1.2,2);break;case`tear`:this.quake(1.1);for(let e of this.props)(e.i%2==t.n%2||t.n>1)&&(e.gone||(e.gone=1,e.v=0,e.w=$(-2,2)));for(let e=0;e<26;e++)this.debris.add($(-19,19),$(12.5,15),$(-2,2),$(-2,2),$(-4,0),$(-1,3),$(.8,2.6),2.6);for(let e=0;e<12;e++)this.smoke($(-19,19),$(11,14),1,1.1,.42,.34,.28,.45,1,2.4,-1.4);this.far.material.uniforms.uFl.value=.12*this.opt.flash,this.tilt=(S4()<.5?-1:1)*.012;break;case`phase`:this.ring(t.x,t.y,1,22,.8,2.4,1.1,.3,.1);break;case`bossDie`:this.quake(1.4);for(let e=0;e<9;e++)setTimeout(()=>{let e=t.x+$(-5,5),n=t.y+$(-4,4);this.glow(e,n,$(2,4),.3,2.6,1.5,.5),this.spark(e,n,24,11,2.8,1.5,.4,.09,.9),this.toss(this.debris,e,n,8,9,1.5),this.toss(this.cogs,e,n,4,9,1.5),this.smoke(e,n,3,.8,.32,.28,.26,.5,2,1.8),this.lamp(e,n,1,.65,.3,.25,16)},e*170)}}setBoss(e){if(this.bossG.clear(),this.bossId=e,this.bossP=null,this.bossV=0,!e||/quill/.test(e))return;let t=function(e){let t={},n=new o4,r=(e,t,r,i=.07)=>{for(let a=0;a<e;a++){let o=a/e*E2;n.ball(`steel`,i,S2(o)*t,x2(o)*t,r)}},i=(e,t,r,i,a,o,s)=>{n.tor(e,t,r,a,o,s);for(let c=0;c<i;c++){let l=c/i*E2;n.bar(e,r*.7,[a,o,s],[a+S2(l)*t,o+x2(l)*t,s])}n.cyl(`brass`,r*2.4,r*2.4,r*3,a,o,s,Z/2)};switch(e){case`grader`:n.cyl(`green`,3.6,3.6,2.6,0,0,-2.6,Z/2,0,0,40,!0).tor(`brass`,3.6,.16,0,0,-1.3).tor(`brass`,3.6,.16,0,0,-3.9);for(let e=0;e<18;e++){let t=e/18*E2;n.bar(`steel`,.07,[S2(t)*3.5,x2(t)*3.5,-1.3],[S2(t)*1.2,x2(t)*1.2,-1.8]).box(`honey`,.5,.1,2.6,S2(t)*3.55,x2(t)*3.55,-2.6,0,0,t)}r(24,3.62,-1.14),t.spin=n.geo();for(let e of[-1,1])n.bar(`red`,.22,[e*3.2,-5.4,-3.2],[+e,-3,-3.2]).bar(`red`,.22,[e*3.2,-5.4,-1.2],[+e,-3,-1.2]),i(`iron`,.9,.13,6,e*3.2,-5.5,-.9);n.box(`red`,7.2,.5,2.6,0,-5,-2.4).box(`wood`,3.4,.18,1.6,4.7,-3.6,-2.2,0,0,-.5).cyl(`iron`,.3,.4,2.6,-3.6,3.8,-2.8).box(`honey`,2.2,1,1.4,3.6,3.9,-2.8),t.body=n.geo(),t.crew=[3.6,4.4,-2.6,1.5];break;case`press`:for(let e of[-1,1]){n.box(`wood`,1.1,15,1.5,e*6.4,1.2,-3).box(`iron`,1.3,.4,1.7,e*6.4,4.6,-3).box(`iron`,1.3,.4,1.7,e*6.4,-3.2,-3).bar(`iron`,.16,[e*5.8,4.6,-2.2],[e*3.4,6.4,-2.2]);for(let t=0;t<4;t++)n.ball(`steel`,.14,e*6.4,5.2-t*.4,-2.1)}n.box(`wood`,15,1.6,1.8,0,6.6,-3).box(`iron`,2.2,1.9,2,0,6.6,-3).box(`wood`,12.4,.9,2.2,0,-5.6,-3);for(let e=0;e<12;e++)n.box(`wood`,.5,4.2,.2,-4.8+e*.87,-3.2,-2.2);n.box(`iron`,11,.25,.3,0,-1.6,-2.1).box(`iron`,11,.25,.3,0,-4.2,-2.1),t.body=n.geo(),n.cyl(`steel`,.55,.55,9,0,4,-3);for(let e=0;e<20;e++)n.tor(`steel`,.6,.09,0,.2+e*.42,-3,Z/2+.16);t.screw=n.geo(),i(`red`,2.6,.16,6,0,0,0),t.wheel=n.geo(),t.wheelAt=[0,7,-1.4],t.crew=[-4.4,7.7,-2.6,1.7];break;case`damkeeper`:for(let e of[-1,1]){n.box(`stone`,2.2,17,2.2,e*7.6,-1,-3.4).box(`iron`,.5,17,.6,e*6.2,-1,-2.4);for(let t=0;t<9;t++)n.box(`stone`,2.5,.28,2.5,e*7.6,-8+t*1.7,-3.4)}n.box(`iron`,15,1,1.4,0,5.2,-3);for(let e=0;e<9;e++)n.bar(`iron`,.1,[-6+e*1.5,4.8,-3],[-5.2+e*1.5,5.8,-3]);for(let e=0;e<7;e++)n.box(`green`,1.7,8.6,.5,-5.4+e*1.8,-.8,-3.6).ball(`brass`,.12,-5.4+e*1.8,2.8,-3.2).ball(`brass`,.12,-5.4+e*1.8,-1.2,-3.2);n.box(`brass`,13,.3,.3,0,2.2,-3.1).box(`brass`,13,.3,.3,0,-2.4,-3.1),t.body=n.geo(),i(`red`,1.7,.14,8,0,0,0),t.wheel=n.geo(),t.wheelAt=[-4.6,5.4,-1.8],t.wheel2=[4.6,5.4,-1.8],t.crew=[0,5.7,-2.6,1.8];break;case`weevil`:n.ball(`green`,1.05,0,0,0,[1.15,1,1]).tor(`brass`,1.02,.09,.2,0,0,0,Z/2);for(let e of[-1,1])n.ball(`dark`,.26,.75,.45,e*.6).ball(`ember`,.2,.88,.48,e*.62).bar(`iron`,.06,[.6,.8,e*.3],[1.3,1.5,e*.7]).ball(`brass`,.12,1.3,1.5,e*.7);n.cyl(`iron`,.4,.3,.5,1.1,-.1,0,0,0,-Z/2),t.head=n.geo(),n.add(new cd(.42,1.6,18),`steel`,.8,0,0,0,0,-Z/2);for(let e=0;e<34;e++){let t=e/34,r=.48*(1-t)+.03;n.ball(`dark`,.07*(1.2-t),.05+t*1.5,S2(e*.75)*r,x2(e*.75)*r)}t.drill=n.geo(),n.ball(`teal`,.82,0,0,0,[.95,1,1]).tor(`brass`,.82,.07,0,0,0,0,Z/2);for(let e of[-1,1])n.bar(`iron`,.06,[0,-.4,e*.6],[.1,-1,e*.9]).ball(`dark`,.1,.1,-1,e*.9);for(let e=0;e<5;e++)n.ball(`steel`,.06,0,x2(e*.6+.4)*.86,S2(e*.6+.4)*.86);t.seg=n.geo();break;case`grandfather`:n.box(`wood`,12.6,1.2,2,0,7,-3.2).box(`wood`,1.3,17,1.8,-5.9,-1,-3.2).box(`wood`,1.3,17,1.8,5.9,-1,-3.2).add(new cd(4.4,2.6,4),`wood`,0,8.8,-3.2,0,Z/4,0,[1.6,1,.5]),n.cyl(`cream`,5,5,.3,0,0,-3.4,Z/2,0,0,56).tor(`brass`,5.05,.24,0,0,-3.2).tor(`brass`,4.2,.05,0,0,-3.2);for(let e=0;e<12;e++){let t=e/12*E2;n.box(e%3?`dark`:`red`,e%3?.14:.26,.9,.12,x2(t)*4.6,S2(t)*4.6,-3.16,0,0,-t)}t.body=n.geo(),n.bar(`brass`,.1,[0,0,0],[0,-6.4,0]).cyl(`brass`,.95,.95,.3,0,-6.8,0,Z/2,0,0,30).tor(`copper`,.7,.07,0,-6.8,.15),t.pend=n.geo(),t.crew=null;break;case`boilerman`:n.lathe(`green`,[[0,-4.4],[3.2,-4.4],[3.4,-3.8],[3.2,1.2],[2.4,2.4],[1,2.9],[0,3]],0,0,-4,0,0,0,40);for(let e of[-3.4,-1.2,1])n.tor(`brass`,3.32,.12,0,e,-4,Z/2);n.box(`dark`,2.6,1.2,.3,0,-2.2,-.72).box(`ember`,2.2,.8,.3,0,-2.2,-.66);for(let e=0;e<6;e++)n.box(`iron`,.1,.9,.2,-1+e*.4,-2.2,-.5);for(let e of[-1,1])n.tor(`copper`,2.6,.34,e*4.4,1.2,-4,0,0,0,Z).tor(`brass`,.5,.1,e*7,1.2,-4,Z/2).cyl(`copper`,.34,.34,4.8,e*7,-1.2,-4).cyl(`iron`,.5,.5,4,e*1.4,4.4,-4.4);n.tor(`brass`,.7,.1,0,.1,-.6).cyl(`cream`,.66,.66,.08,0,.1,-.62,Z/2,0,0,24).box(`red`,.08,.55,.05,.1,.22,-.52,0,0,-.5),t.body=n.geo(),n.ball(`iron`,1.5,0,0,-1.3,[1,1,.6]).tor(`brass`,1.5,.13,0,0,-1);for(let e=0;e<3;e++)n.cyl(`steel`,.16,.22,.8,-.7+e*.7,1.6,-1.4);t.pod=n.geo(),t.crew=[0,3,-3.4,1.7];break;case`frostfan`:n.tor(`teal`,5.4,.3,0,0,-2.6).tor(`brass`,5.4,.1,0,0,-2.2).tor(`teal`,5.4,.3,0,0,-4.4);for(let e=0;e<20;e++){let t=e/20*E2;n.bar(`steel`,.06,[S2(t)*5.4,x2(t)*5.4,-2.6],[S2(t)*1.1,x2(t)*1.1,-2.1]).bar(`teal`,.1,[S2(t)*5.4,x2(t)*5.4,-2.6],[S2(t)*5.4,x2(t)*5.4,-4.4])}for(let e of[2.4,3.8])n.tor(`steel`,e,.05,0,0,-2.35);n.box(`iron`,1,5,1,0,-7.6,-3.6).box(`ice`,3,.3,.6,0,5.6,-3.4);for(let e=0;e<9;e++)n.add(new cd(.16,.8+e%3*.5,6),`ice`,-1.8+e*.45,5.1,-3.2,Z,0,0);t.body=n.geo();for(let e=0;e<5;e++){let t=e/5*E2;n.add(new od(4,1.9,.12),`ice`,S2(t)*2.8,x2(t)*2.8,-3.5,.5,0,t)}n.ball(`brass`,.9,0,0,-3.5),t.spin=n.geo(),t.fast=1,t.crew=[-3.4,4.9,-2.9,1.5];break;case`greatheart`:n.ball(`copper`,4.6,0,0,-5.4,[1,1.05,.55]);for(let e=0;e<8;e++){let t=e/8*E2;n.tor(`brass`,4.62,.13,0,0,-5.4,0,e*Z/8,0).ball(`steel`,.16,S2(t)*4.4,x2(t)*4.4,-3.6)}n.tor(`brass`,3,.34,0,0,-3.2).tor(`iron`,2.4,.18,0,0,-2.9);for(let e=0;e<16;e++){let t=e/16*E2;n.cyl(`brass`,.18,.18,.5,S2(t)*3,x2(t)*3,-2.9,Z/2,0,0,6)}for(let[e,t,r,i]of[[-3,3,-8,8],[3,3,7,9],[-4,-1,-11,-3],[4,-1,11,-2],[-2,-4,-5,-9],[2,-4,6,-9]])n.bar(`copper`,.55,[e,t,-5.6],[e+(r-e)*5,t+(i-t)*5,-7.4],18).tor(`brass`,.62,.12,e*1.25,t*1.25,-5.6,Z/2,p4(r-e,1)*0,0);n.cyl(`iron`,.5,.7,2.4,-1.4,5.6,-5.4).cyl(`iron`,.5,.7,2,1.4,5.4,-5.4),t.body=n.geo(),t.crew=null}return t}(e),n=this.bossP={K:t},r=(e,t=this.bossG)=>{e.setAttribute(`aF`,new vc(new Float32Array(e.attributes.position.count*4),4));let n=this.mesh(e,this.mat2);return t.add(n),n};if(e===`weevil`)n.segs=Array.from({length:7},()=>r(t.seg)),n.head=r(t.head),n.drill=r(t.drill);else if(n.body=r(t.body),t.spin&&(n.spin=r(t.spin)),t.screw&&(n.screw=r(t.screw)),t.pend&&(n.pend=r(t.pend)),t.wheel&&(n.wheel=r(t.wheel),t.wheel2&&(n.wheel2=r(t.wheel))),t.pod&&(n.pods=[r(t.pod),r(t.pod),r(t.pod)]),t.crew){let[e,n,r,i]=t.crew;this.mudge.position.set(e,n,r),this.mudge.scale.setScalar(i),this.mudge.rotation.y=-g4/2,this.bossG.add(this.mudge)}this.lay(this.bossG,0)}drawBoss(e,t){let n=e&&e.B,r=n?n.id:null;if(r!==this.bossId&&this.setBoss(r),!n)return;this.bossV=_4(1,this.bossV+t*.8);let i=this.bossP,a=this.bossG,o=this.t,s=n.dead||0;if(s>2.4){a.visible=!1;return}a.visible=!0;let c=n.hurtT*.12;if(!i)return;if(i.segs){a.position.set(0,0,0);let e=n.segs;if(!e)return;e.forEach((t,r)=>{let a=r?e[r-1]:[n.x,n.y],o=C4(a[1]-t[1],a[0]-t[0]),c=i.segs[r];c.position.set(t[0],t[1]-s*s*9*(1+r*.1),-.4),c.rotation.set(0,0,o),c.scale.setScalar(1.06-r*.05)});let t=C4(n.y-e[0][1],n.x-e[0][0]);i.head.position.set(n.x,n.y-s*s*8,-.4),i.head.rotation.set(0,0,t),i.drill.position.set(n.x+h4(t)*.9,n.y+Q(t)*.9-s*s*8,-.4),i.drill.rotation.set(o*9,0,t,`ZYX`);return}let l=s>.5?(s-.5)**2*9:0;if(a.position.set(n.x+$(-c,c),(r===`press`||r===`damkeeper`?7.2:n.y)+(1-this.bossV)**2*14-l,0),a.rotation.z=s>.5?(s-.5)*.16:0,i.spin&&(i.spin.rotation.z=-o*(i.K.fast?3.2:.7)*(s?.2:1)),i.screw&&(i.screw.position.y=-.6+.5*Q(o*1.4),i.screw.rotation.y=o*1.8),i.wheel){let[e,t,n]=i.K.wheelAt;i.wheel.position.set(e,t,n),i.wheel.rotation.z=o*1.2}if(i.wheel2){let[e,t,n]=i.K.wheel2;i.wheel2.position.set(e,t,n),i.wheel2.rotation.z=-o*1.2}i.pend&&(i.pend.position.set(0,-1.4,-2.7),i.pend.rotation.z=.3*Q(o*1.9)),i.pods&&i.pods.forEach((t,r)=>{let i=e.walls[r],a=n.phase<2&&i.on;t.visible=a,a&&t.position.set(i.x-n.x,i.y-n.y,-.6)}),i.K.crew&&(this.mudge.rotation.z=.05*Q(o*3),this.mudge.position.y=i.K.crew[1]+y4(Q(o*4))*.08*(n.hurtT>0?4:1))}drawMoth(e,t,n,r,i,a,o={}){let s=this.t;e.g.visible=!0,e.g.position.set(t,n,o.z??.75);let c=t3(-.52,-2.62,(1-r)/2);e.g.rotation.set(0,c,0),e.t.rotation.set(0,0,e3(a*.035+(o.pitch||0),-.6,.6)-y4(i)*.008+(o.eat||0)*.1*Q(s*34)),e.t.position.y=.05*Q(s*5.3+t*.1);let l=o.s||1.12;e.g.scale.setScalar(l);let u=e.k===`quill`,d=u?11:t3(15,30,e3(x4(i,a)/14,0,1));e.ph=(e.ph||0)+this.dt*d;let f=u?.35+.75*Q(e.ph):.52+.62*Q(e.ph),p=.55*h4(e.ph);for(let t of e.w)t.flap(f,p,.15),t.material.emissiveIntensity=.1+(o.moon?.8:0),o.moon?t.material.emissive.setRGB(.5,.75,1.3):t.material.emissive.setRGB(1,1,1);let m=e.fm.userData.u;if(m.uLag.value.set(e3(-y4(i)*.05,-.8,0),e3(-a*.06,-.6,.6),0),m.uFlash.value=o.flash||0,m.uMoon.value=+!!o.moon,e.sac){let t=o.sap||0;e.sac.visible=t>.02,e.sac.scale.setScalar(.35+.75*t+(t>=1?.1*Q(s*9):0)),e.sac.material.emissiveIntensity=.5+t*1.6+(t>=1?1.6:0)}}draw(e,t,n,r={}){this.dt=t,this.t+=t;let i=this.t,a=this.stage,o=this.F;this.cn=0,this.shots.p.begin();for(let e in this.foes)this.foes[e].a.begin(),this.foes[e].b.begin();for(let e in this.small)[`chunk`,`cog`,`shard`].includes(e)||this.small[e].begin();for(let e in this.bk)this.bk[e].begin();for(let e of this.moths)e.g.visible=!1;this.bat.g.visible=!1;let s=this.shots.p,c=e&&e.tide>.05;this.camx=e?e.camx:t3(this.camx,Q(i*.11)*2.5,.02);let l=v4(0,20-o.vw/2),u=e3(this.camx,-l,l);this.shake=v4(0,this.shake-t*2.4);let d=this.shake*this.shake*.32,f=d*Q(i*71),p=d*h4(i*83);this.hurt=v4(0,this.hurt-t*2.2),this.white=v4(0,this.white-t*1.4);let m=this.far.material.uniforms;m.uFl.value=v4(0,m.uFl.value-t*.3),a.project(o.H,u),a.cam.position.x+=f,a.cam.position.y+=p,a.cam.rotation.z=(this.tilt=(this.tilt||0)*T4(-t*1.6))*Q(i*9)*this.opt.shake,a.cam.updateMatrixWorld(),u+=f;let h=(14.4-o.H)/2+p;o.H<14.4&&(a.cam.position.y+=(14.4-o.H)/2,a.cam.updateMatrixWorld());let g=o.vw/2;for(let[t,n]of[[this.far,.3],[this.midM,.8],[this.nearM,1.18]]){let a=u*n;t.material.uniforms.uR.value.set(a-g,h*n,a+g,h*n+o.H),t.material.uniforms.uT.value=i,t.material.uniforms.uDim.value=t3(1,this.look.dim,this.opt.dim)*(r.dim||1)*(e&&(e.phase===`warn`||e.phase===`boss`)?.82:1)}this.sun.target.position.set(u,6,0),this.sun.position.set(...this.look.sun).normalize().multiplyScalar(40).add(this.sun.target.position),this.key.position.x=u-5;let _=e?e.walls:this.zone===`title`?[this.demo]:[];!e&&this.zone===`title`&&this.demo.step(t,.2);let v=null,y=e?1:.8+.2*Q(i*2.4);this.ambers.forEach((n,r)=>{let a=_[r];if(n.u.uT.value=i,n.draw(a,t,{beat:y}),!a||!a.on)return;let o=e&&e.players[0];n.u.uL.value.set(o?o.x:0,o?o.y:0,o?.25+o.sap*.8:0,0);for(let e of a.hearts)if(e.on){v||=e;let t=1+e.flash*.12+a.heat*.06*Q(i*30),n=e.flash*1.4+a.heat*2;if(e.fake)this.bk.heart.put(s3(e.x,e.y,-.5,0,0,0,.8),0,0);else if(this.bk.heart.put(s3(e.x,e.y,-.45,0,0,Q(i*.5)*.2,t),e.flash*.5,n),this.bk.core.put(s3(e.x,e.y,-.35,0,0,i*.4,t*(.86+.1*Q(i*5)+.14*a.heat)),e.flash,e.open*.5+n),e.open<.98)for(let t=0;t<6;t++){let n=t/6*E4+e.open*1.1;this.bk.blade.put(s3(e.x+h4(n)*.7,e.y+Q(n)*.7,-.02+t*.012,0,0,n+2.45-e.open*1.25,1.02),e.flash*.4,0)}}if(a.warn||a.ring>=0&&a.ring<2)for(let e of a.hearts)e.on&&S4()<t*30&&this.spark(e.x+$(-2,2),e.y+$(-2,2),1,2,2.6,.8,.2,.06,.5,-3)}),v?(this.heartL.position.set(v.x,v.y,1.6),this.heartL.intensity=9+v.flash*30):this.heartL.intensity=0,this.drawBoss(e,t);for(let n of this.props)n.gone?(n.v-=14*t,n.y+=n.v*t,n.a+=n.w*t,n.y<-4&&(n.g.visible=!1)):n.a=.06*Q(i*.9+n.i*2)+(e?e.wind*.012:0),n.g.position.set(n.x,n.y,n.z),n.g.rotation.z=n.a;e?this.world(e,t,i,s):this.zone===`title`?this.drawMoth(this.moths[0],.9+.35*Q(i*.7),7.1+.5*Q(i*1.1),1,.6*h4(i*.7),.8*h4(i*1.1),{sap:.5+.5*Q(i*.4),s:1.9,z:1.5}):this.zone===`end`&&(this.drawMoth(this.moths[0],-3+1.6*Q(i*.5),8+.8*Q(i*.9),h4(i*.5)>0?1:-1,2*h4(i*.5),.6*h4(i*.9),{s:1.5}),this.drawMoth(this.moths[1],1.2+1.5*Q(i*.43+2),6.4+.7*Q(i*1.1),h4(i*.43+2)>0?1:-1,1,0,{s:1.1}),this.drawMoth(this.bat,6.5+1.2*Q(i*.37),9+.6*Q(i*.8),-1,1,0,{s:1.6})),this.boomT=v4(0,this.boomT-t),this.boomL.intensity=this.boomT>0?this.boomI*3*this.boomT/this.boomD:0,this.gust&&(this.gust.t+=t,this.gust.t>3.6?this.gust=null:S4()<t*60&&this.sparks.add(0,u-this.gust.d*g,$(1,13),1,this.gust.d*$(14,26),$(-1,1),.09,1.6,.9,.9,1,.5,{drag:0,stretch:.3})),this.snow.u.uT.value=i,this.snow.u.uWind.value=t3(this.snow.u.uWind.value,this.windB+(e?e.wind*.3:0),.02),this.snow.u.uW.value.set(v4(30,o.vw+6),16,0,0),this.snow.mesh.position.x=0,this.tide.visible=!!c,c&&(this.tu.uY.value=e.tide,this.tu.uT.value=i),this.debris.step(t),this.cogs.step(t),this.shards.step(t),this.sparks.step(t),s.end();for(let e in this.foes)this.foes[e].a.end(),this.foes[e].b.end();for(let e in this.small)[`chunk`,`cog`,`shard`].includes(e)||this.small[e].end();for(let e in this.bk)this.bk[e].end();let b=this.cn;for(let e of this.ca)e.clearUpdateRanges(),e.addUpdateRange(0,b*4),e.needsUpdate=!0;this.cols.geometry.instanceCount=b,this.cols.visible=b>0,this.cu.uT.value=i,this.shots.u.uT.value=i,this.shots.u.uSafe.value=this.opt.safe;let x=a.fin.uniforms;x.uHurt.value=this.hurt,x.uFade.value=r.fade||0,x.uWhite.value=this.white,a.render(i)}world(e,t,n,r){let a=e.players[0],o=this.foes;this.sapL.position.set(a.x,a.y-.3,1.4),this.sapL.intensity=a.sap*5+(a.moon>0?10:0),this.sapL.color.setHex(a.moon>0?8961023:0xffb040);for(let i of e.players){let a=i.inv>0&&!e.over&&b4(n*16)%2&&!e.o.god,o=this.moths[i.i];if(e.over&&!e.won)this.drawMoth(o,i.x,i.y-e.pt,i.turn,0,-4,{});else if((!a||i.inv<.1)&&this.drawMoth(o,i.x,i.y,i.turn,i.vx,i.vy,{sap:i.sap,eat:i.eat,moon:i.moon>0&&(i.moon>1.2||b4(n*10)%2)}),this.opt.core&&r.put(i.x,i.y,0,s.hitR*.5,6,1,i.shield?4:6,.8),i.moon>0&&S4()<t*40&&this.sparks.add(0,i.x+$(-.5,.5),i.y+$(-.4,.4),.6,$(-1,1),$(-.5,1.5),.09,.7,.8,1.2,2.2),i.sap>=1&&this.opt.aim&&!e.over){let t=e.trace(i),n=t.hit&&t.hit.open>.45,a=n?[1.5,1.5,.7]:t.hit?[.8,.9,1.1]:[1.3,.42,.12];this.col(i.x+i.face*1,i.y,t.x-i.face*.1,i.y,.062,5,n?1.3:.8,...a,0,.6),t.hit?r.put(t.hit.x,t.hit.y,0,.6,n?7:8,1,0,1):t.w&&r.put(t.x,i.y,0,.27,8,1,0,1)}}for(let i of e.seeds)i.on&&(this.small.seed.put(s3(i.x,i.y,.8,n*12*w4(i.vx),0,i.vx<0?g4:0,1.25),0,.4),r.put(i.x-w4(i.vx)*.5,i.y,i.vx>0?g4/2:-g4/2,.42,6,2.6,0,.8),S4()<t*90&&this.sparks.add(0,i.x,i.y+$(-.2,.2),.5,-i.vx*.1,$(-1,1),.11,.5,2.2,1.2,.35));for(let t of e.darts)t.on&&r.put(t.x,t.y,C4(t.vx,t.vy),t.k===`strong`?.22:.15,6,t.k===`wide`?1.7:2.6,{dust:0,wide:4,strong:5,homing:6}[t.k],1.1);for(let t of e.shots)if(t.on){let e=t.k===1||t.k===3?C4(t.vx,t.vy):t.k===2?t.t*4:0;r.put(t.x,t.y,t.k===3?C4(-t.vx,-t.vy):e,t.r*(t.k===1?1.5:1.12),t.k===4?0:t.k,t.k===1?1.5:1,0,1)}for(let i of e.foes)if(i.on){let e=o[i.k],a=i.fc>=0?1:-1,s=a>0?-.42:-g4+.42,c=.06*Q(n*6+i.ph),l=i.x,u=i.y+c,d=i.flash;if(i.hid){i.st===1&&(this.col(i.x,i.y,i.x+h4(i.a)*30,i.y+Q(i.a)*30,.1,5,1,1.8,.5,.12),S4()<t*40&&this.toss(this.shards,i.x,i.y,1,4,.4),r.put(i.x,i.y,0,.34,8,1,0,1));continue}switch(i.k){case`snip`:{let t=i.st===1?.75:i.st===2?.12:.28+.24*Q(n*18),r=i.st===2?a>0?i.a:g4-i.a:e3((i.vy||0)*.1,-.4,.4)+.2*h4(i.t*2.1);e.a.put(s3(l,u,.55,0,s,r),d,i.st===1?2:0);for(let n of[1,-1])e.b.put(s3(l,u,.55+n*.03,n<0?g4:0,s,r+n*t*1,1.05),d);break}case`puffer`:{let t=1+i.a*.5;e.a.put(s3(l,u,.55,0,s,0,1,t,1),d,i.a),e.b.put(s3(l,u,.55,0,s,0,1+i.a*.15,t,1+i.a*.15),d);break}case`patcher`:{let r=i.a-g4/2;e.a.put(s3(l,u,.5,0,i.dir>0?g4:0,i.dir>0?-r:r),d),e.b.put(s3(l,u,.5,0,i.dir>0?g4:0,(i.dir>0?-r:r)+(i.st>0?.4*Q(n*22):0)),d),i.st>0&&S4()<t*30&&this.spark(i.x-h4(i.a)*.5,i.y-Q(i.a)*.5,1,2,1.8,.9,.2,.06,.4);break}case`warden`:{let t=t3(-g4+.42,-.42,(i.fc+1)/2);e.a.put(s3(l,u,.55,0,t,0),d,i.a*1.5),e.b.put(s3(l,u,.55,0,t,0),d*.3);break}case`lobber`:e.a.put(s3(l,u,.55,0,s,.05*Q(n*2)),d),e.b.put(s3(l+a*.1,u+.1,.7000000000000001,0,s,t3(-.5,1.3,i.a)),d,i.a),i.a>.1&&this.small.apple.put(s3(l+a*.1-a*Q(t3(-.5,1.3,i.a))*.8*.9,u+.1+h4(t3(-.5,1.3,i.a))*.85,.8500000000000001,0,0,0,.8),0,0);break;case`borer`:{let t=i.a;e.a.put(s3(l,u,.55,0,0,t,1,h4(t)<0?-1:1,1),d),i3.compose(n3.set(l,u,.55),r3.setFromEuler(o3.set(n*22,0,t,`ZYX`)),a3.set(1,1,1)),o3.order=`XYZ`,e.b.put(i3,d);break}case`glim`:e.a.put(s3(l,u,.55,0,s,.15*Q(n*3)),d),e.b.put(s3(l,u,.55,0,s,0,1+i.a*.5+.1*Q(n*17)),d,i.a*3),this.sparks.add(0,l,u,.4,0,0,.75+i.a*.5,.05,.9,.55,.2,.5,{drag:0});break;case`spinner`:e.a.put(s3(l,u,.55,0,s,0),d,i.a),e.b.put(s3(l,u,.55,0,0,i.a>=1?i.ph:n*2+i.a*4),d,i.a);break;case`bobbin`:e.a.put(s3(l,u,.55,0,n*5,0,1.05),d),e.b.put(s3(l,u,.55,0,n*5,0,1.05),d,(i.lead?i.a:i.mate?i.mate.a:0)*2),i.lead&&i.mate?.on&&i.a>0&&this.col(i.x,i.y,i.mate.x,i.mate.y,i.a===1?.55:.1,i.a===1?2:5,i.a===1?.9:.8,1.8,.55,.14,i.ph);break;case`jar`:{let r=1.12+(i.a===.5?.06*Q(n*40):0);if(e.a.put(s3(l,u,.55,0,s,0,r),d,i.a*2),e.b.put(s3(l,u,.55,0,s,0,r),0),i.a===1&&S4()<t*70){let e=S4()*E4,t=$(3,7);this.sparks.add(0,l+h4(e)*t,u+Q(e)*t,.5,-h4(e)*t*2.4,-Q(e)*t*2.4,.06,.4,1.6,1.2,.6,1,{drag:0,stretch:.12})}}}}for(let a of e.picks)if(a.on){let e=1+.06*Q(n*6),o=a.x,s=a.y+.08*Q(n*3);if(a.k===`moon`)this.small.moon.put(s3(o,s,.8,.3,Q(n)*.5,n*.7,1.35*e),0,.5+.4*Q(n*5)),this.glow(o,s,1.5,.05,.22,.36,.8);else if(a.k===`life`)this.small.flower.put(s3(o,s,.8,.3,Q(n*1.3)*.5,n*.5,1.3*e));else{let t=c3[Object.keys(i)[a.w]];this.small.vial.put(s3(o,s,.8,0,Q(n*1.6)*.6,0,1.15*e),0,.3),r.put(o,s,0,.26,6,1,[0,4,5,6][a.w],1.4),this.glow(o,s,1.1,.05,t[0]*.3,t[1]*.3,t[2]*.3)}S4()<t*9&&this.spark(o,s,1,1.5,1.8,1.5,.8,.05,.6,1)}for(let n of e.beams){let e=h4(n.a),r=Q(n.a),i=n.x+e*(n.from||0),a=n.y+r*(n.from||0),o=n.x+e*n.len,s=n.y+r*n.len;if(n.live){if(this.col(i,a,o,s,n.w*1.25,0,1,1.8,.85,.22),S4()<t*40){let t=$(1,n.len*.6);this.spark(n.x+e*t,n.y+r*t,1,3,2.4,1.2,.4,.05,.4)}}else n.t<n.warn&&this.col(i,a,o,s,.09,5,.5+.9*n.t/n.warn,1.8,.5,.14)}for(let r of e.slabs){let e=(r.x0+r.x1)/2,i=(r.y0+r.y1)/2,a=(r.x1-r.x0)/2,o=e3(r.t/r.warn,0,1);if(r.k===`slam`){let t=r.t>=r.warn,i=t?_4(1,(r.t-r.warn)/.09):0,s=t?e3((r.t-r.warn-r.on)/.3,0,1):0,c=t?t3(t3(13.6,.9,i*i),13.6,s):13.3+.12*Q(n*50)*o;this.small.plate.put(s3(e,c,.4,0,0,0,a*2/5,1,1),0,0),t||this.col(e,0,e,14.4,a,1,.45+.9*o,1.8,.45,.1)}else if(!r.live)r.t<r.warn&&(r.flat?this.col(-20,i,20,i,(r.y1-r.y0)/2,1,.35+.8*o,1.5,.7,.3):this.col(e,0,e,14.4,a,1,.35+.8*o,1.5,.7,.3));else{let n=r.flat?5:3;for(let a=0;a<n;a++)S4()<t*60&&(r.flat?this.sparks.add(1,$(this.camx-14,this.camx+14),i,.4,r.up*9,$(-.6,.6),.6,.5,.95,.95,.98,.5,{grow:.8}):this.sparks.add(1,e+$(-.3,.3),$(0,14),.4,$(-.6,.6),r.up*9,.6,.5,.95,.95,.98,.5,{grow:.8}));r.flat?this.col(-20,i,20,i,.55,3,.8,.95,.95,1):this.col(e,0,e,14.4,a*.8,3,.8,.95,.95,1)}}for(let t of e.drops){let e=t.t/t.warn;t.k===2?this.small.apple.put(s3(t.x+.1*Q(n*40)*e,t.y-.5,.6,0,0,.3*Q(n*34)*e,1.5)):r.put(t.x,t.y-.2-e*.3,0,.12+.16*e,3,1,0,1),this.col(t.x,t.y-1,t.x,t.y-1-5*e,.07,5,.9*e,1.8,.5,.14)}for(let t of e.buckets)this.col(t.x,14.6,t.bx,t.by+.5,.045,3,1,.22,.15,.08),this.small.bucket.put(s3(t.bx,t.by,.3,0,n*.2,t.th||0,1.1));let c=e.secret;if(c&&c.on&&this.small.apple.put(s3(c.x,c.y,.2,0,n*.3,.1*Q(n*1.3),1.5+c.flash*.15),c.flash*.6+.06,0),e.B&&/quill/.test(e.B.id)){let t=e.B,n=t.dead||0;this.drawMoth(this.bat,t.x,t.y-n*n*3,e.players[0].x>t.x?1:-1,4,0,{s:1.7,z:.3,flash:+(t.hurtT>.6)})}if(e.B&&e.B.charge>.05){let t=e.B.core(e);this.glow(t.x,t.y,1+e.B.charge*1.6,.06,2*e.B.charge,.5,.12,.7)}}},d3={grove:{bpm:96,bars:16,len:40},resin:{bpm:108,bars:16,len:35.55555555555556},hollow:{bpm:92,bars:16,len:41.73913832199546},root:{bpm:116,bars:16,len:33.10344671201814},sky:{bpm:128,bars:16,len:30},menu:{bpm:76,bars:8,len:25.26315192743764},victory:{bpm:112,len:25.714285714285715}},f3={v_intro_0:2.72,v_intro_1:3.45,v_intro_2:1.57,v_intro_3:3.24,v_intro_4:1.72,v_grove_0:2.28,v_grove_1:2.22,v_resin_0:2.75,v_resin_1:1.63,v_hollow_0:3.1,v_hollow_1:1.52,v_root_0:1.88,v_root_1:1.62,v_sky_0:3,v_sky_1:1.77,v_loop_0:2.06,v_ending_0:2.56,v_ending_1:2.19,v_ending_2:2.26,v_ending_3:2.47,v_ending_4:1.59,v_ending_5:1.66,v_first_0:2.34,v_first_1:2.44,v_beat_0:2.84,v_apples_0:2.07,v_shutter_0:2.13,v_patcher_0:2.73,v_turns_0:3.18,v_borer_0:2.54,v_rings_0:2.81,v_moon_0:2.52,v_jar_0:2.87,v_drift_0:2.05,v_bounce_0:1.51,v_swallow_0:3.03,v_ping_0:2.98,v_hurt_0:1.22,v_last_0:2.76,v_again_0:1.88,v_secret_0:2.2,v_grove_rest_0:2.67,v_grove_mini_0:3.11,v_grove_miniend_0:.75,v_grove_boss_0:2.6,v_grove_end_0:2.27,v_grove_end_1:1.01,v_resin_rest_0:2.49,v_resin_mini_0:2.55,v_resin_mini_1:1.56,v_resin_miniend_0:2.2,v_resin_boss_0:1.8,v_resin_end_0:2.75,v_hollow_rest_0:2.55,v_hollow_rest_1:1.88,v_hollow_mini_0:2.67,v_hollow_miniend_0:1.48,v_hollow_boss_0:3.35,v_hollow_end_0:1.74,v_root_rest_0:3.02,v_root_mini_0:2.43,v_root_miniend_0:2.57,v_root_boss_0:2.46,v_root_end_0:2.76,v_sky_rest_0:1.93,v_sky_rest_1:1.8,v_sky_mini_0:3,v_sky_miniend_0:2.31,v_sky_boss_0:1.77,v_sky_end_0:1.61},p3=.25,m3=(e,t,n)=>Math.max(t,Math.min(n,e)),h3=[`dust`,`wide`,`strong`,`homing`,`chip`,`crumb`,`hit`,`ping`,`clank`,`kill`,`eshot`,`needle`,`lob`,`entry`,`thud`,`splat`,`graze`],g3=`ready empty launch heart heartOut shatter bounce catch swallow miss open shut beatwarn beat snipwarn borewarn bore puffed wirewarn wire jarwarn jar beamwarn beam steamwarn steam slamwarn slam swing apple drip gust tideup tidedown tell dash flush hurt patch lost life upgrade moon moonEnd light secret goal supply fade chainBreak chain0 chain1 chain2 chain3 chain4 chain5 chain6 chain7 warn phase tear bossDie fooled dodge roar0 roar1 roar2 roar3 roar4 drop clear start uiMove uiOk uiBack uiNo uiSlide`.split(` `),_3={dust:.05,wide:.05,strong:.05,homing:.05,chip:.04,crumb:.07,hit:.035,eshot:.05,needle:.06,entry:.25,kill:.03,ping:.05,clank:.05,graze:.1,splat:.1,thud:.08,open:.2,shut:.2,drip:.15,beatwarn:.3,beat:.3,wirewarn:.3},v3=class{constructor(e=`./audio/`){this.base=e,this.buf={},this.last={},this.vol={music:.8,effects:.85,voices:1,menus:.7},this.layers=null,this.theme=null,this.amb=null,this.level=0,this.on=!1}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=5,n.attack.value=.003,n.release.value=.18,this.out=t.createGain(),this.out.connect(n),n.connect(t.destination),this.bus={};for(let e of[`music`,`effects`,`voices`,`menus`])(this.bus[e]=t.createGain()).connect(this.out);this.duck=t.createGain(),this.duck.connect(this.bus.music),this.ambG=t.createGain(),this.ambG.connect(this.bus.effects),this.setVol(this.vol)}async unlock(){if(this.init(),this.ctx&&this.ctx.state!==`running`)try{await this.ctx.resume()}catch{}this.on=!0}setVol(e){if(this.vol={...this.vol,...e},!this.ctx)return;let t=this.ctx.currentTime;for(let e in this.bus)this.bus[e].gain.setTargetAtTime((this.vol[e]??1)**1.6*{music:.95,effects:.8,voices:1.25,menus:.55}[e],t,.03)}async get(e){return this.buf[e]?this.buf[e]:this.buf[e]=(async()=>{let t=await(await fetch(this.base+e+`.mp3`)).arrayBuffer();return new Promise((e,n)=>this.ctx.decodeAudioData(t,e,n))})().then(t=>this.buf[e]=t).catch(t=>(console.warn(`sound`,e,t),delete this.buf[e],null))}async preload(){if(this.init(),!this.ctx)return;let e=[...h3.flatMap(e=>[0,1,2,3].map(t=>`s_${e}_${t}`)),...g3.map(e=>`s_`+e)],t=0;await Promise.all(Array.from({length:6},async()=>{for(;t<e.length;)await this.get(e[t++])}))}play(e,t={}){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime;if(n-(this.last[e]||-9)<(t.gap??_3[e]??.02))return;this.last[e]=n;let r=h3.includes(e),i=this.buf[r?`s_${e}_${this.rr=((this.rr||0)+1+(Math.random()*2|0))%4}`:`s_`+e];if(!i||!i.duration)return;let a=this.ctx.createBufferSource();a.buffer=i,a.playbackRate.value=(t.rate||1)*(r?1+(Math.random()-.5)*.12:1);let o=this.ctx.createGain();o.gain.value=t.vol??1,a.connect(o);let s=o;if(t.x!==void 0&&this.ctx.createStereoPanner){let e=this.ctx.createStereoPanner();e.pan.value=m3((t.x-(this.earX||0))/13,-.85,.85),o.connect(e),s=e}return s.connect(this.bus[t.bus||`effects`]),a.start(),a}async music(e,t=1){if(!this.ctx||this.theme===e&&this.rate===t)return;this.theme=e,this.rate=t;let n=d3[e]||{bpm:60},r=n.bars&&e!==`menu`?[`calm`,`tense`,`danger`].map(t=>`m_${e}_${t}`):[`m_`+e],i=await Promise.all(r.map(e=>this.get(e)));if(this.theme!==e||i.some(e=>!e))return;this.stopMusic(1.2);let a=this.ctx,o=a.currentTime+.08,s=i.map((e,r)=>{let i=a.createBufferSource();i.buffer=e,i.playbackRate.value=t,n.bars&&(i.loop=!0,i.loopStart=p3,i.loopEnd=p3+n.len);let s=a.createGain();return s.gain.value=0,i.connect(s),s.connect(this.duck),i.start(o,n.bars?p3:0),{s:i,g:s}});this.layers={L:s,t0:o,bpm:n.bpm*t,name:e},s[0].g.gain.setTargetAtTime(1,o,.4),this.setLevel(this.level,!0);for(let e in this.buf)e.startsWith(`m_`)&&!r.includes(e)&&delete this.buf[e]}stopMusic(e=.8){if(!this.layers)return;let t=this.ctx.currentTime;for(let n of this.layers.L)n.g.gain.cancelScheduledValues(t),n.g.gain.setTargetAtTime(0,t,e/3),n.s.stop(t+e*2);this.layers=null}silence(e=.6){this.theme=null,this.stopMusic(e)}setLevel(e,t){this.level=e;let n=this.layers;if(!n||n.L.length<3)return;let r=this.ctx,i=240/n.bpm,a=r.currentTime-n.t0,o=t?r.currentTime:n.t0+Math.ceil(a/i*2)*i/2;[1,m3(e,0,1),m3(e-1,0,1)].forEach((e,t)=>{t&&n.L[t].g.gain.setTargetAtTime(e,Math.max(o,r.currentTime),.25)})}beat(){let e=this.layers;if(!e||!this.ctx||this.ctx.state!==`running`)return null;let t=this.ctx.outputLatency||this.ctx.baseLatency||0;return(this.ctx.currentTime-e.t0-t)*e.bpm/60}async ambience(e,t=.5){if(!this.ctx||this.ambN===e)return;this.ambN=e;let n=e&&await this.get(`a_`+e);if(this.ambN!==e)return;let r=this.ctx.currentTime;if(this.amb&&=(this.amb.g.gain.setTargetAtTime(0,r,.5),this.amb.s.stop(r+3),null),!n)return;let i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,i.loopStart=p3,i.loopEnd=n.duration-p3;let a=this.ctx.createGain();a.gain.value=0,a.gain.setTargetAtTime(t,r,1),i.connect(a),a.connect(this.ambG),i.start(0,p3),this.amb={s:i,g:a}}async hum(e){if(!this.ctx)return;if(!this.rollS){if(this.rollL)return;this.rollL=1;let e=await this.get(`a_hum`);if(!e)return;let t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.loopStart=p3,t.loopEnd=2.25;let n=this.ctx.createGain();n.gain.value=0,t.connect(n),n.connect(this.bus.effects),t.start(0,p3),this.rollS={s:t,g:n}}let t=this.ctx.currentTime;this.rollS.g.gain.setTargetAtTime(e*.16,t,.08),this.rollS.s.playbackRate.setTargetAtTime(.75+e*.75,t,.08)}async say(e){if(!this.ctx)return 0;let t=await this.get(`v_`+e);if(!t)return 0;let n=this.ctx,r=n.currentTime;if(this.voice)try{this.voice.stop()}catch{}let i=n.createBufferSource();i.buffer=t,i.connect(this.bus.voices),i.start(),this.voice=i;let a=this.duck.gain;return a.cancelScheduledValues(r),a.setTargetAtTime(.63,r,.06),a.setTargetAtTime(1,r+t.duration,.25),t.duration}hush(){if(this.voice)try{this.voice.stop()}catch{}}len(e){return f3[`v_`+e]||2}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}},y3={left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],up:[`ArrowUp`,`KeyW`],down:[`ArrowDown`,`KeyS`],fire:[`Space`,`KeyJ`],launch:[`KeyK`,`KeyE`,`ShiftLeft`],pause:[`Escape`,`KeyP`],left1:[`KeyA`],right1:[`KeyD`],up1:[`KeyW`],down1:[`KeyS`],fire1:[`Space`],launch1:[`KeyF`,`ShiftLeft`],left2:[`ArrowLeft`],right2:[`ArrowRight`],up2:[`ArrowUp`],down2:[`ArrowDown`],fire2:[`Enter`,`Numpad0`],launch2:[`ShiftRight`,`KeyL`]},b3={fire:[0,7,5],launch:[2,6,4,1],pause:[9]},x3=e=>({Space:`Space`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,ShiftLeft:`Left Shift`,ShiftRight:`Right Shift`,Escape:`Esc`,Enter:`Enter`,ControlLeft:`Left Ctrl`,ControlRight:`Right Ctrl`})[e]||e.replace(/^Key|^Digit/,``),S3=(e,t=``)=>(/054c|sony|dualshock|dualsense/i.test(t)?[`✕`,`○`,`□`,`△`,`L1`,`R1`,`L2`,`R2`,`Create`,`Options`]:[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`])[e]||`Button `+e,C3=class{constructor(e){this.el=e,this.down=new Set,this.dev=`keys`,this.keys=structuredClone(y3),this.pad=structuredClone(b3),this.mouse={x:null,y:null,clap:!1,fire:!1,live:!1},this.touch=null,this.menu=[],this.onDevice=()=>{},this.capture=null,this.padPrev={},this.auto=!1,this.drag=!1,this.tFire=!1,this.tLaunch=!1,this.sens=1.25,this.rep=0,this.playing=!1,this.buf=0,this.hold=!1,this.holdOn=!1,this.oneHand=!1,addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault();let t=this.capture;this.capture=null,t(e.code===`Escape`?null:e.code,`key`)}else e.target.tagName!==`INPUT`&&(/^(Arrow|Space|Tab|Backspace|Enter)/.test(e.code)&&e.preventDefault(),(!e.repeat||/^Arrow/.test(e.code))&&this.nav(e.code,e.repeat),e.repeat||(this.down.add(e.code),this.setDev(`keys`),this.mouse.live=!1,this.keys.fire.includes(e.code)&&(this.buf=.12,this.holdOn=!this.holdOn)))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>{this.down.clear(),this.mouse.fire=!1,this.touch=null,this.tFire=this.tLaunch=!1}),addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(Math.abs(e.movementX)+Math.abs(e.movementY)<1||(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.live=!0,this.dev!==`mouse`&&this.setDev(`mouse`)))}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`touch`){if(this.setDev(`touch`),!this.touch){this.touch={id:t.pointerId,x:t.clientX,y:t.clientY,ox:t.clientX,oy:t.clientY,dx:0,dy:0};try{e.setPointerCapture(t.pointerId)}catch{}}}else{if(this.setDev(`mouse`),this.mouse.x=t.clientX,this.mouse.y=t.clientY,t.button===2){this.mRight=.1,t.preventDefault();return}this.mouse.live=!0,this.mouse.fire=!0}t.preventDefault()}),e.addEventListener(`pointermove`,e=>{this.touch&&e.pointerId===this.touch.id&&(this.touch.dx+=e.clientX-this.touch.x,this.touch.x=e.clientX,this.touch.dy+=e.clientY-this.touch.y,this.touch.y=e.clientY)});let t=e=>{e.pointerType===`touch`?this.touch&&e.pointerId===this.touch.id&&(this.touch=null):this.mouse.fire=!1};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}setDev(e){this.dev!==e&&(this.dev=e,this.onDevice(e))}nav(e,t){let n={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,KeyW:`up`,KeyS:`down`,KeyA:`left`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`,KeyR:`retry`,KeyQ:`prev`,KeyE:`next`}[e];this.keys.pause.includes(e)?t||this.menu.push(this.playing||!n?`pause`:n):n&&(!t||n!==`ok`&&n!==`back`)&&this.menu.push(n)}pads(){return navigator.getGamepads?[...navigator.getGamepads()].filter(e=>e&&e.connected):[]}poll(e){this.buf=Math.max(0,this.buf-e),this.mRight=Math.max(0,(this.mRight||0)-e);for(let t of this.pads()){let n=this.padPrev[t.index]||={b:[],t:0,d:null},r=t.buttons.map(e=>e.pressed);r.forEach((e,t)=>{if(e&&!n.b[t]){if(this.setDev(`pad`),this.capture){let e=this.capture;this.capture=null,e(t,`pad`);return}t===0&&this.menu.push(`ok`),t===1&&!this.playing&&this.menu.push(`back`),this.pad.pause.includes(t)&&this.menu.push(`pause`),t===3&&this.menu.push(`retry`),t===4&&this.menu.push(`prev`),t===5&&this.menu.push(`next`),this.pad.fire.includes(t)&&(this.buf=.12,this.holdOn=!this.holdOn)}}),n.b=r;let i=t.axes[0]||0,a=t.axes[1]||0,o=r[12]||a<-.6?`up`:r[13]||a>.6?`down`:r[14]||i<-.6?`left`:r[15]||i>.6?`right`:null;o&&(o===n.d?(n.t-=e,n.t<=0&&(this.menu.push(o),n.t=.11)):(this.menu.push(o),n.t=.38,this.setDev(`pad`))),n.d=o}}padMove(e){let t=e=>Math.abs(e)<.16?0:Math.sign(e)*Math.min(1,(Math.abs(e)-.16)/.72),n=t(e.axes[0]||0),r=-t(e.axes[1]||0),i=e.buttons;return i[14]?.pressed&&(n=-1),i[15]?.pressed&&(n=1),i[12]?.pressed&&(r=1),i[13]?.pressed&&(r=-1),[n,r]}any(e){return!!e&&e.some(e=>this.down.has(e))}read(e,t,n,r){let i={x:0,y:0,fire:!1,launch:!1,tx:null,ty:null},a=t>1,o=this.keys,s=a?e?`2`:`1`:``;i.x=+!!this.any(o[`right`+s])-!!this.any(o[`left`+s]),i.y=+!!this.any(o[`up`+s])-!!this.any(o[`down`+s]),i.fire=this.any(o[`fire`+s]),i.launch=this.any(o[`launch`+s]);let c=this.pads(),l=a?c.length>1?c[e]:e===1?c[0]:null:c[0];if(l){let[e,t]=this.padMove(l);(e||t)&&(i.x=e,i.y=t,this.setDev(`pad`));let n=e=>this.pad[e].some(e=>l.buttons[e]?.pressed);n(`fire`)&&(i.fire=!0),n(`launch`)&&(i.launch=!0)}if(e===0){if((i.x||i.y)&&(this.mouse.live=!1),!a&&this.mouse.live&&this.mouse.x!==null&&this.dev===`mouse`&&([i.tx,i.ty]=r(this.mouse.x,this.mouse.y)),this.mouse.fire&&(i.fire=!0),this.mRight>0&&(i.launch=!0),this.touch){let e=this.touch;if(this.drag){let t=r(e.dx*this.sens,e.dy*this.sens,!0);e.tx=(e.tx??n.x)+t[0],e.ty=(e.ty??n.y)+t[1],e.tx=Math.max(n.x-5,Math.min(n.x+5,e.tx)),e.ty=Math.max(1,Math.min(13.5,e.ty)),e.dx=e.dy=0,i.tx=e.tx,i.ty=e.ty}else{let t=62/this.sens,n=(e.x-e.ox)/t,r=-(e.y-e.oy)/t,a=Math.hypot(n,r);if(a>1.25){let t=(a-1.25)/a;e.ox+=(e.x-e.ox)*t,e.oy+=(e.y-e.oy)*t}if(a>.14){let e=Math.min(1,(a-.14)/.8)/a;i.x=n*e,i.y=r*e}}}(this.tFire||this.auto&&this.dev===`touch`&&this.touch)&&(i.fire=!0),this.tLaunch&&(i.launch=!0),this.buf>0&&(i.fire=!0)}return this.hold&&this.dev!==`touch`&&(i.fire=this.holdOn||i.fire),this.oneHand&&(i.fire=!0),i}rumble(e,t){for(let n of this.pads())n.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.7}).catch?.(()=>{});if(this.dev===`touch`&&navigator.vibrate)try{navigator.vibrate(Math.min(60,t*.3))}catch{}}},w3=1,T3=globalThis.amberorchard,E3={},e6=async e=>{try{if(T3)return await T3.load(e);let t=localStorage.getItem(`amberorchard.`+e)??null;if(t)return JSON.parse(t);let n=localStorage.getItem(`amberorchard.`+e+`.bak`);return n?JSON.parse(n):null}catch{try{return JSON.parse(localStorage.getItem(`amberorchard.`+e+`.bak`))}catch{return E3[e]||null}}},t6=async(e,t)=>{E3[e]=t;try{if(T3)return await T3.save(e,t);let n=`amberorchard.`+e,r=localStorage.getItem(n);return r&&localStorage.setItem(n+`.bak`,r),localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},n6=()=>({walls:0,kills:0,clean:0,long:0,bestRow:0,bestMult:1,bestSkewer:0,eaten:0,graze:0,catches:0,borrowed:0,moonWalls:0,hits:0,misses:0,seeds:0,secret:{},boss:{},perfectZones:0,coopBoss:0,oneCredit:0,finish:{},rush:0,attack:0,loop:0,best:0,time:0,runs:0}),r6=()=>({v:w3,made:Date.now(),at:Date.now(),stats:n6(),goals:[],zones:[`grove`],check:null,load:{mode:`story`,diff:`normal`,weapon:`dust`,charm:`none`,players:1,zone:`grove`},seenIntro:!1,done:!1}),i6={v:w3,quality:`auto`,music:.8,effects:.85,voices:1,menus:.7,shake:1,flash:1,safe:0,core:1,subs:1,subSize:1,auto:0,drag:0,aim:1,map:1,hints:1,speed:1,bright:1,dim:1,sens:1.25,hold:0,oneHand:0,display:`full`,uncap:0,keys:null,pad:null,slot:0,fps:0,scores:{story:[],endless:[],rush:[],attack:[]},name:`SBL`};function a6(e,t){if(!e)return t();let n=t();for(let t in n)e[t]===void 0&&(e[t]=n[t]);if(e.stats){let t=n6();for(let n in t)e.stats[n]===void 0&&(e.stats[n]=t[n])}return e.v=w3,e}var o6=class{async load(){return this.set=a6(await e6(`settings`),()=>structuredClone(i6)),this.slots=await Promise.all([0,1,2].map(e=>e6(`slot`+(e+1)))),this.slots=this.slots.map(e=>e&&a6(e,r6)),this.slots[this.set.slot]||(this.slots[this.set.slot]=null),this}get slot(){return this.slots[this.set.slot]||=r6()}async put(){this.slot.at=Date.now(),await t6(`slot`+(this.set.slot+1),this.slot),await t6(`autosave`,this.slot)}async putSet(){await t6(`settings`,this.set)}async wipe(e){this.slots[e]=null,await t6(`slot`+(e+1),null)}merge(e,t={}){let n=this.slot.stats;for(let t of[`walls`,`kills`,`clean`,`long`,`eaten`,`graze`,`catches`,`borrowed`,`moonWalls`,`hits`,`misses`,`seeds`,`perfectZones`,`coopBoss`])n[t]+=(e[t]||0)-(e[`_`+t]||0),e[`_`+t]=e[t]||0;for(let t of[`bestMult`,`bestRow`,`bestSkewer`])n[t]=Math.max(n[t],e[t]||0);Object.assign(n.secret,e.secret);for(let t in e.boss)n.boss[t]=(n.boss[t]||0)+e.boss[t]-((e._boss||={})[t]||0),e._boss[t]=e.boss[t];for(let e in t)typeof t[e]==`function`&&(n[e]=t[e](n[e]));let r=[];for(let e of m)!this.slot.goals.includes(e[0])&&e[3](n)&&(this.slot.goals.push(e[0]),r.push(e));return r}unlock(e){e&&!this.slot.zones.includes(e)&&this.slot.zones.push(e)}has(e){return!e||this.slot.stats.boss[u[e]]>0}rank(e,t){let n=this.set.scores[e]||=[];return t>0?n.filter(n=>e===`rush`?n.t<t:n.s>=t).length:99}score(e,t){let n=this.set.scores[e]||=[];n.push(t),n.sort((t,n)=>e===`rush`?t.t-n.t:n.s-t.s),n.length=Math.min(n.length,10),this.putSet()}},s6=(e,t=document)=>t.querySelector(e),c6=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),l6=e=>Math.round(e).toLocaleString(`en-US`),u6=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,{sin:d6,cos:f6,PI:p6,max:m6,min:h6,floor:g6,abs:_6}=Math,v6={go:`<path d="M-5-8L8 0L-5 8Z"/>`,wing:`<path d="M0 6C-3-2-9-8-15-8C-14-1-9 4-2 6C-6 6-9 8-9 12C-4 12-1 10 0 7C1 10 4 12 9 12C9 8 6 6 2 6C9 4 14-1 15-8C9-8 3-2 0 6Z"/>`,star:`<path d="M0-9L2.500-2.800L9-2.500L4 1.800L6 8.500L0 4.500L-6 8.500L-4 1.800L-9-2.500L-2.500-2.800Z"/>`,cog:`<path d="M-2.500-9h5v3l3 1.500 2.500-1.500 2.500 4-2.500 2v2l2.500 2-2.500 4-2.500-1.500-3 1.500v3h-5v-3l-3-1.500-2.500 1.500-2.500-4 2.500-2v-2l-2.500-2 2.500-4 2.500 1.500 3-1.500z"/><circle r="3" fill="#FFD37A"/>`,book:`<path d="M-10-7h9v14h-9zM1-7h9v14H1z"/>`,q:`<path d="M-6-8h12v9h-5v4h-4V-2h5v-3h-8zM-3 6h4v4h-4z"/>`,x:`<path d="M-8-5L-5-8L0-3L5-8L8-5L3 0L8 5L5 8L0 3L-5 8L-8 5L-3 0Z"/>`,back:`<path d="M5-8L-8 0L5 8Z"/>`,sound:`<path d="M-9-3h4l6-6v18l-6-6h-4zM4-5h3v10H4z"/>`,loop:`<path d="M-9-7H8v5H4v-1h-9v6h9V0l6 5-6 5V7H-9z"/>`,bite:`<path d="M-9-7H9V7H-9ZM9-3A5 5 0 0 0 9 5" fill-rule="evenodd"/>`,heart:`<path d="M0 9L-9 0A5 5 0 0 1 0-6A5 5 0 0 1 9 0Z"/>`},y6=(e=``,t=``)=>`<svg class="g ${t}" viewBox="0 0 64 64" aria-hidden="true"><use href="#dr"/><g transform="translate(32 38)" fill="#4a1e04" stroke="#ffe3a0" stroke-width=".700" stroke-opacity=".7">${v6[e]||``}</g><path d="M22 28C24 20 28 15 31 10" fill="none" stroke="#fff4dc" stroke-width="3" stroke-linecap="square" opacity=".75"/></svg>`,b6=`<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="dg" cx=".42" cy=".62" r=".62"><stop offset="0" stop-color="#ffd37a"/><stop offset=".45" stop-color="#e9962a"/><stop offset=".85" stop-color="#9c4708"/><stop offset="1" stop-color="#4d1d03"/></radialGradient><path id="dr" d="M32 2C36 14 54 26 54 41A22 21 0 0 1 10 41C10 26 28 14 32 2Z" fill="url(#dg)" stroke="#2a1003" stroke-width="1.500"/></defs></svg>`,x6=(e=0,t=40)=>`<div class="foot"><svg viewBox="0 0 1000 60" preserveAspectRatio="none">${Array.from({length:e},(e,n)=>((e,t,n)=>`<g transform="translate(${e} 0)"><path d="M${-t} -4A${t} ${t*1.15} 0 0 0 ${t} -4Z" fill="#1A1512"/><path d="M${-t} 0A${t} ${t*1.02} 0 0 0 ${t} 0" fill="none" stroke="#ffd58a" stroke-width="2.200" opacity="${.65+n%2*.3}"/></g>`)((n+.5)*1e3/t,460/t+1.5*d6(n*7),n)).join(``)}</svg></div>`,S6=e=>`<b style="font-size:${h6(1.55,9.6/String(e).length).toFixed(2)}em">${e}</b>`,C6=e=>`./ui/z_${e}.jpg`,w6=e=>(rb.c||={})[e]||(rb.c[e]=Object.assign(new Image,{src:e.includes(`/`)?e:`./ui/port_${e}.webp`})),T6=e=>e.complete&&e.width;function E6(e,t,n){let r=w6(`./ui/slab.webp`);e.fillStyle=`#2b1a0c`,e.fillRect(0,0,t,n),T6(r)&&(e.globalAlpha=.55,e.drawImage(r,0,0,r.width*.5,r.height,0,0,t,n),e.globalAlpha=1);let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`rgba(26,21,18,.55)`),i.addColorStop(1,`rgba(26,21,18,.15)`),e.fillStyle=i,e.fillRect(0,0,t,n)}function eb(e,t,n,r,i,a=1.3,o=0){let s=w6(t);if(T6(s)){let t=i*a;e.drawImage(s,n-t*s.width/s.height/2,o-i*.08,t*s.width/s.height,t)}}var tb=(e,t,n,r)=>{let i=e.createRadialGradient(t-r*.25,n-r*.3,r*.1,t,n,r);i.addColorStop(0,`#ffd98a`),i.addColorStop(.5,`#e58f22`),i.addColorStop(1,`#6d2a04`),e.fillStyle=i,e.beginPath();for(let i=0;i<6.3;i+=.2){let a=r*(1+.07*d6(i*3+1)+.05*d6(i*5));e.lineTo(t+f6(i)*a,n+d6(i)*a)}e.fill()},nb=(e,t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()},rb={weapon(e,t,n,r,a){E6(e,t,n),eb(e,`sable`,t*.16,t,n,1,n*.16);let o=i[a].col,s=n*.55;tb(e,t*.93,s,n*.34);for(let i=0;i<7;i++){let c=(r*(a===`strong`?.9:1.3)+i/7)%1,l=t*(.34+c*.5),u=(t,n,r=16,i=4)=>{e.strokeStyle=o,e.lineWidth=i,e.beginPath(),e.moveTo(t-r,n),e.lineTo(t,n),e.stroke(),nb(e,t,n,i*.8,`#fff`)};if(a===`dust`)u(l,s);else if(a===`wide`)for(let e of[-1,0,1])u(l*.9+10,s+e*c*n*.38,12,4);else a===`strong`?i%2==0&&u(l,s,46,8):u(l,s+d6(c*5+i*2)*n*.3*(1-c*.4),12,4)}},diff(e,t,n,r,i){E6(e,t,n);let a={easy:3,normal:6,hard:10,brutal:15}[i];eb(e,`sable`,t*.16,t,n,.9,n*.2);for(let i=0;i<a;i++){let o=t*(1.05-(r*(.22+a*.02)+i*.618)%1*.95),s=n*(.15+.7*(i*.37%1));nb(e,o,s,n*.055,`#1A1512`),nb(e,o,s,n*.042,`#F0643C`),nb(e,o,s,n*.02,`#FFF4DC`)}let o=oe[i].lives;for(let r=0;r<o;r++)ib(e,t*(.12+r*.095),n*.12,n*.055)},charm(e,t,n,r,i){E6(e,t,n);let a=t/2,o=n*.52,s=n*.3;if(e.save(),e.translate(a,o),e.rotate(d6(r*1.4)*.08),e.fillStyle=`#FFF4DC`,e.strokeStyle=`#FFF4DC`,e.lineWidth=s*.16,i===`none`&&(e.beginPath(),e.moveTo(-s*.7,s*.7),e.lineTo(s*.7,-s*.7),e.stroke(),e.beginPath(),e.arc(0,0,s,0,7),e.stroke()),i===`tooth`&&(e.beginPath(),e.moveTo(-s*.8,-s*.6),e.quadraticCurveTo(0,-s,s*.8,-s*.6),e.quadraticCurveTo(s*.7,s*.3,s*.45,s),e.quadraticCurveTo(s*.15,s*.2,0,s*.25),e.quadraticCurveTo(-s*.15,s*.2,-s*.45,s),e.quadraticCurveTo(-s*.7,s*.3,-s*.8,-s*.6),e.fill()),i===`thorn`&&(e.fillStyle=`#8fbf5a`,e.beginPath(),e.moveTo(-s*1.1,-s*.4),e.quadraticCurveTo(0,-s*.3,s*1.5,0),e.quadraticCurveTo(0,s*.3,-s*1.1,s*.4),e.fill()),i===`bell`&&(e.fillStyle=`#E5AC3F`,e.beginPath(),e.moveTo(-s*.8,s*.6),e.quadraticCurveTo(-s*.55,s*.2,-s*.5,-s*.3),e.quadraticCurveTo(0,-s*1.3,s*.5,-s*.3),e.quadraticCurveTo(s*.55,s*.2,s*.8,s*.6),e.fill(),nb(e,d6(r*6)*s*.2,s*.78,s*.18,`#FFF4DC`)),i===`patch`&&(e.fillStyle=`#C8402E`,e.fillRect(-s*.8,-s*.8,s*1.6,s*1.6),e.setLineDash([7,6]),e.lineWidth=4,e.strokeRect(-s*.62,-s*.62,s*1.24,s*1.24)),i===`moth`){e.fillStyle=`#cfe0ff`;for(let t=0;t<7;t++)e.save(),e.rotate(t/7*6.283+r*.3),e.beginPath(),e.ellipse(s*.62,0,s*.5,s*.2,0,0,7),e.fill(),e.restore();nb(e,0,0,s*.26,`#fff2b8`)}e.restore()},players(e,t,n,r,i){E6(e,t,n),i===`1`?eb(e,`sable`,t/2,t,n):(eb(e,`sable`,t*.32,t,n,1.2),eb(e,`bib`,t*.7,t,n,1,n*.16))},goal(e,t,n,r,i){let[a,o]=i.split(`.`),s=w6(`./ui/slab.webp`);if(e.clearRect(0,0,t,n),T6(s)&&e.drawImage(s,a%10*s.width/10,0,s.width/10,s.height,0,0,t,n),+o){e.fillStyle=`#1A1512`,e.beginPath();for(let r=0;r<6.3;r+=.25){let i=n*(.36+.05*d6(r*4+ +a));e.lineTo(t/2+f6(r)*i*1.15,n/2+d6(r)*i)}e.closePath(),e.fill(),e.strokeStyle=`#ffd58a`,e.lineWidth=5,e.stroke(),ib(e,t/2,n/2,n*.2)}}};function ib(e,t,n,r){for(let i=0;i<5;i++){let a=i/5*6.283-1.57;nb(e,t+f6(a)*r*.62,n+d6(a)*r*.62,r*.56,i%2?`#f7cbd6`:`#fde6ec`)}nb(e,t,n,r*.32,`#E5AC3F`)}var ab=`<svg viewBox="-12 -12 24 24">${[0,1,2,3,4].map(e=>`<ellipse cx="0" cy="-6" rx="4.300" ry="5.200" fill="${e%2?`#f7c6d2`:`#fde8ee`}" stroke="#7a3d4c" stroke-width=".600" transform="rotate(${e*72})"/>`).join(``)}<circle r="2.800" fill="#E5AC3F" stroke="#5a3208" stroke-width=".700"/></svg>`,ob=class{constructor(e){this.app=e,this.el=s6(`#ui`),this.hud=s6(`#hud`),this.f=null,this.mem={},this.name=null,this.radQ=[],this.t=0,document.body.insertAdjacentHTML(`afterbegin`,b6),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`[data-f]`);if(!t)return;let n=e.target.closest(`[data-d]`);this.focus(t,!0),n?this.act(t,+n.dataset.d):this.act(t,+!!t.dataset.s)}),this.el.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=e.target.closest(`[data-f]`);t&&t!==this.f&&this.focus(t)}),this.hud.innerHTML=`<canvas class="map" width="720" height="76"></canvas><div class="twig"><i class="st"></i><span></span></div><div class="ban"></div><div class="rad"><img alt=""><p></p></div><div class="sap"><svg viewBox="0 0 64 64"><defs><clipPath id="sc"><rect x="0" y="0" width="64" height="64" transform="translate(0 64)"/></clipPath></defs><path d="M32 2C36 14 54 26 54 41A22 21 0 0 1 10 41C10 26 28 14 32 2Z" fill="rgba(26,21,18,.72)" stroke="#E5AC3F" stroke-width="2.500"/><use href="#dr" clip-path="url(#sc)"/></svg><kbd></kbd></div><div class="eng">${y6(``,`big`)}<b></b></div><div class="t1"><i></i></div><div class="tb fire" role="button" aria-label="Fire">${y6(`go`)}</div><div class="tb shot" role="button" aria-label="Launch the seed">${y6(`heart`)}</div><div class="btn" role="button" aria-label="Pause"><i></i><i></i></div><div class="fps"></div>${`<div class="pop"></div>`.repeat(8)}`;let t=e=>s6(e,this.hud);this.h={map:t(`.map`),twig:t(`.twig span`),ban:t(`.ban`),rad:t(`.rad`),radI:t(`.rad img`),radP:t(`.rad p`),sap:t(`.sap`),clip:t(`#sc rect`),key:t(`.sap kbd`),eng:t(`.eng`),engN:t(`.eng b`),st:t(`.t1`),shot:t(`.shot`),fps:t(`.fps`)},this.popEl=[...this.hud.querySelectorAll(`.pop`)].map(e=>({e,t:0})),t(`.btn`).addEventListener(`click`,()=>e.pause(!0)),e.input;for(let[n,r]of[[`.fire`,`tFire`],[`.shot`,`tLaunch`]]){let i=t(n);i.addEventListener(`pointerdown`,t=>{e.input[r]=!0,i.classList.add(`d`);try{i.setPointerCapture(t.pointerId)}catch{}e.input.setDev(`touch`),t.preventDefault(),t.stopPropagation()});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])i.addEventListener(t,()=>{e.input[r]=!1,i.classList.remove(`d`)})}this.hud.style.display=`none`}show(e,t,n=``,r={}){this.name=e,this.el.innerHTML=`<div class="scr ${n}" data-n="${e}">${t}</div>${r.nofoot?``:x6(this.app.save?.slot.goals.length||0)}${r.hint===!1?``:this.hint(r.hint)}`,this.back=r.back,this.up=r.up;let i=this.items(),a=this.mem[e];this.f=null;let o=r.focus&&s6(r.focus,this.el)||i.find(e=>e.dataset.id&&e.dataset.id===a)||i[0];o&&this.focus(o,!0,!0),this.pics=[...this.el.querySelectorAll(`canvas[data-p]`)];for(let e of this.pics)e.width=288,e.height=180;this.drawPics(!0)}hint(e){let t=this.app.input.dev,n=this.app.input.pads()[0]?.id||``,r=t===`pad`?[S3(0,n),S3(1,n)]:[`Enter`,`Esc`];return`<div class="hint"><span><kbd>${r[0]}</kbd>${e||`Choose`}</span>${this.app.canBack===!1?``:`<span><kbd>${r[1]}</kbd>Back</span>`}</div>`}hide(){this.el.innerHTML=``,this.name=null,this.f=null,this.pics=[]}items(){return[...this.el.querySelectorAll(`[data-f]`)].filter(e=>e.offsetParent!==null||e.ownerSVGElement)}focus(e,t,n){this.f!==e&&(this.f?.classList.remove(`on`),this.f=e,e.classList.add(`on`),e.dataset.id&&(this.mem[this.name]=e.dataset.id),t||this.app.sound.play(`uiMove`,{bus:`menus`}),n||e.scrollIntoView?.({block:`nearest`,inline:`nearest`}),this.up?.(e))}act(e,t){e.classList.contains(`off`)?this.app.sound.play(`uiNo`,{bus:`menus`}):(this.app.sound.play(e.dataset.s?`uiSlide`:`uiOk`,{bus:`menus`}),this.app.do(e.dataset.a,e,t))}nav(e){if(!this.name)return!1;if(e===`back`)return this.back?(this.app.sound.play(`uiBack`,{bus:`menus`}),this.back(),!0):!1;let t=this.f,n=this.items();if(e===`prev`||e===`next`){let t=[...this.el.querySelectorAll(`.tabs [data-f]`)];if(t.length){let n=t.findIndex(e=>e.classList.contains(`sel`));this.act(t[(n+(e===`next`?1:t.length-1))%t.length],0)}return!0}if(!t)return n[0]&&this.focus(n[0]),!0;if(e===`ok`)return this.act(t,+!!t.dataset.s),!0;if(t.dataset.s&&(e===`left`||e===`right`))return this.act(t,e===`left`?-1:1),!0;if(![`up`,`down`,`left`,`right`].includes(e))return!1;let r=t.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=null,s=1e9;for(let c of n)if(c!==t){let t=c.getBoundingClientRect(),n=t.left+t.width/2-i,l=t.top+t.height/2-a,[u,d]=e===`up`?[-l,n]:e===`down`?[l,n]:e===`left`?[-n,l]:[n,l];if(u<4)continue;let f=e===`up`||e===`down`?m6(0,m6(t.left-r.right,r.left-t.right)):m6(0,m6(t.top-r.bottom,r.top-t.bottom)),p=u+f*3+_6(d)*.25;if((e===`left`||e===`right`)&&f>4)continue;p<s&&(s=p,o=c)}return o&&this.focus(o),!0}drawPics(e){for(let t of this.pics||[]){let[n,r]=t.dataset.p.split(`:`);n===`goal`&&!e&&this.pf%60||rb[n](t.getContext(`2d`),t.width,t.height,this.t,r)}}tick(e){this.t+=e,this.pics?.length&&(this.pf=(this.pf||0)+1)%2==0&&this.drawPics();for(let t of this.popEl)t.t>0&&(t.t-=e,t.e.style.transform=`translate(-50%,${-50-(1-t.t/.9)*130}%)`,t.e.style.opacity=h6(1,t.t*3));this.engT>0&&(this.engT-=e,this.engT<=0&&this.h.eng.classList.remove(`s`))}loading(){this.el.innerHTML=`<div class="scr load"><div class="logo">Amber Orchard</div><div class="slabbar"><div id="lb"></div></div><p>Warming the amber</p></div>`}progress(e){let t=s6(`#lb`);t&&(t.style.width=100-e*100+`%`)}title(e){let t=this.app.save.slot,n=t.check,r=[[`play`,e?`Begin`:n?`Carry on`:`Play`,e?`She has flown nine hundred miles`:n?`${ne[n.zone].name}${n.loop?`, by night`:``}`:`The story, five places`,`wing`],[`watch`,`New flight`,`Pick a mode, a dust and a friend`,`go`],[`goals`,`Bites`,`${t.goals.length} of 40 taken`,`bite`],[`scores`,`High scores`,`Kept on this device`,`book`],[`settings`,`Settings`,`Picture, sound, keys, help`,`cog`],[`slots`,`Save slots`,`Using slot ${this.app.save.set.slot+1}`,`loop`],[`help`,`How to play`,`And who made it`,`q`],...globalThis.amberorchard?.quit?[[`quit`,`Leave`,`Close the game`,`x`]]:[]];this.app.canBack=!1,this.show(`title`,`<div class="logo">Amber Orchard</div><div class="menu">${r.map(([e,t,n,r])=>`<button class="b" data-f data-id="${e}" data-a="${e}">${y6(r)}<span>${t}<small>${c6(n)}</small></span></button>`).join(``)}</div>`,`shade`,{back:null}),this.app.canBack=!0}watch(){let e=this.app.save.slot.load,t=this.app.save,n=[[`story`,`Story`,`Five places and a breakfast`,C6(`grove`)],[`endless`,`Endless`,`Round and round, day and night`,C6(`hollow`)],[`rush`,`Boss rush`,`All ten, against the clock`,C6(`rush`)],[`attack`,`Score attack`,`Three minutes. A bump costs fifteen seconds`,C6(`resin`)],[`practice`,`Practice`,`Any place you have reached`,C6(`sky`)]],r=(e,t)=>e===t?`sel`:``,o=this.app.unlockAll,s=t.slot.goals.length;this.show(`watch`,`<div class="row" style="align-items:center"><h1>New flight</h1><span class="sp"></span><button class="b" data-f data-id="go" data-a="go">${y6(`go`)}<span>Take off</span></button></div><h3>Mode</h3><div class="cards">${n.map(([t,n,i,a])=>`<button class="card ${r(e.mode,t)}" data-f data-id="m${t}" data-a="mode:${t}"><img src="${a}" alt=""><b>${n}</b><small>${i}</small></button>`).join(``)}</div>${e.mode===`practice`||e.mode===`attack`?`<h3>Place</h3><div class="cards">${w.map(n=>{let i=t.slot.zones.includes(n)||o;return`<button class="card ${r(e.zone,n)} ${i?``:`off`}" data-f data-id="z${n}" data-a="zone:${n}"><img src="${C6(n)}" alt=""><b>${ne[n].name}</b><small>${i?ne[n].sub:`Not reached yet`}</small></button>`}).join(``)}</div>`:``}
      <h3>How hard</h3><div class="cards">${Object.entries(oe).map(([t,n])=>`<button class="card ${r(e.diff,t)}" data-f data-id="d${t}" data-a="diff:${t}"><canvas data-p="diff:${t}"></canvas><b>${n.name}</b><small>${n.note}</small></button>`).join(``)}</div><h3>Wing dust</h3><div class="cards">${Object.entries(i).map(([n,i])=>{let a=o||t.has(i.unlock);return`<button class="card ${r(e.weapon,n)} ${a?``:`off`}" data-f data-id="l${n}" data-a="weapon:${n}"><canvas data-p="weapon:${n}"></canvas><b>${i.name}</b><small>${a?i.note:`Free ${ne[i.unlock].name} to start with it`}</small></button>`}).join(``)}</div>
      <h3>In the scarf</h3><div class="cards six">${Object.entries(a).map(([t,n])=>{let i=o||s>=n.unlock;return`<button class="card ${r(e.charm,t)} ${i?``:`off`}" data-f data-id="c${t}" data-a="charm:${t}"><canvas data-p="charm:${t}"></canvas><b>${n.name}</b><small>${i?n.note:`Take ${n.unlock} bites`}</small></button>`}).join(``)}</div><h3>Who is hungry</h3><div class="cards two">${[[`1`,`Sable`,`One player`],[`2`,`Sable and Bib`,`Two players, one twig of blossom`]].map(([t,n,i])=>`<button class="card ${r(String(e.players),t)}" data-f data-id="p${t}" data-a="players:${t}"><canvas data-p="players:${t}"></canvas><b>${n}</b><small>${i}</small></button>`).join(``)}</div>`,`full`,{back:()=>this.app.toTitle(),focus:this.mem.watch?null:`[data-id=go]`})}slots(){let e=this.app.save;this.show(`slots`,`<h1>Save slots</h1><div class="cards" style="max-width:60em">${[0,1,2].map(t=>{let n=e.slots[t],r=n?.check?.zone||n?.zones.at(-1)||`grove`;return`<button class="card ${e.set.slot===t?`sel`:``}" data-f data-id="s${t}" data-a="slot:${t}"><img src="${C6(r)}" alt="" ${n?``:`style="filter:grayscale(1) brightness(.4)"`}><b>Slot ${t+1}</b><small>${n?`${n.goals.length} bites, best ${l6(n.stats.best)}<br>${new Date(n.at).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`})}`:`Empty`}</small></button>`}).join(``)}</div><div class="row">${[0,1,2].map(t=>e.slots[t]?`<button class="b plain" data-f data-id="w${t}" data-a="wipe:${t}">Clear slot ${t+1}</button>`:``).join(``)}</div><p>The game saves itself at every place and every rest.</p>`,`full`,{back:()=>this.app.toTitle()})}confirm(e,t,n,r=`Yes`,i=`No`){this.show(`confirm`,`<div class="panel" style="max-width:34em"><h2>${c6(e)}</h2><div class="row" style="margin-top:1.2em"><button class="b plain" data-f data-id="n" data-a="no">${i}</button><button class="b plain" data-f data-id="y" data-a="yes">${r}</button></div></div>`,`full center`,{back:n,focus:`[data-id=n]`}),this.yes=t,this.no=n}goals(){let e=this.app.save.slot.goals;this.show(`goals`,`<h1>Bites</h1><div class="line">${m.map((t,n)=>`<button class="pn" data-f data-id="g${n}" data-a="none" data-i="${n}" aria-label="${c6(t[1])}"><canvas data-p="goal:${n}.${+!!e.includes(t[0])}"></canvas></button>`).join(``)}</div><div class="panel" id="gi"></div>`,`full`,{back:()=>this.app.toTitle(),hint:`Look`,up:t=>{let n=m[t.dataset.i];if(!n)return;let r=e.includes(n[0]);s6(`#gi`,this.el).innerHTML=`<h2>${c6(n[1])}</h2><p>${c6(n[2])}</p><p style="color:${r?`var(--honey)`:`var(--dim)`}">${r?`Taken`:`Still in the amber`}. ${e.length} of 40.</p>`}})}scores(e=`story`,t){let n=this.app.save.set.scores[e]||[];this.show(`scores`,`<h1>High scores</h1><div class="tabs">${[[`story`,`Story`,`wing`],[`endless`,`Endless`,`loop`],[`rush`,`Boss rush`,`heart`],[`attack`,`Score attack`,`star`]].map(([t,n,r])=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="scores:${t}">${y6(r)}${n}</button>`).join(``)}</div><div class="panel" style="max-width:48em"><table><tr><th></th><th>Name</th><th>${e===`rush`?`Time`:`Score`}</th><th>Reached</th><th></th></tr>${Array.from({length:10},(r,i)=>{let a=n[i];return`<tr class="${t&&a===t?`me`:``}"><td>${i+1}</td><td>${a?c6(a.n):``}</td><td>${a?e===`rush`?u6(a.t):l6(a.s):``}</td><td>${a?c6(a.z||``):``}</td><td>${a?`${oe[a.d]?.name||``}${a.one?`, one credit`:``}${a.p>1?`, two players`:``}`:``}</td></tr>`}).join(``)}</table></div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=t${e}]`})}help(){let e=this.app.input,t=t=>e.keys[t].map(x3).join(` or `),n=(e,t,n)=>`<div class="panel">${n?`<img src="./ui/h_${n}.jpg" alt="">`:``}<h3>${e}</h3>${t.map(e=>`<p>${e}</p>`).join(``)}</div>`;this.show(`help`,`<h1>How to play</h1><div class="cards wide">${n(`1. Chew`,[`Fly into the amber. Sable eats it, and the seed under her fills.`],`chew`)}${n(`2. Charge`,[`When she glows, the seed is ready. Back away along the tunnel you made.`],`charge`)}${n(`3. Line it up`,[`The dotted line shows where the seed will land. A ring means it hits the heart. A cross means amber is still in the way. Then launch.`],`line`)}${n(`Get clear when it glows`,[`The heart beats. A ring of heat runs out through the amber. Anything touching amber gets burnt.`],`beat`)}${n(`Shutters`,[`Some hearts open and close. A seed that hits a shut one bounces back. Catch it.`],`shut`)}${n(`Keys and mouse`,[`${t(`left`)}, ${t(`right`)}, ${t(`up`)}, ${t(`down`)} to fly. ${t(`fire`)} to fire, ${t(`launch`)} to launch. Holding fire keeps her facing the same way.`,`Mouse: she follows it. Left button fires, right button launches.`])}${n(`Touch and controller`,[`Left thumb flies. The two drops on the right fire and launch.`,`Controller: stick, ${S3(0)} to fire, ${S3(2)} to launch.`])}${n(`Blossom`,[`Each blossom on the twig is a life. Only the small light on Sable can be hit.`])}${n(`Made by`,[`Produced by Jack Orville Rose Jr.`,`Design, code, models, music and sounds were made for this game. Bark, moss and fallen leaf surfaces: Poly Haven, CC0. Letters: Cinzel by Natanael Gama and Alegreya Sans by Juan Pablo del Peral, SIL Open Font License. Drawn with three.js, MIT. Voices made with Kokoro, Apache 2.0.`])}</div><div class="row"><button class="b plain" data-f data-id="b" data-a="title">Back</button></div>`,`full`,{back:()=>this.app.toTitle()})}settings(e=`picture`,t){this.sTab=e,t&&(this.sFrom=t);let n=this.app.save.set,r=this.app.input,i=e=>e?`<small>${e}</small>`:``,a=(e,t,n,r)=>`<button class="k" data-f data-s="1" data-id="${e}" data-a="set:${e}"><span>${t}${i(r)}</span><span class="v"><span class="ar" data-d="-1">‹</span><span class="sb"><i style="width:${100-Math.round(n*100)}%"></i></span><span class="ar" data-d="1">›</span></span></button>`,o=(e,t,n,r)=>`<button class="k" data-f data-s="1" data-id="${e}" data-a="set:${e}"><span>${t}${i(r)}</span><span class="v"><span class="ar" data-d="-1">‹</span>${n}<span class="ar" data-d="1">›</span></span></button>`,s=e=>e?`On`:`Off`,c=(e,t,n,r)=>`<button class="k" data-f data-id="${e}" data-a="${e}"><span>${t}${i(r)}</span><span class="v">${n}</span></button>`,l=globalThis.amberorchard,u={picture:o(`quality`,`Picture`,{auto:`Automatic`,ultra:`4K`,high:`1440p`,medium:`1080p`,low:`Laptop`}[n.quality],`Automatic keeps things smooth by itself`)+(l?o(`display`,`Window`,{full:`Full screen`,border:`Borderless`,win:`Window`}[n.display])+o(`uncap`,`Frame rate`,n.uncap?`No limit`:`Match the screen`,`Takes effect the next time you start the game`):o(`fullscreen`,`Full screen`,s(document.fullscreenElement)))+a(`bright`,`Brightness`,(n.bright-.6)/.8)+a(`dim`,`Soften the scenery behind the shots`,n.dim)+o(`fps`,`Show frame rate`,s(n.fps)),sound:a(`music`,`Music`,n.music)+a(`effects`,`Effects`,n.effects)+a(`voices`,`Voices`,n.voices)+a(`menus`,`Menus`,n.menus),keys:[`left`,`right`,`up`,`down`,`fire`,`launch`,`pause`].map(e=>c(`bind:`+e,{left:`Left`,right:`Right`,up:`Up`,down:`Down`,fire:`Fire`,launch:`Launch the seed`,pause:`Pause`}[e],r.keys[e].map(x3).join(`, `))).join(``)+[`left1`,`right1`,`up1`,`down1`,`fire1`,`launch1`,`left2`,`right2`,`up2`,`down2`,`fire2`,`launch2`].map(e=>c(`bind:`+e,`Player ${e.at(-1)} ${e.slice(0,-1)}`,r.keys[e].map(x3).join(`, `),`When two play`)).join(``)+[`fire`,`launch`,`pause`].map(e=>c(`pad:`+e,`Controller `+e,r.pad[e].map(e=>S3(e)).join(`, `))).join(``)+c(`resetkeys`,`Put all keys back`,``)+o(`drag`,`Touch steering`,n.drag?`Drag anywhere`:`Thumb stick`)+a(`sens`,`Touch speed`,(n.sens-.5)/1.5),help:o(`auto`,`Touch fires by itself`,s(n.auto))+o(`hold`,`Fire button`,n.hold?`Tap on, tap off`:`Hold`)+o(`oneHand`,`Always firing`,s(n.oneHand),`Play with one hand: only move and launch`)+a(`speed`,`Game speed`,(n.speed-.5)*2,`Slower is fine. Bites still count.`)+o(`aim`,`Show where the seed will land`,s(n.aim))+o(`map`,`Map along the top`,s(n.map))+o(`core`,`Show my hit area`,s(n.core))+a(`shake`,`Screen shake`,n.shake)+a(`flash`,`Flashes`,n.flash)+o(`safe`,`Shot colors`,n.safe?`High contrast`:`Ember`,`Every kind also has its own shape`)+o(`hints`,`Hints from Hob`,s(n.hints))+o(`subs`,`Subtitles`,s(n.subs))+o(`subSize`,`Subtitle size`,{1:`Normal`,1.25:`Large`,1.5:`Huge`}[n.subSize])};this.show(`settings`,`<h1>Settings</h1><div class="tabs">${[[`picture`,`Picture`,`star`],[`sound`,`Sound`,`sound`],[`keys`,`Controls`,`go`],[`help`,`Help`,`q`]].map(([t,n,r])=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="settings:${t}">${y6(r)}${n}</button>`).join(``)}</div><div class="ks">${u[e]}</div>`,`full`,{back:()=>this.sFrom===`pause`?this.app.pauseMenu():this.app.toTitle(),hint:`Change`,focus:/^t/.test(this.mem.settings||`t`)?`[data-id=t${e}]`:null})}pause(){let e=this.app.w;this.show(`pause`,`<h1>Paused</h1><div class="menu">${[[`resume`,`Back to it`,`go`],[`settings:help`,`Settings`,`cog`],[`restart`,`Restart this place`,`loop`],[`leave`,`Leave to the title`,`back`]].map(([e,t,n])=>`<button class="b" data-f data-id="${e}" data-a="${e}">${y6(n)}${t}</button>`).join(``)}</div>${e?`<div class="engr">${y6(``,`big`)}${S6(l6(e.score))}</div>`:``}`,`shade`,{back:()=>this.app.pause(!1)})}over(e){this.show(`over`,`<h1>No more blossom</h1><div class="engr c">${y6(``,`big`)}${S6(l6(e.score))}</div><div class="menu" style="margin:0 auto">${e.cont?`<button class="b" data-f data-id="c" data-a="continue">${y6(`wing`)}<span>Get back up<small>${e.left} left. The score starts over.</small></span></button>`:``}<button class="b" data-f data-id="r" data-a="retry">${y6(`loop`)}Try again</button><button class="b" data-f data-id="e" data-a="finish">${y6(`star`)}See how it went</button></div>`,`full center`,{back:null})}results(e){this.show(`results`,`<div class="row" style="align-items:center"><h1>${c6(e.title)}</h1><span class="sp"></span><button class="b" data-f data-id="again" data-a="again">${y6(`loop`)}Again</button><button class="b" data-f data-id="t" data-a="title">${y6(`back`)}Title</button></div><div class="row res"><div class="engr c">${y6(``,`big`)}${S6(e.mode===`rush`&&e.won?u6(e.time):l6(e.score))}</div><div class="panel" style="flex:1 1 18em">${e.best?`<p style="color:var(--honey);font-weight:700">A new best.</p>`:``}<table>${e.rows.map(e=>`<tr><td>${e[0]}</td><td></td><td>${e[1]}</td></tr>`).join(``)}</table>${e.badge?`<div class="row" style="align-items:center;margin-top:.6em">${y6(`star`)}<b>One credit: no help needed</b></div>`:``}</div>${e.goals.length?`<div class="panel" style="flex:1 1 18em"><h3>Bites taken</h3><div class="gl">${e.goals.map(e=>`<p><b>${c6(e[1])}</b><br><small>${c6(e[2])}</small></p>`).join(``)}</div></div>`:``}</div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=again]`})}initials(e,t){this.iv=e,this.show(`ini`,`<h1>Scratch your name in</h1><div class="engr c">${y6(``,`big`)}${S6(t)}</div><div class="ini">${[0,1,2].map(t=>`<button class="card" data-f data-s="1" data-id="i${t}" data-a="ini:${t}"><span data-d="1">▲</span>${e[t]}<span data-d="-1">▼</span></button>`).join(``)}</div><button class="b" data-f data-id="ok" data-a="sign">${y6(`star`)}Done</button>`,`full center`,{back:null,hint:`Change`})}warn(e,t){this.el.innerHTML=`<div class="scr center warn"><div class="st"></div><h1>${c6(e)}</h1><p>${t?`comes first`:`is awake`}</p><div class="st"></div></div>`,this.name=null}scene(e,t,n){this.el.innerHTML=`<div class="scr scene"><div class="ln ${e===`sable`?``:`r`}"><img src="./ui/port_${e}.webp" alt=""><div><h3>${c6(n)}</h3><p>${c6(t)}</p></div></div></div><div class="hint"><span><kbd>${this.app.input.dev===`pad`?S3(0):`Space`}</kbd>Next</span><span><kbd>${this.app.input.dev===`pad`?S3(1):`Esc`}</kbd>Skip</span></div>`,this.name=null}hudOn(e){this.hud.style.display=e?``:`none`,e&&(this.lp=this.ls=this.rd=null,this.h.ban.classList.remove(`s`),this.h.rad.classList.remove(`s`),this.h.eng.classList.remove(`s`))}hudTick(e,t,n,r){let i=this.h,a=this.app.input,o=e.lives+`.`+e.players.map(e=>e.shield).join();if(this.lp!==o){let t=parseInt(this.lp);this.lp=o,i.twig.innerHTML=Array.from({length:m6(e.lives,t||0)},(t,n)=>`<i class="${n>=e.lives?`x`:``}" style="--r:${n*47%40-20}deg">${ab}</i>`).join(``)+(e.players.some(e=>e.shield)?`<em></em>`:``)}let s=e.players[0],c=Math.round(s.sap*50);this.ls!==c&&(this.ls=c,i.clip.setAttribute(`transform`,`translate(0 ${64-s.sap*62})`),i.sap.classList.toggle(`r`,s.sap>=1),i.shot.classList.toggle(`r`,s.sap>=1));let l=a.dev===`pad`?S3(a.pad.launch[0],a.pads()[0]?.id):a.dev===`mouse`?`Right click`:x3(a.keys[e.players.length>1?`launch1`:`launch`][0]);this.kn!==l&&(this.kn=l,i.key.textContent=l);let u=a.touch,d=u&&!a.drag;if(i.st.style.opacity=+!!d,d&&(i.st.style.transform=`translate(${u.ox}px,${u.oy}px) translate(-50%,-50%)`,i.st.firstChild.style.transform=`translate(${u.x-u.ox}px,${u.y-u.oy}px)`),i.map.style.display=n.map?``:`none`,this.mp=(this.mp||0)+1,n.map&&this.mp%3==0&&this.map(e),n.fps?(this.fa=(this.fa||16)*.95+r*.05,this.mp%20==0&&(i.fps.textContent=Math.round(1e3/this.fa)+` fps`)):i.fps.textContent&&(i.fps.textContent=``),this.banT>0&&(this.banT-=t,this.banT<=0&&i.ban.classList.remove(`s`)),this.rd&&(this.rd.t-=t,this.rd.t<=0&&(this.rd=null,i.rad.classList.remove(`s`))),!this.rd&&this.radQ.length){let e=this.rd=this.radQ.shift();e.t=e.dur+.5,this.app.sound.say(e.id),n.subs&&(i.radI.src=`./ui/port_${e.who}.webp`,i.radP.innerHTML=`<b>${c6(e.name)}</b>${c6(e.text)}`,i.rad.classList.add(`s`))}}map(e){let t=this.h.map,n=t.getContext(`2d`),r=t.width,i=t.height,a=w6(`./ui/slab.webp`);n.clearRect(0,0,r,i);let o=e.o.mode===`attack`?1-e.attackT/180:e.o.mode===`rush`?e.rushI/10:(e.phase===`wave`||e.phase===`gap`?e.wave+ +(e.wave>4)+ +(e.phase===`gap`):e.phase===`rest`?5:e.mini?5+ +(e.phase===`bossgap`):e.phase===`intro`?0:9+ +(e.phase===`bossgap`))/10;this.mv=(this.mv??o)+(o-(this.mv??o))*.15,o<.01&&(this.mv=0);let s=this.mv*r;n.globalAlpha=.82,n.fillStyle=`#1A1512`,n.fillRect(0,0,r,i),n.globalAlpha=.55,T6(a)&&s<r&&n.drawImage(a,0,0,a.width,a.height,0,0,r,i),n.globalAlpha=1,n.fillStyle=`rgba(26,21,18,.86)`,n.beginPath(),n.moveTo(0,0),n.lineTo(s,0);for(let e=0;e<=5;e++){let t=e/5*i;n.quadraticCurveTo(s+12,t-i/10,s+(e%2?5:-2),t)}if(n.lineTo(0,i),n.fill(),n.strokeStyle=`#ffd58a`,n.lineWidth=2,s>3){n.beginPath(),n.moveTo(s,0);for(let e=0;e<=5;e++){let t=e/5*i;n.quadraticCurveTo(s+12,t-i/10,s+(e%2?5:-2),t)}n.stroke()}n.strokeStyle=`#E5AC3F`,n.lineWidth=3,n.strokeRect(1.5,1.5,r-3,i-3);let c=e=>(e+20)/40*r,l=e=>i-e/14.4*i;for(let t of e.walls)if(t.on){n.fillStyle=`#ffe2a0`,n.strokeStyle=`#3a1804`,n.lineWidth=1;let e=f6(t.a),a=d6(t.a),o=r/40*.2*5+.8,s=i/14.4*.2*5+.8;for(let r=2;r<80;r+=5)for(let i=2;i<80;i+=5)if(t.d[r*80+i]>.5){let u=(i+.5)*.2-8,d=(r+.5)*.2-8;n.fillRect(c(t.x+u*e-d*a)-o/2,l(t.y+u*a+d*e)-s/2,o,s)}for(let e of t.hearts)e.on&&(nb(n,c(e.x),l(e.y),8,`#1A1512`),nb(n,c(e.x),l(e.y),6,e.open>.5?`#F0643C`:`#8d949a`),nb(n,c(e.x),l(e.y),2.5,`#FFF4DC`))}n.fillStyle=`#F0643C`;for(let t of e.foes)t.on&&!t.hid&&n.fillRect(c(t.x)-3,l(t.y)-3,6,6);for(let t of e.picks)t.on&&nb(n,c(t.x),l(t.y),5,`#9fe0ff`);for(let t of e.players){let e=c(t.x),r=l(t.y);n.fillStyle=t.i?`#a8f08a`:`#FFF4DC`,n.strokeStyle=`#1A1512`,n.lineWidth=2,n.beginPath(),n.moveTo(e+t.face*11,r),n.lineTo(e-t.face*7,r-8),n.lineTo(e-t.face*7,r+8),n.closePath(),n.stroke(),n.fill()}}engrave(e,t=1.9){this.h.engN.textContent=l6(e),this.h.engN.style.fontSize=h6(1.55,9.6/l6(e).length)+`em`;let n=this.h.eng;n.classList.remove(`s`),n.offsetWidth,n.classList.add(`s`),this.engT=t}banner(e,t=``,n=2.2){let r=this.h.ban;r.innerHTML=`<b>${c6(e)}</b>${t?`<span>${c6(t)}</span>`:``}`,r.classList.add(`s`),this.banT=n}pop(e,t,n){let r=this.popEl.reduce((e,t)=>e.t<t.t?e:t);r.t=.9,r.e.textContent=n,r.e.style.left=e+`px`,r.e.style.top=t+`px`}radio(e,t){t&&(this.radQ.length=0,this.rd=null),this.radQ.push(...e),this.radQ.length>5&&(this.radQ.length=5)}},sb={who:{sable:{name:`Sable`,role:`Hawk moth`,want:`Breakfast.`},hob:{name:`Hob`,role:`Orchard keeper, on the tin-can telephone`,want:`To go back to sleep before spring.`},quill:{name:`Quill`,role:`Fruit bat, courier`,want:`To be first in the queue.`},mudge:{name:`Foreman Mudge`,role:`Head of the heart crew`,want:`Somebody to find the off switch.`},bib:{name:`Bib`,role:`Sable's little brother`,want:`Whatever Sable is having.`}},scenes:{intro:{lines:[[`sable`,`Nine hundred miles. I would like breakfast, please.`],[`hob`,`We're closed. The whole orchard is stuck in amber.`],[`sable`,`Who puts an orchard in amber?`],[`hob`,`A machine. It has a heart, and it won't stop.`],[`sable`,`I have a mouth. Which way is it?`]]},grove:{lines:[[`hob`,`Chew the amber. It fills you up.`],[`sable`,`That is not breakfast. That is a starter.`]]},resin:{lines:[[`hob`,`That's the dam. Those hearts have shutters.`],[`sable`,`Then I'll knock when they're open.`]]},hollow:{lines:[[`hob`,`This is my house. Sorry about the buckets.`],[`sable`,`Your house is spinning, Hob.`]]},root:{lines:[[`mudge`,`Staff only down here, miss.`],[`sable`,`I'm the breakfast inspector.`]]},sky:{lines:[[`hob`,`Frost tonight. It's working harder than ever.`],[`sable`,`Then I'll be quick, and I'll be kind.`]]},loop:{lines:[[`sable`,`I could go round again. I'm still peckish.`]]},ending:{lines:[[`mudge`,`It only ever wanted to keep the frost off.`],[`sable`,`I know. That last seed wasn't for shooting.`],[`hob`,`You planted it. In the heart.`],[`quill`,`It's warm out here. Is that a blossom?`],[`bib`,`Sable! There's a queue!`],[`sable`,`Good. Table for five, please.`]]}},radio:{first:[[`hob`,`Fly into the amber and chew.`],[`hob`,`When you glow, back off and launch.`]],beat:[[`hob`,`When it glows hot, get clear of the amber.`]],apples:[[`hob`,`Mind your head. Apples.`]],shutter:[[`hob`,`Wait for the shutter to open.`]],patcher:[[`hob`,`That trowel mends your tunnel. Pop it.`]],turns:[[`hob`,`It turns. Launch when the tunnel comes level.`]],borer:[[`hob`,`Drills dig tunnels. Borrow one.`]],rings:[[`hob`,`Two rings, two gaps. Take your time.`]],moon:[[`hob`,`A moonflower! Eat that. Trust me.`]],jar:[[`hob`,`That jar breathes in. Don't be the jam.`]],drift:[[`hob`,`It's drifting. Drift with it.`]],bounce:[[`sable`,`Shut. I can catch it, though.`]],swallow:[[`hob`,`It swallowed your seed. Clear the way first.`]],ping:[[`hob`,`Dust won't hurt a heart. Only a seed will.`]],hurt:[[`sable`,`Ow. My good wing.`]],last:[[`hob`,`Last blossom on the twig. Careful.`]],again:[[`sable`,`I'm not finished. I haven't started.`]],secret:[[`sable`,`An apple nobody else found. Mine.`]],grove_rest:[[`hob`,`Catch your breath. I'll put the kettle on.`]],grove_mini:[[`hob`,`That's the Grader. It sorts apples, loudly.`]],grove_miniend:[[`sable`,`Sorted.`]],grove_boss:[[`hob`,`Old Press. Watch the plate above you!`]],grove_end:[[`mudge`,`Oi! That press was nearly paid off!`],[`sable`,`Who was that?`]],resin_rest:[[`quill`,`Nice tunnel. I'll take it from here.`]],resin_mini:[[`quill`,`First to the heart gets first breakfast!`],[`sable`,`There's a queue, and I'm in it.`]],resin_miniend:[[`quill`,`Fine. After you. This once.`]],resin_boss:[[`mudge`,`Open the gates! All of them!`]],resin_end:[[`hob`,`The dam's gone. My cellar's filling up.`]],hollow_rest:[[`mudge`,`Listen. We built it to keep frost off.`],[`mudge`,`Then the handle came off.`]],hollow_mini:[[`hob`,`The Weevil! That's what ate my stairs.`]],hollow_miniend:[[`hob`,`That's for the stairs.`]],hollow_boss:[[`hob`,`Grandfather's stuck at midnight. Mind the hands.`]],hollow_end:[[`sable`,`So it isn't wicked. It's worried.`]],root_rest:[[`hob`,`Coldest night of the year, on its way.`]],root_mini:[[`quill`,`Two coats. Guess which one's got me in.`]],root_miniend:[[`quill`,`All right. I'll help. Don't tell anyone.`]],root_boss:[[`mudge`,`The Boilerman won't listen to me, either.`]],root_end:[[`mudge`,`It's gone up top. It's wrapping the sky.`]],sky_rest:[[`bib`,`Sable? I followed you. I'm hungry.`],[`sable`,`Stay close, Bib. Nearly breakfast.`]],sky_mini:[[`hob`,`The Frost Fan. The one thing it's scared of.`]],sky_miniend:[[`quill`,`It's got nothing to be scared of now.`]],sky_boss:[[`sable`,`Hello, heart. You can stop now.`]],sky_end:[[`sable`,`There. Let it out. It's morning.`]]}},cb=`2026-12-26T04:23:06.314Z`,lb=`Produced by Jack Orville Rose Jr`,ub=new URLSearchParams(location.search).has(`test`),db=e=>document.querySelector(e),fb=(e,t,n)=>Math.max(t,Math.min(n,e)),pb=globalThis.amberorchard;db(`#stamp`).textContent=`Last updated `+new Date(cb).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`});var mb=class{constructor(){this.state=`load`,this.last=0,this.left=0,this.w=null,this.fadeV=1,this.fadeT=0,this.lines=[],this.bot=null,this.stepN=0,this.unlockAll=!1}async boot(){this.sound=new v3,this.ui=new ob(this),this.input=new C3(db(`#c`)),this.save=await new o6().load(),this.ui.loading(),await this.mods();let e=this.save.set;e.keys&&Object.assign(this.input.keys,e.keys),e.pad&&Object.assign(this.input.pad,e.pad),this.input.onDevice=e=>{if(document.body.className=(document.body.classList.contains(`playing`)?`playing `:``)+e,this.ui.name&&this.ui.name!==`confirm`){let e=this.ui.el.querySelector(`.hint`);e&&(e.outerHTML=this.ui.hint())}},this.view=new u3(db(`#c`)),this.q=this.pickQuality(),this.view.stage,this.layout(),addEventListener(`resize`,()=>this.layout());try{await this.view.load(this.q,e=>this.ui.progress(e*.9)),this.apply(),this.layout(!0),await this.view.setZone(`title`)}catch(e){console.error(e),this.ui.el.innerHTML=`<div class="scr full center"><h1>The orchard would not load</h1><p>${String(e.message||e)}</p></div>`;return}this.ui.progress(1);let t=()=>{this.sound.on?this.sound.ctx?.state===`suspended`&&!this.hidden&&this.state!==`pause`&&this.sound.ctx.resume():this.sound.unlock().then(()=>{this.sound.preload(),this.state===`menu`&&(this.sound.music(`menu`),this.sound.ambience(`title`,.5))})};addEventListener(`pointerdown`,t,!0),addEventListener(`keydown`,t,!0),this.wake=t,pb&&t(),document.addEventListener(`visibilitychange`,()=>{this.hidden=document.hidden,document.hidden?(this.state===`play`&&this.pause(!0),this.sound.pause(!0)):this.sound.pause(!1)}),addEventListener(`blur`,()=>{this.state===`play`&&!ub&&this.pause(!0)}),addEventListener(`popstate`,()=>{this.state===`play`&&(this.pause(!0),history.pushState(1,``))});try{history.pushState(1,``)}catch{}this.toTitle(),this.fade(0,.8),requestAnimationFrame(e=>{this.last=e,this.frame(e)}),globalThis.__ao=ub?this:{version:cb,credit:lb}}async mods(){try{let e=pb?.mods?await pb.mods():[],t={RULES:s,FOE:o,DIFF:oe,WAVES:c},n=(e,t)=>{for(let r in t)t[r]&&typeof t[r]==`object`&&!Array.isArray(t[r])&&e[r]?n(e[r],t[r]):e[r]=t[r]};for(let r of e)for(let e in r)t[e]&&n(t[e],r[e]);this.modN=e.length}catch(e){console.warn(`mods`,e)}}pickQuality(){let e=this.save.set.quality;if(e!==`auto`)return e;let t=matchMedia(`(pointer:coarse)`).matches;if(ub)return new URLSearchParams(location.search).get(`q`)||`low`;let n=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``,e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}return/swiftshader|llvmpipe|basic render/i.test(n)?`low`:t?Math.min(screen.width,screen.height)*devicePixelRatio>1300?`medium`:`low`:/rtx|rx [6-9]\d{3}|radeon pro|apple m[1-9] (max|ultra|pro)/i.test(n)?Math.min(innerWidth,innerHeight)*devicePixelRatio>1500?`ultra`:`high`:/intel|uhd|iris|vega|mali|adreno/i.test(n)?`medium`:`high`}layout(e){let t=this.view.layout(innerWidth,innerHeight,e);this.w&&(this.w.vw=t.vw)}apply(){let e=this.save.set,t=this.view;this.sound.setVol({music:e.music,effects:e.effects,voices:e.voices,menus:e.menus}),t.opt={shake:e.shake,flash:e.flash,safe:e.safe,core:e.core,dim:e.dim,aim:e.aim},this.input.drag=!!e.drag,t.stage.bright=e.bright,t.stage.auto=e.quality===`auto`&&!ub,this.input.sens=e.sens,this.input.auto=!!e.auto,this.input.hold=!!e.hold,this.input.oneHand=!!e.oneHand,document.documentElement.style.setProperty(`--ss`,e.subSize)}fade(e,t=.4){return this.fadeG=e,this.fadeD=t,new Promise(e=>setTimeout(e,t*1e3))}async toTitle(){this.state=`menu`,document.body.classList.remove(`playing`),this.ui.hudOn(!1);let e=this.save.slot;this.ui.title(!e.seenIntro&&!e.check),this.sound.hum(0),this.w=null,this.view.zone!==`title`&&(await this.view.setZone(`title`),this.view.camx=0),this.w=null,this.sound.setLevel(0),this.sound.music(`menu`),this.sound.ambience(`title`,.5)}pauseMenu(){this.ui.pause()}do(e,t,n){let[r,i]=e.split(`:`),a=this.save,o=a.slot.load,s=()=>this.ui.watch();({play:()=>{let e=a.slot.check;e?this.resume(e):this.start({...o,mode:`story`,zone:`grove`})},watch:()=>this.ui.watch(),go:()=>{a.put(),this.start({...o})},mode:()=>{o.mode=i,s()},zone:()=>{o.zone=i,s()},diff:()=>{o.diff=i,s()},weapon:()=>{o.weapon=i,s()},charm:()=>{o.charm=i,s()},players:()=>{o.players=+i,s()},goals:()=>this.ui.goals(),scores:()=>this.ui.scores(i||`story`),settings:()=>this.ui.settings(i||this.ui.sTab||`picture`,this.state===`pause`?`pause`:this.state===`menu`?`title`:null),slots:()=>this.ui.slots(),help:()=>this.ui.help(),title:()=>this.toTitle(),quit:()=>pb?.quit(),slot:()=>{a.set.slot=+i,a.slot,a.putSet(),this.toTitle()},wipe:()=>this.ui.confirm(`Clear slot ${+i+1}? This can't be undone.`,()=>{a.wipe(+i).then(()=>this.ui.slots())},()=>this.ui.slots(),`Clear it`,`Keep it`),yes:()=>this.ui.yes(),no:()=>this.ui.no(),resume:()=>this.pause(!1),leave:()=>this.ui.confirm(this.w?.o.mode===`story`?`Leave? You can carry on from your last place.`:`Leave this run?`,()=>{this.bank(),this.sound.pause(!1),this.toTitle()},()=>this.ui.pause(),`Leave`,`Stay`),restart:()=>{this.sound.pause(!1),this.retry()},retry:()=>this.retry(),continue:()=>{this.w.carryOn(),this.ui.hide(),this.state=`play`,document.body.classList.add(`playing`),this.sound.music(this.w.zone),this.ui.hudOn(!0)},finish:()=>this.finish(),again:()=>this.start(this.runCfg),sign:()=>this.signed(),ini:()=>{let e=this.ui.iv.split(``),t=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`;e[+i]=t[(t.indexOf(e[+i])+(n||1)+36)%36],this.ui.initials(e.join(``),this.iniS),this.ui.focus(this.ui.el.querySelector(`[data-id=i${i}]`),!0)},set:()=>{let e=a.set,t=(t,r,i,a=10)=>e[t]=fb(Math.round((e[t]+n*(i-r)/a)*1e3)/1e3,r,i),r=t=>e[t]=+!e[t],o=(t,r)=>e[t]=r[(r.indexOf(e[t])+n+r.length)%r.length];i===`quality`?(o(`quality`,[`auto`,`low`,`medium`,`high`,`ultra`]),this.swapQuality()):i===`display`?(o(`display`,[`full`,`border`,`win`]),pb?.display(e.display)):i===`uncap`?(r(`uncap`),pb?.uncap?.(!!e.uncap)):i===`fullscreen`?(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}),setTimeout(()=>this.ui.name===`settings`&&this.ui.settings(this.ui.sTab),300)):i===`bright`?t(i,.6,1.4):i===`sens`?t(i,.5,2):i===`speed`?t(i,.5,1,5):i===`subSize`?o(i,[1,1.25,1.5]):[`auto`,`hold`,`oneHand`,`safe`,`core`,`hints`,`subs`,`fps`,`drag`,`aim`,`map`].includes(i)?r(i):t(i,0,1),this.apply(),a.putSet(),this.ui.settings(this.ui.sTab)},bind:()=>{t.querySelector(`.v`).textContent=`Press a key`,this.input.capture=(e,t)=>{e&&t===`key`&&(this.input.keys[i]=[e],a.set.keys=structuredClone(this.input.keys),a.putSet()),this.ui.settings(`keys`)}},pad:()=>{t.querySelector(`.v`).textContent=`Press a button`,this.input.capture=(e,t)=>{t===`pad`&&(this.input.pad[i]=[e],a.set.pad=structuredClone(this.input.pad),a.putSet()),this.ui.settings(`keys`)}},resetkeys:()=>{this.input.keys=structuredClone(y3),this.input.pad=structuredClone(b3),a.set.keys=a.set.pad=null,a.putSet(),this.ui.settings(`keys`)},none:()=>{}})[r]?.()}swapQuality(){let e=this.pickQuality();if(e===this.view.q)return;let t=this.view;t.q=e,t.stage.setQuality(e);let n=t.zone;t.setZone(n,{loop:t.loop}),this.layout(!0)}cfg(e){let t=e.mode===`practice`?`story`:e.mode;return{mode:t,practice:e.mode===`practice`,zone:w.indexOf([`story`,`practice`,`attack`].includes(e.mode)&&e.zone||`grove`),diff:e.diff,players:e.players,weapon:e.weapon,charm:e.charm,seed:e.seed||Date.now()&0xffffff,continues:t===`story`||t===`rush`?3:0,loop:e.loop||0,vw:this.view.vw}}async start(e){if(this.busy)return;this.busy=!0,this.runCfg={...e,seed:void 0};let t=this.save.slot;this.sound.play(`start`,{bus:`menus`}),this.ui.el.style.pointerEvents=`none`,await this.fade(1,.35),this.ui.hide(),this.ui.el.style.pointerEvents=``;let n=this.cfg(e);n.mode===`story`&&!n.practice&&n.zone===0&&!e.noIntro&&(this.fade(0,.5),await this.playScene(`intro`),t.seenIntro=!0,await this.fade(1,.3)),t.stats.runs++,this.w=new Ee(n),Object.assign(this.w.stat.secret,t.stats.secret),this.w.secret&&t.stats.secret[this.w.zone]&&(this.w.secret.on=!1),await this.enterZone(this.w.zone,0),this.go(),this.busy=!1}async resume(e){if(this.busy)return;this.busy=!0,this.sound.play(`start`,{bus:`menus`}),await this.fade(1,.35),this.ui.hide(),this.runCfg={mode:`story`,diff:e.diff,weapon:e.weapon,charm:e.charm,players:e.players,zone:`grove`};let t=this.w=new Ee({...this.cfg({mode:e.mode||`story`,zone:e.zone,diff:e.diff,players:e.players,weapon:e.weapon,charm:e.charm}),zone:w.indexOf(e.zone),loop:e.loop||0,fromRest:e.rest,continues:e.continues});t.score=e.score,t.used=e.used,t.lives=Math.max(2,e.lives),t.players.forEach(t=>{t.lvl=e.lvl||1}),Object.assign(t.stat,e.stat||{}),await this.enterZone(t.zone,t.loop),this.go(),this.busy=!1}go(){this.state=`play`,document.body.classList.add(`playing`),this.ui.hudOn(!0),this.left=0,this.fade(0,.5),this.input.menu.length=0,this.input.touch=null,this.sound.duck?.gain.setValueAtTime(1,this.sound.ctx.currentTime),this.w&&this.sound.music(this.w.zone)}retry(){let e=this.save.slot.check,t=this.w?.o;this.bank(),t&&t.mode===`story`&&!t.practice&&e?this.resume(e):this.start({...this.runCfg,noIntro:!0})}async enterZone(e,t){await this.view.setZone(e,{loop:t}),this.sound.music(e),this.sound.ambience(e,.55),this.view.prewarm()}bank(){if(!this.w)return[];let e=this.w,t=this.save.merge(e.stat,{best:t=>Math.max(t,e.o.practice?0:e.score),loop:t=>Math.max(t,e.loop)});return this.save.put(),t}check(e){let t=this.w;if(t.o.mode===`attack`||t.o.mode===`rush`||t.o.practice)return;this.save.unlock(t.zone);let n=this.bank();if(t.o.mode===`story`||t.o.mode===`endless`){let n=t.players[0];this.save.slot.check={mode:t.o.mode,zone:t.zone,rest:!!e,score:t.score,lives:t.lives,weapon:n.wp,lvl:n.lvl,diff:t.o.diff,charm:t.o.charm,players:t.o.players,loop:t.loop,continues:t.continues,used:t.used,stat:JSON.parse(JSON.stringify(t.stat))}}this.save.put(),this.goalsNew(n)}goalsNew(e){for(let t of e)(this.earned||=[]).push(t),this.ui.banner(`A bite taken`,t[1]+`. `+t[2],2.4),this.sound.play(`goal`)}pause(e){e&&this.state===`play`?(this.state=`pause`,document.body.classList.remove(`playing`),this.ui.pause(),this.sound.pause(!0),this.sound.hum(0),setTimeout(()=>{this.state===`pause`&&(this.sound.ctx?.resume(),this.sound.duckAll(!0))},60)):!e&&this.state===`pause`&&(this.state=`play`,document.body.classList.add(`playing`),this.ui.hide(),this.sound.duckAll(!1),this.sound.pause(!1),this.left=0,this.input.menu.length=0)}say(e){let t=sb.radio[e];if(!t)return;let n=[`first`,`beat`,`apples`,`shutter`,`patcher`,`turns`,`borer`,`rings`,`moon`,`jar`,`drift`,`bounce`,`swallow`,`ping`,`hurt`,`last`,`again`].includes(e);n&&(!this.save.set.hints||this.view.t-(this.hintAt||-99)<9)||(n&&(this.hintAt=this.view.t),this.ui.radio(t.map(([t,n],r)=>({who:t,text:n,name:sb.who[t].name,id:`${e}_${r}`,dur:this.sound.len(`${e}_${r}`)}))))}playScene(e){let t=sb.scenes[e];return this.state=`scene`,this.ui.hudOn(!1),this.input.menu.length=0,new Promise(n=>{let r=-1,i=i=>{if(r++,i||r>=t.lines.length){this.sceneNext=null,this.sound.hush(),this.ui.hide(),n();return}let[a,o]=t.lines[r];this.ui.scene(a,o,sb.who[a].name),this.sceneT=this.sound.len(`${e}_${r}`)+1.1,this.sound.say(`${e}_${r}`)};this.sceneNext=i,i(),this.ui.el.onclick=()=>this.sceneNext&&this.sceneNext(!1)}).finally(()=>{this.ui.el.onclick=null})}events(){let e=this.w,t=this.view,n=this.sound,r=e.ev;e.ev=[],n.earX=e.camx;let a=(n,r,i=1)=>this.ui.pop(innerWidth/2+(n.x-e.camx)/t.vw*innerWidth,innerHeight*(1-(n.y+i)/t.F.H),r),o={chip:.22,crumb:.42,hit:.4,ping:.35,clank:.4,kill:.6,lob:.5,thud:.4,splat:.35,graze:.3,ready:.8,empty:.5,launch:.9,bounce:.8,catch:.8,swallow:.8,miss:.4,open:.35,shut:.4,beatwarn:.75,beat:.8,snipwarn:.55,borewarn:.7,bore:.7,puffed:.5,wirewarn:.5,wire:.55,jarwarn:.6,jar:.7,beamwarn:.6,beam:.65,swing:.3,tell:.65,dash:.7,flush:.8,patch:.7,life:.8,moon:.9,moonEnd:.5,light:.6,fooled:.7,dodge:.5,fade:.3,secret:1,tear:1,phase:1,tideup:.7,tidedown:.6};for(let[s,c]of r){t.event(s,c,e);let r=c.x;switch(o[s]&&n.play(s,{vol:o[s],x:r}),s){case`fire`:n.play(c.k,{vol:.28,x:r});break;case`eshot`:n.play(c.k===1?`needle`:`eshot`,{vol:.34,x:r});break;case`entry`:n.play(`entry`,{vol:.3,x:r});break;case`slabwarn`:n.play(c.k===`slam`?`slamwarn`:`steamwarn`,{vol:.7,x:r,gap:.3});break;case`slab`:n.play(c.k===`slam`?`slam`:`steam`,{vol:c.k===`slam`?1:.6,x:r,gap:.1}),c.k===`slam`&&this.input.rumble(.6,200);break;case`dropwarn`:n.play(c.k===2?`apple`:`drip`,{vol:.55,x:r});break;case`gustwarn`:n.play(`gust`,{vol:.9});break;case`heartHit`:n.play(`heart`,{vol:1,x:r}),this.input.rumble(.7,220),c.clean&&c.far?a(c,`Clean and long`):c.clean?a(c,`Clean`):c.far&&a(c,`Long`),c.row>=5&&c.row%5==0&&this.ui.pop(innerWidth/2,innerHeight*.24,`Never misses`);break;case`heartOut`:n.play(`heartOut`,{vol:.8,x:r});break;case`shatter`:n.play(`shatter`,{vol:1,x:r}),this.input.rumble(.5,300);break;case`launch`:this.input.rumble(.35,90);break;case`fooled`:a(c,`Nobody home`);break;case`catch`:a(c,`Caught`);break;case`bounce`:a(c,`Shut`);break;case`swallow`:a(c,`Swallowed`);break;case`hurt`:n.play(`hurt`,{vol:1}),this.input.rumble(1,260);break;case`over`:n.play(`lost`,{vol:1}),n.silence(1.5),setTimeout(()=>n.music(`over`),900),this.overAt=1.7;break;case`mult`:n.play(`chain`+fb(c.k-2,0,7),{vol:.55});break;case`chainBreak`:n.play(`chainBreak`,{vol:.3});break;case`upgrade`:n.play(`upgrade`,{vol:.8}),this.ui.pop(innerWidth/2+(c.x-e.camx)/t.vw*innerWidth,innerHeight*(1-(c.y+1)/t.F.H),i[c.k].name+[``,``,` again`,` at full`][c.lvl]);break;case`supply`:n.play(`supply`,{vol:.5});break;case`warn`:n.play(`warn`,{vol:1}),setTimeout(()=>n.play(`warn`,{vol:1}),760),setTimeout(()=>n.play(`roar`+{press:0,damkeeper:1,grandfather:2,boilerman:3,greatheart:4,weevil:1,frostfan:3,grader:0}[c.id],{vol:.9}),1500),this.ui.warn(d[c.id],c.mini),this.warnT=2.6;break;case`boss`:this.ui.hide();break;case`phase`:this.input.rumble(.8,300);break;case`bossDie`:n.play(`bossDie`,{vol:1}),this.input.rumble(1,700);break;case`bossDown`:c.mini||n.setLevel(0),this.ui.engrave(e.score,2.6),this.ui.banner(/quill/.test(c.id)?`Quill gives way`:c.id===`greatheart`?`Planted`:`${d[c.id]} is still`,c.mini?``:`${ne[e.zone].name} is free`,3),this.goalsNew(this.bank());break;case`perfect`:this.ui.pop(innerWidth/2,innerHeight*.5,`Not a scratch`);break;case`waveClear`:n.play(`clear`,{vol:.6}),n.play(`drop`,{vol:.6}),this.ui.engrave(c.score);break;case`zone`:e.time>.1?this.swap(c):(this.ui.banner(ne[c.zone].name,c.loop?`Lap ${c.loop+1}${c.loop%2?`, by night`:``}`:ne[c.zone].sub,3),this.zoneLines(c));break;case`rest`:this.check(!0),this.ui.banner(`A quiet minute`,`Catch what falls`,2.6);break;case`say`:this.say(c.k);break;case`win`:this.win(c);break;case`attackEnd`:this.finish()}}}zoneLines(e){if(this.w.o.mode===`attack`||this.w.o.mode===`rush`)return;let t=e.loop&&e.zone===`grove`?`loop`:e.zone,n=sb.scenes[t].lines;this.ui.radio(n.map(([e,n],r)=>({who:e,text:n,name:sb.who[e].name,id:`${t}_${r}`,dur:this.sound.len(`${t}_${r}`)})),!0)}async swap(e){this.state=`swap`,this.check(!1),await this.fade(1,.45),await this.enterZone(e.zone,e.loop),this.ui.banner(ne[e.zone].name,e.loop?`Lap ${e.loop+1}${e.loop%2?`, by night`:``}`:ne[e.zone].sub,3),this.zoneLines(e),this.state=`play`,this.left=0,this.fade(0,.5)}async win(e){let t=this.w;this.state=`winning`;let n=this.save.slot.stats;t.o.practice||(e.rush?n.rush=n.rush?Math.min(n.rush,t.rushT):t.rushT:(n.finish[t.o.diff]=1,t.used||n.oneCredit++,this.save.slot.done=!0)),!e.rush&&!t.o.practice&&(this.save.slot.check=null),this.earned=(this.earned||[]).concat(this.bank()),this.sound.music(`victory`),e.rush,await new Promise(e=>setTimeout(e,1200)),e.rush||(await this.fade(1,.8),this.w=null,await this.view.setZone(`end`),this.sound.ambience(`end`,.6),this.fade(0,1),await this.playScene(`ending`),this.w=t),this.finish(!0)}finish(e){let t=this.w;if(!t)return;if(this.state=`result`,document.body.classList.remove(`playing`),this.ui.hudOn(!1),this.sound.hum(0),t.o.mode===`attack`){let e=this.save.slot.stats;e.attack=Math.max(e.attack,t.score),this.sound.music(`victory`)}let n=!t.o.practice&&t.score>this.save.slot.stats.best,r=(this.earned||[]).concat(this.bank());this.earned=[],!e&&t.o.mode===`endless`&&(this.save.slot.check=null),this.save.put(),this.res={mode:t.o.mode,won:e,score:t.score,time:t.rushT,best:n,badge:e&&!t.used&&t.o.mode===`story`&&!t.o.practice,goals:r,title:e?t.o.mode===`rush`?`All ten, still`:`Breakfast is served`:t.o.mode===`attack`?`Time`:`Still hungry`,rows:[[`Reached`,ne[t.zone].name+(t.loop?`, lap ${t.loop+1}`:``)],[`Walls broken`,l6(t.stat.walls)],[`Seeds landed`,`${l6(t.stat.seeds-t.stat.misses)} of ${l6(t.stat.seeds)}`],[`Clean seeds`,l6(t.stat.clean)],[`Pests popped`,l6(t.stat.kills)],[`Best chain`,`x`+t.stat.bestMult],[`Blossoms lost`,t.stat.hits],[`Continues`,t.used],[`Time`,u6(t.time)]]};let i=t.o.mode,a=i===`rush`?t.rushT:t.score;!t.o.practice&&(i!==`rush`||e)&&this.save.rank(i,a)<10?(this.iniS=i===`rush`?u6(t.rushT):l6(t.score),this.ui.initials(this.save.set.name,this.iniS)):this.ui.results(this.res)}signed(){let e=this.w,t=e.o.mode;this.save.set.name=this.ui.iv,this.save.score(t,{n:this.ui.iv,s:e.score,t:e.rushT,d:e.o.diff,z:ne[e.zone].name+(e.loop?` ${e.loop+1}`:``),one:t===`story`&&this.res.won&&!e.used,p:e.o.players,at:Date.now()}),this.ui.results(this.res)}toWorld(e,t,n){let r=this.view.F,i=this.view.vw;return n?[e/innerWidth*i,-t/innerHeight*r.H]:[(e/innerWidth-.5)*i+this.w.camx,(1-t/innerHeight)*r.H+(14.4-r.H)/2]}frame(e){this.manual||requestAnimationFrame(e=>this.frame(e));let t=e-this.last;this.last=e;let n=Math.min(.1,Math.max(0,t/1e3));this.tick(n,t)}tick(e,t=e*1e3){let n=this.w,r=this.input;if(r.playing=this.state===`play`,r.poll(e),this.fadeG!==void 0){let t=e/this.fadeD;this.fadeV+=fb(this.fadeG-this.fadeV,-t,t)}let i=r.menu.splice(0);for(let e of i)this.menuKey(e);if(this.state===`scene`&&(this.sceneT-=e,this.sceneT<=0&&this.sceneNext?.(!1)),n&&(this.state===`play`||this.state===`winning`||this.state===`scene`&&n.over)){let i=this.save.set.speed;this.left+=e*i;let a=0;for(;this.left>=.008333333333333333&&a++<14;)n.players.forEach((e,t)=>{e.in=this.bot?dt(n,e,this.bot,(this.bm||=[{},{}])[t]):r.read(t,n.players.length,e,(e,t,n)=>this.toWorld(e,t,n))}),n.step(me),this.left-=me;a>=14&&(this.left=0),this.events();let o=0;n.phase===`wave`&&(o=fb(.25+n.wave*.13+(n.players[0].sap>=1?.3:0)+(n.lives===1?.7:0),0,1.6)),n.phase===`warn`&&(o=1),n.phase===`boss`&&(o=n.mini?1.55:1.7+(n.B&&n.B.phase>1?.3:0)),n.phase===`rest`&&(o=0),n.phase===`gap`&&(o=this.lv),Math.abs((this.lv||0)-o)>.04&&(this.lv=o,this.sound.setLevel(o)),this.sound.hum(this.state===`play`?Math.max(...n.players.map(e=>e.sap))**1.5:0),this.warnT>0&&(this.warnT-=e,this.warnT<=0&&this.state===`play`&&this.ui.hide()),this.overAt>0&&(this.overAt-=e,this.overAt<=0&&(this.state=`over`,document.body.classList.remove(`playing`),this.ui.over({score:n.score,cont:n.continues>0&&n.o.mode!==`endless`&&n.o.mode!==`attack`,left:n.continues}),this.sound.say(`again_0`))),this.state===`play`&&this.ui.hudTick(n,e,this.save.set,t)}let a=this.state===`pause`;this.noDraw||this.view.draw(n,a?0:e,this.state===`play`?this.left:0,{fade:this.fadeV}),this.ui.tick(e),db(`#c`).classList.toggle(`nocur`,this.state===`play`),this.state===`play`&&t>1&&this.view.stage.tune(t)}menuKey(e){this.state===`play`?e===`pause`&&this.pause(!0):this.state===`scene`?(e===`ok`&&this.sceneNext?.(!1),(e===`back`||e===`pause`)&&this.sceneNext?.(!0)):this.state===`pause`&&e===`pause`?this.ui.name===`pause`&&this.pause(!1):e===`retry`&&(this.state===`over`||this.ui.name===`results`)?this.state===`over`?this.retry():this.start({...this.runCfg,noIntro:!0}):e!==`pause`&&this.ui.nav(e)}};v3.prototype.duckAll=function(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.bus.effects.gain.setTargetAtTime(e?0:this.vol.effects**1.6*.8,t,.05),this.bus.voices.gain.setTargetAtTime(e?0:this.vol.voices**1.6*1.25,t,.05),this.bus.music.gain.setTargetAtTime(this.vol.music**1.6*(e?.3:.95),t,.1)},new mb().boot();